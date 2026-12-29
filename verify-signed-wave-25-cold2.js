// Independent exact verification of the sorted five-height continuous domain.
// Ternary split one ORDERED coordinate, propagating bounds on each side;
// certify by explicitly testing candidate b values in the complement of all OPEN intervals.
"use strict";
// Exact rational constant checks for averaging (classical pi>157/50).
if(!(16n*969n*969n>15n*1000n*1000n))throw Error("G(1/4) upper");
if(!(4n*81n*81n<40000n-117n*117n))throw Error("G(117/200) lower");
if(117n*969n-40500n!==72873n||72873n>=73000n)throw Error("sin delta");
if(!(471n*5n<2n*1250n)||471n*12n-160n!==5492n||5492n<=5475n)throw Error("sin bound");

const BITS=32n, S=3n**BITS, D=200n*S, A=50n*S, Z=117n*S;
const target0=300n*S, target1=351n*S; // 3D b, b in [1/2,117/200].
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const sqrtCache=new Map();
function radical(t){
  if(t<0n||t>D)throw Error("domain");
  let old=sqrtCache.get(t);if(old!==undefined)return old;
  const n=D*D-t*t;let l=0n,h=D+1n;
  while(h-l>1n){let m=(l+h)>>1n;if(m*m<=n)l=m;else h=m;}
  if(l*l>n||(l+1n)*(l+1n)<=n)throw Error("invalid floor root");
  const u=l*l===n?l:l+1n;
  if(u*u<n||u-l>1n)throw Error("invalid ceil root");
  const v=[l,u];sqrtCache.set(t,v);return v;
}
const patterns=[];
for(let k=0;k<=6;k++)for(let i=k+1;i<=6;i++)for(let j=i;j<=6;j++)for(let l=j+1;l<=6;l++)patterns.push([k,i,j,l]);
if(patterns.length!==70)throw Error("patterns");
let nodes=0,leaves=0,splits=0,maxDepth=0,radicalTests=0,intervalTests=0,witnessTests=0;
const hist={},witnesses=new Set();
function validate(L,H){
 if(L.length!==7||H.length!==7||L[0]!==A||H[0]!==A||L[6]!==Z||H[6]!==Z)throw Error("defaults");
 for(let i=0;i<7;i++){
   if(L[i]>H[i]||L[i]<A||H[i]>Z)throw Error("invalid bounds");
   if(i>0&&(L[i]<L[i-1]||H[i]<H[i-1]))throw Error("order");
 }
}
function certificate(L,H){
 const lower=H.map(t=>radical(t)[0]),upper=L.map(t=>radical(t)[1]);let intervals=[];
 for(const [k,i,j,l] of patterns){
   radicalTests++;
   if(upper[i]+upper[j]<=lower[k]+lower[l])continue;
   let a=max(3n*L[l],2n*(L[k]+L[l]));
   let b=min(6n*H[i],2n*(H[i]+H[j]));
   if(a<b&&b>target0&&a<target1){intervals.push([a,b]);intervalTests++;}
 }
 // A closed-domain witness is certified by direct strict membership tests in
 // every conservative OPEN conflict interval. Candidate list need not be
 // complete for soundness; all witnesses here are actual range endpoints or
 // interval endpoints in the permitted range (duplicates removed).
 const candidates=new Set([target0,target1]);
 for(const [a,b] of intervals){if(target0<=a&&a<=target1)candidates.add(a);if(target0<=b&&b<=target1)candidates.add(b);}
 for(const w of candidates){witnessTests++;let good=true;for(const [a,b] of intervals){if(a<w&&w<b){good=false;break;}}
   if(good){if(w<target0||w>target1)throw Error("witness outside");witnesses.add(w);return w;}
 }
 return null;
}
let stack=[[[A,A,A,A,A,A,Z],[A,Z,Z,Z,Z,Z,Z],0]];
while(stack.length){
  const [L,H,depth]=stack.pop();validate(L,H);nodes++;maxDepth=Math.max(maxDepth,depth);
  const wit=certificate(L,H);
  if(wit!==null){leaves++;hist[depth]=(hist[depth]||0)+1;continue;}
  let k=1;for(let i=2;i<=5;i++){const wi=H[i]-L[i],wk=H[k]-L[k];if(wi>wk||(wi===wk&&Math.abs(i-3)<Math.abs(k-3)))k=i;}
  const width=H[k]-L[k];
  if(width<3n)throw Error("unresolved indivisible coordinate");
  const p=L[k]+width/3n,q=H[k]-width/3n;
  if(!(L[k]<p&&p<q&&q<H[k]))throw Error("invalid trisection");
  for(const [a,b] of [[L[k],p],[p,q],[q,H[k]]]){
    const LL=L.slice(),HH=H.slice();
    for(let i=k;i<=5;i++)LL[i]=max(LL[i],a);
    for(let i=1;i<=k;i++)HH[i]=min(HH[i],b);
    validate(LL,HH);stack.push([LL,HH,depth+1]);
  } splits++;
}
if(nodes!==3*splits+1||leaves!==2*splits+1)throw Error("incomplete ternary tree");
if(nodes!==43423||leaves!==28949||splits!==14474||maxDepth!==28||radicalTests!==3039610||intervalTests!==339921||witnessTests!==208658||sqrtCache.size!==296||witnesses.size!==206)throw Error('unexpected exact replay');
console.log(JSON.stringify({nodes,leaves,splits,maxDepth,patterns:patterns.length,radicalTests,intervalTests,witnessTests,radicalEndpoints:sqrtCache.size,distinctWitnesses:witnesses.size,remaining:stack.length,hist}));
