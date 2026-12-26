"use strict";
function ck(x,m){if(!x)throw Error(m)}
function gcd(a,b){return b?gcd(b,a%b):a}
// Integer open-interval witness length for two proper thirds, one near zero.
function tripleGood(a,b,c){
 let E=[];
 for(let v of[a,b])for(let k=0;k<v;k++)E.push([3*k+1,3*v,1],[3*k+2,3*v,-1]);
 for(let k=0;k<c;k++)E.push([3*k+1,3*c,-1],[3*k+2,3*c,1]);
 E.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 let s=1;
 for(let j=0;j<E.length;){
  let i=j+1;s+=E[j][2];
  while(i<E.length&&E[i][0]*E[j][1]===E[j][0]*E[i][1])s+=E[i++][2];
  if(s===3&&i<E.length){
   let n=E[i][0]*E[j][1]-E[j][0]*E[i][1],d=E[i][1]*E[j][1];
   if(1000*n>=d)return true;
  }
  j=i;
 }
 return false;
}
let n=0,N=126;
for(let a=1;a<N;a++)for(let b=a;a*a+b*b<N*N;b++)if(b!==2*a)
 for(let c=1;a*a+b*b+c*c<N*N;c++)if(c!==a&&c!==b&&gcd(gcd(a,b),c)===1&&!(a===1&&b===5&&c===3)){
  ck(tripleGood(a,b,c),"small norm triple "+[a,b,c]);n++;
 }
ck(n===423974,"triple count");
// Integer overlap witnesses in the two narrow forced-leaf bands.
const menus=[[1,4,7,10,13,16],[2,5,8]];
let pairCounts=[];
for(let [q,L,U,R] of [[0,[1,3],[17,48],80],[1,[7,24],[1,3],40]]){
 let n=0;
 for(let a=1;a<R;a++)for(let b=1;a*a+b*b<R*R;b++)if(gcd(a,b)===1&&!(a===1&&menus[q].includes(b))){
  let yes=false;
  for(let i=0;i<a&&!yes;i++){
   let l=[i*L[1]+L[0],a*L[1]],u=[i*U[1]+U[0],a*U[1]];
   for(let k=0;k<=b;k++){
    let rl=[3*k-1,3*b],ru=[3*k+1,3*b];
    let lo=l[0]*rl[1]>rl[0]*l[1]?l:rl,hi=u[0]*ru[1]<ru[0]*u[1]?u:ru;
    let w=hi[0]*lo[1]-lo[0]*hi[1],d=hi[1]*lo[1];
    if(w*3792>=d){yes=true;break}
   }
  }
  ck(yes,"small norm pair "+[q,a,b]);n++;
 }
 pairCounts.push(n);
}
ck(JSON.stringify(pairCounts)==="[3043,762]","pair counts");
// Small finite bridge; all ratios explicitly, integer arithmetic.
function isPrime(p){if(p<2)return false;for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true}
let primes=0,bridge=[0,0];
for(let p=1001;p<=3792;p++)if(isPrime(p)){
 primes++;
 for(let q=0;q<2;q++)
  for(let d=1;2*d<p;d++)if(!menus[q].includes(d)){
   let yes=false;
   for(let k=q===0?Math.floor(p/3)+1:Math.floor(7*p/24)+1;q===0?48*k<17*p:3*k<p;k++){
    let s=k*d%p;if(3*Math.min(s,p-s)<p){yes=true;break}
   }
   ck(yes,"finite bridge "+[p,q,d]);bridge[q]++;
  }
}
ck(primes===358&&JSON.stringify(bridge)==="[419756,420830]","bridge counts");
console.log(JSON.stringify({PASS:true,tripleCount:n,pairCounts,primes,bridge}));
