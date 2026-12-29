// Exact integer enumeration of possible shared-coordinate incidence patterns
// among a basis of size t<=5 of rational weight-four rows through a fixed index.
// Only combinatorial necessary conditions are used, so this is an upper bound.
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
function bin(n,k){if(k<0||k>n)return 0;let v=1;for(let j=1;j<=k;j++)v=v*(n-j+1)/j;return v}
function bound(t,delta){
 let masks=[];for(let m=1;m<1<<t;m++)if(pop(m)>=2)masks.push(m);
 let best=0,count=0;
 function rec(P,U,s,rem){
  if(U.some(x=>x>3))return;
  // Identical outside triples would give two independent rows on the same
  // four coordinates, hence a nonzero row on at most three after cancellation.
  for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)
   if(P.filter(m=>(m&(1<<i))&&(m&(1<<j))).length===3)return;
  let b=t;
  for(let J=1;J<1<<t;J++){
   const r=pop(J);if(r<2)continue;let shared=0,dup=0;
   for(const m of P){const q=pop(m&J);if(q>=2){shared++;dup+=q-1}}
   // 3r incidences, 3r-dup distinct outside positions.
   // An extra weight-four row through the fixed index cancels exactly u.
   // Its line is determined by cancellation constraints: if dimension >=2,
   // cancel the fixed index and violate the minimum support four.
   const u=3*r-dup-3;
   if(u>=r-1&&u<=shared)b+=bin(shared,u);
  }
  count++;if(b>best)best=b;
  for(let i=s;i<masks.length;i++){
   const m=masks[i],cost=pop(m)-1;
   if(cost<=rem)rec(P.concat(m),U.map((x,j)=>x+((m>>j)&1)),i,rem-cost);
  }
 }
 rec([],Array(t).fill(0),0,delta);return {best,count}
}
const outputs=[];
for(let t=1;t<=5;t++)for(let delta of [3,5])outputs.push({t,delta,...bound(t,delta)});
const max3=Math.max(...outputs.filter(x=>x.delta===3).map(x=>x.best));
const max5=Math.max(...outputs.filter(x=>x.delta===5).map(x=>x.best));
if(max3!==8||max5!==18)throw Error("unexpected bounds");
const positivity=[];
for(const [maxN,b] of [[13,max3],[11,max5]]){
 let min=729;
 for(let N=0;N<=maxN;N++){
  const B=Math.min(b,bin(N,3));
  // Bonferroni at h=1/9, including B dependent triples (each prob <=h^2).
  const num=729-81*N+9*bin(N,2)-bin(N,3)-8*B;
  if(num<=0)throw Error("not positive N="+N);
  min=Math.min(min,num);
 }
 positivity.push({maxN,b,minNumerator:min,denominator:729});
}
return {outputs,max3,max5,positivity,status:"PASS"};
