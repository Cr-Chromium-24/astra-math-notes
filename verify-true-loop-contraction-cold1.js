"use strict";
// Independent, dependency-free exact arithmetic checks for the loop-contraction note.
const assert=(x,m)=>{if(!x)throw new Error(m);};
const p3=x=>(x%3+3)%3, eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const det2=([x,y],[s,t])=>p3(x*t-y*s);
const points=[[1,0],[0,1],[1,1],[1,2]];
const vec=points.flatMap(v=>[v,v.map(x=>p3(-x))]);
const encode=v=>v[0]+3*v[1];
// Test each translated two-choice set directly; no assumption of symmetry of the choices.
let checks1=0,checks2=0;
for(const a of [1,2])for(const b of [1,2])for(let h=0;h<9;h++){
  const seen=new Set();for(const x of [0,1,2])for(const y of [0,1,2])
    if(x!==h%3&&y!==Math.floor(h/3))seen.add(p3(x*a+y*b));
  assert(seen.size===3,"incomplete one-row reserve");checks1++;
}
for(const c of vec)for(const d of vec)if(!det2(c,d))
for(const e of vec)if(det2(c,e))for(const f of vec)if(det2(c,f)){
  const C=[c,d,e,f];for(let h=0;h<81;h++){
    let seen=1; // nine-bit set of residues, initially {0}
    C.forEach(([a,b],j)=>{
      const omit=Math.floor(h/3**j)%3;let next=0;
      for(let z=0;z<9;z++)if(seen>>z&1)for(let u=0;u<3;u++)if(u!==omit)
        next|=1<<encode([p3(z%3+u*a),p3(Math.floor(z/3)+u*b)]);
      seen=next;
    });
    assert(seen===511,"incomplete two-row reserve");checks2++;
  }
}
assert(checks1===36&&checks2===46656,"translation counts");
const subsets=(n,k,lo=0)=>k===0?[[]]:Array.from({length:Math.max(0,n-lo-k+1)},(_,i)=>lo+i).flatMap(i=>subsets(n,k-1,i+1).map(t=>[i,...t]));
// Recover actual primal tags as standard vectors in F3^s modulo the row code.
// Count projective equivalence by difference/sum modulo the code.
let q3=0,q4=0;
for(const s of [3,4])for(const j of subsets(4,s))for(let sig=0;sig<2**s;sig++){
  const C=j.map((y,i)=>points[y].map(x=>p3(x*(sig>>i&1?-1:1))));
  const code=new Set([[0,0],...vec].map(([a,b])=>C.map(([x,y])=>p3(a*x+b*y)).join("")));
  assert(code.size===9,"not rank two");
  const relation=(i,h,k)=>code.has(Array.from({length:s},(_,w)=>p3((w===i?1:0)+(w===h?k:0))).join(""));
  for(let i=0;i<s;i++){assert(!relation(i,-1,0),"true loop");for(let l=0;l<i;l++)
    assert((relation(i,l,1)||relation(i,l,2))===(s===3),"true projective incidence");}
  if(s===3)q3++;else q4++;
}
assert(q3===32&&q4===16,"simple check-pattern counts");
// Compute field coordinates in the rational basis 1,S,T,ST, S^2=-3, T^2=-35.
// All complex numbers below are stored with denominator 12, all generator coordinates integral.
const X=[[2,0],[1,1],[-1,1]],Y=[[6,0],[1,1],[1,-1]];
const axes=Y.flatMap(([c,d])=>X.map(([a,b])=>{
  assert((a*a+3*b*b)*(c*c+35*d*d)===144,"non-unit mark");
  return [a*c,b*c,a*d,b*d];
}));
for(let i=0;i<9;i++)for(let j=0;j<i;j++)
  assert(!eq(axes[i],axes[j])&&!eq(axes[i],axes[j].map(x=>-x)),"parallel physical marks");
function det(A){if(A.length===0)return 1;return A[0].reduce((s,t,j)=>s+t*(j%2?-1:1)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0);}
const basis=[3,4,6,7].map(i=>axes[i]);
assert(det(basis)!==0,"dependent basis");
const co=axes.map(v=>basis.map((_,j)=>det(basis.map((r,k)=>k===j?v:r))/det(basis)));
assert(co.flat().every(Number.isInteger),"generator index not one");
const rk=(rows,F3)=>{
  for(let k=Math.min(rows.length,4);k>=1;k--)for(const R of subsets(rows.length,k))for(const C of subsets(4,k)){
    const n=det(R.map(i=>C.map(j=>rows[i][j])));assert(Number.isSafeInteger(n),"minor overflow");if(F3?p3(n)!==0:n!==0)return k;
  }return 0;
};
const L=co.map((v,i)=>v.every(x=>!p3(x))?i:-1).filter(i=>i>=0);
assert(eq(L,[0,1,2]),"true loop class");
assert(rk([0,1,2,3,7].map(i=>co[i]),false)===4&&rk([4,5,6,8].map(i=>co[i]),true)===4,"advertised bases");
const hist={};
for(let s=0;s<512;s++){
  const a=co.filter((_,j)=>s>>j&1),k=a.length-rk(a,false)-rk(a,true);
  hist[k]=(hist[k]||0)+1;
}
assert(Math.max(...Object.keys(hist).map(Number))===1,"sublist bound");
const dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0);
const repaired=co.map(v=>(dot(v,[0,5,4,0])%9+9)%9);
assert(eq(repaired,[3,6,3,0,5,5,4,0,5]),"nonmatching phases");
assert(rk(co.filter((_,i)=>repaired[i]===0),false)===2,"dependent bad marks");
for(let s=0;s<81;s++){const f=Array.from({length:4},(_,j)=>Math.floor(s/3**j)%3);
  assert(L.every(i=>!p3(dot(f,co[i]))),"live odd triple");
}
assert(co[0].every((x,i)=>x-co[1][i]+co[2][i]===0),"false odd relation");
console.log(JSON.stringify({one_row_translates:checks1,two_row_translates:checks2,three_point:q3,four_point:q4,basis_det:det(basis),sublists:hist,repaired,odd_fails:81}));
