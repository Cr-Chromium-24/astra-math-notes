// Run: node strict-outer-spanning-tip-overlay-v1.js strict-triangle-outer-v3.js
function spanningTipOverlay(original){
  const mark="const result=Array(8).fill(0)", solve="  function solve(d){";
  if(!original.includes(mark)||!original.includes(solve))throw new Error("Use audited exterior v3.");
  const prior=original.slice(0,original.indexOf(mark)).replace(solve,`  if(T){
    const {w:G, O, Q}=T;
    d[36]=[63^bit(G.m)];
    for(const [j,other,first,flag] of [[2,Q,O,0],[15,O,Q,1],[20,Q,O,1],[33,O,Q,0]]){
      d[j]=d[j].filter(v=>colors.every(h=>!(v&bit(h))||other.role[h]<0||other.role[h]===flag)&&
        pairs.every((e,i)=>G.g.includes(i)||(v&pairMask(i))!==pairMask(i)));
    }
    const F=[...O.obs.map(z=>[1-z.t,5,pairMask(z.j)]),...Q.obs.map(z=>[z.t,0,pairMask(z.j)])];
    if(F.some(([s,j,m],i)=>F.some(([t,k,n],l)=>l>i&&s===t&&(m&n)!==0)))return null;
    for(const [phase,j,mask] of F)for(const k of [0,2]){
      const idx=phase*18+6*k+j;
      d[idx]=d[idx].filter(m=>(m&mask)===0);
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
    if(cuts.length>2||(!cuts.length&&wm!==h.z)||wm===h.m&&cuts.length!==2)continue;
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
    const obs=cuts.map((j,i)=>({j,t:tags[i],active:wm===h.m||block(j,i)||pairs[j].every(k=>!h.g.includes(index(k,wm)))}));
    if(obs.length===2&&wm!==h.z&&!obs.some(n=>n.active)){
      ans.push({role,obs:[{...obs[0],active:true},obs[1]]},{role,obs:[obs[0],{...obs[1],active:true}]});
    }else ans.push({role,obs});
  }
  return ans;
}

const profilesP=colors.map(m=>{
 const cs=colors.filter(i=>i!==m), out=[],seen=new Set();
 for(const p of orders(cs)){
   if(p[0]>p[4])continue;
   const h=[0,1,2,3].map(i=>index(p[i],p[i+1])), extra=index(p[0],p[4]);
   const g=pairs.map((e,i)=>i).filter(i=>!pairs[i].includes(m)&&!h.includes(i));
   out.push({m,p,h,g,type:"pathChord"});
   out.push({m,p,h,g:g.filter(j=>j!==extra),type:"pathPent"});
   const cyc=[...h,extra].sort((u,v)=>u-v).join(",");
   if(!seen.has(cyc)){seen.add(cyc);out.push({m,p,h:[...h,extra],g:g.filter(j=>j!==extra),type:"cycle"});}
 }
 return out;
});function rolesOK(w, O, Q, oa, qa, tangent){
 const us=colors.filter(i=>i!==w.m), c=[[],[]];
 if(O.obs.some(z=>z.active&&!w.h.includes(z.j))||Q.obs.some(z=>z.active&&!w.h.includes(z.j)))return false;
 const parents=[O,Q];
 for(const j of w.g){
   const H=pairs[j];
   for(let n=0;n<2;n++){
     const p=parents[n], q=parents[1-n];
     if(!H.every(h=>p.role[h]>=0)||p.role[H[0]]===p.role[H[1]])continue;
     c[n].push(j);
     if(!tangent)continue;
     const known=H.map(h=>q.role[h]).filter(x=>x>=0);
     // A shared robust direction is tangent to this parent circle.
     // The other parent fixes its sign across that tangent.
     if(known.some(x=>x!==known[0]))return false;
     for(const obs of p.obs)for(const h of pairs[obs.j])
       if(H.includes(h)&&(obs.t^(1-p.role[h]))!==known[0])return false;
   }
 }
 
 for(let i=0;i<2;i++){
   const input=i===0?oa:qa;
   
   for(const j of c[i]){
     const H=pairs[j];
     const thirds=colors.filter(x=>x!==w.m&&x!==input.m&&!H.includes(x));
     const possible=thirds.some(x=>w.h.every(y=>!pairs[y].every(v=>[...H,x].includes(v))));
     if(!possible&&!input.h.includes(j))return false;
   }
 }
 for(let x=0;x<2;x++)for(let y=0;y<2;y++){
   const av=us.filter(h=>(O.role[h]<0||O.role[h]===x)&&(Q.role[h]<0||Q.role[h]===y));
   if(!av.length)return false;
 }

 return true;
}
let T=null;
const kinds=["pathChord","pathPent","cycle"];
const count={inputProfiles:0,
  profilesBefore:Object.fromEntries(kinds.map(k=>[k,0])),
  menusBefore:Object.fromEntries(kinds.map(k=>[k,0])),
  menusAfter:Object.fromEntries(kinds.map(k=>[k,0]))};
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
    const seen=new Set();
    for(const m of colors.filter(i=>i!==a.m&&i!==c.m)){
     const O=parentMenus(w,es,flip,0,2,m), Q=parentMenus(w,es,flip,2,0,m);
     for(const q of profilesP[m])for(const o of O)for(const cQ of Q){
      if(!rolesOK(q,o,cQ,a,c,false))continue;
      T={w:q,O:o,Q:cQ};
      if(!jointly(w,es,flip,7))continue;
      seen.add(q.type);
      count.menusBefore[q.type]++;
      if(rolesOK(q,o,cQ,a,c,true))count.menusAfter[q.type]++;
     }
    }
    for(const t of seen)count.profilesBefore[t]++;
   }
  }
 }
}

if(Object.values(count.menusAfter).some(n=>n!==0))throw new Error("A spanning exterior tip survived.");
return count;

`;
  return new Function(prior+addon)();
}
if(typeof require==="function"){
  console.log(JSON.stringify(spanningTipOverlay(require("node:fs").readFileSync(process.argv[2],"utf8"))));
}
