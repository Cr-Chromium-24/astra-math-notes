# Two repeated projective points of unrestricted multiplicity and mandatory exchanges in ternary blockers

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Frozen research manuscript, 1 January 2027 (Beijing). No bound is placed on the multiplicity of either exceptional projective point, on rational rank, or on the number of actual unit directions. The loop-free assumption in this manuscript is essential to the stated scope.

## 1. Statements and precise inherited interfaces

Let F consist of signed unit vectors representing distinct unoriented axes in the Euclidean plane, H=⟨F⟩ over Z, r=rank H, V=H/3H and v the true reduction map. Let a(Y) be rational rank and b(Y) the rank of v(Y) in V. Suppose |F|=2r+m with 0≤m≤3, and |Y|−a(Y)−b(Y)≤m for EVERY Y⊆F. All v(y) for y∈F are nonzero. Write R for the set of distinct projective points of V at which at least two marks of F occur. A point in R can carry arbitrarily many marks. We prove:

1. If |R|≤2, a genuine linear character χ:V→F₃ makes the full set of actual marks of F on which it vanishes rationally independent.
2. More generally, in a global failure of this character criterion, any six-slot nonpencil blocker from which no true mixed exchanges reach a pencil has at least SIX distinct points of R in its three-space. Any similarly trapped seven-slot blocker has at least FIVE in its four-space. Thus |R|≤4 by itself yields either a winning character or a genuine four-point pencil in an eligible mixed partition. This second statement does not close the final pencil when |R|=3 or 4 and multiplicities are unrestricted.

We use the true matroid partition and short-blocker classification in hereditary-mixed-surplus-three-forces-two-disjoint-short-ternary-circuits-in-one-three-flat.md, the single-sign-relation lemma used there, and the near-character tables for six and seven in single-repeated-point-unbounded-or-four-double-points-loopfree-mixed-surplus-three.md. We separately check every local transition used below. We do not assume that the rational basis is a ternary basis. Phrases such as “point z” in a projective incidence mean the line of v(z); repeated marks are always counted at their actual indices.

Apply matroid partition to the rational, actual ternary and uniform rank-m matroids. For every subset the hypothesis gives the rank-sum criterion (sets smaller than m use the uniform term alone), and the sum of total ranks equals |F|. Thus F=B⊔A where B is an actual rational basis and A spans V with ternary nullity m. For y∈A let D_y be the set of true B slots of its nonzero rational coordinates. Since all unit axes are distinct up to sign, |D_y|≥2. If a phase kills just one mark y on A, it wins when some slot of D_y is live (nonzero under the phase). If it kills two A marks y,z, an invertible rational minor of their rows on live columns wins. Both facts follow by projecting the rational coordinates of the zero rows modulo the span of the zero B slots. If b∈D_y and A−y spans V, exchanging b,y is a genuine rational basis exchange preserving eligibility.

Assume no eligible partition and phase wins. If A is not already phase-feasible, its minimal loop-free blockers are the complete four-point pencil in a plane, a rank-three six-slot blocker, or a rank-four seven-slot blocker by the named classification; for six and seven, the whole nullity three is consumed and the remaining A marks are independent modulo the blocker span. Suppose initially one of these last two blockers is trapped, i.e. no finite sequence of eligible exchanges reaches a pencil. In each displayed state a near-character kills only the chosen mark y within A; arbitrary signs on the free complement force the common annihilator to stay inside the blocker space. Every D_y residue must be in this annihilator, and must not produce a pencil after swapping at that actual slot. For the six and seven rows all these single deletions retain spanning rank. These are necessary support restrictions; the finite replay does not invent or choose rational support coefficients.

## 2. Mandatory exchange closure for the six-blocker

Start from the canonical projective six-set C={001,010,100,011,102,110} up to coordinates; projective points are normalized by first nonzero digit 1. At each state C in the computation below, for each y∈C the nonproductive choices inside the near-annihilator consist precisely of {y,w} with w≠y outside C. This is checked at every generated state by evaluating the full space F₃³ and testing for complete pencils. If y is not repeated in F then B contains no slot at y, hence EVERY slot of D_y is at w. Consequently w is repeated (because |D_y|≥2), and replacing y at one such slot by w is an actual available transition. Thus, writing R₀=R restricted to these thirteen points, whenever y∉R₀ we have both w∈R₀ and the successor C−y+w with the same trapped property and same R₀. If y∈R₀ we impose no transition whatsoever; this relaxation already suffices.

The full abstract transition neighborhood contains 234 six-sets, each with the required two-choice rows and rank-preserving deletions. For each of the 8192 masks R₀ the verifier explores only transitions forced by y∉R₀, rejecting if w∉R₀. The counts of masks remaining, in order |R₀|=0,…,13, are
    0,0,0,0,0,0,7,43,123,195,165,69,13,1.
An actual trapped partition with a mask necessarily realizes every finite path of forced transitions from the initial state, inductively: choose any available actual slot at w; outside free A slots are unchanged, and no assumption is made about rational support at the new state. Thus a trap needs at least six distinct repeated points, irrespective of their multiplicities. Admissible masks are necessary only; the counts do not construct any physical trap.

## 3. The seven-blocker needs two distinct repeat points in each wing, even for unlimited multiplicities

For S=(0001,0010,0100,0220,1000,1211,1122), the distinguished slot has exactly the nonproductive pair N={0001,0121}. Since at least two support slots are required and its own mark is in A, R must intersect N. For every other y its nonproductive options consist of y and two distinct alternative points u₁,u₂ outside S. For each alternative, swapping gives a successor distinguished slot whose entire nonproductive pair must again meet R by the same support count. Denote these two successor pairs by E₁,E₂. For reproducibility the exact pair summaries, normalized, are:
    y=0010: (0102;0110,0012) (0112;0100,0011)
    y=0100: (0011;0110,0101) (0111;0010,0102)
    y=0110: (0012;0100,0111) (0101;0010,0112)
    y=1000: (1120;1211,1001) (1210;1122,1002)
    y=1211: (1001;1122,1212) (1121;1000,1210)
    y=1122: (1002;1211,1121) (1212;1000,1120).

Separate the first three rows and last three rows as the two wings. For each row, R must hit {y}∪E₁∪E₂: if y is not repeated, there is at least one actual alternative in D_y, and its successor supplies the corresponding hit. Treating all three rows in one wing from the original partition, the intersection of these three required sets consists exactly of the three ORIGINAL row points of that wing. The alternative points u are in the wing's union but are not any original row point. The two wing unions and N are mutually disjoint, and the two successor pairs in every single row are disjoint. These are direct checks from the table and are certified below.

If only one repeat in a wing union met its three required sets, it would therefore have to be an original point y₀. In a different row y≠y₀, there is no B slot at y, and neither alternative can have multiplicity above one. So |D_y|≥2 forces BOTH alternative slots to be actually present in D_y. Return to the original partition separately for each of the two eligible exchanges. Both disjoint successor pairs have to meet R, contradicting the single assumed repeat in this wing. Each wing thus needs ≥2 distinct repeated points, in addition to one in N. This proves assertion 2 about trapped blockers. In the rest assume |R|≤2; a winning character or a genuinely present pencil has now been reached.

## 4. Near signs in nonexceptional pencils; the new crossed-target exchange

Write P for the vector plane of the four actual A pencil marks, T for all other A slots. For m=2 T is independent modulo P. For each pencil mark z the near-family killing z and keeping A−z live has annihilator just z, by free signs. Choose a nonrepeated z, which exists, to force a true pivot. A pencil is impossible for m<2. For m=3 the images of T modulo P have exactly one relation. Call k the number of its nonzero coefficients and p its target after lifting to P, with irrelevant simultaneous sign and coefficient choices. For a functional ν on P with kernel z, use the established single-sign lemma: the nonzero signs solving the lifted relation have full affine span of the prescribed target hyperplane for k≥4, for k=3 when ν(p)≠0, for k=2 when ν(p)=0, or for k=1 when ν(p)≠0. In those cases the near-family has common annihilator line(z). For k=1 the single sign just takes its prescribed nonzero value. Other free-coordinate signs vary independently. For k=1 necessarily p≠0 by loop-freeness. Except k=3,p=0 and k=2,p≠0 there are at least three eligible z choices, so one is not repeated and gives a pivot. For k=2,p≠0 the choice z=line(p) already gives a pivot unless its ≥2 distinct B slots are all on this same point; in a failure the pencil point p thus has total multiplicity ≥3. In particular it is in R.

Consider the latter k=2,p≠0 case in any failing partition. Call the two T marks q,u. They are nonzero and parallel modulo P but nonparallel in V because their lifted target is nonzero. Then Q=span(q,u) meets P at p, and the fourth projective point L of Q differs from p,q,u. Other T marks split freely modulo P+Q. For any pencil mark z≠p, the phases nonzero elsewhere in A but killing z have kernel on Q forced to L: both q and u are live and the shared p is live. Conversely, restrictions on P and Q with kernels z and L admit a common scaling on their shared nonzero p, and then extend with arbitrary nonzero free signs. Thus failure forces v(D_z)⊆span(z,L), by the near-common annihilator. Likewise the family with kernels z on P and q on Q kills exactly z,q in A and has common annihilator span(z,q): on the three-space P+Q the compatible nonzero phase is unique up to sign, and outside it signs vary independently. For this family, EVERY D_z slot not at z is live, since its L coefficient is nonzero and L is live. A slot in D_q whose point is outside span(z,q) can be made live for some family member; call q usable at z if there is such a slot.

We will use z nonrepeated. For any b∈D_z∩D_q exchange q with b. Since v(b) in span(z,L) is off P, its projection modulo P is proportional to that of L and u. The old T−q are independent modulo P; after exchange, the new unique relation is still two-term and is precisely between b and u. It cannot have zero target or a target not lying at a repeated pencil point of multiplicity at least three: the preceding single-relation argument would give a winning phase in that partition. Consequently v(b) lies in span(u,p') for some repeated p' on P. The same reasoning holds with q and u interchanged. This is a true rational exchange with true ternary lifting, not a change of coordinates in a formal three-space.

**Case A: p is the only repeated point on P.** The global second repeat, if it exists, can be anywhere off P. Choose q from the two triangle-side marks so it is not repeated; all z≠p are simple. The just-proved intersection rule gives v(D_q∩D_z) on Q∩span(z,L)=L. If D_q has any slot b off L then its point is not q (q is simple); for at most one of the three different z can that point lie in span(z,q), since two such planes meet only on q. Choose another z, so b can be made live and b is outside D_z. All D_z slots are live, yielding a true two-column triangular minor. If instead all D_q slots are on L, they are all live. A D_z slot off L is then automatically outside D_q, giving that minor. If also D_z lies wholly on L, both actual rows z,q are supported entirely on simultaneous live columns. They are independent over Q by distinctness of their actual unit axes, hence have some invertible rational two-column minor there, no matter how many L slots there are. This finishes Case A.

**Case B: two repeated points p,r lie on P.** Now every off-P point is simple, and the two other pencil points z₁,z₂ are simple. Both q,u are simple, as is L. For each z∈{z₁,z₂}, every shared slot in D_z∩D_q has point either L (target p) or
    M(q,z)=span(z,L) ∩ span(u,r)                             (target r).
The latter is exactly one projective point in P+Q: the two planes are distinct because z≠r, and meet in this three-space. This point is outside P since the first plane meets P only at z, the second only at r. It is not L, since u,L span Q but Q does not contain r. In particular at most one actual slot occurs at M(q,z). Interchanging q,u gives M(u,z)=span(z,L)∩span(q,r), which is different from M(q,z): their equality would lie on span(u,r)∩span(q,r)=r, impossible. These incidence statements do not presuppose which shared slots exist.

If q is unusable at some z, then every D_q slot lies in span(z,q). For the other simple z' this makes q usable, because the two annihilator planes intersect only at q and no B slot is at q. Moreover L does not belong to span(z,q), since z≠p=Q∩P. Thus the intersection D_q∩D_z' has at most the one slot at M(q,z'). There are ≥2 slots in D_z', so some is outside D_q; all of them are live for the z',q family. Choose a live q slot by usability. These two columns give a triangular rational minor. The same argument applies if u is ever unusable.

It remains that q and u are both usable at both simple z. Fix one such z. If D_z were contained in both D_q and D_u its slots could occur only at the intersection of {L,M(q,z)} and {L,M(u,z)}, thus only at L. This is impossible because L is simple and |D_z|≥2. Hence for some q-side choice there is a live D_z slot outside that mark's support; usability produces a live column in its support for the same phase. The minor wins. This closes Case B, and proves in any claimed global failure that EVERY eligible partition retaining the pencil must be of exceptional form k=3,p=0. This quantifier is needed for the next exchanges.

## 5. The exceptional partition, without bounds on both multiplicities

In the exceptional case the three involved T marks form a ternary triangle I in a vector plane Q disjoint from P; L is its missing projective point. Indeed T has a unique relation modulo P and its lift is homogeneous, with three nonzero coefficients; every pair of the three is independent modulo P. Other T slots split freely off P⊕Q. Choose z∈P among the four pencil marks and q∈I both nonrepeated: there are four and three candidates respectively and at most two repeated points globally. By the near-family with kernels z on P and L on Q, v(D_z)⊆span(z,L). By simplicity none is at z. Thus every D_z slot is live for every phase with kernels z on P and q on Q, whose common annihilator is span(z,q) by independent signs in the two planes and on the free slots.

For each b∈D_q exchange q with b, retaining a genuine pencil and an eligible mixed partition. By §4 it remains exceptional. The other T−q slots form a basis modulo P, and the replacement v(b) must have exactly two nonzero coordinates on that basis after projection, in the new triangle, with its lifted relation homogeneous. Two implications follow:
(i) If v(b)∈span(z,q), it must be on q. Indeed its projected direction is that of q (nonzero by exceptionality of the new triangle), which uses exactly the two coordinates I−q. The homogeneous relation with those two actual residues then gives v(b)∈Q, hence on q.
(ii) If b∈D_z, then v(b) must be on L. Its projection is that of L, also genuinely using exactly the two coordinates I−q since L is neither of those points. Homogeneity again gives v(b)∈Q, and Q∩span(z,L)=L.

No B slot occurs at the simple point q; by (i) each D_q slot can individually be made live by a phase with kernels z,q. If D_z has a slot off L then by (ii) it lies outside D_q, is always live, and gives a triangular minor with some live D_q slot. If D_q has a slot off L, it lies outside D_z by (ii); make that one live and take any D_z slot. If neither has a slot off L, all of both physical supports are simultaneously live and the rational rows z,q are independent since the physical unit axes are distinct; some true two-column minor is invertible. This does not bound the multiplicity at L. All cases contradict global failure and assertion 1 follows.

## 6. Scope in the specified density-five application

Only in the reviewed inclusion-minimal non-W density-five quartet with eligible maximal nonspanning high-m₃ flat do we use the known interface |F|=2r+3, hereditary ceiling, true H/3H injection into the ambient reduction, and classified outsider-height cases. Our χ makes old nonzero values central and its independent zero marks intrinsically binary with zero old winding. If all four actual outsider heights are nonzero modulo three, extend and shift by the three height phases; one choice leaves at most one zero outsider, independent of the old flat by nonzero height, giving full P. In the other remaining classified large-speed cases (1,1,1,n≥2) or (1,1,2,n≥4) the reviewed zero-old-winding extension gives W, without asserting P. Hence each eligible loop-free flat in a surviving such minimum has at least THREE DISTINCT repeated projective points. The former restriction of at least five double points if all multiplicities are ≤2 remains separate and valid. The trapped-blocker counts of §2–3 are only necessary for failure to reach a pencil; they do not exclude every three- or four-point repeat pattern. No loop case, general density-five theorem, or whole-plane six-color conclusion is proved here.

## 7. Exact finite replay

The following dependency-free JavaScript recomputes the six-state graph with all unchecked choices retained in its construction, explores all mandatory masks, and verifies the two wing tables and elementary crossed-target pencil incidences. For the seven-table rows the array indices are zero-based, unlike the manuscript's ordered list. The analytic pivot proof needs no rational coordinate sampling.

```js
const assert=(v,msg)=>{if(!v)throw Error(msg)};
function atlas(C){
 const d=C[0].length,D=C.map(s=>[...s].map(Number)),V=Array.from({length:3**d},(_,n)=>Array.from({length:d},(_,i)=>Math.floor(n/3**(d-1-i))%3));
 const pt=v=>v.map(u=>u*(v.find(x=>x)||0)%3).join(''), P=V.filter(v=>v.find(x=>x)===1),dot=(x,y)=>x.reduce((s,u,i)=>s+u*y[i],0)%3;
 const line=(a,b)=>[pt(a),pt(b),...[1,2].map(k=>pt(a.map((u,i)=>(u+k*b[i])%3)))].sort();
 const pencil=S=>{const f=new Set(S.map(pt));return S.some(a=>S.some(b=>pt(a)!==pt(b)&&line(a,b).every(u=>f.has(u))))};
 const row=j=>{const T=D.filter((_,i)=>i!==j);assert(new Set(V.map(x=>T.map(a=>dot(x,a)).join(''))).size===3**d,'rank lost');
 const N=V.filter(x=>T.every(a=>dot(x,a)));assert(N.length&&N.every(x=>!dot(x,D[j])),'near');
 return P.filter(b=>N.every(x=>!dot(x,b))&&!pencil([...T,b])).map(pt).sort()};
 return {row,line:(x,y)=>line([...x].map(Number),[...y].map(Number))};
}
const eq=(a,s)=>assert(a.slice().sort().join(' ')===s.split(' ').sort().join(' '),'mismatch '+a+' '+s);
const six='001 010 100 011 102 220'.split(' '),seven='0001 0010 0100 0220 1000 1211 1122'.split(' ');
const h=atlas(six);['001 122','010 111','100 112','011 112','102 111','110 122'].forEach((s,j)=>eq(h.row(j),s));
for(const [u,v,w] of [['001','110','122'],['010','102','111'],['100','011','112']])assert(!h.line(u,v).includes(w),'rank three');
const g=atlas(seven);eq(g.row(0),'0001 0121');
const changes=[
 [1,[[ '0102',3,'0110 0012'],['0112',2,'0100 0011']]],
 [2,[[ '0011',3,'0110 0101'],['0111',1,'0010 0102']]],
 [3,[[ '0012',2,'0100 0111'],['0101',1,'0010 0112']]],
 [4,[[ '1120',5,'1211 1001'],['1210',6,'1122 1002']]],
 [5,[[ '1001',6,'1122 1212'],['1121',4,'1000 1210']]],
 [6,[[ '1002',5,'1211 1121'],['1212',4,'1000 1120']]]];
const unions=[];
for(const [j,opts] of changes){const y=seven[j]==='0220'?'0110':seven[j];eq(g.row(j),[y,...opts.map(t=>t[0])].join(' '));
 const set=new Set();for(const [b,i,pair] of opts){const s=seven.slice();s[j]=b;eq(atlas(s).row(i),pair);pair.split(' ').forEach(p=>set.add(p))}
 unions.push([...set]);}
const left=unions.slice(0,3),right=unions.slice(3);
for(const side of [left,right])assert(!side[0].some(p=>side.every(s=>s.includes(p))),'triple intersection');
const N=g.row(0),L=new Set(left.flat()),R=new Set(right.flat());assert(!N.some(p=>L.has(p)||R.has(p))&&![...L].some(p=>R.has(p)),'disjoint');

for(let i=0;i<2;i++){
 const norm=s=>{let t=[...s].map(Number),c=t.find(u=>u);return t.map(u=>u*c%3).join('')};
 const W=(i?right:left), own=seven.slice(1+i*3,4+i*3).map(norm), large=W.map((x,j)=>new Set([...x,own[j]]));
 const wing=new Set(large.flatMap(s=>[...s]));eq([...large[0]].filter(t=>large.every(s=>s.has(t))),own.join(' '));
 for(let k=0;k<3;k++){
   const j=1+i*3+k,[index,opts]=changes.find(([n])=>n===j);
   assert(opts.every(([u])=>wing.has(u)&&!own.includes(u)),'alternatives lie on same wing but not in original triple');
   assert(!opts[0][2].split(' ').some(x=>opts[1][2].split(' ').includes(x)),'successor pairs disjoint');
 }
 assert(!own.some(x=>!W.flat().includes(x)),'no wing enlargement');
}


let init=six.map(y=>y==="220"?"110":y).sort().join(",");
const m=new Map();const queue=[init];while(queue.length){let a=queue.shift();if(m.has(a)) continue;const c=a.split(",");const curr=atlas(c);const rows=c.map((y,j)=>{const options=curr.row(j);if(options.length!==2||!options.includes(y))throw Error("bad row");const w=options.find(x=>x!==y);const d=c.slice();d[j]=w;const id=d.sort().join(",");if(!m.has(id))queue.push(id);return [y,w,id]});m.set(a,rows)}
const points=[...new Set([...m.values()].flat().map(x=>x[0]))].sort();
const out=[];let sample=null;
for(let bits=0;bits<2**points.length;bits++){const R=new Set(points.filter((s,i)=>(bits>>i)&1));const seen=new Set(), q=[init];let allowed=true;while(q.length&&allowed){const id=q.pop();if(seen.has(id))continue;seen.add(id);for(const [y,w,n] of m.get(id)){if(!R.has(y)){if(!R.has(w)){allowed=false;break}q.push(n)}}}if(allowed){out[R.size]=(out[R.size]||0)+1;if(!sample||R.size<sample.length)sample=[...R]}}
;assert(m.size===234 && points.length===13,'six atlas');
assert(Array.from({length:14},(_,i)=>out[i]||0).join(',')==='0,0,0,0,0,0,7,43,123,195,165,69,13,1','closed masks');
console.log('six: 234 states; 8192 masks; 0 admissible below six distinct repeats. seven: tip and two in each wing.');
{
 const pt=v=>{const t=v.find(x=>x)||0;return v.map(x=>t*x%3).join('')};
 const vec=s=>[...s].map(Number),add=(v,w,k)=>v.map((x,i)=>(x+k*w[i])%3);
 const join=(s,t)=>new Set([s,t,pt(add(vec(s),vec(t),1)),pt(add(vec(s),vec(t),2))]);
 const meet=(s,t)=>[...s].filter(x=>t.has(x));
 const p='100',r='010',q='001',u='101',L='102',P=join(p,r);
 const pair=['110','120'];
 for(const z of pair){
  const Z=join(z,L);const mu=meet(Z,join(u,r)),mq=meet(Z,join(q,r));
  assert(mu.length===1&&mq.length===1&&!P.has(mu[0])&&!P.has(mq[0])&&mu[0]!==mq[0]&&mu[0]!==L&&mq[0]!==L,'crossed target');
  for(const y of [q,u]){assert(!join(z,y).has(L),'unusable excludes shared line');
   assert(meet(join(z,y),join(pair.find(x=>x!==z),y)).join(' ')==y,'two unusable planes');}
 }
 console.log('shared-target three-space: both marked directions and both simple pencil kernels checked');
}

```
