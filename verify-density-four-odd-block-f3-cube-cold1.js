// Independent exact verification for density-four full odd-block dispatch.
// Direct enumeration of all sub-subsets, not the author's subset-sum DP.
"use strict";
const lines=[];
for(let pivot=0;pivot<3;pivot++){
  const suffix=3**(2-pivot);
  for(let n=0;n<suffix;n++){
    const v=[0,0,0];v[pivot]=1;let k=n;
    for(let j=pivot+1;j<3;j++){v[j]=k%3;k=Math.floor(k/3);}
    lines.push(v);
  }
}
if(lines.length!==13 || new Set(lines.map(v=>v.join(","))).size!==13)throw Error("line list");
const counts=Array.from({length:14},()=>[0,0]);
let exactSubsets=0;
for(let mask=0;mask<8192;mask++){
  const active=lines.filter((v,i)=>mask&(1<<i)), reachable=new Set();
  function walk(i,x,y,z){
    if(i===active.length){reachable.add((x%3)*9+(y%3)*3+(z%3));exactSubsets++;return;}
    const [a,b,c]=active[i];walk(i+1,x,y,z);walk(i+1,x+a,y+b,z+c);
  }
  walk(0,0,0,0);
  const full=reachable.size===27;
  counts[active.length][full?0:1]++;
  if(active.length>=8&&!full)throw Error("missing point size >=8");
}
const expected=[[0,1],[0,13],[0,78],[0,286],[0,715],[0,1287],[936,780],[1638,78],[1287,0],[715,0],[286,0],[78,0],[13,0],[1,0]];
if(JSON.stringify(counts)!==JSON.stringify(expected)||exactSubsets!==3**13)throw Error("counts");
console.log("Independent direct F3 enumeration",JSON.stringify(counts),"exact choice pairs",exactSubsets,"PASS");
// Optional section 7: p coordinate in exact twelfths; z either 0 or 1/2.
const roots=[];
for(let k=0;k<6;k++){
  // X=k/6; doubled product coordinate p=k/12 or (k+6)/12.
  const safe=[];
  for(const p of [k,k+6]){
    if(p>=2&&p<=10)safe.push([p,0]);
    if((p>=4&&p<=8)||p===0)safe.push([p,6]);
  }
  roots.push(safe);
}
if(JSON.stringify(roots.map(x=>x.length))!==JSON.stringify([3,2,3,2,3,2]))throw Error("root counts");
console.log("M2 exact safe roots in twelfths (p,z)",JSON.stringify(roots),"PASS");
