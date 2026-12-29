
"use strict";
// Independent Cold2 continuous-box proof of the 27-direction height lemma.
// No finite cut-off. Distinct denominator, tie rule, trial b menu and DFS order.
const Q=2**32,D=80*Q, tmin=20*Q,tmax=49*Q,bmin=40*Q,bmax=49*Q;
function check(x,m){if(!x)throw Error(m)}
check(Number.isSafeInteger(12*D),"unsafe integer arithmetic");
const DB=BigInt(D), rad=new Map();
function rootbounds(x){
 check(Number.isSafeInteger(x)&&x>=0&&x<=D,"invalid height endpoint");
 if(rad.has(x)) return rad.get(x);
 let n=DB*DB-BigInt(x)**2n;
 let a=0n,b=DB+1n;
 while(b-a>1n){let c=(a+b)/2n;if(c*c<=n)a=c;else b=c}
 check(a*a<=n&&n<(a+1n)**2n,"sqrt bounds");
 let ans=[Number(a),Number(a+(a*a===n?0n:1n))];
 rad.set(x,ans);
 return ans
}
const P=[];
for(let l=2;l<=6;++l)for(let k=0;k<=l-2;++k)for(let i=k+1;i<l;++i)for(let j=i;j<l;++j)P.push([k,i,j,l]);
check(P.length===70,"pattern enumeration");
const fixed=[0,8,4,2,6,1,3,5,7].map(h=>bmin+(bmax-bmin)*h/8);
for(let b of fixed)check(Number.isSafeInteger(b/2)&&Number.isSafeInteger(3*b/2),"fixed endpoint integrality");
let n=0, leaves=0, gaps=0, fixedLeaves=0, depth=0, trials=0, patterns=0, kept=0;
const todo=[[[[tmin,tmax,6]],0]];
function leaf(g){
 let lo=[tmin],hi=[tmin],lower=[rootbounds(tmin)[0]],upper=[rootbounds(tmin)[1]];
 for(let [a,b,c] of g){
  const u=rootbounds(a)[1],v=rootbounds(b)[0];
  for(let j=0;j<c;j++){lo.push(a);hi.push(b);upper.push(u);lower.push(v)}
 }
 lo.push(tmax);hi.push(tmax);lower.push(rootbounds(tmax)[0]);upper.push(rootbounds(tmax)[1]);
 check(lo.length===8,"occupancy");
 const K=[];
 for(let z of P){
  ++patterns;
  const [k,i,j,l]=z;
  if(upper[i]+upper[j]<=lower[k]+lower[l])continue;
  let A=Math.max(lo[l]*3,(lo[k]+lo[l])*2),B=Math.min(hi[i]*6,(hi[i]+hi[j])*2);
  if(B<=A||B<=3*bmin||A>=3*bmax)continue;
  K.push([A,B,k,i,j,l]);++kept
 }
 // Exact greedy component sweep, lower endpoints ascending (no secondary key).
 K.sort((a,b)=>a[0]-b[0]);
 let reach=3*bmin, full=false;
 for(let s of K){
  if(s[0]>=reach)break;
  if(s[1]>reach)reach=s[1];
  if(reach>3*bmax){full=true;break}
 }
 if(!full){++gaps;return true}
 // Point witness for each trial b: relax each actual strict activation,
 // then bound the extreme G sums using the resulting necessary intervals.
 outer: for(let b of fixed){
  ++trials;
  const A=b/2,S=3*b/2;
  for(let z of K){
   if(!(z[0]<3*b&&3*b<z[1]))continue;
   const k=z[2],i=z[3],j=z[4],l=z[5];
   let kmax=Math.min(hi[k],S-lo[l]),
     lmax=Math.min(hi[l],b,S-lo[k]),
     imin=Math.max(lo[i],A,S-hi[j]),jmin=Math.max(lo[j],A,S-hi[i]);
   if(kmax<lo[k]||lmax<lo[l]||imin>hi[i]||jmin>hi[j])continue;
   if(rootbounds(imin)[1]+rootbounds(jmin)[1]>rootbounds(kmax)[0]+rootbounds(lmax)[0])continue outer;
  }
  ++fixedLeaves;return true
 }
 return false;
}
while(todo.length){
 const [g,d]=todo.pop();++n;if(d>depth)depth=d;
 if(leaf(g)){++leaves;continue}
 let k=0,best=-1n;
 for(let i=0;i<g.length;i++){
  let [a,b,c]=g[i],w=BigInt(b-a)**2n*BigInt(c);
  if(w>=best){best=w;k=i}
 }
 const [a,b,c]=g[k],m=(a+b)/2;
 check(a<m&&m<b&&Number.isSafeInteger(m),"unresolved indivisible sorted box");
 for(let h=c;h>=0;--h){
  let z=g.slice(0,k);
  if(h)z.push([a,m,h]);
  if(h<c)z.push([m,b,c-h]);z.push(...g.slice(k+1));
  todo.push([z,d+1]);
 }
 if(n%100000===0&&typeof notify==="function")notify({n,leaves,depth,front:todo.length});
}
check(leaves===gaps+fixedLeaves&&todo.length===0,"frontier bookkeeping");
const result={n,leaves,gaps,fixedLeaves,depth,trials,patterns,kept,roots:rad.size,front:todo.length};
if(typeof console!=="undefined")console.log(JSON.stringify(result));else text(result);
