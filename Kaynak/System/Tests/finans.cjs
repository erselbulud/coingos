'use strict';
// V53 ile aynı derlenmiş kod. Yalnız test ortamında iç işlevleri okuyup ağsız çalıştırır.
const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
const source = fs.readFileSync(0,'utf8');
const start=source.indexOf('var RulesRuntime='), finish=source.indexOf('globalThis.RulesRuntime=');
const boot=source.indexOf('(()=>{var Pr=Object.create',finish), end=source.indexOf('function Ir(',boot);
assert(start>0 && finish>start && boot>finish && end>boot,'Test girişleri değişti. Test bağdaştırıcısını kontrol edin.');
const env={console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,structuredClone,URL,Intl};
env.window=env;env.document={addEventListener(){},querySelector(){return null}};env.navigator={onLine:true};env.setTimeout=setTimeout;env.clearTimeout=clearTimeout;env.addEventListener=env.removeEventListener=()=>{};
const engine=source.slice(start,finish).replace(/return\s+va\(Nn\)/,'return {finance:Ua(), migrate:Iu, valid:$r, remote:Ml, importExpenses:oh,queue:dp,service:Hl,init:Jc,reconcile:as,flows:Ps,guide:id,defaultPrompt:defaultExpensePrompt, translate:si}');
const legacy=source.slice(boot,end)+'return {...cr(),pages:Aa}})()';
const api=vm.runInNewContext(engine+';({core:RulesRuntime,legacy:'+legacy+'})',env,{timeout:3000});
const {finance:f,migrate,valid,remote,importExpenses}=api.core, l=api.legacy;
let total=0;
const group=process.argv[2]||'all';
function testGroup(title){
 if(/ekranı/.test(title))return 'gorunum';
 if(/ekstre/i.test(title))return 'ekstre';
 if(/veri biçimine|hesaplar|revizyon|Mükerrer|Oturum|parçası/.test(title))return 'veri';
 return 'finansman';
}
async function test(title,fn,area=testGroup(title)){if(group!=='all'&&area!==group)return;try{await fn();total++}catch(e){console.error(title);throw e}}
function dbMock(){
  const cache=new Map();
  const snap=k=>({exists:()=>cache.has(k),data:()=>structuredClone(cache.get(k))});
  const opts={db:cache,doc:(_, ...path)=>path.join('/'),getDoc:async k=>snap(k),serverTimestamp:()=>0,
   runTransaction:async(db,fn)=>{
     const batch=new Map();
     await fn({get:async k=>snap(k),set:(k,v)=>{batch.set(k,structuredClone(v))}});
     for(const [k,v] of batch)db.set(k,v);
   }};
  return {cache,open:(owner,isCurrent)=>remote({...opts,owner,isCurrent})};
}
async function main(){
 await test('Altı giriş ekranı',()=>{
    const paths=['Dashboard','Income','Transactions','Investments','Crypto','Assets'];
    assert.equal(Object.keys(l.pages).length,6);
    for(const path of paths){const p=l.pages['Finance-'+path+'.html'];assert(p.html.length>100);assert.equal(typeof p.initialize,'function')}
    assert(l.pages['Finance-Assets.html'].html.includes('debtsView'));
 });
 await test('Ondalık hassasiyeti',()=>assert.equal(f.rat('0.1').add('0.2').text(),'0.3'));
 await test('18 basamak ve aşım',()=>{assert.equal(f.rat('0.000000000000000001').text(),'0.000000000000000001');assert.throws(()=>f.rat('0.0000000000000000001'))});
 await test('Simetrik yuvarlama',()=>{assert.equal(f.rat('2.5').round(),3);assert.equal(f.rat('-2.5').round(),-3)});
 await test('TL ve dolar karşılıkları',()=>{assert.equal(f.pair('100','TRY','40').USD.text(),'2.5');assert.equal(f.pair('2.5','USD','40').TRY.text(),'100')});
 await test('Geçersiz kur ve para birimi',()=>{assert.throws(()=>f.pair('1','TRY','0'));assert.throws(()=>f.pair('1','XXX','42'))});
 await test('Türkçe tutar',()=>assert.equal(l.Finance.parseDecimal('1.250,50',2),125050));
 await test('Sıfır tutar ve kuruş hassasiyeti',()=>{assert.throws(()=>l.Finance.parseDecimal('0',2));assert.throws(()=>l.Finance.parseDecimal('1,234',2))});
 await test('Kuruş ve mikro kur',()=>assert.equal(l.Finance.usdCents(10000,40000000),250));
 await test('Ayın son günü',()=>{assert.equal(f.addMonths('2024-01-31',1),'2024-02-29');assert.equal(f.addMonths('2026-12-31',2),'2027-02-28')});
 await test('Takvim doğrulama',()=>{assert(f.date('2024-02-29'));assert(!f.date('2026-02-29'))});
 await test('Banka taksit kalemleri',()=>assert.equal(f.amortize({gross:'100',net:'98',deductions:'2',bankPlan:[{date:'2026-01-01',principal:'100',interest:'2.5',fee:'1'}]}).rows[0].total,'103.5'));
 await test('Kredi brüt ve net tutarsızlığı',()=>assert.throws(()=>f.amortize({gross:'100',net:'99',deductions:'3'})));
 await test('Eksik geri ödeme planı',()=>assert.throws(()=>f.amortize({gross:'100',net:'100',bankPlan:[{date:'2026-01-01',principal:'99',interest:'0'}]})));
 await test('Kripto adet × fiyat + ücret',()=>assert.equal(l.CryptoBook.total('0.5','40','0.25'),2025));
 await test('Sıfır adet',()=>assert.throws(()=>l.CryptoBook.decimal('0')));
 await test('Portföy değer ölçeği',()=>assert.equal(l.Portfolio.valueCents(150000000,200),300));
 await test('Geçersiz ekstre',async()=>{await assert.rejects(importExpenses('[]',{}));await assert.rejects(importExpenses('bozuk',{}))});
 const raw=Object.fromEntries(Object.values(l.keys).map(k=>[k,l.empty(k)])),state=migrate(raw);
 await test('Eski kayıttan yeni veri biçimine geçiş',()=>{assert(valid(state));assert(f.valid(state.finance));assert.equal(Object.keys(raw).length,6);assert(!valid({...state,revision:-1}))});
 const db=dbMock(),a=db.open('test-a'),b=db.open('test-b'),op={id:'op1',state:{...state,revision:1},expectedRevision:0};
 await test('Kurgusal hesaplar ayrı yollarda',async()=>{await a.write(op);assert.equal(await b.read(),null);assert([...db.cache.keys()].every(k=>k.startsWith('users/test-a/data/')))});
 await test('Okuma ve revizyon',async()=>{const result=await db.open('test-a').read();assert.equal(result.revision,1);assert(valid(result))});
 await test('Mükerrer işlem',async()=>{const before=JSON.stringify([...db.cache]);await a.write(op);assert.equal(JSON.stringify([...db.cache]),before)});
 await test('Eski revizyonun reddi',async()=>{await assert.rejects(a.write({...op,id:'op2'}),e=>e.conflict===true)});
 await test('Oturum değişikliği',async()=>{await assert.rejects(db.open('test-a',()=>false).write(op))});
 await test('Bozuk kayıt parçası',async()=>{const key=[...db.cache.keys()].find(k=>k.includes('mechanisms-v3-'));assert(key);db.cache.get(key).data+='x';await assert.rejects(db.open('test-a').read())});
 await test('Finansman gideri ve nakit ayrımı',()=>{
   const book=f.empty(),base={currency:'TRY',rate:'40'};
   book.opening={date:'2025-01-01',cash:'10000',positions:[],assets:[],debts:[],receivables:[]};
   const loan={...base,id:'open',date:'2025-01-02',type:'loan-open',debtId:'L',amount:'1000',net:'970',deductions:'20',insurance:'10'};
   const pay={...base,id:'pay',date:'2025-01-03',type:'loan-manual-pay',debtId:'L',amount:'115',principal:'100',interest:'10',fee:'3',lateInterest:'2'};
   const refund={...base,id:'return',date:'2025-01-04',type:'refund',relatedId:'open',amount:'5'};
   for(const cancelled of [false,true]){
    book.events=[loan,{...pay,voided:cancelled},refund];
    const state=f.state(JSON.parse(JSON.stringify(book)),'2025-01-05'),report=f.report(book,'2025-01-01','2025-01-05');
    assert.equal(state.cash.text(),cancelled?'10975':'10860');assert.equal(state.debts.L.text(),cancelled?'1000':'900');
    assert.equal(report.categories['financing-cost'].TRY.text(),cancelled?'25':'40');
    assert.equal(report.expense.TRY.text(),cancelled?'25':'40');if(!cancelled)assert.equal(report.expense.USD.text(),'1');
    const flows=api.core.flows({...book,archive:[pay],events:[...book.events,{...pay,id:'ignored',openingReference:true}]});
    assert.equal(flows.reduce((a,v)=>a+v.value.TRY.round(),0),cancelled?25:40);
   }
   book.events=[loan,{...pay,amount:'102',interest:'0',fee:'0'}];
   assert.equal(f.state(book,'2025-01-05').cash.text(),'10868');
   const plan={id:'L',name:'Loan',plan:{rows:[{id:'one',date:pay.date,principal:'100',interest:'10',fee:'3'}]}};
   book.loans=[plan];book.events=[loan,{...pay,type:'loan-pay',installmentId:'one'}];assert.equal(f.state(book,'2025-01-05').debts.L.text(),'900');
   book.events=[loan,{...pay,type:'loan-early',amount:'1015',principal:'1000'}];assert.equal(f.state(book,'2025-01-05').debts.L.text(),'0');
   book.events=[loan,{...pay,amount:'102',interest:'0',fee:'0'}];
   assert.equal(api.core.flows(book).filter(x=>x.id==='pay:late')[0].value.TRY.text(),'2');
 },'finansman');
 await test('Katalog ve JSON sınırları',async()=>{
    env.FinanceCore=l.Finance;
    const cats=l.Finance.categories, service={decimal:n=>f.rat(n).text(),history:{fx:async()=>({value:'40'})}};
    const line={date:'2025-01-02',amountTL:'10',description:'Test',category:'financing-cost'};
    const parse=async rows=>JSON.parse(await importExpenses(JSON.stringify(rows),service));
    for(const category of ['financing-cost','Finansman Maliyeti','Financing Cost']){
      const [item]=await parse([{...line,category}]),initial=migrate(raw),copy=JSON.parse(JSON.stringify(raw));initial.finance.opening={date:'2025-01-01',cash:'10000',positions:[],assets:[],debts:[],receivables:[]};copy.expenses.records=[{id:'import',date:item.date,description:item.description,category:item.category,amountKurus:Math.round(Number(item.amountTL)*100),rateMicros:40000000}];const saved=api.core.reconcile(initial,copy,{catalog:l.catalog});assert.equal(api.core.flows(saved.finance)[0].value.TRY.text(),'10');
    }
    const list=api.core.defaultPrompt(cats).split('Kullanabileceğin kategoriler şunlardır: ')[1].split('.\n')[0];
    assert.deepEqual(list.split(', '),Array.from(cats,c=>c.name));assert.equal(cats.length,11);
    for(const category of ['financing-cost','Finansman Maliyeti','Financing Cost'])assert.equal((await parse([{...line,category}]))[0].category,line.category);
    assert.equal((await parse(Array(5000).fill(line))).length,5000);
    for(const rows of [[],Array(5001).fill(line),[line,{...line,category:'unknown'}]])await assert.rejects(parse(rows));
    assert.deepEqual((await parse(Array.from(cats,c=>({...line,category:c.name})))).map(x=>x.category),Array.from(cats,c=>c.id));
 },'ekstre');
 await test('Elle girilmiş finansman kaydı ve yeniden açılış',async()=>{
    const copy=JSON.parse(JSON.stringify(raw));copy.expenses.records=[{id:'manual',date:'2025-01-02',category:'financing-cost',description:'Fee',amountKurus:1000,rateMicros:40000000}];
    const initial=migrate(raw);initial.finance.opening={date:'2025-01-01',cash:'10000',positions:[],assets:[],debts:[],receivables:[]};const saved=api.core.reconcile(initial,copy,{catalog:l.catalog});assert(valid(saved));const reopened=JSON.parse(JSON.stringify(saved)),e=reopened.finance.events.find(e=>e.type==='expense');assert(e);assert.equal(e.category,'financing-cost');
    const edited=JSON.parse(JSON.stringify(reopened.legacy));edited.expenses.records[0].amountKurus=1200;const updated=api.core.reconcile(reopened,edited,{catalog:l.catalog});assert(valid(updated));const result=JSON.parse(JSON.stringify(updated));assert.equal(result.finance.events.filter(x=>x.id===e.id).length,1);assert.equal(api.core.flows(result.finance)[0].value.TRY.text(),'12');const db=dbMock(),remote={...db.open('restore-demo'),listen:()=>()=>{}},device=new Map(),local={read:async id=>device.get(id),write:async(id,v)=>device.set(id,structuredClone(v))};
    const open=()=>api.core.service({owner:'restore-demo',legacy:raw,baseRevisions:{},keys:l.keys,catalog:l.catalog,Finance:l.Finance,CryptoBook:l.CryptoBook,Balance:l.Balance,Portfolio:l.Portfolio,notify:()=>{},onChange:()=>{},market:{state:()=>({prices:new Map()}),refresh:async()=>{}},local,remote});
    await remote.write({id:'seed',expectedRevision:0,state:{...result,revision:1}});
    const session=await open(),backup=JSON.stringify(session.backup());await session.importBackup(backup);await session.importBackup(backup);const again=await open(),restored=again.peek().finance.events.filter(x=>x.id===e.id);assert.equal(restored.length,1);for(const k of ['date','currency','rate','category','amount'])assert.equal(restored[0][k],result.finance.events.find(x=>x.id===e.id)[k]);
    e.category='unknown';assert(!valid(reopened));assert.throws(()=>session.parseBackup({version:3,state:reopened}));assert.equal(again.peek().finance.events.find(x=>x.id===e.id).amount,'12');
 },'veri');
 await test('Kılavuz içerikleri ve klavye',()=>{
   const text=api.core.guide.toString();assert(text.includes('ArrowRight')&&text.includes('ArrowLeft')&&text.includes('Home')&&text.includes('End'));
   const dict=api.core.translate;for(const title of ['Başlarken','Genel Bakış','Gelirler','Harcamalar','Yatırımlar','Kripto','Varlıklar','Borçlar','Kredi Kartları'])assert.notEqual(dict(title,'en'),title);
 },'kilavuz');
 
 await test('Kuyruk, kayıp yanıt ve ikinci hesap',async()=>{
   const fake=dbMock(),device=new Map(),local={read:async id=>structuredClone(device.get(id)),write:async(id,v)=>device.set(id,structuredClone(v))};
   let online=false,lose=true;
   const server=fake.open('A'),remote={...server,write:async op=>{await server.write(op);if(lose){lose=false;throw Error('offline')}}};
   const connect=(owner,remote)=>api.core.queue({owner,initial:state,remote,local,online:()=>online,notify(){},onChange(){}});
   const first=await connect('A',remote);await first.change(s=>{s.finance.events.push({id:'payment',type:'loan-manual-pay',date:'2025-01-03',debtId:'loan',amount:'115',principal:'100',interest:'10',fee:'3',lateInterest:'2',rate:'40',currency:'TRY'});s.revision++;return s});assert.equal(first.status().pending,1);
   const second=await connect('B',fake.open('B'));assert.equal(second.status().pending,0);assert.equal(second.get().finance.events.length,0);
   online=true;await first.sync();assert.equal(first.status().pending,1);await first.sync();assert.equal(first.status().pending,0);assert.equal((await server.read()).finance.events.filter(e=>e.id==='payment').length,1);assert.equal(await fake.open('B').read(),null);
 },'veri');
 await test('Kart alışverişi ve ödeme',()=>{
 const book=f.empty();book.opening={date:'2025-01-01',cash:'10000',positions:[],assets:[],debts:[],receivables:[]};book.cards=[{id:'C',name:'Card',limit:'1000'}];book.events=[{date:'2025-01-02',id:'shop',type:'expense',cardId:'C',currency:'TRY',category:'other',amount:'500',rate:'40'},{date:'2025-01-03',id:'paid',type:'card-manual-pay',cardId:'C',currency:'TRY',amount:'500',principal:'500',rate:'40'}];const report=f.report(book,'2025-01-01','2025-01-05');assert.equal(report.expense.TRY.text(),'500');assert.equal(report.state.cash.text(),'9500');
 },'finansman');
 assert(total>0,'Hiç test seçilmedi');
 console.log(total+' yerel senaryo geçti. Firebase bağlantısı ve gerçek müşteri verisi kullanılmadı.');
}
main().catch(err=>{console.error(err.stack.slice(-600));process.exitCode=1});
