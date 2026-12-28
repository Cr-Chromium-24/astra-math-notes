'use strict';
const assert=(b,m)=>{if(!b)throw Error(m)};
const p=[[2,1,3],[1,0,3],[0,2,3]]; // C,B,E; B,A,E; A,C,E (middle index 1)
let sorted=0,instances=0,surv=0;
for(let A=0;A<4;A++)for(let B=0;B<4;B++)for(let C=0;C<4;C++)for(let E=0;E<4;E++){let h=[A,B,C,E];if(new Set(h).size!==4)continue;sorted++;
for(let i=1;i<=4;i++)for(let j=1;j<=4;j++)for(let k=1;k<=4;k++){let lev=[0,i,i+j,i+j+k],v=h.map(x=>lev[x]);instances++;if(p.some(T=>{let z=T.map(w=>v[w]);return Math.max(...z)!==z[1]&&Math.max(...z)-Math.min(...z)>=3}))continue;
surv++;let high=v.indexOf(Math.max(...v));assert(high!==3,'high outsider');let T=p.find(T=>T[0]===high);let Bp=T[1],Ap=[0,1,2].find(g=>g!==high&&g!==Bp);assert(v[Ap]===0&&v[high]===3&&v[Bp]+v[3]===3&&v[Bp]!==v[3],'bad layout')}}
let cert=0;const mod=(x,n)=>(x%n+n)%n,ab=(x,n)=>Math.min(mod(x,n),mod(-x,n));
for(let m=0;m<81;m++){if(ab(m,27)!==3)continue;for(let n=0;n<81;n++){if(ab(n,81)!==9||mod(n,3)!==0)continue;let p=mod(m,27)===3?1:-1;assert([6,12].includes(ab(m+9,27)),'W=1/3 inside K');assert(ab(n,27)===9,'H step=9');assert(ab(10*m+9*p,27)===12,'W outside K L middle');assert(ab(10*n,27)===9,'equivariance of H');cert++}}
console.log(JSON.stringify({sorted,instances,surv,order3PhaseCases:cert}));
