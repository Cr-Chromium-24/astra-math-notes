"use strict";
// Independent cross-check: signed minors, affine Minkowski sums and exhaustive circle grids. No packages.
const ask=(v,s)=>{if(!v)throw Error(s);}, md=(a,p)=>((a%p)+p)%p;
const digits=(i,p,n)=>Array.from({length:n},()=>{const s=i%p;i=Math.floor(i/p);return s;});
const dot=(x,y)=>x.reduce((n,t,j)=>n+t*y[j],0);
const comb=(n,k)=>{const out=[];function go(j,a){if(a.length===k){out.push(a);return;}for(let h=j;h<=n-k+a.length;h++)go(h+1,a.concat(h));}go(0,[]);return out;};
function det(A){if(!A.length)return 1;if(A.length===1)return A[0][0];return A[0].reduce((sum,v,j)=>sum+(j%2?-1:1)*v*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);}
const P=[[1,0],[0,1],[1,1],[1,2]],vec=[...P,...P.map(x=>x.map(t=>-t))];
const line=(v)=>P.findIndex(q=>md(det([q,v]),3)===0);
function sharesAll(slots,shifts,n){
  let reach=[Array(n).fill(0)];for(let j=0;j<slots.length;j++){
    const next=new Map;for(const old of reach)for(const s of [-1,1]){
      const z=old.map((v,i)=>md(v+(shifts[j]+s)*slots[j][i],3));next.set(z.join(),z);}
    reach=[...next.values()];}
  return reach.length===3**n;
}
let one=0,four=0,aff=0;
for(const c of [1,2])for(const d of [1,2])for(let p=0;p<9;p++){ask(sharesAll([[c],[d]],digits(p,3,2),1),"one-row reserve");one++;}
for(const c of vec)for(const d of vec)for(const e of vec)for(const f of vec){
  if(line(c)!==line(d)||line(c)===line(e)||line(c)===line(f))continue;
  four++;for(let p=0;p<81;p++){ask(sharesAll([c,d,e,f],digits(p,3,4),2),"two-row affine reserve");aff++;}
}
ask(one===36&&four===576&&aff===46656,"reserve enumeration");
for(const n of [3,4])for(const I of comb(4,n)){
  for(const v of vec){const supp=I.filter(i=>md(dot(v,P[i]),3)!==0);ask(supp.length>=n-1,"simple check row");}
}
// Coordinates in the order pu,qu,pv,qv. Named ordering: u,v,w,pu,pv,pw,qu,qv,qw.
const F=[[3,3,0,0],[0,0,3,3],[-3,-3,3,3],[1,0,0,0],[0,0,1,0],[-1,0,1,0],[0,1,0,0],[0,0,0,1],[0,-1,0,1]];
const cert=[0,4,5,0];
const table=[false,true].map(mod3=>{
  let indep=new Uint8Array(512);indep[0]=1;
  for(let k=1;k<=4;k++)for(const I of comb(9,k))for(const J of comb(4,k)){
    const D=det(I.map(i=>J.map(j=>F[i][j])));if(mod3?D%3!==0:D!==0){indep[I.reduce((a,i)=>a+(1<<i),0)]=k;break;}
  }
  indep[0]=0;
  for(let s=1;s<512;s++)for(let j=0;j<9;j++)if(s&(1<<j))indep[s]=Math.max(indep[s],indep[s^(1<<j)]);
  return indep;
});
const card=i=>digits(i,2,9).reduce((x,y)=>x+y,0);
const surplus=Array.from({length:512},(_,i)=>card(i)-table[0][i]-table[1][i]);
ask(Math.max(...surplus)===1&&surplus[511]===1,"heredity");
ask(F.slice(0,3).every(r=>r.every(x=>!md(x,3)))&&F.slice(3).every(r=>r.some(x=>md(x,3))),"true loop class");
ask(F[0].every((x,j)=>x+F[2][j]===F[1][j]),"odd relation");
let failure=0;
for(let i=0;i<81;i++){const h=digits(i,3,4),a=F.slice(0,3).map(r=>md(dot(r,h),3));if(a.every(v=>v===0))failure++;}
const phase=h=>F.map(r=>md(dot(r,h),9));
const ninth=phase(cert);ask(ninth.join()==="3,6,3,0,5,5,4,0,5","ninth values");
const success=a=>{let z=0;for(let j=0;j<9;j++){if(3<=a[j]&&a[j]<=6)continue;if(a[j]!==0)return false;z|=1<<j;}return table[0][z]===card(z);};
ask(failure===81&&success(ninth),"ambient failure and nonambient success");
let success9=0;for(let i=0;i<6561;i++)if(success(phase(digits(i,9,4))))success9++;
const A=[4,5,6,8].reduce((s,j)=>s|1<<j,0),B=[3,7].reduce((s,j)=>s|1<<j,0);
ask(table[1][A]===4&&table[0][7|B]-table[0][7]===2,"mixed basis");
console.log(JSON.stringify({signedOneAffine:one,signedFour:four,signedFourAffine:aff,subsetMasks:512,tightMasks:surplus.filter(x=>x===1).length,allGenuineFailed:failure,ninthValues:ninth,ninthPhaseSuccesses:success9}));
