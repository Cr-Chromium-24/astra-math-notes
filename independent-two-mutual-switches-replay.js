// Independent two-mark checker, keeping the actual interior-mark slot.
function replay(){
 const V=Array.from({length:729},(_,n)=>Array.from({length:6},(_,i)=>Math.floor(n/3**i)%3)).filter(x=>x.every((a,i)=>a!==x[(i+1)%6]));
 const N=V.length,ix=new Map(V.map((v,i)=>[v.join(""),i])),W=V.map(v=>ix.get([...v.slice(1),v[0]].join("")));
 const reduce=(x,i)=>((x>>1)|((x&1)<<5));
 const ban=i=>(1<<i)|(1<<((i+5)%6));
 const pairs=[3,5,6];
 function edge(v,w,M){
  const T=V[v].map((a,i)=>a===V[w][i]?0:1<<a|1<<V[w][i]);
  if(T.some((x,i)=>!x&&(M>>i&1)))return null;
  if(T.some((x,i)=>x&&x===T[(i+1)%6]&&(x!==3||!(M&((1<<i)|(1<<((i+1)%6)))))))return null;
  const B=[5,6].map(t=>T.reduce((z,x,i)=>z|((x===t&&!(M>>i&1))<<i),0));
  if(B.some(b=>b&(b-1)))return null;
  return {B,T};
 }
 function advance(old,B){const a=B.map((b,i)=>b?(old[i]&b?old[i]&(b|reduce(b)):-1):old[i]);return a.some(x=>x<0)?null:a;}
 const E=V.map((v,i)=>V.flatMap((w,j)=>Array.from({length:7},(_,k)=>{const M=k?(1<<(k-1)):0,r=edge(i,j,M);return r?[j,k,r]:null;}).filter(Boolean)));
 const openclass=i=>{let x=(i+5)%6;return Math.min(x,5-x)*2;};
 const fmt=(h)=>h?1+3*Math.floor((h-1)/6)+openclass((h-1)%6)/2:0;
 const pack=(v,m,h)=>((h*N+v)<<12)|(m[0]<<6)|m[1];
 let visits=0,merged=0,interior=0,sim=0,balanced=0,binary=0,fixed=0;const counts={};
 function record(t0,t1,c){const a=[t0,t1].sort((a,b)=>a-b).map(t=>t===3?1:t===5?2:5);const k=[...a,c].join(",");counts[k]=(counts[k]||0)+1;}
 for(let s=0;s<N;s++){
  const ini=pack(s,[63,63],0),seen=new Set([ini]),Q=[ini],compressed=new Set();
  for(let l=0;l<Q.length;l++){
   const z=Q[l],a=z>>12,v=a%N,h=Math.floor(a/N),m=[(z>>6)&63,z&63];
   compressed.add(pack(v,m,fmt(h)));
   for(let i of h?[0]:[1,2,3,4,5]){
    const e=edge(v,W[s],1|(1<<i));if(!e)continue;
    let n=advance(m,e.B);if(!n)continue;
    const t0=e.T[0],t1=h?pairs[Math.floor((h-1)/6)]:e.T[i];if(t0===3&&t1===3&&n.every(x=>x===63))continue;
    if(h){interior++;record(t0,t1,openclass((h-1)%6));}
    else {sim++;const c=2*Math.min(i,6-i)-1;record(t0,t1,c);
     if(t0===3&&t1===3){binary++;if(c!==3||!([2,4].includes(i))||e.T[i===2?1:5]!==3)throw Error("bad binary");}
     else{balanced++;if(![1,3].includes(c)||t0===t1||t0===3||t1===3||s!==v)throw Error("bad balanced");
      const w=V[s];if(new Set(w.slice(0,3)).size!==3||w.some((x,j)=>x!==w[(j+3)%6]))throw Error("not repeating");
      let slots=n.map(x=>Array.from({length:6},(_,i)=>i).find(i=>ban(i)===x));if(slots.some(x=>x===undefined))throw Error("track moved/nonexistent");
      const L=E[s].filter(([j,k,o])=>!k&&o.B.every((b,i)=>!b||b===(1<<slots[i])));if(L.length!==1||L[0][0]!==s)throw Error("interior nontrivial");fixed++;
     }
    }
   }
   for(const [w,k,r] of E[v]){if(k&&h)continue;const n=advance(m,r.B);if(!n)continue;let H=k?1+6*pairs.indexOf(r.T[k-1])+k-1:h;const y=pack(w,n,H);if(!seen.has(y)){seen.add(y);Q.push(y);}}
  }
  visits+=seen.size;merged+=compressed.size;
 }
 return {states:N,starts:N,visits,merged,interior,sim,counts,binary,balanced,fixed};
}
console.log(JSON.stringify(replay(),null,2));
