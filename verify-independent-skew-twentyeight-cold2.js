// Independent Cold2 verifier, December 29, 2026.
// Exact complete continuous signed six-height boxes; independent acceptance code.
// No finite sample inference. Float center calculation proposes b only.
"use strict";
const n=6,Z=2**36,D=1000*Z,bot=500*Z,top=600*Z,left=250*Z;
if (!Number.isSafeInteger(12*D)) throw Error("integer range");
const radMax=BigInt(2*D)**2n, rootCache=new Map();
function assert(ok,what){if(!ok)throw Error(what)}
function root2(x){
  assert(Number.isSafeInteger(x)&&0<=x&&x<=2*D,"root endpoint");
  if(rootCache.has(x))return rootCache.get(x);
  const r=radMax-BigInt(x)**2n;
  // Binary search: independent of the other verifier's Newton iteration.
  let l=0n,h=BigInt(2*D)+1n;
  while(h-l>1n){const m=(l+h)>>1n;if(m*m<=r)l=m;else h=m}
  assert(l*l<=r&&r<h*h,"radical certificate");
  const out=[Number(l),Number(l*l===r?l:h)];
  rootCache.set(x,out);return out;
}
const F=x=>root2(2*x)[0],C=x=>root2(2*x)[1];
// Conservative joint extrema of concave G(x)+G(y) above/below sum threshold.
// At lowest (highest) feasible sum evaluate clipped-line endpoints and any
// equal-coordinate stationary point. The code tests these candidate points
// directly, rather than trusting a clamp or a floating maximizer.
let sliceTests=0;
function ext(l,h,p,q,tau,upper){
  if(l>h||p>q)return undefined;
  const s=upper?Math.max(tau,l+p):Math.min(tau,h+q);
  if(s<l+p||s>h+q)return undefined;
  const low=Math.max(2*l,2*s-2*q),high=Math.min(2*h,2*s-2*p);
  if(low>high)return undefined;
  ++sliceTests;
  const candidates=[low,high];if(low<=s&&s<=high)candidates.push(s);
  let value=upper?-Infinity:Infinity;
  for(const x of candidates){
    const y=2*s-x;
    assert(2*l<=x&&x<=2*h&&2*p<=y&&y<=2*q,"ext feasible point");
    const z=root2(x)[upper?1:0]+root2(y)[upper?1:0];
    value=upper?Math.max(value,z):Math.min(value,z);
  }
  return value;
}
const nests=[];
for(let k=0;k<8;k++)for(let l=k+1;l<7;l++)for(let i=k+1;i<l;i++)for(let j=i;j<l;j++)nests.push([k,i,j,l]);
assert(nests.length===70,"nested pattern enumeration");
const candidates0=[bot,top,(bot+top)/2,(3*bot+top)/4,(bot+3*top)/4];
let nodes=0,leaves=0,depthMax=0,patternTests=0,intervals=0,reverseSafe=0,fixedSafe=0,fixedTries=0,skewSafe=0,skewNodes=0,skewParams=0,maskTests=0,maskPass=0,guardReject=0,widthReject=0;
function symmetric(L,H){
  const l=[left,...L,top],h=[left,...H,top],gl=l.map(C),gh=h.map(F),P=[];
  for(const [k,i,j,m]of nests){
    ++patternTests;
    if(gl[i]+gl[j]<=gh[k]+gh[m])continue;
    const a=Math.max(3*l[m],2*(l[k]+l[m])),b=Math.min(6*h[i],2*(h[i]+h[j]));
    if(a<b&&a<3*top&&b>3*bot){P.push([a,b,k,i,j,m]);++intervals}
  }
  // Scan the open union from the *upper* target endpoint back to lower.
  // Equality at either endpoint can never bridge an open gap.
  P.sort((u,v)=>v[1]-u[1]||u[0]-v[0]);
  let reach=3*top;
  for(const [a,b]of P){
    if(b<=reach){++reverseSafe;return true}
    if(a<reach)reach=a;
    if(reach<3*bot)break;
  }
  if(reach>=3*bot){++reverseSafe;return true}
  // Floating proposals only, with all acceptance tests below exact.
  const mid=l.map((x,j)=>(x+h[j])/2),g=mid.map(x=>Math.sqrt(1-(x/D)**2));
  const e=[];
  for(const [k,i,j,m]of nests)if(g[i]+g[j]>g[k]+g[m]){
    const a=Math.max(mid[m],2*(mid[k]+mid[m])/3),b=Math.min(2*mid[i],2*(mid[i]+mid[j])/3);
    if(a<b&&b>bot&&a<top)e.push([a,b])
  }
  e.sort((u,v)=>v[1]-u[1]);
  let rr=top,gap=0,chosen=top;
  for(const [a,b]of e){if(rr>b&&rr-b>gap){gap=rr-b;chosen=(rr+b)/2}rr=Math.min(rr,a);if(rr<=bot)break}
  if(rr-bot>gap){gap=rr-bot;chosen=(rr+bot)/2}
  const trial=gap>0?[2*Math.round(chosen/2),...candidates0]:candidates0;
  nextB:for(const b of trial){
    ++fixedTries;assert(Number.isSafeInteger(b)&&b%2===0&&bot<=b&&b<=top,"symmetric candidate");
    for(const [p,q,k,i,j,m]of P){
      if(!(p<3*b&&3*b<q))continue;
      const mx=ext(Math.max(l[i],b/2),h[i],Math.max(l[j],b/2),h[j],3*b/2,true);
      if(mx===undefined)continue;
      const mn=ext(l[k],Math.min(h[k],b),l[m],Math.min(h[m],b),3*b/2,false);
      if(mn===undefined)continue;
      if(mx>mn)continue nextB;
    }
    ++fixedSafe;return true;
  }
  return false;
}
const pars=[];
for(let b=600;b>=500;b-=20)for(const k of [0,5,2,3,1,4])pars.push([b*Z,(250+(b-500)*k/5)*Z]);
function precompute(L,H,b,a){
  assert(bot<=b&&b<=top&&left<=a&&a<=b-left,"skew params");
  const ks=[b-a,a],cap=Math.max(C(top),...L.map((x,i)=>H[i]>=b?C(Math.max(x,b)):0));
  const side=ks.map(k=>{
    const info=L.map((x,i)=>({
      low:x<=k?Math.min(H[i],k):null,
      mid:H[i]>k&&x<b?[Math.max(x,k),Math.min(H[i],b)]:null
    }));
    const lowWidth=info.map(z=>z.low===null?F(left):F(z.low));
    const single=info.map(z=>z.mid?[C(z.mid[0]),F(z.mid[1])]:null);
    const pair=Array.from({length:36},()=>[undefined,undefined]);
    for(let i=0;i<n;i++)if(info[i].mid)for(let j=i;j<n;j++)if(info[j].mid){
      const [l,h]=info[i].mid,[p,q]=info[j].mid,T=b+k;
      // Strict actual branch activation; exact closed slice enclosure.
      if(h+q>T)pair[i*n+j][0]=ext(l,h,p,q,T,true);
      if(l+p<T)pair[i*n+j][1]=ext(l,h,p,q,T,false);
    }
    return {k,info,lowWidth,single,pair};
  });
  return {cap,side};
}
function testMask(o,mask){
  ++maskTests;
  const bits=Array.from({length:n},(_,i)=>(mask>>i)&1);
  const sel=bits.map(e=>o.side[e]),big=Math.max(o.side[0].k,o.side[1].k);
  // Alternate guard: backward sweep of highest potentially low height
  // in the larger-cutoff class. A small-cutoff middle must lie no lower.
  // Sorted indices handle all earlier lows; the current index is not
  // inserted until after its own test.
  let suffix=-Infinity;
  for(let i=n-1;i>=0;i--){
    const z=sel[i],v=z.info[i];
    if(z.k<big&&v.mid&&suffix>v.mid[0]){++guardReject;return false}
    if(z.k===big&&v.low!==null)suffix=Math.max(suffix,v.low);
  }
  const A=Math.min(F(left),...sel.map((z,i)=>z.lowWidth[i])),B=o.cap;
  let lower=2*B,upper=2*A;
  for(let i=0;i<n;i++){
    if(!sel[i].single[i])continue;
    const [c,f]=sel[i].single[i];lower=Math.max(lower,B+c);upper=Math.min(upper,A+f);
    for(let j=i;j<n;j++)if(bits[j]===bits[i]&&sel[j].single[j]){
      const [mx,mn]=sel[i].pair[i*n+j];
      if(mx!==undefined)lower=Math.max(lower,mx);
      if(mn!==undefined)upper=Math.min(upper,mn);
    }
  }
  if(lower>upper){++widthReject;return false}
  ++maskPass;return true;
}
function skew(L,H,masks){
  let rest=masks;
  for(const [b,a]of pars){
    ++skewParams;const o=precompute(L,H,b,a);
    rest=rest.filter(m=>!testMask(o,m));
    if(rest.length===0)break;
  }
  return rest;
}
const full=Array.from({length:32},(_,i)=>i);
let queue=[[[[left,top,n]],0,full]];
while(queue.length){
  const [groups,depth,masks]=queue.pop();
  ++nodes;depthMax=Math.max(depthMax,depth);
  const L=[],H=[];
  let last=left,cnt=0;
  for(const [l,h,c]of groups){assert(last<=l&&l<=h&&h<=top&&c>=1,"sorted group");last=h;cnt+=c;for(let z=0;z<c;z++){L.push(l);H.push(h)}}
  assert(cnt===n&&masks.length>0&&new Set(masks).size===masks.length,"box mask domain");
  if(symmetric(L,H)){++leaves;continue}
  let rest=masks;
  if(depth>=40){++skewNodes;rest=skew(L,H,masks);if(!rest.length){++skewSafe;++leaves;continue}}
  let index=0,weight=-1n;
  for(let i=0;i<groups.length;i++){const [l,h,c]=groups[i],w=BigInt(h-l)**2n*BigInt(c);if(w>weight){index=i;weight=w}}
  const [l,h,c]=groups[index],mid=(l+h)/2;
  assert(Number.isSafeInteger(mid)&&l<mid&&mid<h,"unresolved box");
  // Every cut count is visited, in opposite stack order to original replay.
  const kids=[];
  for(let t=c;t>=0;t--){
    let g=groups.slice(0,index);if(t>0)g.push([l,mid,t]);if(t<c)g.push([mid,h,c-t]);g.push(...groups.slice(index+1));
    kids.push([g,depth+1,rest]);
  }
  assert(kids.length===c+1,"all split children");
  queue.push(...kids);
}
const result={nodes,leaves,depthMax,patterns:nests.length,patternTests,intervals,roots:rootCache.size,reverseSafe,fixedSafe,fixedTries,sliceTests,skewSafe,skewNodes,skewParams,maskTests,maskPass,guardReject,widthReject,frontier:queue.length};
assert(reverseSafe+fixedSafe+skewSafe===leaves&&maskPass+guardReject+widthReject===maskTests&&queue.length===0,"certificate accounting");
console.log(JSON.stringify(result));
