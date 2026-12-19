"use strict";
// Twelve columns on each of two sheets. The listed walk exchanges colors 0 and 3.
const W=[
  "000011112222333344445555",
  "000011122222333444445555",
  "000001122222331444445555",
  "000331122222531144445555",
  "000331122222331144444555",
  "000331122222351144444555",
  "003331122222351144444555",
  "003331122222351044444555",
  "003311122222551044444555",
  "333311122222551044444555",
  "333311122222501044444555",
  "333311122222500044445555",
  "333311112222000044445555"
];
const mod=(x,n)=>(x%n+n)%n;
const rot=(a,k)=>3*Math.floor(a/3)+mod(a%3+k,3);
const rows=[],base=W.map(w=>Array.from(w,Number));
for(let phase=0;phase<3;phase++)for(let j=0;j<base.length-1;j++){
 const f=[];for(let r=0;r<2;r++)for(let x=0;x<12;x++){
   let a=rot(base[j][12*r+mod(x-4*phase,12)],phase);
   if(a%3<phase)a=(a+3)%6;
   f.push(a);
 }
 rows.push(f);
}
const H=rows.length;
const cell=(x,y)=>{x=mod(x,12);y=mod(y,2*H);return rows[y%H][(y>=H?12:0)+x];};
const count=[0,0,0,0,0,0];let checks=0;
for(let y=0;y<2*H;y++)for(let x=0;x<12;x++){
 const a=cell(x,y);if(!Number.isInteger(a)||a<0||a>5)throw Error("cell");
 count[a]++;
 for(const [sx,sy] of [[6,0],[0,H],[6,H]])
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   checks++;if(a===cell(x+sx+dx,y+sy+dy))throw Error("conflict");
  }
}
console.log(JSON.stringify({columns:12,rows:2*H,counts:count,directedChecks:checks}));
