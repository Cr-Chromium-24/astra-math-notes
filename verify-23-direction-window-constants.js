#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a<0n?-a:a};
function R(a,b){assert(b>0n);let g=gcd(a,b);return[a/g,b/g]}
function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
const L=add(add(R(3n,8n),R(27n,6n*512n)),R(3n*243n,40n*32768n));
assert.deepEqual(L,[503769n,1310720n]);
const T=[R(11n*22n,90n*7n),R(5n*22n,42n*7n),R(25n*22n,207n*7n)];
const differences=T.map(([a,b])=>L[0]*b-a*L[1]);
assert.deepEqual(differences,[90115n,1964443n,9065281n]);
assert(differences.every(x=>x>0n));
assert(96n*96n<15n*625n); // sqrt15/4 > 96/100
assert(86n*86n<3n*2500n); // sqrt3/2 > 86/100
console.log("PASS Taylor lower fraction, strict pi-bound comparisons, tile width >1.8.");
