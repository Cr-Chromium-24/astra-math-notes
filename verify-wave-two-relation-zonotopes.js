// Exact check of all four pairwise nonparallel integral columns with a possible
// covering radius > 17/36, using the explicit planar volume/width reduction in the proof.
const A=Math.abs, det=(u,v)=>u[0]*v[1]-u[1]*v[0];
function fail(s){throw Error(s)}
function canon(C){const keys=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){if(A(det(C[i],C[j]))!==1)continue;for(let swap of [false,true])for(let su of [-1,1])for(let sv of [-1,1]){
 const U=C[swap?j:i].map(x=>su*x),V=C[swap?i:j].map(x=>sv*x),D=det(U,V);
 const B=C.filter((_,k)=>k!==i&&k!==j).map(v=>[det(v,V)/D,det(U,v)/D]).map(v=>v[0]<0?v.map(x=>-x):v).sort((u,v)=>u[0]-v[0]||u[1]-v[1]);
 if(B.some(v=>!v[0]||!v[1]))fail("parallel transform");
 keys.push(B.flat().join(","));
 }}if(!keys.length)fail("area requires determinant one");return keys.sort()[0]}
const cases=new Map();let scanned=0,small=0,nonparallel=0,widthAllowed=0;
for(let x=1;x<=5;x++)for(let y=-5;y<=5;y++)if(y)for(let z=1;z<=5;z++)for(let w=-5;w<=5;w++)if(w){
 scanned++;let C=[[1,0],[0,1],[x,y],[z,w]];if(!det(C[2],C[3]))continue;nonparallel++;
 let area=1+x+A(y)+z+A(w)+A(det(C[2],C[3]));if(area>10)continue;small++;
 let width=100;for(let p=-4;p<=4;p++)for(let q=-4;q<=4;q++)if(p||q)width=Math.min(width,C.reduce((s,[u,v])=>s+A(p*u+q*v),0));
 // e1,e2 are present, so every row of width <=4 has |p|+|q|<=4.
 if(width<3||width>4||width===4&&area>8)continue;
 widthAllowed++;
 const key=canon(C);if(!cases.has(key))cases.set(key,C);
}
const expect=["1,-1,1,1","1,-1,1,2","1,-2,2,-2"];
if([...cases.keys()].sort().join("|")!==expect.join("|"))fail("type list");
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)fail("zero denom");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]};
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mid=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],2n*a[1]*b[1]);
const evalY=(line,x)=>Q(BigInt(line[2])*x[1]-BigInt(line[0])*x[0],BigInt(line[1])*x[1]);
// Polygon a0*Z, a0=17/36, scaled all coordinates by 72:
// |normal dot X| <= 17 * sum |normal dot generator|.
// Verify periodic union covers [0,72]^2 exactly by all critical-x slabs.
// At each midpoint all vertical interval endpoint orders are unchanged on the slab;
// coverage in every open slab implies coverage everywhere by closedness.
function cover(C){
 const normals=C.map(([x,y])=>[-y,x]);
 const rhs=normals.map(([x,y])=>17*C.reduce((s,[u,v])=>s+A(x*u+y*v),0));
 const bx=17*C.reduce((s,[x,y])=>s+A(x),0),by=17*C.reduce((s,[x,y])=>s+A(y),0);
 const polygons=[];
 for(let i=Math.ceil(-bx/72);i<=Math.floor((72+bx)/72);i++)
 for(let j=Math.ceil(-by/72);j<=Math.floor((72+by)/72);j++){
 let lines=[];for(let k=0;k<4;k++)for(let sign of [-1,1]){
 const u=sign*normals[k][0],v=sign*normals[k][1];
 lines.push([u,v,rhs[k]+72*(u*i+v*j)])
 }polygons.push(lines)}
 const lines=polygons.flat().concat([[0,1,0],[0,1,72]]);
 const set=new Map();
 function insert(x){if(cmp(x,Q(0))>=0&&cmp(x,Q(72))<=0)set.set(x.join("/"),x)}
 insert(Q(0));insert(Q(72));
 for(const l of lines)if(!l[1])insert(Q(l[2],l[0]));
 for(let i=0;i<lines.length;i++)if(lines[i][1])for(let j=i+1;j<lines.length;j++)if(lines[j][1]){
 const [a,b,c]=lines[i],[d,e,f]=lines[j],den=a*e-d*b;if(den)insert(Q(c*e-f*b,den));
 }
 const xs=[...set.values()].sort(cmp);let tests=0;
 for(let i=0;i+1<xs.length;i++){
 const x=mid(xs[i],xs[i+1]);if(cmp(xs[i],xs[i+1])>=0)fail("slab");
 let intervals=[];
 for(const P of polygons){let lo=Q(0),hi=Q(72),ok=true;
 for(const l of P){let [a,b,c]=l;if(!b){if(BigInt(a)*x[0]>BigInt(c)*x[1]){ok=false;break}}else{
 const y=evalY(l,x);if(b>0){if(cmp(y,hi)<0)hi=y}else if(cmp(y,lo)>0)lo=y;
 }}
 if(ok&&cmp(lo,hi)<=0)intervals.push([lo,hi]);
 }
 intervals.sort((u,v)=>cmp(u[0],v[0])||cmp(u[1],v[1]));
 let end=Q(0);for(const [lo,hi]of intervals){if(cmp(lo,end)>0)break;if(cmp(hi,end)>0)end=hi}
 if(cmp(end,Q(72))<0)fail("uncovered slab x="+x+", end="+end);
 tests++;
 }
 return {polygons:polygons.length,slabs:tests};
}
const logs=[];
for(const key of expect){let v=key.split(",").map(Number),C=[[1,0],[0,1],v.slice(0,2),v.slice(2,4)];
 if(key==="1,-1,1,1"){logs.push({key,method:"analytic parity 3/4 horizontal and >=2/4 vertical"});continue}
 logs.push({key,...cover(C)})
}
return {scanned,nonparallel,small,widthAllowed,types:expect,logs,status:"PASS"};
