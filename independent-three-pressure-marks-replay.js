// Independent three-pressure-mark replay: direct subset masks and future-slot sets.
function check(){
 const V=Array.from({length:729},(_,n)=>Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3)).filter(v=>v.every((x,i)=>x!==v[(i+1)%6]));
 const N=V.length,id=new Map(V.map((v,i)=>[v.join(""),i])),W=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
 const bitcount=m=>{let c=0;while(m){m&=m-1;c++;}return c;};
 const prev=b=>(b>>1)|((b&1)<<5);
 function ev(v,w,M){
  const t=V[v].map((a,i)=>a===V[w][i]?0:1<<a|1<<V[w][i]);
  const typ=k=>t.reduce((b,x,i)=>b|((x===k)<<i),0);
  const e=typ(5),f=typ(6),binary=typ(3),bal=e|f,ch=bal|binary;
  if(M&~ch)return null;
  // Test adjacency of each unordered pair. Bad-neighbor tests use all balanced pairs.
  const lowEF=binary&~M,lowE=e&~M,lowF=f&~M,bad=M&bal;
  if((prev(e)&e)||(prev(f)&f)||(prev(lowEF)&lowEF))return null;
  const neigh=prev(bad)|((bad<<1)&63)|(bad>>5);
  if(neigh&(bal|lowEF))return null;
  if(lowEF&prev(binary)&(((binary<<1)&63)|(binary>>5)))return null;
  if(bitcount(lowE)>1||bitcount(lowF)>1)return null;
  return {B:[lowE,lowF],n:bitcount(M),b:bitcount(bad)};
 }
 function add(m,bs){const a=bs.map((b,i)=>b?(b&m[i]?m[i]&(b|prev(b)):-1):m[i]);return a.some(x=>x<0)?null:a;}
 const edges=V.map((v,i)=>V.flatMap((w,j)=>Array.from({length:64},(_,m)=>m).filter(m=>bitcount(m)<=2).flatMap(m=>{let o=ev(i,j,m);return o?[[j,o]]:[];})));
 const wrapMasks=Array.from({length:32},(_,i)=>2*i+1).filter(m=>bitcount(m)<=3);
 const encode=(v,a,n,b)=>((v+N*(n*(n+1)/2+b))<<12)|(a[0]<<6)|a[1];
 const decode=h=>h<1?[0,0]:h<3?[1,h-1]:[2,h-3];
 let expanded=0,ends=0,nA=0,nB=0;let categories={};
 for(let s=0;s<N;s++){let k=encode(s,[63,63],0,0),seen=new Set([k]),q=[k];for(let t=0;t<q.length;t++){
 const z=q[t],j=(z>>12)%N,[n,b]=decode(Math.floor((z>>12)/N)),m=[(z>>6)&63,z&63];
 for(const M of wrapMasks){if(bitcount(M)+n!==3)continue;const o=ev(j,W[s],M);if(!o)continue;const a=add(m,o.B);if(!a)continue;const B=b+o.b;if(!B&&a.every(x=>x===63))continue;
 ends++;categories[B]=(categories[B]||0)+1;if(!B){if(n||![7,35,49].includes(M))throw Error("A mark invalid");nA++;}else if(B===2)nB++;else throw Error("count invalid");
 }
 for(const [v,o] of edges[j])if(n+o.n<=2){const a=add(m,o.B);if(!a)continue;const z2=encode(v,a,n+o.n,b+o.b);if(!seen.has(z2)){seen.add(z2);q.push(z2);}}
 }expanded+=seen.size;}
 return {states:N,starts:N,expanded,ends,categories,nA,nB};}
console.log(JSON.stringify(check(),null,2));
