// Pure ES2022. Labels 0,...,4 around the true robust ring of X. X omits 5, Y omits 0.
// Axis and tangent angles below are units of 30 degrees.
const edges=[[0,1],[1,2],[2,3],[3,4],[4,0]], axes=[0,2,10], ts=[3,5,11,1,7];
const bits=a=>a.reduce((n,h)=>n|(1<<h),0), has=(m,h)=>!!(m&(1<<h)), sub=(a,b)=>!(a&~b);
const pop=m=>{let n=0;for(;m;m&=m-1)++n;return n};
const permutations=a=>!a.length?[[]]:a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(w=>[v,...w]));
const proj=(u,v)=>{let d=(u-v+12)%12;return d===3||d===9?0:d<3||d>9?1:-1};
function roles(t,c){
 const out=[];for(let r=0;r<32;r++){
  if(c===0&&has(r,0))continue;
  if(edges.some((e,j)=>e.some(h=>(c!==0||h!==0)&&proj(t[j],axes[c])&&proj(t[j],axes[c])!==(has(r,h)?1:-1))))continue;
  if(edges.some((e,j)=>e.every(h=>c!==0||h!==0)&&((proj(t[j],axes[c])===0)!==(has(r,e[0])!==has(r,e[1])))))continue;
  out.push(r);
 }return out;
}
const packs=[];
for(const t of permutations(ts)){
 if(edges[t.indexOf(3)].includes(0))continue;
 if([1,2].some(c=>{let [f,g]=edges.filter((_,j)=>!proj(t[j],axes[c]));return f.some(i=>g.includes(i))}))continue;
 for(const y of roles(t,0))for(const u of roles(t,1))for(const v of roles(t,2))packs.push({t,r:[y,u,v]});
}
const can={t:[11,1,3,5,7],r:[6,14,3]},rev={t:[7,5,3,1,11],r:[24,28,17]};
if(JSON.stringify(packs)!==JSON.stringify([can,rev]))throw Error("unexpected packing");
const rim=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], ctr=[[0,0],[1,0],[0,1],[1,-1]];
const at=Array.from({length:24},(_,i)=>{let c=i/6|0,j=i%6;return ctr.findIndex(p=>p.every((v,d)=>v===ctr[c][d]+rim[j][d]))});
const ring=edges.map(bits), items=Array.from({length:63},(_,i)=>i+1).filter(m=>pop(m)<=3), pairs=items.filter(m=>pop(m)===2);
const ys=[[12]];for(const i of [1,4,5]){const a=bits([2,i]),b=bits([3,i]);ys.push([12,a],[12,b],[12,a,b])}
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
function phase(lu,lv,iso,y,t){
 const L=[31,62,lu,lv],xa=pairs.filter(m=>sub(m,31)&&!ring.includes(m)&&!has(m,iso));
 return sat(at.map((a,i)=>items.filter(m=>{
  const c=i/6|0,j=i%6,b=(2*j+3*t+12)%12;
  if(a>=0&&!sub(m,L[a]))return false;
  if(sub(m,L[c])&&(pop(m)===1||pop(m)===2&&(c===0&&!xa.includes(m)||c===1&&!y.includes(m))))return false;
  if(a===0){let k=can.t.indexOf(b);if(k>=0&&!sub(ring[k],m))return false}
  if(c===0&&a>=2){ // only tangent veto at retaining U,V on X's row
   for(let k=0;k<5;k++)if(!proj(can.t[k],axes[a-1]))for(let h of edges[k])
    if(has(m,h)&&b===(can.t[k]+(has(can.r[a-1],h)?6:0))%12)return false;
  }
  return true;
 })));
}
const counts=[];
for(const u of [31,63])for(const v of [31,63]){
 let n=[0,0,0,0];for(let i=0;i<5;i++)for(let y of ys){
  const m=phase(u,v,i,y,-1),p=phase(u,v,i,y,1);n[0]++;n[1]+=Number(m);n[2]+=Number(p);n[3]+=Number(m&&p);
 }
 counts.push(n);
}
if(JSON.stringify(counts)!==JSON.stringify([[50,22,0,0],[50,0,0,0],[50,4,1,0],[50,0,1,0]]))throw Error("unexpected counts "+JSON.stringify(counts));
console.log(JSON.stringify({packs,counts}));