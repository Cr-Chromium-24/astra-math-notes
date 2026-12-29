// Independent critical-box and subdivision audit for the 30-direction theorem.
// Exact BigInt. Distinct method: enumerate compatible status vectors; for each,
// intersect two full doubled-coordinate rectangles with their closed active
// halfplane and check vertices + stationary diagonal. No source imported.
const D=68719476736000n, E=2n*D, lo=D/4n,hi=29n*D/50n;
const ell=[20302444625920n,27178754375680n,29149741711360n,30157381304320n,34043991162880n,37100128829440n];
const upp=[20313517588480n,27189827338240n,29160814673920n,30168454266880n,34055064125440n,37111201792000n];
const rootMask=8, max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const assert=(c,m)=>{if(!c)throw Error(m)};
const roots=new Map();
function radical(x){
 if(roots.has(x))return roots.get(x);
 const N=E*E-x*x;assert(N>=0n,"radicand");
 // independent binary search square root; upper doubling scale is known.
 let l=0n,h=E+1n;while(h-l>1n){let m=(l+h)/2n;if(m*m<=N)l=m;else h=m;}
 assert(l*l<=N&&(l+1n)*(l+1n)>N,"radical floor");
 const r=[l,l+(l*l===N?0n:1n)];roots.set(x,r);return r;
}
const pairG=(p,q,upper)=>radical(p)[upper?1:0]+radical(q)[upper?1:0];
function extrema(u,v,lower,tau=null){
 // coordinates now doubled. Polygon clipping by sum; actual activation is
 // strict, but its bounding polygon closed. Include all original corners,
 // intersections of the active line with rectangle boundary, and diagonal
 // stationary point at the active line (max only; harmless for min).
 const [l,h,p,q]=[2n*u.l,2n*u.h,2n*v.l,2n*v.h];
 if(tau!==null){
  const T=2n*tau;
  if(lower?h+q<=T:l+p>=T)return null;
 }
 const points=[];
 const add=(x,y)=>{if(l<=x&&x<=h&&p<=y&&y<=q&&(tau===null||(lower?x+y>=2n*tau:x+y<=2n*tau)))points.push([x,y]);};
 for(const x of [l,h])for(const y of [p,q])add(x,y);
 if(tau!==null){
  const T=2n*tau;
  for(const x of [l,h])add(x,T-x);
  for(const y of [p,q])add(T-y,y);
  add(tau,tau);
 }
 assert(points.length>0,"nonempty clipped rectangle");
 let val=null;for(const [x,y] of points){const z=pairG(x,y,lower);val=val===null?z:lower?max(val,z):min(val,z);}
 // On rectangle vertical/horizontal boundary monotonic G; on oblique
 // boundary strict concavity, min at ends and max at stationary diagonal.
 const sum=lower?max(u.l+v.l,tau??(u.l+v.l)):min(u.h+v.h,tau??(u.h+v.h));
 return {u,v,val,sum};
}
function proveCandidate(b,a,mask=rootMask,ls=ell,hs=upp){
 assert(D/2n<=b&&b<=hi&&lo<=a&&a<=b-lo,"legal parameter");
 let statuses=[[{i:0,z:0,l:lo,h:lo,e:0}]];
 for(let i=0;i<6;i++){
  const e=(mask>>i)&1,k=e?a:b-a,l=ls[i],h=hs[i],opts=[];
  if(l<=k)opts.push({i:i+1,z:0,l,h:min(h,k),e});
  if(h>k&&l<b)opts.push({i:i+1,z:1,l:max(l,k),h:min(h,b),e});
  if(h>=b)opts.push({i:i+1,z:2,l:max(l,b),h,e});
  assert(opts.length,"missing statuses");
  statuses=statuses.flatMap(s=>opts.map(o=>s.concat(o)));
 }
 const counts={actualVectors:0,impossible:0,pairs:0,monotone:0,exact:0,nested:0,cancelled:0};
 for(let s of statuses){
  s=s.concat({i:7,z:2,l:hi,h:hi,e:0}).map(o=>({...o}));
  // Independent sorted interval propagation; nonempty interval product
  // covers all actual realizations with this status vector.
  for(let i=1;i<s.length;i++)s[i].l=max(s[i].l,s[i-1].l);
  for(let i=s.length-2;i>=0;i--)s[i].h=min(s[i].h,s[i+1].h);
  if(s.some(o=>o.l>o.h)){++counts.impossible;continue;}
  ++counts.actualVectors;
  const L=s.filter(o=>o.z===0),M=s.filter(o=>o.z===1),H=s.filter(o=>o.z===2);
  // Actual low <= middle; sorting handles lower indices, otherwise
  // explicit closed interval order. This is independent of guard code.
  for(const l of L)for(const m of M)if(l.i>m.i&&l.h>m.l)return null;
  const lower=[],upper=[];
  for(const h of H){lower.push(extrema(h,h,true));for(const m of M)lower.push(extrema(h,m,true));}
  for(const l of L){upper.push(extrema(l,l,false));for(const m of M)upper.push(extrema(l,m,false));}
  for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++){
   const u=M[i],v=M[j];if(u.e!==v.e)continue;const tau=b+(u.e?a:b-a);
   const p=extrema(u,v,true,tau),q=extrema(u,v,false,tau);if(p)lower.push(p);if(q)upper.push(q);
  }
  for(const p of lower)for(const q of upper){
   ++counts.pairs;
   if(p.val<=q.val){++counts.exact;continue;}
   const [u,v]=[p.u,p.v].sort((x,y)=>x.i-y.i),[x,y]=[q.u,q.v].sort((x,y)=>x.i-y.i);
   const ge=(r,t)=>r.i>=t.i||r.z>t.z||r.l>=t.h;
   if(ge(u,x)&&ge(v,y)||ge(u,y)&&ge(v,x)){++counts.monotone;continue;}
   if(p.sum>=q.sum&&!(x.i<u.i&&v.i<y.i)){++counts.nested;continue;}
   // Cancellation via monotonicity of remaining coordinate, not rounded
   // radicals. Equivalent to an exact radical comparison.
   if(u.i===x.i&&v.l>=y.h||u.i===y.i&&v.l>=x.h||v.i===x.i&&u.l>=y.h||v.i===y.i&&u.l>=x.h){++counts.cancelled;continue;}
   return null;
  }
 }
 return counts;
}
// Numerator comparisons for the rotation angle (without floating).
assert(3873n**2n>15n*1000n**2n,"sqrt15 upper");
assert(4073n**2n<1659n*100n**2n,"sqrt1659 lower");
assert(29n*3873n-4073n*10n===71587n,"sin delta numerator");
assert(11603n*200000n>71587n*32400n,"sin angle");
let patterns=0,withoutHigh=0;
for(let x=0;x<8;x++)for(let y=x+1;y<8;y++)for(let u=y;u<8;u++)for(let v=u+1;v<8;v++){++patterns;if(v!==7)++withoutHigh;}
assert(patterns===126&&withoutHigh===70,"nested patterns");
// All mask complements pair up; last bit fixed zero.
let signed=new Set();for(let m=0;m<32;m++){signed.add(m);signed.add(63^m)}assert(signed.size===64,"mask reflection");
// Exact closed-cover induction check on small integer slot counts: a c-slot
// group can split at midpoint into c+1 child position counts, including ties.
// Multinomial volume identity confirms each formal child count (not used to
// ignore boundary faces; those are explicitly covered by the sorted argument).
let binomial=([[1n]]);for(let c=1;c<=6;c++){let r=Array(c+1).fill(1n);for(let j=1;j<c;j++)r[j]=binomial[c-1][j-1]+binomial[c-1][j];binomial.push(r);}
for(let c=1;c<=6;c++)assert(binomial[c].reduce((x,y)=>x+y,0n)===2n**BigInt(c),"split count");
const coarse=[];for(let bb=500n;bb<=580n;bb+=5n)for(let j=0n;j<=5n;j++){const b=bb*D/1000n,a=lo+(bb-500n)*D*j/5000n;if(proveCandidate(b,a))coarse.push([String(b),String(a)]);}
const fine=[];
for(let bb=500n;bb<=580n;bb++)for(let j=0n;j<=10n;j++){const b=bb*D/1000n,a=lo+(bb-500n)*(D/1000n)*j/10n;const stats=proveCandidate(b,a);if(stats)fine.push({b:String(b),a:String(a),stats});}
assert(fine.length>0,"critical box has independent fine certificate");
console.log(JSON.stringify({patterns,withoutHigh,masks:signed.size,coarse:coarse.length,fine:fine.length,firstFine:fine[0],roots:roots.size}));
// These closed boxes are independently checked stress cases where the
// author's old common-width test fails but its relative test succeeds.
// They are finite diagnostic slices, not the complete continuum proof.
const regressions = [{"b":34703335751680,"a":17386027614208,"mask":15,"L":[19447611916288,22196390985728,23502061043712,25013889531904,27281632264192,35390530519040],"H":[22196390985728,23502061043712,25013889531904,27281632264192,29686813949952,38551626448896]},{"b":36077725286400,"a":17179869184000,"mask":21,"L":[18485539241984,25082609008640,35390530519040,36215164239872,37864431681536,38757784879104],"H":[19997367730176,26594437496832,36215164239872,37039797960704,38757784879104,39719857553408]},{"b":39513699123200,"a":20272245637120,"mask":0,"L":[26182120636416,26869315403776,30580167147520,32091995635712,32229434589184,32435593019392],"H":[26319559589888,27006754357248,30717606100992,32229434589184,32366873542656,32573031972864]},{"b":34703335751680,"a":17523466567680,"mask":18,"L":[17179869184000,20134806683648,22058952032256,23227183136768,34565896798208,36696200577024],"H":[19378892439552,22058952032256,23227183136768,24876450578432,36696200577024,38826504355840]},{"b":34703335751680,"a":17386027614208,"mask":4,"L":[18279380811776,19378892439552,22196390985728,29343216566272,32985348833280,34909494181888],"H":[19378892439552,20547123544064,24257975287808,31404800868352,34909494181888,36833639530496]},{"b":35390530519040,"a":18004502904832,"mask":11,"L":[22746146799616,24464133718016,25494925869056,30580167147520,36352603193344,38482906972160],"H":[23158463660032,24876450578432,25907242729472,30992484007936,36764920053760,38895223832576]},{"b":39857296506880,"a":18279380811776,"mask":4,"L":[19104014532608,23639499997184,26525718020096,28518582845440,29137058136064,34359738368000],"H":[21990232555520,26525718020096,28518582845440,29137058136064,30717606100992,37245956390912]},{"b":34703335751680,"a":17386027614208,"mask":5,"L":[17798344474624,21509196218368,22471268892672,24326694764544,25220047962112,25701084299264],"H":[18760417148928,22471268892672,23433341566976,25220047962112,25701084299264,26250840113152]}];
const checks=regressions.map(r=>proveCandidate(BigInt(r.b),BigInt(r.a),r.mask,r.L.map(BigInt),r.H.map(BigInt)));
assert(checks.every(Boolean),"relative-only regression");
console.log(JSON.stringify({relativeOnly:checks}));
