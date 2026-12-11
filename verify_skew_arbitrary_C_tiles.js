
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
 let found=null;
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=2n*a-(base[l][0]+4n*BigInt(i))*d,y=2n*b-(base[l][1]+4n*BigInt(j))*d,k=2n*d;
    const m=[ab(x),ab(y),ab(x+y)].reduce((i,j)=>i>j?i:j);
    const n=2n*N*m, K=2n*N*k, w=l===2?d:0n;
    if(n+w<K){ok(found===null,"overlap of two same-layer hexes");found=[i,j];}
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
function shadows(p){
 let [a,b,d]=p,n=2n*N,A=[2n*n*a,2n*n*b],R=16n*n*n*d*d,h=0;
 for(let f=0;f<2;f++)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=BigInt(4*i+2*f),y=BigInt(4*j),s=f?-1n:1n;
    if(ab(A[0]-n*d*x)>7n*n*d||ab(A[1]-n*d*y)>7n*n*d)continue;
    const T=names.map(([u,v])=>[(n*x+s*((n-2n)*u-1n))*d,(n*y+s*((n-2n)*v+2n))*d]),c=rows[f][par(i,j)];
    if(T.some(([u,v])=>Q(A[0]-u,A[1]-v)>R)&&side(T,A,R)<0)h|=1<<c;
 }
 return h;
}

function unit([a,b,d],[x,y,e]){ok(Q(a*e-x*d,b*e-y*d)===4n*d*d*e*e,"edge length");}
const f=move(q,-1933,10000),g=move(q,161,500),h=move(g,-227,1000);
unit(q,f);unit(q,g);unit(g,h);
const actual=[q,f,g,h].map(p=>base.map((_,i)=>stock(p,i)));
const expected=[
 [null,[0,0],[0,-1]],
 [[-1,0],[-1,0],null],
 [[0,-1],[-1,-1],null],
 [[-1,-1],null,[-1,-1]]
];
ok(JSON.stringify(actual)===JSON.stringify(expected),"unexpected native tile");
const ban=[q,f,g,h].map(shadows);
ok((ban[0]&36)===36&&(ban[1]&4)===4&&(ban[3]&24)===24,"missing strict unary shadows");
const rail=[[1750n,870n,1000n],[1501n,2900n,1000n],[1501n,2990n,1000n],[1499n,-998n,1000n],[1499n,-950n,1000n]];
const raw=rail.map(p=>base.map((_,i)=>stock(p,i)));
ok(JSON.stringify(raw)===JSON.stringify([[[1,0],null,[1,0]],[[1,1],null,null],[[1,1],null,null],[null,[0,0],null],[null,[0,0],null]]),"cross-rail tile");
ok(rail.slice(1).map(([x,y])=>Q(x-rail[0][0],y-rail[0][1])).join()==="3677431,4028521,4021293,3832221","rail strict signs");
console.log("Exact three rational gates, actual native tile indices, unary shadows and rail margins for arbitrary C tile labels verified.");
