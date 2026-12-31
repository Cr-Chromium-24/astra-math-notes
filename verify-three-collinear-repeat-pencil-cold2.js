// Independent ternary incidence and live-support audit; Node or a JS shell.
const assert=(b,s)=>{if(!b)throw Error(s)};
const md=n=>(n%3+3)%3;
const nDigits=(n,d)=>{let a=[];for(let j=0;j<d;j++){a.push(n%3);n=Math.floor(n/3)}return a};
const proj=v=>{let h=v.find(x=>x!==0);return (h?v.map(x=>md(h*x)):v).join('')};
const labels=Array.from({length:26},(_,i)=>proj(nDigits(i+1,3))).filter((v,i,a)=>a.indexOf(v)===i);
const dot=(a,b)=>md([...a].reduce((n,c,k)=>n+(+c)*(+b[k]),0));
const kernels=(z,y)=>labels.filter(f=>!dot(f,z)&&!dot(f,y));
const line=(a,b)=>{const n=kernels(a,b);assert(n.length===1,"line determination");return labels.filter(x=>!dot(n[0],x))};
const p='100',r='010',zs=['110','120'],ys=['001','101'];
const second=line(p,ys[0]),L=second.find(x=>![p,...ys].includes(x));assert(L==='102',"L");
const rows=[...zs,...ys];
const allowed=zs.map(z=>line(z,L)).concat(ys.map((y,j)=>[...new Set([...line(p,ys[1-j]),...line(r,ys[1-j])])].filter(a=>![p,r,ys[1-j]].includes(a))));
const tags=[...new Set(allowed.flat())];assert(tags.length===9,"nine tags");
const subsets=A=>Array.from({length:2**A.length},(_,n)=>A.filter((_,i)=>Math.floor(n/2**i)%2));
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
function table(mode){
const masks=subsets(tags).filter(S=>mode==='col'?S.every(t=>zs.includes(t)):S.length<=2);
let tuples=0, passes=0;
for(const repeats of masks){
  const list=allowed.map((choices,i)=>subsets(choices).filter(S=>{
    if(!S.length||S.some(t=>rows.includes(t)&&!repeats.includes(t)))return false;
    // It is its own row that spends one indexed slot; an entire rationally
    // independent class, however large, cannot support one of its members by itself.
    if(S.length===1&&(rows[i]===S[0]||!repeats.includes(S[0])))return false;
    return true;
  }));
  for(const a of list[0])for(const b of list[1])for(const c of list[2])for(const d of list[3]){
    const T=[a,b,c,d];tuples++;let ok=true;
    for(let i=0;i<2;++i)for(let j=0;j<2;++j){
      const [f]=kernels(zs[i],ys[j]),z=T[i].filter(t=>dot(f,t)),y=T[j+2].filter(t=>dot(f,t));
      if(!z.length || (y.length&&(!same(z,y)||(z.length===T[i].length&&y.length===T[j+2].length))))ok=false;
    }
    passes+=+ok;
  }
}
assert(!passes,"unexpected feasible support relaxation");return {masks:masks.length,tuples,passes};
}
const cand=[[1,0],[0,1],[1,1],[1,2]];
function signed(cols){let a=new Set;for(let n=0;n<2**cols.length;n++){const x=[0,0];for(let i=0;i<cols.length;i++)for(let j=0;j<2;j++)x[j]+=cols[i][j]*((n>>i&1)?1:-1);a.add(x.map(md).join(''));}return Array.from({length:9},(_,i)=>nDigits(i,2).join('')).filter(s=>!a.has(s)).sort()}
let q3=signed(cand.slice(0,3)),q4=signed(cand);
assert(q3.join('|')==='12|21'&&q4.join('|')==='00','signed syndromes');
let compositions=0;
for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let c=0;c<=3;c++)for(let d=0;d<=3;d++){
 let e=[a,b,c,d],n=a+b+c+d;
 if(n-Math.max(...e)<2||Math.max(...e)<2)continue;
 assert(!signed(e.flatMap((m,i)=>Array(m).fill(cand[i]))).length,'repeated-column syndrome');compositions++}
function vectors(d){return Array.from({length:3**d},(_,n)=>nDigits(n,d))}
function common(lifts,h,extras=0){
 let d=h.length+extras; const v0=v=>v.concat(Array(extras).fill(0));const vv=lifts.map(v0);
 const free=Array.from({length:extras},(_,j)=>Array.from({length:d},(_,i)=>+(i===h.length+j)));
 for(let k=0;k<vv.length;k++){
 const phases=vectors(d).filter(f=>dot(f,v0(h))===1&&vv.every((v,i)=>(!dot(f,v))===(i===k))&&free.every(v=>dot(f,v)));
 const annihilator=vectors(d).filter(v=>phases.every(f=>!dot(f,v)));
 assert(phases.length>0&&annihilator.length===3&&annihilator.every(v=>v.every(x=>!x)||proj(v)===proj(vv[k])),'near annihilator')}
}
common([[0,1],[1,1],[2,1]],[1,0],2);
common([[0,1,0],[0,0,1],[0,1,1],[0,1,2]],[1,0,0],2);
const result=table('col');assert(result.masks===4,'collinear masks');
console.log(JSON.stringify({result,q3,q4,repeatedMultisets:compositions,nearRays:7}));
