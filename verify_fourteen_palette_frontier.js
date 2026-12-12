// Exactly fourteen palettes: necessary-condition census and downset certificates.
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
function canonical(F){let A=trip.map((_,i)=>i).filter(i=>F&B(i));return Math.min(...pi.map(p=>A.reduce((s,i)=>s|p[i],0)));}

const assert=(b,name)=>{if(!b)throw Error(name);};
assert(trip.every((m,i)=>(m^trip[19-i])===63),"complements");
const out = {};
for(let k of [5,6,7]) {
  const stats=[0,0,0,0,0],fams={};
  for(let d of comb(all,k)) {
    let D=d.reduce((s,i)=>s|B(i)|B(19-i),0),U=all.filter(i=>!d.includes(i));
    for(let a of comb(U,14-2*k)) {
      for(let r=0;r<B(a.length);r++) {
        let F=a.reduce((f,j,i)=>f|B(r&B(i)?19-j:j),D);
        stats[0]++;
        let L=roots(F);
        if(!ok(L))continue;
        stats[1]++;
        if(!sup(L,false))continue;
        stats[2]++;
        if(!sup(L,true))continue;
        stats[3]++;
        if(k+a.length<8)continue;
        stats[4]++;
        let key=canonical(F);fams[key]=(fams[key]||0)+1;
      }
    }
  }
  out[k]={stats,fams};
}
assert(JSON.stringify(out)===JSON.stringify({
 5:{stats:[20160,12060,5040,5040,5040],fams:{81887:720,90047:720,90095:720,90110:360,98043:720,98046:360,98171:720,98174:720}},
 6:{stats:[5040,4680,4680,3240,3240],fams:{98283:360,98285:720,98297:720,98300:360,122873:180,229101:180,241503:180,241534:180,243708:360}},
 7:{stats:[120,120,120,120,0],fams:{}}
}),"census");
const families={...out[5].fams,...out[6].fams};
const masks=Object.keys(families).map(Number);
const older=[
 [90095,123546,106463,122847],
 [90110,126345,187383,261111],
 [98046,234156,260343,261111],
 [98171,132465,220863,229055],
 [98174,216345,195447,261111],
 [98283,213465,195063,261111],
 [98300,563412,261108,261111],
 [122873,123456,122873,122873],
 [243708,123456,243708,243708]
];
for(let [F,map,target,G] of older){
 const p=[...String(map)].map(s=>Number(s)-1);
 assert(p.length===6&&mask(p)===63,"permutation");
 let A=T.reduce((s,t,i)=>F&B(i)?s|tb[mask(t.map(v=>p[v]))]:s,0);
 assert(masks.includes(F)&&A===target&&!(A&~G),"old containment");
}
const old=[122751,243703,261103,243583,243519,245739,243695,245687,242687,120831,245691,65535,97279,
           261111,122847,229055,241647,122873,243708,131064,245724];
const covered=F=>pi.some(p=>{
 let R=T.reduce((m,_,i)=>F&B(i)?m|p[i]:m,0);
 return old.some(G=>!(R&~G));
});
const frontier=masks.filter(F=>!covered(F));
assert(frontier.join(",")==="81887,90047,98043,98285,98297,229101,241503,241534","old frontier");
console.log("Census",JSON.stringify(out));
function report(s,removed,total) {
  let left=frontier.filter(F=>!removed.includes(F));
  assert(left.reduce((n,F)=>n+families[F],0)===total,"labeled total");
  console.log(s,left.length,total,left.join(","));
}
report("After older exclusions",[],4140);
report("Also 229101 and 98285",[229101,98285],3240);
report("Also 98297 only",[229101,98285,98297],2520);
report("Also 241534 only",[229101,98285,241534],3060);
report("With both additional exclusions",[229101,98285,98297,241534],2340);
