const pop=x=>(x&1)+((x>>1)&1);
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
function norm(r){
  let g=r.reduce(gcd,0n);
  if(!g) return r;
  let a=r.map(x=>x/g);
  if(a.find(x=>x)<0n) a=a.map(x=>-x);
  return a;
}
// Primitive integral rescaling of canonical rational RREF.
function basis(M){
  let A=M.filter(r=>r.some(x=>x)).map(r=>norm([...r]));
  let i=0;
  for(let c=0;c<4;c++){
    let j=A.findIndex((r,k)=>k>=i&&r[c]);
    if(j<0) continue;
    [A[i],A[j]]=[A[j],A[i]];
    for(let k=0;k<A.length;k++) if(k!==i&&A[k][c]){
      let g=gcd(A[i][c],A[k][c]);
      let p=A[i][c]/g,q=A[k][c]/g;
      A[k]=norm(A[k].map((x,l)=>p*x-q*A[i][l]));
    }
    i++;
  }
  return A.slice(0,i).map(norm);
}
function eqs(cols,ph){
  let edges=[];
  for(let b=0;b<4;b++) for(let g=0;g<3;g++){
    let bad=[];
    for(let i=0;i<4;i++){
      let n=(ph[i]+6*(pop(cols[i]&b)%2)+4*g)%12;
      if(n<4||n>8) bad.push([i,BigInt(n>8?n-12:n)]);
    }
    if(bad.length<2) return null;
    if(bad.length===2) edges.push(bad);
  }
  let adj=Array.from({length:4},()=>[]);
  for(let [[i,ri],[j,rj]] of edges){
    let d=[0n,0n,0n,0n];
    d[i]=ri; d[j]=-rj;
    adj[i].push([j,d]);
    adj[j].push([i,d.map(x=>-x)]);
  }
  let p=Array(4).fill(null), eq=[];
  for(let i=0;i<4;i++) if(p[i]===null){
    p[i]=[0n,0n,0n,0n]; let Q=[i];
    for(let v of Q) for(let [j,d] of adj[v]){
      let z=p[v].map((x,k)=>x+d[k]);
      if(p[j]===null){p[j]=z;Q.push(j);}
      else {
        let r=z.map((x,k)=>x-p[j][k]);
        if(r.some(x=>x)) eq.push(r);
      }
    }
  }
  return basis(eq);
}
function valid(A){
  return !A.some(r=>r.filter(x=>x).length===1
                    || r.reduce((a,b)=>a+b,0n)%3n!==0n);
}
function key(A){return A.map(r=>r.join(",")).join(";");}
let cases=[];
for(let cols of [[0,0,1,2],[0,1,1,2],[0,1,2,3],
                  [1,1,1,2],[1,1,2,2],[1,1,2,3],
                  [0,0,0,1]]){
  let lst=Array.from({length:4},()=>new Map());
  let profileCounts=[0,0,0,0];
  for(let ph0=0;ph0<12;ph0++)
  for(let ph1=0;ph1<12;ph1++)
  for(let ph2=0;ph2<12;ph2++)
  for(let ph3=0;ph3<12;ph3++){
    let ph=[ph0,ph1,ph2,ph3];
    if(!ph.includes(0)) continue;
    let A=eqs(cols,ph);
    if(A===null||!valid(A)) continue;
    for(let i=0;i<4;i++) if(ph[i]===0){
      lst[i].set(key(A),A); profileCounts[i]++;
    }
  }
  let cur=new Map([["",[]]]), sizes=[];
  for(let i=0;i<4;i++){
    let nxt=new Map();
    for(let A of cur.values()) for(let B of lst[i].values()){
      let C=basis([...A,...B]);
      if(valid(C)) nxt.set(key(C),C);
    }
    cur=nxt; sizes.push(cur.size);
  }
  cases.push({cols,profileCounts,eventSpaces:lst.map(x=>x.size),
              successive:sizes,remaining:[...cur.keys()]});
}
console.log(JSON.stringify(cases,null,2));
