// Independent exact integer check of shared-coordinate patterns and horizontal Haar Bonferroni.
// Enumerate multiplicities for each subset mask (instead of sequences of selected subsets).
// At a leaf, add private coordinates explicitly and count unions/overlaps for every coefficient support.
function fail(s){throw Error(s)}
const wt = x=>{let r=0;for(;x;x>>=1)r+=x&1;return r};
function choose(n,k){if(k<0||k>n)return 0;k=Math.min(k,n-k);let p=1,q=1;for(let j=1;j<=k;j++){p*=n-j+1;q*=j}if(p%q)fail("binomial");return p/q}
function audit(t,budget){
  const types=Array.from({length:(1<<t)-1},(_,i)=>i+1).filter(x=>wt(x)>=2);
  const count=Array(types.length).fill(0),used=Array(t).fill(0),pair=Array.from({length:t},()=>Array(t).fill(0));
  let leaves=0,best=0,example=null;
  function evalLeaf(){
    // Explicit sequence of all real coordinates outside the distinguished one.
    const incidence=[];let consumed=0;
    for(let j=0;j<types.length;j++)for(let l=0;l<count[j];l++){incidence.push(types[j]);consumed+=wt(types[j])-1}
    if(consumed>budget)fail("duplicate budget");
    for(let i=0;i<t;i++)for(let l=used[i];l<3;l++)incidence.push(1<<i);
    if(incidence.reduce((s,m)=>s+wt(m),0)!==3*t)fail("row totals");
    for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)if(incidence.filter(m=>(m&(1<<i))&&(m&(1<<j))).length>=3)fail("identical triples");
    let upper=t;
    for(let J=1;J<(1<<t);J++){
      const r=wt(J);if(r===1)continue;
      const present=incidence.filter(m=>m&J);
      const cancellable=present.filter(m=>wt(m&J)>=2);
      const u=present.length-3;
      // A line of support 4 needs exactly three remaining outside coordinates,
      // and each cancellation imposes one scalar linear homogeneous equation.
      if(u>=r-1&&u<=cancellable.length)upper+=choose(cancellable.length,u);
    }
    leaves++;if(upper>best){best=upper;example=incidence.slice()}
  }
  function rec(j,b){
    if(j===types.length)return evalLeaf();
    const m=types[j],row=[];for(let i=0;i<t;i++)if(m&(1<<i))row.push(i);
    let max=Math.floor(b/(row.length-1));for(const i of row)max=Math.min(max,3-used[i]);
    for(const i of row)for(const k of row)if(k>i)max=Math.min(max,2-pair[i][k]);
    for(let z=0;z<=max;z++){
      count[j]=z;for(const i of row)used[i]+=z;
      for(const i of row)for(const k of row)if(k>i)pair[i][k]+=z;
      rec(j+1,b-z*(row.length-1));
      for(const i of row)used[i]-=z;
      for(const i of row)for(const k of row)if(k>i)pair[i][k]-=z;
    }
    count[j]=0;
  }
  rec(0,budget);return {t,budget,leaves,best,example}
}
const data=[];
for(let t=1;t<=5;t++)for(let b of [3,5])data.push(audit(t,b));
let max3=Math.max(...data.filter(o=>o.budget===3).map(o=>o.best)),
    max5=Math.max(...data.filter(o=>o.budget===5).map(o=>o.best));
if(max3!==8||max5!==18)fail("unexpected maximum");
const probs=[];
for(const [N,b] of [[15,0],[13,max3],[11,max5]]){
  let min=Infinity,arg=null;
  for(let n=0;n<=N;n++){
    const trip=choose(n,3),B=Math.min(b,trip);
    const numerator=729-81*n+9*choose(n,2)-(trip-B)-9*B;
    if(numerator<=0)fail("Bonferroni not positive");
    if(numerator<min){min=numerator;arg=n}
  }
  probs.push({N,b,minNumerator:min,arg,den:729})
}
if(probs.map(p=>p.minNumerator).join(",")!=="4,28,24")fail("minima");
return {data,max3,max5,probs,status:"PASS"};
