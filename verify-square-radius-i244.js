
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
const cache=new Map();function sineSquared(q){if(cmp(q,Q(1,6))===0)return[Q(1,4),Q(1,4)];if(cmp(q,Q(1,4))===0)return[Q(1,2),Q(1,2)];if(cmp(q,Q(1,3))===0)return[Q(3,4),Q(3,4)];if(cmp(q,zero)<=0)return[zero,zero];if(cmp(q,Q(1,2))>=0)return[one,one];let key=q.join("/");if(cache.has(key))return cache.get(key);let s=trigBounds(q,true);if(cmp(s[0],zero)<0)throw Error("negative sine");let out=s.map(sq);cache.set(key,out);return out}

const scale=1000000000,sc=BigInt(scale),S2=sc*sc,maxN=2048;
const LOs={4:[732050807,1000000000,1000000000,1732050807,1732050807],5:[732050807,1000000000,1229296667,1732050807,1989043790]},HIs={4:[777861914,1229296668,1229296668,1777861914,2229296668],5:[777861914,1229296668,1461902201,1777861914,2229296668]};
const P1=[[0,1,4],[0,2,4],[0,3,4],[3,2,4],[1,3,4],[2,1,4],[2,3,0],[3,1,0],[1,2,0]],P2=[[0,1,4],[0,2,4],[0,3,4],[2,3,4],[3,1,4],[1,2,4],[3,2,0],[1,3,0],[2,1,0]];
function constants(k){let A=LU(3),B=LU(4),C=LU(5),D=LU(6),lo=LOs[k],hi=HIs[k],rat=x=>Q(x,scale);
 if(cmp(sub(B.U[0],one),rat(lo[0]))<0||cmp(A.L[1],rat(hi[0]))>0||
 cmp(C.L[1],rat(hi[1]))>0||cmp(B.U[0],rat(lo[3]))<0||cmp(add(A.L[1],one),rat(hi[3]))>0||cmp(add(C.L[1],one),rat(hi[4]))>0)throw Error("rounding");
 if(k===4){if(cmp(C.L[1],rat(hi[2]))>0||cmp(B.U[0],rat(lo[4]))<0)throw Error("k4 rounding")}
 else if(k===5){if(cmp(C.L[0],rat(lo[2]))<0||cmp(D.L[1],rat(hi[2]))>0||cmp(C.U[0],rat(lo[4]))<0)throw Error("k5 rounding")}else throw Error("bad bin");
}
function clip(lo,hi){lo=lo.slice();hi=hi.slice();for(let[a,b] of [[0,3],[1,4]]){hi[b]=Math.min(hi[b],hi[a]+scale);lo[a]=Math.max(lo[a],lo[b]-scale)}for(let i=1;i<5;i++)lo[i]=Math.max(lo[i],lo[i-1]);for(let i=3;i>=0;i--)hi[i]=Math.min(hi[i],hi[i+1]);return lo.some((x,i)=>x>hi[i])?null:[lo,hi]}
function isqrt(n){if(n<0n)throw Error("sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtLow(a){let S=10n**24n;return Q(isqrt(a[0]*S*S/a[1]),S)}
function arcRange(lo,hi,i,j){if(j===undefined)return[Q(S2,4n*BigInt(hi[i])**2n),Q(S2,4n*BigInt(lo[i])**2n)];let dn=BigInt(Math.max(0,lo[i]-hi[j],lo[j]-hi[i]));if(dn>sc)return null;
 function f(x,y){x=BigInt(x);y=BigInt(y);return Q(S2-(x-y)**2n,4n*x*y)}
 let vals=[f(lo[i],lo[j]),f(lo[i],hi[j]),f(hi[i],lo[j]),f(hi[i],hi[j])].sort(cmp),low=cmp(vals[0],zero)<0?zero:vals[0],high=vals[3];
 // Each edge has at most one interior maximum at the stationary point.
 for(let[A,B] of [[i,j],[j,i]])for(let r0 of [lo[A],hi[A]]){let r=BigInt(r0),ss=r*r-S2;if(ss>0n&&BigInt(lo[B])**2n<=ss&&ss<=BigInt(hi[B])**2n){let val=mul(Q(1,2),sub(one,sqrtLow(Q(ss,r*r))));if(cmp(val,high)>0)high=val}}
 if(cmp(high,one)>0)high=one;if(cmp(high,zero)<0)throw Error("negative whole chord range");return[low,high]}
function phaseBounds(i,k){if(i===0)return[Q(2,9),Q(1,3)];if(i===1)return[Q(2,15),Q(1,6)];if(i===2)return k===4?[Q(2,15),Q(1,6)]:[Q(1,9),Q(2,15)];return null}
function proper(range,n,qk,type,pb){if(!Number.isInteger(n)||n<1||n>maxN||!Number.isInteger(qk)||![0,1].includes(type)||!range)throw Error("invalid phase band");let l=Q(6*qk+(type?-1:2),6*n),h=Q(6*qk+(type?1:4),6*n);if(cmp(l,Q(1,2))>0||cmp(h,zero)<0)throw Error("outside physical half-angle");
 if(cmp(l,zero)>0&&!(pb&&cmp(pb[0],l)>=0)&&cmp(range[0],sineSquared(l)[1])<0)throw Error("lower band failure "+[n,qk,type]);
 if(cmp(h,Q(1,2))<0&&!(pb&&cmp(pb[1],h)<=0)&&cmp(range[1],sineSquared(h)[0])>0)throw Error("upper band failure "+[n,qk,type])}
function verifySingle(tree,P,k){let nodes=0,leaves=0,discards=0,deep=0;function walk(t,lo,hi,dep){nodes++;deep=Math.max(dep,deep);let cl=clip(lo,hi);if(!cl){if(t!==0)throw Error("nonempty cert on empty");discards++;return}if(t===0||!Array.isArray(t))throw Error("uncovered box");[lo,hi]=cl;if(t[0]===-1){if(t.length!==4)throw Error("bad split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||hi[i]-lo[i]<=1)throw Error("bad split coordinate");let mid=Math.floor((lo[i]+hi[i])/2),h=hi.slice(),l=lo.slice();h[i]=mid;l[i]=mid;walk(t[2],lo,h,dep+1);walk(t[3],l,hi,dep+1);return}
 if(t.length!==12||!Number.isInteger(t[1])||!P[t[1]])throw Error("bad leaf");let n=t[0],[a,b,c]=P[t[1]],ranges=[arcRange(lo,hi,a),arcRange(lo,hi,b),arcRange(lo,hi,c),arcRange(lo,hi,a,b),arcRange(lo,hi,c,b)];for(let i=0;i<5;i++){if(i<3&&t[3+2*i]!==0)throw Error("self type");try{proper(ranges[i],n,t[2+2*i],t[3+2*i],i<3?phaseBounds([a,b,c][i],k):null)}catch(e){throw Error(e.message+" leaf "+JSON.stringify({lo,hi,t,i}))}}leaves++;}
 walk(tree,LOs[k],HIs[k],0);return{nodes,leaves,discards,deep}}
function multiData(){let arrs=[],P=[],Tr=[];for(let b=0;b<5;b++)for(let a=0;a<5;a++)if(a!==b)for(let c=a+1;c<5;c++)if(c!==b)P.push({p:[a,b,c],mask:0});for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)Tr.push([a,b,c]);let key=(a,b,c)=>[Math.min(a,c),b,Math.max(a,c)].join(","),mp=new Map(P.map((r,i)=>[r.p.join(","),i]));for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){let core=[0,1,2,3,4].filter(x=>x!==a&&x!==b);for(let sw=0;sw<2;sw++){let outs=sw?[b,a]:[a,b],mask=1<<arrs.length;for(let i=0;i<3;i++)for(let p of [[outs[0],core[i],outs[1]],[core[(i+1)%3],core[i],outs[0]],[core[(i+2)%3],core[i],outs[1]]])P[mp.get(key(...p))].mask|=mask;arrs.push({outs,core,mask})}}return{arrs,P,Tr}}
function poss(lo,hi,arrs){let forced=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(lo[j]-hi[i]>scale)forced.push([i,j]);if(forced.length>1)return 0;let mask=0;for(let r of arrs){if(forced.length&&!(r.outs.includes(forced[0][0])&&r.outs.includes(forced[0][1])))continue;if(r.core.some(i=>lo[i]>=2*scale))continue;mask|=r.mask}return mask}
function verifyMulti(tree,k){let{arrs,P,Tr}=multiData(),nodes=0,leaves=0,discards=0,deep=0,wcount=0;function walk(t,lo,hi,dep){nodes++;deep=Math.max(dep,deep);let cl=clip(lo,hi);if(!cl){if(t!==0)throw Error("nonempty cert on empty");discards++;return}[lo,hi]=cl;let mask=poss(lo,hi,arrs);if(!mask){if(t!==0)throw Error("nonempty cert on impossible assignment");discards++;return}if(!t||!Array.isArray(t))throw Error("uncovered box");if(t[0]===-1){if(t.length!==4)throw Error("bad split");let i=t[1];if(!Number.isInteger(i)||i<0||i>=5||hi[i]-lo[i]<=1)throw Error("bad split coordinate");let mid=Math.floor((lo[i]+hi[i])/2),h=hi.slice(),l=lo.slice();h[i]=mid;l[i]=mid;walk(t[2],lo,h,dep+1);walk(t[3],l,hi,dep+1);return}
 if(t[0]!==1)throw Error("bad multi leaf");let covered=0;for(let w of t.slice(1)){wcount++;let typ=w[0],n=w[1],ip=w[2];if(![0,1].includes(typ)||!Number.isInteger(ip)||!(typ?Tr[ip]:P[ip]))throw Error("bad witness");let [a,b,c]=typ?Tr[ip]:P[ip].p,edgeList=typ?[[a,b],[b,c],[c,a]]:[[a,b],[c,b]];if(w.length!==3+2*(3+edgeList.length))throw Error("bad witness length");
 let ranges=[arcRange(lo,hi,a),arcRange(lo,hi,b),arcRange(lo,hi,c),...edgeList.map(([i,j])=>arcRange(lo,hi,i,j))];let flips=0,missing=0;
 for(let i=0;i<ranges.length;i++){let ty=w[4+2*i];if(i<3&&ty!==0)throw Error("self type");if(ty===2){if(!typ||i<3||ranges[i]!==null)throw Error("invalid missing cross");missing++;continue}
 try{proper(ranges[i],n,w[3+2*i],ty,i<3?phaseBounds([a,b,c][i],k):null)}catch(e){throw Error(e.message+" multi leaf "+JSON.stringify({lo,hi,w,i}))}if(i>=3&&ty===1)flips++;}
 if(typ){if(!missing&&flips%2!==0)throw Error("triangle parity");covered|=mask}else covered|=P[ip].mask;}
 if((covered&mask)!==mask)throw Error("uncovered orientation");leaves++;}
 walk(tree,LOs[k],HIs[k],0);return{nodes,leaves,discards,deep,wcount}}

const fs=require('node:fs'),zlib=require('node:zlib');const filename=process.argv[2]||'plane6_radius_i2j4k4_tree_v1.json.gz';let bytes=fs.readFileSync(filename);if(filename.endsWith('.gz'))bytes=zlib.gunzipSync(bytes);const t=JSON.parse(bytes.toString('utf8'));constants(4);let r=verifyMulti(t,4);console.log(JSON.stringify({PASS:r,cache:cache.size}));

