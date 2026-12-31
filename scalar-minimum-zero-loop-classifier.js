const F=65535,N=11,M=(1<<N)-1;
function add(S,x){let T=S;for(let v=0;v<16;v++)if((S>>>v)&1)T|=1<<(v^x);return T}
const spaces=[1],ids=new Map([[1,0]]);
for(let i=0;i<spaces.length;i++)for(let x=0;x<16;x++){
 let t=add(spaces[i],x);
 if(!ids.has(t)){ids.set(t,spaces.length);spaces.push(t)}
}
const trans=spaces.map(s=>Array.from({length:16},(_,x)=>ids.get(add(s,x))));
const full=ids.get(F);
const pop=new Uint8Array(M+1),low=new Uint8Array(M+1),js=[];
for(let m=1;m<=M;m++){
 pop[m]=pop[m&(m-1)]+1;low[m]=Math.log2(m&-m);
 if(pop[m]===4)js.push(m);
}
const survivors=[],counts=[0,0,0,0,0];
function visit(A,start){
 if(A.length<7){for(let x=start;x<=15;x++)visit([...A,x],x);return}
 let B=[1,2,4,8,...A],S=new Uint8Array(M+1);
 for(let m=1;m<=M;m++){let i=low[m];S[m]=trans[S[m&~(1<<i)]][B[i]]}
 counts[0]++;
 if(B.some((_,i)=>S[M^(1<<i)]!==full))return;
 let viable=false,colo=false;
 for(let j of js){
  let t=M^j;if(S[j]!==full||S[t]!==full)continue;
  viable=true;
  for(let i=0;i<N;i++)if((t>>i&1)&&S[t^(1<<i)]!==full){colo=true;break;}
  if(colo)break;
 }
 if(!viable)return;counts[1]++;
 if(new Set(B).size===11)counts[2]++;else counts[3]++;
 if(!colo){counts[4]++;survivors.push(B)}
}
visit([],1);
function canon(B){
 let S=[...new Set(B)],best=null;
 for(let a of S)for(let b of S)if(a!==b)
 for(let c of S)if(![a,b,a^b].includes(c))
 for(let d of S){
  let W=[0,a,b,a^b,c,a^c,b^c,a^b^c];
  if(W.includes(d))continue;
  let f=new Array(16);
  for(let i=0;i<8;i++){f[W[i]]=i;f[W[i]^d]=i+8}
  let s=B.map(x=>f[x].toString(16)).sort().join("");
  if(best===null||s<best)best=s;
 }
 return best;
}
let orbits={};
for(let B of survivors){let k=canon(B);orbits[k]=(orbits[k]||0)+1}
console.log(spaces.length, counts, Object.entries(orbits).sort());

