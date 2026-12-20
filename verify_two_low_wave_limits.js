"use strict";
const assert=require("node:assert/strict");
const p=407715n,den=100000000000n,L=1963n;
const floor=(a,b)=>a/b+1n;
assert.equal(245511n-2n*7701n,230109n);
const cases=[
 [230109n,6392n],
 [floor((5000n-L*2n)*den,5000n*p),2116n],
 [floor((1520n*4n-L)*den,40000n*p),1219n],
 [floor((1520n*2n-L)*den,20000n*p),750n],
];
assert.deepEqual(cases.map(r=>r[0]),[230109n,52684n,25245n,13208n]);
for(const [e,h] of cases)assert((50n*e)**3n>97n**3n*(h-1n)**4n);
assert(10000000n*(den-100000n*p)>3017n*L*den);
console.log("PASS: 6,392 high-site fork; exact wave thresholds 52,684 / 25,245 / 13,208; total deviation > 0.3017.");
