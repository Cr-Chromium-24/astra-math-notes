"use strict";
// Exact order-type verifier for a simple five-support source serving one B/B
// repeated five-support normal witnesses under the four-run equality scenario.
// Units: one angular unit = 12 degrees. Residue representatives, not a metric approximation.
const mod=(x,n=6)=>(x%n+n)%n,M=5;
const mask=a=>a.reduce((s,h)=>s|(1<<h),0);
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const SIGNS=[[0,0,0],[0,0,1],[1,0,1],[1,1,1],[1,1,0],[0,1,0]];
function profiles(){
 const out=[];
 for(let a=0;a<=30;a++)for(let b=a;b<=30;b++)for(let c=b;c<=30;c++)for(let d=c;d<=30;d++){
  const B=[0,a,b,c,d,30];
  if(B.slice(1).some((x,j)=>x-B[j]>15))continue;
  const residues=[...new Set(B.map(x=>x%5))].sort((a,b)=>a-b);
  if(residues.some((r,j)=>r!==j))continue;
  out.push({B,events:[...residues,5]});
 }
 return out;
}
function near(B,alpha,closed){
 const A=Array.from({length:6},()=>[]);
 for(let j=0;j<6;j++)for(let h=0;h<5;h++)for(let k=-2;k<=2;k++){
  const lo=alpha+5*j,hi=lo+15,l=B[h]+30*k,r=B[h+1]+30*k;
  if(closed?(l>=lo&&r<=hi):(l>lo&&r<hi)){A[j].push(h);break;}
 }
 return A;
}
function states(A){
 const O=A.map((list,j)=>[[M],...list.flatMap(h=>A[mod(j+3)].filter(k=>k!==h).map(k=>[h,k]))]);
 const out=[],seq=[];
 function rec(j,nB){
  if(nB>3||nB+6-j<3)return;
  if(j===6){if(nB===3&&seq[0].every(x=>!seq[5].includes(x)))out.push(seq.map(x=>x.slice()));return;}
  for(const o of O[j])if(j===0||o.every(x=>!seq[j-1].includes(x))){seq.push(o);rec(j+1,nB+Number(o.length===2));seq.pop();}
 }
 rec(0,0);
 return out;
}
// Necessary exact three-center sign-cell cut. Bits 1/2=FAR/NEAR;
 // mask 3 allows both in this relaxation (at a zero-width aligned sector).
function localCoverage(N,L,R){
 const lm=L.map(mask),rm=R.map(mask),u=lm.map((m,i)=>m|rm[i]);
 for(let i=0;i<6;i++){
  const prev=mod(i-1),next=mod(i+1),rules=[];
  for(let h=0;h<6;h++){
   const bit=1<<h;
   let P=h===M?3:((N[i].includes(h)?2:0)|(N[mod(i+3)].includes(h)?1:0));
   if(!P){if(u[i]&bit)return false;continue;}
   let V=3,W=3;
   for(const s of [L[i],R[i]])if(s.length===2){
    if(s[0]===h)P&=2;
    if(s[1]===h)P&=1;
   }
   if(u[prev]&bit){
    if(lm[i]&bit)V&=2;
    if(rm[i]&bit)V&=1;
    if(rm[prev]&bit)V&=2;
    if(lm[prev]&bit)V&=1;
   }
   if(u[next]&bit){
    if(rm[i]&bit)W&=2;
    if(lm[i]&bit)W&=1;
    if(lm[next]&bit)W&=2;
    if(rm[next]&bit)W&=1;
   }
   if(!P||!V||!W){if(u[i]&bit)return false;continue;}
   rules.push([P,V,W]);
  }
  if(!SIGNS.every(s=>rules.some(r=>r.every((m,k)=>m&(1<<s[k])))))return false;
 }
 return true;
}
// A unique parity-flip orbit of six M/B switches has one split component:
// its one B endpoint pair have common exterior/different inside, other two identical.
function oneSplitFlip(L,R){
 let diff=0;
 for(let i=0;i<6;i++)if(L[i].length===2){
  const a=L[i],b=R[mod(i-1)];
  if(b.length!==2||a[1]!==b[1])return false;
  if(a[0]!==b[0])diff++;
 }
 return diff===1;
}
// Event charge: one parity flip costs 1; the B/B repeat split costs 2.
// We permit at most 1 flip and at most 1 split, total charge 3.
// Arbitrary no-change events are allowed. Only at a source boundary alignment
// can a p sharing all five source hues be a B/B repeat split.
function tr(N,L,R,ordinary,geometry){
 const ids=[];for(let i=0;i<6;i++)if(!eq(L[i],R[i]))ids.push(i);
 const pass=()=>!geometry||localCoverage(N,L,R);
 if(!ids.length)return pass()?0:-1;
 if(ids.length===6&&L[0].length!==R[0].length)
  return oneSplitFlip(L,R)&&pass()?1:-1;
 if(ids.length>1||ordinary)return -1;
 for(const i of ids){
  const l=L[i],r=R[i];
  if(l.length!==2||r.length!==2||l[1]!==r[1]||l[0]===r[0])return -1;
  const a=l[0],b=r[0],h=l[1],others=[0,1,2,3,4].filter(k=>k!==a&&k!==b);
  if(!N[i].includes(a)||!N[i].includes(b)||others.some(k=>!N[mod(i+3)].includes(k)))return -1;
  if(mod(a-b,5)!==1&&mod(b-a,5)!==1)return -1;
  if([a,b].some(k=>mod(k-h,5)===1||mod(h-k,5)===1))return -1;
 }
 return pass()?2*ids.length:-1;
}
function canAdd(f,t){
 return (f%2)+(t%2)<=1&&Math.floor(f/2)+Math.floor(t/2)<=1;
}
function cycle(B,events,geometry){
 const cs=events.slice(1).map((x,i)=>({A:near(B,(x+events[i])/2,false)}))
  .map(c=>({...c,S:states(c.A)}));
 if(cs.some(c=>!c.S.length))return false;
 for(let i=0;i<cs.length;i++){
  const c=cs[i];
  c.G=c.S.map((l,j)=>c.S.map((r,k)=>({k,t:j===k?0:tr(c.A,l,r,true,geometry)})).filter(x=>x.t>=0));
  const wrap=i===cs.length-1,N=near(B,wrap?0:events[i+1],true),next=cs[(i+1)%cs.length];
  c.E=c.S.map(l=>next.S.map((r,k)=>({k,t:tr(N,wrap?l.map((_,j)=>l[mod(j-1)]):l,r,false,geometry)})).filter(x=>x.t>=0));
 }
 for(let start=0;start<cs[0].S.length;start++){
  let D=[[start,0]];
  for(let i=0;i<cs.length;i++){
   const c=cs[i],queue=D.slice(),seen=new Set(D.map(x=>x.join(',')));
   // Any finite sequence of ordinary same-chart transitions, with budgets.
   for(let j=0;j<queue.length;j++){
    const [k,f]=queue[j];
    for(const e of c.G[k])if(canAdd(f,e.t)){
     const n=[e.k,f+e.t],key=n.join(',');
     if(!seen.has(key)){seen.add(key);queue.push(n);}
    }
   }
   D=[];seen.clear();
   for(const [k,f] of queue)for(const e of c.E[k])if(canAdd(f,e.t)){
    const n=[e.k,f+e.t],key=n.join(',');
    if(!seen.has(key)){seen.add(key);D.push(n);}
   }
   if(!D.length)break;
  }
  if(D.some(([k,f])=>k===start&&f===3))return true;
 }
 return false;
}

// Recover every nontrivial transition sequence at the normalized survivor.
// Within a chart there can be only one non-identity ordinary event, the
// single parity flip. Trivial identity loops need not be recorded.
function paths(B,events){
 const C=events.slice(1).map((x,i)=>({A:near(B,(x+events[i])/2,false)}))
  .map(c=>({...c,S:states(c.A)}));
 let results=[];
 for(let start=0;start<C[0].S.length;start++){
  let d=[{k:start,f:0,trace:[]}];
  for(let i=0;i<C.length;i++){
   const c=C[i],next=C[(i+1)%C.length],wrap=i===C.length-1,N=near(B,wrap?0:events[i+1],true);
   let q=[];
   for(const z of d){
    q.push(z);
    for(let k=0;k<c.S.length;k++)if(k!==z.k){
     const t=tr(c.A,c.S[z.k],c.S[k],true,true);
     if(t>0&&canAdd(z.f,t))q.push({k,f:z.f+t,trace:[...z.trace,{kind:"ordinary",chart:i,t,L:c.S[z.k],R:c.S[k]}]});
    }
   }
   d=[];
   for(const z of q)for(let k=0;k<next.S.length;k++){
    const L=wrap?c.S[z.k].map((_,j)=>c.S[z.k][mod(j-1)]):c.S[z.k],R=next.S[k],t=tr(N,L,R,false,true);
    if(t>=0&&canAdd(z.f,t))d.push({k,f:z.f+t,trace:t===0?z.trace:[...z.trace,{kind:"event",at:wrap?0:events[i+1],t,L,R}]});
   }
  }
  for(const z of d)if(z.k===start&&z.f===3)results.push(z.trace);
 }
 return results;
}
function canonRotate(B){
 const w=B.slice(1).map((n,i)=>n-B[i]),keys=[];
 for(let i=0;i<5;i++){
  let a=[0];for(let j=0;j<5;j++)a.push(a[j]+w[mod(i+j,5)]);
  const r=[...new Set(a.map(x=>x%5))].sort((a,b)=>a-b);
  a=a.map(x=>5*Math.floor(x/5)+r.indexOf(x%5));keys.push(a.join(","));
 }
 return keys.sort()[0];
}
// Synchronized actual support/sign compiler for the six M/B endpoints.
// NEAR source signs are fixed by positive-width sector containment at phase 0.
const NEAR12=[[0,1],[0,1,2],[1,2],[1,2,3],[2,3],[2,3,4],[3,4],[3,4,5],[4,5],[4,5,0],[5,0],[5,0,1]];
function bitlist(m){return [0,1,2,3,4,5].filter(h=>m>>h&1);}
function supports(B,L,R){
 const N=near(B,0,true),opts=[];
 for(let i=0;i<6;i++){
  const pn=mask(N[i]),pf=mask(N[mod(i+3)]),avail=pn|pf|(1<<M),must=mask(L[i])|mask(R[i]);
  if(pn&pf)throw Error("source pitch alignment unexpectedly ambiguous");
  let a=[];
  for(let sub=avail;;sub=(sub-1)&avail){
   if((sub&must)===must)a.push({sub,pN:sub&pn,pF:sub&pf});
   if(!sub)break;
  }
  opts.push(a);
 }
 const E=opts.map((A,i)=>{
  const j=mod(i+1),out=[];
  for(let ix=0;ix<A.length;ix++)for(let iy=0;iy<opts[j].length;iy++){
   const common=A[ix].sub&opts[j][iy].sub;
   const n=(mask(R[i])|mask(L[j]))&common,f=(mask(L[i])|mask(R[j]))&common;
   if(n&f)continue;const free=common&~(n|f);
   for(let b=free;;b=(b-1)&free){out.push({ix,iy,common,n:n|b});if(!b)break;}
  }
  return out;
 });
 function local(opt,prev,next){
  return SIGNS.every(([P,V,W])=>bitlist(opt.sub).some(h=>
   (h===M||Number(opt.pN>>h&1)===P)&&
   (!(prev.common>>h&1)||Number(prev.n>>h&1)===V)&&
   (!(next.common>>h&1)||Number(next.n>>h&1)===W)));
 }
 const compat=E.map((A,i)=>{const j=mod(i+1);return A.map(e=>E[j].map((f,k)=>e.iy===f.ix&&local(opts[j][e.iy],e,f)?k:-1).filter(k=>k>=0));});
 function add(masks,i,opt){
  let a=masks.map((m,k)=>m&~(NEAR12[k].includes(i)?opt.pF:opt.pN));
  return a.some(m=>!m)||a.reduce((s,m)=>s|m,0)!==31?null:a;
 }
 let ans=[];
 for(let j0=0;j0<E[0].length;j0++){
  const first=E[0][j0],a=add(Array(12).fill(31),0,opts[0][first.ix]);if(!a)continue;
  let path=[j0];
  function rec(i,k,masks){
   if(i===6){
    if(compat[5][k].includes(j0))ans.push(path.map((e,j)=>({opt:opts[j][E[j][e].ix],nearNext:E[j][e].n,commonNext:E[j][e].common})));
    return;
   }
   for(const j of compat[i-1][k]){
    const b=add(masks,i,opts[i][E[i][j].ix]);if(b){path.push(j);rec(i+1,j,b);path.pop();}
   }
  }
  rec(1,j0,a);
 }
 return ans;
}
const P=profiles(),angle=[],surv=[];
for(const p of P)if(cycle(p.B,p.events,false)){
 angle.push(p);if(cycle(p.B,p.events,true))surv.push(p);
}
const A=[0,1,10,16,20,30],expected=[A,[0,1,11,15,21,30],[0,6,10,20,21,30],[0,6,15,16,26,30],[0,10,11,20,26,30]];
if(P.length!==7241||angle.length!==325||JSON.stringify(surv.map(p=>p.B))!==JSON.stringify(expected)||
 surv.some(p=>canonRotate(p.B)!==canonRotate(A)))throw Error("unexpected profile classification");
const traces=paths(A,[0,1,5]),result=[];
if(traces.length!==4)throw Error("unexpected normalized trace count");
for(let b of [0,1])for(let c of [2,3]){
 const beforeSplit=[[1,4],[5],[3,b],[5],[0,c],[5]],afterSplit=[[2,4],[5],[3,b],[5],[0,c],[5]];
 const L=[[5],[2,4],[5],[3,b],[5],[0,c]],R=beforeSplit;
 const check=[{kind:"event",at:1,t:2,L:beforeSplit,R:afterSplit},{kind:"event",at:0,t:1,L,R}];
 if(!traces.some(t=>JSON.stringify(t)===JSON.stringify(check)))throw Error("unexpected normalized trace");
 const opts=supports(A,L,R);
 if(opts.length!==1)throw Error("unexpected support/sign cycle count");
 const S=opts[0],ss=S.map(z=>z.opt.sub),pn=S.map(z=>z.opt.pN),en=S.map(z=>z.nearNext);
 if(JSON.stringify(ss)!==JSON.stringify([58,53,43,59,61,45])||
    JSON.stringify(pn)!==JSON.stringify([2,4,8,24,17,1])||
    JSON.stringify(en)!==JSON.stringify([16,32,8|(1<<b),48,1|(1<<c),32]))throw Error("unexpected support/sign cycle");
 result.push({b,c,L,R,supports:ss.map(bitlist),nearSource:pn.map(bitlist),nearNext:en.map(bitlist)});
}
console.log(JSON.stringify({rawProfiles:P.length,angleOnly:angle.length,survivorProfiles:surv.map(p=>p.B),normalizedTraces:traces.length,results:result},null,2));