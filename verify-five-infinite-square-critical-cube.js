/* Critical p=3 branch. Direct integer arithmetic in (Z/27)[i], i²=-1. */
function ring(q) {
  const mod=x=>(x%q+q)%q, elt=(x,y=0)=>[mod(x),mod(y)];
  const add=([a,b],[c,d])=>elt(a+c,b+d), neg=([x,y])=>elt(-x,-y);
  const sub=(a,b)=>add(a,neg(b));
  const mul=([a,b],[c,d])=>elt(a*c-b*d,a*d+b*c);
  const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
  function pow(a,n){let b=elt(1);for(;n;n=Math.floor(n/2),a=mul(a,a))if(n%2)b=mul(b,a);return b}
  return {elt,add,sub,neg,mul,pow,eq};
}
const f=ring(3),w=ring(27);
const {elt:E,add,mul,pow,eq}=f,inv=x=>{if(eq(x,E(0)))throw Error("inverse of 0");return pow(x,7)};
const red=([x,y])=>E(x,y);
function lift(a) {
  let z=w.elt(...a);
  // Four Frobenius iterations, so exact Teich squared-amplitude lift returns to its conjugacy origin.
  for(let j=0;j<4;j++)z=w.mul(z,w.pow(w.add(z,w.elt(3)),2));
  if(!eq(red(z),a))throw Error("residue mismatch");
  return z;
}
for(const sign of [1,-1]) {
  const S=E(-1),U=E(-1,sign),P=inv(S),Q=inv(U),A=add(add(P,Q),mul(P,Q));
  const R=mul(pow(A,2),inv(mul(P,Q)));
  const PL=lift(P),QL=lift(Q),RL=w.add(lift(f.sub(R,E(4))),w.elt(4));
  const AL=w.add(w.add(PL,QL),w.mul(PL,QL));
  const squared=w.sub(w.pow(AL,2),w.mul(w.mul(PL,QL),RL));
  if(squared.some(x=>x%9))throw Error("does not lift mod9");
  const C=mul(E(squared[0]/9,squared[1]/9),inv(mul(E(2),A)));
  const BB=f.sub(pow(A,2),mul(P,Q)),K=mul(pow(C,2),inv(BB));
  if(!eq(C,U)||!eq(BB,U)||!eq(K,U)||eq(K,E(-1)))throw Error("noncritical square");
  // Oriented mod27 cubic check at −1, allowing i to be either signed square root.
  const i=E(0,sign),s=S;
  const r=add(add(mul(E(2),pow(s,9)),pow(s,6)),
    add(mul(mul(E(2),i),pow(s,3)),add(mul(E(2),pow(s,2)),mul(add(E(1),mul(E(2),i)),s))));
  if(!eq(r,f.neg(i)))throw Error("cubic condition");
  console.log(JSON.stringify({sH:U,f2:C,BB,K,R0minus1:r}));
}
console.log("PASS: both conjugate carries and both oriented mod27 conditions");
