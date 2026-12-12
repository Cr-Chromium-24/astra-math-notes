// Exactly fifteen palettes: necessary-condition census and downset certificates.
// Standalone Node; lexicographic triples, least significant bit first.
"use strict";
const V=[0,1,2,3,4,5], B=i=>1<<i, comb=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(t=>[x,...t]));
const E=comb(V,2),T=comb(V,3),mask=a=>a.reduce((s,x)=>s|B(x),0), eb=new Int32Array(64),tb=new Int32Array(64);
E.forEach((a,i)=>eb[mask(a)]=B(i));T.forEach((a,i)=>tb[mask(a)]=B(i));
const pairs=E.map(mask), trip=T.map(mask), tri=T.map(t=>comb(t,2).reduce((s,e)=>s|eb[mask(e)],0));
const inc=V.map(i=>pairs.reduce((s,e,j)=>s|((e&B(i))?B(j):0),0));
function conn(m,verts){let r=verts&-verts;for(let t=0;t<6;t++){let p=r;for(let i=0;i<E.length;i++)if((m&B(i))&&(pairs[i]&r))r|=pairs[i]&verts;if(p===r)break;}return r===verts;}
function roots(F){let L=V.map(()=>0); for(let i=0;i<20;i++)if(F&B(i))for(let v of T[i])L[v]|=eb[trip[i]^B(v)];return L;}
// Both original rooted-link tests and the two roots after each omission.
function ok(L){return V.every(i=>conn(L[i],63^B(i))&&tri.some(t=>(L[i]&t)===t))&&V.every(g=>V.filter(i=>i!==g&&tri.some((t,k)=>!(trip[k]&B(g))&&(L[i]&t)===t)).length>=2);}
// After omission, a link has four vertices, so nonbipartite iff it contains a triangle.
function sup(L,full){let G=0,N=[];
for(let i=0;i<15;i++){let [a,b]=E[i],J=L[a]&L[b];
 if(inc.some(m=>!(J&~m))||!tri.some(t=>(L[a]&~inc[b]&t)===t)||!tri.some(t=>(L[b]&~inc[a]&t)===t))continue;
 G |= B(i);let e=E.filter((_,j)=>J&B(j));if(e.length===2)N.push([B(i),e[0].reduce((s,u)=>s|e[1].reduce((r,v)=>r|eb[B(u)|B(v)],0),0)]);}
if(full)for(;;){let y=G;for(let [i,H] of N)if(H&~G)G&=~i;if(y===G)break;}
return V.every(i=>conn(G,63^B(i)));}
const all=Array.from({length:10},(_,i)=>i);
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter(y=>y!==x)).map(t=>[x,...t])):[[]];
const pi=perms(V).map(p=>T.map(t=>tb[mask(t.map(i=>p[i]))]));
const representative=new Map();
function canonical(F){
 if(!representative.has(F)){
   const orbit=pi.map(p=>T.reduce((m,_,i)=>F&B(i)?m|p[i]:m,0));
   const a=Math.min(...orbit);
   for(const m of orbit)representative.set(m,a);
 }
 return representative.get(F);
}

const assert=(b,name)=>{if(!b)throw Error(name);};
assert(trip.every((m,i)=>(m^trip[19-i])===63),"complements");
const out = {};
for(let k of [5,6,7]) {
  const stats=[0,0,0,0,0],fams={},counts=stats.map(()=>new Set());
  for(let d of comb(all,k)) {
    let D=d.reduce((s,i)=>s|B(i)|B(19-i),0),U=all.filter(i=>!d.includes(i));
    for(let a of comb(U,15-2*k)) {
      for(let r=0;r<B(a.length);r++) {
        let F=a.reduce((f,j,i)=>f|B(r&B(i)?19-j:j),D);
        stats[0]++;counts[0].add(canonical(F));
        let L=roots(F);
        if(!ok(L))continue;
        stats[1]++;counts[1].add(canonical(F));
        if(!sup(L,false))continue;
        stats[2]++;counts[2].add(canonical(F));
        if(!sup(L,true))continue;
        stats[3]++;counts[3].add(canonical(F));
        if(k+a.length<8)continue;
        stats[4]++;counts[4].add(canonical(F));
        let key=canonical(F);fams[key]=(fams[key]||0)+1;
      }
    }
  }
  out[k]={stats,orbits:counts.map(h=>h.size),fams};
}
const families={...out[5].fams,...out[6].fams,...out[7].fams};
const masks=Object.keys(families).map(Number);
const old=[122751,243703,261103,243583,243519,245739,243695,245687,242687,120831,245691,65535,97279,
           261111,122847,229055,241647,122873,243708,131064,245724];
const covered=F=>pi.some(p=>{
 let R=T.reduce((m,_,i)=>F&B(i)?m|p[i]:m,0);
 return old.some(G=>!(R&~G));
});
const frontier=masks.filter(F=>!covered(F));

assert(JSON.stringify(out)===JSON.stringify({
 5:{stats:[8064,6120,3780,3780,3780],orbits:[24,16,10,10,10],
    fams:{81919:180,90111:360,98047:360,98175:720,122847:360,229055:360,229087:360,243695:360,245691:360,245739:360}},
 6:{stats:[6720,6420,6240,6240,6240],orbits:[16,13,12,12,12],
    fams:{98287:360,98299:360,98301:720,122875:720,122878:360,229103:720,229118:360,241535:360,243709:720,245630:120,245693:720,245742:720}},
 7:{stats:[720,720,720,720,720],orbits:[3,3,3,3,3],fams:{131065:180,229357:180,245725:360}}
}),"census");
console.log("Census",JSON.stringify(out));
// Explicit permutations witnessing membership in the eight old downsets.
const table=[
 [122847,123456,122847,122847],
 [122878,126345,195575,261111],
 [229055,123456,229055,229055],
 [229118,234156,260599,261111],
 [243695,123456,243695,243695],
 [245691,123456,245691,245691],
 [245739,123456,245739,245739],
 [245742,536412,261109,261111]
];
for(const [F,word,R,G] of table){
 const p=[...String(word)].map(s=>Number(s)-1);
 assert(p.length===6&&mask(p)===63,"permutation");
 const image=T.reduce((s,t,i)=>F&B(i)?s|tb[mask(t.map(v=>p[v]))]:s,0);
 assert(old.includes(G)&&R===image&&!(R&~G),"containment");
}
assert(table.map(a=>a[0]).join()===masks.filter(covered).join(),"old table exhaustive");
const six=[122875,229103,243709,245693,131065,229357];
const five=[90111,98175,229087,98287,98301];
const intermediate=frontier.filter(F=>!six.includes(F));
const remaining=intermediate.filter(F=>!five.includes(F));
function report(title,A,num,total){
 const labels=A.reduce((s,F)=>s+families[F],0);
 assert(A.length===num&&labels===total,title);
 console.log(title,num,labels,A.join(","));
}
report("Initial support and matching",masks,25,10740);
report("After 21 old downsets",frontier,17,7500);
report("Also six",intermediate,11,4260);
report("Also five",remaining,6,1740);
assert(remaining.join()==="81919,98047,98299,241535,245630,245725","remaining");
