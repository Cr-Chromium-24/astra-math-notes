"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const patterns=[[1,5,8],[2,3,10]];
function strict(a,b,c){
 let arr=[a,b,c],E=[];for(let v of arr)for(let k=0;k<v;k++)E.push([3*k+1,3*v,1],[3*k+2,3*v,-1]);
 E.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let at=0;
 for(let i=0;i<E.length;){let j=i+1,sum=E[i][2];while(j<E.length&&E[j][0]*E[i][1]===E[i][0]*E[j][1])sum+=E[j++][2];at+=sum;if(at===3&&j<E.length)return true;i=j}
 return false;
}
function elementaryBad(a,b,c){return b===2*a||c===2*a||c===2*b||c===a+b}
function bad(v){
 let [a,b,c]=v.slice().sort((x,y)=>x-y);
 if(elementaryBad(a,b,c))return true;
 let g=gcd(gcd(a,b),c);return patterns.some(P=>P[0]===a/g&&P[1]===b/g&&P[2]===c/g);
}
let B=[],checks=0;
for(let a=1;a<=71;a++)for(let b=a;b<=71;b++)for(let c=b;c<=71;c++){
 if(gcd(gcd(a,b),c)!==1||elementaryBad(a,b,c))continue;
 checks++;if(!strict(a,b,c))B.push([a,b,c]);
}
if(checks!==49334||JSON.stringify(B)!==JSON.stringify(patterns))throw Error("triple classification");
for(let P of patterns)if(strict(...P))throw Error("sporadic not bad");
function menu(A){
 const map=new Map(),add=(p,q=1)=>{let g=gcd(p,q);p/=g;q/=g;if(p>0&&!A.some(a=>p===a*q))map.set(p+"/"+q,[p,q])};
 for(let a of A){add(a,2);add(2*a)}
 let [a,b]=A;add(a+b);add(Math.abs(a-b));
 for(let P of patterns)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j&&a*P[j]===b*P[i])add(a*P[3-i-j],P[i]);
 return [...map.values()].sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
}
let panels=[];
for(let A of patterns){const M=menu(A);let n=0;
 for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++){
  let [p,q]=M[i],[r,s]=M[j],d=lcm(q,s),V=[...A.map(a=>a*d),p*d/q,r*d/s];n++;
  let good=false;for(let a=0;a<5;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<5;c++)if(!bad([V[a],V[b],V[c]])){good=true}
  if(!good)throw Error("all bad 5 "+V)
 }
 panels.push({anchor:A,menu:M,n});
}
console.log(JSON.stringify({PASS:true,tripleChecks:checks,sporadic:B,panels}));
