// Exact local repair rigidity and repair-cost witnesses for the X=.922,Y=.50002,Z=.049,R=.014 heptagon template.
const U=100000n,X=92200n,Y=50002n,Z=4900n,R=1400n,rho=500n;
const P=[[R,0n],[X-Z,0n],[X+Z,Y/2n],[X-Z,Y],[R,Y],[0n,Y-R],[0n,R]];
const Q=P.map(([x,y])=>[2n*X-x,y+Y/2n]).reverse();
const polys=[P,Q];
function assert(c,m){if(!c)throw Error(m)}
function sq(x){return x*x}function d2(a,b){return sq(a[0]-b[0])+sq(a[1]-b[1])}
function shift(A,k,j){k=BigInt(k);j=BigInt(j);return A.map(([x,y])=>[x+2n*k*X,y+(2n*j+k)*Y/2n])}
function edge(a,b,k,j){let A=polys[a],B=shift(polys[b],k,j),less=false,more=false;for(let p of A)for(let q of B){let d=d2(p,q);if(d<U*U)less=true;if(d>U*U)more=true}assert(less&&more,"required tile adjacency "+[a,b,k,j]);}
let count=0;
for(let a=0;a<2;a++)for(let j of [1,2]){edge(a,a,0,j);count++}
for(let j=-3;j<=2;j++){edge(0,1,0,j);count++}
for(let j=-2;j<=2;j++){edge(0,1,-1,j);count++}
for(let a=0;a<2;a++)for(let j of [-1,0]){edge(a,a,1,j);count++}

// Also replay original proper six-color tile certificate, though uniqueness proof only uses positive edges.
function pointSegmentOutside(p,a,b){
 let ux=b[0]-a[0],uy=b[1]-a[1],vx=p[0]-a[0],vy=p[1]-a[1],den=sq(ux)+sq(uy),dot=ux*vx+uy*vy;
 assert(den>0n,"segment");
 return dot<=0n?d2(p,a)>U*U:dot>=den?d2(p,b)>U*U:sq(ux*vy-uy*vx)>U*U*den;
}
assert(2n*Y>U&&3n*X-Z>U&&7n*Y>2n*U&&X-Z>R&&2n*R<Y,"geometric gaps");
for(let p of P)for(let q of P)assert(d2(p,q)<U*U,"diameter");
for(let s of [-1n,1n]){
 let B=P.map(([x,y])=>[x+2n*X,y+s*3n*Y/2n]);
 for(let [A,C] of [[P,B],[B,P]])for(let p of A)for(let i=0;i<C.length;i++)assert(pointSegmentOutside(p,C[i],C[(i+1)%C.length]),"same-hue sep");
}

// t = tan(angle/2) rational; witness coordinates in units U: (nx/d,ny/d).
const rows=[
 [0,0,0,41,155], [0,0,-2,-65,144], [0,0,-1,-41,155],
 [1,-1,-1,-155,41], [1,-1,0,155,41], [1,-1,-2,-144,65]];
let W=[];
for(let [a,k,j,num,den] of rows){
 let n=BigInt(num),d0=BigInt(den),d=sq(n)+sq(d0),x=U*(sq(d0)-sq(n)),y=2n*U*n*d0;
 assert(sq(x)+sq(y)===sq(U*d),"exact unit vector");
 let h=a*3+((j-k)%3+3)%3;assert(h===W.length,"witness hue order");
 let A=shift(polys[a],k,j);
 for(let i=0;i<A.length;i++){
  let p=A[i],q=A[(i+1)%A.length],ux=q[0]-p[0],uy=q[1]-p[1];
  let cross=ux*(y-d*p[1])-uy*(x-d*p[0]);
  assert(cross>0n&&sq(cross)>sq(rho*d)*(sq(ux)+sq(uy)),"open disk inside old tile hue "+h);
 }
 W.push({x,y,d});
}
assert(2n*rho<R,"repair disk inside diamond hole");
// Modulo hole lattice L=(2kX,(j+k/2)Y) all witness disks are disjoint, even their closures.
// Any omitted |k|>=2: horizontal coordinate gap >=4X-2U>2rho;
// if |k|<=1 and |j|>=6: vertical gap >=(11/2)Y-2U>2rho.
assert(4n*X-2n*U>2n*rho&&11n*Y-4n*U>4n*rho,"lattice cutoff");
let disj=0;
for(let a=0;a<6;a++)for(let b=0;b<6;b++){
 let p=W[a],q=W[b],den=p.d*q.d;
 for(let k=-1n;k<=1n;k++)for(let j=-5n;j<=5n;j++){
  if(a===b&&k===0n&&j===0n)continue;
  let dx=p.x*q.d-q.x*p.d-2n*k*X*den;
  let dy=p.y*q.d-q.y*p.d-(2n*j+k)*Y/2n*den;
  assert(sq(dx)+sq(dy)>sq(2n*rho*den),"witness disks overlap");
  disj++;
 }
}
console.log(JSON.stringify({requiredTileAdjacencyPanels:count,unitWitnessDisks:W.length,disjointnessComparisons:disj,radius:"1/200",cellAreaNumerator:String(2n*X*Y),cellAreaDenominator:String(U*U)},null,2));