// Node.js; exact independent witness replay. Physical B=(u,v,w*u,w*v).
const ck=(c,s)=>{if(!c)throw new Error(s);}, mod=(n,m)=>(n%m+m)%m;
const den=709, unit=i=>Array.from({length:4},(_,j)=>i===j?den:0);
const B=Array.from({length:4},(_,i)=>unit(i));
const A=[[-785,-81,0,0],[81,-632,0,0],[0,0,-785,-81],[0,0,81,-632]];
// alpha=(-1417+9*eta)/1418 and M_eta=[[-17,18],[-18,17]].
const E=[[-17,18],[-18,17]], a=[[-785,81],[-81,-632]];
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  ck(2*a[i][j]===-1417*+(i===j)+9*E[i][j],'basis action');
  ck(E[i][0]*E[0][j]+E[i][1]*E[1][j]===-35*+(i===j),'eta square');
}
ck(1417**2+35*9**2===1418**2,'alpha norm');
const L=[[3,3,0,0],[0,0,3,3],[-3,-3,-3,-3]].map(v=>v.map(x=>den*x));
const F=B.concat(A,L);
const key=v=>v.map(x=>v.find(z=>z!==0)<0?-x:x).join(',');
ck(new Set(F.map(key)).size===11,'signed axes');
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const cols=[...B.slice(0,2),...A.slice(0,2)];
let g=0;for(let i=0;i<4;i++)for(let j=0;j<i;j++)
  g=gcd(g,cols[i][0]*cols[j][1]-cols[j][0]*cols[i][1]);
ck(g===den,'index in cleared ambient coordinate pair');
for(let i=0;i<4;i++)ck(L.reduce((s,v)=>s+v[i],0)===0,'literal odd triangle');
const red=(v,n)=>v.map(x=>mod((n===9?4:1)*x,n)); // 709 inverse = 4 mod 9, 1 mod 3
for(const n of [3,9])for(let i=0;i<4;i++)
  ck(red(A[i],n).join()===red(B[i],n).join(),'actual paired residues');
const vals=(v,z,n)=>mod(red(v,n).reduce((s,x,j)=>s+x*z[j],0),n);
let blocked=0,central9=0;
for(const n of [3,9])for(let k=0;k<n**4;k++){
  const z=B.map((_,j)=>Math.floor(k/n**j)%n), phases=F.map(v=>vals(v,z,n));
  if(n===3){ck(phases.slice(8).every(t=>t===0),'loop');blocked++;}
  if(n===9 && phases.every(t=>3<=t&&t<=6))central9++;
}
const p=F.map(v=>vals(v,[4,4,4,4],9));
ck(p.join()==='4,4,4,4,4,4,4,4,6,6,6','repair');
for(let j=0;j<9;j++)for(const t of p)
  ck(Math.floor(j/3)!==Math.floor(mod(j+t,9)/3),'3-strip');
console.log('axes=11; true H/H0 index='+den**2+'; obstructed ternary characters='+blocked+
  '; globally central ninth-grid characters='+central9+'; witness='+p.join(','));
