"use strict";
// 10^-7 units. Strictly avoid distances in [1-10^-6,1+10^-6].
const X=9220840n,Y=5000010n,Z=511100n,R=49550n,U=10000000n,D=10n;
const P=[[R,0n],[X-Z,0n],[X+Z,Y/2n],[X-Z,Y],[R,Y]];
const lo=(U-D)**2n,hi=(U+D)**2n;
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1],sq=p=>dot(p,p);
for(const p of P)for(const q of P)if(sq(sub(p,q))>=lo)throw Error("diameter");
function gaps(p,a,b){let w=sub(p,a),v=sub(b,a),u=dot(w,v),N=sq(v);
if(u<=0n)return sq(w)>hi;if(u>=N)return sq(sub(p,b))>hi;
let c=w[0]*v[1]-w[1]*v[0];return c*c>hi*N;}
for(let s of [-1n,1n]){let Q=P.map(([x,y])=>[x+2n*X,y+s*3n*Y/2n]);for(let [A,B] of [[P,Q],[Q,P]])for(let p of A)for(let k=0;k<5;k++)if(!gaps(p,B[k],B[(k+1)%5]))throw Error("adjacent tiles");}
if(2n*Y<=U+D || 3n*X-Z<=U+D || 7n*Y<=2n*(U+D) || 186n*R>=X)throw Error("outer bounds");
console.log("PASS robust interval [0.999999,1.000001], 186 slit phases");
