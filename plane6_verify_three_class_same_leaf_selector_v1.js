"use strict";
const P=[];for(let i=0;i<3;i++)P.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);let out=[],count=0;
function rec(A){if(A.length===5){if(new Set(A).size===3){count++;if(!P.some(([i,j,k])=>A[j]===A[k]&&A[i]!==A[j]))out.push(A)}return}for(let x=0;x<=Math.max(...A)+1;x++)rec([...A,x])}rec([0]);
if(count!==25||JSON.stringify(out)!=="[[0,0,0,1,2]]")throw Error("census");
console.log(JSON.stringify({PASS:true,partitions:count,soleException:out}));
