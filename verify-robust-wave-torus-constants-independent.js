// Cold1 independent exact rational constants for the robust wave and rank<=11 dispatch.
// No floating point or numerical trigonometry. Use Machin identity + alternating
// arctangent series, binomial arcsin positivity, and squared inequalities.
"use strict";
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function Q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const A=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const D=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const P=(x,n)=>Q(x[0]**BigInt(n),x[1]**BigInt(n));
const C=(x,y)=>x[0]*y[1]-x[1]*y[0];
const show=x=>x.map(String).join("/");
function pos(x,label){if(C(x,Q(0))<=0n)throw Error(label);console.log(label,show(x));}
function arctan(x,n){let sum=Q(0);for(let j=0;j<n;j++)sum=A(sum,M(Q(j%2?-1:1,2*j+1),P(x,2*j+1)));return sum}
// Machin: pi=16 atan(1/5)-4 atan(1/239).
// odd term count upper, even lower on positive x<=1.
const t5=Q(1,5),t239=Q(1,239);
const piUpper=S(M(Q(16),arctan(t5,5)),M(Q(4),arctan(t239,2)));
const piLower=S(M(Q(16),arctan(t5,6)),M(Q(4),arctan(t239,3)));
const pi=Q(355,113);
pos(S(pi,piUpper),"355/113 minus certified pi upper");
pos(S(piLower,Q(3)),"pi lower minus 3");
const x=Q(3,8),alpha=A(A(x,M(Q(1,6),P(x,3))),M(Q(3,40),P(x,5)));
const eta=Q(7,6250);
if(C(alpha,Q(503769,1310720))!==0n)throw Error("arcsin Taylor lower");
// widened E=46*(pi/6-alpha+2eta)-2pi. E<2w, delta>0, odd7 margin.
pos(S(S(M(Q(44),alpha),M(Q(16,3),pi)),M(Q(88),eta)),"2w minus E strict");
pos(S(M(Q(7),alpha),M(Q(5,6),pi)),"delta lower");
pos(S(S(M(Q(138),alpha),M(Q(50,3),pi)),M(Q(598),eta)),"odd7 margin lower");
pos(S(alpha,eta),"widened lower angle positive");
pos(S(D(piLower,Q(3)),eta),"widened upper below pi/2");
// u0 greater than sin(pi/6-eta). Independent radical elimination.
const u=Q(49904,100000),vv=S(Q(3,4),u),L=S(eta,M(Q(1,6),P(eta,3)));
pos(L,"sin eta Taylor lower positive");
const diff=S(Q(1,2),u);
pos(diff,"u0 below 1/2");
pos(S(u,Q(3,8)),"u0 above 3/8");
pos(S(M(Q(3,4),P(L,2)),P(diff,2)),"(sqrt3/2 sin-lower)^2 minus (1/2-u0)^2");
// W>=sqrt(1-u^2)+sqrt(1-v^2); W>36/19 sqrt(15/16).
// Square both sides using exact positive excess and eliminate remaining square root.
const a=S(Q(1),P(u,2)),b=S(Q(1),P(vv,2)),c=M(P(Q(36,19),2),Q(15,16));
pos(a,"radicand first");pos(b,"radicand reflected");
const e=S(S(c,a),b);
pos(e,"target squared exceeds sum radicands");
pos(S(M(Q(4),M(a,b)),P(e,2)),"strict squared radical comparison");
// Haar constants: epsilon=(2-4A)/3, f=(2A-1/2)/3,
// at threshold f=4epsilon exactly, hence A>17/36 gives strict.
const A0=Q(17,36),eps=D(S(Q(2),M(Q(4),A0)),Q(3)),f=D(S(M(Q(2),A0),Q(1,2)),Q(3));
if(C(eps,Q(1,27))!==0n||C(f,M(Q(4),eps))!==0n)throw Error("Haar threshold");
pos(S(Q(1,4),M(Q(2),eps)),"1/4 minus doubled epsilon threshold");
for(let d=1;d<=4;d++)for(let c0=0;c0<=d;c0++){
 const cap=A(Q(c0,4),M(Q(2*(d-c0)),eps));if(C(cap,Q(1))>0n)throw Error("union threshold");
 // if equality at c=d=4, strict f>4epsilon supplies strictness.
 if(C(cap,Q(1))===0n && !(c0===4&&d===4))throw Error("unexpected equality");
}
let cases=0;
for(let s=7;s<=11;s++)for(let d=0;d<=s-7;d++)for(let k=0;k<=d;k++)for(let r=0;r+k<=s-3;r++){
 const sF=s-d,size=sF+r;if(size+d+2*k>23)throw Error("dispatch budget");cases++;
}
pos(S(Q(1,4),M(Q(5,66),pi)),"11-dir core angle lower margin");
console.log("PASS: exact independent radical elimination, angular margins, union-bound and rank-budget",cases);
