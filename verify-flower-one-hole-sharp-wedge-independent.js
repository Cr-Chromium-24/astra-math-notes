"use strict";
// Independent fixed-denominator interval implementation. All operations outward rounded.
const S=10n**70n;
function fl(n,d){if(d<0n)return fl(-n,-d);let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function ce(n,d){return -fl(-n,d)}
const Q=(n,d=1)=>[fl(BigInt(n)*S,BigInt(d)),ce(BigInt(n)*S,BigInt(d))];
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]],neg=x=>[-x[1],-x[0]],sub=(x,y)=>add(x,neg(y));
function mul(x,y){let a=[x[0]*y[0],x[0]*y[1],x[1]*y[0],x[1]*y[1]].sort((a,b)=>a<b?-1:a>b?1:0);return [fl(a[0],S),ce(a[3],S)]}
function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrt(x){if(x[1]<0n)throw Error("negative interval");let lo=x[0]<0n?0n:x[0];return [isqrt(lo*S),isqrt(x[1]*S)+1n]}
const sq=x=>mul(x,x),sign=x=>x[0]>0n?1:x[1]<0n?-1:0,Z=Q(0),I=Q(1);
const assert=(v,m)=>{if(!v)throw Error(m)};
const A=(p,q)=>[add(p[0],q[0]),add(p[1],q[1])],N=p=>[neg(p[0]),neg(p[1])],D=(p,q)=>A(p,N(q)),M=(p,x)=>[mul(p[0],x),mul(p[1],x)],dot=(p,q)=>add(mul(p[0],q[0]),mul(p[1],q[1])),cross=(p,q)=>sub(mul(p[0],q[1]),mul(p[1],q[0])),norm=p=>dot(p,p),d2=(p,q)=>norm(D(p,q));
const f=sqrt(Q(5)),c=sqrt(mul(add(Q(5),f),Q(1,8))),s=mul(sub(f,I),Q(1,4)),R=sqrt(mul(add(Q(25),mul(Q(9),f)),Q(1,10))),tau=mul(add(I,f),Q(1,2)),r=mul(mul(c,sub(Q(5),f)),Q(1,5));
const P=[r,Z],O=[Z,Z],Qp=[add(I,mul(r,s)),Q(1,2)],Qm=[Qp[0],neg(Qp[1])],Sp=[add(r,c),s],Sm=[Sp[0],neg(s)],Ux=add(r,mul(tau,c)),Up=[Ux,Q(1,2)],Um=[Ux,Q(-1,2)],Tp=[sub(Ux,c),add(Q(1,2),s)],W=[mul(R,mul(tau,Q(1,2))),mul(R,mul(Q(2),mul(s,c)))];
function rot(p,n=1){n=((n%5)+5)%5;while(n--)p=[sub(mul(s,p[0]),mul(c,p[1])),add(mul(c,p[0]),mul(s,p[1]))];return p}
const refl=p=>[p[0],neg(p[1])],Pn=rot(P),Qn=rot(Qm);
const line=(a,b)=>({a,b}),ar=(a,b,o,rad=I)=>({a,b,o,rad});
const V=[line(P,Qm),line(Qm,Sm),ar(Sm,Sp,P),line(Sp,Qp),line(Qp,P)];
const E=[ar(P,Pn,rot(P,3)),line(Pn,Qn),ar(Qn,Tp,P),ar(Tp,Qp,Pn),line(Qp,P)];
const F=[line(Sp,Qp),ar(Qp,Tp,Pn),line(Tp,W),ar(W,Up,O,R),line(Up,Sp)];
const move=(edges,g)=>edges.map(e=>e.o?ar(g(e.a),g(e.b),g(e.o),e.rad):line(g(e.a),g(e.b)));
const G=move(F,p=>rot(refl(p)));
const tiles=[["V0",V,-1,2],["F1",move(F,p=>rot(p)),1,-1],["E2",move(E,p=>rot(p,2)),1,0],["G3",move(G,p=>rot(p,3)),1,-1]];
function on(e,v){let a=D(e.a,e.o),b=D(e.b,e.o),z=sign(cross(a,b));assert(z!==0,"arc orientation uncertain");return z*sign(cross(a,v))>=0&&z*sign(cross(v,b))>=0}
let results=[];
for(let [tag,edges,want,anchor] of tiles){
 let count=0,eqs=[];
 for(let i=0;i<edges.length;i++){
  let e=edges[i];
  for(let side of ["a","b"]){
   count++;let v=sub(d2(P,e[side]),I),z=sign(v);
   // Equality tags justified analytically: V0 Sm/Sp at P plus (c, ±s);
   // E2 P2/P3 chords from P0, r=1/(2cos18).
   let known=anchor>=0&&(i===anchor||(i===(anchor+edges.length-1)%edges.length&&side==="b")||(i===(anchor+1)%edges.length&&side==="a"));
   if(known){assert(z===0,"known analytic equality not enclosed");eqs.push(side+i);}
   else assert(z===want,tag+" wrong/uncertain endpoint "+side+i);
  }
  if(!e.o){
   if(want===1){let v=D(e.b,e.a),p=D(P,e.a),t=dot(v,p),L=norm(v);if(sign(t)>=0&&sign(sub(L,t))>=0){count++;assert(sign(sub(sq(cross(v,p)),L))===1,tag+" foot");}}
  }else if(i===anchor){
   count++;eqs.push("anchor"+i);
   // Equality of center and P and radius one follows from exact indexed formulas.
   assert(sign(norm(D(P,e.o)))===0,"anchor not enclosed");
  }else{
   let w=D(P,e.o),A=norm(w);assert(sign(A)===1,tag+" unlisted anchor");
   for(let k of [1,-1]){
    let d=k===1?w:N(w);if(!on(e,d))continue;
    count++;let dist=k===1?sub(sqrt(A),e.rad):add(sqrt(A),e.rad);
    assert(sign(sub(sq(dist),I))===want,tag+" radial "+i+" "+k);
   }
  }
 }
 results.push({tag,count,eqs})
}
for(let p of [Qp,Qm])assert(sign(sub(d2(P,p),I))<0,"near blocker");
for(let p of [Up,Um])assert(sign(sub(d2(P,p),I))>0,"far blocker");
const n36=[mul(tau,Q(1,2)),mul(Q(2),mul(s,c))],n54=[n36[1],n36[0]],d=D(Qp,P);
assert(sign(cross(n36,d))>0&&sign(cross(d,n54))>0,"cone angle");
assert(sign(sub(mul(Q(2),R),Q(17,4)))<0,"2R");
assert(sign(sub(n54[0],Q(29,50)))>0,"cos54");
assert(sign(sub(Q(15,4),mul(Q(5,3),f)))>0,"ell derivative");
let bound=sub(Q(112,17),add(Q(375,58),Q(1,40)));assert(sign(bound)>0,"hole containment");
console.log(JSON.stringify(results));console.log("Independent exact outward intervals PASS; equality tags analytic.");
