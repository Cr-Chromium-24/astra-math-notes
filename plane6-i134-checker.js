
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
const LOs={134:[500000000000,777861913430,1000000000000,1461902200081,1732050807568]},HIs={134:[577350269190,1000000000000,1229296667788,1577350269190,2000000000000]};
function constants(k){if(k!==134)throw Error("bad bin");let A=LU(2),B=LU(3),C=LU(4),D=LU(5),E=LU(6),lo=LOs[k],hi=HIs[k],rat=x=>Q(x,scale);if(lo[0]!==scale/2||cmp(A.L[1],rat(hi[0]))>0||cmp(B.L[0],rat(lo[1]))<0||hi[1]!==scale||lo[2]!==scale||cmp(D.L[1],rat(hi[2]))>0||cmp(E.L[0],rat(lo[3]))<0||cmp(add(A.L[1],one),rat(hi[3]))>0||cmp(C.U[0],rat(lo[4]))<0||hi[4]!==2*scale||lo[4]-hi[0]<=scale)throw Error("rounding")}
function clip(lo,hi){lo=lo.slice();hi=hi.slice();for(let[a,b] of [[0,3],[1,4]]){hi[b]=Math.min(hi[b],hi[a]+scale);lo[a]=Math.max(lo[a],lo[b]-scale)}for(let i=1;i<5;i++)lo[i]=Math.max(lo[i],lo[i-1]);for(let i=3;i>=0;i--)hi[i]=Math.min(hi[i],hi[i+1]);return lo.some((x,i)=>x>hi[i])?null:[lo,hi]}
function isqrt(n){if(n<0n)throw Error("sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtLow(a){let S=10n**24n;return Q(isqrt(a[0]*S*S/a[1]),S)}
function arcRange(lo,hi,i,j){if(j===undefined)return[Q(S2,4n*BigInt(hi[i])**2n),Q(S2,4n*BigInt(lo[i])**2n)];let dn=BigInt(Math.max(0,lo[i]-hi[j],lo[j]-hi[i]));if(dn>sc)return null;
 function f(x,y){x=BigInt(x);y=BigInt(y);return Q(S2-(x-y)**2n,4n*x*y)}
 let vals=[f(lo[i],lo[j]),f(lo[i],hi[j]),f(hi[i],lo[j]),f(hi[i],hi[j])].sort(cmp),low=cmp(vals[0],zero)<0?zero:vals[0],high=vals[3];
 // Each edge has at most one interior maximum at the stationary point.
 for(let[A,B] of [[i,j],[j,i]])for(let r0 of [lo[A],hi[A]]){let r=BigInt(r0),ss=r*r-S2;if(ss>0n&&BigInt(lo[B])**2n<=ss&&ss<=BigInt(hi[B])**2n){let val=mul(Q(1,2),sub(one,sqrtLow(Q(ss,r*r))));if(cmp(val,high)>0)high=val}}
 if(cmp(high,one)>0)high=one;if(cmp(high,zero)<0)throw Error("negative whole chord range");return[low,high]}
function phaseBounds(i,k){if(i===0)return[Q(1,3),Q(1,2)];if(i===1)return[Q(1,6),Q(2,9)];if(i===2)return[Q(2,15),Q(1,6)];if(i===3)return[zero,Q(1,9)];return null}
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
function initC(){return PH.map(([i,j])=>i===j?(phaseBounds(i,134)||[zero,Q(1,2)]):[zero,Q(1,2)])}


function replayPhase(tree,Lo,Hi,mask=64,kind=1){let {arrs,P,Tr}=multiData(),ix=(i,j)=>i===j?i:PH.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j)),nodes=0,leaves=0,empty=0,deep=0,maxNSeen=0,frontier=[],started=Date.now();
 function walk(t,l,h,C,d,path=''){let inputL=l.slice(),inputH=h.slice();nodes++;deep=Math.max(deep,d);let z=phaseClipFast(l,h,C,kind);if(!z){if(t!==0&&t!==-2&&t!==-3)throw Error("nonzero empty");empty++;return;}l=z.lo;h=z.hi;if(t===-2||t===-3){frontier.push({l,h,inputL,inputH,path,C:C.map(x=>x.map(q=>q.map(String))),d,reason:t});return;}if(!Array.isArray(t))throw Error("uncovered/nonempty "+JSON.stringify({l,h,t}));if(t[0]===-1){if(t.length!==4)throw Error("bad radius split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||h[i]-l[i]<=1)throw Error("bad radius axis");let m=Math.floor((l[i]+h[i])/2),L=l.slice(),H=h.slice();L[i]=m;H[i]=m;walk(t[2],l,H,C,d+1,path+'L');walk(t[3],L,h,C,d+1,path+'R');return;}
 if(t[0]===-7){if(t.length!==6)throw Error("bad phase split");let k=t[1];if(!Number.isInteger(k)||k<0||k>=PH.length||kind===1&&k===missingIndex)throw Error("bad phase axis");if(!Number.isSafeInteger(t[2])||!Number.isSafeInteger(t[3])||t[3]<=0)throw Error("bad phase rational");let q=Q(t[2],t[3]);if(cmp(q,C[k][0])<=0||cmp(q,C[k][1])>=0)throw Error("phase cut outside");let A=C.map(x=>x.slice()),B=C.map(x=>x.slice());A[k][1]=q;B[k][0]=q;walk(t[4],l,h,A,d+1,path+'L');walk(t[5],l,h,B,d+1,path+'R');return;}
 if(t[0]===4){
 if(kind!==2||t.length<2)throw Error("multi forced tag");
 let covered=0;for(let w of t.slice(1)){if(!Array.isArray(w)||w[0]!==3||!P[w[2]])throw Error("bad multi item");let bits=P[w[2]].mask&mask;if(!bits)throw Error("bad mask bits");forcedLeaf(w,l,h,C,bits,kind,P);covered|=bits;maxNSeen=Math.max(maxNSeen,w[1]);}
 if((covered&mask)!==mask)throw Error("multi forced incomplete "+[covered,mask]);leaves++;return;
 }
 if(t[0]===5){smallLeaf(t,l,h,C,mask,kind,P);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]===3){forcedLeaf(t,l,h,C,mask,kind,P);maxNSeen=Math.max(maxNSeen,t[1]);leaves++;return;} if(t[0]!==1)throw Error("bad phase leaf");let n=t[1],typ=t[2],ip=t[3];if(![0,1].includes(typ)||!Number.isInteger(ip)||!(typ?Tr[ip]:P[ip]))throw Error("bad witness");let[a,b,c]=typ?Tr[ip]:P[ip].p,edges=typ?[a,b,c,ix(a,b),ix(b,c),ix(c,a)]:[a,b,c,ix(a,b),ix(c,b)],missing=kind===1&&edges.includes(missingIndex);if(!typ&&missing)throw Error("path missing edge");if(!typ&&(P[ip].mask&mask)!==mask)throw Error("path not specified mask");if(missing)edges=edges.filter(k=>k!==missingIndex);if(t.length!==4+2*edges.length)throw Error("bad witness length");let flips=0;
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