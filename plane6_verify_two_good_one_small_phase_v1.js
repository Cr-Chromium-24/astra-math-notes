"use strict";
function gcd(a,b){return b?gcd(b,a%b):a}
function ck(x,m){if(!x)throw Error(m)}
function good(a,b,c){let E=[];for(let v of[a,b])for(let k=0;k<v;k++){E.push([3*k+1,3*v,1],[3*k+2,3*v,-1])}for(let k=0;k<c;k++)E.push([3*k+1,3*c,-1],[3*k+2,3*c,1]);E.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let s=1;for(let j=0;j<E.length;){let i=j+1;s+=E[j][2];while(i<E.length&&E[i][0]*E[j][1]===E[j][0]*E[i][1])s+=E[i++][2];if(s===3&&i<E.length)return true;j=i}return false}
let n=0,fail=[];
for(let a=1;a<=71;a++)for(let b=a;b<=71;b++)if(b!==2*a)for(let c=1;c<=71;c++)if(c!==a&&c!==b&&gcd(gcd(a,b),c)===1){n++;if(!good(a,b,c))fail.push([a,b,c])}
ck(n===147184&&JSON.stringify(fail)==="[[1,5,3]]","exact classification");
console.log(JSON.stringify({PASS:true,checked:n,sporadic:fail}))
