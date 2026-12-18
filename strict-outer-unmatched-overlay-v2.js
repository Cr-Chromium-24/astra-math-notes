// Run: node strict-outer-unmatched-overlay-v2.js strict-triangle-outer-v3.js
function unmatchedTipOverlay(original){
  const marker="const result=Array(8).fill(0)", solve="  function solve(d){";
  if(!original.includes(marker)||!original.includes(solve))throw new Error("Use audited exterior v3.");
  const prior=original.slice(0,original.indexOf(marker)).replace(solve,`  if(T){
    d[36]=[63^bit(T.m)];
    for(const j of [2,15,20,33])
      d[j]=d[j].filter(m=>T.forbid.every(e=>(m&e)!==e));
    {
      const arms=[...T.O.obs.map(a=>[1-a.t,5,pairMask(a.j)]),
                  ...T.Q.obs.map(a=>[a.t,0,pairMask(a.j)])];
      for(const [phase,j,mask] of arms)for(const k of [0,2]){
        const idx=phase*18+6*k+j;
        d[idx]=d[idx].filter(m=>(m&mask)===0);
      }
    }
  }
`+solve);
  const addon=`
const edgeNumber=[[null,0,1],[0,null,2],[1,2,null]];
function parentMenus(w,es,flip,a,b,wm){
  const c=3-a-b, h=w[a];
  const inherited=Array(6).fill(0);
  for(const x of [b,c]){
    const e=edgeNumber[a][x], f=edgeNumber[a][3-a-x];
    for(const j of a<x?es[e].x:es[e].y){
      const bit=side(es[f],j)^((flip>>f)&1)^Number(x===b);
      for(const i of pairs[j])inherited[i]|=1<<bit;
    }
  }
  const own=colors.filter(i=>i!==h.m&&i!==wm), ans=[];
  for(let mask=0;mask<1<<own.length;mask++){
    const role=colors.map(i=>!own.includes(i)?-1:(mask>>own.indexOf(i))&1);
    if(own.some(i=>inherited[i]!==0&&inherited[i]!==1<<role[i]))continue;
    const cuts=h.g.filter(j=>pairs[j].every(h=>role[h]>=0)&&role[pairs[j][0]]!==role[pairs[j][1]]);
    if(cuts.length>2||(!cuts.length&&wm!==h.z))continue;
    let tags=[];
    for(const j of cuts){
      const seen=[];
      for(const e of [edgeNumber[a][b],edgeNumber[a][c]])
        for(const i of pairs[j])if(es[e].v[i]>=0)seen.push(es[e].v[i]^((flip>>e)&1));
      if(seen.some(x=>x!==seen[0]))break;
      tags.push(seen[0]);
    }
    if(tags.length!==cuts.length||cuts.length===2&&tags[0]===tags[1])continue;
    const block=(j,i)=>[edgeNumber[a][b],edgeNumber[a][c]].some(e=>es[e].v[wm]>=0&&(es[e].v[wm]^((flip>>e)&1))!==tags[i]);
    const obs=cuts.map((j,i)=>({j,t:tags[i],active:block(j,i)||pairs[j].every(k=>!h.g.includes(index(k,wm)))}));
    if(obs.length===2&&wm!==h.z&&!obs.some(n=>n.active)){
      ans.push({role,obs:[{...obs[0],active:true},obs[1]]},{role,obs:[obs[0],{...obs[1],active:true}]});
    }else ans.push({role,obs});
  }
  return ans;
}


function unmatchedGraphs(m){
  const pairsAvailable=pairs.map((_,j)=>pairMask(j)).filter(p=>!(p&bit(m))), out=[];
  for(let msk=0;msk<(1<<pairsAvailable.length);msk++){
    const H=pairsAvailable.filter((_,i)=>msk>>i&1);
    if(H.some(p=>H.some(q=>(p&q)===0)))continue;
    if(colors.some(i=>H.filter(p=>p&bit(i)).length>2))continue;
    out.push(H);
  }
  return out;
}
function tangentForbidden(m, O, Q){
  const parents=[O,Q], out=[];
  for(let j=0;j<pairs.length;j++){
    const H=pairs[j];if(H.includes(m))continue;
    let excluded=false;
    for(let n=0;n<2;n++){
      const p=parents[n],q=parents[1-n];
      if(!H.every(h=>p.role[h]>=0)||p.role[H[0]]===p.role[H[1]])continue;
      const known=H.map(h=>q.role[h]).filter(a=>a>=0);
      if(known.some(a=>a!==known[0]))excluded=true;
      for(const arm of p.obs)for(const h of pairs[arm.j]){
        if(H.includes(h)&&(arm.t^(1-p.role[h]))!==known[0])excluded=true;
      }
    }
    if(excluded)out.push(pairMask(j));
  }
  return out;
}
let T=null;
const count={inputProfiles:0,beforeTangent:0,afterTangent:0,byEdgeCount:[0,0,0,0]};
for(const bs of profiles)for(const cs of profiles){
 const a=profiles[5][0];
 for(const b of bs)for(const c of cs){
  if(new Set([a.m,b.m,c.m]).size<3)continue;
  for(const e of options(a,b))for(const f of options(a,c))for(const g of options(b,c)){
   if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(c,f,g,f.y,g.y))continue;
   const w=[a,b,c], es=[e,f,g];
   for(let flip=0;flip<8;flip++){
    if(!consistentArmProducts(es,flip))continue;
    T=null;if(!jointly(w,es,flip,7))continue;
    count.inputProfiles++;
    let seen=false; const kinds=new Set();
    for(const m of colors.filter(j=>j!==a.m&&j!==c.m)){
     const O=parentMenus(w,es,flip,0,2,m), Q=parentMenus(w,es,flip,2,0,m);
     for(const h of unmatchedGraphs(m))for(const o of O)for(const q of Q){
      if([o,q].some(A=>A.obs.some(x=>x.active&&!h.includes(pairMask(x.j)))))continue;
      const quad=[0,1].every(x=>[0,1].every(y=>colors.some(i=>
         i!==m&&(o.role[i]<0||o.role[i]===x)&&(q.role[i]<0||q.role[i]===y))));
      if(!quad)continue;
      T={m,forbid:h,O:o,Q:q};
      if(!jointly(w,es,flip,7))continue;
      kinds.add(h.length);
      T.forbid=[...h,...tangentForbidden(m,o,q)];
      if(jointly(w,es,flip,7))seen=true;
     }
    }
    if(kinds.size)count.beforeTangent++;
    if(seen)count.afterTangent++;
    for(const k of kinds)count.byEdgeCount[k]++;
   }
  }
 }
}
if(count.afterTangent!==0)throw new Error("Unmatched tip survived.");
return count;

`;
  return new Function(prior+addon)();
}
if(typeof require==="function"){
  console.log(JSON.stringify(unmatchedTipOverlay(require("node:fs").readFileSync(process.argv[2],"utf8"))));
}
