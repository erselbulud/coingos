const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
function reader(dir){
 const file=fs.readdirSync(dir).find(p=>/^app-.*\.js$/.test(p)),s=fs.readFileSync(path.join(dir,file),'utf8');
 const a=s.indexOf('var RulesRuntime='),b=s.indexOf('globalThis.RulesRuntime='),c=s.indexOf('(()=>{var Pr=Object.create',b),d=s.indexOf('function Ir(',c);
 assert(a>0&&b>a&&c>b&&d>c);
 const e={console,crypto:require('node:crypto').webcrypto,TextEncoder,TextDecoder,structuredClone,URL,Intl,document:{addEventListener(){}}};e.window=e;
 return vm.runInNewContext(s.slice(a,b).replace(/return\s+va\(Nn\)/,'return {migrate:Iu,valid:$r,reconcile:as}')+';({core:RulesRuntime,legacy:'+s.slice(c,d)+'return cr()})()})',e)
}
const [fresh,previous,older]=process.argv.slice(2).map(reader);
function record(api,category){
 const l=api.legacy,c=api.core,raw=Object.fromEntries(Object.values(l.keys).map(k=>[k,l.empty(k)])),initial=c.migrate(raw);
 initial.finance.opening={date:'2025-01-01',cash:'10000',positions:[],assets:[],debts:[],receivables:[]};
 const edits=structuredClone(raw);edits.expenses.records=[{id:'manual',date:'2025-01-02',category,description:'Fee',amountKurus:1200,rateMicros:40000000}];
 return c.reconcile(initial,edits,{catalog:l.catalog});
}
for(const engine of [fresh,previous]){
 const manual=record(engine,'financing-cost'),ordinary=record(engine,'other');
 for(const reader of [fresh,previous])assert(reader.core.valid(structuredClone(manual)));
 assert(older.core.valid(structuredClone(ordinary)));assert(!older.core.valid(structuredClone(manual)));
}
console.log('V55 ve V56 karşılıklı manuel kategori okuması ve eski okuyucu sınırı doğrulandı.');
