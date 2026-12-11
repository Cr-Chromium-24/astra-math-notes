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

const p=[73n,1002n,1000n],u=[2073n,1002n,1000n],r=[2215n,859n,1000n];
const a=[73n,3002n,1000n],b=move(u,-84,125),c=move(p,-63,50),d=move(r,-557,1000);
const tab=(t,A,B,C)=>{
 for(let [i,e] of [A,B,C].entries())ok(JSON.stringify(nativeIndex(t,i))===JSON.stringify(e),"actual terminal tile index");
};
tab(p,[0,1],null,[0,0]);tab(u,[1,1],null,[1,0]);tab(r,null,[1,0],[1,0]);
tab(a,[0,2],null,[0,1]);tab(b,[0,2],null,[0,1]);tab(c,null,[0,1],[0,1]);tab(d,null,[0,1],[0,1]);
ok(hasShadeAt(p,1,-1,0)&&hasShadeAt(u,1,0,0)&&hasShadeAt(r,0,0,1),"terminal forced-C anchor");
function unit([a,b,d],[u,v,e]){ok(Q(a*e-u*d,b*e-v*d)===4n*d*d*e*e,"unit edge");}
unit(p,u);unit(p,a);unit(u,b);unit(p,c);unit(r,d);
for(let [x,y,z] of [a,b]){
 ok(0n<x&&100n*x<70n*z&&3n*z<y&&10n*y<33n*z&&x+y<4n*z,"outside A lower-right wedge");
 // Near corner (2,3), far corner (3,3) are handled uniformly in the proof.
 ok(Q(2n*z-x,3n*z-y)<4n*z*z,"B only wedge near corner");
}
for(let [x,y,z] of [c,d])ok(0n<x&&x<z&&2n*z<y&&y<3n*z&&x+y>3n*z,"outside B upper-left wedge");
console.log("Exact: all terminal 3415 tile/phase, unit, shade, and wedge bounds passed.");
