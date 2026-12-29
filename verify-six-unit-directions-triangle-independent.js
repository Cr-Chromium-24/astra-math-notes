// Independent Cold1 exact six-direction triangle closure replay.
// No convex hull code: fixed first-row slice, integer-residue ranges via
// exact fractional knapsack on positive weights. Different median-row and
// primitive-minor generation; BigInt for norm comparisons.
"use strict";
const assert=(x,s)=>{if(!x)throw Error(s)}, ab=Math.abs,mod=x=>((x%3)+3)%3;
const l1=x=>x.reduce((a,b)=>a+ab(b),0),sum=x=>x.reduce((a,b)=>a+b,0);
function gcd(a,b){a=ab(a);b=ab(b);while(b){let t=a%b;a=b;b=t}return a}
function tuples(bound){let o=[];for(let i=-bound;i<=bound;i++)for(let j=-bound;j<=bound;j++)for(let k=-bound;k<=bound;k++)if(l1([i,j,k])<=bound)o.push([i,j,k]);return o}
const cross=(b,c)=>[b[1]*c[2]-b[2]*c[1],b[2]*c[0]-b[0]*c[2],b[0]*c[1]-b[1]*c[0]];
// Optimize C·y on b·y = level, 0<=y<=1. Denominator 60 clears all b positive weights.
function extrema(b,c,level,maximum){
 let val=0,ids=[];
 for(let i=0;i<3;i++){if(b[i]===0){if(maximum?c[i]>0:c[i]<0)val+=60*c[i]}else ids.push(i)}
 ids.sort((i,j)=>(maximum?-1:1)*(c[i]*b[j]-c[j]*b[i]));
 let rem=level;
 for(let i of ids){let a=Math.min(rem,b[i]);val+=60*a*c[i]/b[i];rem-=a}
 assert(rem===0&&Number.isInteger(val),"exact slice");
 return val+60*sum(c);
}
function missing(b,c){
 const B=sum(b),ok=new Set;
 for(let r=0;r<=B;r++){
  const lo=extrema(b,c,r,false),hi=extrema(b,c,r,true),mb=mod(-(B+r));
  // Integer second phase sum required; its finite congruence classes cover closed interval.
  for(let z=-18;z<=18;z++)if(60*z>=lo&&60*z<=hi)ok.add(3*mb+mod(-z));
 }
 return Array.from({length:9},(_,i)=>i).filter(i=>!ok.has(i)).map(i=>[Math.floor(i/3),i%3]);
}
function rows(B){
 let cap=0;while(3*(cap+1)**2<=4*B*B)cap++;
 const S=new Map;
 for(let x=0;x<=cap;x++)for(let y=0;x+y<=cap;y++){
  let p=[x,0,-y];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let t=[p[i],p[j],p[3-i-j]];S.set(t.join(","),t)}
 }
 const r=[[],[],[]];for(let t of S.values())r[mod(sum(t))].push({t,u:[t[0]-t[2],t[1]-t[2]]});
 return r;
}
function primitive(b,c,u,v){
 // subtract column 3 from columns1,2 in the 3x6 full matrix;
 // all nonzero minors are 2x2 minors of these quotient rows.
 let x=u.concat(b),y=v.concat(c),g=0;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)g=gcd(g,x[i]*y[j]-x[j]*y[i]);
 return g===1;
}
function geometry(b,c,u,v){
 const p=u.some(Boolean)?u:v,g=gcd(p[0],p[1]),h=p.map(x=>x/g),H=h[0]**2+h[1]**2-h[0]*h[1];
 const i0=h[0]?0:1,m=u[i0]/h[i0],n=v[i0]/h[i0];assert(Number.isInteger(m)&&Number.isInteger(n),"integral common axis");
 // Choose LAST nonzero minor (different pivot than author).
 let inds=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(b[i]*c[j]!==b[j]*c[i])inds=[i,j,3-i-j];
 const[i,j,k]=inds,D=b[i]*c[j]-b[j]*c[i],C=cross(b,c);
 // Solving the two equations via Cramer's rule; Q_i/D,Q_j/D from null vector ratios.
 const P1=b[j]*n-c[j]*m,Q1=C[i]*D/C[k],P2=c[i]*m-b[i]*n,Q2=C[j]*D/C[k];
 assert(Number.isInteger(Q1)&&Number.isInteger(Q2),"null ratios");
 if(!P1||!P2||!Q1||!Q2)return false;
 const B=BigInt,DD=B(D)**2n,HH=B(H),p1=B(P1),p2=B(P2),q1=B(Q1),q2=B(Q2);
 const N1=DD-p1*p1*HH-q1*q1,N2=DD-p2*p2*HH-q2*q2,K1=2n*p1*q1,K2=2n*p2*q2;
 if(N1*K2!==N2*K1||N1*N1>=HH*K1*K1)return false;
 return !(P1===P2&&Q1===Q2||P1===-P2&&Q1===-Q2);
}
const Bshapes=tuples(5).filter(x=>x[0]>=x[1]&&x[1]>=x[2]&&x[2]>=0&&sum(x)>=3);
const cs=tuples(9).filter(x=>l1(x)>=3),R=Array.from({length:10},(_,i)=>rows(i)),ct={b:Bshapes.length,c:0,bad:0,AB:0,col:0,prim:0,geom:0},surv=[];
for(const b of Bshapes){
 const B=sum(b);
 for(let c of cs){
  const C=l1(c);if(!cross(b,c).some(Boolean))continue;ct.c++;
  const bad=missing(b,c);if(!bad.length)continue;ct.bad++;
  for(let [mb,mc]of bad){
   if(B===3&&mb===0)continue;
   const r=(2*mb+3*B)%6,e=Math.min(r,6-r);assert(B>e,"strict slice");
   if(2*C*(B-e)>=B*(B-e+6))continue;
   for(let u of R[B][mb])for(let v of R[C][mc]){
    ct.AB++;
    if(u.u[0]*v.u[1]!==u.u[1]*v.u[0]||!u.u.some(Boolean)&&!v.u.some(Boolean))continue;ct.col++;
    if(!primitive(b,c,u.u,v.u))continue;ct.prim++;
    if(geometry(b,c,u.u,v.u)){ct.geom++;surv.push({b,c,u,v})}
   }
  }
 }
}
// Independent residue-square conditions for the two descent curves.
const sq=(z,p)=>{const w=((z%p)+p)%p;for(let x=0;x<p;x++)if(x*x%p===w)return true;return false};
let echeck=[];
for(const [p,A,B,ds,g] of [[9,6,-3,[-1,3],3],[16,-12,48,[2,6],2]])
 for(let d of ds){let count=0;for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a%g||b%g){count++;assert(!sq(d*a**4+A*a*a*b*b+B/d*b**4,p),"local descent class")}echeck.push([p,d,count])}
let orders=[];for(let p of [5,7]){let cnt=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y-x*x*x-6*x*x+3*x)%p===0)cnt++;orders.push(cnt)}
assert(orders.join()==="6,12","torsion reductions");
assert(ct.geom===0,"survivor "+JSON.stringify(surv));
console.log(JSON.stringify({ct,echeck,orders,status:"PASS"}));
