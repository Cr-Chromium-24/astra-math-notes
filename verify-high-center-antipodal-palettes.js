for (const k of [4,5,6]) {
  const pop = a=>a.toString(2).replace(/0/g,"").length;
  const pool=Array.from({length:1<<k},(_,a)=>a)
    .filter(a=>pop(a)>=2&&pop(a)<=Math.min(3,k-2));
  let count=0,first=null;
  function rec(s) {
    let n=s.length;
    if(n===6) {
      if(s[5]&s[0])return;
      count++; first??=s.map(a=>Array.from({length:k},(_,i)=>i+1)
        .filter(i=>a>>(i-1)&1)); return;
    }
    for(const a of pool) {
      if(n&&(s[n-1]&a))continue;
      if(n>=3&&pop(s[n-3]|a)>k-2)continue;
      rec([...s,a]);
    }
  }
  rec([]); console.log(k,count,first);
}
