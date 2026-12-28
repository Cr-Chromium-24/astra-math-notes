'use strict';
// Cold independent checks, deliberately separate from the author polynomial/tower implementations.
function assert(x,m){if(!x)throw new Error(m)}
const mod=(x,p)=>((x%p)+p)%p;
function Laurent(p,n){
 const norm=e=>e.join(','), unit=(e,x=1)=>mod(x,p)?new Map([[norm(e),mod(x,p)]]):new Map();
 const one=unit(Array(n).fill(0)), con=c=>unit(Array(n).fill(0),c);
 function add(...a){let m=new Map;for(let b of a)for(let [e,c]of b){let d=mod((m.get(e)||0)+c,p);if(d)m.set(e,d);else m.delete(e)}return m}
 function scale(a,c){let m=new Map;for(let [e,x]of a){let d=mod(c*x,p);if(d)m.set(e,d)}return m}
 const sub=(a,b)=>add(a,scale(b,-1));
 function mul(a,b){let m=new Map;for(let [e,x]of a)for(let [f,y]of b){let E=e.split(',').map(Number),F=f.split(',').map(Number),k=norm(E.map((v,i)=>v+F[i])),d=mod((m.get(k)||0)+x*y,p);if(d)m.set(k,d);else m.delete(k)}return m}
 const power=(a,k)=>{let b=one;for(let i=0;i<k;i++)b=mul(b,a);return b};
 const equal=(a,b)=>sub(a,b).size===0;
 return {unit,one,con,add,scale,sub,mul,power,equal}
}
// First carry over Z/9 in the Laurent ring. This starts from Frob(a)=a^3+3a,
// invert Frob(a) by expansion modulo 9, rather than the author's displayed expansion.
let P=Laurent(9,2),M=(i,j,c=1)=>P.unit([i,j],c);
let C=P.add(M(1,1),M(1,-1),M(-1,1)),
 A3=P.add(M(3,0),M(1,0,3)),B3=P.add(M(0,3),M(0,1,3)),
 Ai=P.add(M(-3,0),M(-5,0,-3)),Bi=P.add(M(0,-3),M(0,-5,-3));
assert(P.equal(P.mul(A3,Ai),P.one)&&P.equal(P.mul(B3,Bi),P.one),'Frobenius inverses mod9');
let CF=P.add(P.mul(A3,B3),P.mul(A3,Bi),P.mul(B3,Ai)),D=P.sub(P.sub(P.power(C,3),CF),P.scale(C,3));
let F=Laurent(3,2),carry=new Map;
for(let [k,c]of D){assert(c%3===0,'carry coefficient divisible3');if(c/3)carry.set(k,c/3)}
let u=F.unit([2,0]),v=F.unit([0,2]),uvdiff=F.sub(u,v),R=F.mul(F.power(uvdiff,2),F.add(F.power(uvdiff,2),F.mul(F.power(u,2),F.power(v,2))));
assert(F.equal(F.mul(carry,F.unit([5,5])),R),'general first carry exact factor');
// In alpha^2=-1, check specialized trace carry, Q and cyclotomic identity.
function alphaReduce(L,p){let M=new Map;for(let [k,c]of L){let [i,j]=k.split(',').map(Number),i4=mod(i,4),out=(i4%2)+','+j,d=mod((M.get(out)||0)+c*(i4>=2?-1:1),p);if(d)M.set(out,d);else M.delete(out)}return M}
let Ca=alphaReduce(P.add(M(1,-1,2),M(1,1,6)),9),Fa=alphaReduce(P.add(M(1,-3,-2),M(1,-5,6),M(1,3,-6)),9);
let Da=alphaReduce(P.sub(P.sub(P.power(Ca,3),Fa),P.scale(Ca,3)),9),wa=new Map;
for(let [k,c]of Da){assert(c%3===0,'special carry divisible');if(c/3)wa.set(k,mod(-c/3,3))}
let expected=F.add(F.unit([1,3]),F.unit([1,-3],-1),F.unit([1,-5],-1),F.unit([1,-1],-1));
assert(F.equal(wa,expected),'special w^3');
let Q=F.add(F.unit([1,-1]),F.unit([1,1],-1));
assert(F.equal(alphaReduce(F.power(Q,3),3),F.add(F.unit([1,3]),F.unit([1,-3],-1))),'special Q^3');
let G=Laurent(3,1),x=G.unit([1]),xi=G.unit([-1]),vv=G.add(x,xi,G.one);
assert(G.equal(G.mul(G.power(x,2),G.add(G.power(vv,2),G.one)),G.add(G.power(x,4),G.scale(G.power(x,3),-1),G.power(x,2),G.scale(x,-1),G.one)),'Phi10 identity');
let TT=G.add(x,xi);
assert(G.equal(G.mul(G.power(x,2),G.add(G.power(G.sub(TT,G.one),2),G.one)),G.add(G.power(x,4),G.power(x,3),G.power(x,2),x,G.one)),'Phi5 identity');
// Independent proof polynomial for the corrected same-center depth case.
let z=G.unit([1]);
assert(G.equal(G.sub(G.mul(G.power(G.sub(z,G.one),4),G.add(G.power(z,2),G.one)),G.mul(G.power(z,4),G.power(G.add(z,G.one),2))),G.add(G.power(z,3),G.power(z,2),G.scale(z,-1),G.one)),'case-C cubic identity');
for(let j=0;j<3;j++)assert(mod(j*j*j+j*j-j+1,3)!==0,'cubic irreducible');
// Independent representation of F_729: dense six-entry coefficients x^i I^j, x^3=2+ x+2 x², I²=2.
// No trace recurrence: compute the trace of powers of the companion matrix [[0,-1],[1,tau]].
const zero6=Array(6).fill(0),one6=[1,0,0,0,0,0],two6=[2,0,0,0,0,0],X=[0,1,0,0,0,0],I=[0,0,0,1,0,0];
const fadd=(a,b)=>a.map((x,i)=>mod(x+b[i],3)),fneg=a=>a.map(x=>mod(-x,3)),fsub=(a,b)=>fadd(a,fneg(b)),feq=(a,b)=>a.every((x,i)=>x===b[i]);
function fmul(a,b){
 let p=[Array(5).fill(0),Array(5).fill(0)];
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 let h=Math.floor(i/3)+Math.floor(j/3),k=i%3+j%3;p[h%2][k]=mod(p[h%2][k]+a[i]*b[j]*(h===2?2:1),3)}
 for(let j=0;j<2;j++)for(let k=4;k>=3;k--){let c=p[j][k];for(let i=0;i<3;i++)p[j][k-3+i]=mod(p[j][k-3+i]+c*[2,1,2][i],3);p[j][k]=0}
 return p[0].slice(0,3).concat(p[1].slice(0,3))
}
function fpow(a,n){let b=one6;while(n){if(n%2)b=fmul(a,b);a=fmul(a,a);n=Math.floor(n/2)}return b}
assert(feq(fpow(I,2),two6),'I square');assert(feq(fpow(two6,13),two6),'minus one nonsquare F27');
const finv=a=>{assert(!feq(a,zero6),'field inverse');let b=fpow(a,727);assert(feq(fmul(a,b),one6),'field inverse check');return b};
function matmul(a,b){return [[fadd(fmul(a[0][0],b[0][0]),fmul(a[0][1],b[1][0])),fadd(fmul(a[0][0],b[0][1]),fmul(a[0][1],b[1][1]))],[fadd(fmul(a[1][0],b[0][0]),fmul(a[1][1],b[1][0])),fadd(fmul(a[1][0],b[0][1]),fmul(a[1][1],b[1][1]))]]}
function mtracepower(t,n){let a=[[zero6,two6],[one6,t]],b=[[one6,zero6],[zero6,one6]];while(n){if(n%2)b=matmul(a,b);a=matmul(a,a);n=Math.floor(n/2)}return fadd(b[0][0],b[1][1])}
let traceCheck=[];
for(let sign of [one6,two6]){
 let t=fmul(two6,fadd(fneg(X),fmul(sign,I))),tau=fmul(two6,fmul(fadd(t,one6),finv(fsub(t,one6))));
 let traces=[364,182,52,28].map(n=>mtracepower(tau,n));
 assert(feq(traces[0],two6)&&feq(traces[1],one6)&&feq(traces[2],[1,1,2,0,0,0])&&feq(traces[3],X),'same-center outsider trace powers');
 traceCheck.push(traces)
}
// q-sextic algebra and collinearity alternants, with formal variables q,K and q1,q2,q3.
const S=Laurent(3,2),q=S.unit([1,0]),K=S.unit([0,1]),k=S.sub(S.one,K),p=S.sub(S.power(q,2),K);
const sextic=S.add(S.power(q,6),S.scale(S.power(q,4),-1),S.scale(S.mul(K,S.power(q,2)),-1),S.scale(S.power(K,3),-1),S.scale(S.power(K,2),-1),K);
assert(S.equal(S.sub(S.mul(S.power(p,2),S.sub(S.one,p)),K),S.scale(sextic,-1)),'sextic substitution');
let L=S.sub(S.sub(S.mul(k,q),S.power(q,3)),K),ord=S.add(S.scale(S.mul(S.add(S.one,K),S.power(q,4)),-1),S.mul(S.add(S.sub(S.one,K),S.power(K,2)),S.power(q,2)),S.mul(S.mul(K,k),q),S.scale(S.mul(K,S.power(q,3)),-1),S.power(K,3),S.scale(S.power(K,2),-1),S.scale(K,-1));
assert(S.equal(S.sub(S.power(L,2),ord),sextic),'sextic-reduced ordinate');
const A=Laurent(3,3),r=[A.unit([1,0,0]),A.unit([0,1,0]),A.unit([0,0,1])],vander=A.mul(A.mul(A.sub(r[1],r[0]),A.sub(r[2],r[0])),A.sub(r[2],r[1])),s1=A.add(...r),s2=A.add(A.mul(r[0],r[1]),A.mul(r[1],r[2]),A.mul(r[0],r[2])),s3=A.mul(A.mul(r[0],r[1]),r[2]);
function detAlt(i,j,k){let out=new Map;for(let perm of [[0,1,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0],[1,0,2]]){let idx=[[0,1,2],[1,2,0],[2,0,1]].some(p=>p.join(',')===perm.join(','))?1:-1;out=A.add(out,A.scale(A.mul(A.mul(A.power(r[perm[0]],i),A.power(r[perm[1]],j)),A.power(r[perm[2]],k)),idx))}return out}
assert(A.equal(detAlt(0,1,2),vander),'Vandermonde sign');
assert(A.equal(detAlt(0,3,4),A.mul(vander,A.sub(A.power(s2,2),A.mul(s1,s3)))),'alternant 034');
assert(A.equal(detAlt(0,3,2),A.scale(A.mul(vander,s2),-1)),'alternant 032');
assert(A.equal(detAlt(0,3,1),A.scale(A.mul(vander,s1),-1)),'alternant 031');
// Independent resultant exponent ledger, omitting unit signs only.
function ledger(degrees){
 let [n,m]=degrees,idx=1,d=n-m,oldc=new Map([[idx,d]]),bmap=new Map,exps=new Map;
 function plus(a,i,v){let t=(a.get(i)||0)+v;if(t)a.set(i,t);else a.delete(i);return a}
 function combine(a,b,k){for(let [i,v]of b)plus(a,i,v*k);return a}
 for(let h=2;h<degrees.length;h++){
  let k=degrees[h];plus(exps,idx,n-k-(n-m+1)*m);combine(exps,bmap,m);
  if(k===0){plus(exps,h,m);break}
  n=m;m=k;d=n-m;bmap=combine(new Map([[idx,1]]),oldc,d);idx=h;
  oldc=combine(new Map([[idx,d]]),oldc,-(d-1))
 }
 return [...exps].sort((a,b)=>a[0]-b[0])
}
let ledA=ledger([21,13,...Array.from({length:13},(_,i)=>12-i)]),ledB=ledger([13,13,...Array.from({length:12},(_,i)=>11-i)]);
assert(JSON.stringify(ledA)==='[[14,1]]'&&JSON.stringify(ledB)==='[[13,1]]','independent resultant leading exponents');
// Exact bound and integer enumeration for five-dimensional short relation.
let gs=[256,192,144,108,81];assert(gs.reduce((a,b)=>a+b,0)===781&&Math.floor(781/9)===86,'five dimensional bound');
let triples=0,lastPairs=0,total=0;
for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++)if(a*a+b*b+c*c<=86)triples++;
for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)if(4*(a*a+b*b)<=86)lastPairs++;
for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++)for(let d=-4;d<=4;d++)for(let e=-4;e<=4;e++)if(a*a+b*b+c*c+4*d*d+4*e*e<=86)total++;
assert(triples===3407,'self triple enumeration');
// Complete independent path-incidence recovery from the prior four full-square menus.
// Use direct graph bit masks rather than the original verifier's edge-set recursion.
const menus=[[[1],[2,68],[3],[4,131],[66,196],[67]],[[1],[2,67],[3,132],[4],[68],[196,66]],[[1,132],[2],[3],[67,4],[131],[66,196]],[[1,132],[2],[3],[67,4],[131],[196,66]]],classes=[2,3,4,5,6,7],edges=[];let bit=new Map;
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){bit.set(64*i+j,edges.length);edges.push([i,j])}
let pathResult=[];
for(let menu of menus){
 const raw=new Set(menu.flat()),abs=[...bit.keys()].filter(k=>!raw.has(k));assert(abs.length===1,'one missing edge');
 let outs=[Math.floor(abs[0]/64),abs[0]%64],core=[0,1,2,3,4].filter(x=>!outs.includes(x)),paths=new Set,eligible=0;
 const cuts=[0,...Array.from({length:5},(_,i)=>edges.reduce((m,e,j)=>e.includes(i)?m|(1<<j):m,0))];
 for(let sm=0;sm<64;sm++){
 let xor=0,states=[0];for(let i=0;i<6;i++)if(sm>>i&1){xor^=classes[i];states=states.flatMap(s=>menu[i].map(e=>s^(1<<bit.get(e))))}
 if(xor!==1)continue;
 for(let s of states)for(let c of cuts){let b=s^c,deg=Array(5).fill(0),adj=Array.from({length:5},()=>[]);
  for(let j=0;j<edges.length;j++)if(b>>j&1){let [x,y]=edges[j];deg[x]++;deg[y]++;adj[x].push(y);adj[y].push(x)}
  const visited=new Set,components=[];
  for(let i=0;i<5;i++)if(!visited.has(i)){let a=[i];visited.add(i);for(let j=0;j<a.length;j++)for(let k of adj[a[j]])if(!visited.has(k)){visited.add(k);a.push(k)}components.push(a)}
  if(!components.every(a=>a.length<=2||(a.length===3&&a.reduce((n,i)=>n+deg[i],0)===4)))continue;
  let t=components.find(a=>a.length===3);assert(t,'selector cannot already succeed');
  let mid=t.find(i=>deg[i]===2),ls=t.filter(i=>i!==mid).sort((a,b)=>a-b);assert(core.includes(mid)&&ls.some(i=>outs.includes(i)),'genuine core-center triple');
  for(let l of ls)assert(raw.has(64*Math.min(mid,l)+Math.max(mid,l)),'true path edge present');
  paths.add([mid,...ls].join(','));eligible++
 }
 }
 assert(paths.size===9,'exact nine paths');
 for(let i of core)assert(paths.has([i,...outs].join(',')),'both outsider star');
 let orient=outs.map(o=>[...paths].map(x=>x.split(',').map(Number)).filter(x=>x.slice(1).includes(o)&&x.slice(1).some(i=>core.includes(i))).map(x=>[x[0],x.slice(1).find(i=>core.includes(i))]));
 for(let l of orient){assert(l.length===3&&new Set(l.map(x=>x[0])).size===3&&new Set(l.map(x=>x[1])).size===3,'mixed cycle')}
 for(let [i,j]of orient[0])assert(orient[1].some(([u,v])=>u===j&&v===i),'opposite orientations');
 pathResult.push({outs,paths:paths.size,eligible})
}
// Abstract missing-spoke classification under cyclic rotation, reversal PLUS exchange of T/U.
function canonical(a){let b=[];for(let k=0;k<3;k++){b.push(a.slice(k).concat(a.slice(0,k)).join(''));let c=[a[0],a[2],a[1]].map(x=>x==='T'?'U':x==='U'?'T':'-');b.push(c.slice(k).concat(c.slice(0,k)).join(''))}return b.sort()[0]}
let layouts={};
for(let a of ['-','T','U'])for(let b of ['-','T','U'])for(let c of ['-','T','U']){
 let W=[a,b,c],n=W.filter(x=>x!=='-').length;if(n===3&&new Set(W).size===1)continue; // impossible three equal-type +/- steps, order>=35
 let key=canonical(W),miss=[];
 for(let i=0;i<3;i++)if(W[i]==='T')miss.push(i);else if(W[i]==='U')miss.push((i+1)%3);
 let counts=Array(3).fill(2);for(let i of miss)counts[i]--;
 let L=(layouts[6-n]||=new Map),shape=counts.sort((a,b)=>a-b).join(',');if(L.has(key))assert(L.get(key)===shape,'incidence orbit shape');L.set(key,shape);
}
assert(layouts[3].size===1&&layouts[4].size===3&&layouts[5].size===1&&layouts[6].size===1,'layout exhaustiveness');
console.log(JSON.stringify({carry:true,correctedCTrace:traceCheck,alternants:true,resultantExponentLedger:[ledA,ledB],weighted:{triples,lastPairs,total},pathResult,layouts:Object.fromEntries(Object.entries(layouts).map(([k,v])=>[k,[...v]])),pass:true}));
