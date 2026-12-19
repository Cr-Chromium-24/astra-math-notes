"use strict";
// Exact integer computation, no dependencies. An axial vector (x,y) has norm squared x²+xy+y².
const P=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]], outside=[[1,-1],[2,-1],[0,2],[1,2]];
const d=([x,y],[a,b])=>[x-a,y-b], q=([x,y])=>x*x+x*y+y*y;
const dot2=([x,y],[a,b])=>(2*x+y)*a+(2*y+x)*b;
function geometry(points){
  const n=points.length,N=1<<n;
  const near=(i,j)=>q(d(points[i],points[j]))===1;
  const clique=Array.from({length:N},(_,B)=>points.every((x,i)=>points.every((y,j)=>
    !(B&(1<<i))||!(B&(1<<j))||q(d(x,y))<=1)));
  let rows=[];
  for(let i=0;i<n;i++){
    let ms=new Set;
    for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a||b){
      let m=1<<i;
      for(let j=0;j<n;j++)if(near(i,j)&&dot2(d(points[j],points[i]),[a,b])>0)m|=1<<j;
      ms.add(m);
    }
    for(let m of ms)rows.push([i,m]);
  }
  const full=(1n<<BigInt(rows.length))-1n;
  const memo=new Map;
  function item(p){const key=p.join(",");
    if(!memo.has(key)){let S=p.reduce((a,b)=>a|b,0),cov=0n;
      rows.forEach(([i,m],h)=>{if((S&(1<<i))&&p.includes(m&S))cov|=1n<<BigInt(h);});
      memo.set(key,{p,cov});
    }return memo.get(key);
  }
  return {n,N,clique,rows,full,item};
}
function search(g,menus,stop,visit){
  let by=menus.map((arr,c)=>({arr,c})).sort((a,b)=>a.arr.length-b.arr.length);
  let up=Array(7).fill(0n),choose=[];
  for(let t=5;t>=0;t--)up[t]=up[t+1]|by[t].arr.reduce((a,b)=>a|b.cov,0n);
  function rec(t,done){
    if((done|up[t])!==g.full)return false;
    if(t===6){visit(choose.slice());return true;}
    let ok=false;const {arr,c}=by[t];
    for(let m of arr){choose[c]=m.p;if(rec(t+1,done|m.cov)){ok=true;if(stop)return true;}}
    return ok;
  }
  return rec(0,0n);
}
let g=geometry(P),part=[[[]]];
for(let S=1;S<g.N;S++){part[S]=[];
  for(let B=S;B;B=(B-1)&S)if((B&(S&-S))&&g.clique[B])
    for(let tail of part[S^B])part[S].push([B,...tail]);
}
const initial=[];
function words(w,k){
  if(w.length<6){for(let h=0;h<=k;h++)words([...w,h],Math.max(k,h+1));return;}
  let choices=Array.from({length:6},(_,c)=>{
    let S=w.reduce((v,h,i)=>v|(h!==c?1<<i:0),0);return part[S].map(g.item);
  });
  search(g,choices,false,s=>initial.push(s));
}
words([0],1);
let parents=initial,counts=[initial.length];
for(let x of outside){let G=geometry([...P,x]),C=1<<6;
  parents=parents.filter(ps=>{let menus=ps.map(p=>{
    let z=[p,[...p,C]];
    p.forEach((B,j)=>{if(G.clique[B|C])z.push(p.map((v,i)=>i===j?v|C:v));});
    return z.map(G.item);
  });return search(G,menus,true,()=>{});});
  counts.push(parents.length);
}
function proj(p,I){
 return p.map(ps=>ps.map(B=>I.reduce((v,k,i)=>v|(((B>>k)&1)<<i),0))
   .filter(Boolean).sort((a,b)=>a-b).join(",")).sort().join(";");
}

const a=new Set(parents.map(p=>proj(p,[1,2,3,4,5]))),b=new Set(parents.map(p=>proj(p,[3,4,0,1,2])));
const common=[...a].filter(s=>b.has(s));
const count=[0,0],menu=new Set,v=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
for(let m=0;m<64;m++){
 let w=v.map((z,i)=>1+(m>>i&1)),pts=[],p=[0,0];
 for(let i=0;i<6;i++)for(let j=0;j<w[i];j++){pts.push(p);p=[p[0]+v[i][0],p[1]+v[i][1]];}
 if(p[0]||p[1])continue;count[0]++;
 let bad=false;for(let [x,y]of pts)for(let [u,t]of v){let A=[x+u,y+t];if(pts.filter(B=>q(d(A,B))===1).length>4)bad=true;}
 if(bad)continue;count[1]++;let orbit=[];for(let a of [w,w.slice().reverse()])for(let k=0;k<6;k++)orbit.push(a.slice(k).concat(a.slice(0,k)).join(""));menu.add(orbit.sort()[0]);}
console.log(JSON.stringify({trapezoid:[parents.length,a.size,b.size,common.length],count,hex:[...menu].sort()}));
if(parents.length!==14||a.size!==8||b.size!==8||common.length||[...menu].sort().join()!=="121212,122122,222222")throw Error("check");
