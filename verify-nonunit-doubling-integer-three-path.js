"use strict";
function ok(cond,msg){if(!cond)throw Error(msg)}
function mod(s,n){return (s%n+n)%n}
function verify(L,C){const N=C[0].length;
ok(C.length===L.length && C.every(x=>x.length===N&&/^[012]+$/.test(x)),"word sizes");
for(let i=0;i<N;i++){for(let r=0;r<L.length;r++)ok(C[r][i]!==C[r][mod(i+L[r],N)],"self: "+L+" at "+i+" radius "+r);
for(let r=1;r<L.length;r++){ok(C[0][i]!==C[r][mod(i+L[0],N)],"cross +");ok(C[0][i]!==C[r][mod(i-L[r],N)],"cross -")}}
return N;}
let panels=[];
const four=["0110","0212"],six=["011220","021021"];
for(let [name,C] of [["4",four],["6",six],["4+6",four.map((x,i)=>x+six[i])],["4+4",four.map(x=>x+x)]])panels.push([name,verify([2,1],C)]);
for(let [L,C] of [[[1,2,3],["0102","1122","0101"]],[[2,1,3],["0110","0212","2120"]],[[3,1,2],["0102","0101","2112"]]])panels.push([L.join(","),verify(L,C)]);
console.log(JSON.stringify({pass:true,localPanels:panels}));
