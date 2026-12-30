// Ağsız tarayıcı provası: yerel CSS ve gerçek kılavuz bileşeni.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),vm=require('node:vm');
const {spawnSync}=require('node:child_process'),assert=require('node:assert/strict');
const [browser,web]=process.argv.slice(2),root=path.resolve(__dirname,'../..'),dir=fs.mkdtempSync(path.join(os.tmpdir(),'coingos-ui-'));
const asset=ext=>fs.readFileSync(path.join(web,fs.readdirSync(web).find(n=>n.endsWith(ext))),'utf8');
const js=asset('.js'),css=asset('.css'),guide=fs.readFileSync(path.join(root,'App/Ortak/yardim.js'),'utf8').split('function sd(')[0];
const code=js.slice(js.indexOf('var RulesRuntime='),js.indexOf('globalThis.RulesRuntime=')).replace(/return\s+va\(Nn\)/,'return {t:si}');
const env={window:{},document:{addEventListener(){}},console,Intl,URL,TextDecoder,TextEncoder};
vm.runInNewContext(code,env);
const titles=[...guide.split('const t=text')[0].matchAll(/^    "(.+?)"[,]?$/gm)].map(m=>m[1]);
const tr=Object.fromEntries(titles.map(t=>[t,env.RulesRuntime.t(t,'en')]));
const promptCode=['ekstre-talimatlari.js','ekstre-aktarimi.js'].map(n=>fs.readFileSync(path.join(root,'App/Ekranlar/Harcamalar',n),'utf8')).join('\n');
const checks=`const menu=document.querySelector('nav');id(menu,null);menu.firstChild.click();
const tabs=[...document.querySelectorAll('[role=tab]')],panel=document.querySelector('[role=tabpanel]'),dlg=document.querySelector('dialog[open]');
if(tabs.length!==9||!dlg.open)throw Error('open');
for(const tab of tabs){tab.click();if(panel.firstChild.textContent!==tab.textContent||panel.querySelectorAll('li').length<2)throw Error('tab')}
tabs[8].dispatchEvent(new KeyboardEvent('keydown',{key:'Home'}));if(tabs[0].tabIndex!==0)throw Error('home');
tabs[0].dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}));if(tabs[8].tabIndex!==0)throw Error('wrap');
if(dlg.getBoundingClientRect().width>innerWidth+1)throw Error('overflow');dlg.close();
let copied;Object.defineProperty(navigator,'clipboard',{value:{writeText:text=>{copied=text;return Promise.resolve()}}});
const cache=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)}});
globalThis.FinanceCore={categories:[{name:'Finansman Maliyeti'},{name:'Deneme'}]};
Hu(window,'test');const q=s=>document.querySelector(s),edit=q('[data-prompt-edit]'),reset=q('[data-prompt-reset]'),input=q('.rules-expense-prompt-text');
q('.rules-expense-prompt-trigger button').click();const original=input.value;if(!original.includes('Deneme'))throw Error('catalog');
edit.click();input.value='özel';edit.click();q('.rules-expense-prompt-copy').click();if(copied!=='özel')throw Error('copy');reset.click();if(input.value!==original)throw Error('reset');
document.body.dataset.pass='yes';`;
try{
const widths=[320,390,720,721,1366],frames=[];
for(const lang of ['tr','en'])for(const width of widths){
const src='<meta charset=utf-8><meta name=viewport content="width=device-width"><style>'+css+'</style><nav></nav><dialog id="bulkExpenseDialog"><div class="expense-import-tools"></div></dialog><script>globalThis.CoingosI18n={t:x=>('+JSON.stringify(lang==='en'?tr:{})+')[x]||x};'+guide+';'+promptCode+';try{'+checks+'}catch(e){document.body.dataset.pass=e.message}</script>';
frames.push('<iframe style="border:0;width:'+width+'px;height:768px" srcdoc="'+src.replaceAll('&','&amp;').replaceAll('"','&quot;')+'"></iframe>')}
const file=path.join(dir,'test.html');fs.writeFileSync(file,'<meta charset=utf-8>'+frames.join('')+'<script>window.onload=()=>{document.title=[...document.querySelectorAll("iframe")].map(f=>f.contentDocument.body.dataset.pass).join(",")}</script>');
const out=spawnSync(browser,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--no-default-browser-check','--host-resolver-rules=MAP * ~NOTFOUND','--user-data-dir='+path.join(dir,'profile'),'--dump-dom',require('node:url').pathToFileURL(file).href],{encoding:'utf8',maxBuffer:25e6,timeout:60000});
assert(out.stdout?.includes('<title>'+Array(10).fill('yes').join(',')+'</title>'),(out.stdout||'').match(/<title>[^<]*/)?.[0]||String(out.error||out.stderr).slice(-400));console.log('Kılavuz: 5 genişlik × 2 dil, sekmeler ve klavye geçti.');
}finally{fs.rmSync(dir,{recursive:true,force:true,maxRetries:4,retryDelay:200})}
