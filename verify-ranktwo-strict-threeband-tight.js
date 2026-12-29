// Exact small integer verification for the shortest-five rank-two strict three-band residual.
// Standalone Node or hosted V8. No geometry sampling. Each filter is a necessary condition.
const assert=(p,msg)=>{if(!p)throw Error(msg)};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
const patterns=[[2,2,1],[2,1,1,1],[1,1,1,1,1]];
const outside=[[],[1],[2],[1,1],[3],[2,1],[1,1,1]];
let rows=[],tot=[0,0,0,0,0,0],types=new Map();
for(const a0 of patterns)for(const o of outside){
 const a=[...a0,...o.map(()=>0)], b=Array(a0.length).fill(0).concat(o);
 const B=o.reduce((x,y)=>x+y,0),count=[0,0,0,0,0,0];
 function rec(i){
  if(i<a0.length){for(let v=0;v<4*a0[i];v++){b[i]=v;rec(i+1);}return;}
  count[0]++;
  const ratio=a0.map((v,j)=>2*b[j]/v);
  assert(ratio.every(Number.isInteger),'nonintegral doubled ratio');
  const lo=Math.min(...ratio), hi=Math.max(...ratio);
  if(lo>=2 || hi-lo+2*B>6)return;
  count[1]++;
  const M=b.reduce((x,y)=>x+y,0),L=2*M+lo,U=2*M+hi+2*B;
  const next=6*(Math.floor(L/6)+1);
  if(next<U)return; // some multiple of 6 STRICTLY in (L,U)
  count[2]++;
  let g=0,D=0;
  for(let j=0;j<a.length;j++)for(let k=j+1;k<a.length;k++){
   const d=a[j]*b[k]-a[k]*b[j];g=gcd(g,d);D=Math.max(D,Math.abs(d));
  }
  if(g!==1)return;
  count[3]++;
  // A relation of L1<=4, in a maximum-minor pair, has basis coefficients
  // bounded by 4*max(abs(other row))/D (Cramer's rule). Test an
  // encompassing exact integral box; ceil provides a harmless extra layer.
  const bx=Math.ceil(4*Math.max(...b)/D),by=Math.ceil(4*Math.max(...a)/D);
  for(let x=-bx;x<=bx;x++)for(let y=-by;y<=by;y++){
   if((x||y)&&a.reduce((z,v,j)=>z+Math.abs(x*v+y*b[j]),0)<=4)return;
  }
  count[4]++;
  // For every nonzero column, (b_i,-a_i) gives a nonzero actual relation.
  // If this relation violates the strict polygon inequality, no genuine
  // distinct unoriented unit directions can realize the pair of rows.
  for(let i=0;i<a.length;i++){
   const x=b[i],y=-a[i];if(!x&&!y)continue;
   const mags=a.map((v,j)=>Math.abs(x*v+y*b[j]));
   if(2*Math.max(...mags)>=mags.reduce((p,q)=>p+q,0))return;
  }
  count[5]++;
  const type=a.join(',')+';'+b.slice(0,a0.length).sort((x,y)=>x-y).join(',')+';'+o.join(',');
  types.set(type,(types.get(type)||0)+1);
 }
 rec(0);
 rows.push({a0,o,count});count.forEach((v,i)=>tot[i]+=v);
}
const expected='1,1,1,1,1,0;0,0,1,2,2;1';
assert(types.size===1&&types.get(expected)===30,'unexpected residual type');
assert(tot[4]===206&&tot[5]===30,'unexpected final counts');
const report={rows,tot,types:Object.fromEntries(types),result:'PASS'};
if(typeof console!=='undefined')console.log(JSON.stringify(report));
if(typeof text==='function')text(report);
