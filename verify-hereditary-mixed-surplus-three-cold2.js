const V=(n,k=3)=>Array.from({length:k**n},(_,a)=>Array.from({length:n},(_,i)=>Math.floor(a/k**i)%k));
const id=x=>x.reduceRight((a,b)=>3*a+b,0), dot=(a,b)=>a.reduce((v,e,i)=>v+e*b[i],0)%3;
const nz=a=>a.find(x=>x!==0), canon=a=>a.map(x=>x*nz(a)%3);
const digits=s=>Array.from(s,Number);
const models=[['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']];
for(let s=1;s<=3;s++){
  const A=V(s),P=A.filter(a=>nz(a)===1),ix=new Map(P.map((a,i)=>[id(a),i]));
  const span=(list)=>!P.some(f=>list.every(v=>dot(f,v)===0));
  const N=1<<P.length,bal=new Uint8Array(N),members=new Map();
  // Exact signed sums in F3^s. bit u denotes inclusion of the vector with encoding u.
  const reachable=new Int32Array(N); reachable[0]=1;bal[0]=1;
  const step=P.map(p=>A.map(v=>[1,2].reduce((b,t)=>b|(1<<id(v.map((c,i)=>(c+t*p[i])%3))),0)));
  for(let m=1;m<N;m++){
    let k=31-Math.clz32(m&-m),prev=reachable[m^(1<<k)],u=0;
    while(prev){let j=31-Math.clz32(prev&-prev);u|=step[k][j];prev&=prev-1;}
    reachable[m]=u;bal[m]=u&1;
    if(!bal[m]&&P.every((_,j)=>!(m&(1<<j))||bal[m^(1<<j)])&&span(P.filter((_,j)=>m&(1<<j))))members.set(m,0);
  }
  for(const rows of models.filter(M=>M.length===s)){
    const cols=Array.from({length:rows[0].length},(_,j)=>rows.map(f=>+f[j]));
    const orbit=new Set();
    for(const a of V(s,s===1?3:3**s)){ // ordered list of encoded s row vectors
      const mat=a.map(u=>A[u]);if(!span(mat))continue;
      let m=0;for(const col of cols){const p=canon(mat.map(f=>dot(f,col)));m|=1<<ix.get(id(p));}
      orbit.add(m);
    }
    for(const m of orbit){if(!members.has(m)||members.get(m))throw Error("orbit");members.set(m,1);}
    console.log("dual",s,cols.length,orbit.size);
  }
  if([...members.values()].includes(0))throw Error("unclassified");
}
for(const [rows,S] of [[models[2],['001','010','100','011','102','220']],
                       [models[3],['0001','0010','0100','0220','1000','1211','1122']]]){
 const columns=S.map(digits),A=V(S[0].length),P=A.filter(x=>nz(x)===1);
 const F=A.map(f=>columns.map(x=>dot(f,x)));
 if(new Set(F.map(id)).size!==A.length ||F.some(z=>rows.some(row=>dot(z,digits(row)))))throw Error("kernel");
 const U=columns.map((v,j)=>{const near=A.filter((f,i)=>F[i].every((h,k)=>(h===0)===(k===j)));
  return P.filter(p=>near.every(f=>dot(p,f)===0)).map(v=>v.join('')).sort();});
 if(U.some(u=>u.length!==4)||new Set(U.map(u=>u.join())).size!==S.length)throw Error("U");
 if(S.length===7&&(!U.slice(0,4).every(u=>u.includes('0122')&&u.every(p=>p[0]==='0'))||
    [0,1,2,3].some(i=>[1,2,3].reduce((z,k)=>z+columns[k][i],0)%3)))throw Error("incidence");
 console.log("planes",S.length,U.map(u=>u.join('/')).join(' '));
}
// Enumerate all five-point caps in PG(2,3), and face-by-face intersection
// of zero sets of two four-slot forms on a sign cube, up to slot flips and permutation.
const P=V(3).filter(p=>nz(p)===1);let cap=0,largest=0;
for(let m=0;m<1<<13;m++){let Q=P.filter((_,i)=>m&(1<<i));
 if(P.every(f=>Q.filter(p=>dot(f,p)===0).length<=2)){
   if(Q.length===5)cap++;largest=Math.max(largest,Q.length);
 }}
console.log("cap",cap,largest);
let empty=[];
for(let t=0;t<=4;t++)for(let h=0;h<=Math.floor(t/2);h++){
 let pairs=V(8-t,2).map(a=>a.map(z=>1+z));
 const common=pairs.filter(x=>dot(x.slice(0,4),[1,1,1,1])===0&&
  (x.slice(0,t).reduce((z,b,i)=>z+b*(i<h?2:1),0)+x.slice(4).reduce((a,b)=>a+b,0))%3===0).length;
 if(!common)empty.push([t,h]);
}
console.log("disjoint zero sets",JSON.stringify(empty));
