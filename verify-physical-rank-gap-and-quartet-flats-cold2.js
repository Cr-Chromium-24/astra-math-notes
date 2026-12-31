const m=(t,n)=>(t%n+n)%n, dot=(x,y)=>x.reduce((t,b,i)=>t+b*y[i],0);
const vec=(u,n,k)=>Array.from({length:n},(_,i)=>Math.floor(u/k**i)%k);
const all=(n,k)=>Array.from({length:k**n},(_,u)=>vec(u,n,k));
const S=[[1,0,0,0],[2,1,-1,1],[0,1,0,0],[-2,-2,1,-1],[0,0,1,0],[0,0,0,1],[0,0,-1,-1]];
const f=all(4,3).map(v=>S.map(w=>m(dot(w,v),3)));
const near=S.map((_,i)=>f.filter(e=>e.every((v,j)=>(v===0)===(i===j))).length);
const kernel=all(7,3).filter(c=>[0,1,2,3].every(i=>m(dot(c,S.map(w=>w[i])),3)===0)).map(c=>c.join('')).sort();
const rows=['0000111','0111000','1012012'].map(s=>[...s].map(Number));
const pred=all(3,3).map(a=>S.map((_,j)=>m(dot(a,rows.map(r=>r[j])),3)).join('')).sort();
if(kernel.join()!==pred.join())throw Error("kernel");
console.log("seven",new Set(f.map(e=>e.join(''))).size,kernel.length,f.filter(e=>e.every(Boolean)).length,near.join(','),S.map(w=>m(dot(w,[3,2,2,2]),6)).join(','));
const grams=all(3,3).filter(([x,y,z])=>[[0,1,1],[1,0,-1],[-1,-1,0]].every(([a,b,c])=>m(a*a+b*b+c*c+2*(a*b*x+a*c*y+b*c*z),3)===1));
console.log("six Gram",JSON.stringify(grams),grams.map(([x,y,z])=>m(1+2*x*y*z-x*x-y*y-z*z,3)).join());
function canonical(w){
 let vals=[];for(const u of [1,3])for(let t=0;t<4;t++)vals.push(w.map(z=>m(z*u+t,4)).sort((a,b)=>a-b).join(''));
 return vals.sort()[0];
}
const words=[...new Set(all(3,4).filter(v=>v.some(a=>a%2)).map(w=>canonical([0,...w])))].sort();
function fits(a,b,c){const x=[a,b,c].sort((p,q)=>p-q);return Math.max(x[1]-x[0],x[2]-x[1],48+x[0]-x[2])>=32;}
const norm=n=>Math.min(m(n,48),m(-n,48));const counts=[];
for(const w of words){
 let bad=0;
 for(let b=0;b<48;b++)for(let c=0;c<48;c++)for(let d=0;d<48;d++){
    const v=[0,b,c,d],seen=[false,false,false,false];
    for(let k=0;k<4;k++){
      let p=v.map((z,j)=>m(z+12*k*(+w[j]),48));
      for(let j=0;j<4;j++)if(!seen[j])seen[j]=fits(...p.filter((_,i)=>i!==j));
    }
    if(w==='0013'){
      const J=norm(2*(c-d));
      const predicted=[2*norm(2*b-c-d)+J<=64,2*norm(-c-d)+J<=64,norm(b)<=16,norm(b)<=16];
      if(predicted.some((z,i)=>z!==seen[i]))throw Error('0013 endpoint formula');
    }
    if(seen.every(z=>!z))bad++;
 }
 counts.push(w+':'+bad);
}
console.log("affine order4",counts.join(' '));
