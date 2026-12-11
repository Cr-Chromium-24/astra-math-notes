"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const Q=(x,y)=>x*x+x*y+y*y, B=(a,b,x,y)=>2n*a*x+a*y+b*x+2n*b*y;
const ab=x=>x<0n?-x:x, M=(x,k)=>((x%k)+k)%k, par=(i,j)=>2*M(i,2)+M(j,2);
const N=1000n; // Shrink U by 1/N, nominal C phase moves by less than 1/(4N).
const q=[15n,-13n,14n], rows=[[0,1,2,3],[2,3,4,5]], base=[[0n,0n],[2n,0n],[1n,2n]];
const names=[[0n,0n],[0n,1n],[-1n,2n],[-1n,1n]]; // doubled closed A-only prototype

const n=2000n,R=(4n*n*1000n)**2n;
const verts=names.map(([a,b])=>[(n-2n)*a-1n,(n-2n)*b+2n]);
function stockSegment(P,l){
 let K=null;const r=l===2?1n:0n;
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   const a=base[l][0]+4n*BigInt(i),b=base[l][1]+4n*BigInt(j);
   const X=P.map(([x,y])=>[4n*x-2000n*a,4n*y-2000n*b,4n*(x+y)-2000n*(a+b)]);
   if(X.every(v=>v.every(y=>ab(y)+r<4000n))){ok(K===null,"native overlap");K=[i,j];}
   else ok([0,1,2].some(k=>[1n,-1n].some(s=>X.every(v=>s*v[k]-r>4000n))),"segment status not uniform");
 }
 return K;
}
function minSide([x,y],[a,b],[c,d],T){
 const u=c-a,v=d-b,X=x-a,Y=y-b;
 if(u===0n&&v===0n)return Q(X,Y)-T;
 const B0=B(u,v,X,Y),q0=Q(u,v);
 if(B0<=0n)return Q(X,Y)-T;
 if(B0>=2n*q0)return Q(x-c,y-d)-T;
 return 4n*q0*(Q(X,Y)-T)-B0*B0;
}
function isNear(Z,[x,y]){
 let inside=true;
 for(let k=0;k<4;k++){let [a,b]=Z[k],[c,d]=Z[(k+1)%4];
   if((c-a)*(y-b)-(d-b)*(x-a)<0n)inside=false;
   if(minSide([x,y],[a,b],[c,d],R)<0n)return true;
 }
 return inside;
}
function shadow(S,h,B0){
 for(let l=0;l<2;l++)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  if((l?B0:[0,1,2,3])[par(i,j)]!==h)continue;
  const a=BigInt(4*i+2*l)*n,b=BigInt(4*j)*n,s=l?-1n:1n;
  const Z=verts.map(([x,y])=>[(a+s*x)*1000n,(b+s*y)*1000n]);
  if(S.every(p=>isNear(Z,p))&&Z.some(z=>minSide(z,S[0],S.at(-1),R)>0n))return true;
 }
 return false;
}
function force(P,B0){
 const X=base.map((_,l)=>stockSegment(P,l)),S=P.map(([x,y])=>[2n*n*x,2n*n*y]);
 ok(X[2]!==null&&X.slice(0,2).some(a=>a!==null),"bad C target");
 for(let l=0;l<2;l++)if(X[l])ok(shadow(S,(l?B0:[0,1,2,3])[par(...X[l])],B0),"missing uniform strict unary shade");
 return X[2];
}
const tag=p=>p.join(",");
const DATA=[
["0145",[[2,2,3376,877],[2,3,3251,752],[2,4,1626,1127],[2,5,1626,1002]],[]],
["0425",[[0,1,1251,752],[0,3,1126,877],[2,1,3126,877],[2,4,3251,877],[0,5,1251,877],[1,3,-374,3002],[1,4,-374,3127],[1,5,-374,3002]],[]],
["0453",[[1,1,1376,2877],[1,2,1126,2877],[2,1,3126,877],[2,4,3251,877],[1,5,1251,2877],[0,2,-374,1002],[0,4,-374,1002],[0,5,-374,1002]],[]],
["0345",[[2,1,3126,877],[2,2,3376,877],[3,1,1626,3002],[3,4,1626,3002],[3,5,1626,3127],[3,2,1751,2877],[0,4,1001,1002],[0,5,1251,1002]],[]],
["0451",[[1,2,-249,2877],[1,3,-249,2877],[2,2,3126,1127],[2,4,3251,877],[2,5,3001,1252],[2,3,3251,752]],[]],
["0245",[[2,1,3126,877],[2,3,3251,752],[3,1,1626,3002],[3,4,1626,3002],[3,5,1626,3127],[1,5,126,2877]],[[2,1,-1,1,3126,877,876,2377,876,2502],[1,3,1,0,126,2877,1751,3252,1876,3377]]],
["0415",[[2,2,3376,877],[2,3,2376,627],[2,4,3251,877],[0,3,1,1002],[3,4,1626,3002],[3,5,1626,3127]],[[0,2,-1,0,1,1252,-1749,752,-1624,877],[2,3,0,1,2126,877,1626,3002,1751,3127],[0,3,-1,1,1,1502,-2249,3002,-2249,3127],[0,2,1,0,1,1502,2251,752,2376,877]]],
["2345",[[2,0,1751,877],[2,1,1751,877],[0,0,1126,1127],[0,4,1001,1002],[0,5,1251,1002],[1,1,1126,3127],[1,4,1251,3002],[1,5,1001,3002]],[]],
["2405",[[0,1,-249,877],[0,3,-249,877],[0,4,-249,877],[1,1,1126,3127],[1,5,1001,3002],[2,3,1751,877],[2,5,1751,877],[1,4,1001,3252]],[]],
["2451",[[1,0,-249,2877],[1,3,-249,2877],[1,4,1001,3252],[1,5,1251,3002]],[]],
["2415",[[2,0,1751,877],[2,3,1751,877],[2,5,1751,877],[0,3,1,1002],[1,4,1001,3252],[1,5,1001,3002]],[[0,2,1,0,1,1002,2001,752,2101,852],[0,1,0,1,126,1627,1001,3002,1126,3127],[1,2,1,-1,1001,3002,2126,627,2226,727]]],
["2450",[[2,1,1751,877],[2,3,1751,877],[1,1,1126,3127],[1,4,1,3377],[1,5,1251,3002],[3,4,2126,2877]],[[1,3,1,0,1,3502,2251,2752,2376,2877],[2,1,-1,1,1751,877,1,3002,126,3127],[2,3,0,1,1876,877,2626,2377,2751,2502]]],
["3245",[[2,1,2001,1002],[0,1,376,627],[2,4,2001,1377],[0,4,126,877],[1,0,376,2627],[1,5,126,2877]],[[0,2,1,0,126,877,2001,1002,2126,1127]]],
["3450",[[2,1,2001,1002],[0,1,376,627],[0,5,126,877],[1,2,1,3002],[1,4,1,3377],[2,5,2001,1377]],[[0,2,1,0,126,877,2001,1002,2126,1127]]]
];

function point(a,b){return [BigInt(a),BigInt(b)];}
function banned(p,h,B0){force([p],B0);return shadow([p.map(x=>2n*n*x)],h,B0);}
function okay(P, pins, E0){
 const bound=2,W=[],M=new Map();
 for(let i=-bound;i<=bound;i++)for(let j=-bound;j<=bound;j++){
   const k=par(i,j),A=P.map(h=>!(pins[k]>>h&1));
   if(!A[0]&&!A[1])return false;
   M.set([i,j].join(),W.length);W.push({i,j,k,A,E:[],v:-1});
 }
 for(let V of W)for(let [k,a,b] of E0)if(V.k===k){
  const j=M.get([V.i+a,V.j+b].join());if(j!==undefined)V.E.push(j);
 }
 for(let i=0;i<W.length;i++){
  if(W[i].v>=0)continue;
  let seen=[i],P0=[true,true];W[i].v=0;
  for(let j=0;j<seen.length;j++){
   const u=W[seen[j]],d=u.v;
   for(let c=0;c<2;c++)if(!u.A[c^d])P0[c]=false;
   for(let k of u.E){let v=W[k];if(v.v<0){v.v=d^1;seen.push(k);}else if(v.v===d)return false;}
  }
  if(!P0[0]&&!P0[1])return false;
 }
 return true;
}
const rep=new Set();
for(let a of [0,2,3])for(let b of [0,2,3])for(let t of [1,2,3])if(a<=b&&a!==(b^t)){
 let B=Array(4).fill(-1);B[0]=a;B[t]=b^t;let x=4;for(let j=0;j<4;j++)if(B[j]<0)B[j]=x++;rep.add(B.join(""));
}
ok(rep.size===15,"normalization census");
for(let [word,D,C] of DATA){
 const B0=[...word].map(Number),pins=[0,0,0,0],E0=[];
 ok(rep.delete(word),"noncanonical or duplicate row");
 for(let [k,h,a,b] of D){const p=point(a,b);ok(par(...force([p],B0))===k&&banned(p,h,B0),"invalid tile hue prohibition");pins[k]|=1<<h;}
 for(let [k,l,dx,dy,a,b,c,d,e,f] of C){
   let p=point(a,b),q=point(c,d),r=point(e,f),s=force([p],B0),u=force([q,r],B0);
   ok(par(...s)===k&&par(...u)===l&&u[0]-s[0]===dx&&u[1]-s[1]===dy,"bad relative tile indices");
   const z=[q,r].map(([x,y])=>Q(x-p[0],y-p[1])-4000000n);
   ok(z[0]*z[1]<0n,"bad edge straddle");
   E0.push([k,dx,dy],[l,-dx,-dy]);
 }
 const E=[0,1,2,3,4,5].filter(h=>h>=4||!B0.includes(h));
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)ok(!okay([E[i],E[j]],pins,E0),"palette remains for "+word);
}
ok(rep.size===1&&rep.has("3415"),"exceptional row census");
console.log("Exact: 14 of 15 normalized union-six rows excluded by finite C-tile constraints, without identifying any tile with its translates.");
