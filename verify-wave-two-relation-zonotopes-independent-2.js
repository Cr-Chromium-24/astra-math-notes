// Independent Cold2 finite two-row zonotope verification.
// BigInt integer enumeration, explicit orbit membership, exact convex-hull edge slicing.
const abs=x=>x<0n?-x:x, det=(u,v)=>u[0]*v[1]-u[1]*v[0], sub=(u,v)=>[u[0]-v[0],u[1]-v[1]], add=(u,v)=>[u[0]+v[0],u[1]+v[1]], scale=(u,t)=>[u[0]*t,u[1]*t], dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
const B=(x,y)=>[BigInt(x),BigInt(y)], e1=B(1,0),e2=B(0,1);
function chk(b,m){if(!b)throw Error(m)}
function keyPair(x,y){return [x,y].sort((a,b)=>Number(a[0]-b[0]||a[1]-b[1])).flat().join(",")}
const reps=[[B(1,-1),B(1,1)],[B(1,-1),B(1,2)],[B(1,-2),B(2,-2)]], labels=reps.map(p=>keyPair(...p));
function orbit(C){let keys=new Set();for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j&&abs(det(C[i],C[j]))===1n)for(let sign1 of [-1n,1n])for(let sign2 of [-1n,1n]){
 const u=scale(C[i],sign1),v=scale(C[j],sign2),D=det(u,v);
 const left=C.filter((_,k)=>k!==i&&k!==j).map(c=>B(det(c,v)/D,det(u,c)/D)).map(c=>c[0]<0n?scale(c,-1n):c);
 chk(left.every(c=>c[0]>0n&&c[1]!==0n),"nonparallel transformed");
 keys.add(keyPair(...left));
 }return keys;}
for(let i=0;i<3;i++){const o=orbit([e1,e2,...reps[i]]);chk(labels.filter(l=>o.has(l)).length===1,"distinct equivalence types")}
const pool=[];for(let x=1n;x<=5n;x++)for(let y=-5n;y<=5n;y++)if(y!==0n)pool.push([x,y]);
let raw=0,np=0,small=0,allowed=0,counts=[0,0,0],widthCounts={};
for(const u of pool)for(const v of pool){raw++;
 let C=[e1,e2,u,v];if(det(u,v)===0n)continue;np++;
 let area=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)area+=abs(det(C[i],C[j]));if(area>10n)continue;small++;
 let width=99n;for(let p=-4n;p<=4n;p++)for(let q=-4n;q<=4n;q++)if((p!==0n||q!==0n)&&abs(p)+abs(q)<=4n){
  let h=C.reduce((s,c)=>s+abs(dot(c,[p,q])),0n);if(h<width)width=h;
 }
 chk(width>=3n,"pairwise nonparallel width lower");if(width>4n||(width===4n&&area>=9n))continue;allowed++;
 const o=orbit(C), hits=labels.map((l,i)=>o.has(l)?i:-1).filter(i=>i>=0);chk(hits.length===1,"orbit partition");counts[hits[0]]++;
 let k=width+"/"+area;widthCounts[k]=(widthCounts[k]||0)+1;
}
chk([raw,np,small,allowed].join()==="2500,2402,62,50","exact enumerated counts");
console.log("enumeration",JSON.stringify({raw,np,small,allowed,counts,widthCounts,labels}));
// Reduced rational arithmetic, convex hull of 16 generator-cube corners.
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);chk(d!==0n,"denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),minus=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d);
const minQ=(a,b)=>cmp(a,b)<=0?a:b,maxQ=(a,b)=>cmp(a,b)>=0?a:b,show=a=>a.join("/");
function hull(pts){
 let X=[...new Map(pts.map(p=>[p.join(),p])).values()].sort((u,v)=>Number(u[0]-v[0]||u[1]-v[1]));
 function half(L){let H=[];for(const p of L){while(H.length>=2&&det(sub(H[H.length-1],H[H.length-2]),sub(p,H[H.length-1]))<=0n)H.pop();H.push(p)}H.pop();return H}
 return half(X).concat(half(X.slice().reverse()));
}
function poly(C){let pts=[];for(let m=0;m<16;m++){let p=B(0,0);for(let i=0;i<4;i++)p=add(p,scale(C[i],(m>>i&1)?17n:-17n));pts.push(p)}return hull(pts)}
const edges=P=>P.map((p,i)=>[p,P[(i+1)%P.length]]);
const in01=x=>cmp(Q(0),x)<=0&&cmp(x,Q(1))<=0;
// Critical x only from polygon vertices and intersections of ACTUAL boundary segments (not infinite line intersections).
function verifyCover(C){
 const H=poly(C);chk(H.length===8,"four distinct edge directions");
 const xs=H.map(p=>p[0]),ys=H.map(p=>p[1]);const min=u=>u.reduce((a,b)=>a<b?a:b),max=u=>u.reduce((a,b)=>a>b?a:b);
 let P=[];
 for(let i=ceil(-max(xs),72n);i<=floor(72n-min(xs),72n);i++)
 for(let j=ceil(-max(ys),72n);j<=floor(72n-min(ys),72n);j++)P.push(H.map(v=>add(v,[72n*i,72n*j])));
 let allEdges=P.flatMap(edges).concat([[B(0,0),B(72,0)],[B(0,72),B(72,72)]]);
 let cuts=new Map();function put(x){if(cmp(x,Q(0))>=0&&cmp(x,Q(72))<=0)cuts.set(show(x),x)}
 put(Q(0));put(Q(72));
 for(const H of P)for(const p of H)put(Q(p[0]));
 for(let i=0;i<allEdges.length;i++)for(let j=i+1;j<allEdges.length;j++){
  const [A,B]=allEdges[i],[C,D]=allEdges[j],u=sub(B,A),v=sub(D,C),w=sub(C,A),den=det(u,v);
  if(den===0n)continue; // collinear overlap endpoint cuts already vertices
  const t=Q(det(w,v),den),s=Q(det(w,u),den);
  if(in01(t)&&in01(s))put(plus(Q(A[0]),mul(t,Q(u[0]))));
 }
 let X=[...cuts.values()].sort(cmp),tests=0;
 for(let k=0;k<X.length-1;k++){
  const x=div(plus(X[k],X[k+1]),Q(2)),int=[];
  for(const H of P){
   let yc=[];
   for(const [a,b] of edges(H)){
    if(a[0]===b[0])continue;
    const t=div(minus(x,Q(a[0])),Q(b[0]-a[0]));
    if(in01(t))yc.push(plus(Q(a[1]),mul(t,Q(b[1]-a[1]))));
   }
   if(!yc.length)continue;
   let low=maxQ(Q(0),yc.reduce(minQ)),high=minQ(Q(72),yc.reduce(maxQ));
   if(cmp(low,high)<=0)int.push([low,high]);
  }
  int.sort((a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]));
  let right=Q(0);for(const [low,high] of int){if(cmp(low,right)>0)break;right=maxQ(right,high);}
  chk(cmp(right,Q(72))===0,"coverage failed at x="+show(x));tests++;
 }
 return {polygons:P.length,slabs:tests,hull:H.map(v=>v.map(String)),cuts:X.map(show)};
}
let reports=[];
for(let i=1;i<3;i++){const r=verifyCover([e1,e2,...reps[i]]);reports.push({key:labels[i],...r})}
console.log("coverage",JSON.stringify(reports));
console.log("PASS all three orbits, exact coverage for second/third; first analytic parity handled in proof");

// Exact upper bound for horizontal Haar union estimate from h<1/9.
let tailCases=[];for(let d=1n;d<=13n;d++){let maxc=-1n;for(let c=0n;c<=d;c++)if(16n*d+11n*c<=216n)maxc=c;tailCases.push([String(d),String(maxc)])}
chk(tailCases.slice(0,8).every(([d,c])=>d===c),"d<=8 bound");
chk(tailCases.slice(8).map(x=>x[1]).join()==="6,5,3,2,0","larger restricted coloop bounds");
console.log("Haar d,c thresholds",JSON.stringify(tailCases));
// Exceptional octagon hull at unscaled [-1,1]^4, 17 scaling reversed.
const oc=poly([e1,e2,...reps[0]]);
chk(oc.every(p=>abs(p[0])<=51n&&abs(p[1])<=51n&&abs(p[0]+p[1])<=68n&&abs(p[0]-p[1])<=68n),"octagon inequalities at scaled vertices");
chk(oc.length===8&&oc.every(p=> (abs(p[0])===51n||abs(p[1])===51n)&&(abs(p[0]+p[1])===68n||abs(p[0]-p[1])===68n)),"octagon all vertices on coordinate and diagonal supporting lines");
chk(cmp(Q(51n,36n),Q(1))>0&&cmp(Q(68n,36n),Q(3,2))>0,"horizontal three parity classes strict margins");
console.log("PASS exact auxiliary Haar and octagon margins");
