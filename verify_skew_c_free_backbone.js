
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m);};
const Q=(x,y)=>x*x+x*y+y*y, B=(a,b,x,y)=>2n*a*x+a*y+b*x+2n*b*y;
const ab=x=>x<0n?-x:x, M=(x,k)=>((x%k)+k)%k, par=(i,j)=>2*M(i,2)+M(j,2);
const base=[[0n,0n],[2n,0n],[1n,2n]];
function stock([a,b,d],l){
 let found=null;
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=2n*a-(base[l][0]+4n*BigInt(i))*d,y=2n*b-(base[l][1]+4n*BigInt(j))*d,k=2n*d;
    const m=[ab(x),ab(y),ab(x+y)].reduce((i,j)=>i>j?i:j);
    if(m<k){ok(found===null,"overlap of two same-layer hexes");found=[i,j];}
    else ok(m>k,"centroid on stock seam");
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
const t0=[[[0,0],[1,0],[0,1]],[[1,1],[0,1],[1,0]]];
const shifts=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,0],[0,1],[1,-1],[1,0],[1,1]];
function hull(A){A=[...new Map(A.map(t=>[t.join(),t])).values()].sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:x[1]<y[1]?-1:1);let O=[];for(let G of [A,[...A].reverse()]){let H=[];for(let [x,y] of G){while(H.length>1){let [a,b]=H.at(-2),[c,d]=H.at(-1);if((c-a)*(y-d)-(d-b)*(x-c)>0n)break;H.pop();}H.push([x,y]);}O.push(...H.slice(0,-1));}return O;}
const charts=[];
for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let k=0;k<2;k++){
 let T=t0[k].map(([x,y])=>[BigInt(a+x),BigInt(b+y)]),p=[BigInt(3*a+k+1),BigInt(3*b+k+1),6n],S=base.map((_,i)=>stock(p,i));
 if(S[2]===null)charts.push({T,a,b,k,A:S[0]===null?-1:par(...S[0]),B:S[1]===null?-1:par(...S[1]),j:charts.length,adj:[]});}
for(let s of charts)if(s.A>=0)for(let t of charts)if(t.B>=0)for(let [i,j] of shifts){
 if(Math.abs(s.a-t.a-8*i)>5||Math.abs(s.b-t.b-8*j)>5)continue;
 let T=t.T.map(([a,b])=>[a+8n*BigInt(i),b+8n*BigInt(j)]),D=hull(T.flatMap(([a,b])=>s.T.map(([x,y])=>[a-x,b-y])));
 if(!D.some(([x,y])=>Q(x,y)>16n)||side(D,[0n,0n],16n)>=0)continue;
 s.adj.push({t:t.j,i,j});
}

const chooseA=new Set(["3,0,1","3,1,0","0,0,0","3,0,0"]);
const role=s=>chooseA.has([M(s.a,4),M(s.b,4),s.k].join(","))?0:1;
const picked=charts.map(role);
ok(picked.filter(x=>x===0).length===16&&picked.filter(x=>x===1).length===16,"partition count");
let K=0,all=0;
for(let s of charts){
 ok((role(s)===0?s.A:s.B)>=0,"role lacks stock");
 for(let {t} of s.adj){all++;if(role(s)!==0||role(charts[t])!==1)continue;ok((s.A^charts[t].B)===1,"universal selector contact type");K++;}
}
ok(charts.length===32&&all===452&&K===108,"strict edges/chart census");
console.log("Strict no-C charts: 32. Directed A-to-B contacts between selected roles: "+K+" (all parity xor 1).");
