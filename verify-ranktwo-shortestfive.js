// Exact enumeration for the rank-two shortest-five character theorem.
// All quantities are small integers; ratio bounds are multiplied by 2.
'use strict';
const patterns=[[2,2,1],[2,1,1,1],[1,1,1,1,1]];
const outside=[[],[1],[2],[1,1]];
const sum=a=>a.reduce((x,y)=>x+y,0);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let totals=[0,0,0,0,0], short=[0,0,0];
for(const a0 of patterns)for(const z of outside){
  const a=[...a0,...z.map(()=>0)], B=sum(z);
  const counts=[0,0,0,0,0];
  function go(prefix){
    if(prefix.length<a0.length){
      for(let j=0;j<4*a0[prefix.length];j++) go([...prefix,j]);
      return;
    }
    const b=[...prefix,...z];
    const ratios=a0.map((x,i)=>2*b[i]/x);
    if(ratios.some(x=>!Number.isInteger(x))) throw Error('nonintegral doubled ratio');
    const lo=Math.min(...ratios), hi=Math.max(...ratios);
    counts[0]++;
    if(lo>=2||hi-lo+2*B>=6)return;
    counts[1]++;
    const lo6=2*sum(b)+lo, hi6=2*sum(b)+hi+2*B;
    if(Math.ceil(lo6/6)<=Math.floor(hi6/6))return;
    counts[2]++;
    let g=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)g=gcd(g,a[i]*b[j]-a[j]*b[i]);
    if(g!==1)return;
    counts[3]++;
    const l1=sum(b), ldiff=sum(b.map((x,i)=>Math.abs(x-a[i])));
    if(l1>=5&&ldiff>=5){counts[4]++; throw Error('unexcluded '+JSON.stringify({a,b}));}
    if(l1<5&&ldiff<5)short[2]++;else if(l1<5)short[0]++;else short[1]++;
  }
  go([]);
  totals=totals.map((x,i)=>x+counts[i]);
  console.log({a:a0,outside:z,counts});
}
if(totals.join()!=='7168,578,45,43,0'||short.join()!=='3,9,31')throw Error('counts');
console.log({totals,short});
