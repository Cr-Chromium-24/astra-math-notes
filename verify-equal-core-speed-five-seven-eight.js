// Exact denominator and finite-boundary checks for the two-outsider six-speed menu.
"use strict";
const check=(b,msg)=>{if(!b)throw Error(msg);}, mod=(a,n)=>(a%n+n)%n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const good=(a,n)=>3*a>=n&&3*a<=2*n, open=(a,n)=>3*a>n&&3*a<2*n;
const mid=N=>Array.from({length:N},(_,i)=>i).filter(i=>good(i,N));
let cells=0;
for(const L of [5,7,8]){
  // Endpoint events for u and its translates are exactly multiples of one third.
  // j/6, j=0,...,5 samples every open cell and boundary.
  for(let u=0;u<6;u++){
    let G=Array.from({length:L},(_,j)=>j).filter(j=>good(6*j+u,6*L));
    if(L===5)check((G.length===1)===open(u,6),"five");
    if(L===7)check((G.length===3)===good(u,6),"seven");
    if(L===8)check((G.length===2)===open(u,6),"eight");
    for(const c of [1,2]){let z=mod(u+2*c,6), w=mod(u-2*c,6);check(!(open(z,6)&&open(w,6)),"two signs");check((!good(z,6)&&!good(w,6))===open(u,6),"two closed signs");}
    cells++;
  }
}
for(let k=0;k<3;k++)check(!(mod(14*k,21)>1&&mod(14*k,21)<3),"seven signed difference");
const possible=N=>Array.from({length:N},(_,j)=>j).filter(j=>mid(N).every(u=>5*Math.min(mod(j*u,N),mod(-j*u,N))<N));
const expected={2:[0],4:[0,2],5:[0],7:[0,2,5],8:[0],10:[0]};
for(const [n,e] of Object.entries(expected))check(String(possible(+n))===String(e),"exception "+n);
for(let n of [2,4,5,7,8,10])check(mid(n).every(u=>15*u>7*n&&15*u<8*n)===[2,4].includes(n),"fifths");
let all=[];
for(let a=1;a<=4;a++)for(let b=a;b<=4;b++)for(let c=b;c<=4;c++){const v=[a,b,c];if(gcd(gcd(a,b),c)!==1)continue;
if(v.every(x=>v.every(y=>[1,2,4].includes(x/gcd(x,y)))))all.push(v.join(""));}
check(all.join(",")==="111,112,114,122,124,144","triples");
console.log(JSON.stringify({cells,exceptional:expected,necessary:all}));
