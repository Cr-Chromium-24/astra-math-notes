# One repeated projective residue of arbitrary multiplicity, or four distinct doubled residues, are harmless in loop-free hereditary mixed surplus three

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Frozen author manuscript, 1 January 2027 (Beijing). We distinguish the number of repeated projective points from their multiplicities. Both conclusions below have no cutoff in the number of actual unit axes or the rational rank.

## 1. Theorem; true rational pivots

Let F be a finite list of signed unit representatives of distinct unoriented Euclidean plane axes, H=⟨F⟩ over Z, r=rank H, V=H/3H, and v(x) its actual reduction. Assume |F|=2r+m, 0≤m≤3, and |X|−a(X)−b(X)≤m for every X⊆F, where a is actual rational rank and b is rank in V. Suppose F has no ternary loops and either

(U) all its indexed projective residues are simple except possibly at ONE projective point R, whose multiplicity is unrestricted; or

(D) every projective residue has multiplicity at most two and at most FOUR distinct points have multiplicity two.

Then there is a genuine χ:V→F₃ whose actual zero marks in F are rationally independent. In (U) with no repeated point one may use (D). Throughout, zero is excluded from projective points; notation such as z in a residue space or as a kernel line stands for the line of v(z) when unambiguous.

Use the reviewed hereditary mixed-surplus matroid partition: apply rational, actual ternary and rank-m uniform matroids. The rank-sum criterion follows from the displayed inequality when |X|≥m and from the uniform term otherwise; total ranks sum to |F|. Thus F=B⊔A, B a true rational basis, A genuinely spanning V with ternary nullity m. Only the existence of such a partition is needed. Write P_y⊆B for the support of the true rational coordinates of y∈A. Each |P_y|≥2 by physical distinctness of unoriented unit axes. For any phase, if its A-zero marks have an invertible rational minor on the live (nonzero phase) B slots, all its true zero marks are independent: project modulo the zero B slots. In particular if a single A mark y is zero and some b∈P_y is live, we win. If b∈P_y and A−y still spans V, the actual exchange B−b+y, A−y+b is eligible. Assume towards contradiction there is no winning phase, for any partition. Note b(X)≤a(X): the true residue map on ⟨X⟩/3⟨X⟩ factors to its image in V.

## 2. Reaching a genuine pencil in A

A minimally infeasible ternary subsystem of A has the classified loop-free types: a complete four-point pencil (all four projective points in a vector plane P), a six-mark rank-three blocker, or a seven-mark rank-four blocker. This is the earlier dual-reviewed loop-free rank-at-most-three dependency-kernel classification, not a classification of rational bases. In the six/seven cases the blocker consumes all three relations; all other A slots are independent modulo its span. If A itself is feasible we win. If a pencil already exists proceed to §3. Otherwise suppose no genuine exchanges ever reach a pencil. Use the signed-coordinate representatives of the classified nonpencil blockers below. For each indicated y∈S, the near-characters nonzero on S−y exist and kill y; they extend nonzero with arbitrary signs to the other A coordinates. Their common annihilator is internal to span v(S). Failure of a one-mark pivot forces every v(b), b∈P_y, into that annihilator. A replacement whose residue now makes a pencil is impossible under our supposition: y is deletable without losing rank so this is a true exchange. Thus the only possible supports use the listed nonproductive residues. All finite facts, including deletion rank and successor near-families, are independently testable in §6.

For S₆=(001,010,100,011,102,220), the six pairs of allowable points, indexed in that order, are
    {001,122}, {010,111}, {100,112}, {011,112}, {102,111}, {110,122}.
Here 110 is the normalization of 220. At least one member of each pair must be a globally repeated point: y already uses the first point, and two B slots are required. In (U) disjoint pairs contradict this immediately. In (D) group rows by the second point w. Each group consists of two distinct marks y,y′ and a common w, with v(y),v(y′),w independent over F₃; the three groups use disjoint projective-point sets. If only one point in a group repeats, it must be w to meet both rows. Both actual marks y,y′ then have supports entirely on the at most two B slots at w. Both supports are nonempty, hence at least one such B slot exists. Their combined rational rank including those slots is at most two, but their residue rank is three. Consequently each group requires at least two repeated points, six distinct repeated points altogether, beyond (D).

For S₇=(0001,0010,0100,0220,1000,1211,1122), the original distinguished slot 1 requires a repeated point in N={0001,0121}. For each ordinary slot j from 2 to 7, apart from its own point, the only nonproductive residues are the two alternatives u in its row below. In (D), at most one B slot can have the own point. In (U), R∈N, so no ordinary own point occurs on B. Since |P_y|≥2, at least one listed alternative is actually available. Exchange with that actual slot. The successor has a distinguished slot whose entire nonproductive set is the displayed pair. The successor still spans, and the free A coordinates outside the four-space keep splitting off. Each successor pair must meet the global repeated-point set. We do not assert that both choices of u are available.

    ordinary slot : u → (successor distinguished slot; nonproductive pair)
    2 : 0102 → (4; 0110,0012) ; 0112 → (3; 0100,0011)
    3 : 0011 → (4; 0110,0101) ; 0111 → (2; 0010,0102)
    4 : 0012 → (3; 0100,0111) ; 0101 → (2; 0010,0112)
    5 : 1120 → (6; 1211,1001) ; 1210 → (7; 1122,1002)
    6 : 1001 → (7; 1122,1212) ; 1121 → (5; 1000,1210)
    7 : 1002 → (6; 1211,1121) ; 1212 → (5; 1000,1120)

Return separately to the original partition for each row. On the left (rows 2–4) a repeat must hit each of the three row unions (each union is of the two possible successor pairs). Those three unions have empty common intersection, so at least TWO distinct left-side points repeat. Similarly at least TWO right-side points repeat (rows 5–7). The left-side total union, right-side total union, and original N are mutually disjoint. Thus no such trapped seven-blocker exists under (U) or (D): it would require at least five distinct repeated points. We have reached a genuine four-point pencil in some partition.

## 3. Eliminating nonexceptional pencil partitions, including an unbounded repeated point on the pencil

Let S consist of the four pencil marks of P and T=A−S. When m=2, T splits freely off P. For each z∈S the near-family nonzero on A−z has common annihilator line(z), from free choices of sign. In (D) there are at most one B slot there, hence an actual pivot; in (U) use z distinct from R. If m=3 there is exactly one relation among the images of T modulo P. Its k≥1 nonzero coefficients lift to an actual relation with target p∈P. On P the near phase ν kills z and is nonzero elsewhere. By the reviewed single-sign-relation lemma, the near-family has common annihilator contained in line(z) in each of the following circumstances: k≥4 at any target, k=3 if ν(p)≠0, k=2 if ν(p)=0, and k=1 if ν(p)≠0 (p≠0 for k=1 because the marks are loop-free). Indeed the signs solving the relation affinely span the full prescribed-target hyperplane in those cases, and off-relation signs vary freely. For k=1 the single sign just realizes the specified nonzero target. If any such z has at most one B slot on its point, the single-mark pivot wins.

In (D) this eliminates all partitions other than k=3,p=0. In (U), the only additional possible failure is k=2, p≠0, line(p)=R on P: for all other nonexceptional cases there is either a choice among at least three z, or in k=2,p≠0 the unique z=p has at most one B slot. We next remove this extra case globally, using the SAME R after every exchange. In this case the two relation marks q,q′ project nontrivially and parallel modulo P. They are nonparallel in V since p≠0 (the two projective points would otherwise coincide in V, and the unique modulo-P relation would have zero target). Therefore their vector plane Q meets P at line(p), and the three distinct projective points p,q,q′ leave missing point L in Q. The other T marks split off modulo P+Q.

Choose z in the three pencil marks other than p. The near phase that kills z in P and is nonzero on q,q′ must on Q have kernel L, since the common p is live. A compatible phase exists: the two restrictions may be scaled to agree on the common p, and free signs extend. Inside P+Q, of dimension three, this phase has kernel span(z,L); the free signs therefore give this as the near-family's common annihilator. In a failure v(P_z)⊆span(z,L). Since z≠R and z already occurs on A, all these slots have nonzero L coefficient relative to z,L; in particular their residues are outside P.

Fix q. For b∈P_q∩P_z exchange q with b. The retained pencil is genuine and A−q spans. Modulo P the residue of b is a nonzero multiple of the residue of L, hence proportional to that of q′. The other T marks are independent modulo P+Q, so the new relation is precisely a two-term relation with q′. The first paragraph of this section already eliminates its zero target or any target not on R. Hence in the swapped partition its target must lie on p; this implies v(b)∈span(q′,p)=Q, in V itself. Intersect with span(z,L) to obtain v(b)∈L. At most one B slot is on L since L≠R.

For each z≠p use the phase family killing z in P and q in Q, nonzero otherwise on the pencil and on q′, with signs matched on shared p and free signs elsewhere. Its common annihilator is span(z,q). At most one of the three z can have v(P_q) wholly in span(z,q): two of these planes meet only on q, and no B slot can have q's point. (The two different z span P and q∉P.) Select another z and a phase live at b_q∈P_q. All P_z slots are live for this phase because their L coefficients are nonzero and L is live. At least one b_z∈P_z is outside P_q by the preceding common-support restriction and |P_z|≥2. The actual pair of A zeros z,q has nonsingular rational minor on b_z,b_q: the q-coordinate at b_z is zero, and diagonal entries are nonzero. Contradiction. Consequently, in BOTH (U) and (D), every eligible partition retaining a given pencil must, in any claimed global failure, be exceptional with k=3,p=0.

## 4. Exceptional pencils, strengthened exchange rigidity, and live rational minors

In the exceptional case three actual T marks I are a ternary triangle spanning a vector plane Q disjoint from P; let L be its missing fourth projective point. The other T marks are free modulo P⊕Q. For every z∈S, phases with kernel z in P and L in Q keep A−z live. Their common annihilator is span(z,L), by independent signs on P, Q and on each free slot. Failure implies v(P_z)⊆span(z,L).

Fix q∈I, z∈S. We record two genuine exchange restrictions, valid for every b∈P_q:
   (i) If v(b)∈span(z,q), then v(b) lies on q.
   (ii) If b∈P_z, then v(b) lies on L.
Indeed exchange q with b, preserving P and a spanning A (the old T−q is a basis modulo P). By §3 the new partition is again exceptional. Its unique homogeneous triangle uses b and exactly two of the old T−q slots. In particular v(b) projects nontrivially modulo P, with support exactly those two basis coordinates. For (i), its projection would be proportional to that of q, uniquely using I−q. The two old slots are thus I−q, so the new homogeneous relation implies v(b)∈Q in the true residue space, and Q∩span(z,q)=line(q). For (ii), v(b)∈span(z,L) and its nonzero projection is proportional to L. In Q, L also uses exactly the two coordinates I−q (it is distinct from both). Hence again v(b)∈Q, giving only line(L) in that intersection. This reasoning does not equate physical direction coordinates with ternary coordinates.

For prescribed z,q, the phase family with kernels z and q in P and Q respectively and arbitrary free signs has exactly z,q as its A zeros. Its common annihilator is span(z,q), by independent signs. Every P_z slot not at z is live for EVERY member (L is live). Every b∈P_q not at q is live for SOME member by (i). If such a b is also off L, it lies outside P_z by (ii). These observations give two ways of creating a triangular true minor: a live b_z outside P_q and a live b_q in P_q, or a live b_q outside P_z and a live b_z in P_z. Only one of the slots then needs to be outside the other support.

In (U), first suppose R≠L. Choose z≠R and q≠R. No B slot at z or q is available, |P_z|≥2 and at most one B slot is at L. By (ii) there is a b_z outside P_q, always live. By (i) choose a phase live at some b_q∈P_q, giving the minor. If R=L, no B slot occurs at ANY of the original z or q points; all P_z slots are live and each P_q slot can be made live individually. Fix any z,q. If P_z has a slot outside L this slot is outside P_q; if P_q has a slot outside L this slot is outside P_z. Either suffices as above. In the remaining case P_z and P_q are BOTH supported wholly on B slots at L. Every such B slot is live simultaneously. Since z and q are distinct actual unit axes their true rational rows are independent, so some two actual support columns (all live) have nonzero rational determinant. This argument does not bound the number of slots at L. This proves (U).

In (D), first suppose some q∈I is a doubled point. At most three doubled points then remain among the four S points and L combined. If L is not doubled, choose any undoubled z∈S: its ≥2 slots are live and not all at L. If L is doubled, at most two S points double. At most one z can have P_z entirely supported on L: were there two, those two and the at most two B slots at L would have actual rank ≤2 but residue rank three (z₁,z₂,L). Hence again choose an undoubled z having a slot b_z outside L. In both cases b_z is live and outside P_q. Even if q doubles, its own point already occurs on A so at most one B slot can be at q. By |P_q|≥2 and (i) some b_q can be made live, giving the minor.

Finally suppose none of the three I points doubles. At least one q has a support slot off L: otherwise all three actual I marks, together with at least one physical B mark at L, belong to the rational span of the at most two B slots at L. This would physically realize all four projective Q points at rational rank ≤2, impossible. For convenience the rank-gap proof is local: if rank two, two independent residue marks give an actual rational basis of the four-mark group with index prime to three, so all coordinates in that basis lie in Z localized at 3. Orient the remaining two residues as b+c,b−c. From unit norms one obtains the actual inner product of the basis vectors as a rational with denominator prime to 3 (each product of the two coordinates is a 3-adic unit). Their two norm equations reduce to 2+2g=1 and 2−2g=1 modulo three, inconsistent. Thus for the selected q a b_q off L, necessarily not at q, is outside P_z and can be made live for ANY z. Even if z doubles, |P_z|≥2 with at most one B slot at z, hence some b_z is live simultaneously. This gives the other triangular minor. The proof of (D) and of the theorem is complete.

## 5. Implication for the true high-m₃ quartet, and the remaining cases

For the previously classified inclusion-minimal non-W density-five quartet with a maximal nonspanning high-m₃ flat F, only invoke the specific established interface: F has |F|=2r+3, the displayed hereditary ceiling, and H/3H injects into the full group's reduction. Our χ gives central old values on all nonzeros; its zero old marks are rationally independent and support a genuine intrinsic binary character, with zero old winding. When all four true heights are nonzero mod three, extend χ and shift it by the three height phases: some shift has at most one zero outsider, independent of the old zero set by nonzero height. This is full P. The other remaining classified large-speed cases (1,1,1,n≥2) and (1,1,2,n≥4) use the prior zero-old-winding cyclic-lift theorem for W, not an unproved P assertion. In particular no such loop-free flat satisfying (U) or (D) can occur in that minimum. In every eligible loop-free flat of a remaining minimum there must be at least two distinct repeated points; if there is no class of size three or greater, there must be at least FIVE distinct doubled points. Both restrictions supplement the previously proved two disjoint short ternary circuits in a common vector space of dimension ≤3. They are necessary, not sufficient. Two loops, one loop plus a double point, several distinct repeated classes including a triple, or five or more doubled points are not closed here. No claim about the whole plane follows.

## 6. Exact local replay

This JavaScript enumerates only the genuine local ternary rank-three and rank-four models in §2; outside free coordinates were treated analytically. The twelve actual row substitutions are indexed starting at zero in code versus one in the text.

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
console.log('three disjoint six groups of residue rank three; seven tip + two per side; all twelve indexed exchanges passed');
```
