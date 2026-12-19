/* Matching-only five-edges and triangles. ES2022; no dependencies.
  Run: node matching-only-low-ports-v1.js
  Basis u=(1,0),v=(1/2,sqrt(3)/2); palette masks are bits 0..5. */
"use strict";
const E=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const pc=m=>m?1+pc(m&(m-1)):0, bit=i=>1<<i, sub=(m,L)=>!(m&~L);
const masks=Array.from({length:63},(_,i)=>i+1).filter(m=>pc(m)<=3);
const norm=(a,b)=>{const x=a[0]-b[0],y=a[1]-b[1];return x*x+x*y+y*y;};
const check=(b,s)=>{if(!b)throw Error(s);};
function stencil(C,P,H) { // H[c] is exact high activity or null for a robust low triple.
  const n=6*C.length, adj=Array.from({length:n},()=>[]);
  const d=Array.from({length:n},(_,i)=>{
    const c=Math.floor(i/6),v=E[i%6],q=C[c].map((x,k)=>x+v[k]);
    const l=C.findIndex(t=>norm(t,q)===0);
    return masks.filter(m=>(l<0||sub(m,P[l])&&(!H[l]||!H[l].some(h=>sub(h,m))))
      &&(H[c]?(m&~P[c])||pc(m)===3||H[c].includes(m):(m&~P[c])));
  });
  const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(x,y)=>f(y,x)]);};
  const dis=(m,k)=>!(m&k);
  for(let c=0;c<C.length;c++)for(let j=0;j<6;j++){
    link(6*c+j,6*c+(j+1)%6,dis);
    if(H[c]&&j<3)link(6*c+j,6*c+j+3,(a,b)=>pc((a|b)&P[c])<=3);
    for(let a=c+1;a<C.length;a++)if(norm(C[a],C[c])===1)link(6*c+j,6*a+j,dis);
  }
  function solve(D) {
    const q=Array.from(D.keys());
    for(let k=0;k<q.length;k++){
      const i=q[k];if(!D[i].length)return false;
      for(const [j,f] of adj[i]){
        const u=D[j].filter(v=>D[i].some(w=>f(w,v)));
        if(!u.length)return false;
        if(u.length!==D[j].length){D[j]=u;q.push(j);}
      }
    }
    let i=-1;
    for(let j=0;j<n;j++)if(D[j].length>1&&(i<0||D[j].length<D[i].length))i=j;
    if(i<0)return true;
    for(const v of D[i]){const u=D.slice();u[i]=[v];if(solve(u))return true;}
    return false;
  }
  const feas=(i=-1,f=m=>true)=>{const D=d.slice();if(i>=0)D[i]=D[i].filter(f);return solve(D);};
  return {d,feas};
}
// Edge: shared 0..3, private 4 and 5, low primary 0,4,5.
// If both secondary pairs agree, relabel to 1,2.
const first=stencil([[0,0],[1,0],[0,1]],[31,47,49],[[17,6],[33,6],null]);
check(!first.feas(1,m=>m===17),"cofinal 0,4 at first primary unexpectedly feasible");
console.log("coincident secondary pair: forbidden by cofinal first switch");
// Triangle: missing 0,1,2 at its three vertices; outer primaries of edges 01,12,20.
const C=[[0,0],[1,0],[0,1],[1,-1],[1,1],[-1,1]], edges=[[0,1],[1,2],[2,0]];
function* match(L){
  if(!L.length){yield [];return;}
  let [a,...z]=L;
  for(let j=0;j<z.length;j++)for(let v of match(z.filter((_,i)=>i!==j)))yield [[a,z[j]],...v];
}
const matching=[...match([0,1,2,3,4,5])].map(L=>Object.fromEntries(L.flatMap(([a,b])=>[[a,b],[b,a]])));
// Complete the two activations to a three-pair matching by adding missing--isolate.
function compatible(M,x,y){
  const a=M[x],b=M[y],i=a[y];
  if(i!==b[x]||i===x||i===y)return false;
  const R=[0,1,2,3,4,5].filter(z=>![x,y,i].includes(z));
  // The previous edge lemma: secondary pairs on R cannot be the same.
  return !R.some(z=>R.includes(a[z])&&a[z]===b[z]);
}
let profiles=0, dead=0, parity=0;
for(const a of matching)for(const b of matching)for(const c of matching){
  const M=[a,b,c];if(!edges.every(([x,y])=>compatible(M,x,y)))continue;
  profiles++;
  const P=[62,61,59,...edges.map(([x,y])=>bit(x)|bit(y)|bit(M[x][y]))];
  const H=M.map((T,c)=>Object.keys(T).map(Number)
    .filter(i=>i!==c&&T[i]!==c&&i<T[i]).map(i=>bit(i)|bit(T[i])));
  const S=stencil(C,P,[...H,null,null,null]);
  if(!S.feas()){dead++;continue;}
  // Row of center 0 alone suffices. For each slot, exhaust every supported nonsender list.
  const ends=[];
  for(let j=0;j<6;j++){
    const opt=S.d[j].filter(m=>!(m&1)&&S.feas(j,v=>v===m));
    check(opt.length===1&&H[0].includes(opt[0]),"nonunique central pair");
    ends.push(opt[0]);
  }
  check(ends[0]!==ends[1]&&ends.every((m,j)=>m===ends[j%2]),"wrong opposite pairs");
  parity++;
}
check(profiles===12&&dead===6&&parity===6,"unexpected counts");
console.log({profiles,dead,forcedOppositeParityPairs:parity});
