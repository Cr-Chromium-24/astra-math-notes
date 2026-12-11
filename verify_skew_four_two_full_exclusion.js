'use strict';
// Exact arithmetic for the two unary-shadow segments in section 3.
const assert = require('node:assert/strict');
const threshold = 4n * 4000n ** 2n;
function q([a,b], [x,y]) {
  const d=a-x, e=b-y;
  return d*d+d*e+e*e;
}
const rows = [
  {seed:[5800n,3920n], center:[-4000n,16000n], sign:-1n,
   near:[-2001n,12002n], far:[-3999n,15998n], expected:[63126643n,123546163n]},
  {seed:[14200n,-3920n], center:[8000n,0n], sign:1n,
   near:[7999n,2n], far:[6001n,3998n], expected:[29514163n,64998643n]}
];
for(const {seed,center,sign,near,far,expected} of rows) {
  for(const [x,y] of [near,far]){
    const a=sign*(x-center[0]), b=sign*(y-center[1]);
    assert(-1999n<=a && a<=-1n && 1n<=a+b && a+b<=1999n);
    assert(2n<=b && b<=3998n);
  }
  const pair=[q(seed,near),q(seed,far)];
  assert.deepEqual(pair,expected);
  assert(pair[0]<threshold && threshold<pair[1]);
}
console.log('Two exact unary-shadow segments checked.');
