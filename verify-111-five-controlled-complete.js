const md=x=>(x%3+3)%3;function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function pa(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)+(b[i]||0));return trim(z)}
function ps(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)-(b[i]||0));return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])z[i+j]=md(z[i+j]+a[i]*b[j]);return trim(z)}
function pd(a,b,exact=false){if(!b.length)throw Error('zero');a=[...a];let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let k=a.length-b.length,c=md(a.at(-1)*b.at(-1));q[k]=c;for(let i=0;i<b.length;i++)a[i+k]=md(a[i+k]-c*b[i]);trim(a)}if(exact&&a.length)throw Error('nonexact division');return[trim(q),a]}
function monic(a){return a.length&&a.at(-1)===2?a.map(x=>md(2*x)):a}
function pg(a,b){while(b.length){let r=pd(a,b)[1];a=b;b=r}return monic(a)}
function mm(a,b,f){return pd(pm(a,b),f)[1]}
function ppow(a,n,f){let r=[1];n=BigInt(n);while(n){if(n&1n)r=mm(r,a,f);a=mm(a,a,f);n>>=1n;}return r}
;function ok(x,m){if(!x)throw Error(m)}function deriv(f){return trim(f.slice(1).map((n,i)=>md(n*(i+1))))}
function pth(f){let r=[];for(let i=0;i<f.length;i++){if(i%3!==0&&f[i])throw Error('not pth');if(i%3===0)r.push(f[i]);}return trim(r)}
function rad(f){if(f.length<=1)return[1];let d=deriv(f);if(!d.length)return rad(pth(f));let g=pg(f,d),h=pd(f,g,true)[0],r=rad(g);return monic(pm(h,pd(r,pg(r,h),true)[0]))}

function pfast(a,b){if(!a.length||!b.length)return[];if(Math.min(a.length,b.length)<32)return pm(a,b);if(4*Math.min(a.length,b.length)>=65536)throw Error('packing carry bound');
 let hex=a=>a.slice().reverse().map(x=>x.toString(16).padStart(4,'0')).join('');let s=(BigInt('0x'+hex(a))*BigInt('0x'+hex(b))).toString(16).padStart(4*(a.length+b.length-1),'0'),r=[];for(let i=s.length;i>0;i-=4)r.push(parseInt(s.slice(i-4,i),16)%3);return trim(r)}
function reduceFast(f){
 let d=f.length-1,rf=f.slice().reverse(),g=[f.at(-1)];for(let n=2;g.length<2*d+2&&n<=4*d+8;n*=2){
  let h=pfast(rf.slice(0,n),g).slice(0,n);h=ps([2],h);g=pfast(g,h).slice(0,n);g.length=n;for(let i=0;i<n;i++)if(g[i]===undefined)g[i]=0;
 }
 function rem(a){a=trim(a);let k=a.length-f.length;if(k<0)return a;
  if(k<8)return pd(a,f)[1];
  let qrev=pfast(a.slice().reverse().slice(0,k+1),g.slice(0,k+1)).slice(0,k+1);qrev.length=k+1;for(let i=0;i<=k;i++)if(qrev[i]===undefined)qrev[i]=0;
  let q=qrev.reverse(),r=ps(a,pfast(trim(q),f));if(r.length>=f.length)throw Error('bad reduction '+[d,k,r.length]);return r;
 }
 return rem;
}
function cubeMod(a,rem){let b=Array(Math.max(0,3*a.length-2)).fill(0);for(let i=0;i<a.length;i++)b[3*i]=a[i];return rem(b)}
function ddfFast(f){let out=[],x=[0,1],v=x,rem=reduceFast(f);for(let d=1;2*d<f.length;d++){v=cubeMod(v,rem);let g=pg(f,ps(v,x));if(g.length>1){out.push([d,g]);f=pd(f,g,true)[0];if(f.length<=1)break;rem=reduceFast(f);v=rem(v)}}
 if(f.length>1)out.push([f.length-1,f]);return out}
function powFast(x,n,f){let rem=reduceFast(f),r=[1];while(n){if(n&1n)r=rem(pfast(r,x));x=rem(pfast(x,x));n>>=1n}return r}

const polyRing={zero:[],one:[1],add:pa,sub:ps,mul:pm,isZero:x=>!x.length,fromInt:n=>md(n)?[md(n)]:[],lim:()=>10000};
function finExt(B,relation){ // monic relation x^d + coeffs[0..d-1]
 let D=relation.length,z=B.zero,o=B.one;
 function norm(a){while(a.length&&B.isZero(a.at(-1)))a.pop();return a}
 const lift=x=>norm([x]),zero=[],one=lift(o),gen=[z,o],isZero=x=>!x.length;
 const add=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.add(a[i]||z,b[i]||z)));
 const sub=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>B.sub(a[i]||z,b[i]||z)));
 function mul(a,b){if(!a.length||!b.length)return[];let r=Array.from({length:a.length+b.length-1},()=>z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(!B.isZero(a[i])&&!B.isZero(b[j]))r[i+j]=B.add(r[i+j],B.mul(a[i],b[j]));
 for(let k=r.length-1;k>=D;k--)if(!B.isZero(r[k])){let x=r[k];for(let j=0;j<D;j++)if(!B.isZero(relation[j]))r[k-D+j]=B.sub(r[k-D+j],B.mul(x,relation[j]));}r.length=Math.min(r.length,D);return norm(r)}
 function pow(a,n){let x=one;while(n){if(n%2)x=mul(x,a);a=mul(a,a);n>>=1}return x}
 function normElt(a){if(!a.length)return z;
 if(D===2&&B.isZero(relation[1])){return B.add(B.mul(a[0]||z,a[0]||z),B.mul(relation[0],B.mul(a[1]||z,a[1]||z)))}
 let cols=[],u=a;for(let i=0;i<D;i++){cols.push(Array.from({length:D},(_,j)=>u[j]||z));u=mul(u,gen)}
 let dp=Array(1<<D).fill(z);dp[0]=o;
 for(let mask=0;mask<1<<D;mask++){if(B.isZero(dp[mask]))continue;let c=0;for(let j=0;j<D;j++)c+=(mask>>j)&1;if(c>=D)continue;for(let j=0;j<D;j++)if(!(mask>>j&1)&&!B.isZero(cols[c][j])){let v=B.mul(dp[mask],cols[c][j]),sign=0;for(let k=j+1;k<D;k++)sign^=(mask>>k)&1;let m=mask|1<<j;dp[m]=sign?B.sub(dp[m],v):B.add(dp[m],v)}}
 return dp[(1<<D)-1]
 }
 return {D,B,relation,zero,one,gen,lift,add,sub,mul,pow,isZero,normElt,fromInt:n=>lift(B.fromInt(n))}
}
function calculate(pairMode){
 const B=polyRing,K0=[0,1],k2=pm(K0,K0),k3=pm(k2,K0),zero=B.zero,one=B.one;
 const A=finExt(B,[ps(K0,pa(k2,k3)),zero,ps(zero,K0),zero,[2],zero]);
 let K=A.lift(K0),q1=A.gen,q2=null,Ring=A;
 if(pairMode){q2=A.sub(A.zero,q1)}else{
 let a=A.mul(q1,q1),D=A.sub(a,A.one),E=A.sub(A.sub(A.mul(a,a),a),K); // q2^4 + (q1²−1)q2² + q1⁴−q1²−K
 Ring=finExt(A,[E,A.zero,D,A.zero]);q1=Ring.lift(q1);K=Ring.lift(K);q2=Ring.gen;
 }
 let {add,sub,mul,pow,one:O,zero:Z}=Ring,k=sub(O,K),q1c=pow(q1,3),q2c=pow(q2,3);
 let L1=sub(sub(mul(k,q1),q1c),K),L2=sub(sub(mul(k,q2),q2c),K),H=pow(sub(q1,q2),2),En=mul(sub(k,H),add(L1,L2)),Ed=H,Eden=mul(pow(K,2),Ed);
 let SN=sub(mul(add(O,q1c),En),mul(pow(L1,2),Ed));
 // Δ³ is a square root of K³.
 let F=finExt(Ring,[sub(Z,pow(K,3)),Z]),d=F.gen;
 let en=F.lift(En),ed=F.lift(Eden),sn=F.lift(SN),l1=F.lift(L1),k0=F.lift(K),two=F.fromInt(2);
 let tn=F.mul(two,F.add(sn,F.mul(d,en))),un=F.mul(two,F.sub(sn,F.mul(d,en)));
 // V'^2 equals tn*Eden (all denominators cleared).
 let G=finExt(F,[F.sub(F.zero,F.mul(tn,ed)),F.zero]),v=G.gen;
 en=G.lift(en);ed=G.lift(ed);l1=G.lift(l1);k0=G.lift(k0);un=G.lift(un);
 let JJ=G.add(G.mul(k0,v),G.mul(l1,ed)),NN=G.add(G.mul(l1,v),G.mul(k0,en));
 let J2=G.pow(JJ,2),N2=G.pow(NN,2),M=G.sub(G.mul(un,J2),G.mul(ed,N2)),D=G.mul(en,J2);
 let M2=G.pow(M,2),D2=G.pow(D,2),P=G.sub(G.mul(G.mul(M2,G.add(M2,D2)),JJ),G.mul(G.mul(en,G.pow(G.add(M,D),3)),G.pow(NN,3)));
 let normV=G.normElt(P),normDelta=F.normElt(normV),n1=pairMode?normDelta:Ring.normElt(normDelta),out=A.normElt(n1);
 return {out,n1,normDelta};
}

function FF(f){
 const q=3n**BigInt(f.length-1),zero=[],one=[1],eq=(x,y)=>!ps(x,y).length,add=pa,sub=ps,mul=(x,y)=>mm(x,y,f),pow=(x,n)=>ppow(x,n,f),inv=x=>{ok(x.length,'zero inverse');return pow(x,q-2n)},div=(x,y)=>mul(x,inv(y)),isZero=x=>!x.length,fromInt=n=>md(n)?[md(n)]:[],key=x=>x.join(''),nth=n=>{n=BigInt(n);let r=[];while(n){r.push(Number(n%3n));n/=3n}return trim(r)};
 return {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,fromInt,key,nth};
}
function polylib(F){
 const {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,fromInt,key,nth}=F;
 const norm=x=>{while(x.length&&isZero(x.at(-1)))x.pop();return x};
 const pAdd=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>add(a[i]||zero,b[i]||zero)));
 const pSub=(a,b)=>norm(Array.from({length:Math.max(a.length,b.length)},(_,i)=>sub(a[i]||zero,b[i]||zero)));
 function pMul(a,b){if(!a.length||!b.length)return[];let c=Array.from({length:a.length+b.length-1},()=>zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)if(!isZero(a[i])&&!isZero(b[j]))c[i+j]=add(c[i+j],mul(a[i],b[j]));return norm(c)}
 function pDiv(a,b){a=a.slice();norm(a);ok(b.length,'poly division by zero');let c=Array.from({length:Math.max(0,a.length-b.length+1)},()=>zero),l=inv(b.at(-1));while(a.length>=b.length){let k=a.length-b.length,v=mul(a.at(-1),l);c[k]=v;for(let j=0;j<b.length;j++)a[k+j]=sub(a[k+j],mul(v,b[j]));norm(a)}return[norm(c),a]}
 function pMonic(a){if(!a.length)return a;let l=inv(a.at(-1));return a.map(x=>mul(x,l))}
 function pGcd(a,b){while(b.length){let r=pDiv(a,b)[1];a=b;b=r}return pMonic(a)}
 function pMod(a,f){return pDiv(a,f)[1]}
 function pPow(a,n,f){let r=[one];n=BigInt(n);while(n){if(n&1n)r=pMod(pMul(r,a),f);a=pMod(pMul(a,a),f);n>>=1n}return r}
 const pDer=a=>norm(a.slice(1).map((v,i)=>mul(v,fromInt(i+1))));
 function ddf(f){let out=[],x=[zero,one],v=x;let i=1;while(2*i<f.length){v=pPow(v,q,f);let g=pGcd(f,pSub(v,x));if(g.length>1){out.push([i,g]);f=pDiv(f,g)[0];if(f.length<=1)break;v=pMod(v,f);}i++}if(f.length>1)out.push([f.length-1,f]);return out}
 function edf(f,d){if(f.length===d+1)return[f];for(let n=1;n<1000;n++){let x=[nth(BigInt(n)),one],h=pGcd(f,pSub(pPow(x,(q**BigInt(d)-1n)/2n,f),[one]));if(h.length>1&&h.length<f.length)return[...edf(h,d),...edf(pDiv(f,h)[0],d)]}throw Error('EDF failure')}
 function factor(f){let g=pGcd(f,pDer(f));if(g.length>1){let h=pDiv(f,g)[0];return factor(h); }return ddf(f).flatMap(([d,g])=>edf(g,d))}
 return {pAdd,pSub,pMul,pDiv,pMonic,pGcd,pMod,pPow,pDer,ddf,edf,factor};
}
function qPoly(F,K){let {add,sub,mul,zero,one}=F,k2=mul(K,K),k3=mul(k2,K);return [sub(K,add(k2,k3)),zero,sub(zero,K),zero,sub(zero,one),zero,one]}

function sqrtOps(F){
 const {q,zero,one,eq,add,sub,mul,pow,inv,div,isZero,nth,fromInt}=F;
 let Q=q-1n,s=0;while(!(Q&1n)){Q>>=1n;s++}
 let minus=fromInt(2),nr=null;
 function nonsquare(){
  if(nr!==null)return nr;
  let seeds=F.seeds||[];for(let i=1;i<100;i++)seeds.push(nth(BigInt(i)));
  for(let v of seeds)if(!isZero(v)&&eq(pow(v,(q-1n)/2n),minus)){nr=v;return nr}
  throw Error('no nonsquare seed')
 }
 function sqrt(a){if(isZero(a))return zero;if(!eq(pow(a,(q-1n)/2n),one))return null;let c=pow(nonsquare(),Q),x=pow(a,(Q+1n)/2n),t=pow(a,Q),m=s;
 while(!eq(t,one)){let i=0,u=t;while(!eq(u,one)){u=mul(u,u);i++;ok(i<m,'TS loop')}let b=pow(c,1n<<BigInt(m-i-1));x=mul(x,b);c=mul(b,b);t=mul(t,c);m=i}
 ok(eq(mul(x,x),a),'TS result');return x}
 return {sqrt,nonsquare}
}
function Quad(B,D){
 const {q:addq,zero:z,one:o,eq,isZero,mul,add,sub,inv,key,nth}=B;
 const q=addq**2n, norm=x=>{while(x.length&&isZero(x.at(-1)))x.pop();return x};
 const lift=x=>norm([x]), one=lift(o),zero=[],a0=x=>x[0]||z,a1=x=>x[1]||z;
 function plus(x,y){return norm([add(a0(x),a0(y)),add(a1(x),a1(y))])}
 function minus(x,y){return norm([sub(a0(x),a0(y)),sub(a1(x),a1(y))])}
 function times(x,y){let a=a0(x),b=a1(x),c=a0(y),d=a1(y);return norm([add(mul(a,c),mul(D,mul(b,d))),add(mul(a,d),mul(b,c))])}
 function inverse(x){let a=a0(x),b=a1(x),N=inv(sub(mul(a,a),mul(D,mul(b,b))));return norm([mul(a,N),sub(z,mul(b,N))])}
 function power(x,n){let y=one;n=BigInt(n);while(n){if(n&1n)y=times(y,x);x=times(x,x);n>>=1n}return y}
 let seeds=Array.from({length:60},(_,i)=>norm([nth(BigInt(i)),o]));
 return {q,one,zero,eq:(x,y)=>!minus(x,y).length,isZero:x=>!x.length,add:plus,sub:minus,mul:times,pow:power,inv:inverse,div:(x,y)=>times(x,inverse(y)),lift,fromInt:n=>lift(B.fromInt(n)),nth:n=>norm([nth(n%addq),nth(n/addq)]),key:x=>x.map(key).join('|'),seeds,base:B,D};
}

function FFfast(f){
 const q=3n**BigInt(f.length-1),zero=[],one=[1],eq=(x,y)=>!ps(x,y).length,add=pa,sub=ps,reduce=reduceFast(f),mul=(x,y)=>reduce(pfast(x,y)),isZero=x=>!x.length,fromInt=n=>md(n)?[md(n)]:[],key=x=>x.join(''),nth=n=>{n=BigInt(n);let r=[];while(n){r.push(Number(n%3n));n/=3n}return trim(r)};
 function pow(x,n){let r=one;while(n){if(n&1n)r=mul(r,x);x=mul(x,x);n>>=1n}return r}
 function inv(x){if(x.length===1)return x.slice();ok(x.length,'zero inverse');let a=f,b=x,s=[],t=[1];while(b.length){let [u,v]=pd(a,b);let w=ps(s,pfast(u,t));a=b;b=v;s=t;t=w;}ok(a.length===1,'nonunit');return reduce(a[0]===1?s:s.map(x=>md(2*x)))}
 return {q,zero,one,eq,add,sub,mul,pow,inv,div:(x,y)=>mul(x,inv(y)),isZero,fromInt,key,nth};
}

function polynorm(a,F){while(a.length&&F.isZero(a.at(-1)))a.pop();return a}
function roots12(F,g){polynorm(g,F);let d=g.length-1;if(d===0)return [];if(d===1)return [{F,root:F.sub(F.zero,F.div(g[0],g[1])),lift:x=>x}];
 ok(d===2,'gcd degree '+d);let b=F.div(g[1],g[2]),c=F.div(g[0],g[2]),disc=F.sub(F.mul(b,b),c),s=sqrtOps(F).sqrt(disc);
 if(s===null){let G=Quad(F,disc),w=[F.zero,F.one],n=G.sub(G.zero,G.lift(b)),two=G.fromInt(2);return [G.mul(two,G.add(n,w)),G.mul(two,G.sub(n,w))].map(root=>({F:G,root,lift:G.lift}))}
 let m=F.sub(F.zero,b),two=F.fromInt(2);return [F.mul(two,F.add(m,s)),F.mul(two,F.sub(m,s))].filter((x,i,a)=>!i||!F.eq(x,a[0])).map(root=>({F,root,lift:x=>x}));
}
function qPairState(f,mode,n1,numD){
 const base=FFfast(f),P=polylib(base),K=[0,1],g1=P.pGcd(qPoly(base,K),polynorm(n1.map(c=>pd(c,f)[1]),base));
 if(f.length===2)return {special:true};
 let qs=[];function rootCheck(F,g,x){let v=F.zero;for(let a of g.slice().reverse())v=F.add(F.mul(v,x),a);ok(F.isZero(v),'gcd root verification')}
 for(let {F,root:x,lift} of roots12(base,g1)){
 let k=lift(K);rootCheck(F,g1.map(lift),x);
 if(mode===0){qs.push({F,K:k,qs:[x,F.sub(F.zero,x)]});continue}
 let R=polylib(F),x2=F.mul(x,x),quart=[F.sub(F.sub(F.mul(x2,x2),x2),k),F.zero,F.sub(x2,F.one),F.zero,F.one];
 let poly=numD.map(coeffs=>{let v=F.zero;for(let a of coeffs.slice().reverse())v=F.add(F.mul(v,x),lift(pd(a,f)[1]));return v});
 let g=R.pGcd(quart,polynorm(poly,F));
 for(let {F:G,root:y,lift:L} of roots12(F,g)){rootCheck(G,g.map(L),y);qs.push({F:G,K:L(k),qs:[L(x),y]})}
 }
 let good=[];
 for(let st of qs){let {F,K,qs}=st,{add,sub,mul,div,pow,isZero,one,eq}=F;
 if(isZero(K)||eq(qs[0],qs[1])||(mode&&eq(mul(qs[0],qs[0]),mul(qs[1],qs[1]))))continue;
 let z=qs.map(q=>div(mul(q,sub(sub(one,K),mul(q,q))),K)),l=z.map(v=>sub(v,one));if(l.some(isZero))continue;
 let x=qs.map(q=>pow(q,3n)),y=l.map(v=>mul(v,v)),E=div(sub(y[0],y[1]),sub(x[0],x[1]));if(isZero(E))continue;
 let S=add(one,pow(sub(x[0],div(y[0],E)),F.q/3n));
 let deg=0,w=F.q;while(w>1n){w/=3n;deg++}
 good.push({...st,E,S,deg});
 }
 return {qsN:qs.length,good};
}

function tracePower(F,t,n){
 const {mul,sub,one,fromInt}=F,two=fromInt(2);let a=two,b=t;
 for(let bit of n.toString(2)){
  let c=sub(mul(a,b),t);
  if(bit==='0'){a=sub(mul(a,a),two);b=c}else{a=c;b=sub(mul(b,b),two)}
 }
 return a;
}
function parity(st){
 let F=st.F,G=Quad(F,st.K),d=[F.zero,F.one],S=G.lift(st.S),one=G.one,two=G.fromInt(2),t=G.mul(two,G.add(S,d)),t1=G.sub(t,one);
 let t0=t1[0]||F.zero,tv=t1[1]||F.zero,norm=F.sub(F.mul(t0,t0),F.mul(st.K,F.mul(tv,tv)));if(F.isZero(norm))return {valid:false,reason:'t or u=1'};
 let Tr=G.mul(two,G.div(G.add(t,one),t1)),N=F.q**4n-1n;while(!(N&1n))N>>=1n;
 let TrN=tracePower(G,Tr,N),diff=G.sub(TrN,two),both=G.isZero(diff);
 // iff one/both check using quadratic norm of diff. If split, roots correspond to the two outer choices.
 let d0=diff[0]||F.zero,d1=diff[1]||F.zero,nd=F.sub(F.mul(d0,d0),F.mul(st.K,F.mul(d1,d1)));
 return {valid:true,both,atLeastOne:F.isZero(nd)};
}

function fastSqrt(F,a){
 if(F.isZero(a))return F.zero;
 if(F.q%4n===3n){let x=F.pow(a,(F.q+1n)/4n);return F.eq(F.mul(x,x),a)?x:null}
 return sqrtOps(F).sqrt(a)
}
function rootAdjoin(st,key,target){
 let F=st.F,a=st[target],s=fastSqrt(F,a);
 if(s===null){let G=Quad(F,a);for(let k of ["K","S","E","delta","r2","t","u","A","B","C","trX","trT","trU","trP","trQ","tmp","sqrt0","sqrt1","sqrt2","sqrt3","sqrt4"])if(k in st)st[k]=G.lift(st[k]);
 if(st.qs)st.qs=st.qs.map(G.lift);if(st.ws)st.ws=st.ws.map(G.lift);
 st.F=G;st.deg*=2;s=[F.zero,F.one];
 }
 st[key]=s;return s;
}
function starWords(st,idx=0){
 // We may orient each resulting element independently, because membership in I and J is inversion invariant.
 let F=st.F;
 st.r2=F.pow(F.div(F.pow(F.sub(F.div(F.mul(st.qs[idx],F.sub(F.sub(F.one,st.K),F.mul(st.qs[idx],st.qs[idx]))),st.K),F.one),2n),st.E),F.q/3n);
 rootAdjoin(st,"delta","K");F=st.F;
 st.t=F.mul(F.fromInt(2),F.add(st.S,st.delta));st.u=F.mul(F.fromInt(2),F.sub(st.S,st.delta));
 let Tr=v=>F.mul(F.fromInt(2),F.div(F.add(v,F.one),F.sub(v,F.one)));
 if(F.eq(st.r2,F.one))return {invalid:true,reason:'r1_squared_equals_1'};if([st.t,st.u].some(v=>F.eq(v,F.one)))return {invalid:true,reason:'outer_Cayley_squared_equals_1'};
 st.trX=Tr(st.r2);st.trT=Tr(st.t);st.trU=Tr(st.u);
 st.A=F.sub(st.trX,F.fromInt(2));st.B=F.sub(st.trT,F.fromInt(2));st.C=F.sub(st.trU,F.fromInt(2));
 if([st.A,st.B,st.C].some(F.isZero))return {invalid:true};
 const ctr=(a,b)=>{let ab=F.mul(a,b),n=F.add(F.add(ab,a),b);return F.sub(F.div(F.mul(n,n),ab),F.fromInt(2))}
 st.trP=ctr(st.A,st.B);st.trQ=ctr(st.A,st.C);st.ws=[];
 for(let j=0;j<5;j++){let k=["trX","trT","trU","trP","trQ"][j];F=st.F;st.tmp=F.sub(F.mul(st[k],st[k]),F.one);let s=rootAdjoin(st,"sqrt"+j,"tmp");F=st.F;let w=F.mul(F.fromInt(2),F.add(st[k],s));ok(F.eq(F.add(w,F.inv(w)),st[k]),'trace reconstruction');st.ws.push(w)}
 return st;
}
function noShortRelation(F,ws){
 const key=x=>JSON.stringify(x),one=F.one;
 let powers=ws.map((w,i)=>{let M=i<3?9:4,arr=new Map([[0,one]]),v=one,iv=F.inv(w),u=one;
 for(let k=1;k<=M;k++){v=F.mul(v,w);u=F.mul(u,iv);arr.set(k,v);arr.set(-k,u)}return arr});
 let map=new Map,rel=[];
 for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){let norm=4*(a*a+b*b);if(norm>86)continue;let v=F.mul(powers[3].get(-a),powers[4].get(-b)),k=key(v),list=map.get(k)||[];list.push([a,b,norm]);map.set(k,list)}
 let checks=0;
 for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){let n=a*a+b*b;if(n>86)continue;let v=F.mul(powers[0].get(a),powers[1].get(b)),M=Math.floor(Math.sqrt(86-n));for(let c=-M;c<=M;c++){let x=F.mul(v,powers[2].get(c)),ls=map.get(key(x));checks++;if(ls)for(let [d,e,z]of ls){let N=n+c*c+z;if(N<=86&&N>0)rel.push({v:[a,b,c,d,e],N})}}}
 return {checks,rel}
}

const Fs=[["221","211","1200121","1000201","1210001","212202101","202122110112102121","10102211220221102102211210121","10012120000120021221221022201001120000200121220220120212102210002101021122011021222000201211000222021021021112211022122002112120121210201","21101002222112122122120020110101122212202120002020012222220011220012020000102002120201020200122200000110201100211002112200000102002100001022220010221120101220120220021101000211012201002112200100221211122200001001000122011221"],["11","1021","202201","20011121","2020211021","10101010201","22221212211001","122122020211201","10112210101110102120101","1000102211022012120211201","122102120001100000102021111","1222201011120101122120112022201222001","2220121120211210201021212111022202222221211210102000201001","2210211220100021201122002201201100021111022210020001100110222112120000110200122121","222200011201222211020112001022001112001222122202012121012200210121120000011021201102100100020120222200220011","122102111221211011010000222002122000222010121012221021212101011012112112121000000121012220211122020210201211000220121","222210210202010211022012221202000201120112201001122120210010000010112212001220010102220122020121120110100022011120011211","2122102000122011111122021100121022020102202210212022011020122010011120020221112121210021010000020122002200110122120112121002021122112202202100110020112220211022222011002212000202001101020100012021201202120222222002100220100221102101000021210202201102211122211201112001002222022201212002112021101122121222222000121200201221102202021110111221121000111010122121202122202120001120121212200221121201122102001210110121120010211102222000211111","22122001100201112121202221002100122211010101212121222202212222200110010100102010022122002012222112002021222020101111211121002011110101011100210001221221200220002011102021120011212222122212001201001010211012001211001001102121012111101000111200122111220001221112120121011010112012221002122212111201212022210101021102221102121012112112000111020022201101102012220112110220021000212101110020011020122100121202011200102000001012222101211120020222202000010122011010212002020202210010021201101120021210210120202222121120221121212211222022000122102021012120021100010220120011020011"]];
const norms=[calculate(true),calculate(false)],counts=[];
function irreducible(f){let d=f.length-1,R=reduceFast(f),x=R([0,1]),v=x;let divisors=[];for(let p=2;p<=d;p++)if(d%p===0){let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0)prime=false;if(prime)divisors.push(d/p)}
 for(let i=1;i<=d;i++){v=cubeMod(v,R);if(divisors.includes(i))ok(pg(f,ps(v,x)).length===1,'factor Rabin gcd')}
 ok(!ps(v,x).length,'factor Frobenius');
}
for(let m=0;m<2;m++){
 let raw=norms[m].out,v=raw.findIndex(n=>n),F=monic(raw.slice(v)),R=rad(F),factors=Fs[m].map(w=>Array.from(w,Number));
 ok(raw.length-1===(m?4662:1317)&&v===(m?1924:728)&&R.length-1===(m?1656:434),'norm degrees');
 ok(factors.reduce((a,b)=>pfast(a,b),[1]).join('')===R.join(''),'complete squarefree factor product');
 ok(new Set(Fs[m]).size===Fs[m].length,'distinct factors');
 for(let f of factors)irreducible(f);
 counts.push({mode:m,norm:raw.length-1,Kvaluation:v,radical:R.length-1,factorDegrees:factors.map(f=>f.length-1)});
}
console.log(JSON.stringify({elimination:counts}));
let census=[],survivors=[];
for(let m=0;m<2;m++)for(let w of Fs[m]){
 let f=Array.from(w,Number),d=f.length-1,st=qPairState(f,m,norms[m].n1,norms[m].normDelta);
 if(st.special){ok(m===1&&w==='11','only linear exceptional K=-1');census.push({m,d,special:true});continue}
 let n=0;
 for(let s of st.good){let P=parity(s);if(!P.valid||!P.both)continue;n++;let a=starWords({...s,qs:s.qs.slice()},0);
 if(a.invalid){ok(m===1&&d===36&&a.reason==='r1_squared_equals_1','unique invalid Cayley');survivors.push({m,d,invalid:a.reason});continue}
 let R=noShortRelation(a.F,a.ws);ok(R.checks===3407&&!R.rel.length,'short relation exclusion');survivors.push({m,d,fieldDegree:a.deg,checks:R.checks,relations:R.rel.length});
 }
 census.push({m,d,genuinePairCandidates:st.qsN,nondegenerate:st.good.length,bothOdd:n});
}
ok(survivors.map(s=>s.d).join(',')==='223,36,81,119,435','odd candidate menu');
console.log(JSON.stringify({census,survivors}));
