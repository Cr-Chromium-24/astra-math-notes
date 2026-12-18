// Run: node strict-outer-equal-fork-overlay-v1.js strict-triangle-outer-v3.js
// A small post-processing overlay on the independently audited row checker.
function equalForkOverlay(original) {
  const marker="const result=Array(8).fill(0)";
  const wildcard="const high=[63]; // unrestricted other exterior corner";
  if(!original.includes(marker)||!original.includes(wildcard))
    throw new Error("Use the audited exterior v3 input.");
  const prior=original.slice(0,original.indexOf(marker)).replace(
    wildcard, "const high=[i===0?targetMask:63]; // one specified equal tip");
  const addon=`
const labels=[[null,0,1],[0,null,2],[1,2,null]];
const pname=j=>pairs[j].join("");
function cutMenus(w,es,flip,a,b,missing) {
  const c=3-a-b, here=w[a], eq=missing===here.m;
  const bitAt=(f,j)=>side(es[f],j)^((flip>>f)&1);
  const inherited=Array(6).fill(0);
  for(const x of [b,c]){
    const y=3-a-x, e=labels[a][x], f=labels[a][y];
    for(const j of a<x?es[e].x:es[e].y){
      const tag=bitAt(f,j)^Number(x===b); // reverse along AB, keep along AC
      for(const h of pairs[j])inherited[h]|=1<<tag;
    }
  }
  const shared=colors.filter(h=>h!==here.m&&h!==missing), out=[];
  for(let m=0;m<1<<shared.length;m++){
    const role=colors.map(h=>shared.includes(h)?(m>>shared.indexOf(h))&1:-1);
    if(shared.some(h=>inherited[h]!==0&&inherited[h]!==1<<role[h]))continue;
    const cuts=here.g.filter(j=>pairs[j].every(h=>role[h]>=0)&&role[pairs[j][0]]!==role[pairs[j][1]]);
    if(cuts.length>2||eq&&cuts.length!==2)continue;
    let tags=[];
    for(const j of cuts){
      const v=[];
      for(const f of [labels[a][b],labels[a][c]])for(const h of pairs[j])
        if(es[f].v[h]>=0)v.push(es[f].v[h]^((flip>>f)&1));
      if(v.some(x=>x!==v[0]))break;
      tags.push(v[0]);
    }
    if(tags.length!==cuts.length||tags.length===2&&tags[0]===tags[1])continue;
    const activate=cuts.filter(j=>eq||pairs[j].every(h=>!here.g.includes(index(h,missing))));
    if(!out.some(p=>JSON.stringify(p)===JSON.stringify(activate)))out.push(activate);
  }
  return out;
}
let targetMask=63;
const rows=[];
for(const bs of profiles)for(const cs of profiles){
  const a=profiles[5][0];
  for(const b of bs)for(const c of cs){
    if(new Set([a.m,b.m,c.m]).size<3)continue;
    for(const e of options(a,b))for(const f of options(a,c))for(const g of options(b,c)){
      if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(c,f,g,f.y,g.y))continue;
      const w=[a,b,c], es=[e,f,g];
      for(let flip=0;flip<8;flip++){
        if(!consistentArmProducts(es,flip))continue;
        for(const m of [a.m,c.m]){
          targetMask=63^bit(m);
          if(!jointly(w,es,flip,7))continue;
          const A=cutMenus(w,es,flip,0,2,m), C=cutMenus(w,es,flip,2,0,m);
          if(!A.length||!C.length)throw new Error("Expected nonempty role menus.");
          for(const u of A)for(const v of C){
            const j=[...new Set([...u,...v])];
            const deg=colors.filter(h=>h!==m).map(h=>j.filter(k=>pairs[k].includes(h)).length).sort();
            if(j.length!==3||JSON.stringify(deg)!=="[1,1,1,1,2]")throw new Error("Nonfork activation menu.");
          }
          rows.push({missing:w.map(q=>q.m),tipMissing:m,flip,atO:A.map(v=>v.map(pname)),atQ:C.map(v=>v.map(pname))});
        }
      }
    }
  }
}
if(rows.length!==4)throw new Error("Expected exactly four feasibility profiles.");
return rows;
`;
  return new Function(prior + addon)();
}
if(typeof require==="function") {
  const original=require("node:fs").readFileSync(process.argv[2],"utf8");
  console.log(JSON.stringify(equalForkOverlay(original),null,2));
}
