#!/usr/bin/env node
// Independent checker. Supply the fixed-data one-block word JS and odd-root obstruction JS as arguments (in this order).
"use strict";
function check(orderData,wordData){
const ok=(c,m)=>{if(!c)throw Error(m)}, gcd=(a,b)=>b?gcd(b,a%b):a, md=(a,p)=>(a%p+p)%p;
const primes=n=>{let f=[];for(let p=2;p*p<=n;p++)if(!(n%p)){f.push(p);while(!(n%p))n/=p}if(n>1)f.push(n);return f};
let menu=[];for(let n=2;n<=80000;n++)if(n%3){let any=false;for(let k=Math.ceil(487*n/6250);12*k<=n&&!any;k++)any=gcd(k,n)===1;if(!any)menu.push(n)}
ok(menu.length===108&&menu.at(-1)===682,"geometry menu");
let S=menu.filter(n=>primes(n).length>1&&(n%2||primes(n/2).length>1));ok(S.length===55,"n count");
let pw=(a,n,p)=>{let v=1;while(n){if(n%2)v=v*a%p;a=a*a%p;n=Math.floor(n/2)}return v};
let rows=JSON.parse(orderData.match(/const rows\s*=\s*(\[[\s\S]*?\]);/)[1]),words=JSON.parse(wordData.match(/,book\s*=\s*(\[[\s\S]*?\]);/)[1]);let accepted=new Set(rows.map(r=>r[0])),count=0,edge=0;
for(let n of S){ok(accepted.has(n),"missing arithmetic order");for(let d=1;d<n;d++)for(let h=1;h<=2;h++){let v=words.find(([q,e])=>n%q===0&&(d%q===e||md(-d,q)===e));ok(v,"missing signed full-size word");let [q,e,A,B]=v,dir=d%q===e?1:-1;
function a(k){return(Number(A[md(dir*k,q)])*h)%3}function b(k){return(Number(B[md(dir*k,q)])*h)%3}
for(let j=0;j<n;j++){ok(a(j)!==a(j+1)&&b(j)!==b(j+2)&&a(j)!==b(j)&&b(j)!==(a(j+d)+h)%3,"bad actual edge");edge+=4}count++}}
let polyGcdChecks=0;for(let [n,ell,q,x,w] of rows){if(!S.includes(n))continue;ok(primes(q).length===1&&primes(q)[0]===q&&primes(ell).length===1&&primes(ell)[0]===ell&&ell%2===1&&n%ell===0,"fixed primes");let p=1,o=0;do{p=(p*x)%q;o++;ok(o<=2*n,"wrong root period")}while(p!==1);ok(o===2*n,"period");let c=(x+pw(x,q-2,q))%q;ok(c!==0&&md(c*c%q*c-3*c+pw(c,q-2,q),q)===w,"bad trace reduction");
let trim=a=>{while(a.length&&a.at(-1)===0)a.pop();return a},minus=(a,b)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>md((a[i]||0)-(b[i]||0),q))),prod=(a,b)=>{let z=Array(a.length+b.length).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)z[i+j]=(z[i+j]+a[i]*b[j])%q;return trim(z)},rem=(a,b)=>{let t=a.slice(),ii=pw(b.at(-1),q-2,q);while(t.length>=b.length){let k=t.length-b.length,co=ii*t.at(-1)%q;for(let j=0;j<b.length;j++)t[k+j]=md(t[k+j]-co*b[j],q);trim(t)}return t};
let T=[[2],[0,1]];for(let k=2;k<=ell;k++)T.push(minus([0,...T[k-1]],T[k-2]));for(let sg of [1,-1]){let M=minus(T[ell],[md(sg*w,q)]),v=[1],b=[0,1],k=q;while(k){if(k&1)v=rem(prod(v,b),M);b=rem(prod(b,b),M);k=Math.floor(k/2)}let g=minus(v,[0,1]),h=M;while(g.length)[h,g]=[g,rem(h,g)];ok(h.length===1,"a root exists");polyGcdChecks++}}
return {geometryMenu:menu.length,actualOrders:S.length,fullSignedDisplacements:count,fullOrderEdges:edge,independentPolynomialGcds:polyGcdChecks}
}
function freshCylinder(){let M=243,W=8,mod=(u,n)=>(u%n+n)%n,rn=s=>s.reduce((a,d)=>3*a+d,0);let vals=Array.from({length:M},(_,j)=>Array.from({length:5},(_,i)=>Math.floor(j/(3**(4-i)))%3));let mat=(a,c)=>{let T=new Uint32Array(M*W);for(let j=0;j<M;j++){let[b0prev,b1prev,b0prev2,b1prev2,aprev]=vals[j];for(let aa=0;aa<3;aa++)if(aa!==aprev)for(let ba=0;ba<3;ba++)if(ba!==a&&ba!==aa&&ba!==b0prev2)for(let bb=0;bb<3;bb++)if(bb!==c&&bb!==aa&&bb!==b1prev2){let idx=rn([ba,bb,b0prev,b1prev,aa]);T[W*j+(idx>>>5)]|=1<<(idx&31)}}return T};
let mul=(T,U)=>{let Z=new Uint32Array(M*W);for(let s=0;s<M;s++){let i=s*W;for(let l=0;l<W;l++)for(let b=T[i+l];b;b=(b&(b-1))>>>0){let k=(32*l+31-Math.clz32((b&-b)>>>0))*W;for(let u=0;u<W;u++)Z[i+u]|=U[k+u]}}return Z},Ms=Array.from({length:9},(_,i)=>mat(Math.floor(i/3),i%3)),go=(a,c)=>Ms[3*mod(a,3)+mod(c,3)],diag=T=>vals.some((_,j)=>(T[W*j+(j>>>5)]>>>(j&31))&1);let cnt=0,base=0;for(let a=0;a<3;a++)for(let c=0;c<3;c++){let T=mul(mul(go(a,c),go(a+1,c+1)),go(a+2,c+2)),sq=mul(T,T),four=mul(sq,sq);if(sq.some((x,i)=>x!==four[i]))throw Error("3-site pump");cnt++}
for(let n=4;n<=24;n++)if(n===4||n%2&&n%3){let A=k=>{let b=mod(k,n);return n%3===1&&b===n-1?1:b%3};for(let d=0;d<n;d++)for(let h=0;h<3;h++){let T=go(A(0),A(d)+h);for(let t=1;t<n;t++)T=mul(T,go(A(t),A(t+d)+h));if(!diag(T))throw Error("uncovered seam");base++}}return {pump:cnt,base}}

const fs=require("node:fs");if(process.argv.length!==4)throw Error("Expected the two fixed-data JS filenames");
console.log(JSON.stringify({orders:check(fs.readFileSync(process.argv[3],"utf8"),fs.readFileSync(process.argv[2],"utf8")),twoBlock:freshCylinder()}));
