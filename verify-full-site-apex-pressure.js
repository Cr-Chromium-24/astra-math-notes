// Exact finite replay for full-site local sufficiency and external apex pressure.
// No floating geometry / trig, except none; angle representatives are integer degrees.
"use strict";
const assert=(c,m="assertion")=>{if(!c)throw Error(m)};
const mod=(x,m)=>((x%m)+m)%m;
function perm(a){return a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]]}
const ALL=perm([0,1,2,3,4,5]), ID=ALL[0];
assert(ALL.length===720);
function sectors(axes,edge) {
 const ray=axes.flatMap(a=>[mod(a+90,360),mod(a-90,360)]).sort((a,b)=>a-b);
 assert(new Set(ray).size===6);
 return ray.map((a,i)=>{
  const b=ray[(i+1)%6],gap=mod(b-a,360);
  assert(gap>0&&gap<180);
  // Doubled midpoint, using integer-angle arithmetic throughout.
  const mid2=mod(2*a+gap,720),d=mod(mid2-2*edge+360,720)-360;
  assert(Math.abs(d)!==180);
  const s=Math.abs(d)<180?1:-1;
  const U=mod(edge+90,360),L=mod(edge-90,360);
  const tau=a===U||b===U?1:a===L||b===L?-1:0;
  return {a,b,s,tau};
 });
}
function port(A,B,p,q) {
 return p.every((h,i)=>{
  const x=A[i],y=B[q.indexOf(h)];
  return x.s===y.s&&(!x.tau||!y.tau||-x.tau*y.tau===x.s);
 });
}
function omit(S,p,normal) {
 const e=mod(normal+90,360);
 const j=S.findIndex(z=>mod(e-z.a,360)>0&&mod(e-z.a,360)<mod(z.b-z.a,360));
 assert(j>=0,"generic apex direction required");
 return [[p[(j+1)%6],p[(j+2)%6]],[p[(j+4)%6],p[(j+5)%6]]];
}
function crossIntersect(A,B) {return A.every(p=>B.every(q=>p.some(h=>q.includes(h))))}
const types=[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2]];
const reps=t=>t[0]===t[1]?[0,60*t[0]+20,60*t[1]+40]:[0,60*t[0]+30,60*t[1]+30];
const both=[],single=[],survivors=[];let ports=0;
for(let i=0;i<6;i++){
 const row=[],row1=[];
 for(let j=0;j<6;j++){
  const A=sectors(reps(types[i]),0),B=sectors(reps(types[j]),180);
  let n=0,one=0,b=0;
  for(const q of ALL)if(port(A,B,ID,q)){
   n++;
   const up=crossIntersect(omit(A,ID,60),omit(B,q,120));
   const down=crossIntersect(omit(A,ID,300),omit(B,q,240));
   if(up||down)one++;
   if(up&&down){b++;survivors.push([i,j,q]);}
  }
  assert(n===9,"9 compatible ports");
  ports+=n;row.push(b);row1.push(one);
 }
 both.push(row);single.push(row1);
}
const expected=[[0,0,1,0,0,0],[0,0,0,0,0,0],[1,0,1,0,0,1],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,1,0,0,0]];
const expSurv=[[0,2,[1,4,5,3,0,2]],[2,0,[0,4,5,1,3,2]],[2,2,[3,0,5,4,1,2]],[2,5,[1,3,5,0,4,2]],[5,2,[4,1,5,0,3,2]]];
assert(ports===324&&JSON.stringify(both)===JSON.stringify(expected)&&JSON.stringify(survivors)===JSON.stringify(expSurv));
console.log("external-apex type order",types,"ports",ports,"survivors",survivors.length,"table",both,"one-or-both",single);
console.log("surviving normalized assignments",survivors);

// Exact local disk example: scale coordinates by 5.
const P=[[0,0],[5,0],[5,5],[0,5],[3,4],[8,4],[8,9],[3,9]];
const label=[[0,1,2,3,4,5],[2,5,0,4,1,3],[4,3,1,0,5,2],[3,5,4,2,0,1],[4,3,1,0,5,2],[1,4,2,5,3,0],[5,0,3,4,2,1],[0,2,5,1,3,4]];
const ray=[[5,0],[0,5],[-4,3],[-5,0],[0,-5],[4,-3]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const dsq=(a,b)=>dot(sub(a,b),sub(a,b));
const E=[],adj=P.map(()=>[]),nonunit=[];
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
 const d=dsq(P[i],P[j]);assert(d>0);
 if(d===25){E.push([i,j]);adj[i].push(j);adj[j].push(i)}else nonunit.push(d);
}
assert(E.length===12&&adj.every(a=>a.length===3));
assert(Math.min(...nonunit)===5&&Math.max(...nonunit.filter(d=>d<25))===20&&Math.min(...nonunit.filter(d=>d>25))===50);
// Epsilon 1/20: 2eps=1/10. Nonunit distances <=sqrt(20)/5 < 9/10,
// or >=sqrt(50)/5 > 11/10; centers separated by > 1/10.
assert(4*20<81&&4*50>121&&4*5>1);
for(let i=0;i<6;i++){
 const u=ray[i],v=ray[(i+1)%6];
 assert(dot(u,u)===25&&cross(u,v)>0);
 // Minimum sine of consecutive tangent gap is 3/5: cross >=15.
 assert(cross(u,v)>=15);
}
function exactPort(u,v) {
 const n=sub(P[v],P[u]);
 return ray.map((a,j)=>{
  const b=ray[(j+1)%6],m=add(a,b),d=dot(n,m);
  assert(d!==0);
  const t=dot(n,a)===0?Math.sign(cross(n,a)):dot(n,b)===0?Math.sign(cross(n,b)):0;
  return {s:Math.sign(d),tau:t};
 });
}
for(const [u,v] of E){
 assert(port(exactPort(u,v),exactPort(v,u),label[u],label[v]),"port failure");
}
console.log("square-prism local example",P.length,"sites",E.length,"edges, all ports pass");
// Enumerate every noncollinear triple's rational circumcenter in scaled coordinates.
// Solve 2(pj-pi)·z = |pj|²-|pi|², etc. z=(Nx/D,Ny/D).
let triples=0,unitTriples=0;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++)for(let k=j+1;k<8;k++){
 triples++;
 const p=P[i],q=P[j],r=P[k],a=sub(q,p),b=sub(r,p);
 const A=dot(q,q)-dot(p,p),B=dot(r,r)-dot(p,p),D=2*cross(a,b);
 if(!D)continue;
 const Nx=A*b[1]-a[1]*B,Ny=a[0]*B-A*b[0];
 if((Nx-D*p[0])**2+(Ny-D*p[1])**2!==25*D*D)continue;
 unitTriples++;
 const z=P.findIndex(t=>Nx===D*t[0]&&Ny===D*t[1]);
 assert(z>=0&&adj[z].includes(i)&&adj[z].includes(j)&&adj[z].includes(k));
}
assert(triples===56&&unitTriples===8);
console.log("circumcenter closure",triples,"triples",unitTriples,"unit-radius centers, all prescribed degree3 sites");
