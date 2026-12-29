"use strict";
// Independent exact continuous proof of six ordered heights, for the signed-wave 27 theorem.
// Individual binary coordinate cuts with order-propagated bounds, a backward open-interval scan,
// and a different fixed-height test optimizing pairs jointly on their exact closed sum slices.
const SCALE=2**42, D=80*SCALE, B0=40*SCALE, B1=49*SCALE, T0=20*SCALE, T1=B1;
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
assert(Number.isSafeInteger(12*D) && 12*D<2**53,"integer range");
const sq=x=>x*x;
// Four independent rational comparisons for the angular averaging.
assert(sq(9683n)*16n>15n*sq(10000n),"upper G(1/4)");
assert(sq(7904n)*6400n<3999n*sq(10000n),"lower G(49/80)");
assert(316387n*2500n<989n*800000n && 49n*9683n-20n*7904n===316387n,"upper sine");
assert(1099n*125n<51n*2700n,"Taylor argument");
assert((1099n*2500n-989n*2700n)*6n*125n**3n>51n**3n*2700n*2500n,"lower sine");
const DB=BigInt(D), DD=DB*DB, cache=new Map();
function bounds(q){
  assert(Number.isSafeInteger(q)&&q>=0&&q<=D,"radical endpoint");
  let v=cache.get(q);if(v!==undefined)return v;
  const n=DD-BigInt(q)**2n;
  let lo=0n,hi=1n<<BigInt(Math.ceil(n.toString(2).length/2));
  // Binary search (not an approximate root); verify the two defining inequalities.
  while(lo+1n<hi){let m=(lo+hi)>>1n;if(m*m<=n)lo=m;else hi=m}
  assert(lo*lo<=n && (lo+1n)*(lo+1n)>n,"root verification");
  v=[Number(lo),Number(lo+(lo*lo===n?0n:1n))];cache.set(q,v);return v
}
function up(q){return bounds(q)[1]}
function down(q){return bounds(q)[0]}
const PAT=[];let totalPatterns=0;
for(let i=1;i<=6;i++)for(let j=i;j<=6;j++)for(let k=0;k<i;k++)for(let l=j+1;l<=7;l++){
  ++totalPatterns;if(l<7)PAT.push([k,i,j,l])
}
assert(totalPatterns===126 && PAT.length===70,"nested menu");
const candidates=[8,0,4,6,2,7,1,5,3].map(j=>B0+(B1-B0)*j/8);
for(let b of candidates)assert(Number.isSafeInteger(b/4),"sum slice integer");
let nodes=0,leaves=0,splits=0,maxDepth=0,radicalTests=0,intervals=0,backwardLeaves=0,
  jointLeaves=0,fixedTests=0,jointPairTests=0,witnessAt=new Array(9).fill(0),maxStack=0;
function upperSum(l1,h1,l2,h2,a,r){ // maximal concave G(x)+G(y), x,y>=a, sum>=r
  const x0=Math.max(l1,a),y0=Math.max(l2,a);
  if(x0>h1||y0>h2||h1+h2<r)return null;
  if(x0+y0>=r)return up(x0)+up(y0);
  // At fixed sum r the strictly concave symmetric objective is maximized nearest r/2.
  let low=Math.max(x0,r-h2),high=Math.min(h1,r-y0);
  assert(low<=high,"L slice must be nonempty");
  let x=Math.min(high,Math.max(low,r/2));
  return up(x)+up(r-x);
}
function lowerSum(l1,h1,l2,h2,b,r){ // minimal concave G(x)+G(y), x,y<=b, sum<=r
  const x1=Math.min(h1,b),y1=Math.min(h2,b);
  if(l1>x1||l2>y1||l1+l2>r)return null;
  if(x1+y1<=r)return down(x1)+down(y1);
  let low=Math.max(l1,r-y1),high=Math.min(x1,r-l2);
  assert(low<=high,"U slice must be nonempty");
  // concave along slice: the minimum is at an endpoint, and exact lower bounds suffice.
  return Math.min(down(low)+down(r-low),down(high)+down(r-high));
}
function safe(L,H){
  const gu=L.map(up),gl=H.map(down),I=[];
  for(let p of PAT){
    let [k,i,j,l]=p;++radicalTests;
    if(gu[i]+gu[j]<=gl[k]+gl[l])continue;
    let left=Math.max(3*L[l],2*(L[k]+L[l])),right=Math.min(6*H[i],2*(H[i]+H[j]));
    if(left>=right||right<=3*B0||left>=3*B1)continue;
    I.push([left,right,k,i,j,l]);++intervals
  }
  // Descending upper endpoint order, maintain a witness not covered by processed intervals.
  I.sort((u,v)=>v[1]-u[1]||u[0]-v[0]);let e=3*B1,covered=false;
  for(let [p,q] of I){
    if(q<=e){++backwardLeaves;return true}
    if(p<e){e=p;if(e<3*B0){covered=true;break}}
  }
  if(!covered){++backwardLeaves;return true}
  for(let bi=0;bi<candidates.length;bi++){
    const b=candidates[bi],a=b/2,r=3*b/2;let ok=true;++fixedTests;
    for(let [p,q,k,i,j,l] of I){
      if(!(p<3*b&&3*b<q))continue;
      ++jointPairTests;
      const u=upperSum(L[i],H[i],L[j],H[j],a,r);
      if(u===null)continue;
      const v=lowerSum(L[k],H[k],L[l],H[l],b,r);
      if(v!==null&&u>v){ok=false;break}
    }
    if(ok){++jointLeaves;++witnessAt[bi];return true}
  }
  return false
}
const startL=[T0,T0,T0,T0,T0,T0,T0,T1],startH=[T0,T1,T1,T1,T1,T1,T1,T1];
let todo=[[startL,startH,0]];
while(todo.length){
  maxStack=Math.max(maxStack,todo.length);
  const [L,H,dep]=todo.pop();++nodes;maxDepth=Math.max(maxDepth,dep);
  assert(L.every((x,i)=>x<=H[i]&&(i===0||x>=L[i-1]&&H[i]>=H[i-1])),"ordered box");
  if(safe(L,H)){++leaves;continue}
  let k=1;
  for(let i=2;i<=6;i++)if(H[i]-L[i]>H[k]-L[k])k=i;
  assert(H[k]>L[k]&&Number.isSafeInteger((L[k]+H[k])/2),"unresolved coordinate box");
  const m=(L[k]+H[k])/2;
  const HL=H.slice(),LR=L.slice();
  for(let j=1;j<=k;j++)HL[j]=Math.min(HL[j],m);
  for(let j=k;j<=6;j++)LR[j]=Math.max(LR[j],m);
  ++splits;
  todo.push([L,HL,dep+1],[LR,H,dep+1])
}
assert(todo.length===0&&nodes===2*splits+1&&leaves===splits+1&&leaves===backwardLeaves+jointLeaves&&radicalTests===70*nodes,"coverage ledger");
assert(nodes===677657&&leaves===338829&&splits===338828&&maxDepth===71&&maxStack===43&&radicalTests===47435990&&intervals===9216491&&backwardLeaves===310587&&jointLeaves===28242&&fixedTests===3170205&&jointPairTests===4132888&&cache.size===1710&&witnessAt.join(',')==='7263,3719,2109,3130,1659,3103,1207,2625,3427','replay counts');
console.log(JSON.stringify({nodes,leaves,splits,maxDepth,maxStack,patterns:PAT.length,totalPatterns,radicalTests,intervals,backwardLeaves,jointLeaves,fixedTests,jointPairTests,sqrtEndpoints:cache.size,witnessAt,frontier:todo.length}));
