// Exact no-five-EF-run contradiction for the forward cyclic palette diamond.
// No angular availability or number of interior events is constrained.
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
function update(c,i){
  if(i<0)return c;
  if(c===0)return 1+i;
  if(c<=6){const a=c-1;if(i===a)return c;if(i===(a+5)%6)return 7+i;return -1;}
  return i===c-7?c:-1;
}

// A five-run is a maximal cyclic run of 5 consecutive EF changes in one
// simultaneous phase event. The geometry permits only runs of lengths 1,3,5.
// Under contradiction assumption of NO five-run, reject all but 1 and 3.
function stat(a,b){
  const T=a.map((x,i)=>lab(x,b[i]));
  if(T.every(x=>x===1))return null; // six-EF orbit geometrically impossible
  let e=-1,f=-1;
  for(let i=0;i<6;i++){
    if(T[i]===2){if(e>=0)return null;e=i;}
    if(T[i]===5){if(f>=0)return null;f=i;}
    if(T[i]>=2&&T[i]===T[(i+1)%6])return null;
  }
  for(let i=0;i<6;i++)if(T[i]===1&&T[(i+5)%6]!==1){
    let n=0;while(n<6&&T[(i+n)%6]===1)n++;
    if(n!==1&&n!==3)return null;
  }
  return [e,f];
}
const adj=V.map(a=>V.flatMap((b,j)=>{const r=stat(a,b);return r?[[j,...r]]:[]}));
let terminalRows=0,totalReachable=0;
for(let s=0;s<66;s++){
  const initial=s*169,seen=new Set([initial]),Q=[initial];
  for(let k=0;k<Q.length;k++){
    const z=Q[k],v=Math.floor(z/169),e=Math.floor(z%169/13),f=z%13;
    const r=stat(V[v],V[shift[s]]);
    // Wrap exact initial shift. Require X to have a switch (active rim).
    if(r&&update(e,r[0])>=0&&update(f,r[1])>=0&&(e||f||r[0]>=0||r[1]>=0))
      terminalRows++;
    for(const[j,a,b]of adj[v]){
      const u=update(e,a),w=update(f,b);if(u<0||w<0)continue;
      const zz=j*169+u*13+w;if(!seen.has(zz)){seen.add(zz);Q.push(zz);}
    }
  }
  totalReachable+=seen.size;
}
const out={states:V.length,starts:66,totalReachable,terminalRows};
console.log(JSON.stringify(out,null,2));
if(V.length!==66||totalReachable!==13246||terminalRows!==0)
  throw Error("unexpected no-five-run replay");