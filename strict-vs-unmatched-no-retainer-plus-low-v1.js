// Pure ES2022. Labels 0,...,4 around the true robust ring of X. X omits 5, Y omits 0.
// Axis and tangent angles below are units of 30 degrees.
const edges=[[0,1],[1,2],[2,3],[3,4],[4,0]], axes=[0,2,10], ts=[3,5,11,1,7];
const bits=a=>a.reduce((n,h)=>n|(1<<h),0), has=(m,h)=>!!(m&(1<<h)), sub=(a,b)=>!(a&~b);
const pop=m=>{let n=0;for(;m;m&=m-1)++n;return n};
const permutations=a=>!a.length?[[]]:a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(w=>[v,...w]));
const proj=(u,v)=>{let d=(u-v+12)%12;return d===3||d===9?0:d<3||d>9?1:-1};
const rim=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], ctr=[[0,0],[1,0],[0,1],[1,-1]];
const at=Array.from({length:24},(_,i)=>{let c=i/6|0,j=i%6;return ctr.findIndex(p=>p.every((v,d)=>v===ctr[c][d]+rim[j][d]))});
const ring=edges.map(bits), items=Array.from({length:63},(_,i)=>i+1).filter(m=>pop(m)<=3), pairs=items.filter(m=>pop(m)===2);
const adj=Array.from({length:24},()=>[]);
function join(i,j){adj[i].push(j);adj[j].push(i)}
for(let c=0;c<4;c++)for(let j=0;j<6;j++){
 join(6*c+j,6*c+(j+1)%6);
 for(let b=c+1;b<4;b++)if(c!==2||b!==3)join(6*c+j,6*b+j);
}
function sat(d){
 const q=d.map((_,i)=>i);
 for(let n=0;n<q.length;n++){
  let i=q[n];if(!d[i].length)return false;
  for(const j of adj[i]){let z=d[j].filter(b=>d[i].some(a=>!(a&b)));if(!z.length)return false;
   if(z.length<d[j].length){d[j]=z;q.push(j)}
  }
 }
 let i=-1;for(let j=0;j<24;j++)if(d[j].length>1&&(i<0||d[j].length<d[i].length))i=j;
 if(i<0)return true;
 return d[i].some(a=>{let v=d.slice();v[i]=[a];return sat(v)});
}

// Normalize U retaining at 60 degrees, V low at 300 degrees; do not fix the Y cut sign.
const smallData=[];
let npack=0,nlow=0;
for(const th of [3,9])for(let k=0;k<5;k++)for(let i=0;i<5;i++)for(let j=0;j<5;j++){
 if(edges[k].includes(0)||k===i||k===j||edges[i].some(h=>edges[j].includes(h)))continue;
 let t=Array(5).fill(-1);t[k]=th;t[i]=5;t[j]=11;
 function roleOK(c){
  let rr=[];
  for(let r=0;r<32;r++){
   if(!c&&(!r||r===30||has(r,0)))continue;
   if(edges.some((e,q)=>e.every(h=>c||h!==0)&&
     ((has(r,e[0])!==has(r,e[1]))!==(c===0?q===k:q===i||q===j))))continue;
   if(edges.some((e,q)=>t[q]>=0&&proj(t[q],axes[c])&&
     e.some(h=>(c||h!==0)&&has(r,h)!==(proj(t[q],axes[c])>0))))continue;
   rr.push(r);
  }
  return rr;
 }
 for(const ry of roleOK(0))for(const ru of roleOK(1)){
  npack++; // Count labelled role profiles; both angle signs explicitly tested.
  let [f,g]=edges[k],p=ring[k],Ys=[[p]];for(const h of [1,2,3,4,5].filter(x=>x!==f&&x!==g)){
   const a=bits([f,h]),b=bits([g,h]);Ys.push([p,a],[p,b],[p,a,b]);
  }
  for(let iso=0;iso<5;iso++)for(const ya of Ys){
   const xa=pairs.filter(m=>sub(m,31)&&!ring.includes(m)&&!has(m,iso));
   for(const lv of items.filter(m=>pop(m)===3&&(m&33))){
    const s=[1,2,3,4].filter(h=>has(lv,h));let needX,needY;
    if(has(lv,0)&&has(lv,5)){needX=[bits([0,s[0]])];needY=[bits([5,s[0]])];}
    else if(has(lv,0)){needX=s.map(h=>bits([0,h]));needY=[bits(s)];}
    else{needX=[bits(s)];needY=s.map(h=>bits([5,h]));}
    if(!needX.every(e=>xa.includes(e))||!needY.every(e=>ya.includes(e)))continue;
    nlow++;
    if(s.concat(has(lv,0)?[0]:[]).some(h=>{
     const z=edges.map((e,q)=>e.includes(h)&&t[q]>=0?proj(t[q],10):0);
     return z.includes(1)&&z.includes(-1);
    }))continue;
    smallData.push({t,ya,xa,lv});
   }
  }
 }
}
function phase({t,ya,xa,lv},lu,sign){
 const L=[31,62,lu,lv];
 return sat(at.map((a,i)=>items.filter(m=>{
  const c=i/6|0,j=i%6,b=(2*j+3*sign+12)%12;
  if(a>=0&&!sub(m,L[a]))return false;
  if(sub(m,L[c])&&(pop(m)===1||pop(m)===2&&(c===0&&!xa.includes(m)||c===1&&!ya.includes(m))))return false;
  if(a===0){let k=t.indexOf(b);if(k>=0&&!sub(ring[k],m))return false;}
  return true;
 })));
}
const counts=[31,63].map(lu=>{
 let n=[0,0,0];for(const row of smallData){const m=phase(row,lu,-1),p=phase(row,lu,1);n[0]+=Number(m);n[1]+=Number(p);n[2]+=Number(m&&p);}return n;
});
const result={npack,nlow,after:smallData.length,counts};
if(JSON.stringify(result)!=="{\"npack\":28,\"nlow\":544,\"after\":296,\"counts\":[[64,64,0],[12,12,0]]}")throw Error("unexpected result "+JSON.stringify(result));
console.log(JSON.stringify(result));