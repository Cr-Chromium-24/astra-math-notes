// Exact three-pressure-mark compiler in a swap-free one-diagonal component.
// Uses only necessary generic-state, cluster, and adjacent-switch restrictions.
// E=0,F=1,X=2, pair codes EF=1, XE=2, XF=5. Marked X/M means bad,
// marked EF mutual binary. Unmarked X/M can be low or good high.
"use strict";
const V=[];
function gen(a){
  if(a.length===6){if(a[5]!==a[0])V.push(a);return;}
  for(let x=0;x<3;x++)if(!a.length||x!==a[a.length-1])gen([...a,x]);
}
gen([]);
const id=new Map(V.map((v,i)=>[v.join(""),i]));
const shift=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
const lab=(a,b)=>a===b?-1:Math.min(a,b)*3+Math.max(a,b);
function make(a,b,marks){
  const T=a.map((x,i)=>lab(x,b[i]));
  if(marks.some(i=>T[i]<0))return null; // real marked switches only
  for(let i=0;i<6;i++)
    if(T[i]>=0&&T[i]===T[(i+1)%6]&&
      (T[i]!==1||!marks.includes(i)&&!marks.includes((i+1)%6)))return null;
  // Bad X/M unit-neighbor switch restrictions.
  for(const i of marks)if(T[i]===2||T[i]===5)
    for(const j of [(i+1)%6,(i+5)%6])
      if(T[j]===2||T[j]===5||T[j]===1&&!marks.includes(j))return null;
  // An unmarked EF switch cannot have both adjacent slots changing EF.
  for(let i=0;i<6;i++)
    if(T[i]===1&&!marks.includes(i)&&T[(i+1)%6]===1&&T[(i+5)%6]===1)return null;
  let e=-1,f=-1;
  for(let i=0;i<6;i++)if(!marks.includes(i)){
    if(T[i]===2){if(e>=0)return null;e=i;}
    if(T[i]===5){if(f>=0)return null;f=i;}
  }
  return {e,f,T};
}
// Unmarked same-type XE/XF pairwise angular minor separation strictly<60.
function update(c,i){
  if(i<0)return c;
  if(c===0)return 1+i;
  if(c<=6){const a=c-1;if(i===a)return c;if(i===(a+5)%6)return 7+i;return -1;}
  return i===c-7?c:-1;
}
function subsets(n,k){
  const R=[];
  for(let m=0;m<(1<<n);m++){
    let z=[];for(let i=0;i<n;i++)if(m>>i&1)z.push(i);
    if(z.length<=k)R.push(z);
  }
  return R;
}
const S=subsets(6,2),W=subsets(6,3).filter(x=>x.includes(0));
const trans=V.map(a=>V.flatMap((b,j)=>S.flatMap(mark=>{
  const r=make(a,b,mark);
  return r?[[j,r.e,r.f,mark.length,mark.filter(i=>r.T[i]!==1).length]]:[];
})));
const max=66*169;
let rows=0,counts={},total=0,allBinaryConsecutive=0,twoBad=0;
for(let s=0;s<66;s++){
  // h=3*n+b, n number of interior marks used (0..2),
  // b count of bad among them (0..n). No need to store their positions.
  const initial=s*169,seen=new Set([initial]),Q=[initial];
  for(let k=0;k<Q.length;k++){
    const z=Q[k],h=Math.floor(z/max),v=Math.floor(z%max/169),
      e=Math.floor(z%169/13),f=z%13,n=Math.floor(h/3),b=h%3;
    // Exactly three real marks overall; one designated mark at wrap slot0.
    for(const mark of W)if(mark.length+n===3){
      const r=make(V[v],V[shift[s]],mark);if(!r)continue;
      const u=update(e,r.e),w=update(f,r.f),bb=b+mark.filter(i=>r.T[i]!==1).length;
      if(u<0||w<0||!(bb||u||w))continue; // actual X occurrence
      rows++;counts[bb]=(counts[bb]||0)+1;
      if(bb===0){
        // All three binary marks at SAME wrap phase, in three consecutive slots.
        if(n!==0||r.T[0]!==1||!mark.every(i=>r.T[i]===1)||
          ![[0,1,2],[0,1,5],[0,4,5]].some(a=>a.join(",")===mark.join(",")))
          throw Error("nonconsecutive all-binary 3-mark row");
        const middle=mark.find(i=>mark.includes((i+1)%6)&&mark.includes((i+5)%6));
        if(r.T[(middle+2)%6]!==1||r.T[(middle+4)%6]!==1||
           mark.includes((middle+2)%6)||mark.includes((middle+4)%6))
          throw Error("cubic binary 120-degree outside apices not unmarked EF");
        allBinaryConsecutive++;
      }else if(bb===2)twoBad++;
      else throw Error("unexpected number of bad marks");
    }
    // Any finite number of ordinary events, or simultaneous interior marks
    // while total interior count<=2. All valid before/after vectors included.
    for(const[j,a,c,nn,bb]of trans[v])if(n+nn<=2){
      const u=update(e,a),w=update(f,c);if(u<0||w<0)continue;
      const hh=(n+nn)*3+b+bb,zz=hh*max+j*169+u*13+w;
      if(!seen.has(zz)){seen.add(zz);Q.push(zz)}
    }
  }
  total+=seen.size;
}
const out={states:V.length,starts:66,totalReachable:total,terminalRows:rows,
  badMarkCounts:counts,allBinaryConsecutive,twoBad};
console.log(JSON.stringify(out,null,2));
if(V.length!==66||total!==144858||rows!==402||allBinaryConsecutive!==30||
   twoBad!==372||counts[0]!==30||counts[2]!==372||Object.keys(counts).length!==2)
  throw Error("unexpected replay counts");