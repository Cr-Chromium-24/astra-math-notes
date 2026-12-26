"use strict";
function verify(data){
let p=11;const ck=(b,m)=>{if(!b)throw Error(m)},mod=x=>(x%p+p)%p;
function leaf(A,B,d,s){let L=A.map((x,k)=>(7^(1<<x))&(7^(1<<B[mod(k+s)])));for(let c=0;c<3;c++)if(L[0]>>c&1){let q=1<<c;for(let i=1;i<p;i++){let m=0;for(let h=0;h<3;h++)if(q>>h&1)m|=7^(1<<h);q=m&L[i*d%p]}if(q&~(1<<c))return true}return false}
let T=new Map,nChecks=0,maxLength=0;
for(let[D,d,s,W]of data){let key=[D,d,s].join(",");ck([2,3,4].includes(D)&&[2,3,4,5].includes(d)&&s>=0&&s<p&&!T.has(key),"panel");T.set(key,W.length);maxLength=Math.max(maxLength,W.length);let A=W.map(w=>{ck(w.length===p&&/^[012]+$/.test(w),"array");return Array.from(w,Number)});
 for(let i=0;i<A.length;i++){
  let M=A[i];ck(M.every((c,k)=>c!==M[(k+1)%p]),"middle");ck(leaf(M,M,1,D),"same leaf");ck(leaf(M,M,d,0),"pad");ck(leaf(M,A[(i+1)%A.length],d,i+1===A.length?s:0),"transition");nChecks+=4;
 }
}
ck(T.size===132&&maxLength===15,"panels count");
for(let D of[2,3,4])for(let d of[2,3,4,5])for(let s=0;s<p;s++)ck(T.get([D,d,s].join(","))<=(D===3&&d===3?15:5),"length bound");
for(let[d,w]of[[2,"01020102012"],[5,"01010120202"]]){let M=Array.from(w,Number);ck(M.every((c,k)=>c!==M[(k+1)%p]),"rounded middle");for(let s of[0,2,-2])ck(leaf(M,M,1,s),"rounded same");for(let s of[1,-1])ck(leaf(M,M,d,s),"rounded between")}
let P=[];for(let i=0;i<3;i++)P.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
let inv=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>j).find(j=>i*j%p===1)||0),ct={many:0,mixed:0,tri:0,two:0,rem:0};
for(let n=0;n<5**5;n++){let U=Array.from({length:5},(_,i)=>Math.floor(n/5**i)%5+1),q=new Set(U).size;if(q===1)continue;if(q>=4){ct.many++;continue}
 let E=Array.from({length:5},()=>new Set),c=false;
 for(let[i,j,k]of P){let a=U[i]===U[j],b=U[i]===U[k];if(a!==b){let v=a?j:k,w=a?k:j,d=U[w]*inv[U[i]]%p;d=Math.min(d,p-d);if(d!==3){c=true;break}E[i].add(v);E[v].add(i)}}
 if(c){ct.mixed++;continue}
 if(E.some((S,i)=>[...S].some(j=>[...E[j]].some(k=>E[k].has(i))))){ct.tri++;continue}
 if(P.some(([i,j,k])=>U[j]===U[k]&&U[i]!==U[j]&&Array.from({length:p},(_,m)=>m).some(m=>[i,j,k].every(z=>3*(m*U[z]%p)>p&&3*(m*U[z]%p)<2*p)))){ct.two++;continue}
 ct.rem++;
}
ck(JSON.stringify(ct)==="{\"many\":1320,\"mixed\":1725,\"tri\":15,\"two\":60,\"rem\":0}","class census");
return {PASS:true,templates:T.size,maxLength,checks:nChecks,ct};
}
if(typeof require==="function"){const fs=require("fs"),path=require("path");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(path.join(__dirname,"plane6_p11_mixed_order5_path_templates_v1.json"),"utf8")))))}
