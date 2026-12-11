"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const Q=(x,y)=>x*x+x*y+y*y, B=(a,b,x,y)=>2n*a*x+a*y+b*x+2n*b*y;
const ab=x=>x<0n?-x:x, M=(x,k)=>((x%k)+k)%k, par=(i,j)=>2*M(i,2)+M(j,2);
const N=1000n; // Shrink U by 1/N, nominal C phase moves by less than 1/(4N).
const q=[15n,-13n,14n], rows=[[0,1,2,3],[2,3,4,5]], base=[[0n,0n],[2n,0n],[1n,2n]];
const names=[[0n,0n],[0n,1n],[-1n,2n],[-1n,1n]]; // doubled closed A-only prototype
function move([a,b,d],t,s){ // add D(t/s)
 t=BigInt(t);s=BigInt(s);
 const k=t*t+t*s+s*s, w=-2n*(t+2n*s);
 return [a*k+d*(2n*k+w*s), b*k+d*w*t, d*k];
}
function stock([a,b,d],l){
 let found=-1;
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=2n*a-(base[l][0]+4n*BigInt(i))*d,y=2n*b-(base[l][1]+4n*BigInt(j))*d,k=2n*d;
    const m=[ab(x),ab(y),ab(x+y)].reduce((i,j)=>i>j?i:j);
    const n=2n*N*m, K=2n*N*k, w=l===2?d:0n;
    if(n+w<K){ok(found===-1,"overlap of two same-layer hexes");found=par(i,j);}
    else ok(n-w>K,"probe on or too near stock seam");
 }
 return found;
}
function side(T,Z,R){ // exact infimum sign vs R on a convex polygon
 let inner=true, z=[-1n,-1n];
 for(let i=0;i<T.length;i++){
  const [a,b]=T[i],[p,q]=T[(i+1)%T.length];
  const u=p-a,v=q-b,x=Z[0]-a,y=Z[1]-b, w=B(u,v,x,y), K=Q(u,v);
  if(u*y-v*x<0n)inner=false;
  const r=w<=0n?Q(x,y)-R:w>=2n*K?Q(Z[0]-p,Z[1]-q)-R:4n*K*(Q(x,y)-R)-w*w;
  if(r<0n)return -1;if(r===0n)z=[0n,0n];
 }
 return inner?-1:z[0]===0n?0:1;
}

function hasShadeAt(p,f,i,j){
 let [a,b,d]=p,n=2n*N,A=[2n*n*a,2n*n*b],R=16n*n*n*d*d;
 const x=BigInt(4*i+2*f),y=BigInt(4*j),s=f?-1n:1n;
 const T=names.map(([u,v])=>[(n*x+s*((n-2n)*u-1n))*d,(n*y+s*((n-2n)*v+2n))*d]);
 return T.some(([u,v])=>Q(A[0]-u,A[1]-v)>R)&&side(T,A,R)<0;
}
function nativeIndex(p,l){
 let [a,b,d]=p,w=stock(p,l);if(w<0)return null;
 const [x,y]=base[l];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
   let u=2n*a-d*(x+4n*BigInt(i)),v=2n*b-d*(y+4n*BigInt(j));
   if(ab(u)<2n*d&&ab(v)<2n*d&&ab(u+v)<2n*d)return [i,j];
 }
 throw Error("no index where strict stock exists");
}
for(let [k,p,r,s,A1,B1,Cp,Cq] of [
 [0,[1880n,-920n,1000n],77,20,[0,0],[2,-2],[1,-1],[1,-2]],
 [2,[1071n,-929n,1000n],47,25,[1,0],[0,-2],[0,-1],[1,-2]],
 [3,[499n,898n,1000n],-93,50,[1,-1],[0,2],[0,0],[1,0]]
]){
 let q=move(p,r,s),a=nativeIndex(p,0),b=nativeIndex(p,1),c=nativeIndex(p,2),A=nativeIndex(q,0),B0=nativeIndex(q,1),C=nativeIndex(q,2);
 ok(a===null&&b.join()==="0,0"&&c.join()===Cp.join(),"bad first list");
 ok(B0===null&&par(...A)===k&&C.join()===Cq.join(),"bad second list");
 ok(par(...A1)===k&&par(...B1)===0&&hasShadeAt(p,0,...A1)&&hasShadeAt(q,1,...B1),"no specified unary shade");
 let [x,y,d]=p,[u,v,e]=q;ok(Q(x*e-u*d,y*e-v*d)===4n*d*d*e*e,"unit arc");
}
ok(Q(4002n,4000n)<64000000n&&Q(4002n,7996n)>64000000n,"mode 1 unary brackets");

const p0=[1880n,-920n,1000n],p2=[1071n,-929n,1000n];
ok(hasShadeAt(p0,1,0,-1)&&hasShadeAt(move(p0,77,20),1,0,-1),"mode 0, borrowed beta 1");
ok(hasShadeAt(p2,1,-1,1)&&hasShadeAt(move(p2,47,25),1,1,-1),"mode 2, borrowed beta 3");
const rows5=[];
for(let a of [0,2,3])for(let b of [0,2,3])for(let c of [0,2,3]){
 const B=[a,b^1,c^2,4];
 if(new Set(B).size===4)rows5.push({B,a,c});
}
ok(rows5.length===11&&rows5.filter(x=>x.a!==2&&x.c!==0).map(x=>x.B.join("")).sort().join(",")==="0214,0314,3104,3204,3214","matching classification");
console.log("Exact: the shared-match probes, both borrowed-hue unary-shadow rules, and the normalized five-row reduction.");
