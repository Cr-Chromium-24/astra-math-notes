// Pure ES2022. Labels 0,...,4 around the true robust ring of X. All three sites omit 5.
// Axis and tangent angles below are units of 30 degrees.
const edges=[[0,1],[1,2],[2,3],[3,4],[4,0]], axes=[0,2,10];
const bits=a=>a.reduce((n,h)=>n|(1<<h),0), has=(m,h)=>!!(m&(1<<h)), sub=(a,b)=>!(a&~b);
const pop=m=>{let n=0;for(;m;m&=m-1)++n;return n};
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

function profiles(){
 const out=[];
 for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
  if(new Set([a,b,c,d]).size!==4||edges[a].some(h=>edges[b].includes(h))||edges[c].some(h=>edges[d].includes(h)))continue;
  const t=Array(5).fill(-1);t[a]=3;t[b]=9;t[c]=5;t[d]=11;
  function rr(k,hs){
   return Array.from({length:32},(_,i)=>i).filter(r=>
    edges.every((e,j)=>(has(r,e[0])!==has(r,e[1]))===hs.includes(j)) &&
    edges.every((e,j)=>t[j]<0||!proj(t[j],axes[k])||e.every(h=>has(r,h)===(proj(t[j],axes[k])>0))));
  }
  for(let y of rr(0,[a,b]))for(let z of rr(1,[c,d]))out.push({t,rs:[y,z],I:[[a,b],[c,d]]});
 }
 return out;
}
const dot=(v,w)=>2*v[0]*w[0]+v[0]*w[1]+v[1]*w[0]+2*v[1]*w[1];
function chart(P,iso,t){
 const L=[31,31,31],xa=pairs.filter(e=>sub(e,31)&&!ring.includes(e)&&!has(e,iso)),ad=adj.slice(0,18).map(row=>row.filter(v=>v<18));
 const D=at.slice(0,18).map((a,i)=>items.filter(m=>{
  if(a===3)a=-1;
  const c=i/6|0,j=i%6,b=(2*j+3*t+12)%12;
  if(a>=0&&!sub(m,L[a]))return false;
  if(sub(m,L[c])&&(pop(m)===1||pop(m)===2&&c===0&&!xa.includes(m)))return false;
  if(a===0){let k=P.t.indexOf(b);if(k>=0&&!sub(ring[k],m))return false;}
  if(a>0){
   let r=P.rs[a-1],Q=ctr[a],jv=rim[(j+1)%6].map((d,k)=>d-rim[(j+5)%6][k]);
   let g=Math.sign(dot(Q,jv))*t;if(!g)g=Math.sign(2-dot(Q,rim[j]));
   if(g&&[0,1,2,3,4].some(h=>has(m,h)&&has(r,h)!==(g<0)))return false;
   for(const k of P.I[a-1]) for(const h of edges[k])if(has(m,h)&&b===(P.t[k]+(has(r,h)?6:0))%12)return false;
  }
  return true;
 }));
 return {D,L,ad};
}
function localSat(dom,ad,L){
 let q=dom.map((_,i)=>i);for(let n=0;n<q.length;n++){
 let i=q[n],c=i/6|0;if(!dom[i].length)return false;
 for(const j of ad[i].concat(6*c+(i%6+3)%6)){
 let op=(i/6|0)===(j/6|0)&&(i%6+3)%6===j%6;
 let z=dom[j].filter(b=>dom[i].some(a=>op?(c!==0||pop((b|a)&L[c])<=3):!(a&b)));if(!z.length)return false;
 if(z.length<dom[j].length){dom[j]=z;q.push(j)}
 }}
 let i=-1;for(let j=0;j<dom.length;j++)if(dom[j].length>1&&(i<0||dom[i].length>dom[j].length))i=j;
 if(i<0)return true;return dom[i].some(m=>{let w=dom.slice();w[i]=[m];return localSat(w,ad,L)});
}

const p=profiles();let count=[p.length,0,0,0,0];
for(const P of p)for(let iso=0;iso<5;iso++){
 const [m,n]=[-1,1].map(t=>{const {D,L,ad}=chart(P,iso,t);return localSat(D,ad,L)});
 count[1]++;count[2]+=Number(m);count[3]+=Number(n);count[4]+=Number(m&&n);
}
if(JSON.stringify(count)!=="[40,200,60,60,0]")throw Error("unexpected counts "+JSON.stringify(count));
console.log(JSON.stringify(count));