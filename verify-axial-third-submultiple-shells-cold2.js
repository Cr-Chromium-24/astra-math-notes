// Independent finite checks for axial shell and equal-height results.
// Run: node verify-axial-third-submultiple-shells-cold2.js
// No packages, source artifacts, or floating point tolerances required.
'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const mod=(a,n)=>((a%n)+n)%n;
const assert=(b,why)=>{if(!b)throw Error(why)};
const report={};

// N=3|B| is the exact modulus for all circle characters with p ternary.
let ax=0, exceptional=0;
for(let B=1;B<=72;B++)for(let A=-72;A<=72;A++){
  if(!A||gcd(Math.abs(A),B)!==1)continue;
  const N=3*B, seen=new Set();
  for(let j=0;j<N;j++)seen.add(mod(A*j,N));
  assert(seen.size===N/gcd(3,Math.abs(A)),'axial order');
  const hit=[...seen].some(x=>3*x>=N&&3*x<=2*N);
  const blocked=B===1&&A%3===0;
  assert(hit!==blocked,'axial centrality');
  exceptional+=+blocked; ax++;
}
report.axial={coprime_signed_pairs:ax,exceptional};

// Actual synchronized positive speed triples up to 24. Signs preserve C and 0.
// The finite sweep is corroboration; the proof itself has no speed bound.
let sync=0;
for(let a=1;a<=24;a++)for(let b=a;b<=24;b++)for(let c=b;c<=24;c++){
  if(gcd(gcd(a,b),c)!==1)continue;
  const h=[a,b,c]; let hit=false;
  for(const v of h)for(let k=0;!hit&&k<3*v;k++){
    const d=3*v, phases=h.map(w=>w*k%d);
    const central=phases.filter(x=>d<=3*x&&3*x<=2*d).length;
    hit=central>=2&&phases.filter(x=>!x).length+central===3;
  }
  assert(hit,'synchronized triple');sync++;
}
report.synchronized_triples=sync;

const tri=[0,1,2], points=[];
for(const x of tri)for(const y of tri)points.push([x,y]);
const words=[];
for(const x of tri)for(const y of tri)for(const z of tri)words.push([x,y,z]);
const dot=(p,q)=>mod(p.reduce((s,x,i)=>s+x*q[i],0),3);
const key=a=>a.join('');
const hyper=words.filter(q=>q.find(x=>x)!==undefined&&q.find(x=>x)===1);
let checks=0, shared=0;
for(const t of hyper.filter(q=>q.every(x=>x)))for(const r of hyper){
  const E=words.filter(x=>!dot(x,t)),J=words.filter(x=>!dot(x,r)),S=new Set();
  for(const e of E)for(const j of J)S.add(key(e.map((v,i)=>(v+j[i])%3)));
  const same=key(r)===key(t);
  assert(S.size===(same?9:27),'sum of evaluation planes');
  if(same)for(let i=0;i<3;i++){
    assert(new Set(J.map(w=>key(w.filter((_,j)=>j!==i)))).size===9,'pair projection');
  }
  shared+=+same;checks++;
}
report.evaluation_planes={projective_pairs:checks,coincident:shared};

// Each oriented pencil is evaluated on its OWN vectors, not just projective tags.
const standard=[[1,0],[0,1],[1,1],[1,2]];let pencil=0, concurrent=0, nonconcurrent=0;
for(let mask=0;mask<16;mask++){
  const slots=standard.map((u,i)=>u.map(x=>x*(mask>>i&1?2:1)%3));
  const ev=points.map(q=>slots.map(u=>dot(q,u)));
  let full=0,seven=0;
  for(let j=0;j<81;j++){
    const r=[0,1,2,3].map(i=>Math.floor(j/3**i)%3);
    const bad=ev.map(v=>v.map((x,i)=>(x+r[i])%3===0));
    const common=bad.some(v=>v.every(x=>x)),cover=bad.filter(v=>v.some(x=>x)).length;
    const isProfile=ev.some(v=>key(v)===key(r));
    assert(common===isProfile,'profile versus concurrence');
    if(common){
      assert(cover===9,'concurrent coverage');
      for(let i=0;i<4;i++)assert(bad.some(v=>v[i]&&v.filter(x=>x).length===1),'lone chosen zero');
      if(r.some(x=>x))assert(r.filter(x=>!x).length===1,'nonzero pencil kernel');
      full++;
    }else{assert(cover===7,'nonconcurrent coverage');seven++}
    pencil++;
  }
  assert(full===9&&seven===72,'pencil distribution');
  concurrent+=full;nonconcurrent+=seven;
}
report.pencils={orientations:16,offsets_checked:pencil,concurrent,nonconcurrent};

// Equal free height: normalize the first intercept to 0, sort the other three.
// Here only the elementary three-central or distinct-bad-pair test is
// classified. Its failure does NOT imply failure of W.
let quads=0,blocked_quads=0;
for(const n of [9,12,15,18,21])for(let a=0;a<n;a++)for(let b=a;b<n;b++)for(let c=b;c<n;c++){
  const q=[0,a,b,c];let ok=false;
  // 3|n: all breakpoints are on the n-grid. Endpoints and midpoints suffice.
  for(let t=0;t<2*n&&!ok;t++){
    const y=q.map(x=>(2*x+t)%(2*n)),bad=y.filter(x=>3*x<2*n||3*x>4*n);
    ok=bad.length<=1||(bad.length===2&&bad[0]!==bad[1]);
  }
  const predicted=a===0&&b===c&&3*Math.min(b,n-b)>n;
  assert(!ok===predicted,'equal-height preliminary obstruction');
  blocked_quads+=+!ok;quads++;
}
report.equal_height_grid={normalized_quartets:quads,elementary_failures:blocked_quads};
console.log(JSON.stringify(report,null,2));
