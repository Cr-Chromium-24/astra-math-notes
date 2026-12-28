// Exact independent trace-power certificate for the omitted double-core case C at h>e.
// F3[R]/(R^3+R²−R+1), then adjoining I²=−1.
const md=x=>(x%3+3)%3;
function ok(b,m){if(!b)throw Error(m)}
function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>md((a[i]||0)+(b[i]||0))))}
function sub(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>md((a[i]||0)-(b[i]||0))))}
const f=[1,2,1,1];
for(let r=0;r<3;r++)ok(md(r*r*r+r*r-r+1)!==0,'cubic no F3 root');
function mul(a,b){if(!a.length||!b.length)return[];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=md(c[i+j]+a[i]*b[j]);for(let i=c.length-1;i>=3;i--)for(let j=0;j<3;j++)c[i-3+j]=md(c[i-3+j]-c[i]*f[j]);return trim(c.slice(0,3))}
function pow(a,n){let r=[1];while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1}return r}
function inv(a){ok(a.length,'zero inverse');return pow(a,25)}
function qadd(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}
function qsub(a,b){return[sub(a[0],b[0]),sub(a[1],b[1])]}
function qmul(a,b){return[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
function qinv(a){let n=inv(add(mul(a[0],a[0]),mul(a[1],a[1])));return[mul(a[0],n),sub([],mul(a[1],n))]}
const R=[0,1],K=[2],I=[[],[1]],one=[[1],[]],two=[[2],[]],S=[sub([],R),[]];
ok(pow(K,13).join('')==='2','minus one nonsquare in F27');
const t=qmul(two,qadd(S,I)),tr=qmul(two,qmul(qadd(t,one),qinv(qsub(t,one))));
function tracePower(n){let a=two,b=tr;for(let bit of n.toString(2)){let c=qsub(qmul(a,b),tr);if(bit==='0'){a=qsub(qmul(a,a),two);b=c}else{a=c;b=qsub(qmul(b,b),two)}}return a}
const out=[364,182,52,28].map(n=>[n,tracePower(n)]);
ok(JSON.stringify(out.map(x=>x[1]))===JSON.stringify([[[2],[]],[[1],[]],[[1,1,2],[]],[[0,1],[]]]),'both signs exact trace orders');
console.log(JSON.stringify(out));
