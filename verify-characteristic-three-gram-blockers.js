// Node.js with no packages. The largest mask is 8191.
for (let s=1;s<=3;s++) {
  const q=3**s, all=Array.from({length:q},(_,k)=>Array.from({length:s},(_,i)=>Math.floor(k/(3**(s-1-i)))%3));
  const enc=x=>x.reduce((a,b)=>3*a+b,0);
  const norm=x=>{let z=x.find(t=>t!==0);if(!z)throw Error("zero column");return x.map(t=>(t*z)%3);};
  const L=all.filter(x=>x.find(t=>t!==0)===1), idx=new Map(L.map((x,i)=>[enc(x),i]));
  const allmask=1<<L.length;
  const dot=(x,y)=>x.reduce((a,t,i)=>a+t*y[i],0)%3;
  // Cache DP for signed sums on each mask; permitted signs are 1 and 2.
  const poss=[new Set([0])];
  const add=(t,x,k)=>enc(all[t].map((a,i)=>(a+k*x[i])%3));
  for(let m=1;m<allmask;m++){
    const bit=m&-m,i=Math.log2(bit),out=new Set();
    for(const t of poss[m^bit])for(const k of [1,2])out.add(add(t,L[i],k));
    poss.push(out);
  }
  const bad=new Set();
  for(let m=1;m<allmask;m++){
    const J=L.map((x,i)=>i).filter(i=>m>>i&1);
    if(L.some(v=>J.every(i=>dot(v,L[i])===0)))continue; // row rank not s
    if(poss[m].has(0))continue;
    // When the ith sign is unconstrained, only value 0 can give a new solution.
    if(J.every(i=>poss[m^(1<<i)].has(0)))bad.add(m);
  }
  const apply=(m,f)=>{let ret=0;for(let i=0;i<L.length;i++)if(m>>i&1){let w=f([...L[i]]);ret|=1<<idx.get(enc(norm(w)));}return ret;};
  const funcs=[];
  for(let i=0;i<s;i++){
    funcs.push(x=>{x[i]=2*x[i]%3;return x;});
    for(let j=0;j<s;j++)if(i!==j){
      funcs.push(x=>{x[i]=(x[i]+x[j])%3;return x;});
      funcs.push(x=>{[x[i],x[j]]=[x[j],x[i]];return x;});
    }
  }
  const expected=[[],[1],[15],[187,127]][s],out=[];
  for(const m of expected){
    const orbit=new Set([m]),queue=[m];
    for(let i=0;i<queue.length;i++)for(const f of funcs){
      const b=apply(queue[i],f);if(!orbit.has(b)){orbit.add(b);queue.push(b);}
    }
    for(const b of orbit)if(!bad.delete(b))throw Error("unexpected or overlapping orbit");
    out.push([m,orbit.size,L.filter((x,i)=>m>>i&1)]);
  }
  if(bad.size)throw Error("unlisted obstruction");
  console.log(s,JSON.stringify(out));
}

