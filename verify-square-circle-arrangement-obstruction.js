// Exact rational witnesses for the square unit-circle arrangement cell obstruction.
// All distances use integer coordinates with scale U=96; checked with BigInt.
const U=96, Q=U*U;
const keys=[[0,0,2],[0,1,0],[0,1,1],[0,1,2],[0,1,3],[0,1,4],[0,2,1],[0,2,5],[1,0,0],[1,0,1],[1,0,2],[1,0,3],[1,0,4],[1,1,0],[1,1,1],[1,1,2],[1,1,3],[1,1,4],[1,1,5],[1,1,6],[1,2,1],[1,2,3],[1,2,4],[2,0,3],[2,0,6],[2,1,1],[2,1,3],[2,1,4],[2,1,6]];
const S=Array.from({length:7},()=>[]);
const corner=[[0,0],[U,0],[U,U],[0,U]];
const sq=(x,y)=>x*x+y*y;
for(let x=1;x<U;x+=2)for(let y=1;y<U;y+=2){
 let mask=0,bd=false;
 for(let c=0;c<4;c++){const d=sq(x-corner[c][0],y-corner[c][1]);if(d===Q){bd=true;break}if(d<Q)mask|=1<<c;}
 if(bd)continue;
 if(mask===15)S[4].push([x,y]);
 else if([7,11,13,14].includes(mask)){let miss=0;while(mask>>miss&1)miss++;S[(miss+2)%4].push([x,y]);}
 else if(mask===3)S[5].push([x,y],[x,-y]);
 else if(mask===9)S[6].push([x,y],[-x,y]);
}
function assert(b,s){if(!b)throw new Error(s);}
function membership(p,t){
 const [x,y]=p;
 if(t<5)assert(0<x&&x<U&&0<y&&y<U,"square interior");
 else if(t===5)assert(0<x&&x<U&&-U<y&&y<U,"horizontal lens coords");
 else assert(-U<x&&x<U&&0<y&&y<U,"vertical lens coords");
 let actual=[];
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const d=BigInt(x-i*U)**2n+BigInt(y-j*U)**2n;
   assert(d!==BigInt(Q),"circle boundary");
   if(d<BigInt(Q))actual.push(i+","+j);
 }
 // Outside [-2,2]^2 no center can be within distance one.
 let expected;
 if(t<4)expected=corner.filter((_,c)=>c!==(t+2)%4).map(([a,b])=>a/U+","+b/U);
 else if(t===4)expected=corner.map(([a,b])=>a/U+","+b/U);
 else if(t===5)expected=["0,0","1,0"];
 else expected=["0,0","0,1"];
 assert(actual.sort().join(";")===expected.sort().join(";"),"membership mismatch "+JSON.stringify([p,t,actual,expected]));
}
for(let t=0;t<7;t++)for(let p of S[t])membership(p,t);
const adj=keys.map(()=>[]),witness=[];
for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++){
 const [a,b,t]=keys[i],[c,d,u]=keys[j],dx=(c-a)*U,dy=(d-b)*U;
 let near=null,far=null;
 for(let p of S[t]){for(let q of S[u]){
   const D=sq(p[0]-q[0]-dx,p[1]-q[1]-dy);
   if(D<Q&&!near)near=[p,q,D];
   if(D>Q&&!far)far=[p,q,D];
   if(near&&far)break;
 }if(near&&far)break;}
 if(near&&far){
   for(let [p,q,D] of [near,far])assert(BigInt(p[0]-q[0]-dx)**2n+BigInt(p[1]-q[1]-dy)**2n===BigInt(D),"witness distance");
   assert(near[2]<Q&&far[2]>Q,"strict witness");
   adj[i].push(j);adj[j].push(i);witness.push([i,j,near,far]);
 }
}
assert(keys.length===29&&witness.length===208,"frozen graph count");
// Full exhaustive DSATUR; only first selected vertex's hue fixed to 0 by symmetry.
const K=6,n=keys.length,color=new Int8Array(n);color.fill(-1);
let nodes=0,maxDepth=0;
function solve(depth){
 nodes++;maxDepth=Math.max(maxDepth,depth);
 if(depth===n)return true;
 let v=-1,mask=0,best=-1;
 for(let i=0;i<n;i++)if(color[i]<0){
   let m=63,degree=0;for(let j of adj[i]){if(color[j]>=0)m&=~(1<<color[j]);else degree++;}
   if(!m)return false;
   const used=K-m.toString(2).replace(/0/g,"").length;
   const s=100*used+degree;
   if(s>best){v=i;mask=m;best=s;}
 }
 if(depth===0)mask&=1;
 for(let c=0;c<K;c++)if(mask&(1<<c)){color[v]=c;if(solve(depth+1))return true;color[v]=-1;}
 return false;
}
const sat=solve(0);assert(!sat,"unexpected six coloring");
const result={samples:S.map(a=>a.length),cells:n,edges:witness.length,nodes,maxDepth,sixColorable:sat};
if(typeof console!=="undefined")console.log(JSON.stringify(result));else text(result);
