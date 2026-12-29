// Independent Cold1 reference harness, append to immutable author event-arrangement JS.
// Does not use the author's comparison or event scheme for reference decisions.
// Radicands in these crosschecks small; square-free equality and integer root intervals.
const coldSF=new Map(),coldIntervals=new Map(),coldCmpCache=new Map();
function coldRoot(n){
 let l=0n,h=1n;
 while(h*h<=n)h*=2n;
 while(h-l>1n){let m=(h+l)/2n;if(m*m<=n)l=m;else h=m;}
 return l;
}
function coldSquarefree(n){
 let key=String(n);
 if(coldSF.has(key))return coldSF.get(key);
 if(n===0n)return [0n,1n];
 let m=n,co=1n,base=1n;
 for(let p=2n;p*p<=m;p++){
  let ct=0;while(m%p===0n){m/=p;ct++}
  for(let i=0;i<(ct>>1);i++)co*=p;
  if(ct&1)base*=p;
 }
 if(m>1n)base*=m;
 if(co*co*base!==n)throw Error("cold squarefree");
 let z=[co,base];coldSF.set(key,z);return z;
}
function coldInterval(n,scale){
 let key=n+":"+scale;
 if(coldIntervals.has(key))return coldIntervals.get(key);
 let z=n*scale*scale,l=coldRoot(z),u=l*l===z?l:l+1n;
 coldIntervals.set(key,[l,u]);return [l,u];
}
function coldCompare(a,b,c,d){
 const key=[a,b,c,d].join(",");
 if(coldCmpCache.has(key))return coldCmpCache.get(key);
 let coeff=new Map();
 for(let [n,k] of [[a,1n],[b,1n],[c,-1n],[d,-1n]]){
  let [m,s]=coldSquarefree(n);coeff.set(s,(coeff.get(s)||0n)+k*m);
 }
 if([...coeff.values()].every(x=>x===0n)){coldCmpCache.set(key,0);return 0}
 // Distinct square-free roots independent by multiquadratic sign characters.
 // For these small tests direct exact disjoint integer root intervals suffice.
 for(let shift=24n;shift<=216n;shift+=24n){
  let S=1n<<shift,[al,au]=coldInterval(a,S),[bl,bu]=coldInterval(b,S),
      [cl,cu]=coldInterval(c,S),[dl,du]=coldInterval(d,S);
  let ans=al+bl>cu+du?1:au+bu<cl+dl?-1:null;
  if(ans!==null){coldCmpCache.set(key,ans);return ans;}
 }
 throw Error("cold undecided independent comparator "+key);
}
let coldRadCount=0;
for(let a=0n;a<=12n;a++)for(let b=0n;b<=12n;b++)for(let c=0n;c<=12n;c++)for(let d=0n;d<=12n;d++){
 if(coldCompare(a,b,c,d)!==cmpRadSum(a,b,c,d))throw Error("radical discrepancy");
 coldRadCount++;
}
for(let q of [[8n,2n,18n,0n],[72n,18n,162n,0n],[81n,0n,16n,25n],[10n,0n,9n,0n],[2n,3n,1n,6n]]){
 if(coldCompare(...q)!==cmpRadSum(...q))throw Error("explicit radical discrepancy");
}
function coldPoint(H,hs,sg,Bm,b,a,forceEquality=false){
 H=BigInt(H);hs=hs.map(BigInt);Bm=BigInt(Bm);b=BigInt(b);a=BigInt(a);
 const K=24n*H,low=[],high=[],mid=[];
 for(let i=0;i<hs.length;i++){
  let t=24n*hs[i],cut=sg[i]===1?a:b-a;
  if(t<=cut)low.push(hs[i]);else if(t>=b)high.push(hs[i]);else mid.push(i);
 }
 let L=low.reduce((x,y)=>x>y?x:y,H/4n),U=high.reduce((x,y)=>x<y?x:y,Bm);
 if(mid.some(i=>hs[i]<L||hs[i]>U))return false;
 const rad=t=>H*H-t*t,AL=rad(L),BU=rad(U),lower=[[BU,BU]],upper=[[AL,AL]];
 for(let i of mid){
  const gi=rad(hs[i]);lower.push([BU,gi]);upper.push([AL,gi]);
  for(let j of mid){
   // all ordered pairs, deliberate duplicates harmless.
   if(sg[i]!==sg[j])continue;
   let sum=24n*(hs[i]+hs[j]),threshold=b+(sg[i]===1?a:b-a),p=[gi,rad(hs[j])];
   if(sum>threshold||(forceEquality&&sum===threshold))lower.push(p);
   if(sum<threshold||(forceEquality&&sum===threshold))upper.push(p);
  }
 }
 // Compare every actual lower/upper pair, no maximal-term selection.
 return lower.every(x=>upper.every(y=>coldCompare(...x,...y)<=0));
}
function coldGrid(H,h,s,Bm){
 const K=24*H;let count=0;
 // ALL points in the integer K-scaled legal domain, independent of event arrangement.
 for(let b=K/2;b<=24*Bm;b++)for(let a=K/4;a<=b-K/4;a++){
  ++count;if(coldPoint(H,h,s,Bm,b,a))return {pass:true,count};
 }
 return {pass:false,count};
}
const coldCases=[
 [12,[3,4,5,6,7,8],[1,1,1,1,1,1],8],
 [12,[3,4,5,6,7,8],[1,0,1,0,1,0],8],
 [12,[0,12],[0,1],8],
 [12,[],[],6],
 [12,[3,3,4,6,6],[0,1,1,0,1],6],
 [12,[1,2,3,4,5,6,7,8,9,10,11],[1,1,1,1,1,1,1,1,1,1,1],8],
 [12,[4,5],[1,0],8],
 [20,[5,6,7,8,9,10,11,12,13],[1,1,1,1,1,1,1,1,1],13],
 [1000,[260,375,489],[1,1,1],500],
 [1000,[250,375,500],[1,1,0],500],
 [1000,[251,376,498],[1,1,1],500],
 [1000,[251,376,498],[1,1,1],501],
 [1000,[252,378,498],[1,1,1],501],
 [1000,[252,378,498],[1,1,1],502],
];
for(let n=0;n<24;n++){
 let H=12,h=[],s=[];
 for(let i=0;i<5;i++){h.push(2+((n*3+i*2+n*i)%8));s.push((n+i+(n>>2))&1);}
 coldCases.push([H,h,s,6+(n%3)]);
}
let coldPoints=0,coldFeasible=0,coldInfeasible=0;
for(let [H,h,s,Bm] of coldCases){
 let a=decideMenu(H,h,s,Bm),b=coldGrid(H,h,s,Bm);
 if(a.feasible!==b.pass)throw Error("event vs grid discrepancy "+JSON.stringify([H,h,s,Bm,a,b]));
 if(a.feasible){
  coldFeasible++;
  if(!coldPoint(H,h,s,Bm,BigInt(a.b),BigInt(a.a)))throw Error("author witness invalid");
 }else coldInfeasible++;
 coldPoints+=b.count;
}
// Equality omission is genuinely needed; the singleton legal domain has an
// active-spread upper smaller than the balanced diagonal at equality.
if(!coldPoint(1000,[260,375,489],[1,1,1],500,12000,6000))throw Error("equality omitted");
if(coldPoint(1000,[260,375,489],[1,1,1],500,12000,6000,true))throw Error("forced equality unexpectedly valid");
// Actual low/high inclusive threshold and diagonal equality.
if(!coldPoint(1000,[250,375,500],[1,1,0],500,12000,6000))throw Error("boundary list");
// Known differently signed low/middle amplitude crossing at b=.6,a=.25.
if(coldPoint(1000,[260,340],[1,0],600,14400,6000))throw Error("amplitude crossing not rejected");
console.log(JSON.stringify({coldRadCount,coldExplicitRadicals:5,coldPointCases:coldCases.length,coldFeasible,coldInfeasible,coldPoints,equalityBoundary:true,amplitudeGuard:true}));
