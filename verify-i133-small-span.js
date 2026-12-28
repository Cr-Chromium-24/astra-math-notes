// Standalone Node.js. Usage: node verify-i133-small-span.js [artifact directory]
const fs=require('node:fs'),path=require('node:path'),home=process.argv[2]||__dirname;
const get=n=>fs.readFileSync(path.join(home,n),'utf8').trim();
const packed5=JSON.parse(get('i133-small-span-five-ring-cone.json'));

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);if(!b)throw Error("zero denominator");return[a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0},zero=Q(0),one=Q(1);
function atanBounds(d){let x=Q(1,d),x2=sq(x),p=x,S=zero;for(let i=0;i<40;i++){let a=div(p,Q(2*i+1));S=i%2?sub(S,a):add(S,a);p=mul(p,x2)}return[S,add(S,div(p,Q(81)))]}
let A=atanBounds(5),B=atanBounds(239),pi0=[sub(mul(Q(16),A[0]),mul(Q(4),B[1])),sub(mul(Q(16),A[1]),mul(Q(4),B[0]))];
const pi=[Q(3141592653589793238462643n,10n**24n),Q(3141592653589793238462644n,10n**24n)];
if(cmp(pi[0],pi0[0])>=0||cmp(pi[1],pi0[1])<=0)throw Error("Machin pi bracket");
const root3=[Q(1732050807568877293527446n,10n**24n),Q(1732050807568877293527447n,10n**24n)];
if(cmp(sq(root3[0]),Q(3))>=0||cmp(sq(root3[1]),Q(3))<=0)throw Error("sqrt3 bracket");
function series(x,sin){let term=sin?x:one,sum=term,x2=sq(x),lower=null,upper=null;for(let k=1;k<=10;k++){let d=sin?(2*k)*(2*k+1):(2*k-1)*(2*k);term=div(mul(term,x2),Q(d));sum=k%2?sub(sum,term):add(sum,term);if(k===9)lower=sum;if(k===10)upper=sum}return[lower,upper]}
function trigBounds(q,sin){if(cmp(q,zero)<0||cmp(q,Q(1,2))>=0)throw Error("angle range");let a=mul(pi[0],q),b=mul(pi[1],q);if(cmp(b,div(pi[0],Q(2)))>=0)throw Error("monotonic range");let low=series(a,sin),high=series(b,sin);return sin?[low[0],high[1]]:[high[0],low[1]]}
function LU(n){let q=Q(2,3*n),S=trigBounds(q,true),C=trigBounds(q,false);if(cmp(S[0],zero)<=0)throw Error("sin positive");return{L:[div(one,mul(Q(2),S[1])),div(one,mul(Q(2),S[0]))],U:[add(div(C[0],mul(Q(2),S[1])),div(root3[0],Q(2))),add(div(C[1],mul(Q(2),S[0])),div(root3[1],Q(2)))]}}
const cache=new Map();function rawSineSquared(q){if(cmp(q,Q(1,6))===0)return[Q(1,4),Q(1,4)];if(cmp(q,Q(1,4))===0)return[Q(1,2),Q(1,2)];if(cmp(q,Q(1,3))===0)return[Q(3,4),Q(3,4)];if(cmp(q,zero)<=0)return[zero,zero];if(cmp(q,Q(1,2))>=0)return[one,one];let key=q.join("/");if(cache.has(key))return cache.get(key);let s=trigBounds(q,true);if(cmp(s[0],zero)<0)throw Error("negative sine");let out=s.map(sq);cache.set(key,out);return out}

const scale=1000000000000,sc=BigInt(scale),S2=sc*sc,maxN=32768;
const LOs={133:[500000000000,777861913430,777861913430,1461902200081,1461902200081]},HIs={133:[577350269190,1000000000000,1000000000000,1577350269190,2000000000000]};
function constants(k){if(k!==133)throw Error("bad bin");let A=LU(2),B=LU(3),E=LU(6),lo=LOs[k],hi=HIs[k],rat=x=>Q(x,scale);
if(lo[0]!==scale/2||cmp(A.L[1],rat(hi[0]))>0||cmp(B.L[0],rat(lo[1]))<0||cmp(B.L[0],rat(lo[2]))<0||hi[1]!==scale||hi[2]!==scale||cmp(E.L[0],rat(lo[3]))<0||cmp(E.L[0],rat(lo[4]))<0||cmp(add(A.L[1],one),rat(hi[3]))>0||hi[4]!==2*scale)throw Error("rounding")}
function clip(lo,hi){lo=lo.slice();hi=hi.slice();for(let[a,b] of [[0,3],[1,4]]){hi[b]=Math.min(hi[b],hi[a]+scale);lo[a]=Math.max(lo[a],lo[b]-scale)}for(let i=1;i<5;i++)lo[i]=Math.max(lo[i],lo[i-1]);for(let i=3;i>=0;i--)hi[i]=Math.min(hi[i],hi[i+1]);return lo.some((x,i)=>x>hi[i])?null:[lo,hi]}
function isqrt(n){if(n<0n)throw Error("sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtLow(a){let S=10n**24n;return Q(isqrt(a[0]*S*S/a[1]),S)}
function arcRange(lo,hi,i,j){if(j===undefined)return[Q(S2,4n*BigInt(hi[i])**2n),Q(S2,4n*BigInt(lo[i])**2n)];let dn=BigInt(Math.max(0,lo[i]-hi[j],lo[j]-hi[i]));if(dn>sc)return null;
 function f(x,y){x=BigInt(x);y=BigInt(y);return Q(S2-(x-y)**2n,4n*x*y)}
 let vals=[f(lo[i],lo[j]),f(lo[i],hi[j]),f(hi[i],lo[j]),f(hi[i],hi[j])].sort(cmp),low=cmp(vals[0],zero)<0?zero:vals[0],high=vals[3];
 // Each edge has at most one interior maximum at the stationary point.
 for(let[A,B] of [[i,j],[j,i]])for(let r0 of [lo[A],hi[A]]){let r=BigInt(r0),ss=r*r-S2;if(ss>0n&&BigInt(lo[B])**2n<=ss&&ss<=BigInt(hi[B])**2n){let val=mul(Q(1,2),sub(one,sqrtLow(Q(ss,r*r))));if(cmp(val,high)>0)high=val}}
 if(cmp(high,one)>0)high=one;if(cmp(high,zero)<0)throw Error("negative whole chord range");return[low,high]}
function phaseBounds(i,k){if(i===0)return[Q(1,3),Q(1,2)];if(i===1||i===2)return[Q(1,6),Q(2,9)];if(i===3||i===4)return[zero,Q(1,9)];return null}
function proper(range,n,qk,type,pb){if(!Number.isInteger(n)||n<1||n>maxN||!Number.isInteger(qk)||![0,1].includes(type)||!range)throw Error("invalid phase band");let l=Q(6*qk+(type?-1:2),6*n),h=Q(6*qk+(type?1:4),6*n);if(cmp(l,Q(1,2))>0||cmp(h,zero)<0)throw Error("outside physical half-angle");
 if(cmp(l,zero)>0&&!(pb&&cmp(pb[0],l)>=0)&&cmp(range[0],sineSquared(l)[1])<0)throw Error("lower band failure "+[n,qk,type]);
 if(cmp(h,Q(1,2))<0&&!(pb&&cmp(pb[1],h)<=0)&&cmp(range[1],sineSquared(h)[0])>0)throw Error("upper band failure "+[n,qk,type])}
function verifySingle(tree,P,k){let nodes=0,leaves=0,discards=0,deep=0;function walk(t,lo,hi,dep){nodes++;deep=Math.max(dep,deep);let cl=clip(lo,hi);if(!cl){if(t!==0)throw Error("nonempty cert on empty");discards++;return}if(t===0||!Array.isArray(t))throw Error("uncovered box");[lo,hi]=cl;if(t[0]===-1){if(t.length!==4)throw Error("bad split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||hi[i]-lo[i]<=1)throw Error("bad split coordinate");let mid=Math.floor((lo[i]+hi[i])/2),h=hi.slice(),l=lo.slice();h[i]=mid;l[i]=mid;walk(t[2],lo,h,dep+1);walk(t[3],l,hi,dep+1);return}
 if(t.length!==12||!Number.isInteger(t[1])||!P[t[1]])throw Error("bad leaf");let n=t[0],[a,b,c]=P[t[1]],ranges=[arcRange(lo,hi,a),arcRange(lo,hi,b),arcRange(lo,hi,c),arcRange(lo,hi,a,b),arcRange(lo,hi,c,b)];for(let i=0;i<5;i++){if(i<3&&t[3+2*i]!==0)throw Error("self type");try{proper(ranges[i],n,t[2+2*i],t[3+2*i],i<3?phaseBounds([a,b,c][i],k):null)}catch(e){throw Error(e.message+" leaf "+JSON.stringify({lo,hi,t,i}))}}leaves++;}
 walk(tree,LOs[k],HIs[k],0);return{nodes,leaves,discards,deep}}
function multiData(){let arrs=[],P=[],Tr=[];for(let b=0;b<5;b++)for(let a=0;a<5;a++)if(a!==b)for(let c=a+1;c<5;c++)if(c!==b)P.push({p:[a,b,c],mask:0});for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)Tr.push([a,b,c]);let key=(a,b,c)=>[Math.min(a,c),b,Math.max(a,c)].join(","),mp=new Map(P.map((r,i)=>[r.p.join(","),i]));for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){let core=[0,1,2,3,4].filter(x=>x!==a&&x!==b);for(let sw=0;sw<2;sw++){let outs=sw?[b,a]:[a,b],mask=1<<arrs.length;for(let i=0;i<3;i++)for(let p of [[outs[0],core[i],outs[1]],[core[(i+1)%3],core[i],outs[0]],[core[(i+2)%3],core[i],outs[1]]])P[mp.get(key(...p))].mask|=mask;arrs.push({outs,core,mask})}}return{arrs,P,Tr}}
function poss(lo,hi,arrs){let forced=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(lo[j]-hi[i]>scale)forced.push([i,j]);if(forced.length>1)return 0;let mask=0;for(let r of arrs){if(forced.length&&!(r.outs.includes(forced[0][0])&&r.outs.includes(forced[0][1])))continue;if(r.core.some(i=>lo[i]>=1777861914000))continue;mask|=r.mask}return mask}
function verifyMulti(tree,k){let{arrs,P,Tr}=multiData(),nodes=0,leaves=0,discards=0,deep=0,wcount=0;function walk(t,lo,hi,dep){nodes++;deep=Math.max(dep,deep);let cl=clip(lo,hi);if(!cl){if(t!==0)throw Error("nonempty cert on empty");discards++;return}[lo,hi]=cl;let mask=poss(lo,hi,arrs);if(!mask){if(t!==0)throw Error("nonempty cert on impossible assignment");discards++;return}if(!t||!Array.isArray(t))throw Error("uncovered box");if(t[0]===-1){if(t.length!==4)throw Error("bad split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||hi[i]-lo[i]<=1)throw Error("bad split coordinate");let mid=Math.floor((lo[i]+hi[i])/2),h=hi.slice(),l=lo.slice();h[i]=mid;l[i]=mid;walk(t[2],lo,h,dep+1);walk(t[3],l,hi,dep+1);return}
 if(t[0]!==1)throw Error("bad multi leaf");let covered=0;for(let w of t.slice(1)){wcount++;let typ=w[0],n=w[1],ip=w[2];if(![0,1].includes(typ)||!Number.isInteger(ip)||!(typ?Tr[ip]:P[ip]))throw Error("bad witness");let [a,b,c]=typ?Tr[ip]:P[ip].p,edgeList=typ?[[a,b],[b,c],[c,a]]:[[a,b],[c,b]];if(w.length!==3+2*(3+edgeList.length))throw Error("bad witness length");
 let ranges=[arcRange(lo,hi,a),arcRange(lo,hi,b),arcRange(lo,hi,c),...edgeList.map(([i,j])=>arcRange(lo,hi,i,j))];let flips=0,missing=0;
 for(let i=0;i<ranges.length;i++){let ty=w[4+2*i];if(i<3&&ty!==0)throw Error("self type");if(ty===2){if(!typ||i<3||ranges[i]!==null)throw Error("invalid missing cross");missing++;continue}
 try{proper(ranges[i],n,w[3+2*i],ty,i<3?phaseBounds([a,b,c][i],k):null)}catch(e){throw Error(e.message+" multi leaf "+JSON.stringify({lo,hi,w,i}))}if(i>=3&&ty===1)flips++;}
 if(typ){if(!missing&&flips%2!==0)throw Error("triangle parity");covered|=mask}else covered|=P[ip].mask;}
 if((covered&mask)!==mask)throw Error("uncovered orientation");leaves++;}
 walk(tree,LOs[k],HIs[k],0);return{nodes,leaves,discards,deep,wcount}}


const fastTrig=new Map(),TS=10n**36n;
const fac=Array(34).fill(1n);for(let i=1;i<fac.length;i++)fac[i]=fac[i-1]*BigInt(i);
const ceilDiv=(a,b)=>(a+b-1n)/b;
function sineSquared(q){
 if(cmp(q,zero)<=0)return[zero,zero];if(cmp(q,Q(1,2))>=0)return[one,one];
 if(cmp(q,Q(1,6))===0)return[Q(1,4),Q(1,4)];if(cmp(q,Q(1,4))===0)return[Q(1,2),Q(1,2)];if(cmp(q,Q(1,3))===0)return[Q(3,4),Q(3,4)];
 let key=q.join("/");if(fastTrig.has(key))return fastTrig.get(key);
 let xl=pi[0][0]*q[0]*TS/(pi[0][1]*q[1]),xh=ceilDiv(pi[1][0]*q[0]*TS,pi[1][1]*q[1]);
 function partial(x,kmax,lower){let sum=0n,p=x,d=1n,xx=x*x,ss=TS*TS;for(let k=0;k<=kmax;k++){let den=d*fac[2*k+1];if(k%2===0)sum+=lower?p/den:ceilDiv(p,den);else sum-=lower?ceilDiv(p,den):p/den;p*=xx;d*=ss;}return sum}
 let l=partial(xl,15,true);if(l<0n)l=0n;let h=xh*2n*pi[0][1]>=pi[0][0]*TS?TS:partial(xh,16,false);if(h>TS)h=TS;
 let a=[[l*l/TS,TS],[ceilDiv(h*h,TS),TS]];fastTrig.set(key,a);return a;
}
const PH=[];for(let i=0;i<5;i++)PH.push([i,i]);for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)PH.push([i,j]);
const missingIndex=PH.findIndex(([i,j])=>i===0&&j===4);
function cCos(q,upper){let z=sineSquared(q)[upper?0:1];return[z[1]-2n*z[0],z[1]]}
function sign(n){return n>0n?1:n<0n?-1:0}
function qminSign(l,h,i,s,C){let x=BigInt(s),a=BigInt(l[i]),b=BigInt(Math.min(h[i],s)),[N,D]=C,R=N*x;if(a>b)throw Error("ordered min empty");if(R>=a*D&&R<=b*D)return sign((D*D-N*N)*x*x-D*D*S2);let r=R<a*D?a:b;return sign((r*r+x*x)*D-2n*r*x*N-D*S2)}
function qmaxSign(l,h,i,s,C){let x=BigInt(s),a=BigInt(l[i]),b=BigInt(Math.min(h[i],s)),[N,D]=C;if(a>b)throw Error("ordered max empty");let f=r=>(r*r+x*x)*D-2n*r*x*N-D*S2,A=f(a),B=f(b);return sign(A>B?A:B)}
function sinBoundRadius(q,upper){let u=sineSquared(q)[upper?0:1];if(u[0]===0n)return null;let n=S2*u[1],d=4n*u[0],r=isqrt(n/d);if(upper&&r*r*d<n)r++;return Number(r)}
function fixClip(l,h,kind){l=l.slice();h=h.slice();for(;;){let L=l.slice(),H=h.slice();for(let[a,b]of[[0,3],[1,4]]){h[b]=Math.min(h[b],h[a]+scale);l[a]=Math.max(l[a],l[b]-scale)}if(kind===1){l[4]=Math.max(l[4],l[0]+scale);h[0]=Math.min(h[0],h[4]-scale)}if(kind===2){h[4]=Math.min(h[4],h[0]+scale);l[0]=Math.max(l[0],l[4]-scale)}for(let i=1;i<5;i++)l[i]=Math.max(l[i],l[i-1]);for(let i=3;i>=0;i--)h[i]=Math.min(h[i],h[i+1]);if(l.some((x,i)=>x>h[i]))return null;if(l.every((x,i)=>x===L[i]&&h[i]===H[i]))return[l,h]}}
function qPointSign(r,s,C){let a=BigInt(r),b=BigInt(s),[N,D]=C;return sign((a*a+b*b)*D-2n*a*b*N-D*S2)}
function phaseClipFast(l,h,C,kind=1,maxIter=3){let cl=fixClip(l,h,kind);if(!cl)return null;[l,h]=cl;let ops=0;
 for(let it=0;it<maxIter;it++){let L=l.slice(),H=h.slice();
 for(let i=0;i<5;i++){let[a,b]=C[i];if(cmp(a,zero)>0){let r=sinBoundRadius(a,true);if(r!==null)h[i]=Math.min(h[i],r)}let r=sinBoundRadius(b,false);if(r===null)return null;l[i]=Math.max(l[i],r)}
 cl=fixClip(l,h,kind);if(!cl)return null;[l,h]=cl;
 for(let k=5;k<PH.length;k++){if(kind===1&&k===missingIndex)continue;let[i,j]=PH[k],[a,b]=C[k];if(l[j]<l[i])l[j]=l[i];if(h[j]<l[j])return null;
 if(cmp(a,zero)>0){let co=cCos(a,true),x=l[j],y=h[j];if(qminSign(l,h,i,x,co)>0)return null;if(qminSign(l,h,i,y,co)>0){while(x<y){let m=Math.floor((x+y)/2);if(qminSign(l,h,i,m,co)>0)y=m;else x=m+1;}h[j]=Math.min(h[j],x);ops++}}
 if(cmp(b,Q(1,2))<0){let co=cCos(b,false),x=l[j],y=h[j];if(qmaxSign(l,h,i,y,co)<0)return null;if(qmaxSign(l,h,i,x,co)<0){while(x<y){let m=Math.floor((x+y+1)/2);if(qmaxSign(l,h,i,m,co)<0)x=m;else y=m-1;}l[j]=Math.max(l[j],x);ops++}}
 // Reverse propagation; actual smaller radius cannot exceed larger upper bound.
 h[i]=Math.min(h[i],h[j]);if(h[i]<l[i])return null;
 if(cmp(b,Q(1,2))<0){let co=cCos(b,false),f=r=>qPointSign(r,h[j],co),x=l[i],y=h[i],a0=f(x),b0=f(y);
 if(a0<0&&b0<0)return null;
 if(a0>=0&&b0<0){while(x<y){let m=Math.floor((x+y)/2);if(f(m)<0)y=m;else x=m+1;}h[i]=Math.min(h[i],x);ops++}
 else if(a0<0&&b0>=0){while(x<y){let m=Math.floor((x+y+1)/2);if(f(m)<0)x=m;else y=m-1;}l[i]=Math.max(l[i],x);ops++}}
 if(cmp(a,zero)>0){let co=cCos(a,true),f=r=>qPointSign(r,Math.max(l[j],r),co),x=l[i],y=h[i],a0=f(x),b0=f(y);
 if(a0<=0&&b0>0){while(x<y){let m=Math.floor((x+y)/2);if(f(m)>0)y=m;else x=m+1;}h[i]=Math.min(h[i],x);ops++}
 else if(a0>0&&b0<=0){while(x<y){let m=Math.floor((x+y+1)/2);if(f(m)>0)x=m;else y=m-1;}l[i]=Math.max(l[i],x);ops++}}

 }
 cl=fixClip(l,h,kind);if(!cl)return null;[l,h]=cl;if(l.every((x,i)=>x===L[i]&&h[i]===H[i]))break;
 }
 // Exact necessary consistency check only for explicit nontrivial constraints.
 for(let k=0;k<PH.length;k++){if(kind===1&&k===missingIndex)continue;let[i,j]=PH[k],[a,b]=C[k];if(cmp(a,zero)===0&&cmp(b,Q(1,2))===0)continue;let r=arcRange(l,h,i,i===j?undefined:j);if(!r)return null;if(cmp(a,zero)>0&&cmp(r[1],sineSquared(a)[0])<0)return null;if(cmp(b,Q(1,2))<0&&cmp(r[0],sineSquared(b)[1])>0)return null;}
 return{lo:l,hi:h,ops};
}
function initC(){return PH.map(([i,j])=>i===j?(phaseBounds(i,133)||[zero,Q(1,2)]):[zero,Q(1,2)])}


function replayPhase(tree,Lo,Hi,mask=64,kind=1){let {arrs,P,Tr}=multiData(),ix=(i,j)=>i===j?i:PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),nodes=0,leaves=0,empty=0,deep=0,maxNSeen=0,frontier=[],started=Date.now();
 const startMask=mask;
 function walk(t,l,h,C,d,path='',mask=startMask){let inputL=l.slice(),inputH=h.slice();nodes++;deep=Math.max(deep,d);let z=phaseClipFast(l,h,C,kind);if(!z){if(t!==0&&t!==-2&&t!==-3)throw Error("nonzero empty");empty++;return;}l=z.lo;h=z.hi;if(t===-2||t===-3){frontier.push({l,h,inputL,inputH,path,C:C.map(x=>x.map(q=>q.map(String))),d,reason:t});return;}if(!Array.isArray(t))throw Error("uncovered/nonempty "+JSON.stringify({l,h,t}));if(t[0]===-1){if(t.length!==4)throw Error("bad radius split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||h[i]-l[i]<=1)throw Error("bad radius axis");let m=Math.floor((l[i]+h[i])/2),L=l.slice(),H=h.slice();L[i]=m;H[i]=m;walk(t[2],l,H,C,d+1,path+'L',mask);walk(t[3],L,h,C,d+1,path+'R',mask);return;}
 if(t[0]===-7){if(t.length!==6)throw Error("bad phase split");let k=t[1];if(!Number.isInteger(k)||k<0||k>=PH.length||kind===1&&k===missingIndex)throw Error("bad phase axis");if(!Number.isSafeInteger(t[2])||!Number.isSafeInteger(t[3])||t[3]<=0)throw Error("bad phase rational");let q=Q(t[2],t[3]);if(cmp(q,C[k][0])<=0||cmp(q,C[k][1])>=0)throw Error("phase cut outside");let A=C.map(x=>x.slice()),B=C.map(x=>x.slice());A[k][1]=q;B[k][0]=q;walk(t[4],l,h,A,d+1,path+'L',mask);walk(t[5],l,h,B,d+1,path+'R',mask);return;}
 if(t[0]===35){if(t.length!==1||!localCone(l,h,C,kind,mask))throw Error('invalid pointwise variable-winding replay');leaves++;return;}if(t[0]===34){if(t.length!==1||!physicalC5(l,h,C,kind))throw Error("outside local cone");requireC5();leaves++;return;}if(t[0]===33){if(kind!==2||t.length!==2||!signedRows.has(guardKey(t[1],1)))throw Error("missing impossibility guard");let A=aggModel(l,h,C),b=rowBound(A,t[1]);if(!b||b[1]>=0n)throw Error("not contradictory");empty++;return;}if(t[0]===32){if(kind!==2||t.length<=1)throw Error('signed path');check32(t,l,h,C,mask);for(let w of t.slice(1))maxNSeen=Math.max(maxNSeen,w[0]);leaves++;return;}if(t[0]===31){if(kind!==2||t.length!==4)throw Error("bad signed split");withG(t[1],1,()=>walk(t[2],l,h,C,d+1,path+'+',mask));withG(t[1],-1,()=>walk(t[3],l,h,C,d+1,path+'-',mask));return;}
 if(t[0]===30){if(kind!==2||t.length!==4||!Number.isSafeInteger(t[1])||t[1]<=0||(t[1]&~mask)!==0||t[1]===mask)throw Error("bad discrete mask separation");walk(t[2],l,h,C,d+1,path+'A',t[1]);walk(t[3],l,h,C,d+1,path+'B',mask^t[1]);return;}
 if(t[0]===4){
 if(kind!==2||t.length<2)throw Error("multi forced tag");
 let covered=0;for(let w of t.slice(1)){if(!Array.isArray(w)||![3,5].includes(w[0])||!P[w[2]])throw Error("bad multi item");let bits=P[w[2]].mask&mask;if(!bits)throw Error("bad mask bits");if(w[0]===5)smallLeaf(w,l,h,C,bits,kind,P);else forcedLeaf(w,l,h,C,bits,kind,P);covered|=bits;maxNSeen=Math.max(maxNSeen,w[1]);}
 if((covered&mask)!==mask)throw Error("multi forced incomplete "+[covered,mask]);leaves++;return;
 }
 if(t[0]===29){checkJointPaths(t,l,h,C,mask,kind);for(let w of t.slice(1))maxNSeen=Math.max(maxNSeen,w[0]);leaves++;return;} if(t[0]===28){if(kind!==2||t.length!==5||!t.every(Number.isSafeInteger))throw Error("bad joint-gradient tag");let A=aggModel(l,h,C);if(!aggCheck(A,t[1],t[2],t[3],t[4]))throw Error("joint-gradient bands");maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===25){if(kind!==2)throw Error("tag25 kind");checkLinearGapDoubleTriangle(t,l,h,C,kind);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===9){checkCellTriangle(t,l,h,C,kind);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===6){checkDoubleTriangle(t,l,h,C,kind);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===5){smallLeaf(t,l,h,C,mask,kind,P);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===3){forcedLeaf(t,l,h,C,mask,kind,P);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]!==1)throw Error("bad phase leaf");let n=t[1],typ=t[2],ip=t[3];if(![0,1].includes(typ)||!Number.isInteger(ip)||!(typ?Tr[ip]:P[ip]))throw Error("bad witness");let[a,b,c]=typ?Tr[ip]:P[ip].p,edges=typ?[a,b,c,ix(a,b),ix(b,c),ix(c,a)]:[a,b,c,ix(a,b),ix(c,b)],missing=kind===1&&edges.includes(missingIndex);if(!typ&&missing)throw Error("path missing edge");if(!typ&&(P[ip].mask&mask)!==mask)throw Error("path not specified mask");if(missing)edges=edges.filter(k=>k!==missingIndex);if(t.length!==4+2*edges.length)throw Error("bad witness length");let flips=0;
 for(let j=0;j<edges.length;j++){let k=edges[j],[i1,i2]=PH[k],ty=t[5+2*j];if(j<3&&ty!==0)throw Error("self type");if(j>=3&&ty===1)flips++;let ranges=arcRange(l,h,i1,i1===i2?undefined:i2);try{proper(ranges,n,t[4+2*j],ty,C[k])}catch(e){throw Error(e.message+" phase leaf "+JSON.stringify({l,h,t,j,k}))}}
 if(typ&&!missing&&flips%2!==0)throw Error("triangle parity");maxNSeen=Math.max(maxNSeen,n);leaves++;
 }
 walk(tree,Lo,Hi,initC(),0);return{nodes,leaves,empty,deep,maxNSeen,frontier,elapsed:(Date.now()-started)/1000};
}


function generalProper(range,l,h,pb){if(!range||cmp(l,Q(1,2))>0||cmp(h,zero)<0||cmp(l,h)>0)throw Error("invalid forced band");
 if(cmp(l,zero)>0&&!(pb&&cmp(pb[0],l)>=0)&&cmp(range[0],sineSquared(l)[1])<0)throw Error("forced lower");
 if(cmp(h,Q(1,2))<0&&!(pb&&cmp(pb[1],h)<=0)&&cmp(range[1],sineSquared(h)[0])>0)throw Error("forced upper");
}
function forcedLeaf(t,l,h,C,mask,kind,P){
 if(t.length!==18||!t.slice(1).every(Number.isSafeInteger))throw Error("forced data");
 let n=t[1],ip=t[2],mid=t[3];if(n<1||n>maxN||!P[ip]||(P[ip].mask&mask)!==mask)throw Error("forced path index");
 let[a,b,c]=P[ip].p,ix=(i,j)=>i===j?i:PH.findIndex(([x,y])=>x===Math.min(i,j)&&y===Math.max(i,j));
 let get=k=>{let[i,j]=PH[k];return arcRange(l,h,i,i===j?undefined:j)};
 proper(get(b),n,mid,0,C[b]);
 for(let z=0;z<2;z++){let i=z?c:a,k=ix(i,b),[mode,sk,sg,bn,bd,ck,ct]=t.slice(4+7*z,11+7*z);
 if(kind===1&&k===missingIndex)throw Error("forced missing cross");
 if(mode===0){if(sg!==0||bn!==0||bd!==1)throw Error("ordinary dummy");proper(get(i),n,sk,0,C[i]);proper(get(k),n,ck,ct,C[k]);}
 else if(mode===1){if(bd<=0||![1,-1].includes(sg)||ct!==0)throw Error("forced values");let beta=Q(bn,bd);if(cmp(beta,Q(1,6))<0||cmp(beta,Q(1,3))>0)throw Error("beta");
 let sl=sg===1?add(Q(sk),beta):sub(Q(sk),Q(1,3)),sh=sg===1?add(Q(sk),Q(1,3)):sub(Q(sk),beta);
 generalProper(get(i),div(sl,Q(n)),div(sh,Q(n)),C[i]);
 let cl=add(Q(ck),sub(Q(2,3),beta)),ch=add(Q(ck),add(Q(1,3),beta));
 generalProper(get(k),div(cl,Q(2*n)),div(ch,Q(2*n)),C[k]);
 }else throw Error("leaf mode");
 }
}

function smallLeaf(t,l,h,C,mask,kind,P){
 if(t.length!==20||!t.slice(1).every(Number.isSafeInteger))throw Error("small data");
 let n=t[1],ip=t[2],mid=t[3];if(n<1||n>maxN||!P[ip]||(P[ip].mask&mask)!==mask)throw Error("small path");
 let [a,b,c]=P[ip].p,ix=(i,j)=>i===j?i:PH.findIndex(([x,y])=>x===Math.min(i,j)&&y===Math.max(i,j));
 let get=k=>{let[i,j]=PH[k];return arcRange(l,h,i,i===j?undefined:j)};
 proper(get(b),n,mid,0,C[b]);
 for(let z=0;z<2;z++){
  let i=z?c:a,k=ix(i,b),[mode,sk,sg,bn,bd,ck,q,j]=t.slice(4+8*z,12+8*z);
  if(kind===1&&k===missingIndex)throw Error("small missing cross");
  if(mode===0){if(sg!==0||bn!==0||bd!==1||j!==0)throw Error("ordinary dummy");proper(get(i),n,sk,0,C[i]);proper(get(k),n,ck,q,C[k]);continue}
  if(bd<=0||![1,-1].includes(sg))throw Error("small values");
  let D=Q(bn,bd),L=Q(1,3),al,ah,cl,ch;
  if(mode===1){
   if(q!==0||j!==0||cmp(D,Q(1,6))<0||cmp(D,L)>0)throw Error("forced beta");
   al=D;ah=L;cl=add(Q(ck),sub(Q(2,3),D));ch=add(Q(ck),add(L,D));
  }else if(mode===2){
   if(q<2||q>1000000||q%2||j!==0||cmp(D,zero)<0||cmp(D,L)>0)throw Error("even chain values");
   al=div(L,Q(q+1));ah=div(sub(L,D),Q(q));cl=sub(Q(ck),D);ch=add(Q(ck),D);
  }else if(mode===3){
   if(q<1||q>1000000||q%2!==1||j<1||j>1000000||cmp(D,zero)<=0||cmp(D,L)>=0)throw Error("odd chain values");
   al=div(add(mul(Q(j),L),D),Q(1n+BigInt(j)*BigInt(q)));
   ah=div(sub(mul(Q(j+1),L),D),Q(1n+BigInt(j+1)*BigInt(q)));
   if(cmp(al,div(L,Q(q+1)))<=0||cmp(ah,div(L,Q(q)))>=0)throw Error("odd strict cell");
   cl=sub(Q(ck),D);ch=add(Q(ck),D);
  }else throw Error("small mode");
  if(cmp(al,zero)<=0||cmp(al,ah)>0||cmp(ah,L)>0)throw Error("small self interval");
  let sl=sg===1?add(Q(sk),al):sub(Q(sk),ah),sh=sg===1?add(Q(sk),ah):sub(Q(sk),al);
  generalProper(get(i),div(sl,Q(n)),div(sh,Q(n)),C[i]);
  generalProper(get(k),div(cl,Q(2*n)),div(ch,Q(2*n)),C[k]);
 }
}
function checkDoubleTriangle(t,l,h,C,kind){
 if(!Array.isArray(t)||t[0]!==6||t.length!==18||!t.slice(1).every(Number.isSafeInteger))throw Error("double triangle fields");
 let[_,n,m,i,j,D]=t;if(n<1||n>maxN||D<=0||D>10**13||![m,i,j].every(k=>k>=0&&k<5)||new Set([m,i,j]).size!==3)throw Error("double triangle indices");
 const ki=(u,v)=>u===v?u:PH.findIndex(([a,b])=>a===Math.min(u,v)&&b===Math.max(u,v));
 let ks=[m,i,j,ki(i,m),ki(j,m),ki(i,j)],R=[];
 for(let z=0;z<6;z++){let k=ks[z],[u,v]=PH[k];if(kind===1&&k===missingIndex)throw Error("double triangle absent edge");let a=t[6+2*z],b=t[7+2*z];if(a<0||b<a||2*b>D)throw Error("double triangle physical angle");let L=Q(a,D),H=Q(b,D);generalProper(arcRange(l,h,u,u===v?undefined:v),L,H,C[k]);R.push([mul(Q(n),L),mul(Q(n),H)]);}
 const L=Q(1,3),T=Q(2,3),H=Q(1,2),fold=q=>q[0]>=0n?q[0]/q[1]:-((-q[0]+q[1]-1n)/q[1]);
 const intervalNeg=P=>[neg(P[1]),neg(P[0])],intervalAdd=(A,B)=>[add(A[0],B[0]),add(A[1],B[1])],intervalSub=(A,B)=>intervalAdd(A,intervalNeg(B)),intervalScale=(P,s)=>s>=0?P.map(x=>mul(Q(s),x)):intervalNeg(P.map(x=>mul(Q(-s),x)));
 const shiftedBand=(P,a,b)=>{if(cmp(a,b)>0)return null;let k=fold(sub(P[0],a)),Z=Q(k);if(cmp(P[0],add(Z,a))<0||cmp(P[1],add(Z,b))>0)return null;return P.map(x=>sub(x,Z))};
 const minq=(a,b)=>cmp(a,b)<=0?a:b,maxq=(a,b)=>cmp(a,b)>=0?a:b;
 if(!shiftedBand(R[0],L,T))throw Error("double triangle middle");
 for(let sgA of [1,-1])for(let sgB of [1,-1]){
 let dA=shiftedBand(intervalScale(R[3],2*sgA),L,H),dB=shiftedBand(intervalScale(R[4],2*sgB),L,H);if(!dA||!dB)continue;
 let bA=[sub(T,dA[1]),sub(T,dA[0])],bB=[sub(T,dB[1]),sub(T,dB[0])];
 const selfOk=(P,b)=>[1,-1].some(s=>shiftedBand(intervalScale(P,s),b[1],L)!==null);
 if(!selfOk(R[1],bA)||!selfOk(R[2],bB))continue;
 let gA=intervalScale(R[3],-sgA),gB=intervalScale(R[4],-sgB),diff=intervalSub(gB,gA),S=[intervalAdd(diff,R[5]),intervalSub(diff,R[5])];
 let J1=[bB[1],add(L,minq(zero,sub(bB[0],bA[1])))],J2=[add(T,maxq(zero,sub(bB[1],bA[0]))),sub(one,bA[1])];
 if(S.every(P=>[J1,J2].some(([a,b])=>shiftedBand(P,a,b)!==null)))return true;
 }
 throw Error("double triangle bands");
}

function checkCellTriangle(t,l,h,C,kind){
 if(kind!==2||t[0]!==9||!t.every(Number.isSafeInteger))throw Error("cell triangle kind/data");
 let n=t[1],M=t[2],ip=t[3],Tr=multiData().Tr;if(n<1||n>maxN||M<1||M>64||!Tr[ip]||t.length!==16+3*M)throw Error("cell triangle size");
 let N=3*M,p=Tr[ip],E=[[0,0],[1,1],[2,2],[0,1],[1,2],[0,2]],ix0=(i,j)=>i===j?i:PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),A=t.slice(16);
 if(A.some(a=>a<0||a>2))throw Error("cell hue");
 let mod=(x,q)=>((x%q)+q)%q,col=(i,k)=>mod(A[i*M+mod(k,M)]+Math.floor(k/M),3);
 for(let e=0;e<6;e++){
  let [i,j]=E[e],k=ix0(p[i],p[j]),[a,b]=PH[k],L=t[4+2*e],H=t[5+2*e];
  if(L<0||L>H||H-L>N||H>Math.ceil(n*N/2)+1)throw Error("cell offsets");
  generalProper(arcRange(l,h,a,a===b?undefined:b),Q(L,n*N),Q(H,n*N),C[k]);
  for(let x=0;x<M;x++)for(let d=L;d<=H;d++){
   if(col(i,x)===col(j,x+d))throw Error("cell positive shift");
   if(i!==j&&col(i,x)===col(j,x-d))throw Error("cell negative shift");
  }
 }
 return true;
}

const angleBracketD=10000000000,angleBracketCache=new Map(),corrExtremaCache=new Map();
function exactAngleBracket(z){
 if(cmp(z,zero)<0||cmp(z,one)>0)throw Error("squared sine outside domain");
 if(cmp(z,zero)===0)return [0,0];if(cmp(z,one)===0)return [angleBracketD/2,angleBracketD/2];
 let key=z.join("/");if(angleBracketCache.has(key))return angleBracketCache.get(key);
 let est=Math.asin(Math.sqrt(Math.max(0,Math.min(1,Number(z[0])/Number(z[1])))))/Math.PI*angleBracketD;
 let lo=Math.max(0,Math.floor(est)-3),hi=Math.min(angleBracketD/2,Math.ceil(est)+3),step=4;
 while(cmp(z,sineSquared(Q(lo,angleBracketD))[1])<0){lo=Math.max(0,lo-step);step*=2;}
 step=4;while(cmp(z,sineSquared(Q(hi,angleBracketD))[0])>0){hi=Math.min(angleBracketD/2,hi+step);step*=2;}
 let t=[lo,hi];angleBracketCache.set(key,t);return t;
}
function correlatedChordExtrema(l,h,m,i){
 let A=Math.max(scale/2,l[m]),B=h[m],R=Math.max(scale/2,l[i]),S=h[i],key=[A,B,R,S].join(",");
 if(corrExtremaCache.has(key))return corrExtremaCache.get(key);
 if(A>B||R>S)throw Error("radius rectangle empty");
 const zz=x=>BigInt(x),rad2=x=>zz(x)**2n,vertices=[],seen=new Set();
 function vertex(a,s){if(a<A||a>B||s<R||s>S||Math.abs(a-s)>scale)return;let k=a+","+s;if(!seen.has(k)){seen.add(k);vertices.push([a,s]);}}
 for(let a of [A,B]){for(let s of [R,S])vertex(a,s);
  vertex(a,a-scale);vertex(a,a+scale);}
 for(let s of [R,S]){vertex(s-scale,s);vertex(s+scale,s);}
 if(!vertices.length)throw Error("empty chord rectangle");
 function alpha(s){return exactAngleBracket(Q(S2,4n*rad2(s)));}
 let P=[Infinity,-Infinity],M=[Infinity,-Infinity],detail={vertices:vertices.length,alphaPeak:0,sumPeak:0,tangent:0};
 for(let [a,s] of vertices){let z=Q(S2-(zz(a)-zz(s))**2n,4n*zz(a)*zz(s)),d=exactAngleBracket(z),u=alpha(s);
  P[0]=Math.min(P[0],2*d[0]+u[0]);P[1]=Math.max(P[1],2*d[1]+u[1]);
  M[0]=Math.min(M[0],2*d[0]-u[1]);M[1]=Math.max(M[1],2*d[1]-u[0]);}
 for(let a of [A,B]){
  if(a>=R&&a<=S){M[1]=Math.max(M[1],alpha(a)[1]);detail.alphaPeak++;}
  let s2=rad2(a)-2n*S2;
  if(s2>=rad2(R)&&s2<=rad2(S)){P[1]=Math.max(P[1],exactAngleBracket(Q(9n*S2,4n*rad2(a)))[1]);detail.sumPeak++;}
 }
 for(let s of [R,S]){
  let a2=rad2(s)-S2;if(a2>=rad2(A)&&a2<=rad2(B)){let d=exactAngleBracket(Q(S2,rad2(s))),u=alpha(s);
    P[1]=Math.max(P[1],d[1]+u[1]);M[1]=Math.max(M[1],d[1]-u[0]);detail.tangent++;}
 }
 let out={plus:P.map(x=>Q(x,angleBracketD)),minus:M.map(x=>Q(x,angleBracketD)),detail};
 corrExtremaCache.set(key,out);return out;
}
function checkCorrelatedForcePair(l,h,C,m,i,n,sk,sg,ck){
 if(![m,i,n,sk,sg,ck].every(Number.isSafeInteger)||n<1||n>maxN||![1,-1].includes(sg))throw Error("correlated branch fields");
 let k=PH.findIndex(([u,v])=>u===Math.min(m,i)&&v===Math.max(m,i)),L=Q(1,3),T=Q(2,3);
 let sl=sg===1?add(Q(sk),Q(1,6)):sub(Q(sk),L),sh=sg===1?add(Q(sk),L):sub(Q(sk),Q(1,6));
 generalProper(arcRange(l,h,i),div(sl,Q(n)),div(sh,Q(n)),C[i]);
 generalProper(arcRange(l,h,m,i),div(add(Q(ck),L),Q(2*n)),div(add(Q(ck),T),Q(2*n)),C[k]);
 let W=correlatedChordExtrema(l,h,m,i),P=W.plus.slice(),M=W.minus.slice(),I=C[i],J=C[k];
 const maxq=(a,b)=>cmp(a,b)>=0?a:b,minq=(a,b)=>cmp(a,b)<=0?a:b;
 P[0]=maxq(P[0],add(mul(Q(2),J[0]),I[0]));P[1]=minq(P[1],add(mul(Q(2),J[1]),I[1]));
 M[0]=maxq(M[0],sub(mul(Q(2),J[0]),I[1]));M[1]=minq(M[1],sub(mul(Q(2),J[1]),I[0]));
 if(sg===1){if(cmp(mul(Q(n),P[0]),add(Q(sk+ck),T))<0||cmp(mul(Q(n),M[1]),add(Q(ck-sk),L))>0)throw Error("correlated positive forced inequalities");}
 else{if(cmp(mul(Q(n),M[0]),add(Q(ck-sk),T))<0||cmp(mul(Q(n),P[1]),add(Q(sk+ck),L))>0)throw Error("correlated negative forced inequalities");}
 return true;
}


function checkCorrelatedDoubleTriangle(t,l,h,C,kind){
 if(!Array.isArray(t)||t[0]!==24||t.length!==18||!t.slice(1).every(Number.isSafeInteger))throw Error("double triangle fields");
 let[_,n,m,i,j,D]=t;if(n<1||n>maxN||D<=0||D>10**13||![m,i,j].every(k=>k>=0&&k<5)||new Set([m,i,j]).size!==3)throw Error("double triangle indices");
 const ki=(u,v)=>u===v?u:PH.findIndex(([a,b])=>a===Math.min(u,v)&&b===Math.max(u,v));
 let ks=[m,i,j,ki(i,m),ki(j,m),ki(i,j)],R=[];
 for(let z=0;z<6;z++){let k=ks[z],[u,v]=PH[k];if(kind===1&&k===missingIndex)throw Error("double triangle absent edge");let a=t[6+2*z],b=t[7+2*z];if(a<0||b<a||2*b>D)throw Error("double triangle physical angle");let L=Q(a,D),H=Q(b,D);generalProper(arcRange(l,h,u,u===v?undefined:v),L,H,C[k]);R.push([mul(Q(n),L),mul(Q(n),H)]);}
 const L=Q(1,3),T=Q(2,3),H=Q(1,2),fold=q=>q[0]>=0n?q[0]/q[1]:-((-q[0]+q[1]-1n)/q[1]);
 const intervalNeg=P=>[neg(P[1]),neg(P[0])],intervalAdd=(A,B)=>[add(A[0],B[0]),add(A[1],B[1])],intervalSub=(A,B)=>intervalAdd(A,intervalNeg(B)),intervalScale=(P,s)=>s>=0?P.map(x=>mul(Q(s),x)):intervalNeg(P.map(x=>mul(Q(-s),x)));
 const shiftedBand=(P,a,b)=>{if(cmp(a,b)>0)return null;let k=fold(sub(P[0],a)),Z=Q(k);if(cmp(P[0],add(Z,a))<0||cmp(P[1],add(Z,b))>0)return null;return P.map(x=>sub(x,Z))};
 const minq=(a,b)=>cmp(a,b)<=0?a:b,maxq=(a,b)=>cmp(a,b)>=0?a:b;
 if(!shiftedBand(R[0],L,T))throw Error("double triangle middle");
 for(let sgA of [1,-1])for(let sgB of [1,-1]){
 let dA=shiftedBand(intervalScale(R[3],2*sgA),L,H),dB=shiftedBand(intervalScale(R[4],2*sgB),L,H);if(!dA||!dB)continue;
 let bA=[sub(T,dA[1]),sub(T,dA[0])],bB=[sub(T,dB[1]),sub(T,dB[0])];
 const selfOk=(P,X,sgCross,ii)=>[1,-1].some(s=>{
   let W=intervalScale(P,s),Z=intervalScale(X,2*sgCross);
   if(!shiftedBand(W,Q(1,6),L))return false;
   let sk=Number(fold(sub(W[0],Q(1,6))))*s,kc=Number(fold(sub(Z[0],L))),ck=sgCross===1?kc:-kc-1;
   try{checkCorrelatedForcePair(l,h,C,m,ii,n,sk,s,ck);return true}catch(e){return false}
 });
 if(!selfOk(R[1],R[3],sgA,i)||!selfOk(R[2],R[4],sgB,j))continue;
 let gA=intervalScale(R[3],-sgA),gB=intervalScale(R[4],-sgB),diff=intervalSub(gB,gA),S=[intervalAdd(diff,R[5]),intervalSub(diff,R[5])];
 let J1=[bB[1],add(L,minq(zero,sub(bB[0],bA[1])))],J2=[add(T,maxq(zero,sub(bB[1],bA[0]))),sub(one,bA[1])];
 if(S.every(P=>[J1,J2].some(([a,b])=>shiftedBand(P,a,b)!==null)))return true;
 }
 throw Error("double triangle bands");
}
function checkLinearGapDoubleTriangle(t,l,h,C,kind){
 if(!Array.isArray(t)||t[0]!==25||t.length!==18||!t.slice(1).every(Number.isSafeInteger))throw Error("double triangle fields");
 let[_,n,m,i,j,D]=t;if(n<1||n>maxN||D<=0||D>10**13||![m,i,j].every(k=>k>=0&&k<5)||new Set([m,i,j]).size!==3)throw Error("double triangle indices");
 const ki=(u,v)=>u===v?u:PH.findIndex(([a,b])=>a===Math.min(u,v)&&b===Math.max(u,v));
 let ks=[m,i,j,ki(i,m),ki(j,m),ki(i,j)],R=[];
 for(let z=0;z<6;z++){let k=ks[z],[u,v]=PH[k];if(kind===1&&k===missingIndex)throw Error("double triangle absent edge");let a=t[6+2*z],b=t[7+2*z];if(a<0||b<a||2*b>D)throw Error("double triangle physical angle");let L=Q(a,D),H=Q(b,D);generalProper(arcRange(l,h,u,u===v?undefined:v),L,H,C[k]);R.push([mul(Q(n),L),mul(Q(n),H)]);}
 const L=Q(1,3),T=Q(2,3),H=Q(1,2),fold=q=>q[0]>=0n?q[0]/q[1]:-((-q[0]+q[1]-1n)/q[1]);
 const intervalNeg=P=>[neg(P[1]),neg(P[0])],intervalAdd=(A,B)=>[add(A[0],B[0]),add(A[1],B[1])],intervalSub=(A,B)=>intervalAdd(A,intervalNeg(B)),intervalScale=(P,s)=>s>=0?P.map(x=>mul(Q(s),x)):intervalNeg(P.map(x=>mul(Q(-s),x)));
 const shiftedBand=(P,a,b)=>{if(cmp(a,b)>0)return null;let k=fold(sub(P[0],a)),Z=Q(k);if(cmp(P[0],add(Z,a))<0||cmp(P[1],add(Z,b))>0)return null;return P.map(x=>sub(x,Z))};
 const minq=(a,b)=>cmp(a,b)<=0?a:b,maxq=(a,b)=>cmp(a,b)>=0?a:b;
 if(!shiftedBand(R[0],L,T))throw Error("double triangle middle");
 for(let sgA of [1,-1])for(let sgB of [1,-1]){
 let dA=shiftedBand(intervalScale(R[3],2*sgA),L,H),dB=shiftedBand(intervalScale(R[4],2*sgB),L,H);if(!dA||!dB)continue;
 let bA=[sub(T,dA[1]),sub(T,dA[0])],bB=[sub(T,dB[1]),sub(T,dB[0])];
 const selfOk=(P,X,sgCross,ii)=>[1,-1].some(s=>{
   let W=intervalScale(P,s),Z=intervalScale(X,2*sgCross);
   if(!shiftedBand(W,Q(1,6),L))return false;
   let sk=Number(fold(sub(W[0],Q(1,6))))*s,kc=Number(fold(sub(Z[0],L))),ck=sgCross===1?kc:-kc-1;
   try{checkCorrelatedForcePair(l,h,C,m,ii,n,sk,s,ck);return true}catch(e){return false}
 });
 if(!selfOk(R[1],R[3],sgA,i)||!selfOk(R[2],R[4],sgB,j))continue;
 let A=intervalScale(R[3],sgA),B=intervalScale(R[4],sgB),ka=Q(fold(sub(intervalScale(A,2)[0],L))),kb=Q(fold(sub(intervalScale(B,2)[0],L)));
 const translate=(P,q)=>P.map(x=>add(x,q));
 const checkShift=ep=>{
 let P=intervalScale(R[5],ep),U=intervalAdd(P,A),V=intervalSub(P,A);
 let S=intervalSub(U,B),SB=translate(intervalAdd(U,B),neg(kb)),SAB=translate(intervalAdd(V,B),sub(ka,kb)),SA=translate(intervalSub(V,B),ka);
 let k=Q(fold(S[0])),L0=add(k,L),T0=add(k,T);
 return (cmp(SB[0],T0)>=0&&cmp(S[1],L0)<=0&&cmp(SAB[1],L0)<=0)
     || (cmp(S[0],T0)>=0&&cmp(SAB[0],T0)>=0&&cmp(SA[1],L0)<=0);
 };
 if(checkShift(1)&&checkShift(-1))return true;
 }
 throw Error("double triangle bands");
}
/* Local positive triangle, with joint gradient bounds in self-angle variables. */
const AGU=10000000000n,AMIN=(a,b)=>a<b?a:b,AMAX=(a,b)=>a>b?a:b,AFLO=(a,b)=>{if(b<=0n)throw Error("bad divisor");return a>=0n?a/b:-((-a+b-1n)/b)},ACE=(a,b)=>-AFLO(-a,b);
const aK=x=>[BigInt(x)*AGU,BigInt(x)*AGU],aNeg=a=>[-a[1],-a[0]],aAdd=(a,b)=>[a[0]+b[0],a[1]+b[1]],aSub=(a,b)=>aAdd(a,aNeg(b)),aInt=(a,v)=>v>=0?a.map(x=>x*BigInt(v)):aNeg(a.map(x=>x*BigInt(-v)));
function aMul(a,b){let u=a[0]*b[0],v=a[0]*b[1],w=a[1]*b[0],x=a[1]*b[1];return[AFLO(AMIN(AMIN(u,v),AMIN(w,x)),AGU),ACE(AMAX(AMAX(u,v),AMAX(w,x)),AGU)]}
function aSqr(a){let e=aMul(a,a);if(a[0]<0n&&a[1]>0n)e[0]=0n;return e}
function aDiv(a,b){if(b[0]<=0n)throw Error("derivative divisor");return aMul(a,[AFLO(AGU*AGU,b[1]),ACE(AGU*AGU,b[0])])}
function aSqrt(a){if(a[0]<0n)throw Error("derivative sqrt");return[isqrt(a[0]*AGU),1n+isqrt(a[1]*AGU)]}
function aggModel(l,h,C){let D=AGU,p=l.map((z,i)=>Math.floor((z+h[i])/2)),boxes=l.map((x,i)=>[AFLO(BigInt(l[i])*D,sc),ACE(BigInt(h[i])*D,sc)]),G=[],base=[],der=[],ix=(i,j)=>i===j?i:PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
 for(let k=0;k<15;k++){try{let [i,j]=PH[k],g=arcRange(l,h,i,i===j?undefined:j),b=arcRange(p,p,i,i===j?undefined:j);
 if(!g||!b)throw Error("no triangle crossing in local chart");
 let gl=AMAX(BigInt(exactAngleBracket(g[0])[0]),AFLO(C[k][0][0]*D,C[k][0][1])),gh=AMIN(BigInt(exactAngleBracket(g[1])[1]),ACE(C[k][1][0]*D,C[k][1][1]));if(gl>gh)throw Error("inconsistent envelope");G.push([gl,gh]);base.push([BigInt(exactAngleBracket(b[0])[0]),BigInt(exactAngleBracket(b[1])[1])]);let A=Array.from({length:5},()=>aK(0));
 if(i===j){A[i]=aK(1)}else{let r=boxes[i],s=boxes[j],r2=aSqr(r),s2=aSqr(s),xy=aMul(r,s);let gs=[AFLO(g[0][0]*D,g[0][1]),ACE(g[1][0]*D,g[1][1])],v=aSub(aK(1),aInt(gs,2)),den=aInt(aMul(xy,aSqrt(aSub(aK(1),aSqr(v)))),4);A[i]=aDiv(aMul(aSub(aAdd(r2,aK(1)),s2),aSqrt(aSub(aInt(r2,4),aK(1)))),den);A[j]=aDiv(aMul(aSub(aAdd(s2,aK(1)),r2),aSqrt(aSub(aInt(s2,4),aK(1)))),den)}
 der.push(A)}catch(e){if(k<5)throw e;G.length=k+1;base.length=k+1;der.length=k+1;G[k]=null;base[k]=null;der[k]=null}}
 let delta=G.slice(0,5).map((q,i)=>aSub(q,base[i])),cache=new Map();
 function comb(term){let key=term.flat().join(",");if(cache.has(key))return cache.get(key);let nm=aK(0),bb=aK(0),ff=Array.from({length:5},()=>aK(0));for(let [k,n] of term){nm=aAdd(nm,aInt(G[k],n));bb=aAdd(bb,aInt(base[k],n));for(let i=0;i<5;i++)ff[i]=aAdd(ff[i],aInt(der[k][i],n))}for(let i=0;i<5;i++)bb=aAdd(bb,aMul(ff[i],delta[i]));let z=[AMAX(nm[0],bb[0]),AMIN(nm[1],bb[1])];if(z[0]>z[1])throw Error("bad linear envelope");cache.set(key,z);return z}
 return {G,base,delta,der,comb,ix,C}}
function aggCheck(A,n,m,i,j){if(!Number.isSafeInteger(n)||n<1||n>maxN||[m,i,j].some(k=>!Number.isInteger(k)||k<0||k>=5)||new Set([m,i,j]).size!==3)return false;
 let bign=BigInt(n),D=AGU,L=2,H=3,T=4;
 function band(ts,a,b){let [lo,hi]=A.comb(ts),q=AFLO(lo*bign*6n-BigInt(a)*D,6n*D);return hi*bign*6n<=(6n*q+BigInt(b))*D?q:null}
 function bound(ts,k,fr,sg){let z=A.comb(ts);return sg>0?6n*bign*z[0]>=(6n*k+BigInt(fr))*D:6n*bign*z[1]<=(6n*k+BigInt(fr))*D}
 if(band([[m,1]],L,T)===null)return false;let xa=A.ix(m,i),xb=A.ix(m,j),xy=A.ix(i,j);if(!A.G[xa]||!A.G[xb]||!A.G[xy])return false;
 for(let sa of[1,-1])for(let sb of[1,-1]){let ka=band([[xa,2*sa]],L,H),kb=band([[xb,2*sb]],L,H);if(ka===null||kb===null)continue;
 function selfOk(ik,xk,sg,kk){for(let si of[1,-1]){let ku=band([[ik,si]],1,L);if(ku!==null&&bound([[ik,si],[xk,2*sg]],ku+kk,T,1))return true}return false}
 if(!selfOk(i,xa,sa,ka)||!selfOk(j,xb,sb,kb))continue;
 function checking(ep){let S=[[xy,ep],[xa,sa],[xb,-sb]],SB=[[xy,ep],[xa,sa],[xb,sb]],SAB=[[xy,ep],[xa,-sa],[xb,sb]],SA=[[xy,ep],[xa,-sa],[xb,-sb]];
 let [a,b]=A.comb(S),q=AFLO(a*bign,D);return (bound(SB,q+kb,T,1)&&bound(S,q,L,-1)&&bound(SAB,q-ka+kb,L,-1))||(bound(S,q,T,1)&&bound(SAB,q-ka+kb,T,1)&&bound(SA,q-ka,L,-1))}
 if(checking(1)&&checking(-1))return true}return false}
function aggFind(l,h,C,end=55,start=1){
 let A;try{A=aggModel(l,h,C)}catch(e){return null}let NN=A.G.map(z=>z?z.map(x=>Number(x)/1e10):null),bd=(w,a,b)=>Math.floor(w[0]-a+1e-8)+b+1e-8>=w[1];for(let n=start;n<=end;n++){
 let P=NN.map(z=>z?z.map(x=>x*n):null);for(let [p,v,w] of multiDataFixedTr){for(let [m,i,j] of[[p,v,w],[v,p,w],[w,p,v]]){let ids=[m,i,j,A.ix(m,i),A.ix(m,j)];if(!P[A.ix(i,j)]||!P[ids[3]]||!P[ids[4]]||!bd(P[m],1/3,2/3))continue;if(![i,j].every(k=>[1,-1].some(s=>bd(s>0?P[k]:[-P[k][1],-P[k][0]],1/6,1/3))))continue;if(!ids.slice(3).every(k=>[1,-1].some(s=>bd(s>0?P[k].map(x=>2*x):[-2*P[k][1],-2*P[k][0]],1/3,1/2))))continue;if(aggCheck(A,n,m,i,j))return [28,n,m,i,j]}}}return null}
const multiDataFixedTr=multiData().Tr;

function jBand(A,n,terms,a,b,den=6){let z=A.comb(terms),d=BigInt(den),nn=BigInt(n),k=AFLO(z[0]*nn*d-BigInt(a)*AGU,d*AGU);if(z[1]*nn*d<=(d*k+BigInt(b))*AGU)return k;if(terms.length!==1)return null;
 let [i,v]=terms[0],ck=A.C[i],vl=BigInt(v),L=vl>=0n?ck[0]:ck[1],H=vl>=0n?ck[1]:ck[0];for(let j of [k,k+1n]){let lb=d*j+BigInt(a),ub=d*j+BigInt(b);if((z[0]*nn*d>=lb*AGU||L[0]*vl*nn*d>=lb*L[1])&&(z[1]*nn*d<=ub*AGU||H[0]*vl*nn*d<=ub*H[1]))return j}return null}
const signedRows=new Set;
function normRow(coeff,constant){let g=0n,gg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};let ar=[...coeff,constant];for(let v of ar)g=gg(g,v);if(!g)return null;return ar.map(x=>String(x/g)).join(',')}
function testGuards(n,terms,k,num,den,sg){if(!signedRows.size)return false;let a=Array(15).fill(0n),d=BigInt(den),s=BigInt(sg),c=-s*(d*BigInt(k)+BigInt(num));for(let [i,v]of terms)a[i]+=s*BigInt(n)*d*BigInt(v);return signedRows.has(normRow(a,c))}
function guardKey(row,dir){if(!Array.isArray(row)||row.length!==16||!row.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=1000000)||!row.slice(0,15).some(x=>x!==0))throw Error("invalid signed geometric guard");let a=row.map(x=>BigInt(dir*x));return normRow(a.slice(0,15),a[15])}
function withG(row,d,fn){let k=guardKey(row,d),had=signedRows.has(k);signedRows.add(k);try{return fn()}finally{if(!had)signedRows.delete(k)}}
function jI(A,n,terms,k,num,den,sg,strict=false){let z=A.comb(terms),nn=BigInt(n),d=BigInt(den),rhs=(d*BigInt(k)+BigInt(num))*AGU;let v=sg>0?z[0]*nn*d-rhs:rhs-z[1]*nn*d;if(strict?v>0n:v>=0n)return true;if(!strict&&testGuards(n,terms,k,num,den,sg))return true;if(terms.length===1){let [i,c]=terms[0],f=sg*c>=0?A.C[i][0]:A.C[i][1],v0=BigInt(sg)*(f[0]*BigInt(c)*nn*d-f[1]*(BigInt(k)*d+BigInt(num)));if(strict?v0>0n:v0>=0n)return true}return false}
function jointArm(A,n,i,k,token){if(!Array.isArray(token)||!token.every(Number.isSafeInteger)||!A.G[i]||!A.G[k])return false;
 let mode=token[0];if(mode===0){return token.length===1&&jBand(A,n,[[i,1]],2,4)!==null&&([ [2,4],[-1,1] ].some(([a,b])=>jBand(A,n,[[k,1]],a,b)!==null))}
 if(mode===1){if(token.length!==1)return false;const kc=jBand(A,n,[[k,2]],2,4);if(kc!==null)for(let sg of[1,-1]){let ka=jBand(A,n,[[i,sg]],1,2);if(ka!==null&&jI(A,n,[[i,sg],[k,2]],ka+kc,2,3,1)&&jI(A,n,[[i,sg],[k,-2]],ka-kc,-1,3,1))return true}for(let sg of [1,-1])for(let sc0 of [1,-1]){let a=jBand(A,n,[[i,sg]],1,2),c=jBand(A,n,[[k,2*sc0]],2,3);if(a!==null&&c!==null&&jI(A,n,[[i,sg],[k,2*sc0]],a+c,2,3,1))return true}return false}
 if(mode!==2&&mode!==3)return false;let q=token[1],j=token[2];if(mode===2&&(token.length!==2||q<2||q%2!==0||q>1e6))return false;if(mode===3&&(token.length!==3||q<1||q%2!==1||q>1e6||j<1||j>1e6))return false;
 let kc=jBand(A,n,[[k,2]],-2,2);if(kc===null)return false;for(let sg of [1,-1]){let ka=jBand(A,n,[[i,sg]],0,2);if(ka===null)continue;if(mode===2){if(!jI(A,n,[[i,(q+1)*sg]],BigInt(q+1)*ka,1,3,1))continue;
 if([1,-1].every(e=>jI(A,n,[[i,sg*q],[k,2*e]],BigInt(q)*ka+BigInt(e)*kc,1,3,-1)))return true}else{let f=1+j*q,g=1+(j+1)*q,kf=BigInt(f)*ka,kg=BigInt(g)*ka;if(!jI(A,n,[[i,sg*f]],kf,j,3,1,true)||!jI(A,n,[[i,sg*g]],kg,j+1,3,-1,true))continue;
 if([1,-1].every(e=>jI(A,n,[[i,sg*f],[k,-2*e]],kf-BigInt(e)*kc,j,3,1)&&jI(A,n,[[i,sg*g],[k,2*e]],kg+BigInt(e)*kc,j+1,3,-1)))return true}}
 return false}
function checkJointPaths(t,l,h,C,mask,kind){if(t[0]!==29||t.length<=1||kind!==2||!Number.isSafeInteger(mask)||mask<1)throw Error("joint-path scope");
 const A=aggModel(l,h,C),{P}=multiData();let covered=0;for(let w of t.slice(1)){if(!Array.isArray(w)||w.length!==4)throw Error("path fields");let [n,ip,wa,wb]=w;if(!Number.isSafeInteger(n)||n<1||n>maxN||!Number.isSafeInteger(ip)||!P[ip])throw Error("path integers");
 let [i,m,j]=P[ip].p,ki=A.ix(m,i),kj=A.ix(m,j);if(jBand(A,n,[[m,1]],2,4)===null||!jointArm(A,n,i,ki,wa)||!jointArm(A,n,j,kj,wb))throw Error("invalid joint path");covered|=(P[ip].mask&mask)}
 if((covered&mask)!==mask)throw Error("path mask incomplete");return true}
const jFixedP=multiData().P;

function canonLin(terms,c0,den,n){const a=Array(15).fill(0n);for(let [ix,k] of terms)a[ix]+=BigInt(n)*BigInt(den)*BigInt(k);let key=normRow(a,BigInt(c0)*(-1n));if(!key)return Array(16).fill(0);let ar=key.split(',').map(Number);return ar.every(x=>Number.isSafeInteger(x)&&Math.abs(x)<=1000000)?ar:null}
function Srows(w){if(!Array.isArray(w)||w.length!==6)return null;let [n,ip,mid,aa,bb,sgn]=w;
 if(sgn!==0||!Number.isSafeInteger(n)||n<1||n>maxN||!Number.isSafeInteger(mid)||Math.abs(mid)>maxN||!Number.isSafeInteger(ip)||!jFixedP[ip])return null;let [a,m,b]=jFixedP[ip].p,rows=[],ix=(i,j)=>PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
 const add=(terms,c0,den=6,strict=false)=>{let r=canonLin(terms,c0,den,n);if(!r)throw 1;rows.push({r,strict})},band=(k,p,l,h,d=6)=>{add([[k,p]],l,d);add([[k,-p]],-h,d)};
 try{band(m,1,6*mid+2,6*mid+4);for(let [i,z]of [[a,aa],[b,bb]]){if(!Array.isArray(z)||z.length!==6||!z.every(Number.isSafeInteger)||z.some(k=>Math.abs(k)>1000000))return null;let [md,sk,s,ck,q,j]=z,ki=ix(m,i),sa=s*sk;
 if(md===0){if(s!==0||j!==0||![0,1].includes(q))return null;band(i,1,6*sk+2,6*sk+4);band(ki,1,6*ck+(q?-1:2),6*ck+(q?1:4));continue}
 if(![1,-1].includes(s))return null;
 if(md===1){if(q!==0||j!==0)return null;band(i,s,6*sa+1,6*sa+2);add([[i,s],[ki,2]],3*(sa+ck)+2,3);add([[i,s],[ki,-2]],3*(sa-ck)-1,3);continue}
 if(md===2){if(q<2||q%2!==0||j!==0)return null;band(i,s,6*sa,6*sa+2);add([[i,(q+1)*s]],3*(q+1)*sa+1,3);for(let d of [1,-1])add([[i,-q*s],[ki,-2*d]],-3*(q*sa+d*ck)-1,3);continue}
 if(md===3){if(q<1||q%2!==1||j<1||q*j>1000000)return null;let f=1+j*q,g=1+(j+1)*q;band(i,s,6*sa,6*sa+2);add([[i,s*f]],3*sa*f+j,3,true);add([[i,-s*g]],-3*sa*g-(j+1),3,true);for(let d of [1,-1]){add([[i,s*f],[ki,-2*d]],3*(sa*f-d*ck)+j,3);add([[i,-s*g],[ki,-2*d]],-3*(sa*g+d*ck)-(j+1),3)}continue}
 return null}}catch(e){return null}return rows}
function rowBound(A,r){let tr=[],c=BigInt(r[15]);for(let i=0;i<15;i++)if(r[i]){if(!A.G[i])return null;tr.push([i,r[i]])}
 if(!tr.length)return[c*AGU,c*AGU];let v=A.comb(tr),bb=[v[0]+c*AGU,v[1]+c*AGU];
 let low=Q(r[15]),hi=Q(r[15]);for(let [i,cf]of tr){low=add(low,mul(Q(cf),A.C[i][cf>=0?0:1]));hi=add(hi,mul(Q(cf),A.C[i][cf>=0?1:0]))}bb[0]=AMAX(bb[0],AFLO(low[0]*AGU,low[1]));bb[1]=AMIN(bb[1],ACE(hi[0]*AGU,hi[1]));return bb}
function check32(t,l,h,C,mask){let A=aggModel(l,h,C),covered=0;for(let w of t.slice(1)){let rr=Srows(w);if(!rr)throw Error("malformed signed path leaf");for(let {r,strict}of rr){let b=rowBound(A,r),key=r.join(",");if(!b||!(strict?b[0]>0n:b[0]>=0n||signedRows.has(key)))throw Error("missing path halfspace: "+key)}covered|=jFixedP[w[1]].mask&mask}if((covered&mask)!==mask)throw Error("signed path not covered")}
function pathCandidate(A,n,i,k){if(!A.G[k])return null;for(let t of[[0],[1]])if(jointArm(A,n,i,k,t))return t;
 let [x,y]=A.G[i].map(q=>Number(q)*n/1e10),z=(x+y)/2,mid=Math.abs(z-Math.round(z));if(mid<=0||mid>1/3+.00000001)return null;let q0=Math.floor((1/3)/mid);
 for(let q=Math.max(1,q0-1);q<=Math.min(1e6,q0+1);q++){if(q%2===0){let t=[2,q];if(jointArm(A,n,i,k,t))return t}else{let e=1/3-q*mid;if(e<=0)continue;let j0=Math.floor(mid/e);for(let j=Math.max(1,j0-1);j<=Math.min(1e6,j0+1);j++){let t=[3,q,j];if(jointArm(A,n,i,k,t))return t}}}return null}
function jointFind(l,h,C,mn=32,mask=1048575,part=false){let A;try{A=aggModel(l,h,C)}catch(e){return null}let covered=0,steps=[];
 for(let n=1;n<=mn;n++)for(let m=0;m<5;m++){if(jBand(A,n,[[m,1]],2,4)===null)continue;let ws=Array(5).fill(null);for(let i=0;i<5;i++)if(i!==m)ws[i]=pathCandidate(A,n,i,A.ix(i,m));
 for(let [ip,path] of jFixedP.entries()){let [i,mi,j]=path.p;if(mi!==m||!ws[i]||!ws[j]||!(path.mask&mask&~covered))continue;covered|=(path.mask&mask);steps.push([n,ip,ws[i],ws[j]]);if(covered===mask)return part?{covered,t:[29,...steps]}:[29,...steps]}}return part?{covered,t:steps.length?[29,...steps]:null}:null}

// Complete normalized five-ring cone, applied only with explicit physical guard.
const c5Lo=[507680000000,777860000000,777860000000,1461900000000,1461900000000],c5Hi=[507750000000,778070000000,778070000000,1462150000000,1462150000000],c5F=[[[-1,1],[0,1],[1,1],[0,1],[0,1]],[[1,1],[0,1],[0,1],[0,1],[0,1]],[[-1,1],[0,1],[0,1],[0,1],[1,1]],[[-1,-1],[0,1],[0,1],[0,1],[0,1]]];
const CC=(()=>{let z=aggModel(c5Lo,c5Hi,initC()),v=multiData();for(let i=0;i<5;i++){let q=Q([4,2,2,1,1][i],9);if(sinBoundRadius(q,false)<c5Lo[i]||sinBoundRadius(q,true)>c5Hi[i])throw Error('base outside cylinder')}return {PH,P:v.P,Tr:v.Tr,der:z.der.map(r=>r.map(v=>v.map(String)))}})();
const CB18=[8,4,4,2,2,5,5,1,1,4,2,2,2,2,2],ixF=(i,j)=>i===j?i:PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
function cgClip(R){let x=R.map(z=>z.slice());for(let [i,j] of [[1,2],[3,4]]){x[i][1]=Math.min(x[i][1],x[j][1]);x[j][0]=Math.max(x[j][0],x[i][0]);if(x[i][1]<x[i][0]||x[j][1]<x[j][0])return null}return x}

function rowF(i){let q=Array(16).fill(0);q[i]=3;q[PH.findIndex(([a,b])=>a===0&&b===i)]=-6;q[15]=1;return q}
const VD=1n<<40n,WINDTIME_DEN=10000n,Vden=AGU*VD,bd18=CB18.map(BigInt),derI=CC.der.map(z=>z.map(v=>v.map(BigInt)));
function makeExact(R){let V=R.map(q=>q.map(x=>{let n=x*Number(VD);if(!Number.isSafeInteger(n))throw Error("direction dyadic");return BigInt(n)})),mi=(a,b)=>a<=b?a:b,ma=(a,b)=>a>=b?a:b;
 function corners(i,j){let[a,b]=V[i],[c,d]=V[j];return[[a,c],[a,d],[b,c],[b,d],[ma(a,c),ma(a,c)],[mi(b,d),mi(b,d)]].filter(([v,w])=>v>=a&&v<=b&&w>=c&&w<=d&&v<=w)}
 let pp=[corners(1,2),corners(3,4)],cache=new Map();
 function form(row){let kk=row.join(",");if(cache.has(kk))return cache.get(kk);let base=0n,gg=Array.from({length:5},()=>[0n,0n]);for(let k=0;k<15;k++)if(row[k]){let u=BigInt(row[k]);base+=u*bd18[k];for(let i=0;i<5;i++){gg[i][0]+=u*derI[k][i][u>0?0:1];gg[i][1]+=u*derI[k][i][u>0?1:0]}}
 let z=V[0].flatMap(a=>gg[0].map(b=>a*b)),min=z.reduce(mi),max=z.reduce(ma);for(let j=0;j<2;j++){let i=1+2*j;min+=pp[j].map(([x,y])=>gg[i][0]*x+gg[i+1][0]*y).reduce(mi);max+=pp[j].map(([x,y])=>gg[i][1]*x+gg[i+1][1]*y).reduce(ma)}let v=[base,min,max];cache.set(kk,v);return v}
 function bound(r,j,row,strict=false){let [base,l,h]=form(row),jj=BigInt(j),b=BigInt(r)*base+18n*BigInt(row[15]),v=b*Vden*WINDTIME_DEN-18n*h*(h>=0n?jj+9n:jj-9n);if(strict?v>0n:v>=0n)return true;if(!strict&&b===0n&&signedRows.size){let rr=row.slice(0,15).map(v=>18n*BigInt(v));if(signedRows.has(normRow(rr,-base)))return true}return false}
 function Band(r,j,i,a,b,den){let s=Array(16).fill(0);s[i]=1;let B=form(s),center=r*Number(B[0])/18-j/10000*(Number(B[1])+Number(B[2]))/(2*Number(Vden));let mid=Math.floor(center-a/den);for(let q=mid-1;q<=mid+1;q++){s.fill(0);s[i]=den;s[15]=-den*q-a;let t=s.map(x=>-x);t[15]=den*q+b;if(bound(r,j,s)&&bound(r,j,t))return true}return false}
 return {bound,Band}}
function certCone5(R,t,mask){const A=makeExact(R);let checked=0;function use(r,j){if(!Number.isSafeInteger(r)||r<0||r>17||!Number.isSafeInteger(j)||j<10||j>1000000)throw Error("unverified lift time");}
 if(t[0]===42){if(t.length!==6)throw Error('triangle length');let [_,r,j,i,k,l]=t;use(r,j);if(new Set([i,k,l]).size!==3||![i,k,l].every(i=>Number.isInteger(i)&&i>=0&&i<5&&A.Band(r,j,i,1,2,3)))return false;let f=0;for(let x of [ixF(i,k),ixF(k,l),ixF(l,i)]){if(A.Band(r,j,x,1,2,3))continue;if(!A.Band(r,j,x,-1,1,6))return false;f++}return !(f%2)}
 if(t[0]!==41||t.length<2)throw Error("bad cone leaf");for(let w of t.slice(1)){if(!Array.isArray(w)||w.length!==6)throw Error('path length');let [r,j,ip,mid,aa,bb]=w;use(r,j);let rr=Srows([1,ip,mid,aa,bb,0]);if(!rr||!rr.every(v=>A.bound(r,j,v.r,v.strict)))return false;checked|=jFixedP[ip].mask&mask}return checked===mask}
function convertC(t){if(t[0]===41)return[41,...t.slice(1).map(w=>[w[0],Math.round(w[1]*10000),...w.slice(2)])];if(t[0]===42)return[42,t[1],Math.round(t[2]*10000),...t.slice(3)];throw Error("type")}

function replay5(T,F){let S={spatial:0,positive:0,witness:0,signedCuts:0,maskCuts:0,empty:0,maxD:0,maxWindTime:0,seen:new Set};
 function pos(R,m,t){if(!Array.isArray(t))throw Error("missing positive");if(t[0]===45){let [k,i,p,n]=t;if(t.length!==4||![1,2].includes(i))throw Error("bad sign");
 S.signedCuts++;withG(rowF(i),1,()=>pos(R,m,p));withG(rowF(i),-1,()=>pos(R,m,n));return}
 if(t[0]===46){let [k,k0,p,n]=t;if(t.length!==4||!Number.isSafeInteger(k0)||k0<=0||k0===m||(k0&~m))throw Error("bad discrete");S.maskCuts++;pos(R,k0,p);pos(R,m^k0,n);return}
 if(!certCone5(R,t,m))throw Error("invalid exact direction leaf");if(t[0]===41){S.witness+=t.length-1;for(let w of t.slice(1))S.maxWindTime=Math.max(S.maxWindTime,w[1])}else{S.witness++;S.maxWindTime=Math.max(S.maxWindTime,t[2])}S.positive++}
 function walk(s,pre,m){S.spatial++;S.maxD=Math.max(S.maxD,s.length-2);if(!Object.hasOwn(T,s)||S.seen.has(s))throw Error("missing/duplicate");S.seen.add(s);let R=cgClip(pre),t=T[s];if(!R){if(t!==0)throw Error("nonempty record");S.empty++;return}if(!Array.isArray(t))throw Error("no full proof");
 if(t[0]!==44){pos(R,m,t);return}let[_key,co,w,k]=t;if(t.length!==4||!Number.isSafeInteger(co)||co===m||(co&~m)||!Number.isSafeInteger(k)||k<0||k>4||R[k][0]>=R[k][1]||(!co&&w!==0))throw Error("bad subdivision");if(co){S.maskCuts++;pos(R,co,w)}let lo=R.map(z=>z.slice()),hi=R.map(z=>z.slice()),split=(R[k][0]+R[k][1])/2;lo[k][1]=split;hi[k][0]=split;walk(s+"0",lo,m^co);walk(s+"1",hi,m^co)}
 for(let i=0;i<4;i++)walk("f"+i,F[i],1048575);if(S.seen.size!==Object.keys(T).length)throw Error("extraneous");delete S.seen;return S}

function unpack5(P){if(!P||!Array.isArray(P.parts)||!Array.isArray(P.dict))throw Error("missing authoritative five-ring cone");let q=0,T=Object.create(null),seen=new Set;function d(i){if(i<0||!Number.isInteger(i)||i>=P.dict.length)throw Error("direction dictionary");seen.add(i);return P.dict[i]}
function w(k){let r=P.parts[q++];if(!Array.isArray(r))throw Error("missing partition");if(r[0]===5){if(r.length!==2)throw Error("pos token");T[k]=d(r[1]);return}if(r.length!==3||r[0]<0||r[0]>4)throw Error("split token");T[k]=[44,r[1],r[1]?d(r[2]):0,r[0]];w(k+"0");w(k+"1")}for(let i=0;i<4;i++)w("f"+i);if(q!==P.parts.length||seen.size!==P.dict.length)throw Error("unused records");return T}
let frozenConeStatus=null;
function requireC5(){if(!frozenConeStatus){checkBase18();let oldGs=[...signedRows],S;signedRows.clear();try{S=replay5(unpack5(packed5),c5F)}finally{signedRows.clear();for(let z of oldGs)signedRows.add(z)}if(S.spatial!==7708||S.positive!==4388||S.witness!==4912||S.signedCuts!==36||S.maskCuts!==496)throw Error("census");frozenConeStatus=S}return frozenConeStatus}
function physicalC5(l,h,C,kind){if(kind!==2||l.some((v,i)=>v<c5Lo[i])||h.some((v,i)=>v>c5Hi[i]))return false;let A=aggModel(l,h,C),k=[4n,2n,2n,1n,1n];for(let i=0;i<5;i++){if(i>0&&cmp(C[i][1],Q(k[i],9))>0)return false;let [a,b]=A.G[i];if(90000n*a<(10000n*k[i]-9n)*AGU||90000n*b>(10000n*k[i]+9n)*AGU)return false}return true}
// Exact base chord laws in Z[z]/(z^12-z^6+1), z=exp(2*pi*i/36).
function checkBase18(){const n=12,zeroP=()=>Array(n).fill(0),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,b)=>{let c=Array(23).fill(0);for(let i=0;i<12;i++)for(let j=0;j<12;j++)c[i+j]+=a[i]*b[j];for(let k=22;k>=12;k--){c[k-6]+=c[k];c[k-12]-=c[k]}return c.slice(0,12)},one=zeroP(),Z=zeroP();one[0]=Z[1]=1;let powers=[one];for(let k=1;k<=36;k++)powers.push(mul(powers[k-1],Z));if(sub(one,powers[36]).some(Boolean))throw Error("cyclotomic");
let pw=k=>powers[(k%36+36)%36],a=CB18.slice(0,5).map(k=>sub(pw(k),pw(-k))),aa=a.map(v=>mul(v,v));for(let k=5;k<15;k++){let [i,j]=PH[k],z2=2*CB18[k],lhs=mul(mul(a[i],a[j]),add(pw(z2),pw(-z2))),rhs=add(add(aa[i],aa[j]),mul(aa[i],aa[j]));if(sub(lhs,rhs).some(Boolean))throw Error("incorrect central cross "+k)}return true}
function makeLocalExact(R,derI,tol){let V=R.map(q=>q.map(x=>{let n=x*Number(VD);if(!Number.isSafeInteger(n))throw Error("direction dyadic");return BigInt(n)})),mi=(a,b)=>a<=b?a:b,ma=(a,b)=>a>=b?a:b;
 function corners(i,j){let[a,b]=V[i],[c,d]=V[j];return[[a,c],[a,d],[b,c],[b,d],[ma(a,c),ma(a,c)],[mi(b,d),mi(b,d)]].filter(([v,w])=>v>=a&&v<=b&&w>=c&&w<=d&&v<=w)}
 let pp=[corners(1,2),corners(3,4)],cache=new Map();
 function form(row){let kk=row.join(",");if(cache.has(kk))return cache.get(kk);let base=0n,gg=Array.from({length:5},()=>[0n,0n]);for(let k=0;k<15;k++)if(row[k]){let u=BigInt(row[k]);base+=u*bd18[k];for(let i=0;i<5;i++){gg[i][0]+=u*derI[k][i][u>0?0:1];gg[i][1]+=u*derI[k][i][u>0?1:0]}}
 let z=V[0].flatMap(a=>gg[0].map(b=>a*b)),min=z.reduce(mi),max=z.reduce(ma);for(let j=0;j<2;j++){let i=1+2*j;min+=pp[j].map(([x,y])=>gg[i][0]*x+gg[i+1][0]*y).reduce(mi);max+=pp[j].map(([x,y])=>gg[i][1]*x+gg[i+1][1]*y).reduce(ma)}let v=[base,min,max];cache.set(kk,v);return v}
 function bound(r,j,row,strict=false){let [base,l,h]=form(row),jj=BigInt(j),b=BigInt(r)*base+18n*BigInt(row[15]),v=b*Vden*WINDTIME_DEN-18n*h*(h>=0n?jj+tol:jj-tol);if(strict?v>0n:v>=0n)return true;if(!strict&&b===0n&&signedRows.size){let rr=row.slice(0,15).map(v=>18n*BigInt(v));if(signedRows.has(normRow(rr,-base)))return true}return false}
 function Band(r,j,i,a,b,den){let s=Array(16).fill(0);s[i]=1;let B=form(s),center=r*Number(B[0])/18-j/10000*(Number(B[1])+Number(B[2]))/(2*Number(Vden));let mid=Math.floor(center-a/den);for(let q=mid-1;q<=mid+1;q++){s.fill(0);s[i]=den;s[15]=-den*q-a;let t=s.map(x=>-x);t[15]=den*q+b;if(bound(r,j,s)&&bound(r,j,t))return true}return false}
 return {bound,Band}}

let Pr5Local=null,allCandidate35=null;
function localCone(l,h,C,kind,mask){if(kind!==2)return false;let b=[4n,2n,2n,1n,1n],D=9n*AGU;for(let i=1;i<5;i++)if(cmp(C[i][1],Q(b[i],9))>0)return false;
 let A=aggModel(l,h,C),center=b.map(k=>[sinBoundRadius(Q(k,9),false),sinBoundRadius(Q(k,9),true)]),L=l.map((x,i)=>Math.min(center[i][0],x)),H=h.map((x,i)=>Math.max(center[i][1],x)),dd=aggModel(L,H,initC()).der;if(!dd.every(Boolean))return false;let U=A.G.slice(0,5).map(([x,y],i)=>[b[i]*AGU-9n*y,b[i]*AGU-9n*x]);for(let i=1;i<5;i++)U[i][0]=AMAX(0n,U[i][0]);if(U.some(a=>a[0]>a[1]))return true;
 let dlo=U.reduce((z,[a,b])=>AMAX(z,AMAX(a,-b)),0n),dhi=U.reduce((z,[a,b])=>AMAX(z,AMAX(b,-a)),0n);if(dhi===0n)return true;let tol=ACE(90000n*dhi,D);
 const UZ=1n<<32n;let proj=U.map(([a,b])=>[a<0n?(dlo?AMAX(-UZ,AFLO(a*UZ,dlo)):-UZ):AFLO(a*UZ,dhi),b>0n?(dlo?AMIN(UZ,ACE(b*UZ,dlo)):UZ):ACE(b*UZ,dhi)].map(z=>Number(z)/Number(UZ)));
 requireC5();let T=Pr5Local||(Pr5Local=unpack5(packed5));
 function probe(R,t,m){let E=makeLocalExact(R,dd,tol);
 function ok(r,j){return Number.isSafeInteger(r)&&r>=0&&r<18&&Number.isSafeInteger(j)&&j>=10&&j<=1000000&&BigInt(j)>tol}
 let covered=0;function tryW(w,tri,shift){let [r,j,ip,mid,aa,bb]=w;j+=shift;if(!ok(r,j))return false;
 if(tri){if(![ip,mid,aa].every(i=>E.Band(r,j,i,1,2,3)))return false;let f=0;for(let x of[ixF(ip,mid),ixF(mid,aa),ixF(aa,ip)]){if(E.Band(r,j,x,1,2,3))continue;if(!E.Band(r,j,x,-1,1,6))return false;f++}if(f%2)return false;covered=m;return true}
 let bits=jFixedP[ip].mask&m&~covered;if(!bits)return false;let rr=Srows([1,ip,mid,aa,bb,0]);if(!rr||!rr.every(v=>E.bound(r,j,v.r,v.strict)))return false;covered|=bits;return covered===m}
 let direct=t[0]===42?[[t.slice(1),true]]:t.slice(1).map(w=>[w,false]);if(direct.some(([w,tr])=>tryW(w,tr,0)))return true;
 for(let [w,tr]of direct)for(let s of[-1,1,-3,3,-10,10,-30,30,-75,75,-150,150,-300,300,-600,600,-1000,1000])if(tryW(w,tr,s))return true;
 if(!allCandidate35){let mp=new Map;function collect(t){if(t[0]===45||t[0]===46){collect(t[2]);collect(t[3]);return}if(t[0]===42){let w=[t.slice(1),true];mp.set(JSON.stringify(w),w)}else if(t[0]===41){for(let v of t.slice(1)){let w=[v,false];mp.set(JSON.stringify(w),w)}}else throw Error("bad leaf in common winding catalogue")}for(let t of packed5.dict)collect(t);allCandidate35=[...mp.values()]}
 for(let [w,tr]of allCandidate35)if(tryW(w,tr,0))return true;return false}
 function pos(R,t,m){if(!m)return true;if(t[0]===45){let row=rowF(t[1]),a=guardKey(row,1),b=guardKey(row,-1);if(signedRows.has(a))return pos(R,t[2],m);if(signedRows.has(b))return pos(R,t[3],m);return withG(row,1,()=>pos(R,t[2],m))&&withG(row,-1,()=>pos(R,t[3],m))}
 if(t[0]===46)return pos(R,t[2],m&t[1])&&pos(R,t[3],m&~t[1]);return probe(R,t,m)}
 function walk(key,box,mask){if(!mask)return true;let R=cgClip(box);if(!R)return true;let q=R.map(([a,b],i)=>[Math.max(a,proj[i][0]),Math.min(b,proj[i][1])]);if(q.some(x=>x[0]>x[1])||!(q=cgClip(q)))return true;let t=T[key];if(!t||!Array.isArray(t))throw Error('canonical spatial tree broken');if(t[0]!==44)return pos(q,t,mask);
 let [_,co,w,k]=t;if((co&mask)&&!pos(q,w,(co&mask)))return false;if(!(mask&~co))return true;let v=(R[k][0]+R[k][1])/2,L=R.map(z=>z.slice()),H=R.map(z=>z.slice());L[k][1]=v;H[k][0]=v;return walk(key+'0',L,mask&~co)&&walk(key+'1',H,mask&~co)}
 for(let i=0;i<4;i++)if(!walk('f'+i,c5F[i],mask))return false;return true}
// Varint DAG. Scalars map to twice zigzag; odd codes reference earlier arrays.
function decodeTreeCompact(base64){const abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";if(typeof base64!=="string"||base64.length%4||/[^A-Za-z0-9+/=]/.test(base64))throw Error("base64");let bytes=[];for(let i=0;i<base64.length;i+=4){let a=abc.indexOf(base64[i]),b=abc.indexOf(base64[i+1]),c=abc.indexOf(base64[i+2]),d=abc.indexOf(base64[i+3]);if(a<0||b<0||(c<0||d<0)&&i+4!==base64.length||c<0&&d>=0)throw Error("malformed base64");let v=(a<<18)|(b<<12)|((Math.max(0,c))<<6)|Math.max(0,d);bytes.push((v>>16)&255);if(c>=0)bytes.push((v>>8)&255);if(d>=0)bytes.push(v&255)}
let p=0,T=[];function num(){let v=0,k=1;for(let i=0;i<8;i++){if(p>=bytes.length)throw Error("unexpected EOF");let b=bytes[p++];v+=(b%128)*k;if(!Number.isSafeInteger(v))throw Error("overflow");if(b<128)return v;k*=128}throw Error("varint")}function value(){let z=num();if(z%2){let n=(z-1)/2;if(n>=T.length)throw Error("nonbackward reference");return T[n]}return z%4===0?z/4:-(z+2)/4}let N=num();if(N!==41654)throw Error("array count");for(let i=0;i<N;i++){let k=num();if(k>1000)throw Error("bad length");T.push(Array.from({length:k},value))}let t=value();if(p!==bytes.length)throw Error("unused bytes");return t}

const tree=decodeTreeCompact(get('i133-small-span-tree.b64'));
constants(133);
const cone=requireC5();
const result=replayPhase(tree,[500000000000,777861913430,777861913430,1461902200081,1461902200081],[577350269190,1000000000000,1000000000000,1577350269190,2000000000000],1048575,2);
if(result.frontier.length||result.nodes!==52115||result.leaves!==25906||result.empty!==152||result.deep!==75||result.maxNSeen!==20599)throw Error("incomplete physical replay");
console.log(JSON.stringify({scope:"i133 span at most one; all 20 selector assignments",physical:{nodes:result.nodes,positive:result.leaves,empty:result.empty,deferred:0,depth:result.deep,maxFixedWinding:result.maxNSeen},localCone:cone},null,2));
