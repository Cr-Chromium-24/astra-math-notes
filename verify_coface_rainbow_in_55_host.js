"use strict";
const emit=console.log;
// A point is (x+z*y)/3 with x,y in Z[lambda], tuple x1,x2,y1,y2.
const add=(a,b)=>a.map((v,i)=>v+b[i]), sc=(n,a)=>a.map(x=>n*x), sub=(a,b)=>add(a,sc(-1,b)), key=a=>a.join(",");
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d], rot=(p,h)=>[...mul(h,p.slice(0,2)),...mul(h,p.slice(2))];
const U=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], t=[1,1], w=[-1,2], zero=[0,0,0,0];
const ep=u=>[3*u[0],3*u[1],0,0], Z=u=>[0,0,3*u[0],3*u[1]], CZ=u=>[5*u[0],5*u[1],-3*u[0],-3*u[1]];
const sp=(f,u)=>sub(ep(mul(t,u)),f(mul(t,u)));
const assert=(x,m)=>{if(!x)throw Error(m)};
const edge=(p,q)=>{
 const [a,b,c,d]=sub(p,q), A=12*a+6*b+10*c+5*d,B=-d,C=6*b+5*d,D=2*c+d;
 return A*B+C*D===0&&A*A+33*B*B+3*C*C+11*D*D===1296;
};
const tri=(p,q,r)=>edge(p,q)&&edge(q,r)&&edge(r,p);
function coarseTemplate(){
 const u=[U[0],U[2],U[4]], P=[];
 const put=(x,y)=>P.push([...sc(3,x),...sc(3,y)]);
 for(const a of u){put(a,[0,0]);put(a,sc(-1,a));}
 for(let i=0;i<3;i++){
  const a=u[i],b=u[(i+1)%3],c=u[(i+2)%3];
  put(b,sc(-1,add(a,b)));put(c,sc(-1,add(a,c)));put(a,sc(-2,a));
  put(a,mul(sub(U[1],U[0]),a));put(a,mul(sub(U[2],U[0]),a));put(c,sub(b,c));
 }
 return [...new Map(P.map(p=>[key(p),p])).values()];
}
function stopper(){
 const P=[zero,ep(w),ep(sc(-1,w))], B=[[],[]];
 for(const [n,[f,sgn]] of [[Z,1],[CZ,-1]].entries()){
  const marks=[];
  for(const u of [U[1],U[4]]){
   const q=ep(mul(t,u)), a=sub(q,f(u)),b=sub(q,f(mul(U[1],u))),k=sp(f,u);
   assert(tri(q,a,b)&&tri(k,a,b)&&edge(zero,k),"mixed brace and roofs");
   P.push(a,b,k);marks.push(k);
  }
  const X=sc(sgn,sp(f,U[0])),Y=sc(sgn,sp(f,U[5]));
  if(sgn<0)marks.reverse();
  const F=add(X,rot(sub(Y,X),U[1]));
  assert(tri(zero,marks[0],X)&&tri(zero,marks[1],Y)&&tri(F,X,Y),"singular guard triangle and far roof");
  assert(key(F)===key(sc(3*sgn,sub(ep(U[0]),f(U[0])))),"far roof formula");
  P.push(X,Y,F);B[n]=F;
 }
 assert(edge(...B),"final forced 66 unit edge");
 return [...new Map(P.map(p=>[key(p),p])).values()];
}
function core(){
 const C=coarseTemplate(), S=stopper(), P=[zero,...U.map(ep),...[0,1,3,5].map(j=>ep(mul(t,U[j])))];
 for(const j of [0,5]){
  const R=h=>rot(sub(h,ep(U[0])),U[(j+4)%6]), actual=[R(ep(U[0])),R(ep(U[2])),R(ep(U[4]))];
  assert(JSON.stringify(actual)===JSON.stringify([zero,ep(mul(t,U[j])),ep(mul(t,U[(j+1)%6]))]),"bend anchor isometry");
  P.push(...C.map(R));
 }
 const V=S.map(p=>rot(p,U[5]));
 assert(key(V[1])===key(ep(t))&&key(V[2])===key(ep(sc(-1,t))),"collinear stopper anchor");
 return [...new Map([...P,...V].map(p=>[key(p),p])).values()];
}
function counts(P){
 let n=0,t=0;const A=P.map(()=>new Set());
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(edge(P[i],P[j])){
  n++;A[i].add(j);A[j].add(i);
  for(const k of A[j])if(k<j&&A[i].has(k))t++;
 }
 return [P.length,n,t];
}
const c=counts(coarseTemplate()),s=counts(stopper()),T=core(),r=counts(T);
assert(c.join()==="21,57,25","known coarse primitive");
assert(s.join()==="21,39,16"&&r.join()==="55,151,69","collinear stopper and terminal gadget census");
emit({coarse:c,collinear:s,oneEdgeVeto:r,terminals:[ep(U[0]),ep(U[1])]});
if(typeof process!=="undefined"&&process.argv.includes("--points"))emit(JSON.stringify(T));


// Exact fixed-label checks on the same geometry. No solver and no search.
const allowed=[];
for(let a=1;a<=6;a++)for(let b=a+1;b<=6;b++)for(let c=b+1;c<=6;c++)allowed.push(""+a+b+c);
for(const [M,mark,C] of [
 [241501,"123","1232323111125624334343234213446314251363325321234253234"],
 [245724,"145","1452525111125326553445143216436522341443626521253254342"]
]){
 assert(C.length===T.length&&C.slice(0,3)===mark,"marked literal triangle");
 let checkedEdges=0,checkedTriangles=0;
 for(let i=0;i<T.length;i++)for(let j=0;j<i;j++)if(edge(T[i],T[j])){
  assert(C[i]!==C[j],"proper colors on actual unit edge");checkedEdges++;
  for(let k=0;k<j;k++)if(tri(T[i],T[j],T[k])){
   const ix=allowed.indexOf([C[i],C[j],C[k]].sort().join(""));
   assert(ix>=0&&(M>>>ix&1),"literal palette on actual unit triangle");checkedTriangles++;
  }
 }
 assert(checkedEdges===151&&checkedTriangles===69,"complete host census");
 emit({M,mark,checkedEdges,checkedTriangles,PASS:true});
}
