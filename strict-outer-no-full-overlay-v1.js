// Run: node strict-outer-no-full-overlay-v1.js strict-triangle-outer-v3.js
function noFullOverlay(original){
  const split="const result=Array(8).fill(0)";
  const solve="  function solve(d){";
  if(!original.includes(split)||!original.includes(solve))
    throw new Error("Use the audited exterior v3 input.");
  const prior=original.slice(0,original.indexOf(split)).replace(solve,`
  for(const [phase,j,mask] of compulsoryArmColumns)for(const k of [0,2]){
    const idx=phase*18+6*k+j;
    d[idx]=d[idx].filter(m=>(m&mask)===0);
  }
  function solve(d){
`);
  const addon=`
const edgeNumber=[[null,0,1],[0,null,2],[1,2,null]];
function fullMenus(w,es,flip,a,b){
  const c=3-a-b, h=w[a];
  const inherited=Array(6).fill(0);
  for(const x of [b,c]){
    const e=edgeNumber[a][x], f=edgeNumber[a][3-a-x];
    for(const j of a<x?es[e].x:es[e].y){
      const bit=side(es[f],j)^((flip>>f)&1)^Number(x===b);
      for(const i of pairs[j])inherited[i]|=1<<bit;
    }
  }
  const own=colors.filter(i=>i!==h.m), ans=[];
  for(let mask=0;mask<32;mask++){
    const role=colors.map(i=>i===h.m?-1:(mask>>own.indexOf(i))&1);
    if(own.some(i=>inherited[i]!==0&&inherited[i]!==1<<role[i]))continue;
    const cuts=h.g.filter(j=>role[pairs[j][0]]!==role[pairs[j][1]]);
    if(cuts.length!==2)continue;
    let tags=[];
    for(const j of cuts){
      const seen=[];
      for(const e of [edgeNumber[a][b],edgeNumber[a][c]])
        for(const i of pairs[j])if(es[e].v[i]>=0)seen.push(es[e].v[i]^((flip>>e)&1));
      if(seen.some(x=>x!==seen[0]))break;
      tags.push(seen[0]);
    }
    if(tags.length!==2||tags[0]===tags[1])continue;
    ans.push(cuts.map((j,i)=>[j,tags[i]]));
  }
  return ans;
}
let compulsoryArmColumns=[];
const result={inputProfiles:0,retainingCutChoices:0,compatible:0};
for(const bs of profiles)for(const cs of profiles){
  const a=profiles[5][0];
  for(const b of bs)for(const c of cs){
    if(new Set([a.m,b.m,c.m]).size<3)continue;
    for(const e of options(a,b))for(const f of options(a,c))for(const g of options(b,c)){
      if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(c,f,g,f.y,g.y))continue;
      const w=[a,b,c], es=[e,f,g];
      for(let flip=0;flip<8;flip++){
        if(!consistentArmProducts(es,flip))continue;
        compulsoryArmColumns=[];
        if(!jointly(w,es,flip,7))continue;
        result.inputProfiles++;
        for(const O of fullMenus(w,es,flip,0,2))for(const Q of fullMenus(w,es,flip,2,0)){
          result.retainingCutChoices++;
          // Target tip W=e_120. Its row's slots toward O,Q are 5,0.
          // Positive phase uses role bit 1 at O and role bit 0 at Q.
          compulsoryArmColumns=[
            ...O.map(([j,t])=>[1-t,5,pairMask(j)]),
            ...Q.map(([j,t])=>[t,0,pairMask(j)])
          ];
          if(jointly(w,es,flip,7))result.compatible++;
        }
      }
    }
  }
}
if(result.compatible!==0)throw new Error("A full exterior row survived.");
return result;
`;
  return new Function(prior+addon)();
}
if(typeof require==="function"){
  const original=require("node:fs").readFileSync(process.argv[2],"utf8");
  console.log(JSON.stringify(noFullOverlay(original)));
}
