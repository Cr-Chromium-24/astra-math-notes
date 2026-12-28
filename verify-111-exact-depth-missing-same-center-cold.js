// Independent finite field for overlooked four-controlled same-center exception, h>e.
'use strict';
const mod=x=>(x%3+3)%3,ck=(v,m)=>{if(!v)throw Error(m)};
function a27(a,b){let r=0,p=1;for(let i=0;i<3;i++){r+=(a%3+b%3)%3*p;a=(a-a%3)/3;b=(b-b%3)/3;p*=3}return r}
function n27(a){let x=0,p=1;for(let i=0;i<3;i++){x+=mod(-a%3)*p;a=(a-a%3)/3;p*=3}return x}
function m27(a,b){let A=[],B=[];for(let i=0;i<3;i++){A.push(a%3);B.push(b%3);a=(a-a%3)/3;b=(b-b%3)/3}let z=Array(5).fill(0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)z[i+j]+=A[i]*B[j];for(let k=4;k>=3;k--){let c=mod(z[k]);z[k-3]+=2*c;z[k-2]+=c;z[k-1]+=2*c}return mod(z[0])+3*mod(z[1])+9*mod(z[2])}
function add(a,b){return a27(a%27,b%27)+27*a27(Math.floor(a/27),Math.floor(b/27))}
function neg(a){return n27(a%27)+27*n27(Math.floor(a/27))}
function mul(a,b){let x=a%27,y=Math.floor(a/27),u=b%27,v=Math.floor(b/27);return a27(m27(x,u),n27(m27(y,v)))+27*a27(m27(x,v),m27(y,u))}
function pow(a,n){let r=1;while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r}
const div=(a,b)=>{ck(b!==0,'nonzero division');return mul(a,pow(b,727))};
ck([0,1,2].every(t=>mod(t*t*t+t*t-t+1)!==0),'irreducible cubic');
const C=3,I=27;ck(add(add(add(pow(C,3),pow(C,2)),neg(C)),1)===0,'C polynomial');ck(mul(I,I)===2,'quadratic');for(let x=0;x<27;x++)ck(mul(x,x)!==2,'I not in odd-degree subfield');
const A=add(C,neg(I)),B=add(C,I),y=div(mul(mul(C,C),add(C,1)),add(add(mul(C,C),C),1));ck(mul(y,y)===mul(A,B),'y^2');let roots=[];for(let a=0;a<729;a++)if(mul(a,a)===A)roots.push(a);ck(roots.length===2,'all Cayley root choices');
let orders=[];for(let a of roots){let b=div(y,a);ck(mul(b,b)===B,'b root');let T=div(add(a,1),add(a,neg(1))),U=div(add(b,1),add(b,neg(1)));for(let t of [T,U]){ck(pow(t,364)===1,'order upper');for(let p of [2,7,13])ck(pow(t,364/p)!==1,'exact order lower')}orders.push([a,b,364,364])}
console.log(JSON.stringify({C,I,A,B,y,AB:mul(A,B),roots,orders,pass:true}));
