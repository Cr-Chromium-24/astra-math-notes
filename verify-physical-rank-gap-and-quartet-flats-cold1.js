// Node.js, no packages. Exact Gram congruences and the actual integral seven-mark model.
const md=(x,p=3)=>(x%p+p)%p,ck=(c,s)=>{if(!c)throw Error(s);};
const dot=(x,y)=>x.reduce((t,a,i)=>t+a*y[i],0);
function det(a){if(!a.length)return 1;return a[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*
  det(a.slice(1).map(r=>r.filter((_,k)=>j!==k))),0);}
const lifts=[0,1,-1],g4=lifts.filter(g=>md(2+2*g)===1&&md(2-2*g)===1);
ck(!g4.length,'four-mark pencil');
const six=[[0,0,1],[0,1,0],[1,0,0],[0,1,1],[1,0,-1],[-1,-1,0]];
const N=six.slice(3).map(([x,y,z])=>[2*x*y,2*x*z,2*y*z]);ck(md(det(N))!==0,'local Gram coefficient matrix');
let gs=[];
for(const a of lifts)for(const b of lifts)for(const c of lifts){
 const G=[[1,a,b],[a,1,c],[b,c,1]];
 if(six.every(v=>md(dot(v,G.map(r=>dot(r,v))))===1))gs.push([a,b,c,det(G)]);}
ck(gs.length===1&&gs[0].join()==='1,-1,1,-4','rank gap');
const H=[[1,0,0,0],[2,1,-1,1],[0,1,0,0],[-2,-2,1,-1],[0,0,1,0],[0,0,0,1],[0,0,-1,-1]];
// Integral basis chosen as (y,omega,t,t*omega); equation 1=2y+omega-t+t*omega.
ck(Math.abs(det([H[0],H[2],H[4],H[5]]))===1,'actual H basis');
ck(Math.abs(det([H[1],H[2],H[4],H[5]]))===2,'exact H0 index');
for(const row of [[0,1,1,1,0,0,0],[0,0,0,0,1,1,1]])
 for(let i=0;i<4;i++)ck(dot(row,H.map(v=>v[i]))===0,'literal equilateral relation');
const rows=['0000111','0111000','1012012'].map(r=>[...r].map(Number));
ck(md(det(rows.map(r=>[r[0],r[1],r[4]])))!==0,'row independence');
for(const r of rows)for(let i=0;i<4;i++)ck(md(dot(r,H.map(v=>v[i])))===0,'true kernel');
const key=v=>v.map(x=>v.find(z=>z)<0?-x:x).join();
ck(new Set(H.map(key)).size===7,'unoriented axes');
let free=0, near=Array(7).fill(0);
for(let k=0;k<81;k++){
 const z=[27,9,3,1].map(p=>Math.floor(k/p)%3);
 const zeros=H.map((v,i)=>md(dot(v,z))===0?i:-1).filter(i=>i!==-1);
 if(!zeros.length)free++; if(zeros.length===1)near[zeros[0]]++;
}
ck(free===0&&near.every(x=>x===4),'minimal seven blocker');
const phase=H.map(v=>md(dot(v,[3,2,2,2]),6));
ck(phase.join()==='3,2,2,2,2,2,2','actual six-grid central values');
let central6=0;
for(let k=0;k<6**4;k++){let z=[216,36,6,1].map(p=>Math.floor(k/p)%6);
 if(H.every(v=>[2,3,4].includes(md(dot(v,z),6))))central6++;}
console.log('four compatible Gram entries='+g4.length+'; six compatible Gram='+gs[0]+
 '; H0 index=2; near counts='+near+'; central six-grid characters='+central6+'; witness='+phase);
