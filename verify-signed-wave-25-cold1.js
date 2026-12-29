// Independent exact five-height exhaustion using ordered coordinate boxes.
// All physical coordinates are real intervals; integer endpoints only bound them.
const scale=1n<<48n,D=200n*scale, low=50n*scale,high=117n*scale;
// b is represented in units 1/(3D).
const targetL=300n*scale,targetR=351n*scale;
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
const ensure=(c,m)=>{if(!c)throw Error(m)};
// Exact rational checks of rotation-average constants (pi>157/50 is classical).
ensure(16n*969n*969n>15n*1000n*1000n,'upper G(1/4)');
ensure(4n*81n*81n<40000n-117n*117n,'lower G(117/200)');
ensure(117n*969n-40500n===72873n&&72873n<73000n,'upper sin delta');
ensure(5n*471n<2n*1250n,'Taylor comparison');
ensure(471n*12n-160n===5492n&&5492n>5475n,'lower sin angle');
const sqrtBounds=new Map();
function enclosure(t) {
  if(sqrtBounds.has(t))return sqrtBounds.get(t);
  ensure(t>=0n&&t<=D,'sqrt input');
  const z=D*D-t*t;
  let a=0n,b=D+1n; // a²<=z<b²
  while(b-a>1n){let m=(a+b)>>1n;if(m*m<=z)a=m;else b=m;}
  ensure(a*a<=z&&b*b>z&&b-a===1n,'bad sqrt bracket');
  const v=[a,z===a*a?a:b];sqrtBounds.set(t,v);return v;
}
// Enumerate strict nesting of U=(k,l) and L=(i,j) independently.
const tuples=[];
for(let k=0;k<=6;k++)for(let l=k+2;l<=6;l++)
  for(let i=k+1;i<l;i++)for(let j=i;j<l;j++)tuples.push([k,l,i,j]);
ensure(tuples.length===70,'pattern count');
let total=0,certified=0,split=0,maxDepth=0,tests=0,retained=0,witnessChecks=0;
let witnessSum=0n,witnessMin=targetR,witnessMax=targetL;
function check(box) {
  const V=[[low,low],...box,[high,high]];
  for(let p=0;p<V.length;p++){
    ensure(V[p][0]<=V[p][1],'empty coordinate');
    if(p)ensure(V[p-1][0]<=V[p][0]&&V[p-1][1]<=V[p][1],'ordering invariant');
  }
  const P=V.map(([l,h])=>({upper:enclosure(l)[1],lower:enclosure(h)[0]}));
  const bad=[];
  for(const [k,l,i,j] of tuples) {
    ++tests;
    if(P[i].upper+P[j].upper<=P[k].lower+P[l].lower)continue;
    const a=max(3n*V[l][0],2n*(V[k][0]+V[l][0]));
    const b=min(6n*V[i][1],2n*(V[i][1]+V[j][1]));
    if(a>=b||b<=targetL||a>=targetR)continue;
    bad.push([a,b]);++retained;
  }
  // Any missing point can be chosen as target endpoint or right endpoint
  // of one of the finitely many open intervals.
  const candidates=new Set([targetL,targetR]);
  for(const [a,b] of bad)if(b>=targetL&&b<=targetR)candidates.add(b);
  for(const z of candidates){
    ++witnessChecks;
    if(bad.every(([a,b])=>z<=a||z>=b)){
      ensure(targetL<=z&&z<=targetR,'bad witness');
      witnessSum+=z;witnessMin=min(witnessMin,z);witnessMax=max(witnessMax,z);
      return true;
    }
  }
  return false;
}
const queue=[{box:Array.from({length:5},()=>[low,high]),d:0}];
while(queue.length){
  const {box,d}=queue.pop();++total;maxDepth=Math.max(maxDepth,d);
  if(check(box)){++certified;continue;}
  // A single median of widest coordinates is bisected. Order constraints
  // propagate before branching; these are two (possibly overlapping) closed boxes.
  let width=-1n,largest=[];
  for(let p=0;p<5;p++){
    const w=box[p][1]-box[p][0];
    if(w>width){width=w;largest=[p]}else if(w===width)largest.push(p);
  }
  ensure(width>=2n,'unresolved box at resolution');
  const p=largest[largest.length>>1],m=(box[p][0]+box[p][1])/2n;
  ensure(box[p][0]<m&&m<box[p][1],'noninterior midpoint');
  const A=box.map(([l,h],k)=>[l,k<=p?min(h,m):h]);
  const B=box.map(([l,h],k)=>[k>=p?max(l,m):l,h]);
  // For actual sorted lists, x_p<=m forces earlier coordinates <=m,
  // and x_p>=m forces later coordinates >=m. Both preserve the order bounds.
  queue.push({box:A,d:d+1},{box:B,d:d+1});++split;
}
ensure(total===certified+split&&certified===split+1,'incomplete binary tree');
ensure(total===22917&&certified===11459&&split===11458&&maxDepth===45&&tests===1604190&&retained===213933&&sqrtBounds.size===153&&witnessChecks===100267&&witnessSum===1051538030002482184192n,'unexpected exact certificate');
console.log(JSON.stringify({total,certified,split,maxDepth,patterns:tuples.length,tests,retained,sqrtEndpoints:sqrtBounds.size,witnessChecks,witnessSum:String(witnessSum),witnessMin:String(witnessMin),witnessMax:String(witnessMax),frontier:queue.length}));
