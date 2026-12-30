"""Kapalı Coingos paketinden geçici iki sürüm üretir. Ağ ve Firebase kullanmaz."""
from pathlib import Path
import sys, tempfile, shutil, subprocess, zipfile

ROOT=Path(__file__).resolve().parents[2]
def call(root,*args,ok=True):
    p=subprocess.run([sys.executable,'-B',str(root/'System/Tools/paketle.py'),*map(str,args)],capture_output=True)
    if (p.returncode==0)!=ok: raise RuntimeError(str(args)+' '+p.stderr.decode(errors='replace')[-450:])
    return p.stdout

def web(root,path):
    call(root,'--yayin-hazirla',path)
    folder=path/'public'
    assert len(list(folder.glob('*')))==14
    assert not any(f.name in {'System','AGENTS.md','App'} for f in folder.rglob('*'))
    return [next(folder.glob('app-*.'+k)).read_bytes() for k in ('js','css')]

def test():
    import json
    v=json.loads((ROOT/'System/Tools/surum.json').read_bytes())['no']
    with tempfile.TemporaryDirectory(prefix='coingos-test-') as td:
        top=Path(td)
        src=ROOT
        call(src,'--kontrol')
        prev=web(src,top/'initial')
        for i,file in enumerate(['App/Stil/kripto-kur.css','App/Ekranlar/Gelirler/ekran.js']):
            n=v+i+1
            trial=top/f'draft {n}'
            call(src,'--yeni',trial)
            call(src,'--yeni',trial,ok=False)
            call(trial,'--yeni',top/'denied',ok=False)
            bad=trial/'App/Statik/ekstra.json'
            bad.write_text('{}')
            call(trial,'--kontrol',ok=False)
            bad.unlink()
            expected=[]
            for doc in ['System/Docs/YAYIN-NOTLARI.md','System/Docs/DURUM.md']:
                p=trial/doc
                p.write_bytes(p.read_bytes().replace(b'[TASLAK]',b'Gecici deneme'))
                expected.extend(['--beklenen',doc])
            change=trial/file
            change.write_bytes(change.read_bytes()+b'\n/* yerel deneme */\n')
            bundle=top/f'Coingos_v{n}.zip'
            call(trial,'--paket',bundle,*expected,ok=False)
            call(trial,'--paket',bundle,*expected,'--beklenen',file)
            call(trial,'--paket',bundle,*expected,'--beklenen',file,ok=False)
            with zipfile.ZipFile(bundle) as z:
                assert len(z.namelist())==len(set(z.namelist()))
                assert all(k.startswith(bundle.stem+'/') and '..' not in k.split('/') for k in z.namelist())
                z.extractall(top)
            src=top/bundle.stem
            call(src,'--kontrol')
            script=call(src,'--komut',bundle)
            if shutil.which('bash'):subprocess.run(['bash','-n'],input=script,check=True)
            now=web(src,top/f'web {n}')
            assert now[i]==prev[i] and now[1-i]!=prev[1-i]
            prev=now
        (src/file).write_bytes(b'gecersiz')
        call(src,'--kontrol',ok=False)
        call(ROOT,'--kontrol')
        print(f'V{v} → V{v+1} → V{v+2} geçici sürüm zinciri, kapsam ve değişmeyen dosya kontrolleri geçti.')
if __name__=='__main__':test()
