"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function phi(n){let h=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)h++;return h}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function factors(n){let ds=[];for(let d=2;d*d<=n;d++)if(n%d===0){ds.push(d);while(n%d===0)n/=d}if(n>1)ds.push(n);return ds}
function pow(a,n,p){let b=1;for(;n;n=Math.floor(n/2)){if(n%2)b=b*a%p;a=a*a%p}return b}
function data(L,lower){let p=1+L*Math.ceil(lower/L);while(!prime(p))p+=L;
 if(3*p*p>=Number.MAX_SAFE_INTEGER)throw Error('large');
 const F=factors(L);let z;for(let b=2;b<p;b++){let r=pow(b,(p-1)/L,p);if(F.every(d=>pow(r,L/d,p)!==1)){z=r;break}}
 if(z===undefined||pow(z,L,p)!==1)throw Error('order');
 let Z=[1];for(let i=1;i<L;i++)Z.push(Z[i-1]*z%p);
 let cos=new Map();for(let q=0;2*q<=L;q++){let s=(Z[q]+Z[(L-q)%L])%p;if(cos.has(s))throw Error('collision');cos.set(s,q)}
 return {p,Z,cos}}
const tables=new Map();
function cand(m,a,n,b){let L=24*lcm(m,n);if(!tables.has(L)){const f=data(L,20000);tables.set(L,[f,data(L,f.p+30000)])}
 let prev=-1;
 for(let t of tables.get(L)){const {p,Z,cos}=t;let i=a*L/(2*m),j=b*L/(2*n);
 let s=(p+Z[i]-Z[L-i])%p,w=(p+Z[j]-Z[L-j])%p;
 if(!Number.isInteger(i)||!Number.isInteger(j)||!s||!w)throw Error('self');
 let v=(s*pow(w,p-2,p)+w*pow(s,p-2,p)+s*w)%p;
 let q=cos.get(v);if(q===undefined||prev!==-1&&q!==prev)return null;prev=q}
 let q=prev,d=gcd(L,2*q);
 if(q===0||2*q===L||((L/m*a)%d!==0&&(L/n*b)%d!==0))return null;
 let h=gcd(q,L);return [q/h,L/h]}
function main(){let large=[];for(let m=20;m<=134;m++)for(let n=m-6;n<m;n++)if(phi(n)<=2*phi(gcd(m,n)))large.push([m,n]);
 let rings=[];for(let m=2;m<=19;m++)for(let a=1;2*a<=m;a++)if(gcd(a,m)===1)rings.push([m,a]);
 let adj=rings.map(()=>new Map());for(let i=0;i<rings.length;i++)for(let j=i+1;j<rings.length;j++){
 let t=cand(...rings[i],...rings[j]);if(t!==null){adj[i].set(j,t);adj[j].set(i,t)}}
 let triangles=[];for(let i=0;i<rings.length;i++)for(let [j,ij] of adj[i])if(j>i)for(let [k,jk] of adj[j])if(k>j&&adj[i].has(k))triangles.push([rings[i],rings[j],rings[k],ij,jk,adj[i].get(k)]);
 let A="010121202", B="221002110";for(let i=0;i<9;i++)if(A[i]===A[(i+1)%9]||B[i]===B[(i+2)%9]||A[i]===B[i]||A[i]===B[(i+7)%9])throw Error('color');
 return {large,rings:rings.length,triangles,colors:"passed"}}

const result=main();
if(JSON.stringify(result.large)!=="[[20,15],[25,20],[35,30]]" || result.rings!==60 || JSON.stringify(result.triangles)!=="[[[9,1],[9,2],[9,4],[1,9],[5,18],[1,18]]]")throw Error('unexpected survivors');
console.log(JSON.stringify(result));
