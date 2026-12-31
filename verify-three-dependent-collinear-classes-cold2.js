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
// Independent exact bounded regressions for the real-lift construction.
// rhs is measured in thirds. Bezout coefficients are reconstructed, not assumed.
const test=(ok,msg)=>{if(!ok)throw Error(msg)};
function euclid(a,b){if(!b)return [a,1,0];let [g,x,y]=euclid(b,a%b);return [g,y,x-Math.floor(a/b)*y]}
function prim(c){let v=[1],g=c[0];for(const d of c.slice(1)){let [h,a,b]=euclid(g,d);v=v.map(x=>a*x).concat(b);g=h}return [g,v]}
function verifyLift(max,phases){let blocks=0,targets=0;function gen(rem,min,c){if(!rem){if(c.length<=1)return;const [g,bez]=prim(c);if(g!==1)return;
 const t=c.reduce((a,b)=>a+b);test(bez.reduce((s,v,i)=>s+v*c[i],0)===1,"Bezout");
 for(const rhs of phases){const num=Array.from({length:t+1},(_,i)=>t+i).find(n=>(n-rhs)%3===0); 
 test(num!==undefined,"central numerator");const step=(rhs-num)/3;
 // The exact real xi are (num+3*t*step*bez[i])/(3*t).
 test(c.reduce((s,a,i)=>s+a*(num+3*t*step*bez[i]),0)===rhs*t,"exact target");targets++}
 blocks++;return}for(let x=min;x<=rem;x++)gen(rem-x,x,c.concat(x))}
 for(let total=2;total<=max;total++)gen(total,1,[]);return {blocks,targets}}

const tbl=table('all');assert(tbl.masks===46,'mask count');
const vs=Array.from({length:27},(_,i)=>nDigits(i,3));
const L2=[1,0,0],p2=[0,1,0], plane=line(proj(L2),proj(p2)),outside=labels.filter(t=>!plane.includes(t));
const tau=vs.filter(f=>dot(f,L2)===1); let sampledLists=0,maxMin=0;
// Repeated rays allowed, intentionally stronger than the actual singleton lists.
function examine(list,lo){let min=Math.min(...tau.map(f=>list.filter(x=>!dot(f,x)).length));
 assert(min<=1,"too many singleton zeros");sampledLists++;maxMin=Math.max(maxMin,min);
 if(list.length<4)for(let i=lo;i<outside.length;i++)examine(list.concat(outside[i]),i)}
examine([],0);
console.log(JSON.stringify({table:tbl,lift:verifyLift(17,[-8,-4,0,4,8]),singletonCases:sampledLists,maxMin}));
