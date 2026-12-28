// F3 sparse bivariate polynomial and rational operations.
const md=x=>(x%3+3)%3,zero=new Map(),C=n=>md(n)?new Map([['0,0',md(n)]]):new Map(),V=i=>new Map([[i===0?'1,0':'0,1',1]]);
function add(a,b){let z=new Map(a);for(let[k,x]of b){let v=md((z.get(k)||0)+x);if(v)z.set(k,v);else z.delete(k)}return z}
function neg(a){return new Map([...a].map(([k,n])=>[k,md(-n)]))}
const sub=(a,b)=>add(a,neg(b));
function mul(a,b){let z=new Map;for(let[k,x]of a)for(let[j,y]of b){let ks=k.split(',').map(Number),js=j.split(',').map(Number),key=[ks[0]+js[0],ks[1]+js[1]].join(','),v=md((z.get(key)||0)+x*y);if(v)z.set(key,v);else z.delete(key)}return z}
function pow(a,n){let b=C(1);while(n){if(n%2)b=mul(b,a);a=mul(a,a);n>>=1;}return b}
function deg(f,i){return Math.max(-1,...[...f.keys()].map(k=>+k.split(',')[i]))}
function extractF(f){let d=deg(f,1),r=Array.from({length:d+1},()=>[]);for(let[k,x]of f){let[a,c]=k.split(',').map(Number);r[c][a]=x}return r.map(s=>Array.from({length:s.length},(_,i)=>s[i]||0))}

function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function pa(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)+(b[i]||0));return trim(z)}
function ps(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=md((a[i]||0)-(b[i]||0));return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)if(b[j])z[i+j]=md(z[i+j]+a[i]*b[j]);return trim(z)}
function pd(a,b,exact=false){if(!b.length)throw Error('zero');a=[...a];let q=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let k=a.length-b.length,c=md(a.at(-1)*b.at(-1));q[k]=c;for(let i=0;i<b.length;i++)a[i+k]=md(a[i+k]-c*b[i]);trim(a)}if(exact&&a.length)throw Error('nonexact division');return[trim(q),a]}
function monic(a){return a.length&&a.at(-1)===2?a.map(x=>md(2*x)):a}
function pg(a,b){while(b.length){let r=pd(a,b)[1];a=b;b=r}return monic(a)}
function res(f,g){let n=f.length-1,m=g.length-1,N=n+m,M=Array.from({length:N},()=>Array.from({length:N},()=>[]));for(let j=0;j<m;j++)for(let i=0;i<=n;i++)M[j][i+j]=f[n-i].slice();for(let j=0;j<n;j++)for(let i=0;i<=m;i++)M[m+j][i+j]=g[m-i].slice();let den=[1],sign=1;
for(let k=0;k<N-1;k++){let t=k;while(t<N&&!M[t][k].length)t++;if(t===N)return[];if(t!==k){[M[t],M[k]]=[M[k],M[t]];sign=md(-sign)}let v=M[k][k];for(let i=k+1;i<N;i++)for(let j=k+1;j<N;j++)M[i][j]=pd(ps(pm(M[i][j],v),pm(M[i][k],M[k][j])),den,true)[0];den=v;for(let i=k+1;i<N;i++)M[i][k]=[];}
return monic(M[N-1][N-1]);}
function deriv(f){return trim(f.slice(1).map((n,i)=>md(n*(i+1))))}
function pth(f){let r=[];for(let i=0;i<f.length;i++){if(i%3!==0&&f[i])throw Error('not pth');if(i%3===0)r.push(f[i]);}return trim(r)}
function rad(f){if(f.length<=1)return[1];let d=deriv(f);if(!d.length)return rad(pth(f));let g=pg(f,d),h=pd(f,g,true)[0],r=rad(g);return monic(pm(h,pd(r,pg(r,h),true)[0]))}
function mm(a,b,f){return pd(pm(a,b),f)[1]}
function ppow(a,n,f){let r=[1];n=BigInt(n);while(n){if(n&1n)r=mm(r,a,f);a=mm(a,a,f);n>>=1n;}return r}
function dd(f){let res=[],x=[0,1],v=x;for(let d=1;2*d<f.length;d++){v=ppow(v,3n,f);let h=pg(f,ps(v,x));if(h.length>1){res.push([d,h]);f=pd(f,h,true)[0];if(f.length===1)break;v=pd(v,f)[1];}}if(f.length>1)res.push([f.length-1,f]);return res;}

let K=V(0),A=V(1),one=C(1),K2=pow(K,2),K3=pow(K,3),k=sub(one,K),h=add(one,K),A2=pow(A,2);
let Cub=sub(sub(sub(sub(pow(A,3),A2),mul(K,A)),K3),sub(K2,K));
let aa=mul(K2,pow(k,2)),bb=mul(pow(h,2),A2);
let L0=sub(mul(aa,sub(one,A)),mul(bb,add(sub(add(K2,K),A2),A)));
let L1=sub(neg(aa),mul(bb,sub(sub(one,A),K)));
let Q=add(add(pow(L0,2),mul(mul(sub(one,A),L0),L1)),mul(sub(sub(A2,A),K),pow(L1,2)));
let Rpair=res(extractF(Cub),extractF(Q));
let H1= sub(add(add(neg(mul(h,pow(A,4))),mul(sub(one,K2),A2)),mul(mul(K,k),A)),mul(K,h));
let H2=sub(mul(A2,sub(add(K3,K2),K)),pow(add(add(add(K,one),A2),pow(A,4)),2));
let Rall=res(extractF(H1),extractF(H2));

function ok(b,m){if(!b)throw Error(m)}
const certs=[["01","211202012201","12002111012112101"],["11","01","200221111","2022111221"]];
let out=[];
for(let [i,R]of [Rpair,Rall].entries()){
 let C=certs[i].map(w=>Array.from(w,Number)),RD=rad(R);
 ok(R.length===(i?23:37)&&RD.length===(i?20:29),'resultant/radical degrees');
 ok(C.reduce((a,b)=>pm(a,b),[1]).join('')===RD.join(''),'radical factorization');
 for(let f of C){let d=f.length-1,x=[0,1];ok(ps(ppow(x,3n**BigInt(d),f),pd(x,f)[1]).length===0,'Frobenius');for(let q=2;q<=d;q++){if(d%q)continue;let prime=true;for(let j=2;j*j<=q;j++)if(q%j===0)prime=false;if(prime)ok(pg(f,ps(ppow(x,3n**BigInt(d/q),f),x)).length===1,'irreducibility')}}
 out.push({degree:R.length-1,radicalDegree:RD.length-1,factors:certs[i]})
}
console.log(JSON.stringify(out));

 // Complete exact candidate replay: split sextic over an explicit finite field,
 // enumerate all triples, then reconstruct the outer angles and test their order parity.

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
const fw=["211202012201","12002111012112101","200221111","2022111221"];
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
function getSplit(f){
 let B=FF(Array.from(f,Number)),L=polylib(B),factors=L.factor(qPoly(B,[0,1])), F=B,K=[0,1],deg=f.length-1;
 let quad=factors.find(g=>g.length===3);
 if(quad){let dis=B.sub(B.mul(quad[1],quad[1]),quad[0]);ok(sqrtOps(B).sqrt(dis)===null,'quad irreducible');F=Quad(B,dis);K=F.lift(K);deg*=2;}
 let Lft=x=>quad?F.lift(x):x,roots=[];
 for(let g of factors){if(g.length===2){roots.push(F.sub(F.zero,Lft(g[0])));continue}ok(g.length===3,'quadratics');let [c,b]=g.map(Lft),dis=F.sub(F.mul(b,b),c),r=sqrtOps(F).sqrt(dis);ok(r!==null,'split quad');roots.push(F.mul(F.fromInt(2),F.add(F.sub(F.zero,b),r)),F.mul(F.fromInt(2),F.sub(F.sub(F.zero,b),r)));}
 ok(roots.length===6&&new Set(roots.map(F.key)).size===6,'all 6 roots');
 for(let r of roots){let v=F.zero;for(let a of qPoly(F,K).slice().reverse())v=F.add(F.mul(v,r),a);ok(F.isZero(v),'root verification')}
 return {F,K,deg,roots,basef:f};
}
function candidates(f){
 let {F,K,deg,roots,basef}=getSplit(f),{add,sub,mul,div,inv,eq,pow,one,zero,isZero,key}=F,k=sub(one,K),Z=q=>div(mul(q,sub(k,mul(q,q))),K),Y=q=>{let z=sub(Z(q),one);return mul(z,z)},X=q=>pow(q,3n),cands=[];
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let h=j+1;h<6;h++){
 let a=roots[i],b=roots[j],c=roots[h],x=[X(a),X(b),X(c)],y=[Y(a),Y(b),Y(c)];if(y.some(isZero))continue;let E=div(sub(y[0],y[1]),sub(x[0],x[1]));if(isZero(E)||!eq(mul(E,sub(x[0],x[2])),sub(y[0],y[2])))continue;
 let S=add(one,pow(sub(x[0],div(y[0],E)),F.q/3n));cands.push({indices:[i,j,h],qs:[a,b,c],E,S,F,K,deg,basef});
 }
 return cands;
}
function liftState(st,D){
 let G=Quad(st.F,D),f=x=>G.lift(x);for(let j of ['K','E','S','e','Delta','t','u','a','b'])if(j in st)st[j]=f(st[j]);if(st.qs)st.qs=st.qs.map(f);if(st.rs)st.rs=st.rs.map(f);st.F=G;st.deg*=2;return G;
}
function needSqrt(st,name,target){
 let F=st.F,q=st[target],r=sqrtOps(F).sqrt(q);if(r===null){let G=liftState(st,q);r=[G.base.zero,G.base.one];ok(G.eq(G.mul(r,r),st[target]),'adjoin sqrt')}
 st[name]=r;
}
function expand(st){
 // S, E, K, qs lifted in place
 needSqrt(st,'Delta','K');needSqrt(st,'e','E');
 let F=st.F;st.t=F.mul(F.fromInt(2),F.add(st.S,st.Delta));st.u=F.mul(F.fromInt(2),F.sub(st.S,st.Delta));
 if(F.isZero(st.t)||F.isZero(st.u))return null;needSqrt(st,'a','t');needSqrt(st,'b','u');F=st.F;
 if(F.eq(st.a,F.one)||F.eq(st.a,F.fromInt(2))||F.eq(st.b,F.one)||F.eq(st.b,F.fromInt(2)))return null;
 let T=F.div(F.add(st.a,F.one),F.sub(st.a,F.one)),U=F.div(F.add(st.b,F.one),F.sub(st.b,F.one));
 let k=F.sub(F.one,st.K),Z=q=>F.div(F.mul(q,F.sub(k,F.mul(q,q))),st.K);
 st.rs=st.qs.map(q=>F.pow(F.div(F.sub(Z(q),F.one),st.e),F.q/3n));
 if(st.rs.some(r=>F.isZero(r)||F.eq(r,F.one)||F.eq(r,F.fromInt(2))))return null;
 let Xs=st.rs.map(r=>F.div(F.add(r,F.one),F.sub(r,F.one)));
 let oddN=F.q-1n;while(!(oddN&1n))oddN>>=1n;let odd=[T,U].map(x=>F.eq(F.pow(x,oddN),F.one));
 // Verify actual local equations (C1) at all six, to guard against candidate extras
 let check=true;for(let t of [st.t,st.u])for(let r of st.rs){let D=F.sub(t,F.mul(r,r)),D1=F.add(D,F.one),D2=F.mul(D,D);if(F.isZero(D)||F.isZero(D1))check=false;let left=F.mul(D2,F.add(D2,F.one)),right=F.mul(st.e,F.pow(F.mul(r,D1),3n));if(!F.eq(left,right))check=false}
 return {...st,T,U,Xs,odd,check};
}

ok(fw.join(',')===[certs[0][1],certs[0][2],certs[1][2],certs[1][3]].join(','),'all remaining K factors');
let outcome=fw.map(f=>{let z=candidates(f);ok(z.length===1,'exact collinear triple count');let s=expand(z[0]);ok(s!==null&&s.check,'reconstructed six local equations');ok(s.odd.some(x=>!x),'both outsiders odd impossible');return {Kdegree:f.length-1,triples:1,fieldDegree:s.deg,odd:s.odd,sixFullChecks:s.check}});
ok(outcome.map(x=>x.odd.join(',')).join(';')==='true,false;false,true;false,false;true,false','parity menu');
console.log(JSON.stringify(outcome));
