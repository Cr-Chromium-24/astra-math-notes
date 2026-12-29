// Independent Cold2, exact rank-one mixed-slice vertex enumeration.
// Unlike the author knapsack, enumerate the vertices of a cube clipped by two weighted hyperplanes.
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mag=a=>a.reduce((n,x)=>n+Math.abs(x),0),sum=a=>a.reduce((n,x)=>n+x,0);
const check=(c,m)=>{if(!c)throw Error(m)};
function part(n,min=1){if(!n)return [[]];let r=[];for(let v=min;v<=n;v++)for(let q of part(n-v,v))r.push([v,...q]);return r;}
function boxes(bounds,fn,a=[]){if(a.length===bounds.length){fn(a);return;}for(let t=-bounds[a.length];t<=bounds[a.length];t++)boxes(bounds,fn,a.concat(t));}
function positiveBoxes(bounds,fn,a=[]){if(a.length===bounds.length){fn(a);return;}for(let t=0;t<=bounds[a.length];t++)positiveBoxes(bounds,fn,a.concat(t));}
const outs=k=>Array.from({length:k+1},(_,n)=>part(n)).flat();
const primitive=a=>a.reduce((g,x)=>gcd(g,Math.abs(x)),0)===1;
const polygon=a=>2*Math.max(...a.map(Math.abs))<mag(a);
const prop=(a,b)=>a.every((x,i)=>a.every((y,j)=>x*b[j]===y*b[i]));
// Coordinates y=4t. Vertex values of a*t scaled by 48, y=0 or4 except at most one
// coordinate, whose weight chosen to put total at pmin or pmax.
function extrema(a,d,pmin,pmax){
 const n=d.length,vs=[];
 for(let mask=0;mask<1<<n;mask++){
  let mass=0,val=0;
  for(let j=0;j<n;j++)if(mask>>j&1){mass+=4*d[j];val+=48*a[j];}
  if(mass>=pmin&&mass<=pmax)vs.push(val);
  for(let i=0;i<n;i++)if(!(mask>>i&1))for(let target of [pmin,pmax]){
   const left=target-mass;if(left<0||left>4*d[i])continue;
   const v=val+12*a[i]*left/d[i];check(Number.isInteger(v),"vertex scale");vs.push(v);
  }
 }
 check(vs.length>0,"empty vertices");return [Math.min(...vs),Math.max(...vs)];
}
const closed=(l,u,step)=>step*Math.ceil(l/step)<=u;
const open=(l,u,step)=>step*(Math.floor(l/step)+1)<u;
function weightedPolygon(a,d){const r=a.concat(0),b=d.concat(-1),w=r.map((_,i)=>i===r.length-1?2:1);
 for(let i=0;i<r.length;i++){
  if(r[i]===0&&b[i]===0)continue;
  if(!polygon(r.map((x,j)=>w[j]*(b[i]*x-r[i]*b[j]))))return false;
 } return true;
}
function mixed(mode){
 let stats=[0,0,0,0],res=[];
 const tasks=mode==="weak"?[[2,0,2]]:mode==="quarter"?[[2,0,1],[3,3,9],[4,0,5]]:[[3,0,4]];
 for(const [L,l,u] of tasks) for(const d of part(L).filter(d=>d[d.length-1]!==4 && (mode!=="strict"||d.length!==1))){
  const bounds=d.map(v=>mode==="weak"?6*v:mode==="strict"?3*v:L===3?5:Math.ceil(Math.max(3,12*v/u))-1);
  for(const outside of outs(mode==="strict"?3:2))boxes(bounds,core=>{
   const a=core.concat(outside),b=d.concat(outside.map(()=>0)),B=sum(outside);stats[0]++;
   if(!primitive(a)||mag(a)<5||mode!=="strict"&&!polygon(a)||mode==="quarter"&&L===3&&mag(a)!==5)return;
   stats[1]++;
   const [lo,hi]=extrema(core,d,l,u),low=48*sum(a)+lo,high=48*sum(a)+hi+48*B;
   if(mode==="strict"?open(low,high,144):closed(low,high,144))return;
   stats[2]++;
   if(mode==="strict"?!weightedPolygon(a,b):prop(a,b))return;
   stats[3]++;res.push({a,d:b});
  });
 }
 return {stats,res};
}
function base(mode){
 let stats=[0,0,0,0],res=[];
 for(const a0 of [[1,2,2],[1,1,1,2],[1,1,1,1,1]])for(const outside of outs(mode==="weak"?0:1)){
  const a=a0.concat(outside.map(()=>0)),B=sum(outside);
  positiveBoxes(a0.map(v=>Math.ceil((mode==="quarter"?2.5:2)*v)-1),core=>{
   stats[0]++;
   const d=core.concat(outside),rat=a0.map((v,i)=>12*core[i]/v),lo=Math.min(...rat),hi=Math.max(...rat),width=hi-lo+12*B;
   if(lo>=12|| (mode==="strict"?width>12:width>=(mode==="weak"?12:18)))return;
   stats[1]++;
   const l=12*sum(d)+lo-(mode==="strict"?12:mode==="weak"?30:27),u=12*sum(d)+hi+12*B+(mode==="strict"?12:mode==="weak"?-6:-9);
   if(mode==="strict"?open(l,u,36):closed(l,u,36))return;
   stats[2]++;
   if(mode==="strict"?!weightedPolygon(a,d):prop(a,d))return;
   stats[3]++;res.push({a,d});
  });
 }
 return {stats,res};
}
const result={weakMixed:mixed("weak"),weakBase:base("weak"),quarterMixed:mixed("quarter"),quarterBase:base("quarter"),strictMixed:mixed("strict"),strictBase:base("strict")};
check(result.weakMixed.stats.join()==="776,128,0,0","weak mixed");
check(result.weakBase.stats.join()==="96,11,3,0","weak base");
check(result.quarterMixed.stats.join()==="12180,2864,6,6","quarter mixed");
check(result.quarterBase.stats.join()==="906,76,5,2","quarter base");
check(result.strictMixed.stats.join()==="3038,2552,24,0","strict mixed");
check(result.strictBase.stats.join()==="192,76,27,0","strict base");
if (typeof console !== "undefined") console.log(JSON.stringify(result));
if (typeof text === "function") text(result);
if (typeof console !== "undefined") console.log("PASS independent exact vertex checks");
