// Run: node strict-outer-not-all-repeat-overlay-v2.js strict-triangle-outer-v3.js
function notAllRepeat(original){
  const marker="const result=Array(8).fill(0)", wildcard="const high=[63]; // unrestricted other exterior corner";
  if(!original.includes(marker)||!original.includes(wildcard))throw new Error("Use audited exterior v3.");
  const prior=original.slice(0,original.indexOf(marker)).replace(wildcard,"const high=[masks[i]];");
  const addon=`
let masks=[63,63,63];const count={inputProfiles:0,allRepeatProfiles:0};
for(const bs of profiles)for(const cs of profiles){
 const a=profiles[5][0];
 for(const b of bs)for(const c of cs){
  if(new Set([a.m,b.m,c.m]).size<3)continue;
  for(const e of options(a,b))for(const f of options(a,c))for(const g of options(b,c)){
   if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(c,f,g,f.y,g.y))continue;
   const w=[a,b,c],es=[e,f,g];
   for(let flip=0;flip<8;flip++){
    if(!consistentArmProducts(es,flip))continue;
    masks=[63,63,63];
    if(!jointly(w,es,flip,7))continue;
    count.inputProfiles++;
    let found=false;
    for(const x of [a.m,c.m])for(const y of [a.m,b.m])for(const z of [b.m,c.m]){
      if(found)continue;
      masks=[x,y,z].map(j=>63^bit(j));
      if(jointly(w,es,flip,7))found=true;
    }
    if(found)count.allRepeatProfiles++;
   }
  }
 }
}
if(count.allRepeatProfiles!==0)throw new Error("All-parent-repeating case survived.");
return count;

`;
  return new Function(prior+addon)();
}
if(typeof require==="function"){
  console.log(JSON.stringify(notAllRepeat(require("node:fs").readFileSync(process.argv[2],"utf8"))));
}
