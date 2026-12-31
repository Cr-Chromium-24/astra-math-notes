const md=(x,n)=>(x%n+n)%n;
const axes=[[709,0,0,0],[0,709,0,0],[0,0,709,0],[0,0,0,709],
 [-785,-81,0,0],[81,-632,0,0],[0,0,-785,-81],[0,0,81,-632],
 [2127,2127,0,0],[0,0,2127,2127],[-2127,-2127,-2127,-2127]];
const coords=n=>axes.map(a=>a.map(v=>md(v*(n===3?1:4),n))); // 709^-1
const evals=(n,z)=>coords(n).map(a=>md(a.reduce((v,q,i)=>v+q*z[i],0),n));
const arr=n=>Array.from({length:n**4},(_,u)=>Array.from({length:4},(_,i)=>Math.floor(u/n**i)%n));
let allLoops=arr(3).filter(z=>evals(3,z).slice(-3).every(t=>t===0)).length;
let central9=arr(9).filter(z=>evals(9,z).every(t=>3<=t&&t<=6)).length;
console.log(allLoops,central9,evals(9,[4,4,4,4]).join(','));
