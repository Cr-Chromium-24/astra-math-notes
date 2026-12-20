'use strict';
const assert = require('node:assert/strict');
const h=438n, m=245511n;
let max=-1n;
for(let e=0n;e<=h*(h-1n)/2n;e++)
  if(14n*m*h<=18n*h*h*(h-1n)+32n*h*e-36n*e*e-114n*h) max=e;
assert.equal(max,563n);
for(let t=0;t<=6;t++){
 assert.ok((t>=3?t*(t-1):0)>=6*(t-2));
 assert.ok(t*(t-1)>=5*t-8-(t===3?1:0));
}
const M=(2n*(h-1n)+8n)/9n;
assert.equal(M,98n);
let N=1n,D=1n;for(let j=1n;j<=M;j++){N*=2n*j;D*=2n*j+1n;}
const W3=4n*(m-max)+48n;
const A=4n*D-5n*N,B=2n*D;
const den=B*27n*M,dimnum=2n*h*den-A*W3;
assert.equal(dimnum/den,217n);
console.log('PASS: h=438, e_H<=563, M=98, at most 217 continuous scalars before isometries.');
