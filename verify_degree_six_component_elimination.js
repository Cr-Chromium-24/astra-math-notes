'use strict';
const A=require('node:assert/strict'),C=k=>k*(k-1)/2;
function J(n,r){const q=Math.floor(n/r);return r*C(q)+(n%r)*q;}
function bound(h,c){let best=-Infinity,at;for(let e=0;e<=C(h);e++){const u=18*h*(h-1)+14*e-18*Math.max(J(2*e,h),2*J(h,6**c))-114*c;A(Number.isSafeInteger(u));if(u>best){best=u;at=e}}return [best,at]}
A.deepEqual(bound(475,1),[3427506,3090]); A.deepEqual(bound(476,1),[3441902,3100]);
A.deepEqual(bound(442,2),[3434780,1162]); A.deepEqual(bound(443,2),[3450316,1166]); A.deepEqual(bound(438,3),[3442946,442]);
A(3427506<14*245511&&3434780<14*245511);A(C(475)<245511);
const pop=m=>(m>>>0).toString(2).replaceAll('0','').length;
let checked=0;
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let c=0;c<16;c++)for(let d=0;d<16;d++){
 const ls=[a,b,c,d],deg=[3,2,2,1];if(ls.some((m,i)=>pop(m)<deg[i]))continue;
 // Triangle 0,1,2 with bridge 0,3. Component block columns are [1,1,1,0]^T and [1,0,0,1]^T.
 let blocked=ls.every((m,i)=>pop(m)===deg[i]);for(let i=0;blocked&&i<4;i++){const vals=ls.map(m=>m>>i&1);blocked=vals[1]===vals[2]&&vals[0]===vals[1]+vals[3]}
 const nbr=[[],[0],[0,1],[0]];
 function search(k,col){if(k===4)return true;for(let i=0;i<4;i++)if((ls[k]>>i&1)&&nbr[k].every(t=>col[t]!==i)&&search(k+1,[...col,i]))return true;return false}
 A.equal(blocked,!search(0,[]));checked++;
}
console.log('PASS: integer maxima for one/two/three components; leaf-palette test equals exhaustive colorability for '+checked+' synthetic degree-list cases.');
