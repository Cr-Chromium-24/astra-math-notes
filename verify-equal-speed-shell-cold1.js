"use strict";
function ok(x,m){if(!x)throw Error(m);}
const t=["110","120","001","101","102","121","111","011","012"];
const rows=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]];
const seq=n=>Array.from({length:n},(_,i)=>i);
const subsets=s=>s.reduce((a,x)=>a.concat(a.map(u=>u.concat(x))),[[]]);
const sig=s=>Array.from(new Set(s)).sort((a,b)=>a-b).join(",");
const sub=(a,b)=>a.filter(x=>!b.includes(x));
let mcount=0,live=0,gram=0,forks={};
for(const R of subsets(seq(9)).filter(x=>x.length<=2)){
  for(const H of [[],...R.filter(x=>x>=2).map(x=>[x])]){
    mcount++;
    const cap=x=>Math.min(2, Number(x>=4)+Number(R.includes(x))+Number(H.includes(x)));
    const pool=rows.map(row=>subsets(row).filter(s=>s.every(x=>cap(x))&&s.reduce((z,x)=>z+cap(x),0)>=2));
    for(const a of pool[0])for(const b of pool[1])for(const c of pool[2])for(const e of pool[3]){
      const s=[a,b,c,e];let yes=true;
      for(const i of [0,1])for(const j of [2,3]){
        let v=sub(s[i],[i]),w=sub(s[j],[j,6+2*(j-2)-i]);
        if(!v.length||(w.length&&(sig(v)!==sig(w)||(v.length===s[i].length&&w.length===s[j].length))))yes=false;
      }
      if(!yes)continue;
      live++;
      if([2,3].some(j=>{const cols=[4,5+2*(j-2),6+2*(j-2)];return !cols.some(x=>R.includes(x))&&sig(a.concat(b,s[j]))===sig(cols);})){gram++;continue;}
      ok(H.length===1&&(H[0]===2||H[0]===3)&&sig(s[H[0]])===sig(H),"wrong dependent slot");
      const o=5-H[0],K=[...new Set([0,1,o].concat(a,b,s[o]))].sort((x,y)=>x-y);
      ok(!K.includes(H[0])&&K.length===6&&K.filter(i=>R.includes(i)).length<=1,"wrong K");
      let key=K.map(i=>t[i]).sort().join(" ");forks[key]=(forks[key]||0)+1;
    }
  }
}
ok(mcount===109&&live===24&&gram===12&&Object.keys(forks).length===2,"census");
const want=["110 120 101 102 011 012","110 120 001 102 121 111"].map(s=>s.split(" ").sort().join(" "));
ok(want.every(k=>forks[k]),"wrong tag types");
const P=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++)if((x||y||z)===1)P.push([x,y,z].join(""));
const incident=(a,b)=>(a[0]*b[0]+a[1]*b[1]+a[2]*b[2])%3===0;
ok(P.length===13&&P.every(x=>P.filter(a=>incident(x,a)).length===4),"plane order");
console.log("Fork census",mcount,live,gram,JSON.stringify(forks));
for(const k of want){
 const K=k.split(" "),tangents=P.filter(l=>K.filter(p=>incident(l,p)).length===1),mins=P.map(p=>Math.min(...P.filter(l=>incident(l,p)).map(l=>K.filter(x=>incident(l,x)).length)));
 ok(mins.every(x=>x===1)&&K.every(x=>tangents.some(l=>incident(l,x))),"line covering");
 console.log("Tags",k,"minima",mins.join(""),"tangent normals",tangents.join(" "));
}
// Discrete sanity tests below are additional checks, not proofs over the continuum.
let tuples=0,uncertified=0;
for(const a of seq(18))for(let b=a;b<18;b++)for(let c=b;c<18;c++){
 const u=[0,a,b,c];tuples++;
 let opt=false;
 for(let k=0;k<36&&!opt;k++){
   const bad=u.map(x=>(2*x+k)%36).filter(x=>x<12||x>24);
   opt=bad.length<=1||(bad.length===2&&bad[0]!==bad[1]);
 }
 const vs=[...new Set(u)];
 const expected=vs.length===2&&vs.every(x=>u.filter(y=>y===x).length===2)&&Math.min(vs[1],18-vs[1])>6;
 ok(!opt===expected,"grid double-double test");
 if(!opt)uncertified++;
}
console.log("Closed-third cuts on 18-grid, normalized sorted triples",tuples,"double-double residuals",uncertified);
for(const a of [1,2])for(const b of [1,2])ok(new Set([-1,1].flatMap(e=>[-1,1].map(f=>(e*a+f*b+6)%3))).size===3,"two private coefficients");
let latticeCases=0;
for(let s=1;s<=90;s++)for(let v=0;v<3;v++){
 const solutions=[0,1,2].filter(q=>s*q%3===v);
 ok(solutions.length===(s%3===0?(v===0?3:0):1),"lattice congruence");
 latticeCases++;
}
console.log("Adjoining relations checked",latticeCases);
let Hcover=0,quad=0,small=0;
const normals=[[1,0],[0,1],[1,1],[1,2]];
const pts=seq(9).map(i=>[Math.floor(i/3),i%3]);
for(const I of subsets(seq(4))){
 if(!I.length)continue;
 for(let assignment=0;assignment<3**I.length;assignment++){
   const ds=I.map((_,i)=>Math.floor(assignment/3**i)%3);
   const hits=pts.map(p=>I.filter((j,i)=>(normals[j][0]*p[0]+normals[j][1]*p[1])%3===ds[i]));
   const covers=hits.every(S=>S.length>0);
   if(I.length<=3){small++;ok(!covers,"three nonparallel affine hyperplanes cover");}
   if(I.length===4){quad++;if(covers){Hcover++;ok(I.every(j=>hits.some(S=>S.length===1&&S[0]===j)),"nonessential singleton");}}
 }
}
console.log("Affine pencil assignments <=3 / four / covers",small,quad,Hcover);
