// Post-245724 complementary-block census, standalone Node verification.
// Palette bits are lexicographic on increasing triples. A missing block
// is a balanced cut with both parts absent.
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
// A completely absent complementary block is one of the ten 3/3 cuts.
function separating(H){return comb(H,3).some(q=>new Set(V.map(i=>q.map(j=>Boolean(trip[j]&B(i))).join(""))).size===6);}
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter(y=>y!==x)).map(t=>[x,...t])):[[]];
const pi=perms(V).map(p=>T.map(t=>tb[mask(t.map(i=>p[i]))]));
function canonical(F){let A=trip.map((_,i)=>i).filter(i=>F&B(i));return Math.min(...pi.map(p=>A.reduce((s,i)=>s|p[i],0)));}
const stars=pairs.map(e=>all.filter(i=>!(e&trip[i])||!(e&~trip[i])).join(","));
const count=Array(11).fill(0);
for(let k=0;k<=10;k++)for(let H of comb(all,k))if(!separating(H)){
  count[k]++;
  if(k===4 && !stars.includes(H.join(",")))throw Error("not a star");
}
if(count.join(",")!=="1,10,45,60,15,0,0,0,0,0,0" || new Set(stars).size!==15)
  throw Error("star census");
console.log("Nonseparating cut families:",count);
let out={};
for(let k of [5,6]){let stats=[0,0,0,0,0],fams={};for(let d of comb(all,k)){
 let D=d.reduce((s,i)=>s|B(i)|B(19-i),0),U=all.filter(i=>!d.includes(i));
 for(let a of comb(U,13-2*k)){
 let H=U.filter(i=>!a.includes(i)),kill=separating(H);
 for(let r=0;r<B(a.length);r++){
 let F=a.reduce((f,j,i)=>f|B(r&B(i)?19-j:j),D);stats[0]++;let L=roots(F);
 if(!ok(L))continue; stats[1]++; if(!sup(L,false))continue;stats[2]++;if(!sup(L,true))continue;stats[3]++;if(kill)continue;stats[4]++;let key=canonical(F);fams[key]=(fams[key]||0)+1;}}}
out[k]={stats,fams};}
if(JSON.stringify(out)!==JSON.stringify({
  5:{stats:[20160,7920,1440,1440,1440],fams:{81883:360,81885:360,90031:360,90043:360}},
  6:{stats:[1680,1560,1560,120,0],fams:{}}
}))throw Error("13-face census");
console.log(JSON.stringify(out));
