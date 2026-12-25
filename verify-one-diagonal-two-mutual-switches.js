// Exact two-mark macro-word relaxation for a one-diagonal exact4 center.
// E=0,F=1,X=2. Mark all mutual high switches. Two marks only.
// One designated mark is slot0 at closing wrap; second can be any
// interior event/slot or another slot of that very same wrap.
"use strict";
const V=[];
function gen(a){
  if(a.length===6){if(a[5]!==a[0])V.push(a);return;}
  for(let x=0;x<3;x++)if(!a.length||x!==a[a.length-1])gen([...a,x]);
}
gen([]);
const id=new Map(V.map((v,i)=>[v.join(""),i]));
const shift=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
const lab=(a,b)=>a===b?-1:Math.min(a,b)*3+Math.max(a,b); // EF=1, XE=2, XF=5
function make(a,b,marks){
  const T=a.map((x,i)=>lab(x,b[i]));
  if(marks.some(i=>T[i]<0))return null; // real marked switches only
  // Equal XE or XF pairs forbidden at adjacent unit slots even if marked.
  // Equal EF pairs at adjacent slots need at least one marked endpoint.
  for(let i=0;i<6;i++)
    if(T[i]>=0&&T[i]===T[(i+1)%6]&&
      (T[i]!==1||!marks.includes(i)&&!marks.includes((i+1)%6)))return null;
  let e=-1,f=-1;
  for(let i=0;i<6;i++)if(!marks.includes(i)){
    if(T[i]===2){if(e>=0)return null;e=i;}
    if(T[i]===5){if(f>=0)return null;f=i;}
  }
  return {e,f,T};
}
// Low XE/XF switches of each type have all minor angular separations <60.
// Track 0=no occurrence, 1+i=only first slot i so far,
// 7+i=has moved once to predecessor slot i, must remain there.
function update(c,i){
  if(i<0)return c;
  if(c===0)return 1+i;
  if(c<=6){const a=c-1;if(i===a)return c;if(i===(a+5)%6)return 7+i;return -1;}
  return i===c-7?c:-1;
}
const ord=V.map(a=>V.flatMap((b,j)=>{
  const r=make(a,b,[]);return r?[[j,r.e,r.f]]:[];
}));
const marked=V.map(a=>V.flatMap((b,j)=>
  Array.from({length:6},(_,i)=>{
    const r=make(a,b,[i]);return r?[j,r.e,r.f,i,r.T[i]]:null;
  }).filter(Boolean)
));
const typeId={1:0,2:1,5:2},typeList=[1,2,5];
// mark0 is angle60 at closing slot0. An interior mark at phase 0<t<60,
// slot i, differs by t+60(i-1); the angular minor separation belongs
// to class 0=(0,60), 2=(60,120), 4=(120,180).
const cat=i=>i===0||i===1?0:i===2||i===5?2:4;
// simultanous closing mark at slot i gives exact class 1=60,3=120,5=180.
const eqCat=i=>Math.min(i,6-i)*2-1;
const getkey=(t0,t1,c)=>[Math.min(t0,t1),Math.max(t0,t1),c].join(",");
const counts=new Map(),rows=[],max=66*169;
let interiorRows=0,totalReachable=0;
for(let s=0;s<66;s++){
  // State = generic labels, two low tracks, optional interior-mark descriptor.
  // h=0 no interior mark. Otherwise h=1+3*typeId+open-separation-class/2.
  // Actual slot may be forgotten after recording this class; no remaining
  // condition depends on it, and no further interior marks are allowed.
  const initial=s*169,seen=new Set([initial]),Q=[initial];
  for(let k=0;k<Q.length;k++){
    const z=Q[k],h=Math.floor(z/max),v=Math.floor(z%max/169),
      e=Math.floor(z%169/13),f=z%13,b=shift[s];
    if(h){
      const m=make(V[v],V[b],[0]);
      if(m){
        const u=update(e,m.e),w=update(f,m.f);
        const t0=m.T[0],t1=typeList[Math.floor((h-1)/3)],c=2*((h-1)%3);
        // Both marks used; X present if a mark or low track is XE/XF.
        if(u>=0&&w>=0&&(t0!==1||t1!==1||u||w)){
          const key=getkey(t0,t1,c);counts.set(key,(counts.get(key)||0)+1);
          interiorRows++;
        }
      }
    } else {
      for(let i=1;i<6;i++){
        const m=make(V[v],V[b],[0,i]);if(!m)continue;
        const u=update(e,m.e),w=update(f,m.f),t0=m.T[0],t1=m.T[i],c=eqCat(i);
        if(u<0||w<0||!(t0!==1||t1!==1||u||w))continue;
        const key=getkey(t0,t1,c);counts.set(key,(counts.get(key)||0)+1);
        rows.push({start:s,last:v,e:u,f:w,mark:i,t0,t1,c,T:m.T});
      }
    }
    for(const [j,a,b] of ord[v]){
      const u=update(e,a),w=update(f,b);if(u<0||w<0)continue;
      const zz=h*max+j*169+u*13+w;
      if(!seen.has(zz)){seen.add(zz);Q.push(zz);}
    }
    if(!h)for(const[j,a,b,i,t]of marked[v]){
      const u=update(e,a),w=update(f,b);if(u<0||w<0)continue;
      const hh=1+3*typeId[t]+cat(i)/2,zz=hh*max+j*169+u*13+w;
      if(!seen.has(zz)){seen.add(zz);Q.push(zz);}
    }
  }
  totalReachable+=seen.size;
}
let binaryRows=0,balancedRows=0,balancedFixedOrdinary=0;
for(const r of rows){
  if(r.t0===1&&r.t1===1){
    binaryRows++;
    if(r.c!==3||!(r.mark===2||r.mark===4)||r.T[r.mark===2?1:5]!==1)
      throw Error("binary intermediate apex not an unmarked EF switch");
  } else {
    balancedRows++;
    if(![1,3].includes(r.c)||Math.min(r.t0,r.t1)!==2||Math.max(r.t0,r.t1)!==5||
       r.start!==r.last||!(r.e>=1&&r.e<=6&&r.f>=1&&r.f<=6))
      throw Error("unexpected balanced row");
    const a=V[r.start];
    if(new Set(a.slice(0,3)).size!==3||a.some((x,i)=>x!==a[(i+3)%6]))
      throw Error("start not cyclic three-symbol twice");
    // Final low tracks each stayed in one slot: every interior event's
    // low XE and XF changes must be in these exact slots or absent.
    // The only reachable ordinary next state is the start itself.
    const ls=ord[r.start].filter(([j,e,f])=>
      (e<0||e===r.e-1)&&(f<0||f===r.f-1));
    if(ls.length!==1||ls[0][0]!==r.start)throw Error("balanced row has interior event");
    balancedFixedOrdinary++;
  }
}
const out={states:V.length,starts:66,totalReachable,interiorRows,
  simultaneousRows:rows.length,counts:Object.fromEntries(counts),
  binaryRows,balancedRows,balancedFixedOrdinary};
console.log(JSON.stringify(out,null,2));
if(V.length!==66||interiorRows!==0||rows.length!==28||
   counts.size!==3||counts.get("1,1,3")!==20||
   counts.get("2,5,1")!==4||counts.get("2,5,3")!==4||
   binaryRows!==20||balancedRows!==8||balancedFixedOrdinary!==8)
  throw Error("unexpected two-mark replay");