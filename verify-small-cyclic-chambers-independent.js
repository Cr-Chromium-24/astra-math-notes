function independentCyclic(h,n){
  const maxH=Math.max(...h),div=h.map(q=>q===2?2:1),g=maxH*12*n/([3,6].includes(n)?3:1),B=g/4;
  const periods=h.map(q=>g/q), units=[];const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c}return a}; for(let u=1;u<=n;u++)if(gcd(u,n)===1)units.push(u);
  function word(a){const sorted=[];for(let H=1;H<=2;H++) sorted.push(...a.filter((_,j)=>h[j]===H).sort((a,b)=>a-b));return sorted.join('')}
  const reps=new Map();
  for(let e=0;e<n**4;e++){
    const t=Array.from({length:4},(_,i)=>Math.floor(e/n**i)%n);
    const rem=t.map((v,i)=>(n*3+v-h[i]*t[0])%n);if(rem.reduce(gcd,n)!==1)continue;
    const initial=word(t);if(reps.has(initial))continue;
    let orbit=new Set([initial]);let q=[initial];
    for(let p=0;p<q.length;p++){let v=q[p].split('').map(Number);for(const w of [word(v.map((z,j)=>(z+h[j])%n)),...units.map(u=>word(v.map(z=>z*u%n)))])if(!orbit.has(w)){orbit.add(w);q.push(w)}}
    let canon=[...orbit].sort()[0];for(const w of orbit)reps.set(w,canon);
  }
  const labels=[...new Set(reps.values())].sort(),bad=[];
  const masks=periods.map(per=>Array.from({length:per},(_,r)=>{let mask=0n;for(let z=0;z<g;z++)if((g+z-r)%per<=per/3)mask|=1n<<BigInt(z);return mask;}));
  let cells=0;
  for(const key of labels){
    const t=key.split('').map(Number);
    let witness=null;
    search:for(let u=0;u<periods[1];u++)for(let v=0;v<periods[2];v++)for(let w=0;w<periods[3];w++){
      if(((1<<(u%4))|(1<<(v%4))|(1<<(w%4)))!==14)continue;
      cells++;
      const vec=[0,u,v,w];let ok=false;
      for(let k=0;k<n;k++){const [a,b,c,d]=vec.map((x,j)=>masks[j][(x+k*periods[j]/n*t[j])%periods[j]]);
      if(((a&b&(c|d))|((a|b)&c&d))!==0n){ok=true;break}}
      if(!ok){witness=vec;break search;}
    }
    if(witness)bad.push(key);
  }
  return [h.join(''),n,labels.length,bad,cells];
}
for (const h of [[1,1,1,1],[1,1,2,2]])
  for (let n=1;n<=(h[2]===1?7:5);n++) console.log(independentCyclic(h,n));

