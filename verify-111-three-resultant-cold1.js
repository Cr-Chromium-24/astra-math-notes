'use strict';
const RAW=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,2,0,1,0,0,0,2,0,0,0,0,0,1,0,0,0,2,0,1,0,1,0,0,0,0,0,2,0,1,0,0,0,1,0,2,0,2,0,1,0,2,0,1,0,1,0,1,0,1,0,2,0,2,0,0,0,0,0,2,0,1,0,1,0,1,0,1,0,0,0,2,0,2,0,2,0,1,0,1,0,0,0,2,0,1,0,0,0,1,0,2,0,1,0,2,0,0,0,0,0,2,0,0,0,0,0,1,0,2,0,2,0,1,0,1,0,1,0,0,0,2,0,0,0,1,0,1,0,2,0,1,0,0,0,0,0,0,0,1,0,2,0,0,0,2,0,0,0,0,0,2,0,1,0,1,0,2,0,2,0,0,0,0,0,0,0,2,0,0,0,0,0,2,0,2,0,2,0,2,0,0,0,2,0,0,0,1,0,1,0,2,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,1,0,2,0,1,0,2,0,2,0,2,0,2,0,1,0,0,0,1,0,2,0,1,0,2,0,0,0,1,0,0,0,1,0,0,0,2,0,2,0,1,0,1,0,0,0,1,0,2,0,0,0,2,0,2,0,0,0,2,0,2,0,0,0,0,0,2,0,1,0,2,0,0,0,1,0,2,0,2,0,2,0,0,0,1,0,1,0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,1,0,0,0,2,0,2,0,2,0,2,0,1,0,1,0,2,0,1,0,1,0,2,0,1,0,2,0,0,0,1,0,1,0,2,0,0,0,0,0,2,0,0,0,0,0,0,0,1,0,1,0,1];
function auditResultant(RAW){
const q=2187,degree=7,mod3=x=>(x%3+3)%3;
function plus(a,b){let z=0,w=1;for(let i=0;i<degree;i++){z+=((a%3+b%3)%3)*w;a=(a-a%3)/3;b=(b-b%3)/3;w*=3}return z}
function minus(a){let z=0,w=1;for(let i=0;i<degree;i++){z+=((3-a%3)%3)*w;a=(a-a%3)/3;w*=3}return z}
let primitive=null,logs=null,exp=null;for(let f=1;f<q;f++){if(f%3===0)continue;let neg=minus(f),neg2=plus(neg,neg),L=new Int16Array(q).fill(-1),E=[],x=1;while(L[x]<0&&x){L[x]=E.length;E.push(x);let c=Math.floor(x/729);x=(x*3)%q;if(c)x=plus(x,c===1?neg:neg2)}if(x===1&&E.length===q-1){primitive=f;logs=L;exp=E;break}}
if(primitive===null)throw Error('primitive field');const neg=Array.from({length:q},(_,i)=>minus(i)),mul=(a,b)=>a&&b?exp[(logs[a]+logs[b])%(q-1)]:0,iv=a=>{if(!a)throw Error('inverse zero');return exp[(q-1-logs[a])%(q-1)]},fp=(a,n)=>n===0?1:a?exp[(logs[a]*n)%(q-1)]:0;
let addtab=new Uint16Array(q*q);for(let i=0;i<q;i++)for(let j=0;j<=i;j++)addtab[i*q+j]=addtab[j*q+i]=plus(i,j);
const add=(a,b)=>addtab[a*q+b],sub=(a,b)=>add(a,neg[b]),trim=a=>{while(a.length&&!a.at(-1))a.pop();return a},P=a=>a?[a]:[];
function pa(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=add(a[i]||0,b[i]||0);return trim(z)}
function ps(a,b){let z=Array(Math.max(a.length,b.length)).fill(0);for(let i=0;i<z.length;i++)z[i]=sub(a[i]||0,b[i]||0);return trim(z)}
function pm(a,b){if(!a.length||!b.length)return[];let z=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=add(z[i+j],mul(a[i],b[j]));return trim(z)}
const pw=(a,k)=>{let v=[1];while(k--)v=pm(v,a);return v};
function rem(a,b){let x=a.slice(),i=iv(b.at(-1));while(x.length>=b.length){let k=x.length-b.length,c=mul(x.at(-1),i);for(let j=0;j<b.length;j++)x[j+k]=sub(x[j+k],mul(c,b[j]));trim(x)}return x}
function rs(f,g){let r=1;while(g.length>1){let n=f.length-1,m=g.length-1,h=rem(f,g);if(!h.length)return 0;let k=h.length-1;r=mul(r,fp(g.at(-1),n-k));if((n*m)%2)r=neg[r];[f,g]=[g,h]}if(!g.length)return 0;return mul(r,fp(g[0],f.length-1))}
function polys(a){let x=P(a),c=[0,1],a2=pw(x,2),bnum=ps([],pa(a2,[1])),bden=x,D=ps(a2,pw(c,2)),dn=ps(pw(bnum,2),pw(x,4)),dd=a2;
let pn=pm(pa(D,[1]),pa(pm(pa(D,[1]),dd),dn)),f1=ps(pm(pw(pn,2),ps(dd,pn)),pm(pw(dn,2),dd));
function G(rn,rd){let M=pm(pw(bden,2),pw(rd,2)),N=ps(pm(pw(bnum,2),pw(rd,2)),pm(pw(rn,2),pw(bden,2)));return[pm(pm(pw(N,2),pa(pw(N,2),pw(M,2))),pw(rd,3)),pm(pm(M,pw(pa(N,M),3)),pw(rn,3))]}
let [u,v]=G(c,[1]),[w,z]=G(pa(pm(x,c),[1]),pa(x,c)),f2=ps(pm(u,z),pm(w,v));return [f1,f2]}
let count=0,drop=0,ratio=null,zeros=0;for(let a=0;a<q&&count<900;a++){let [F,G]=polys(a);if(F.length!==13||G.length!==21){drop++;continue}let t=rs(F,G),v=0;for(let i=RAW.length-1;i>=0;i--)v=add(mul(v,a),RAW[i]);if(!v){if(t)throw Error('zero result mismatch');zeros++}else{let r=mul(t,iv(v));if(!r)throw Error('nonzero mismatch');if(ratio===null)ratio=r;if(r!==ratio)throw Error('scalar mismatch')}count++}
if(count<=816||!ratio)throw Error('coverage degree');return{fieldPolynomial:primitive,count,drop,ratio,zeros,degreeBound:816}
}
const r=auditResultant(RAW);if(JSON.stringify(r)!=="{\"fieldPolynomial\":16,\"count\":900,\"drop\":3,\"ratio\":2,\"zeros\":0,\"degreeBound\":816}")throw Error('independent audit mismatch');console.log(JSON.stringify(r));
