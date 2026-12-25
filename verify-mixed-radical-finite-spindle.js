/* Explicit finite four-chromatic unit graph with rational horizontal coordinate.
 *
 * The vertex triple [x,b,c] embeds as (x,b sqrt(2)+c sqrt(3))/114.
 * All selected edges are checked for exact unit length, including the cross term.
 * Default output is summary.  node this-file.js --json gives the complete
 * vertex array and selected edge index array (graph is not asserted induced).
 *
 * Proof is the companion triangle-ladder / Moser spindle lifting note.
 * No SAT solver or external data are required.
 */
"use strict";
const assert=(p,m)=>{if(!p)throw Error(m)};
const h=[114,0,0],w=[78,0,48],wb=[78,0,-48],S=[h,w,wb];
const P=new Map(),E=new Map();
const key=v=>v.join(",");
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const mul=(k,v)=>v.map(x=>k*x);
const eq=(a,b)=>key(a)===key(b);
const sub=(a,b)=>add(a,mul(-1,b));
const exactUnit=d=>{
  assert(d.every(Number.isSafeInteger),"integer coefficients");
  const [x,b,c]=d.map(BigInt);
  return b*c===0n && x*x+2n*b*b+3n*c*c===114n*114n;
};
function point(v){
  assert(v.length===3&&v.every(Number.isSafeInteger),"invalid vertex");
  P.set(key(v),v); return v;
}
function edge(a,b){
  assert(exactUnit(sub(a,b)),"not a genuine unit edge: "+key(a)+" / "+key(b));
  point(a);point(b);
  E.set([key(a),key(b)].sort().join("|"),[a,b]);
}
function path(p,steps){
  let z=point(p);for(const d of steps){let q=add(z,d);edge(z,q);z=q;}return z;
}
// A word with k1 horizontal h steps and k2 pairs w,wb; signs as needed.
// Interleaving the two kinds is only a size reduction, not a proof condition.
function wordFromK(k1,k2,target,mode){
  assert(114*k1+156*k2===target,"horizontal relation wrong");
  let a=Math.abs(k1),b=Math.abs(k2),s1=Math.sign(k1),s2=Math.sign(k2),out=[],x=0;
  while(a||b){
    let takeH;
    if(!b)takeH=true;
    else if(!a)takeH=false;
    else if(mode==="balance")takeH=Math.abs(x+s1*114-target)<Math.abs(x+s2*156-target);
    else takeH=(x<target)?s1>0:s1<0;
    if(takeH){out.push(mul(s1,h));x+=s1*114;a--;}
    else{out.push(mul(s2,w),mul(s2,wb));x+=s2*156;b--;}
  }
  assert(x===target,"wrong word displacement");return out;
}
function hword(m){
  assert(m%6===0,"horizontal endpoint not in generated subgroup");
  let best=null;
  for(let k2=-100;k2<=100;k2++){
    let k1=(m/6-26*k2)/19;
    if(Number.isInteger(k1)){
      const cost=Math.abs(k1)+2*Math.abs(k2);
      if(best===null||cost<best.cost)best={k1,k2,cost};
    }
  }
  assert(best!==null,"missing horizontal word");
  return wordFromK(best.k1,best.k2,m,"target");
}
function hpath(p,m){
  let q=path(p,hword(m));assert(eq(q,add(p,[m,0,0])),"horizontal path endpoint");return q;
}
function vert(p,sign){
  assert(sign===1||sign===-1,"vertical orientation");
  let q=add(p,[0,36*sign,0]);
  let a=hpath(q,-102),b=hpath(q,102);
  edge(p,a);edge(p,b);return q;
}
// Seven shadow vertices, represented by integer pairs modulo 9.
// Order [A,B,C,D,E,F,G] has diamond edges AB,AC,BC,AF,BF and
// DE,CD,CE,DG,EG, plus FG.  Hence C,F,G forced equal and FG contradicts.
const shadowIds=[4,12,20,30,70,77,80];
const lifts=[[4,0],[30,1],[11,20],[30,39],[52,34],[23,-19],[71,53]];
const roots=lifts.map(([i,j])=>[2*i,4*j,0]);
const mod9=x=>(x%9+9)%9;
for(let i=0;i<7;i++){
  assert(mod9(lifts[i][0])+9*mod9(lifts[i][1])===shadowIds[i],"wrong residue lift");
}
assert(new Set(roots.map(key)).size===7,"distinct spindle roots");
// (u,v,shadow step p,r,is virtual horizontal 3-step?)
const shadowEdges=[
 [0,2,7,20,false],[0,1,-19,19,false],[0,5,19,-19,false],
 [1,2,-19,19,false],[1,5,-7,-20,false],[2,4,41,14,false],
 [2,3,19,19,false],[3,6,41,14,false],[3,4,-41,-14,false],
 [4,6,19,19,false],[5,6,3,0,true]
];
const expectedSpindle=["0-1","0-2","0-5","1-2","1-5","2-3","2-4","3-4","3-6","4-6","5-6"];
assert(JSON.stringify(shadowEdges.map(e=>e[0]+"-"+e[1]).sort())===JSON.stringify(expectedSpindle),"spindle edge set");
for(const [i,j,a,b,virt] of shadowEdges){
  assert(mod9(lifts[j][0]-lifts[i][0]-a)===0&&mod9(lifts[j][1]-lifts[i][1]-b)===0,"shadow residue");
  const p=roots[i],q=roots[j];let z=p;
  if(!virt){
    const step=[2*a,4*b,0];assert(exactUnit(step),"bad actual shadow step");
    z=add(p,step);edge(p,z);
  }else{
    assert(a===3&&b===0,"virtual shift");
    assert((q[0]-p[0])%6===0&&(q[0]-p[0])%18!==0,"virtual horizontal must change hue");
  }
  const dx=q[0]-z[0],dy=q[1]-z[1];
  assert((virt?dx%6===0&&dx%18!==0:dx%18===0) && dy%36===0,"gadget shift congruences");
  z=hpath(z,dx);
  while(z[1]!==q[1])z=vert(z,Math.sign(q[1]-z[1]));
  assert(eq(z,q),"wrap endpoint");
}
// The relation 19(w+wb)=26h forces the three orientation shifts to agree.
const relation=wordFromK(-26,19,0,"balance");
assert(relation.length===64,"relation path length");
assert(eq(path(roots[0],relation),roots[0]),"relation loop");
const baseP=[...P.values()],baseE=[...E.values()];
const adj=new Map(baseP.map(v=>[key(v),[]]));
for(const [a,b] of baseE){adj.get(key(a)).push(key(b));adj.get(key(b)).push(key(a))}
const seen=new Set([key(roots[0])]),stack=[key(roots[0])];
while(stack.length){const k=stack.pop();for(const z of adj.get(k))if(!seen.has(z)){seen.add(z);stack.push(z);}}
assert(seen.size===baseP.length,"base graph disconnected");
// Triangle ladders for each positive translation s at every base point.
// Every base edge is also translated by s and 2s, forcing uniform orientation.
for(const s of S){
  const t=[(s[0]-3*s[2])/2,0,(s[0]+s[2])/2];
  assert(exactUnit(s)&&exactUnit(t)&&exactUnit(sub(s,t)),"equilateral step");
  for(const p of baseP){
    for(let n=0;n<3;n++){
      const a=add(p,mul(n,s)),b=add(a,s),c=add(a,t);
      edge(a,b);edge(a,c);edge(b,c);
      if(n<2){const d=add(b,t);edge(b,d);edge(c,d);}
    }
  }
  for(const [p,q] of baseE)for(let n=1;n<=2;n++)edge(add(p,mul(n,s)),add(q,mul(n,s)));
}
const vertices=[...P.values()], epoints=[...E.values()];
const ids=new Map(vertices.map((p,i)=>[key(p),i]));
const selectedEdges=epoints.map(([p,q])=>[ids.get(key(p)),ids.get(key(q))]);
assert(new Set(vertices.map(key)).size===vertices.length,"duplicates");
assert(selectedEdges.every(([i,j])=>i!==j&&exactUnit(sub(vertices[i],vertices[j]))),"final unit check");
const maxima=[0,1,2].map(i=>vertices.reduce((m,v)=>Math.max(m,Math.abs(v[i])),0));
const stats={baseVertices:baseP.length,baseEdges:baseE.length,vertices:vertices.length,selectedEdges:selectedEdges.length,coordinateMax:maxima};
assert(JSON.stringify(stats)===JSON.stringify({baseVertices:368,baseEdges:384,vertices:5084,selectedEdges:11032,coordinateMax:[670,212,207]}),"unexpected replay summary");
globalThis.__mixedFiniteWitness={vertices,selectedEdges,roots:roots.map(p=>ids.get(key(p))),stats};
if(typeof process!=="undefined"&&process.argv.includes("--json"))console.log(JSON.stringify(globalThis.__mixedFiniteWitness));
else if(typeof console!=="undefined")console.log(JSON.stringify(stats));
