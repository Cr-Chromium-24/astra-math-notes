'use strict';
// Independent Cold2 replay. Run: node <this-file.js>. No packages.
function must(v,s){if(!v)throw Error(s)}
const mod=x=>(x%3+3)%3;
function key(v){const fst=v.find(x=>x!==0);if(!fst)return null;return v.map(x=>mod(x*fst)).join('')}
const affine=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)affine.push([i,j,k]);
const pts=[...new Set(affine.map(key).filter(Boolean))].sort();
const groups=new Map(),linePts=[];
function line(a,b){
  const A=[...a].map(Number),B=[...b].map(Number),p=new Set();
  for(let s=0;s<3;s++)for(let t=0;t<3;t++){
    const v=key(A.map((x,j)=>mod(s*x+t*B[j])));if(v)p.add(v);
  }
  return [...p].sort().join(',');
}
for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){const s=line(pts[i],pts[j]);groups.set(s,s.split(','))}
for(const L of groups.values())linePts.push(L);
must(pts.length===13&&linePts.length===13&&linePts.every(L=>L.length===4),'bad PG');
const kk=['110,120,101,102,011,012','110,120,001,102,121,111'].map(s=>s.split(','));
console.log('PG order: '+pts.join(' '));
const hitSets=[];
for(const X of kk){
 const mins=[],wits=[];
 for(const p of pts){
    const star=linePts.filter(L=>L.includes(p));must(star.length===4,'star');
    const n=star.map(L=>L.filter(z=>X.includes(z)).length);
    const m=Math.min(...n);mins.push(m);wits.push(n.filter(v=>v===m).length);
    must(m<=1&&(!X.includes(p)||m===1),'extension/tangent failed');
 }
 must(mins.join('')==='1111111111111','expected minima');
 hitSets.push(X.slice().sort().join(','));
 console.log('min='+mins.join('')+'; multiplicities='+wits.join(','));
}
// Reconstruct #20 exceptional gadget types from support conditions independently of its bitmask implementation.
const tags=['110','120','001','101','102','121','111','011','012'];
const allowed=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]];
const bag=x=>Array.from(new Set(x)).sort((a,b)=>a-b);
function subsets(L){let o=[[]];for(const x of L)o=o.concat(o.map(t=>t.concat([x])));return o}
const same=(a,b)=>a.join(',')===b.join(',');
let masks=0,all=0,exc=0;const hist=Object.create(null);
for(const repeated of subsets(tags.map((_,i)=>i)).filter(s=>s.length<=2)){
  for(const t of [null,...repeated.filter(i=>i>=2)]){
    masks++;const cap=tags.map((_,i)=>Math.min(2,(i>=4?1:0)+(repeated.includes(i)?1:0)+(i===t?1:0)));
    const choices=allowed.map(s=>subsets(s).filter(c=>c.every(j=>cap[j]>0)&&c.reduce((sum,i)=>sum+cap[i],0)>=2));
    for(const a of choices[0])for(const b of choices[1])for(const c of choices[2])for(const d of choices[3]){
      const T=[a,b,c,d];let ok=true;
      for(let i=0;i<2;i++)for(let j=0;j<2;j++){
        const z=T[i].filter(k=>k!==i),y=T[j+2].filter(k=>k!==j+2&&k!==6+2*j-i);
        if(!z.length||y.length&&(!same(z,y)||z.length===T[i].length&&y.length===T[j+2].length))ok=false;
      }
      if(!ok)continue;
      all++;
      if([0,1].some(j=>{const f=[4,5+2*j,6+2*j];return !f.some(k=>repeated.includes(k))&&same(bag([...a,...b,...T[j+2]]),f)}))continue;
      exc++;must(t===2||t===3,'dependent tag');must(same(T[t],[t]),'target support');
      const o=5-t,ids=bag([0,1,o,...a,...b,...T[o]]),K=ids.map(i=>tags[i]).sort().join(',');
      must(ids.length===6&&!ids.includes(t)&&ids.filter(i=>repeated.includes(i)).length<=1,'tag simplicity');
      must(hitSets.includes(K),'unexpected gadget');hist[K]=(hist[K]||0)+1;
    }
  }
}
must(masks===109&&all===24&&exc===12&&Object.keys(hist).length===2,'#20 classes');
console.log('fork masks='+masks+' support rows='+all+' Gram='+(all-exc)+' survivors='+exc+' types='+JSON.stringify(hist));
// The affine hyperplanes for at most four singleton loops in #18 descend, after fixing L, to three or four nonparallel lines.
// Exhaust all four directions of an affine 3x3 plane and all right sides; every cover has four private points or more.
const normals=[[1,0],[0,1],[1,1],[1,2]],q=affine.filter(p=>p[2]===0);
let collections=0,covers=0,minPrivate=Infinity;
for(const I of subsets([0,1,2,3])){
 const max=3**I.length;
 for(let n=0;n<max;n++){
  collections++;
  const rhs=I.map((_,k)=>Math.floor(n/(3**k))%3);
  const incidence=q.map(p=>I.filter((k,j)=>mod(normals[k][0]*p[0]+normals[k][1]*p[1])===rhs[j]));
  if(incidence.some(r=>r.length===0))continue;
  covers++;must(I.length===4,'short cover');
  const counts=I.map(k=>incidence.filter(r=>r.length===1&&r[0]===k).length);
  must(counts.every(n=>n>0),'nonessential');minPrivate=Math.min(minPrivate,...counts);
 }
}
console.log('affine configurations='+collections+' full covers='+covers+' minimum private points per member='+minPrivate);
