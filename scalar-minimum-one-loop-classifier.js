function rank(a) {
  const b=[0,0,0,0]; let r=0;
  for (let v of a) for(let i=3;i>=0;i--) if((v>>i)&1) {
    if(b[i]) v^=b[i]; else {b[i]=v; r++; break;}
  }
  return r;
}
function choose(n,k) {
  let out=[];
  function rec(i,A) {
    if(A.length===k){out.push(A.slice());return;}
    for(let j=i;j<=n-k+A.length;j++) {
      A.push(j);rec(j+1,A);A.pop();
    }
  }
  rec(0,[]);return out;
}
function canon(B) {
  let S=[...new Set(B)],best=null;
  for(let a of S) for(let b of S) if(b!==a)
  for(let c of S) if(![a,b,a^b].includes(c))
  for(let d of S) {
    let W=[0,a,b,a^b,c,a^c,b^c,a^b^c];
    if(W.includes(d))continue;
    let f=new Array(16);
    for(let i=0;i<8;i++){f[W[i]]=i;f[W[i]^d]=i+8;}
    let s=B.map(x=>f[x].toString(16)).sort().join("");
    if(best===null||s<best)best=s;
  }
  return best;
}
const js=choose(10,4), survivors={}, totals=[0,0,0,0];
function enumer(start,A) {
  if(A.length<6) {
    for(let x=start;x<=15;x++) enumer(x,[...A,x]);
    return;
  }
  totals[0]++;
  let B=[1,2,4,8,...A];
  if(B.some((_,i)=>rank(B.filter((_,j)=>i!==j))<4))return;
  let viable=false,done=false;
  for(let J of js) {
    if(rank(J.map(i=>B[i]))<4)continue;
    let T=B.filter((_,i)=>!J.includes(i));
    if(rank(T)<4)continue;
    viable=true;
    let c=T.filter((_,i)=>rank(T.filter((_,j)=>i!==j))<4).length;
    if(c>=2){done=true;break;}
  }
  if(!viable)return;totals[1]++;
  if(new Set(B).size===10)return;totals[2]++;
  if(done)return;
  totals[3]++;
  let s=canon(B);survivors[s]=(survivors[s]||0)+1;
}
enumer(1,[]);
console.log(totals);
console.log(Object.entries(survivors).sort());

