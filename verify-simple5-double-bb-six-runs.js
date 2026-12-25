"use strict";
// Exact order-type verifier for a simple five-support source serving two B/B
// repeated five-support normal witnesses under the five-run equality scenario.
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
// A unique parity-flip orbit of six M/B switches has two split components:
// its two B endpoint pairs have common exterior/different inside, third identical.
function twoSplitFlip(L,R){
 let diff=0;
 for(let i=0;i<6;i++)if(L[i].length===2){
  const a=L[i],b=R[mod(i-1)];
  if(b.length!==2||a[1]!==b[1])return false;
  if(a[0]!==b[0])diff++;
 }
 return diff===2;
}
// Event charge: one parity flip costs 1; each B/B repeat split costs 2.
// We permit at most 1 flip and at most 2 splits, total charge 5.
// Arbitrary no-change events are allowed. Only at a source boundary alignment
// can a p sharing all five source hues be a B/B repeat split.
function tr(N,L,R,ordinary,geometry){
 const ids=[];for(let i=0;i<6;i++)if(!eq(L[i],R[i]))ids.push(i);
 const pass=()=>!geometry||localCoverage(N,L,R);
 if(!ids.length)return pass()?0:-1;
 if(ids.length===6&&L[0].length!==R[0].length)
  return twoSplitFlip(L,R)&&pass()?1:-1;
 if(ids.length>2||ordinary)return -1;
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
 return (f%2)+(t%2)<=1&&Math.floor(f/2)+Math.floor(t/2)<=2;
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
  if(D.some(([k,f])=>k===start&&f===5))return true;
 }
 return false;
}
const P=profiles(),angle=[],survivors=[];
for(const p of P)if(cycle(p.B,p.events,false)){
 angle.push(p);
 if(cycle(p.B,p.events,true))survivors.push(p);
}
if(P.length!==7241||angle.length!==15||survivors.length!==0)
 throw Error("unexpected order-type replay");
console.log(JSON.stringify({rawProfiles:P.length,angleOnly:angle,survivors},null,2));