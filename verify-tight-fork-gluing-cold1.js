'use strict';
// Independent exact audit: derive every support and liveness set directly in PG(2,3).
const assert=(x,msg)=>{if(!x)throw Error(msg||'assert')};
const tr=n=>(n%3+3)%3, v=s=>s.split('').map(Number), dot=(a,b)=>tr(a.reduce((s,n,i)=>s+n*b[i],0));
const all3=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++)all3.push([x,y,z]);
const Pts=all3.filter(w=>w.find(Boolean)===1);
const eq=(a,b)=>a.join('')===b.join(''), det=(a,b,c)=>tr(a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]));
const line=(a,b)=>Pts.filter(w=>det(a,b,w)===0);
const p=v('100'),r=v('010'),q=v('001'),u=v('101'),z=[v('110'),v('120')], L=v('102'), outs=[q,u], R=[...z,q,u];
const Ms=outs.map((y,j)=>z.map(zz=>line(zz,L).find(w=>line(r,outs[1-j]).some(k=>eq(w,k)))));
const U=[...R,L,...Ms.flat()], Ustr=U.map(w=>w.join(''));assert(new Set(Ustr).size===9);
const ids=w=>U.findIndex(x=>eq(x,w));
const allowed=R.map((x,i)=>i<2?line(x,L):[...line(p,outs[3-i]),...line(r,outs[3-i])].filter(w=>![p,r,outs[3-i]].some(t=>eq(t,w))));
const D=allowed.map(ws=>[...new Set(ws.map(ids))].sort((a,b)=>a-b));assert(!D.flat().includes(-1));
const subsets=(aa)=>aa.reduce((A,x)=>[...A,...A.map(a=>[...a,x])],[[]]);
const xy=(xs,ys)=>xs.length===ys.length&&xs.every(x=>ys.includes(x));
const uni=xs=>[...new Set(xs.flat())].sort((a,b)=>a-b);
const Cov=Pts;
const kernels=z.map(zz=>outs.map(y=>Cov.find(w=>dot(w,zz)===0&&dot(w,y)===0)));
const grams=new Map();
for(let j=0;j<2;j++){
 const cols=[L,...Ms[j]], delta=det(...cols);assert(delta!==0);
 const extras=[...z,outs[j]].map(w=>all3.find(c=>[0,1,2].every(i=>tr(c.reduce((s,h,k)=>s+h*cols[k][i],0))===w[i])));
 const normrow=c=>[tr(2*c[0]*c[1]),tr(2*c[0]*c[2]),tr(2*c[1]*c[2])];
 const rows=extras.map(normrow);assert(det(...rows)!==0);
 const gs=all3.filter(g=>extras.every((c,i)=>tr(dot(rows[i],g)+dot(c,c))===1));assert(gs.length===1);
 const [g,h,n]=gs[0],d=det([1,g,h],[g,1,n],[h,n,1]);assert(d!==0);
 grams.set(j,{cols:cols.map(ids),grams:gs,gramDet:d});
}
let masks=0,live=0,nGram=0,nFork=0;const survivors=[];
for(const m of subsets(U.map((_,i)=>i)).filter(m=>m.length<=2)){
 for(const dep of [-1,...m.filter(i=>i>1)]){
  masks++;const cap=U.map((_,i)=>i<4?(dep===i?2:(m.includes(i)?1:0)):(m.includes(i)?2:1));
  const options=D.map(s=>subsets(s).filter(t=>t.every(i=>cap[i]>0)&&t.reduce((n,i)=>n+cap[i],0)>=2));
  for(const a of options[0])for(const b of options[1])for(const c of options[2])for(const d of options[3]){
   const S=[a,b,c,d];let pass=true;
   for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const G=kernels[i][j], I=S[i].filter(t=>dot(G,U[t])!==0),J=S[2+j].filter(t=>dot(G,U[t])!==0);
    if(!I.length||(J.length&&!xy(I,J))||(I.length===S[i].length&&J.length===S[j+2].length))pass=false;
   }
   if(!pass)continue;live++;
   if(outs.some((_,j)=>{const C=grams.get(j).cols;return C.every(x=>!m.includes(x))&&xy(uni([a,b,S[2+j]]),C)})){nGram++;continue}
   assert([2,3].includes(dep));assert(xy(S[dep],[dep]));const o=5-dep,K=uni([[0,1,o],a,b,S[o]]);
   assert(K.length===6&&!K.includes(dep));const witnesses=Cov.map(w=>({w:w.join(''),zeros:K.filter(t=>!dot(w,U[t]))})).filter(s=>s.zeros.length<=1&&s.zeros.every(i=>!m.includes(i)));
   assert(witnesses.length>0);nFork++;survivors.push({m,dep,S,K,char:witnesses[0]});
  }
 }
}
assert(xy([masks,live,nGram,nFork],[109,24,12,12])&&masks===109&&live===24&&nGram===12&&nFork===12);
console.log(JSON.stringify({D,grams:[...grams.values()],masks,live,nGram,nFork,survivors}));
