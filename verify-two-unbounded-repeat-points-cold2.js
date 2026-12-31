'use strict';
// Independent geometric replay over F3. Every input point is canonically projectivized.
// Tested with a standard JavaScript runtime, no libraries or randomness.
function test(x,m){if(!x)throw Error(m)}
const arr=s=>[...s].map(Number), digits=(n,d)=>n.toString(3).padStart(d,'0');
const pr=s=>{const a=arr(s),f=a.find(x=>x);return f?a.map(x=>x*f%3).join(''):null};
const tags=(a,b,k)=>arr(a).map((x,j)=>(x+k*(+b[j]))%3).join('');
function space(d){
 const pts=Array.from(new Set(Array.from({length:3**d-1},(_,i)=>pr(digits(i+1,d))))).sort(),n=pts.length;
 const zero=(a,b)=>arr(a).reduce((s,x,i)=>s+x*(+b[i]),0)%3===0;
 const hplanes=pts.map(h=>new Set(pts.filter(p=>zero(h,p))));
 function span2(a,b){test(a!==b,'line with repeated point');return [a,b,pr(tags(a,b,1)),pr(tags(a,b,2))].sort()}
 const lines=[...new Set(pts.flatMap((a,i)=>pts.slice(i+1).map(b=>span2(a,b).join(','))))].map(k=>k.split(','));
 const subset=(c,h)=>c.every(y=>h.has(y)),rankFull=c=>!hplanes.some(h=>subset(c,h));
 const pencil=c=>lines.some(l=>l.every(x=>c.includes(x)));
 function row(c,y){
  const f=c.filter(b=>b!==y);test(f.length===c.length-1&&rankFull(f),'deleted rank');
  const viable=hplanes.filter(h=>f.every(x=>!h.has(x)));
  test(viable.length>0&&viable.every(h=>h.has(y)),'not minimal blocker');
  return pts.filter(z=>viable.every(h=>h.has(z))&&!pencil([...f,z]));
 }
 return {pts,n,hplanes,lines,span2,rankFull,pencil,row};
}
const h=space(3),pop=n=>{let k=0;while(n){n&=n-1;k++}return k},idx=new Map(h.pts.map((x,i)=>[x,1<<i])),bits=c=>c.reduce((m,x)=>m|idx.get(x),0);
const lm=h.lines.map(bits);test(h.n===13&&h.lines.length===13,'plane');
const C0=['001','010','100','011','102','110'],root=bits(C0),states=[],sid=new Map();
// Find all six-point minimal blocking sets by checking incidence against all 13 lines.
// Neither a transition BFS nor the author's list of states is used to generate them.
for(let c=0;c<1<<13;c++){
 if(pop(c)!==6||lm.some(l=>(c&l)===0||(c&l)===l))continue;
 let minimal=true;for(let b=1;b<1<<13;b<<=1)if((c&b)&&!lm.some(l=>(c&l)===b))minimal=false;
 if(minimal){sid.set(c,states.length);states.push(c)}
}
test(states.length===234&&sid.has(root),'state universe');
const edge=states.map(c=>{
 let e=[];for(let y=1;y<1<<13;y<<=1)if(c&y){
  let del=c^y;test(!lm.some(l=>(del&l)===del),'deletion loses rank');
  // Lines that avoid the deletion are exactly the possible zero planes;
  // all support bits must lie on every one. Exclude pencil-producing moves.
  const near=lm.filter(l=>(del&l)===0), K=near.reduce((a,l)=>a&l,(1<<13)-1);
  let ws=[];for(let w=1;w<1<<13;w<<=1)if((K&w)&&!lm.some(l=>((del|w)&l)===l))ws.push(w);
  test(near.length&&ws.length===2&&ws.includes(y),'nonproductive row');
  const w=ws.find(x=>x!==y);test((w&c)===0&&sid.has(del|w),'nonproductive successor');e.push([y,w,sid.get(del|w)]);
 }return e
});
const reach=new Set([sid.get(root)]);for(const s of reach)for(const [y,w,n] of edge[s])reach.add(n);test(reach.size===234,'full abstract neighborhood');
// An allowed forced edge moves one nonrepeat out and one repeat in.
// For fixed global repeat mask, evaluate the DAG backwards by containment depth.
const total=new Array(14).fill(0),good=new Uint8Array(states.length);
for(let R=0;R<(1<<13);R++){
 const layers=Array.from({length:7},()=>[]);for(let s=0;s<states.length;s++)layers[pop(states[s]&R)].push(s);
 good.fill(0);
 for(let z=6;z>=0;z--)for(const s of layers[z]){let ok=true;for(const [y,w,n] of edge[s])if(!(y&R)){
   if(!(w&R)){ok=false;break}test(pop(states[n]&R)===z+1,'mask not acyclic');if(!good[n]){ok=false;break}
  }good[s]=+ok}
 total[pop(R)]+=good[sid.get(root)]
}
const expected='0,0,0,0,0,0,7,43,123,195,165,69,13,1';test(total.join(',')===expected,'mask counts');
console.log('PG(2,3): all '+states.length+' minimal six-sets, 8192 acyclic mask evaluations: '+total.join(','));
// Reconstruct the tip and the two wing components from incidence alone.
const g=space(4),S=['0001','0010','0100','0110','1000','1211','1122'];
function uniqueTip(c){const options=c.map(y=>g.row(c,y));let t=options.map((x,i)=>x.length===2?i:-1).filter(i=>i>=0);test(t.length===1,'not unique tip');return [t[0],options[t[0]],options]}
const [ti,N,rows]=uniqueTip(S);test(ti===0,'tip');
let G=[];for(const y of S.filter((_,j)=>j!==ti)){
 const u=rows[S.indexOf(y)].filter(w=>w!==y);test(rows[S.indexOf(y)].includes(y)&&u.length===2&&u.every(x=>!S.includes(x)),'the two alternatives');
 const h=u.map(w=>uniqueTip(S.map(x=>x===y?w:x)).slice(0,2));
 test(h[0][1].every(x=>!h[1][1].includes(x)),'successor pairs collide');
 G.push({y,u,h,s:new Set([y,...h[0][1],...h[1][1]])});
}
const ref=[
 ['0010','0102','0110','0110,0012'],['0010','0112','0100','0100,0011'],
 ['0100','0011','0110','0110,0101'],['0100','0111','0010','0010,0102'],
 ['0110','0012','0100','0100,0111'],['0110','0101','0010','0010,0112'],
 ['1000','1120','1211','1211,1001'],['1000','1210','1122','1122,1002'],
 ['1211','1001','1122','1122,1212'],['1211','1121','1000','1000,1210'],
 ['1122','1002','1211','1211,1121'],['1122','1212','1000','1000,1120']
];test(N.slice().sort().join(',')==='0001,0121','tip row');
for(const [y,u,t,pair] of ref){const a=G.find(x=>x.y===y),j=a.u.indexOf(u);test(j>=0,'missing branch');const [it,h]=a.h[j];test(S[it]===t&&pair.split(',').sort().join()===h.slice().sort().join(),'successor table')}
const adj=(i,j)=>[...G[i].s].some(x=>G[j].s.has(x)),parts=[];
for(let i=0;i<G.length;i++)if(!parts.some(a=>a.includes(i))){let part=[i];for(const k of part)for(let j=0;j<G.length;j++)if(adj(k,j)&&!part.includes(j))part.push(j);parts.push(part)}
test(parts.length===2&&parts.every(a=>a.length===3),'disjoint wings');
for(const a of parts){const common=[...G[a[0]].s].filter(x=>a.every(k=>G[k].s.has(x))),own=a.map(k=>G[k].y);
 const full=new Set(a.flatMap(k=>[...G[k].s]));test(common.sort().join()===(own.slice().sort().join())&&N.every(x=>!full.has(x)),'wing intersections');
 for(const k of a)test(G[k].u.every(x=>full.has(x)&&!own.includes(x)),'wing alternatives');
}
console.log('PG(3,3): seven tip '+N.join('/')+'; wings '+parts.map(a=>a.map(k=>G[k].y).join('/')).join(' and ')+'; 12 successor tips verified');
// All 2-target configurations in the physical model have these projective incidences.
// Enumerate all *labelled* ordered incidences by projective line and intersection.
const intersect=(a,b)=>a.filter(x=>b.includes(x)),eq=(a,b)=>a.slice().sort().join()===b.slice().sort().join(),nKer=(hp,P,z,Q,q)=>hp.filter(H=>eq(P.filter(x=>H.has(x)),[z])&&eq(Q.filter(x=>H.has(x)),[q]));
let crossed=0;
for(const P of h.lines)for(const Q of h.lines)if(!eq(P,Q)){
 const [p]=intersect(P,Q);for(const r of P.filter(x=>x!==p))for(const q of Q.filter(x=>x!==p))for(const u of Q.filter(x=>x!==p&&x!==q)){
  const [L]=Q.filter(x=>x!==p&&x!==q&&x!==u), Z=P.filter(x=>x!==p&&x!==r);
  for(const z of Z){const z2=Z.find(x=>x!==z),K=h.span2(z,L),D=h.span2(z,q),K2=h.span2(z2,L),D2=h.span2(z2,q);
   const a=intersect(K,h.span2(u,r)),b=intersect(K,h.span2(q,r));
   test(a.length===1&&b.length===1&&!P.includes(a[0])&&!P.includes(b[0])&&!a.includes(L)&&!b.includes(L)&&!eq(a,b),'M points');
   test(eq(intersect(K,Q),[L])&&eq(intersect(D,D2),[q])&&!D.includes(L),'kernel crosses');
   const near=nKer(h.hplanes,P,z,Q,L),both=nKer(h.hplanes,P,z,Q,q);
   test(near.length===1&&both.length===1&&eq([...near[0]],K)&&eq([...both[0]],D),'actual shared-sign phases');
   test(K.filter(x=>x!==z).every(x=>!D.includes(x)),'simple z slots always live');
   test(intersect(D, [L,...intersect(K2,h.span2(u,r))]).length<=1,'unusable bound');crossed++;
  }
 }
}
console.log('all '+crossed+' labelled shared-target configurations, phases and crossed minor incidences verified');
// Independent signs in a direct-sum pencil and a homogeneous triangle. Use a pair of
// disjoint lines in PG(3,3); projective change of basis covers all such pairs.
const P=g.span2('1000','0100'),Q=g.span2('0010','0001');test(!intersect(P,Q).length,'disjoint');
let direct=0;for(const L of Q)for(const q of Q.filter(x=>x!==L))for(const z of P){
 const near=nKer(g.hplanes,P,z,Q,L),both=nKer(g.hplanes,P,z,Q,q);
 const ann=hp=>g.pts.filter(x=>hp.every(H=>H.has(x)));
 test(near.length===2&&both.length===2&&eq(ann(near),g.span2(z,L))&&eq(ann(both),g.span2(z,q)),'direct sum compatible signs');
 test(eq(intersect(Q,g.span2(z,L)),[L])&&eq(intersect(Q,g.span2(z,q)),[q]),'direct sum quotient');
 test(g.span2(z,L).filter(x=>x!==z).every(x=>both.every(H=>!H.has(x))),'all z live');direct++;
}
console.log('all '+direct+' disjoint-pencil phase configurations verified. PASS');
