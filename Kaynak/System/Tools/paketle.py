"""Coingos | Yalnız yerel derleme, denetim ve ardışık tek ZIP teslimi."""
import unicodedata, argparse, hashlib, io, json, re, shutil, subprocess, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOOL = "System/Tools/"
STATE, BASE, SEAL = (TOOL+n+'.json' for n in ('surum','onceki','teslim'))
DOCS = 'System/Docs/'
META = {STATE, BASE, SEAL}
PAGES = ['index.html']+['Finance-'+k+'.html' for k in ('Dashboard','Income','Transactions','Investments','Crypto','Assets')]
STATIC = ['coingos-logo.png','personal-logo.png','expense-import-example.json','sw.js','Finance-Debts.html']
SLOT = re.compile(r'/\*@part (js|raw|single|template) ([A-Za-z0-9_./-]+)\*/')

def check(ok,msg):
    if not ok:
        raise ValueError(msg)

def digest(data):
    return hashlib.sha256(data).hexdigest()

def hashes(files):
    return {k:digest(v) for k,v in sorted(files.items())}

def jsn(v):
    return (json.dumps(v,ensure_ascii=False,sort_keys=True,indent=2)+'\n').encode()

def read(name):
    return (ROOT/name).read_bytes()

def collect():
    result={}
    for p in sorted(ROOT.rglob('*')):
        n=p.relative_to(ROOT).as_posix()
        check(not p.is_symlink(), 'Bağlantı kabul edilmez — '+n)
        if p.is_dir(): continue
        check(p.is_file() and re.fullmatch(r'[a-zA-Z0-9_./-]+',n), 'Beklenmeyen yol — '+n)
        check(not any(k.startswith('.') and k!='.firebaserc' for k in p.relative_to(ROOT).parts), 'Gizli dosya — '+n)
        check(n in ('AGENTS.md','deploy.sh') or n.startswith(('App/','System/Docs/','System/Tools/','System/Tests/','System/Firebase/')),'Tanımsız yol — '+n)
        check(p.suffix.lower() not in ('.zip','.bak','.key','.pem','.pyc','.p12','.env','.log') and 'node_modules' not in p.parts and 'firebase-adminsdk' not in n.lower(),'Geçici veya özel dosya — '+n)
        result[n]=p.read_bytes()
    check(len({p.casefold() for p in result})==len(result),'Yol çakışması')
    return result

def join_asset(raw,key,fmt):
    # Yalnız V53'e göre biçimlendirmeden başka farkı olmayan kaynaklar eski baytlara çevrilir.
    meta=fmt.get(key)
    if not meta or digest(raw)!=meta['formatted']: return raw
    lines=raw.split(b'\n')
    keep=set(meta['keep'])
    out=lines[0]+b''.join((b'\n'+l if i in keep else l.lstrip(b' ')) for i,l in enumerate(lines[1:]))
    check(digest(out)==meta['source'],'V53 kaynak doğrulaması — '+key)
    return out

def build(src):
    used=set()
    def part(n):
        key='App/'+n
        check(key in src and key not in used,'Eksik veya yinelenen bölüm — '+key)
        used.add(key)
        return src[key]
    fmt=json.loads(src[TOOL+'v53-bicim.json'])
    def slot(m):
        mode,key=m.groups()
        raw=part(key)
        if mode=='js': raw=join_asset(raw,key,fmt)
        text=raw.decode()
        if mode in ('template','single'):
            text=text.replace(chr(92),chr(92)*2)
            if mode=='template':
                text=text.replace(chr(96),chr(92)+chr(96)).replace('${',chr(92)+'${')
            else:
                text=text.replace("'",chr(92)+"'").replace('\r','\\r').replace('\n','\\n')
        return text
    js=SLOT.sub(slot,part('uygulama.js.tpl').decode()).encode()
    check(b'/*@part ' not in js and b'Bundled license information' in js,'Geçersiz JS şablonu veya lisans')
    css=b''.join(part(p) for p in json.loads(part('stil-sirasi.json')))
    out={}
    names={}
    for ext,blob in [('js',js),('css',css)]:
        name='app-'+digest(blob)[:16]+'.'+ext
        names[ext]=name
        out['public/'+name]=blob
    shell=part('sayfa.html').decode()
    for token,value in [('@@APP_JS@@',names['js']),('@@APP_CSS@@',names['css'])]:
        check(shell.count(token)==1,'Şablon işareti — '+token)
        shell=shell.replace(token,value)
    for i,name in enumerate(PAGES):
        page=shell
        # V53 giriş sayfalarındaki satır ayırıcılarını koru.
        if i>1 and digest(src['App/sayfa.html'])==SHELL_V53:
            page=''.join(l+('\n' if j>=6 and j<22 or j==0 and i<4 else '') for j,l in enumerate(shell.split('\n')))
        out['public/'+name]=page.encode()
    for p in STATIC: out['public/'+p]=part('Statik/'+p)
    unused=sorted(set(p for p in src if p.startswith('App/'))-used)
    check(not unused,'Kayda girmeyen bölüm — '+str(unused[:6]))
    for f in ['.firebaserc','firebase.json']:out[f]=src['System/Firebase/'+f]
    check(json.loads(out['.firebaserc'])['projects']['default']=='persbalance','Proje hedefi')
    cfg=json.loads(out['firebase.json'])
    check(set(cfg)=={'hosting'} and cfg['hosting']['public']=='public' and not set(cfg['hosting'])&{'site','target','predeploy','postdeploy'}, 'Hosting kapsamı')
    check(b'Finance-Assets.html#debts' in out['public/Finance-Debts.html'],'Borçlar bağlantısı')
    if not shutil.which('node'): raise ValueError('Node.js gerekli')
    subprocess.run(['node','--check','-'],input=js,check=True)
    return out,js,css

GROUPS=('gorunum','kilavuz','ekstre','finansman','veri','arama','paket')

def norm(text):
    return ''.join(c for c in unicodedata.normalize('NFKD',text.casefold().replace('ı','i')) if not unicodedata.combining(c))

def routes(src):
    return json.loads(src[TOOL+'gorevler.json'])

def rules(src):
    table=[line for line in src[DOCS+'RULES.md'].decode().splitlines() if line.startswith('|')][2:]
    ids=set()
    for row in table:
        cells=[x.strip() for x in row.strip('|').split('|')]
        check(len(cells)==4 and all(cells),'Eksik kural alanı: '+row)
        key,_,refs,_=cells
        check(re.fullmatch(r'[A-Z]+-\d{3}',key),'Geçersiz kural: '+key)
        check(key not in ids,'Yinelenen kural: '+key)
        ids.add(key)
        for path in re.findall(r'(?:System/|App/|Stil/|Finans/|Veri/|Dil/|Ekranlar/|Ortak/|Piyasa/)[\w./-]+',refs):
            check(any(p==path or p=='App/'+path or p.startswith('App/'+path+'/') for p in src),'Eksik kaynak: '+path)
    for name,_,keys,path,mark,dep,group in routes(src):
        check(set(keys.split())<=ids,'Eksik kural: '+keys)
        check('App/'+path in src or path.startswith('../') and path[3:] in src,'Eksik kaynak: '+path)
        check(group in GROUPS,'Bilinmeyen test grubu: '+group)
    for row in table:
        for group in re.findall(r'--test-grubu ([a-z-]+)',row):check(group in GROUPS,'Bilinmeyen test grubu: '+group)
    for prefix,last in {'NAV':2,'UI':10,'FIN':9,'GEN':2,'GEL':1,'HAR':5,'KRP':4,'YAT':1,'BOR':5,'VER':9,'DEP':5}.items():
        for n in range(1,last+1):check('%s-%03d'%(prefix,n) in ids,'Eksik karar: %s-%03d'%(prefix,n))
    return table

def targets(src,query):
    words=[w for w in re.findall(r'\w+',norm(query)) if len(w)>1]
    scored=[]
    for row in routes(src):
        tags=norm(row[0]+' '+row[1]).split()
        score=sum(max((3 if w==t else 2 if min(len(w),len(t))>=3 and (w.startswith(t) or t.startswith(w)) else 0 for t in tags),default=0) for w in words)
        if words and norm(query) in norm(row[0]):score+=3
        if score:scored.append((score,row))
    return [r for _,r in sorted(scored,key=lambda x:-x[0])]

def search(src,args,rows):
    query=(args.gorev or args.kural or args.harita or args.bul or '').strip()
    if not query: print('Boş sorgu. Ekran ve işlem adını girin.');return
    if args.gorev:
        hits=targets(src,query)
        accept={'gorunum':'Eski ölçüler ve dar ekran hizası korunur','kilavuz':'Dokuz sekme iki dilde açılır','ekstre':'Doğru kategori tek kez kaydedilir','finansman':'Anapara ve gider ayrı izlenir','veri':'Yeniden açınca aynı kayıt bir kez görünür','arama':'Görev ilk üç sonuçta bulunur','paket':'Kapalı arşivden aynı yayın üretilir'}
        for name,_,keys,path,mark,dep,group in hits[:3]:
            print(f'{name} · {keys} · {path} · {mark}\n  {dep} · Kabul: {accept[group]} · python3 -B System/Tools/paketle.py --test-grubu {group}')
        limit=3
    else:
        candidates=rows if args.kural else sorted(p for p in src if p.startswith('App/'))
        if args.bul:
            candidates=(f'{p}:{i} {line[max(0,n-35):n+100]}' for p in sorted(candidates,key=lambda p:'Dil/' in p) if '/Kutuphane/' not in p and not p.endswith('.png') for i,line in enumerate(src[p].decode().splitlines(),1) if (n:=norm(line).find(norm(query)))>=0)
        hits=sorted((x for x in candidates if norm(query) in norm(x)),key=lambda x:('Dil/' in x and not any(w in norm(query) for w in ('ceviri','sozluk')),query not in x))
        limit=35
        print('\n'.join(hits[:limit]))
    print(f'{min(limit,len(hits))}/{len(hits)} sonuç. Ekran veya işlemle daraltın.' if hits else 'Sonuç yok. Ekran adıyla veya --harita ile arayın.')

def tests(js,css,group=None):
    check(group is None or group in GROUPS,'Bilinmeyen test grubu: '+str(group))
    if group not in ('arama','paket'):
        subprocess.run(['node',str(ROOT/'System/Tests/finans.cjs'),group or 'all'],input=js,check=True)
    if group in (None,'gorunum'):
        for token in ['--bg:#0f1211','--lime:#b4ff5b','--card:#1e2226','max-width:720px','.crypto-rate-modes','.rules-debt-dialog','width:45.1px;height:45.54px','font-size:12.1px','width:15.4px;height:15.4px','.rules-card-current .stat-value{font-size:21px}','.rules-guide-tabs button[aria-selected=']:
            check(token in css.decode(),'Tasarım beklentisi — '+token)
    if group in (None,'arama','paket'):
        check_source_tests(collect(),group)

def check_source_tests(src,group):
    if group!='paket':
        for query,key in [('işlem kuru','KRP-002'),('islem kuru','KRP-002'),('bugunun kuru','KRP-002'),('kur çizgisi','KRP-004'),('kripto kur seçici','KRP-004'),('kredi masrafı','BOR-005'),('gecikme faizi','BOR-005'),('ekstre promptu','HAR-005'),('JSON ile harcama ekleme','HAR-002'),('yardım sekmeleri','UI-010'),('internet gelince ödeme iki defa görünüyor','VER-006'),('uzun kaynak isimleri kesiliyor','HAR-004'),('coin ekranında kur çizgisini incelt','KRP-004'),('bağlantı dönünce çift kayıt','VER-004')]:
            check(any(key in x[2] for x in targets(src,query)[:3]),'Görev bulunamadı: '+query)
        check(not targets(src,'') and not targets(src,'xyzzy'),'Bilinmeyen sorgu')
        check(norm('borçlar')==norm('Borclar'),'Türkçe harita')
    if group!='arama':
        key=DOCS+'RULES.md'
        lines=src[key].decode().splitlines()
        original=next(line for line in lines if line.startswith('| BOR-005'))
        for changed in [original.replace('BOR-005','BOR-004'), original.replace('BOR-005','bor_5'), '', original.replace('|', '| App/no-such-file.js ',3),original+' --test-grubu unknown']:
            altered=dict(src)
            altered[key]='\n'.join(changed if x==original else x for x in lines).encode()
            try: rules(altered)
            except (ValueError,RuntimeError,SystemExit): pass
            else: raise ValueError('Geçersiz karar tablosu kabul edildi: '+changed)
        check(label(56)=='Coingos_v56.zip' and 'deploy --only hosting --project persbalance' in src['deploy.sh'].decode(),'Hosting kapsamı')
    print('Kaynak kontrolleri geçti.')

def srcmap(s):
    return hashes({k:v for k,v in s.items() if k not in META})

def diff(x,y):
    return sorted(k for k in set(x)|set(y) if x.get(k)!=y.get(k))

def zipbytes(s,no):
    b=io.BytesIO()
    with zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED) as z:
        for k,v in sorted(s.items()):
            item=zipfile.ZipInfo('Coingos_v'+str(no)+'/'+k,(2026,1,1,0,0,0))
            item.external_attr=(0o100755 if k=='deploy.sh' else 0o100644)<<16
            z.writestr(item,v,zipfile.ZIP_DEFLATED,compresslevel=9)
    return b.getvalue()

def save_tree(p,files):
    check(not p.exists() and not p.is_symlink() and ROOT not in p.resolve().parents,'Boş ve kaynak dışında yeni hedef verin')
    p.mkdir(parents=True)
    for k,v in files.items():
        dst=p/k
        dst.parent.mkdir(exist_ok=True,parents=True)
        dst.write_bytes(v)

def label(no):
    return 'Coingos_v'+str(no)+'.zip'

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    g=ap.add_mutually_exclusive_group(required=True)
    for k in ['kontrol','test','fark']:g.add_argument('--'+k,action='store_true')
    for k in ['komut','yeni','paket','yayin-hazirla']:g.add_argument('--'+k,type=Path)
    for k in ['kural','bul','harita','gorev','test-grubu']:g.add_argument('--'+k)
    ap.add_argument('--beklenen',action='append',default=[])
    args=ap.parse_args()
    src=collect()
    state=json.loads(src[STATE]);no=state['no'];prev=json.loads(src[BASE])
    check(no==state['onceki']+1 and prev['no']==no-1,'Sürüm zinciri')
    closed=SEAL in src
    actual=hashes({k:v for k,v in src.items() if k!=SEAL})
    if closed:
        seal=json.loads(src[SEAL])
        problem=diff(actual,seal['kaynak'])
        check(no==seal['no'] and not problem,'Kapalı sürüm değişmiş — '+str(problem[:6]))
    rows=rules(src)
    if any(q is not None for q in (args.kural,args.harita,args.bul,args.gorev)):
        search(src,args,rows);return
    if args.test_grubu=='liste':print(', '.join(GROUPS));return
    if args.test_grubu in ('arama','paket'):
        check_source_tests(src,args.test_grubu);return
    out,js,css=build(src)
    current=srcmap(src)
    changed=diff(prev['kaynak'],current)
    if closed:
        check(hashes(out)==seal['yayin'],'Yayın dosyası doğrulanamadı')
    if args.fark:
        print('Kaynak farkları',*changed,sep='\n')
        print('Yayın farkları',*(diff(prev['yayin'],hashes(out)) or ['Yok']),sep='\n');return
    if args.kontrol:
        print('V%d • %s • %d kural • %d web dosyası • persbalance Hosting'%(no,'kapalı' if closed else 'taslak',len(rows),len(out)-2));return
    if args.test or args.test_grubu is not None: tests(js,css,args.test_grubu);return
    if args.yeni:
        check(closed,'Önce açık taslağı kapatın')
        del src[SEAL]
        src[BASE]=jsn({'no':no,'kaynak':current,'yayin':hashes(out)})
        src[STATE]=jsn({'no':no+1,'onceki':no,'onceki_kayit':digest(src[BASE])})
        for d in ('DURUM.md','YAYIN-NOTLARI.md'):
            src[DOCS+d]=(f'# V{no+1} [TASLAK]\n\n').encode()+src[DOCS+d]
        save_tree(args.yeni,src);print('Yeni taslak V'+str(no+1));return
    if args.paket:
        check(not closed and args.paket.name==label(no),'Açık taslak ve doğru sürüm adı gerekli')
        check(ROOT not in args.paket.resolve().parents and not args.paket.exists(),'Hedef yeni ve taslak dışında olmalı')
        check(state.get('onceki_kayit')==digest(src[BASE]),'Önceki kayıt değişti')
        check(set(changed)==set(args.beklenen),'Beklenen ile gerçek değişiklikler farklı — '+str(sorted(set(changed)^set(args.beklenen))[:12]))
        for n in ('DURUM.md','YAYIN-NOTLARI.md'):
            check(DOCS+n in changed and b'[TASLAK]' not in src[DOCS+n] and ('V'+str(no)).encode() in src[DOCS+n],n+' güncellenmeli')
        tests(js,css)
        src[SEAL]=jsn({'no':no,'kaynak':actual,'yayin':hashes(out)})
        payload=zipbytes(src,no)
        with args.paket.open('xb') as fh: fh.write(payload)
        print(args.paket.name,digest(payload));return
    check(closed,'Önce teslim ZIP’ini oluşturun')
    if args.yayin_hazirla:save_tree(args.yayin_hazirla,out);print('Hazır • persbalance • yalnız Hosting');return
    if args.komut:
        check(args.komut.name==label(no),'ZIP adı uyumsuz')
        payload=args.komut.read_bytes()
        with zipfile.ZipFile(io.BytesIO(payload)) as z:
            prefix='Coingos_v'+str(no)+'/'
            check(len(z.namelist())==len(src) and all(z.read(prefix+k)==v for k,v in src.items()),'ZIP içeriği uyuşmuyor')
        print('Geri dönüş: kullanıcı yedeğini koruyun, kuyrukları eşitleyin ve eski sekmeleri kapatın. Manuel financing-cost kaydı varsa V54 uygun değildir. Hosting geri dönüşü veriyi geri almaz.',file=sys.stderr)
        print(src[TOOL+'cloud-shell.sablon'].decode().replace('@@SURUM@@',str(no)).replace('@@OZET@@',digest(payload)).strip())

SHELL_V53='78b05a45eb4b655bbc2a1a5942ea7a6bb825ee5105a6b812a49fe4ad421933ba'
if __name__=='__main__':
    try:main()
    except (ValueError,OSError,KeyError,zipfile.BadZipFile,subprocess.CalledProcessError) as exc:
        sys.exit('Kontrol durdu — '+str(exc)[:520])
