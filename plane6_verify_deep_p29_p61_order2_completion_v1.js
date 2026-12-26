"use strict";
function ck(x,m){if(!x)throw Error(m)}
function norm(d,p){d%=p;if(d<0)d+=p;return Math.min(d,p-d)}
const PANELS=[{"p":29,"c":12,"cert":[[[0,12],6,0,[0,1,2]],[[0,1],11,0,[1,2,0]],[[8,9],11,1,[1,2,0]]]},{"p":61,"c":11,"cert":[[[0,11],14,0,[0,1,2]],[[1,12],14,1,[0,1,2]],[[5,18],19,0,[0,1,2]],[[6,15],20,16,[1,2,0]],[[15,18],20,19,[1,2,0]],[[0,1],25,0,[1,2,0]],[[5,6],25,1,[1,2,0]],[[5,16],25,1,[1,2,0]],[[6,17],25,1,[1,2,0]],[[16,17],25,1,[1,2,0]],[[10,11],25,2,[0,1,2]],[[11,12],25,2,[0,1,2]],[[17,18],25,17,[1,2,0]],[[1,10],30,1,[1,2,0]],[[4,5],30,4,[1,2,0]],[[4,7],30,4,[1,2,0]],[[4,15],30,4,[1,2,0]],[[6,7],30,6,[1,2,0]]]}];
function listCycle(A,B,s){
 let p=A.length,L=A.map((a,i)=>7^((1<<a)|(1<<B[(i+s)%p])));
 for(let q=0;q<3;q++)if(L[0]>>q&1){
  let P=1<<q;
  for(let i=1;i<p;i++){
   let N=0;for(let j=0;j<3;j++)if((L[i]>>j&1)&&(P&~(1<<j)))N|=1<<j;
   P=N;if(!P)break;
  }
  if(P&~(1<<q))return true;
 }
 return false;
}
let ans=[];
for(let {p,c,cert} of PANELS){
 ck(c*c%p===p-1,"residue order2");
 let K=[];for(let k=Math.floor(p/3)+1;2*k<p;k++)if(3*norm(k*c,p)>p)K.push(k);
 let bad=[],remaining=new Map;
 for(let d=0;2*d<p;d++)for(let e=d;2*e<p;e++){
  if(K.some(k=>[0,1].some(j=>3*norm(2*k*d+j*p,2*p)<2*p&&3*norm(2*k*e+j*p,2*p)<2*p)))continue;
  let pair=[d,e];bad.push(pair);remaining.set(pair.join(","),pair);
 }
 for(let [pair,t,s,perm] of cert){
  ck(remaining.has(pair.join(","))&&new Set(perm).size===3&&perm.every(x=>x>=0&&x<3),"unique positive certificate");
  ck(t>0&&t<p&&s>=0&&s<p,"coordinates");
  let A=Array.from({length:p},(_,k)=>Math.floor(3*(t*k%p)/p));
  let B=A.map((_,k)=>perm[A[(k+s)%p]]);
  for(let M of[A,B])for(let k=0;k<p;k++)ck(M[k]!==M[(k+c)%p],"middle self");
  for(let d of pair)ck(listCycle(A,B,d)&&listCycle(B,A,d),"leaf cycles "+[p,pair,d]);
  remaining.delete(pair.join(","));
 }
 let rem=[...remaining.values()];
 let dm=[];
 for(let d=0;2*d<p;d++)if(!K.some(k=>3*norm(k*d,p)<p))dm.push(d);
 let delta=[];
 for(let d=1;2*d<p;d++)if(dm.some(x=>(d*d+4-x*x)%p===0))delta.push(d);
 // Linked: all possible signs of two normalized free shifts.
 for(let [d,e] of rem)for(let s of[-1,1])ck(!delta.includes(norm(d+s*e,p)),"linked residual");
 // Unlinked: middle has shifts (a,3),(b,4),(3,4) in pair residual;
 // separate actual forced equal-class pairs (a,4),(b,3) provide differences.
 let E=new Set(rem.flatMap(([a,b])=>[a+","+b,b+","+a])),n=0;
 function fail(a,b){return E.has(norm(a,p)+","+norm(b,p))}
 for(let x3=0;x3<p;x3++)for(let x4=0;x4<p;x4++)if(fail(x3,x4))
  for(let xa=0;xa<p;xa++)if(fail(xa,x3)&&delta.includes(norm(xa-x4,p)))
   for(let xb=0;xb<p;xb++)if(fail(xb,x4)&&delta.includes(norm(xb-x3,p)))n++;
 ck(n===0,"unlinked residual");
 ans.push({p,c,proper:K,bad:bad.length,positive:cert.length,rem,dm,delta,linked:0,unlinked:n});
}
ck(JSON.stringify(ans.map(x=>[x.p,x.bad,x.positive,x.rem]))==="[[29,6,3,[[3,7],[3,9],[7,8]]],[61,22,18,[[4,17],[7,16],[7,18],[15,16]]]]","counts");
console.log(JSON.stringify({PASS:true,panels:ans}));
