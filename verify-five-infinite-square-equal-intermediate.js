/* Exact F3 eliminations and one positive two-ring word. Low-degree coefficients first. */
const mod=x=>(x%3+3)%3, trim=a=>{while(a.length&&!a.at(-1))a.pop();return a},one=[1],x=[0,1],z=[];
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>mod((a[i]||0)+(b[i]||0))))}
const sc=(a,n)=>trim(a.map(v=>mod(v*n))),sub=(a,b)=>add(a,sc(b,-1));
function mul(a,b){let c=[];for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod((c[i+j]||0)+a[i]*b[j]);return trim(c)}
function pow(a,n){let b=one;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(b,a);return b}
function div(a,b){let c=[];a=a.slice();while(a.length>=b.length){let d=a.length-b.length,k=mod(a.at(-1)*b.at(-1));c[d]=k;for(let j=0;j<b.length;j++)a[j+d]=mod(a[j+d]-k*b[j]);trim(a)}return [Array.from(c,k=>k||0),a]}
function gcd(a,b){while(b.length){let r=div(a,b)[1];a=b;b=r}return a.length?sc(a,a.at(-1)):[]}
function quadNorm(p,lin){let A=[],B=[];for(let i=p.length-1;i>=0;i--){[A,B]=[sub([p[i]],mul(add(one,x),B)),sub(A,sc(B,lin))]}return add(sub(pow(A,2),sc(mul(A,B),lin)),mul(add(one,x),pow(B,2)))}
// δ² + lin δ + (1+l)=0; A-lower residual l=−(δ−1)^2 -> lin=1; C-lower l=−(δ+1)^2 -> lin=−1.
let x2=pow(x,2),v=add(x2,one),p=sub(mul(pow(v,2),pow(sub(x,one),21)),mul(x2,pow(add(x,one),9)));
let q=mul(v,sub(pow(mul(x2,v),2),pow(sub(pow(x,6),one),2)));
let ra=quadNorm(p,1),rc=quadNorm(q,-1);
let c3=sub(sub(pow(x,3),x),one),q4=sub(pow(x,4),pow(add(x,one),2));
let g=gcd(ra,rc),tot=mul(mul(c3,q4),g);
const assert=(v,m)=>{if(!v)throw Error(m)};
assert(g.join()==="1"&&gcd(ra,mul(c3,q4)).join()==="1"&&gcd(rc,mul(c3,q4)).join()==="1","resultants");
const root1=sub(x,one),q2=sub(sub(pow(x,2),x),one);assert(mul(pow(root1,2),q2).join()===q4.join(),"quartic");
for(let t=0;t<3;t++)assert(div(c3,[mod(-t),1])[1].length,"cubic irreducibility");
const cubicMixedNum=mul(add(one,x),pow(sub(x,one),2)),quadMixedNum=mul(pow(x,2),sub(x,one));
assert(gcd(c3,mul(cubicMixedNum,sub(cubicMixedNum,x))).join()==="1","cubic mixed");
assert(gcd(q2,mul(quadMixedNum,sub(quadMixedNum,add(x,one)))).join()==="1","quadratic mixed");
const w="02201012".split("").map(Number);
for(let k=0;k<4;k++){assert(w[k]!==w[(k+2)%4],"middle");assert(w[4+k]!==w[4+(k+1)%4],"leaf");assert(w[4+k]!==w[k]&&w[4+k]!==w[(k+1)%4],"cross")}
console.log(JSON.stringify({RA:ra,RC:rc,allThreeGcds1:true,cubicAndQuadraticMixedExcluded:true,word:w.join("")}));
