const N=15,M=(1<<N)-1;
const pop=new Uint8Array(M+1),rank=new Uint8Array(M+1),
      colo=new Uint16Array(M+1),bm=[];
for(let S=1;S<=M;S++){
 pop[S]=pop[S&(S-1)]+1;
 const pivot=[0,0,0,0];let r=0;
 for(let x=1;x<=15;x++)if(S>>(x-1)&1){
  let y=x;
  for(let i=3;i>=0;i--)if(y>>i&1){
   if(pivot[i])y^=pivot[i];else {pivot[i]=y;r++;break}
  }
 }
 rank[S]=r;
 if(pop[S]===4&&r===4)bm.push(S);
}
for(let S=1;S<=M;S++)for(let x=0;x<15;x++)
 if((S>>x&1)&&rank[S^(1<<x)]<rank[S])colo[S]|=1<<x;
const counts=[0,0,0,0,0],survivors=[];
function visit(A,start){
 if(A.length<7){
  for(let x=start;x<=15;x++)visit([...A,x],x);
  return
 }
 const B=[1,2,4,8,...A],c=new Uint8Array(16);
 for(let x of B)c[x]++;
 let S=0,one=0,two=0;
 for(let x=1;x<=15;x++){
  const bit=1<<(x-1);
  if(c[x])S|=bit;
  if(c[x]===1)one|=bit;
  if(c[x]===2)two|=bit;
 }
 counts[0]++;
 if(colo[S]&one)return;
 let viable=false,blocked=false;
 for(let j of bm){
  if((j&S)!==j)continue;
  const t=S&~(one&j);
  if(rank[t]!==4)continue;
  viable=true;
  const oneT=(one&~j)|(two&j);
  if(colo[t]&oneT){blocked=true;break;}
 }
 if(!viable)return;counts[1]++;
 if(pop[S]===11)counts[2]++;else counts[3]++;
 if(!blocked){counts[4]++;survivors.push(B)}
}
visit([],1);
const GL=[];
for(let a=1;a<=15;a++)for(let b=1;b<=15;b++)
for(let c=1;c<=15;c++)for(let d=1;d<=15;d++){
 if(rank[(1<<(a-1))|(1<<(b-1))|(1<<(c-1))|(1<<(d-1))]!==4)continue;
 const f=Array(16).fill(0);
 for(let x=0;x<16;x++){
  if(x&1)f[x]^=a;if(x&2)f[x]^=b;if(x&4)f[x]^=c;if(x&8)f[x]^=d;
 }
 GL.push(f)
}
function canon(B){
 let best=null;
 for(let f of GL){
  const y=B.map(x=>f[x]);let mask=0;
  for(let x of y)mask|=1<<(x-1);
  const std=1|2|8|128;
  if((mask&std)!==std)continue;
  let k=y.sort((a,b)=>a-b).map(x=>x.toString(16)).join("");
  if(best===null||k<best)best=k;
 }
 return best
}
const orbits={};
for(let B of survivors){const k=canon(B);orbits[k]=(orbits[k]||0)+1;}
console.log(JSON.stringify({bases:bm.length,GL:GL.length,counts,
 orbits:Object.entries(orbits).sort()}));

