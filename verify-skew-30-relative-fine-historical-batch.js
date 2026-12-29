// Corrected exact verifier for universal 28 actual unit directions with independently skewed wave.
// Cold1 repair: differently signed cuts require every actual middle height >= every actual low height.
// Without this extra condition the completed profile's prescribed ordinates may exceed A'.
// Symmetric boxes satisfy it automatically. For each skew mask use the sorted interval guard below.
// All acceptance arithmetic integer-exact, radical comparisons verified via BigInt.
// An approximate center interval search ONLY proposes candidate b, verified below.
// Full closed signed six-height domain; no finite point sampling or acceptance cutoff.

// Exact integer Number operations, D and max 6D safely <2^53. BigInt only for square roots and split weight.
const n=6, units=2**36, D=1000*units, loB=D/2, hiB=580*units, loT=D/4, hiT=hiB;
if(!Number.isSafeInteger(12*D))throw Error("integer range");
function isqrt(n){if(n<0n)throw Error("radicand");if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);while(true){let y=(x+n/x)/2n;if(y>=x){if(x*x>n||(x+1n)*(x+1n)<=n)throw Error("sqrt");return x}x=y}}
const cache=new Map(), db=BigInt(D), ds=db*db;
function G2(t){if(!Number.isSafeInteger(t)||t<0||t>2*D)throw Error('nonintegral double radical endpoint');let v=cache.get(t);if(v)return v;let tb=BigInt(t),z=4n*ds-tb*tb,r=isqrt(z);v=[Number(r),Number(r*r===z?r:r+1n)];cache.set(t,v);return v}
function G(t){return G2(2*t)}
const P=[];for(let k=0;k<n+2;k++)for(let i=k+1;i<n+2;i++)for(let j=i;j<n+2;j++)for(let l=j+1;l<n+2;l++)if(l!==n+1)P.push([k,i,j,l]); // largest default cannot be strict U upper member
let testCount=0,boundsCount=0, strengthen=0, tries=0;
const bList=[hiB,loB, (loB+hiB)/2, (3*loB+hiB)/4,(loB+3*hiB)/4];
function safe(groups){
 let L=[loT],H=[loT], QL=[G(loT)[1]],QH=[G(loT)[0]];
 for(let [a,b,c] of groups){let u=G(a)[1],v=G(b)[0];for(let j=0;j<c;j++){L.push(a);H.push(b);QL.push(u);QH.push(v)}}
 L.push(hiT);H.push(hiT);QL.push(G(hiT)[1]);QH.push(G(hiT)[0]);
 let I=[];
 for(let [k,i,j,l] of P){
  ++testCount;
  if(QL[i]+QL[j]<=QH[k]+QH[l])continue;
  let lo=Math.max(3*L[l],2*(L[k]+L[l])),hi=Math.min(6*H[i],2*(H[i]+H[j]));
  if(lo>=hi||hi<=3*loB||lo>=3*hiB)continue;
  ++boundsCount;I.push([lo,hi,k,i,j,l])
 }
 I.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let e=3*loB;
 let cover=false;for(let [l,h]of I){if(l>=e)return true;if(h>e)e=h;if(e>3*hiB){cover=true;break}}
 if(!cover)return true;
 // Sharper fixed b test with monotone active membership/sum bounds.
 let candidates=bList.slice();
 const C=L.map((v,k)=>(v+H[k])/2),g=C.map(x=>Math.sqrt(1-(x/D)**2)),ev=[];
 for(let [k,i,j,l] of P)if(g[i]+g[j]>g[k]+g[l]){let p=Math.max(C[l],2*(C[k]+C[l])/3),q=Math.min(2*C[i],2*(C[i]+C[j])/3);if(p<q&&q>loB&&p<hiB)ev.push([p,q]);}
 ev.sort((u,v)=>u[0]-v[0]);let en=loB,gap=0,ad=loB;for(let [p,q]of ev){if(p>en&&p-en>gap){gap=p-en;ad=(p+en)/2}en=Math.max(en,q);if(en>=hiB)break}if(hiB-en>gap){gap=hiB-en;ad=(hiB+en)/2}if(gap>0)candidates.unshift(2*Math.round(ad/2));
 for(let b of candidates){if(!Number.isSafeInteger(b)||b<loB||b>hiB||b%2)throw Error("bad witness candidate");++tries;const r=3*b/2,a=b/2;let bad=false;
  for(let [p,q,k,i,j,l] of I){if(!(p<3*b&&3*b<q))continue;
   let iL=Math.max(L[i],a),jL=Math.max(L[j],a),iH=H[i],jH=H[j];
   let s=Math.max(r,iL+jL),xL=Math.max(iL,s-jH),xH=Math.min(iH,s-jL);
   if(iL>iH||jL>jH||xL>xH)continue;
   let x=Math.min(2*xH,Math.max(2*xL,s)),mx=G2(x)[1]+G2(2*s-x)[1];
   let kL=L[k],lL=L[l],kH=Math.min(H[k],b),lH=Math.min(H[l],b);
   s=Math.min(r,kH+lH);xL=Math.max(kL,s-lH);xH=Math.min(kH,s-lL);
   if(kL>kH||lL>lH||xL>xH)continue;
   let mn=Math.min(G(xL)[0]+G(s-xL)[0],G(xH)[0]+G(s-xH)[0]);
   if(mx<=mn)continue;
   bad=true;break
  }
  if(!bad){++strengthen;return true}
 }
 return false;
}

const pars=[];for(let b of [580,560,540,520,500,570,550,530,510,575,565,555,545,535,525,515,505])for(let j of [0,5,2,3,1,4]){
 let x=250+(b-500)*j/5;pars.push([b*units,x*units]);}
let skewCalls=0,skewCert=0,skewMasks=0;
function bounds(L,H,b,a){
 let A0=G(loT)[0],V=G(hiT)[1],A=[[],[]],U=[[],[]],M=[[],[]],PL=[[],[]],PU=[[],[]];
 for(let i=0;i<n;i++)if(H[i]>=b)V=Math.max(V,G(Math.max(L[i],b))[1]);
 for(let e=0;e<2;e++){
  let k=e?a:b-a,tau=b+k;
  for(let i=0;i<n;i++){
   A[e][i]=L[i]<=k?G(Math.min(H[i],k))[0]:A0;
   if(H[i]>k&&L[i]<b){let l=Math.max(L[i],k),h=Math.min(H[i],b);M[e][i]=[l,h];U[e][i]=[G(l)[1],G(h)[0]];}
  }
  for(let i=0;i<n;i++)if(M[e][i])for(let j=i;j<n;j++)if(M[e][j]){
   let [l,h]=M[e][i],[p,q]=M[e][j],id=i*n+j;
   if(h+q>tau){let s=Math.max(tau,l+p),xl=Math.max(l,s-q),xh=Math.min(h,s-p);if(xl<=xh){let x=Math.min(2*xh,Math.max(2*xl,s));PL[e][id]=G2(x)[1]+G2(2*s-x)[1];}}
   if(l+p<tau){let s=Math.min(tau,h+q),xl=Math.max(l,s-q),xh=Math.min(h,s-p);if(xl<=xh)PU[e][id]=Math.min(G(xl)[0]+G(s-xl)[0],G(xh)[0]+G(s-xh)[0]);}
  }
 }
 return {A0,V,A,U,M,PL,PU,L,H,b,a};
}

// A potential term has two actual indices and their required status. Bounds
// may be conservatively extended across box endpoints. Pairwise comparisons
// suffice because every actual W exists iff every actual L <= every actual U.
function relativePass(o,mask){
 const {L,H,M,PL,PU,b,a}=o;
 const low=[{i:0,z:0,l:loT,h:loT}], high=[{i:n+1,z:2,l:hiT,h:hiT}],mid=[];
 for(let i=0;i<n;i++){
  let e=mask>>i&1,k=e?a:b-a;
  if(L[i]<=k)low.push({i:i+1,z:0,l:L[i],h:Math.min(H[i],k)});
  if(H[i]>=b)high.push({i:i+1,z:2,l:Math.max(L[i],b),h:H[i]});
  if(M[e][i])mid.push({i:i+1,z:1,l:M[e][i][0],h:M[e][i][1],e});
 }
 const lower=[],upper=[];
 function term(arr,u,v,value,smin,smax){
  if(u.i>v.i)[u,v]=[v,u];
  arr.push({u,v,value,smin,smax});
 }
 for(let h of high){
  term(lower,h,h,2*G(h.l)[1],2*h.l,2*h.h);
  for(let m of mid)if(h.i!==m.i)term(lower,h,m,G(h.l)[1]+G(m.l)[1],h.l+m.l,h.h+m.h);
 }
 for(let l of low){
  term(upper,l,l,2*G(l.h)[0],2*l.l,2*l.h);
  for(let m of mid)if(l.i!==m.i)term(upper,l,m,G(l.h)[0]+G(m.h)[0],l.l+m.l,l.h+m.h);
 }
 for(let i=0;i<mid.length;i++)for(let j=i;j<mid.length;j++){
  const u=mid[i],v=mid[j],e=u.e;if(e!==v.e)continue;
  const id=(u.i-1)*n+v.i-1, tau=b+(e?a:b-a);
  if(PL[e][id]!==undefined)term(lower,u,v,PL[e][id],Math.max(tau,u.l+v.l),u.h+v.h);
  if(PU[e][id]!==undefined)term(upper,u,v,PU[e][id],u.l+v.l,Math.min(tau,u.h+v.h));
 }
 // Actual sorted indices plus low<=middle<=high after the repaired guard.
 const ge=(u,v)=>u.i>=v.i||u.z>v.z||u.l>=v.h;
 const badStatus=(u,v)=>u.i===v.i&&u.z!==v.z;
 const conflict=(p,q)=>{
  if(p.value<=q.value)return false;
  const u=p.u,v=p.v,x=q.u,y=q.v;
  if(badStatus(u,x)||badStatus(u,y)||badStatus(v,x)||badStatus(v,y))return false;
  if((ge(u,x)&&ge(v,y))||(ge(u,y)&&ge(v,x)))return false;
  // For actual lower-height sum >= upper-height sum, radical violation
  // needs the lower pair strictly nested inside the upper pair.
  if(p.smin>=q.smax && !(x.i<u.i&&v.i<y.i))return false;
  // Cancel any genuinely shared coordinate before comparing the residuals.
  if(u.i===x.i&&G(v.l)[1]<=G(y.h)[0])return false;
  if(u.i===y.i&&G(v.l)[1]<=G(x.h)[0])return false;
  if(v.i===x.i&&G(u.l)[1]<=G(y.h)[0])return false;
  if(v.i===y.i&&G(u.l)[1]<=G(x.h)[0])return false;
  return true;
 };
 for(const p of lower)for(const q of upper)if(conflict(p,q))return false;
 return true;
}
function passMask(o,mask){
 let {A0,V,A,U,M,PL,PU,L,H,b,a}=o;
 // Sorted actual heights: a low j<=i cannot exceed middle i. For j>i and
 // cutoff_j<=cutoff_i the low cutoff also prevents a crossing. All other
 // potentially crossed pairs require max possible low <= min possible middle.
 // Inclusive comparison is correct: equal heights give equal radicals.
 for(let i=0;i<n;i++){
  let ei=mask>>i&1,ki=ei?a:b-a;
  if(!M[ei][i])continue;
  for(let j=i+1;j<n;j++){
   let ej=mask>>j&1,kj=ej?a:b-a;
   if(kj>ki&&L[j]<=kj&&Math.min(H[j],kj)>M[ei][i][0])return false;
  }
 }
 let k=A0,lo=2*V,hi=Infinity,min=Infinity;
 for(let i=0;i<n;i++){let e=mask>>i&1;k=Math.min(k,A[e][i]);if(U[e][i]){lo=Math.max(lo,V+U[e][i][0]);min=Math.min(min,U[e][i][1]);}}
 hi=Math.min(2*k,k+min);
 if(lo>hi)return relativePass(o,mask);
 for(let i=0;i<n;i++){let e=mask>>i&1;if(!M[e][i])continue;for(let j=i;j<n;j++){if((mask>>j&1)!==e||!M[e][j])continue;let id=i*n+j;if(PL[e][id]!==undefined)lo=Math.max(lo,PL[e][id]);if(PU[e][id]!==undefined)hi=Math.min(hi,PU[e][id]);if(lo>hi)return relativePass(o,mask);}}
 return true;
}
function skew(L,H,masks){
 let rem=masks;
 for(let [b,a]of pars){skewCalls++;let o=bounds(L,H,b,a),out=[];for(let mask of rem){skewMasks++;if(passMask(o,mask))skewCert++;else out.push(mask);}rem=out;if(!rem.length)return rem;}
 return rem;
}

let fineCalls=state?.fineCalls??0,fineTests=state?.fineTests??0,finePass=state?.finePass??0;
const fineBank=[];
for(let bb=500;bb<=580;bb++)for(let j=0;j<=10;j++){
 const b=bb*units,a=250*units+Number(BigInt(bb-500)*BigInt(units)*BigInt(j)/10n);
 if(!Number.isSafeInteger(a)||a<loT||a>b-loT)throw Error("fine candidate");
 fineBank.push([b,a]);
}
function centerScore(c,g,mask,b,a){
 let A=Math.sqrt(15)/4,B=Math.sqrt(1-(hiT/D)**2),m=[];
 for(let i=0;i<n;i++){
  let k=(mask>>i&1)?a:b-a;
  if(c[i]<=k)A=Math.min(A,g[i]);else if(c[i]>=b)B=Math.max(B,g[i]);else m.push(i);
 }
 let lo=2*B,hi=2*A;
 for(let i of m){
  if(g[i]>A)return -100;
  lo=Math.max(lo,B+g[i]);hi=Math.min(hi,A+g[i]);
  let e=mask>>i&1,T=b+(e?a:b-a);
  for(let j of m)if(j>=i&&(mask>>j&1)===e){
   if(c[i]+c[j]>T)lo=Math.max(lo,g[i]+g[j]);
   if(c[i]+c[j]<T)hi=Math.min(hi,g[i]+g[j]);
  }
 }
 return hi-lo;
}
// Float ranking is only candidate generation; passMask is the same exact
// corrected guard + common width or pairwise term enclosure proof.
function fineSkew(L,H,masks){
 const c=L.map((v,i)=>(v+H[i])/2),g=c.map(x=>Math.sqrt(1-(x/D)**2)),tryCache=new Map(),rem=[];
 for(let mask of masks){
  const best=[];
  for(const [b,a]of fineBank){
   const z=centerScore(c,g,mask,b,a);
   if(best.length<16||z>best[best.length-1][0]){
    let p=best.length;while(p>0&&z>best[p-1][0])--p;
    best.splice(p,0,[z,b,a]);if(best.length>16)best.pop();
   }
  }
  let ok=false;
  for(const [z,b,a]of best){
   const key=b+","+a;let o=tryCache.get(key);
   if(!o){++fineCalls;o=bounds(L,H,b,a);tryCache.set(key,o)}
   ++fineTests;if(passMask(o,mask)){++finePass;++skewCert;ok=true;break;}
  }
  if(!ok)rem.push(mask);
 }
 return rem;
}
if(state){ for(const [k,v]of state.cache)cache.set(k,v);testCount=state.testCount;boundsCount=state.boundsCount;strengthen=state.strengthen;tries=state.tries;skewCalls=state.skewCalls;skewCert=state.skewCert;skewMasks=state.skewMasks;}
let todo=state?.todo??[[[[loT,hiB,n]],0,Array.from({length:2**(n-1)},(_,i)=>i)]],nodes=state?.nodes??0,pass=state?.pass??0,dep=state?.dep??0,skewLeaves=state?.skewLeaves??0,skewNodes=state?.skewNodes??0;
let count=0;
if(state?.halt){const rem=fineSkew(state.L,state.H,state.masks);if(rem.length===0){++pass;++skewLeaves;}else{const gr=state.groups,d=state.dep;let k=0,weight=([l,h,c])=>BigInt(h-l)**2n*BigInt(c);for(let i=1;i<gr.length;i++)if(weight(gr[i])>weight(gr[k]))k=i;let [l,h,c]=gr[k],m=(l+h)/2;if((l+h)%2||l===h)throw Error("resume unresolved");for(let j=0;j<=c;j++){let gs=gr.slice(0,k);if(j)gs.push([l,m,j]);if(j<c)gs.push([m,h,c-j]);gs.push(...gr.slice(k+1));todo.push([gs,d+1,rem]);}}}

while(todo.length&&count++<budget){let [groups,d,masks]=todo.pop();++nodes;dep=Math.max(dep,d);
 
 if(safe(groups)){++pass;continue}
 let L=[],H=[];for(let [l,h,c]of groups)for(let i=0;i<c;i++){L.push(l);H.push(h);}
 // use skew where useful; no obligation to test it on very broad boxes
 let rem=masks;if(d>=28){skewNodes++;rem=skew(L,H,masks);if(rem.length&&nodes>=1665788&&d>=34)rem=fineSkew(L,H,rem);if(!rem.length){++pass;skewLeaves++;continue;}}
 if(d>=64){return {halt:true,groups,L,H,masks:rem,nodes,pass,dep,skewLeaves,skewNodes,testCount,boundsCount,strengthen,tries,skewCalls,skewCert,skewMasks,fineCalls,fineTests,finePass,todo,cache:[...cache]};}
 let k=0,weight=([l,h,c])=>BigInt(h-l)**2n*BigInt(c);for(let i=1;i<groups.length;i++)if(weight(groups[i])>weight(groups[k]))k=i;
 let [l,h,c]=groups[k];if((l+h)%2!==0||l===h)throw Error("unresolved");let m=(l+h)/2;
 for(let j=0;j<=c;j++){let gs=groups.slice(0,k);if(j)gs.push([l,m,j]);if(j<c)gs.push([m,h,c-j]);gs.push(...groups.slice(k+1));todo.push([gs,d+1,rem]);}
}
return {todo,nodes,pass,dep,skewLeaves,skewNodes,testCount,boundsCount,strengthen,tries,skewCalls,skewCert,skewMasks,fineCalls,fineTests,finePass,cache:[...cache]};
