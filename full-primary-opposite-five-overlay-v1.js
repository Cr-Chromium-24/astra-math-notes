// Node 18+, run beside the frozen full-primary certificate.
const fs=require("node:fs"),path=require("node:path");
const src=fs.readFileSync(path.join(__dirname,"full-primary-double-low-attachment-v1.js"),"utf8");
function add(s,needle,text){
  if(s.split(needle).length!==2)throw Error("Unexpected dependency source");
  return s.replace(needle,text);
}
let augmented=add(src,'const stage=[0,0,0,0,0],','const overlay=[]; const stage=[0,0,0,0,0],');
augmented=add(augmented,'  if(!surviving.length)continue;',`  if(!surviving.length)continue;
  overlay.push({aMissing:a.m,bMissing:b.m,aActive:a.h,bActive:b.h,aCuts:f.x});`);
augmented=add(augmented,'console.log(JSON.stringify({stage,bridge,residual,anomalies}));','console.log(JSON.stringify({overlay,stage,bridge,residual,anomalies}));');
let out;
new Function("console",augmented)({log:s=>{out=JSON.parse(s);}});
if(!out||out.anomalies.some(x=>x)||out.overlay.length!==4||out.residual[0]!==out.overlay.length)throw Error("Unexpected parent certificate result");
const p=Array.from({length:6},(_,a)=>Array.from({length:5-a},(_,k)=>[a,a+k+1])).flat();
const n={};
for(const q of out.overlay){
  const aH=q.aActive.map(e=>p[e].join("")).sort().join(" ");
  const bH=q.bActive.map(e=>p[e].join("")).sort().join(" ");
  const wanted=q.bMissing===2?["03 04 35","01"]:q.bMissing===3?["01 02 25","04"]:null;
  if(q.aMissing!==5||aH!=="13 14 24"||!wanted||bH!==wanted[0]||
     !q.aCuts.some(e=>p[e].join("")===wanted[1]))throw Error("Unclassified full-primary motif");
  n[q.bMissing]=(n[q.bMissing]||0)+1;
}
console.log(JSON.stringify(n));