"use strict";
// Exact primitive small-vector check for one strict third-band phase and
// two strict distance-from-zero <1/3 phases. No floating point.
function ck(x,m){if(!x)throw Error(m)}
function gcd(a,b){return b?gcd(b,a%b):a}
function good(a,b,c){
 let E=[];
 for(let k=0;k<a;k++){E.push([3*k+1,3*a,1]);E.push([3*k+2,3*a,-1]);}
 for(let v of [b,c])for(let k=0;k<v;k++){E.push([3*k+1,3*v,-1]);E.push([3*k+2,3*v,1]);}
 E.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 // t just above 0: both near-zero conditions hold, third-band does not.
 let n=2;
 for(let j=0;j<E.length;){
   let i=j+1; n+=E[j][2];
   while(i<E.length&&E[i][0]*E[j][1]===E[j][0]*E[i][1]) n+=E[i++][2];
   if(n===3&&i<E.length)return true;
   j=i;
 }
 return false;
}
let panels=0;
for(let a=1;a<=71;a++)for(let b=1;b<=71;b++)if(b!==a)
 for(let c=b;c<=71;c++)if(c!==a&&gcd(gcd(a,b),c)===1){
  ck(good(a,b,c),"primitive failure "+[a,b,c]);panels++;
 }
ck(panels===148731,"count");
console.log(JSON.stringify({PASS:true,primitivePanels:panels}));
