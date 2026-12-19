"use strict";
// Exact axial arithmetic after multiplication by 3-zeta; squared physical unit length is 7.
const N=7, rot=([x,y])=>[-y,x+y], add=(a,b)=>[a[0]+b[0],a[1]+b[1]],
 sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], norm=([x,y])=>x*x+x*y+y*y;
const D=[]; let u=[3,-1], v=[2,1];
for(let k=0;k<6;k++){D.push(u,v);u=rot(u);v=rot(v);}
const origin=[0,0], common=z=>z.every(x=>x%7===0), words=[];
function enumerate(i,z,E){
  if(i===12){if(E.length && E.at(-1)%2===1 && norm(z)===0) words.push(E);return;}
  if(i!==0)enumerate(i+1,z,E);
  if(E.length && E.at(-1)%2!==i%2 && !common(z))return;
  let y=z,W=E;for(let k=1;k<=2;k++){y=add(y,D[i]);W=W.concat(i);enumerate(i+1,y,W);}
}
enumerate(0,origin,[]);
function patch(E){
 let z=origin, marks=[],tips=[];
 for(let k=0;k<E.length;k++){
   const i=E[k],j=E[(k+E.length-1)%E.length];marks.push(z);
   if(i===j)for(const h of [-2,-4])marks.push(add(z,D[(12+i+h)%12]));
   if(i%2!==j%2)tips.push({point:z,type:i%2,start:i,end:(j+6)%12});
   z=add(z,D[i]);
 }
 return {marks,tips};
}
const shapes=words.map(patch);
function sector(a,b){return Array.from({length:(12+b-a)%12},(_,i)=>(a+i)%12);}
const cases=[];let trials=0,disjoint=0,separated=0,survive=0;
for(const A of shapes)for(const x of A.tips.filter(t=>t.type===0))
for(const B of shapes)for(const y of B.tips.filter(t=>t.type===1))
for(let r=0;r<6;r++){
 trials++;
 const S=sector(x.start,x.end),T=sector((y.start+2*r)%12,(y.end+2*r)%12);
 if(S.some(j=>T.includes(j)))continue;disjoint++;
 const all=A.marks.map(z=>sub(z,x.point));
 for(const q of B.marks){let z=sub(q,y.point);for(let j=0;j<r;j++)z=rot(z);all.push(z);}
 const P=[...new Map(all.map(z=>[z.join(","),z])).values()];
 let bad=false;for(let j=0;j<P.length;j++)for(let i=0;i<j;i++)if(norm(sub(P[i],P[j]))<N)bad=true;
 if(bad)continue;separated++;
 const seen=new Map();for(const z of P)for(const d of D){
   const key=add(z,d).join(","),n=1+(seen.get(key)||0);seen.set(key,n);if(n>4)bad=true;
 }
 if(!bad){survive++;cases.push({x,y,r,P,E:words[shapes.indexOf(A)],F:words[shapes.indexOf(B)]});}
}

const B=15, K0=(x,y)=>((x+64)*128+y+64),verts=[],ix=new Map(),coord=k=>[Math.floor(k/128)-64,(k%128)-64];
const shell=(z,d)=>add(z,d), keep=([x,y])=>(x+3*y)%7===0||(x+5*y)%7===0;
for(let x=-B;x<=B;x++)for(let y=-B;y<=B;y++)if(keep([x,y])){ix.set(K0(x,y),verts.length);verts.push([x,y]);}
const V=verts.length,Nb=verts.map(z=>D.map(d=>ix.get(K0(...add(z,d)))).filter(i=>i!==undefined));
const inn=verts.map(([x,y])=>Math.abs(x)<=B-3&&Math.abs(y)<=B-3);
const near=verts.map(z=>verts.flatMap((p,i)=>{let d=norm(sub(z,p));return d>0&&d<7?[i]:[];}));
const cMap=new Map();verts.forEach((z,i)=>D.forEach(d=>{let k=K0(...add(z,d));if(!cMap.has(k))cMap.set(k,[]);cMap.get(k).push(i)}));
const C=[...cMap.values()].filter(l=>l.length>=5);
const T=[];
for(const z of verts)for(let k=0;k<12;k++)for(const o of [2,10]){
const pts=[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1]].map(([a,b])=>ix.get(K0(z[0]+D[k][0]*a+D[(k+o)%12][0]*b,z[1]+D[k][1]*a+D[(k+o)%12][1]*b)));
if(pts.every(i=>i!==undefined))T.push(pts);}

for(const z of verts)for(let k=0;k<12;k++)for(const o of [2,10])for(const pat of [
[[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,-1],[1,1],[2,-1]],
[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[-1,0],[0,-1]]]){
let pts=pat.map(([a,b])=>ix.get(K0(z[0]+D[k][0]*a+D[(k+o)%12][0]*b,z[1]+D[k][1]*a+D[(k+o)%12][1]*b)));
if(pts.every(i=>i!==undefined))T.push(pts);}

const badpt=[[0,0],[-3,2],[-2,-1],[-1,3],[3,-1],[-4,5],[-1,-4],[-4,-2],[-7,0],[-3,-5]];
const orient=[];for(let refl=0;refl<2;refl++){let w=badpt.map(([x,y])=>refl?[x+y,-y]:[x,y]);for(let r=0;r<6;r++){orient.push(w);w=w.map(rot)}}
const F=[];for(let z of verts)for(let W of orient){let l=W.map(p=>ix.get(K0(...add(p,z))));if(l.every(j=>j!==undefined))F.push(l);}
T.push(...F);function prop(q){for(;;){let ch=false;
for(let i=0;i<V;i++)if(q[i]===1){for(const j of near[i]){if(q[j]===1)return false;if(!q[j]){q[j]=-1;ch=true;}}}
for(const l of C){let n=0;for(const j of l)if(q[j]===1)n++;if(n>4)return false;if(n===4)for(const j of l)if(!q[j]){q[j]=-1;ch=true;}}
for(const l of T){let n=0;for(const j of l)if(q[j]===1)n++;if(n===l.length)return false;if(n===l.length-1)for(const j of l)if(!q[j]){q[j]=-1;ch=true;}}
for(let i=0;i<V;i++)if(inn[i]&&q[i]>=0){let n=0;for(const j of Nb[i])if(q[j]>=0)n++;if(n<4){if(q[i]===1)return false;q[i]=-1;ch=true;}else if(n===4&&q[i]===1){for(const j of Nb[i])if(!q[j]){q[j]=1;ch=true;}}}
if(!ch)return true;}}
function test(P){const q=new Int8Array(V);for(const p of P){const j=ix.get(K0(...p));if(j===undefined)throw Error("missing mark");q[j]=1;}return prop(q);}

const stats=[words.length,trials,disjoint,separated,survive,V,C.length,F.length,T.length,cases.filter(c=>test(c.P)).length];
console.log("prime seven:",stats.join(","));
if(stats.join(",")!=="23,3456,1536,1107,165,249,215,108,5692,0")throw Error("unexpected screen");
