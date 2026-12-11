"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const Q=(x,y)=>x*x+x*y+y*y, B=(a,b,x,y)=>2n*a*x+a*y+b*x+2n*b*y;
const ab=x=>x<0n?-x:x, M=(x,k)=>((x%k)+k)%k, par=(i,j)=>2*M(i,2)+M(j,2);
const N=1000n; // Shrink U by 1/N, nominal C phase moves by less than 1/(4N).
const q=[15n,-13n,14n], rows=[[0,1,2,3],[2,3,4,5]], base=[[0n,0n],[2n,0n],[1n,2n]];
const names=[[0n,0n],[0n,1n],[-1n,2n],[-1n,1n]]; // doubled closed A-only prototype

const ps=[
 "0314;0,0>-1,0;1,1102;-1899,902;-1799,902",
 "0314;1,0>1,1;2101,902;1601,3002;1701,3102",
 "0314;1,1>2,0;1701,2902;4001,1502;4001,1602",
 "0214;1,0>0,0;2101,902;1,1002;101,1002",
 "0214;0,0>0,1;1,1002;101,2902;201,2902",
 "0214;0,1>1,0;201,2802;2201,902;2301,902",
 "3104;0,0>-1,0;-299,902;-2399,1002;-2299,1002",
 "3104;1,0>1,1;2101,1602;3051,2952;3101,2902",
 "3104;1,1>2,0;3001,3002;4101,702;4201,602",
 "3204;1,0>0,0;2001,1002;1,802;81,882",
 "3204;0,0>0,1;-99,902;301,2702;401,2602",
 "3204;0,1>1,0;101,2902;2101,1002;2201,1002"
];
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
for(let u of ps){
 const [s,k,...P]=u.split(";"),B0=[...s].map(Number),A=P.map(p=>p.split(",").map(BigInt)),c=k.split(">").map(x=>x.includes(",")?x:x.split("").join(","));
 ok(tag(force([A[0]],B0))===c[0]&&tag(force(A.slice(1),B0))===c[1],"bad C edge IDs");
 const V=A.slice(1).map(([x,y])=>Q(x-A[0][0],y-A[0][1])-4000000n);
 ok(V.length===1?V[0]===0n:V[0]*V[1]<0n,"bad C edge unit brackets");
}

const b=[3,2,1,4],p=[499n,898n],T=[p,[2499n,898n],[499n,2898n]];
ok(T.map(t=>tag(force([t],b))).join(";")==="0,0;1,0;0,1","same-mode axial triangle");
ok(T.every((u,i)=>T.slice(0,i).every(v=>Q(u[0]-v[0],u[1]-v[1])===4000000n)),"axial triangle lengths");
console.log("Exact: four tilted forced-C tile triangles with uniformly strict endpoints and segments, plus one axial forced-C triangle.");
