// Exact three-symbol phase compiler for the one-high-unit-switch case.
// E=0,F=1,X=2. High switch q is E/F at slot0 of the wrap event.
// All XE/XF switches low and each type must have pairwise angular minor
// separation strictly less than60°, tracked exactly by event order and slots.
"use strict";
const V=[];
function gen(a){if(a.length===6){if(a[5]!==a[0])V.push(a);return;}for(let x=0;x<3;x++)if(!a.length||x!==a[a.length-1])gen([...a,x]);}
gen([]);
const id=new Map(V.map((v,i)=>[v.join(""),i])),shift=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
function stat(a,b,high=false){
  const T=[],E=[],F=[];
  for(let i=0;i<6;i++){
    const x=a[i],y=b[i];
    if(x===y){T.push(-1);continue;}
    const k=Math.min(x,y)*3+Math.max(x,y);
    if(high&&i===0&&k!==1)return null;
    T.push(k);
    if(k===2)E.push(i); // XE
    if(k===5)F.push(i); // XF
  }
  if(high&&T[0]!==1)return null; // marked high E/F switch
  // each type's pairwise spacing<60: at most one slot per event
  if(E.length>1||F.length>1)return null;
  // no equal low-low switch pair at adjacent (unit) slots
  for(let i=0;i<6;i++)
    if(T[i]>=0&&T[i]===T[(i+1)%6]&&!(high&&(i===0||(i+1)%6===0)))return null;
  return [E.length?E[0]:-1,F.length?F[0]:-1];
}
// track 0=no occurrence, 1+i=only first slot i so far,
// 7+i=has moved once to predecessor slot i, must remain i.
function update(c,i){
  if(i<0)return c;
  if(c===0)return 1+i;
  if(c<=6){const a=c-1;if(i===a)return c;if(i===(a+5)%6)return 7+i;return -1;}
  return i===c-7?c:-1;
}
const adj=V.map(a=>V.flatMap((b,j)=>{const r=stat(a,b);return r?[[j,...r]]:[];}));
let witness=null,count=0;
for(let s=0;s<V.length;s++){
  const initial=s*169,seen=new Map([[initial,-1]]),Q=[initial];
  for(let i=0;i<Q.length;i++){
    let z=Q[i],v=Math.floor(z/169),e=Math.floor(z%169/13),f=z%13;
    const k=stat(V[v],V[shift[s]],true);
    if(k){
      const a=update(e,k[0]),b=update(f,k[1]);
      if(a>=0&&b>=0&&(a||b)){
        const hist=[];
        while(z>=0){hist.push({v:V[Math.floor(z/169)],e:Math.floor(z%169/13),f:z%13});z=seen.get(z);}
        hist.reverse();witness={start:V[s],hist,wrap:k,e:a,f:b};break;
      }
    }
    for(const [w,a,b] of adj[v]){
      const u=update(e,a),g=update(f,b);if(u<0||g<0)continue;
      const zz=w*169+u*13+g;
      if(!seen.has(zz)){seen.set(zz,z);Q.push(zz);}
    }
  }
  if(witness)break;
  count++;
}
const result={states:V.length,initialStatesExcluded:count,witness};
console.log(JSON.stringify(result,null,2));
if(V.length!==66||count!==66||witness!==null)throw Error("unexpected replay counts");
