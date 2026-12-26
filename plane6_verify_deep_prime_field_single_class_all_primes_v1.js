"use strict";
function ck(x,m){if(!x)throw Error(m)}
function menu(p){let a=[];for(let h=0;h<p;h++){let r=(4+h*h)%p,D=-1;for(let j=0;j<=(p-1)/2;j++)if(j*j%p===r)D=j;a.push(D)}return a;}
let target=[[11,3,4],[13,3,4],[17,3,4],[17,4,5],[23,6,7],[29,3,4]],rem=[];
for(let [p,d,e] of target){let D=menu(p);if(D.includes(d)&&D.includes(e))rem.push([p,d,e]);}
ck(JSON.stringify(rem)==="[[11,3,4]]","sole exception");
let D=menu(11);ck(JSON.stringify(D)==="[2,4,-1,-1,3,-1,-1,3,-1,-1,4]","p11 table");
let e=D.map((d,i)=>i!==0&&d>=0?i:0).filter(i=>i);for(let a of e)for(let b of e)ck(!e.includes((a+b)%11),"no triangle");
console.log(JSON.stringify({PASS:true,smallPrimeExceptions:6,remaining:rem,p11FineDifferences:e,triangleTests:e.length**2}));
