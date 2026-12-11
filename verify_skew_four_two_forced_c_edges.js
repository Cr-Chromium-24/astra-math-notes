
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const Q=(x,y)=>x*x+x*y+y*y, B=(a,b,x,y)=>2n*a*x+a*y+b*x+2n*b*y;
const ab=x=>x<0n?-x:x, M=(x,k)=>((x%k)+k)%k, par=(i,j)=>2*M(i,2)+M(j,2);
const N=1000n; // Shrink U by 1/N, nominal C phase moves by less than 1/(4N).
const q=[15n,-13n,14n], rows=[[0,1,2,3],[2,3,4,5]], base=[[0n,0n],[2n,0n],[1n,2n]];
const names=[[0n,0n],[0n,1n],[-1n,2n],[-1n,1n]]; // doubled closed A-only prototype

const ps=[
 "0213;00>10;-99,1402;2101,902;2201,902",
 "0213;00>01;-399,1102;601,2402;701,2402",
 "0213;10>01;2201,802;201,2802",
 "0321;00>10;1001,1002;3001,1002",
 "0321;01>11;-399,3002;1601,3002",
 "0321;00>01;1101,902;-299,3102;-299,3202",
 "0321;00>1,-1;1001,1102;1801,-1098;1901,-1198"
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
 ok(V.length===1?V[0]===0n:V[0]<0n&&V[1]>0n,"bad C edge unit brackets");
}
for(let [s,x,y] of [["0123",1880,-920],["2301",1071,-929],["3210",501,1102]]){
 const B0=[...s].map(Number),A=[BigInt(x),BigInt(y)],P=[A,[A[0]+2000n,A[1]],[A[0],A[1]+2000n]];
 const C=P.map(p=>force([p],B0));
 ok(C[1][0]===C[0][0]+1&&C[1][1]===C[0][1]&&C[2][0]===C[0][0]&&C[2][1]===C[0][1]+1,"bad axial tile triangle");
}
console.log("Exact: seven edge certificates (three 0213, four 0321) and three axial forced-C triangles; all segment lists and shrunken unary comparisons are strict.");
