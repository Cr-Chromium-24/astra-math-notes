// Exact integer checks for the small interval failures in the forced-center index-two analysis.
// No approximate geometry. Strict/closed integer tests are deliberately distinguished.
const assert=(p,m)=>{if(!p)throw Error(m)};
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
const absSum=a=>a.reduce((s,x)=>s+Math.abs(x),0);
const sum=a=>a.reduce((s,x)=>s+x,0);
const part=(n,max,pre=[])=>{if(!n)return [pre];let r=[];for(let j=Math.min(n,max);j>=1;j--)r.push(...part(n-j,j,[...pre,j]));return r;};
const aPatterns=[[2,2,1],[2,1,1,1],[1,1,1,1,1]];
const out2=[[],[1],[2],[1,1]],out3=[[],[1],[2],[1,1],[3],[2,1],[1,1,1]];
function primitivePolygon(a){const L=absSum(a);return L>=5&&a.reduce((g,x)=>gcd(g,x),0)===1&&2*Math.max(...a.map(Math.abs))<L;}
function proportional(a,d){let i=a.findIndex(x=>x!==0);return i>=0&&a.every((v,j)=>v*d[i]===d[j]*a[i]);}
function weightedPolygon2(a,d){ // actual virtual h has physical length exactly TWO and distinct axis.
 const xrow=[...a,0],yrow=[...d,-1],w=xrow.map((_,i)=>i===a.length?2:1);
 for(let i=0;i<xrow.length;i++){
  const x=yrow[i],y=-xrow[i];if(!x&&!y)continue;
  const len=xrow.map((v,j)=>Math.abs(x*v+y*yrow[j])*w[j]);
  if(2*Math.max(...len)>=sum(len))return false;
 }
 return true;
}
function boxLoop(v,limits,fn,i=0){if(i===limits.length){fn();return;}for(let z=limits[i][0];z<=limits[i][1];z++){v[i]=z;boxLoop(v,limits,fn,i+1);}}
let reports={};

// Weak oscillation: g allowed [1/6,5/6], base rank1 triangle-free, g nonzero.
// Shortest mixed row g=sum d (d length2); force g weak via 0<=d*t<=1/2.
{
 let cnt=[0,0,0,0];
 for(const d0 of [[2],[1,1]])for(const o of out2){
  const a=d0.map(()=>0).concat(o),d=d0.concat(o.map(()=>0)),B=sum(o);
  boxLoop(a,d0.map(x=>[-6*x,6*x]),()=>{
   cnt[0]++;if(!primitivePolygon(a))return;cnt[1]++;
   const rs=d0.map((v,j)=>2*a[j]/v),lo=Math.min(0,...rs),hi=Math.max(0,...rs);
   if(hi-lo+4*B>=12)return;
   const M=sum(a),l=4*M+lo,u=4*M+hi+4*B;
   if(12*Math.ceil(l/12)<=u)return;cnt[2]++;
   if(!proportional(a,d))cnt[3]++;
  });
 }
 assert(cnt.join(',')==='776,128,0,0','weak short mixed row changed');
 reports.weakMixed=cnt;
}

// Weak and near-quarter oscillation: shortest BASE row a length5.
// On a*t=1, d/ai ratio range; g allowed [1/6,5/6] or [1/4,3/4] respectively.
function baseFive(quarter){
 let cnt=[0,0,0,0],res=[];
 for(const a0 of aPatterns)for(const o of quarter?[[],[1]]:[[]]){
  const a=a0.concat(o.map(()=>0)),d=a0.map(()=>0).concat(o),B=sum(o),scale=quarter?4:2;
  boxLoop(d,a0.map(x=>[0,Math.ceil((quarter?2.5:2)*x)-1]),()=>{
   cnt[0]++;const rs=a0.map((v,j)=>scale*d[j]/v),lo=Math.min(...rs),hi=Math.max(...rs);
   if(lo>=scale||hi-lo+scale*B>=(quarter?6:2))return;
   cnt[1]++;const M=sum(d),l=scale*M+lo-(quarter?9:5),u=scale*M+hi+scale*B-(quarter?3:1);
   const p=3*scale;if(p*Math.ceil(l/p)<=u)return;
   cnt[2]++;if(proportional(a,d))return;
   cnt[3]++;res.push({a:[...a],d:[...d]});
  });
 }
 return {cnt,res};
}
let wf=baseFive(false);assert(wf.cnt.join(',')==='96,11,3,0','weak base row changed');reports.weakBase=wf;
let qf=baseFive(true);
assert(qf.cnt.join(',')==='906,76,5,2','quarter base row changed');
assert(qf.res.every(e=>e.a.join(',')==='2,2,1'&&e.d[2]===1&&[e.d[0],e.d[1]].sort().join(',')==='1,3'),'quarter base residual changed');reports.quarterBase=qf;

// Near-quarter g allowed [1/4,3/4], physical 1<|g|<=3.
// If short mixed row expresses g with positive d sum L=2,3,4,
// use domain d*t in [0,1/4], [3/4,9/4], [0,5/4].
// Continuous knapsack exact objective scaled by48.
function ext(a,d0,pmin,pmax,sgn){
 const idx=d0.map((_,i)=>i).sort((i,j)=>sgn*(a[j]*d0[i]-a[i]*d0[j]));
 const opt=idx.filter(i=>sgn*a[i]>0).reduce((z,i)=>z+4*d0[i],0);
 let rem=Math.max(pmin,Math.min(pmax,opt)), v=0;
 for(const i of idx){const z=Math.min(rem,4*d0[i]);v+=12*z*a[i]/d0[i];rem-=z;if(!rem)break;}
 assert(Number.isInteger(v),'nonintegral exact knapsack');return v;
}
{
 let cnt=[0,0,0],res=[];
 for(const [L,pmin,pmax] of [[2,0,1],[3,3,9],[4,0,5]])
 for(const d0 of part(L,L).filter(x=>x[0]!==4))for(const o of out2){
  const a=d0.map(()=>0).concat(o),d=d0.concat(o.map(()=>0)),B=sum(o);
  boxLoop(a,d0.map(v=>{const z=L===3?5:Math.ceil(Math.max(3,12*v/pmax))-1;return[-z,z];}),()=>{
   cnt[0]++;if(!primitivePolygon(a)||(L===3&&absSum(a)>5))return;cnt[1]++;
   const M=sum(a),lo=ext(a,d0,pmin,pmax,-1),hi=ext(a,d0,pmin,pmax,1);
   if(hi-lo+48*B>=144||144*Math.ceil((48*M+lo)/144)<=48*M+hi+48*B)return;
   if(proportional(a,d))return;cnt[2]++;res.push({a:[...a],d:[...d]});
  });
 }
 assert(cnt.join(',')==='12180,2864,6','quarter short row changed');
 assert(res.every(e=>e.d.join(',')==='1,1,0'&&e.a[2]===1&&Math.abs(e.a[0])===Math.abs(e.a[1])&&[2,3].includes(Math.abs(e.a[0]))),'quarter short residual changed');
 reports.quarterMixed={cnt,res};
}

// Strict mixed length-two h, actual virtual physical length2 on a distinct axis.
// Primitive rank2 sublattice, no base triangle. If short mixed row <=5 weighted,
// h claim has coefficient1, d L1=3, choose d*t<1 (genuinely open).
{
 let cnt=[0,0,0,0],res=[];
 for(const d0 of [[2,1],[1,1,1]])for(const o of out3){
  const a=d0.map(()=>0).concat(o),d=d0.concat(o.map(()=>0)),B=sum(o);
  boxLoop(a,d0.map(v=>[-3*v,3*v]),()=>{
   cnt[0]++;if(absSum(a)<5||a.reduce((g,x)=>gcd(g,x),0)!==1)return;cnt[1]++;
   const rs=d0.map((v,j)=>2*a[j]/v),lo=Math.min(0,...rs),hi=Math.max(0,...rs);
   if(hi-lo+2*B>6)return;
   const M=sum(a),l=2*M+lo,u=2*M+hi+2*B;
   if(6*(Math.floor(l/6)+1)<u)return;cnt[2]++;
   if(weightedPolygon2(a,d)){cnt[3]++;res.push({a:[...a],d:[...d]});}
  });
 }
 assert(cnt.join(',')==='3038,2552,24,0','strict length2 mixed row changed');reports.strictMixed={cnt,res};
}
{
 let cnt=[0,0,0],res=[];
 for(const a0 of aPatterns)for(const o of [[],[1]]){
  const a=a0.concat(o.map(()=>0)),d=a0.map(()=>0).concat(o),B=sum(o);
  boxLoop(d,a0.map(x=>[0,2*x-1]),()=>{
   cnt[0]++;const rs=a0.map((v,j)=>2*d[j]/v),lo=Math.min(...rs),hi=Math.max(...rs);
   if(lo>=2||hi-lo+2*B>2)return;
   const M=sum(d),l=2*M+lo-2,u=2*M+hi+2*B+2;
   if(6*(Math.floor(l/6)+1)<u)return;cnt[1]++;
   if(weightedPolygon2(a,d)){cnt[2]++;res.push({a:[...a],d:[...d]});}
  });
 }
 assert(cnt.join(',')==='192,27,0','strict length2 base row changed');reports.strictBase={cnt,res};
}
const report={...reports,result:'PASS'};
if(typeof console!=='undefined')console.log(JSON.stringify(report));
if(typeof text==='function')text(report);
