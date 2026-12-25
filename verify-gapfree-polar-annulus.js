// Exact parameter checks for gap-free four-row polar annulus.
// All compared rationals exact BigInt; trigonometric inequalities proved in accompanying note.
function assert(x,m){if(!x)throw Error(m)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b>0n,"denominator");return [a,b]}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function sub(a,b){return Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1])}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function div(a,b){return Q(a[0]*b[1],a[1]*b[0])}
function sq(a){return mul(a,a)}
function lt(a,b){return a[0]*b[1]<b[0]*a[1]}
const O=Q(1),PI_LO=Q(333,106);
function common(A,H,alphaLo,alphaHi){
  const C=add(O,div(H,A)),E=div(sq(alphaHi),mul(Q(2),A));
  const w=div(alphaHi,A);
  // Positive integer multiple of three in the wrap interval.
  const gap=mul(mul(mul(Q(2),PI_LO),A),sub(div(O,alphaLo),div(O,alphaHi)));
  assert(lt(Q(3),gap),"wrap interval length");
  assert(lt(Q(6),div(mul(mul(Q(2),PI_LO),A),alphaHi)),"at least six sectors");
  assert(lt(Q(1),sub(A,H)),"center isolation");
  assert(lt(alphaHi,O),"sqrt real");
  assert(lt(add(O,E),H),"F profiles inside annulus");
  assert(lt(sq(E),sub(O,sq(alphaHi))),"F+ strictly above a");
  assert(lt(alphaHi,sub(O,div(sq(w),Q(2)))),"F+ cos u > a");
  const B=mul(C,alphaHi);
  assert(lt(B,O),"angular chord bound");
  const gapChord=mul(mul(mul(Q(2),alphaLo),sub(O,div(H,A))),sub(O,div(sq(w),Q(6))));
  assert(lt(O,gapChord),"same-color separate sectors");
  return {C,E,B};
}
function small(){
  const A=Q(30),H=Q(33,20),alphaLo=Q(533,1000),alphaHi=Q(543,1000);
  const {C,E,B}=common(A,H,alphaLo,alphaHi),s0=Q(839,1000),L=Q(834,1000);
  assert(lt(sq(s0),sub(O,sq(alphaHi))),"sqrt lower");
  assert(lt(L,sub(s0,E)),"profiles radial reach");
  assert(lt(add(sq(sub(H,L)),sq(B)),O),"outer row diameter");
  return "central radius >=30, width 3.30";
}
function large(){
  const A=Q(1000),H=Q(183,100),alphaLo=Q(502,1000),alphaHi=Q(503,1000);
  const {C,E}=common(A,H,alphaLo,alphaHi);
  const q=alphaHi,p=div(alphaHi,Q(2));
  const a=Q(8642,10000),b=Q(9678,10000),c=Q(8637,10000),d=Q(9677,10000);
  assert(lt(sq(a),sub(O,sq(q))),"sqrt q");
  assert(lt(sq(b),sub(O,sq(p))),"sqrt p");
  assert(lt(sq(c),sub(O,sq(mul(C,q)))),"sqrt Cq");
  assert(lt(sq(d),sub(O,sq(mul(C,p)))),"sqrt Cp");
  assert(lt(add(H,E),add(a,d))&&lt(add(H,E),add(b,c)),"refined outer rows");
  return "central radius >=1000, width 3.66";
}
const result=[small(),large()];
console.log(JSON.stringify(result,null,2));