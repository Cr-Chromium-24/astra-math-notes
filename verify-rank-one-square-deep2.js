"use strict";
function assert(ok,msg){if(!ok)throw new Error(msg)}
const A=[0,0,0,0,1,1,1,2],B=[1,1,1,1,2,0,2,0],C=[0,0,2,0,1,2,0,2];
let arrayChecks=0;
for(let i=0;i<8;i++){for(let X of [A,B,C]){assert(X[i]!==X[(i+4)%8],"self mod8");arrayChecks++}for(let j of [i,(i+1)%8]){assert(A[i]!==B[j],"left cross");arrayChecks++}for(let j of [i,(i+3)%8]){assert(C[i]!==B[j],"right cross");arrayChecks++}}
const paths=[[0,3,4],[1,3,4],[2,3,4],[0,1,3],[1,2,3],[2,0,3],[0,2,4],[2,1,4],[1,0,4]];
function partitions(n){let out=[];function rec(a,m){if(a.length===n){out.push(a.slice());return}for(let j=0;j<=m+1;j++)rec([...a,j],Math.max(m,j))}rec([0],0);return out}
let P=partitions(5),patterns=new Set(),bad=new Set(),realizations=0,residualRealizations=0;
assert(P.length===52,"Bell 5");
for(let cl of P)for(let bits=0;bits<32;bits++){
  realizations++;
  let primary=(i,j)=>cl[i]===cl[j]&&((bits>>i&1)!==(bits>>j&1));
  let seq=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(i!==3||j!==4)seq.push(+primary(i,j));
  let key=seq.join("");patterns.add(key);
  if(paths.some(([m,i,j])=>!primary(m,i)&&!primary(m,j)))continue;
  residualRealizations++;bad.add(key);
  assert(cl.every(x=>x===cl[0]),"one common coarse class");
  assert((bits&7)===0||(bits&7)===7,"cores same fine class");
  assert(((bits>>3)&3)===((bits&1)?0:3),"outsiders opposite fine class");
}
assert(patterns.size===109,"primary graph census");
assert(bad.size===1&&bad.has("001101111"),"unique residual key");
let triangleChecks=0;
for(let bits=0;bits<8;bits++){
  let want=(bits.toString(2).replace(/0/g,"").length&1)?1:0;
  let found=false;
  for(let shifts=0;shifts<8;shifts++){
    let es=[[0,1],[0,2],[1,2]],ok=es.every(([i,j],k)=>((bits>>k&1)^(shifts>>i&1)^(shifts>>j&1))===want);
    if(!ok)continue;
    // units are sixths; 1/2=3, 1/3=2, 2/3=4. If target all-zero add offsets 0,2,4.
    let t=want?[0,0,0]:[0,2,4];
    for(let [i,j] of es){let x=(3*want+t[j]-t[i]+6)%6;assert(x>=2&&x<=4,"triangle proper");triangleChecks++}
    found=true;break;
  }
  assert(found,"triangle gauge");
}
console.log("PASS",JSON.stringify({arrayChecks,partitionCount:P.length,realizations,primaryPatterns:patterns.size,residualPatterns:bad.size,residualRealizations,triangleChecks}));
