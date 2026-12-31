"use strict";
const F = x => (x % 3 + 3) % 3;
const tuples = (k,alphabet=[0,1,2]) => {
  let a=[[]]; for(let j=0;j<k;j++) a=a.flatMap(v=>alphabet.map(t=>v.concat(t))); return a;
};
const dot = (a,b) => F(a.reduce((sum,t,i)=>sum+t*b[i],0));
const rk = (rows) => {
  if(!rows.length) return 0;
  const a=rows.map(v=>v.slice()); let d=0;
  for(let j=0;j<a[0].length && d<a.length;j++){
    const i=a.findIndex((v,i)=>i>=d && v[j]!==0); if(i<0)continue;
    [a[i],a[d]]=[a[d],a[i]];
    const t=a[d][j]; a[d]=a[d].map(e=>F(e*t));
    for(let h=d+1;h<a.length;h++){const u=a[h][j];a[h]=a[h].map((e,c)=>F(e-u*a[d][c]));}
    d++;
  }
  return d;
};
const normalized = v => { const t=v.find(x=>x!==0); return v.map(x=>F(x*t)); };
const types=[['1'],['0111','1012'],['000111','011001','102010'],['0000111','0111000','1012012']];
function die(b,msg){ if(!b) throw new Error(msg); }
for(let s=1;s<=3;s++){
  const all=tuples(s), nonzero=all.slice(1), pp=nonzero.filter(v=>v.find(x=>x!==0)===1);
  const index=new Map(pp.map((v,i)=>[v.toString(),i]));
  const bound=2**pp.length;
  const N=new Int32Array(bound), bits=m=>pp.filter((_,i)=>m&(1<<i));
  for(let m=0;m<bound;m++){
    let total=0;
    const C=bits(m);
    for(const a of all){
      let product=1;
      for(const v of C) product*=dot(a,v)===0?2:-1;
      total+=product;
    }
    die(total%all.length===0 && total>=0,'Fourier count'); N[m]=total/all.length;
  }
  const classified=new Set();
  for(const words of types.filter(w=>w.length===s)){
    const U=words.map(w=>Array.from(w,Number)), n=U[0].length;
    const col=U[0].map((_,i)=>U.map(row=>row[i]));
    const orbit=new Set();
    (function visit(rs){
      if(rs.length===s){
        let m=0;
        for(const v of col)m|=1<<index.get(normalized(rs.map(a=>dot(a,v))).toString());
        orbit.add(m); return;
      }
      for(const row of nonzero){const next=[...rs,row];if(rk(next)===next.length)visit(next);}
    })([]);
    for(const m of orbit){die(!classified.has(m),'intersection');classified.add(m);}
    const space=tuples(n).filter(x=>U.every(row=>dot(x,row)===0));
    const only=U[0].map((_,j)=>space.filter(x=>x[j]===0 && x.every((v,i)=>v!==0 || i===j)));
    const ranks=only.map(list=>rk(list)), counts=only.map(list=>list.length);
    die(new Set(ranks).size===1 && new Set(counts).size===1,'nonuniform');
    console.log('type',s,n,'orbit',orbit.size,'near count/rank/ann',counts[0],ranks[0],n-s-ranks[0]);
  }
  let hits=0;
  for(let m=1;m<bound;m++){
    const yes=!N[m] && rk(bits(m))===s && pp.every((_,i)=>!(m&(1<<i)) || N[m^(1<<i)]>0);
    die(Boolean(yes)===classified.has(m),'missing/extra type');if(yes)hits++;
  }
  console.log('all minimal spanning masks',s,hits);
}
for(let k=1;k<=8;k++)for(let L=0;L<3;L++){
  const X=tuples(k,[1,2]).filter(x=>F(x.reduce((a,b)=>a+b,0))===L);
  const aff=X.length?rk(X.map(x=>x.map((e,j)=>F(e-X[0][j])))):-1;
  const expected=k===1?(L===0?-1:0):k===2?(L===0?1:0):k===3 && L===0?1:k-1;
  die(aff===expected,'affine signs');
}
for(let d=1;d<=5;d++){
  const cube=tuples(d,[1,2]), P=tuples(d).filter(v=>v.find(x=>x)!==undefined && v.find(x=>x)===1);
  const zero=P.map(v=>cube.map(x=>dot(v,x)===0));let bad=0;
  for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){
    const nogood=zero[i].every((f,h)=>f || zero[j][h]);
    const supp=u=>u.map((e,k)=>e?k:-1).filter(k=>k>=0);
    const a=supp(P[i]),b=supp(P[j]);
    const pred=a.length===2 && a.join()===b.join();
    die(nogood===pred,'two forms');if(nogood)bad++;
  }
  console.log('bad unordered projective pairs',d,bad);
}
console.log('all checks passed');
