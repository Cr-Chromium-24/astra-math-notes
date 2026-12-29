// Exact rational arithmetic for the widened-window/stronger safe rectangle.
// All comparisons below use BigInt rational cross-products; no float trigonometry.
const R=(n,d=1)=>[BigInt(n),BigInt(d)];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const sq=a=>mul(a,a);
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const assert=(x,m)=>{if(!x)throw Error(m)};
const piU=R(355,113),eta=R(7,6250),alphaL=R(503769,1310720);
// E'<2w' : (16/3)pi -44alpha +88eta<0.
assert(lt(add(sub(mul(R(16,3),piU),mul(R(44),alphaL)),mul(R(88),eta)),R(0)),"window excess");
// odd7 contradiction margin: 138alpha -(50/3)pi -598eta>0.
assert(lt(R(0),sub(sub(mul(R(138),alphaL),mul(R(50,3),piU)),mul(R(598),eta))),"window margin");
// positive delta=7(alpha+beta)-2pi : alpha >5pi/42.
assert(lt(mul(R(5,42),piU),alphaL),"positive delta");
// eta >0 and beta-alpha+2eta positive from actual alpha<beta; enlarged lower>0 follows alphaL>eta.
assert(lt(eta,alphaL),"positive lower endpoint");
// sin(beta-eta) <= 1/2 -(sqrt3/2)(eta-eta^3/6) < u0.
const rho=R(433,500),u0=R(49904,100000),v0=sub(R(3,4),u0);
assert(lt(sq(rho),R(3,4)),"sqrt3 lower");
const sinEtaL=sub(eta,mul(R(1,6),mul(sq(eta),eta)));
assert(lt(sub(R(1,2),mul(rho,sinEtaL)),u0),"upper sine window");
const gu=R(86657895,100000000),gv=R(96799745,100000000),gaU=R(96824584,100000000);
assert(lt(sq(gu),sub(R(1),sq(u0))),"G(u0) lower");
assert(lt(sq(gv),sub(R(1),sq(v0))),"G(3/4-u0) lower");
assert(lt(R(15,16),sq(gaU)),"G(1/4) upper");
assert(lt(mul(R(36),gaU),mul(R(19),add(gu,gv))),"m/W>17/36");
assert(lt(u0,R(1,2))&&lt(R(3,8),u0),"u0 range");
const a0=R(17,36),epsAt=mul(R(1,3),sub(R(2),mul(R(4),a0))),fAt=mul(R(1,3),sub(mul(R(2),a0),R(1,2)));
assert(!lt(mul(R(4),epsAt),fAt)&&!lt(fAt,mul(R(4),epsAt)),"threshold equality");
assert(lt(mul(R(2),epsAt),R(1,4)),"uniform marginal bound");
console.log("PASS: widened 23-window constants, robust a>17/36, Haar union-bound thresholds");
