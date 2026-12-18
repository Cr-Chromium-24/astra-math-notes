// Run: node strict-outer-exact-matching-overlay-v1.js strict-triangle-outer-v3.js
function matchingTipOverlay(original){
  const marker="const result=Array(8).fill(0)", solve="  function solve(d){";
  if(!original.includes(marker)||!original.includes(solve))throw new Error("Use audited exterior v3.");
  const prior=original.slice(0,original.indexOf(marker)).replace(solve,`  if(T){
    d[36]=[63^bit(T.m)];
    for(const j of [2,15,20,33])
      d[j]=d[j].filter(m=>T.h.every(e=>(m&e)!==e));
    if(mode&2){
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


function matchings(m) {
 const L=colors.filter(i=>i!==m), out=[];
 for(const iso of L){
   const a=L.filter(i=>i!==iso);
   for(const x of a.slice(1)){
     const p=bit(a[0])|bit(x);
     out.push([p,(63^bit(m)^bit(iso))^p]);
   }
 }
 return out;
}
let T=null, mode=0;
const count={inputProfiles:0, byMode:[0,0,0,0]};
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
    const seen=[false,false,false,false];
    for(const m of colors.filter(j=>j!==a.m&&j!==c.m)){
     const O=parentMenus(w,es,flip,0,2,m), Q=parentMenus(w,es,flip,2,0,m);
     for(const h of matchings(m))for(const o of O)for(const q of Q){
      if([o,q].some(A=>A.obs.some(x=>x.active&&!h.includes(pairMask(x.j)))))continue;
      const quad=[0,1].every(x=>[0,1].every(y=>colors.some(i=>
         i!==m&&(o.role[i]<0||o.role[i]===x)&&(q.role[i]<0||q.role[i]===y))));
      T={m,h,O:o,Q:q};
      for(mode=0;mode<4;mode++){
       if(seen[mode]||(mode&1)&&!quad)continue;
       if(jointly(w,es,flip,7))seen[mode]=true;
      }
     }
    }
    for(let mode=0;mode<4;mode++)if(seen[mode])count.byMode[mode]++;
   }
  }
 }
}
if(count.byMode[3]!==0)throw new Error("Exact matching survived.");
return count;
`;
  return new Function(prior+addon)();
}
if(typeof require==="function"){
  console.log(JSON.stringify(matchingTipOverlay(require("node:fs").readFileSync(process.argv[2],"utf8"))));
}
