"use strict";
// Independent nested quadratic field, basis {1,s,c,sc} where 4s²+2s−1=0, c²=1−s².
// Unlike the source verifier, uses rational-pair towers and forward elimination/back substitution.
const assert=(x,m)=>{if(!x)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}assert(b!==0n,"zero denominator");let g=gcd(a,b);return [a/g,b/g]}
const qadd=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qneg=a=>[-a[0],a[1]],qmul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),qinv=a=>q(a[1],a[0]),qsub=(a,b)=>qadd(a,qneg(b)),qzero=a=>a[0]===0n;
const H=x=>[x,q(0)],Hadd=(x,y)=>x.map((a,i)=>qadd(a,y[i])),Hneg=x=>x.map(qneg),Hsub=(x,y)=>Hadd(x,Hneg(y)),Hzero=x=>x.every(qzero);
function Hmul(x,y){let z=qmul(x[1],y[1]);return [qadd(qmul(x[0],y[0]),qmul(q(1,4),z)),qsub(qadd(qmul(x[0],y[1]),qmul(x[1],y[0])),qmul(q(1,2),z))]}
function Hinv(x){let y=[qsub(x[0],qmul(x[1],q(1,2))),qneg(x[1])],n=Hmul(x,y);assert(qzero(n[1]),"quadratic norm");return y.map(v=>qmul(v,qinv(n[0])))}
const c2=[q(3,4),q(1,2)],C=x=>[H(x),H(q(0))],zero=C(q(0)),one=C(q(1)),half=C(q(1,2)),s=[[q(0),q(1)],H(q(0))],c=[H(q(0)),H(q(1))];
const add=(x,y)=>x.map((a,i)=>Hadd(a,y[i])),neg=x=>x.map(Hneg),sub=(x,y)=>add(x,neg(y)),iszero=x=>x.every(Hzero),eq=(x,y)=>iszero(sub(x,y));
function mul(x,y){return [Hadd(Hmul(x[0],y[0]),Hmul(c2,Hmul(x[1],y[1]))),Hadd(Hmul(x[0],y[1]),Hmul(x[1],y[0]))]}
function inv(x){let n=Hsub(Hmul(x[0],x[0]),Hmul(c2,Hmul(x[1],x[1]))),a=Hinv(n);return [Hmul(x[0],a),Hneg(Hmul(x[1],a))]}
const div=(x,y)=>mul(x,inv(y)),vadd=(x,y)=>x.map((a,i)=>add(a,y[i])),vsub=(x,y)=>x.map((a,i)=>sub(a,y[i])),dot=(x,y)=>add(mul(x[0],y[0]),mul(x[1],y[1])),d2=(x,y)=>dot(vsub(x,y),vsub(x,y));
const r=div(one,mul(C(q(2)),c)),tau=add(one,mul(C(q(2)),s)),X=add(r,mul(tau,c));
const base={P:[r,zero],T:[sub(X,c),add(half,s)],U:[X,half],L:[X,neg(half)]};
function rot(v,n){for(let i=0;i<n;i++)v=[sub(mul(s,v[0]),mul(c,v[1])),add(mul(c,v[0]),mul(s,v[1]))];return v}
let V=[],labels=[];for(let i=0;i<5;i++)for(let [k,v] of Object.entries(base)){labels.push(k+i);V.push(rot(v,i))}
function key(a,b){return [a,b].sort().join("/")}
let expected=new Set();for(let i=0;i<5;i++){let j=(i+1)%5;for(let [a,b] of [["P"+i,"P"+((i+2)%5)],["T"+i,"P"+i],["T"+i,"P"+j],["T"+i,"U"+i],["T"+i,"L"+j],["U"+i,"L"+i]])expected.add(key(a,b));}
let M=[],N=40,nb=0;function row(){return Array(N+1).fill(zero)}
for(let i=0;i<20;i++)for(let j=0;j<i;j++){
 let v=vsub(V[i],V[j]),bar=eq(dot(v,v),one),e=expected.has(key(labels[i],labels[j]));assert(bar===e,"bar mismatch "+labels[i]+" "+labels[j]);
 if(!bar)continue;nb++;if(key(labels[i],labels[j])===key("U0","L0"))continue;let a=row();a[2*i]=v[0];a[2*i+1]=v[1];a[2*j]=neg(v[0]);a[2*j+1]=neg(v[1]);M.push(a)
}
assert(nb===30&&M.length===29,"bar count");
for(let i=0;i<20;i++)if(labels[i][0]==="U"||labels[i][0]==="L"){let a=row();a[2*i]=V[i][0];a[2*i+1]=V[i][1];a[N]=half;M.push(a)}
let gauge=row();gauge[1]=one;M.push(gauge);assert(M.length===N,"40 rows");
// forward fraction-field elimination; no row normalization (distinct from author's Gauss-Jordan).
for(let i=0;i<N;i++){
 let j=i;while(j<N&&iszero(M[j][i]))j++;assert(j<N,"singular");
 [M[i],M[j]]=[M[j],M[i]];let reciprocal=inv(M[i][i]);
 for(let k=i+1;k<N;k++)if(!iszero(M[k][i])){let m=mul(M[k][i],reciprocal);M[k][i]=zero;for(let l=i+1;l<=N;l++)M[k][l]=sub(M[k][l],mul(m,M[i][l]));}
}
let v=Array(N).fill(zero);for(let i=N-1;i>=0;i--){let a=M[i][N];for(let j=i+1;j<N;j++)a=sub(a,mul(M[i][j],v[j]));v[i]=div(a,M[i][i]);}
let ell=sub(v[5],v[7]);assert(eq(ell,sub(mul(C(q(30)),s),C(q(5)))),"exact lambda");
const kappa=div(C(q(2)),add(one,div(mul(mul(C(q(2)),X),s),c)));
assert(eq(kappa,sub(mul(C(q(6)),s),one)),"kappa exact");assert(eq(ell,mul(C(q(5)),kappa)),"five relation");
const f=div(c,mul(C(q(2)),X)),w=add(div(s,c),div(one,mul(C(q(2)),X))),a=div(C(q(5)),mul(mul(c,c),w)),b=div(mul(C(q(10)),mul(tau,half)),mul(mul(C(q(2)),s),c)),g=div(mul(a,f),add(a,b));
assert(eq(g,sub(C(q(1,4)),mul(half,s))),"g exact");
// n54=(2sc,tau/2), n18=(c,s); verify exact trig ratio equalities using field.
let n36=[mul(tau,half),mul(mul(C(q(2)),s),c)],eF=[c,neg(s)],R72=[s,neg(c)],R36=[n36[0],neg(n36[1])];
assert(eq(R72[1],neg(mul(tau,dot(eF,R72)))),"tau ratio");
assert(iszero(add(mul(tau,R36[1]),dot(eF,R36))),"inv tau ratio");
console.log("Independent quartic field exact 40-row derivative PASS; 30 bars; lambda, kappa, g, wedge ratios all exact.");
