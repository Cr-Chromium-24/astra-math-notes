// Independent exact Cold2 replay. Ordinary ES2020 / Node JS. No external libraries.
// Binary: use evaluations of all nonzero duals, not Gaussian elimination or subspace-ID recurrence.
const N=11,M=(1<<N)-1;
const dot=(u,v)=>{let x=u&v;x^=x>>>2;x^=x>>>1;return x&1};
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
const one=x=>x!==0&&(x&(x-1))===0;
const jm=[];for(let m=0;m<=M;m++)if(pop(m)===4)jm.push(m)
const bitval=[];
for(let v=0;v<16;v++){let m=0;for(let f=1;f<16;f++)if(dot(f,v))m|=1<<(f-1);bitval.push(m)}
function full(V){let u=0;for(const v of V)u|=bitval[v];return u===32767}
const GL=[];
for(let a=1;a<16;a++)for(let b=1;b<16;b++)for(let c=1;c<16;c++)for(let d=1;d<16;d++){
 if(!full([a,b,c,d]))continue;
 GL.push(Array.from({length:16},(_,v)=>((v&1)?a:0)^((v&2)?b:0)^((v&4)?c:0)^((v&8)?d:0)));
}
function canon(B){let ans=null;
 for(const f of GL){let C=B.map(v=>f[v]);if(![1,2,4,8].every(v=>C.includes(v)))continue;
  let s=C.sort((a,b)=>a-b).map(v=>v.toString(16)).join("");
  if(ans===null||s<ans)ans=s
 }return ans
}
let counts=[0,0,0,0,0],orbits={},surv=[];
function test(A){counts[0]++;let B=[1,2,4,8,...A];
 const F=Array.from({length:15},(_,u)=>{let mask=0;B.forEach((v,i)=>{if(dot(u+1,v))mask|=1<<i});return mask});
 // A spanning indexed list has a coloop iff some nonzero functional evaluates 1 at exactly one index.
 if(F.some(one))return;
 let viable=false,kill=false;
 for(const j of jm){let t=M^j;if(F.some(f=>!(f&j)||!(f&t)))continue;
  viable=true;if(F.some(f=>one(f&t))){kill=true;break}
 }
 if(!viable)return;counts[1]++;
 if(new Set(B).size===11)counts[2]++;else counts[3]++;
 if(kill)return;counts[4]++;
 let key=canon(B);orbits[key]=(orbits[key]||0)+1;
 surv.push(B.slice().sort((a,b)=>a-b).map(x=>x.toString(16)).join(""));
}
function visit(A,start){if(A.length===7){test(A);return}for(let x=start;x<=15;x++)visit([...A,x],x)}
visit([],1);
console.log(JSON.stringify({counts,orbits,GL:GL.length,jm:jm.length,surv:surv.sort()}));
// Confirm each canonical orbit really has spanning complements with no beta-coloop.
function r2(V){let s=new Set([0]);for(let v of V)for(let w of [...s])s.add(v^w);return Math.log2(s.size)}
for(const key of Object.keys(orbits).sort()){
 let B=key.split("").map(x=>parseInt(x,16)),n=0,colo=0,first=null;
 for(const mask of jm){let J=[],T=[];for(let i=0;i<11;i++)((mask>>i)&1?J:T).push(i+1);
  if(r2(J.map(i=>B[i-1]))!==4||r2(T.map(i=>B[i-1]))!==4)continue;n++;
  if(!first)first={J,T};
  if(T.some((_,i)=>r2(T.filter((_,j)=>i!==j).map(k=>B[k-1]))<4))colo++;
 }
 console.log(JSON.stringify({key,spanning_complements:n,colo,first,fullColoop:B.some((_,i)=>r2(B.filter((_,j)=>i!==j))!==4)}));
}
// Ternary: supplementary exact homogeneous functions check (not needed for analytic proof).
{
 const V=[];for(let i=0;i<81;i++)V.push([i%3,Math.floor(i/3)%3,Math.floor(i/9)%3,Math.floor(i/27)%3]);
 const ix=u=>u[0]+3*u[1]+9*u[2]+27*u[3],dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0)%3;
 const add=(a,b,k=1)=>a.map((x,i)=>(x+k*b[i])%3);
 const canon=a=>a.every(x=>!x)?0:ix(a.map(x=>(x*a.find(y=>y!==0))%3));
 const P=V.filter((v,i)=>canon(v)===i), z=new Map();
 for(let v of P)z.set(ix(v),V.reduce((m,g,i)=>m|(dot(g,v)===0?(1n<<BigInt(i)):0n),0n));
 const all=(1n<<81n)-1n,seen=new Map();let n=0,dup=0,prod=0,err=0,nonzero=0,stabErr=0;
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  let a=P[i],b=P[j],ai=ix(a),bi=ix(b),f=z.get(ai)^z.get(bi);n++;
  if(!f){err++;continue}nonzero++;let key=f.toString();
  if(seen.has(key))dup++;seen.set(key,[ai,bi]);
  for(let t of V){let actual=V.every((g,k)=>Boolean((f>>BigInt(k))&1n)===Boolean((f>>BigInt(ix(add(g,t))))&1n));
   let expected=dot(t,a)===0&&dot(t,b)===0;if(actual!==expected)stabErr++
  }
  if(ai&&bi){prod++;let ab=canon(add(a,b)),am=canon(add(a,b,2));
   if((z.get(ai)&z.get(bi))!==(all^z.get(ai)^z.get(bi)^z.get(ab)^z.get(am)))err++;
  }
 }
 let levels=0,levelErr=0;
 for(let i=1;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=0;k<3;k++)for(let l=0;l<3;l++){
  levels++;if(V.filter(g=>dot(g,P[i])===k&&dot(g,P[j])===l).length!==9)levelErr++
 }
 console.log(JSON.stringify({projectivePlusZero:P.length,unorderedDifferentPairs:n,distinctNonzeroSplitFunctions:seen.size,dup,nonzero,stabErr,products:prod,err,levels,levelErr}));
}

