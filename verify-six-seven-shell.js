'use strict';
const ck=x=>{if(!x)throw Error('check')}, dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)%3;
const list=n=>Array.from({length:3**n},(_,v)=>Array.from({length:n},(_,i)=>Math.floor(v/3**i)%3));
function rank(A,n){A=A.map(a=>[...a]);let r=0;for(let i=0;i<n;i++){let z=A.findIndex((a,j)=>j>=r&&a[i]);if(z<0)continue;[A[r],A[z]]=[A[z],A[r]];let u=A[r][i];A[r]=A[r].map(x=>x*u%3);for(let j=0;j<A.length;j++)if(j!==r){u=A[j][i];A[j]=A[j].map((x,k)=>(x+6-u*A[r][k])%3)}r++}return r}
for(const RR of [['000111','011001','102010'],['0000111','0111000','1012012']]){
 const R=RR.map(s=>[...s].map(Number)), n=R[0].length,d=n-3;
 const code=list(n).filter(a=>R.every(r=>!dot(r,a))), basis=[];
 for(const a of code)if(rank([...basis,a],n)>basis.length)basis.push(a);
 ck(basis.length===d); const P=list(d).filter(a=>a.find(x=>x)===1);
 const marks=Array.from({length:n},(_,i)=>basis.map(r=>r[i])), num=P.map(()=>0);
 for(let i=0;i<n;i++){
   const near=list(d).filter(f=>marks.every((v,j)=>j===i?!dot(f,v):dot(f,v)));
   const L=P.filter(v=>near.every(f=>!dot(f,v)));
   ck(L.length===4);ck(marks.filter(v=>near.every(f=>!dot(f,v))).length===1);
   for(const v of L)num[P.indexOf(v)]++;
 }
 const hist={};for(const c of num)hist[c]=(hist[c]||0)+1;
 const expected=n===6?{1:6,2:3,3:4}:{0:18,1:20,4:2};
 ck(JSON.stringify(hist)===JSON.stringify(expected));
 console.log(JSON.stringify({n,d,multiplicityHistogram:hist}));
}
