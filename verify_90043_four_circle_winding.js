#!/usr/bin/env node
"use strict";
// Integer-only fixed-scale interval verification of the m90043 four-circle winding.
const verdict=(()=>{
const S=10n**20n,n=4693;
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
const ce=(a,b)=>-fl(-a,b);
const I=a=>[S*BigInt(a),S*BigInt(a)];
const add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-d,b-c];
const div=([a,b],c)=>[fl(a,BigInt(c)),ce(b,BigInt(c))];
function mul([a,b],[c,d]){
 const P=[a*c,a*d,b*c,b*d].sort((x,y)=>x<y?-1:x>y?1:0);
 return [fl(P[0],S),ce(P[3],S)];
}
function isq(n){
 if(n<2n)return n;let a=1n,b=n;
 while(b-a>1n){const m=(a+b)>>1n;if(m*m<=n)a=m;else b=m;}
 return a;
}
function sq([a,b]){if(a<0n)throw Error('negative sqrt domain');const A=isq(a*S),B=isq(b*S);return [A,B+(B*B===b*S?0n:1n)];}
function prod([a,b],[c,d]){return [sub(mul(a,c),mul(b,d)),add(mul(a,d),mul(b,c))];}
function pow(v,e){let r=[I(1),I(0)];while(e){if(e%2)r=prod(r,v);e=Math.floor(e/2);if(e)v=prod(v,v);}return r;}
const r=sq(I(33)),s=sq(I(3)),t=sq(I(11));
const x=div(sub(I(9),r),16),y=div(add(I(9),r),16);
const A=pow([div(r,6),div(s,6)],3*n);
const B=pow([div(sub(t,s),4),sq(div(add(I(1),r),8))],3*n);
const C=pow([x,sq(sub(I(1),mul(x,x)))],3*n);
const D=pow([y,sq(sub(I(1),mul(y,y)))],3*n);
const yes=n%12===1 && A[0][0]>0n && sub(A[1],A[0])[0]>0n && add(B[0],B[1])[0]>0n && sub(B[0],B[1])[0]>0n && C[0][1]<0n && D[0][1]<0n;
if(!yes)throw Error('winding failed');
return {n,A:A.map(x=>x.map(String)),B:B.map(x=>x.map(String)),C:C.map(x=>x.map(String)),D:D.map(x=>x.map(String))};

})();
console.log("Exact winding certified:",verdict.n);
