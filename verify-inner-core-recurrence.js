const T=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)
  T.push((1<<i)|(1<<j)|(1<<k));
const CP=T.filter(x=>x<(63^x)).map(x=>[x,63^x]);
const key=F=>[...F].sort((a,b)=>a-b).join(",");
const sols=[[],[],[],[]];
for(let mask=0;mask<1024;mask++){
  const F=CP.map((p,i)=>p[(mask>>i)&1]); let m=3;
  for(const a of F){
    const c=63^a;
    for(let i=0;i<6;i++)if(c>>i&1)for(let j=i+1;j<6;j++)if(c>>j&1){
      const pair=(1<<i)|(1<<j); let n=0;
      for(let k=0;k<6;k++)if(a>>k&1&&F.includes(pair|(1<<k)))n++;
      m=Math.min(m,n);
    }
  }
  for(let r=0;r<=m;r++)sols[r].push(F);
}
const fam=sols[2][0],orb=new Set();
function perm(a,l=0){
  if(l===a.length){orb.add(key(fam.map(t=>a.reduce((s,v,i)=>s|(((t>>i)&1)<<v),0))));return;}
  for(let i=l;i<a.length;i++){[a[l],a[i]]=[a[i],a[l]];perm(a,l+1);[a[l],a[i]]=[a[i],a[l]];}
}
perm([0,1,2,3,4,5]);
const exact=new Set(sols[2].map(key));
const design=sols[2].every(F=>{
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)
    if(F.filter(t=>(t&((1<<i)|(1<<j)))===((1<<i)|(1<<j))).length!==2)return false;
  return true;
});
const result={counts:sols.map(x=>x.length),orbit:orb.size,
  matches:orb.size===exact.size&&[...orb].every(x=>exact.has(x)),design};
if(JSON.stringify(result)!==JSON.stringify({counts:[1024,428,12,0],orbit:12,matches:true,design:true}))
  throw Error("unexpected recurrence table");
console.log(JSON.stringify(result,null,2));
