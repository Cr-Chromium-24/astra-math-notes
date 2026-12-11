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
const LP=[
 [],
 [[161,500],[-227,1000]],
 [[-243,1000]],
 [[-11,6],[-4,13]],
 [[-1933,10000]],
 [[6,25],[-22,5]],
 [[41,1000],[-53,100]]
];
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
function shadows(p){
 let [a,b,d]=p,n=2n*N,A=[2n*n*a,2n*n*b],R=16n*n*n*d*d,h=0;
 for(let f=0;f<2;f++)for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=BigInt(4*i+2*f),y=BigInt(4*j),s=f?-1n:1n;
    if(ab(A[0]-n*d*x)>7n*n*d||ab(A[1]-n*d*y)>7n*n*d)continue;
    const T=names.map(([u,v])=>[(n*x+s*((n-2n)*u-1n))*d,(n*y+s*((n-2n)*v+2n))*d]),c=par(i,j);
    if(T.some(([u,v])=>Q(A[0]-u,A[1]-v)>R)&&side(T,A,R)<0)h|=1<<(c+4*f);
 }
 return h;
}

function ind([a,b,d],l){let u=stock([a,b,d],l);if(u<0)return null;const [x,y]=base[l];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){let X=2n*a-d*(x+4n*BigInt(i)),Y=2n*b-d*(y+4n*BigInt(j));if(ab(X)<2n*d&&ab(Y)<2n*d&&ab(X+Y)<2n*d)return [i,j];}throw Error("index");}
const source=LP.map(S=>{let P=[q];for(let [a,b] of S)P.push(move(P.at(-1),a,b));return P;});
const DATA={"3210":[[3,0,0,0,2],[3,0,0,1,2],[3,0,1,0,2],[3,0,1,1,2]],"0123":[[6,0,0,0,2],[6,0,0,1,2],[6,0,1,0,2],[6,0,1,1,2],[6,1,0,0,2],[6,1,0,1,2],[6,1,1,0,2],[6,1,1,1,2]],"0213":[[3,0,1,0,2],[3,0,1,1,2],[3,1,0,0,2],[3,1,0,1,2],[6,0,1,0,2],[6,0,1,1,2],[6,1,0,0,2],[6,1,0,1,2]],"0321":[[1,0,0,0,2],[6,0,0,0,2],[1,1,0,0,2],[6,1,0,0,2]]};

function cmask(m,B){let z=0;for(let k=0;k<8;k++)if(m>>k&1)z|=1<<(k<4?k:B[k-4]);return z;}
for(let [s,I] of Object.entries(DATA)){
 const B=[...s].map(Number),bad=[0,0,0,0];
 for(let [i,x,y,J,k] of I){
  const [a,b,d]=source[i][k],p=[(J?3n*d-a:a)+2n*BigInt(x)*d,(J?2n*d-b:b)+2n*BigInt(y)*d,d],r=stock(p,0),t=stock(p,1),v=stock(p,2);
  const primary=(r<0?0:1<<r)|(t<0?0:1<<B[t]),ban=cmask(shadows(p),B);
  ok(v>=0&&primary>0&&(primary&~ban)===0,"probe does not force C");
  bad[v]|=ban;
 }
 const want=s==="3210"?[10,5,10,5]:[15,15,15,15];
 ok(bad.map((x,i)=>x&want[i]).join()===want.join(),"required per-tile hue prohibitions not found");
}
console.log("Exact: primary shades force only 4/5 in 0123, 0213, 0321; for 3210 they forbid 1/3 in even C rows and 0/2 in odd C rows.");
