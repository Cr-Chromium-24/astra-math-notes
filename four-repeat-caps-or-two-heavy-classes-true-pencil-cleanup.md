# Loop-free four-repeat caps and two heavy projective points: true pencil cleanup by live-column rigidity

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Frozen working manuscript, 1 January 2027 (Beijing).

## 1. Two distinct uniform conclusions

Let F be a finite list of signed unit representatives of distinct unoriented Euclidean plane directions, H their actual integer span, r its rank, V=H/3H, and v the true reduction. Let a(X) be the actual rational rank and b(X) the rank of v(X) in V. Assume |F|=2r+m, 0≤m≤3, and |X|−a(X)−b(X)≤m for every X⊆F. Assume no v(x)=0. A repeat is a nonzero projective point in V occupied by at least two actual indices of F; it is heavy if its total multiplicity is at least three. Write R for the set of repeat points. A cap here means just that no three *distinct* points of R lie in the same vector two-space (projective line). We prove the following character theorem, with no rank or multiplicity cutoff:

If |R|≤4 and either (A) at most two points of R are heavy, or (B) R is a cap, there exists a linear character χ:V→F₃ such that the *entire* set of indexed physical marks killed by χ is rationally independent.

In (A) the two heavy points can be arbitrarily large, and the other two repeats may have multiplicity two, with no incidence restriction. In (B) all four multiplicities can be arbitrarily large. For three distinct repeat points the only possibility not excluded is that all three are heavy and collinear. For four, a surviving configuration must contain a collinear triple AND at least three heavy points; the statements do not require that the heavy points themselves constitute that triple. The result is about repeats of residues, not repeated physical unit axes.

Our starting interfaces are the true mixed basis partition and short-blocker/one-sign-relation lemmas in *Hereditary mixed surplus three forces two disjoint short ternary circuits in one three-flat*, the forced pencil under |R|≤4 in *Two repeated projective points of unrestricted multiplicity and mandatory exchanges in ternary blockers*, and the true-unit rank gap in *Physical rational rank gap for ternary blockers and two quartet flats*. We give an independent short Gram check for the specific six-mark rank gap used below. The earlier statement forcing a pencil did not repair its last two-row minor at three or four unrestricted repeats.

Write F=B⊔A, where B is a true rational basis, A spans V, and |A|−r=m. Such partitions exist by the cited rank-sum/matroid partition. Write D_y⊆B for the nonzero rational coordinate support of y∈A. Every |D_y|≥2, since distinct unoriented physical unit axes are never rational multiples. If v(b) is mentioned as a projective point, the line through v(b) is meant. We do not identify rational coordinates with ternary ones. Swapping y with any b∈D_y is a true rational exchange, and preserves eligibility whenever A−y spans V. If χ kills only one mark of A, a nonzero coordinate on a live (χ≠0) column gives full independent zeros; if it kills two, two rationally independent rows after restriction to the live columns give full independent zeros. These tests simply project the actual zero A rows modulo the span of the zero B slots. In particular, in a failure, if one of two such restricted row vectors is nonzero, the other is either zero or a rational multiple of the first, including equality of their sets of live physical columns in the nonzero case. If both full true row supports are live then their independence follows from the distinct unoriented unit axes.

Assume there is global failure, so the same tests fail after every eligible exchange. The cited forced-exchange theorem (the six-blocker requires at least six distinct repeats, seven-blocker at least five) supplies a genuine pencil in an eligible A because |R|≤4. Let P be its vector plane, S its four marked slots, T=A−S. All incidence statements below involving P refer to its four projective points. Under either (A) or (B) there are at most TWO HEAVY points on any projective line, not necessarily at most two repeat points. We will repeatedly distinguish a nonheavy row, which has at most one B slot on its own projective point because the row already occurs in A, from a simple row, which has none.

## 2. Which pencil partitions are possible

For m=2 the T directions split off modulo P. The near phases with kernel z on P, nonzero on all T, have common annihilator line(z); failure forces v(D_z) on this line. Choose any nonheavy z∈S; there are at least two choices. There cannot be enough B slots there. For m<2 a pencil is impossible. For m=3 there is exactly one relation among the images of T modulo P. Denote the number of nonzero coefficients by k and the lifted target in P by p (defined up to the signed presentation). For fixed nonzero functional ν on P with kernel z, the reviewed single-sign-relation lemma supplies a near-family with common annihilator line(z) in these cases: k≥4 at any target, k=3 with ν(p)≠0, k=2 with ν(p)=0, or k=1 with ν(p)≠0. Free signs on all off-relation slots are allowed. For k=1, p≠0 by loop-freeness. For k≥4 or k=3,p≠0 or k=1,p≠0 or k=2,p=0 there are at least three admissible choices among the four z. At most two are heavy. A nonheavy admissible z gives the same support contradiction as before. For k=2,p≠0 the admissible z=line(p) forces at least two B slots at p; thus p must be heavy, not merely repeated. The remaining possibilities are this shared-target k=2 case and k=3,p=0. This argument applies after *every* eligible exchange preserving the pencil.

In the shared case write q,u for the two relation marks. Their actual reductions are nonparallel (the target is nonzero) but parallel modulo P. Their plane Q meets P at p, with four projective points p,q,u,L. Let W=P+Q (dimension three). The other T slots are free modulo W. For any z∈S other than p, the near phases killing z with both q,u live have kernel z on P and L on Q; restrictions match on the shared live p by scaling, and extend with arbitrary nonzero free signs. Their common annihilator is span(z,L). Therefore v(D_z)⊆span(z,L). Likewise a phase family killing z and y, for y=q or u, has respective kernels z and y on P,Q and common annihilator span(z,y). On W each such phase is unique up to sign. Every D_z column away from z is live for every member of that family, since its L coefficient is nonzero.

Here is a useful stronger exchange restriction, on ALL of D_y. Consider any slot b∈D_y whose point is in W. Swapping y with b is eligible since T−y is a basis modulo P. If v(b) lies in P the new lifted relation has k=1,p′≠0 and already succeeds by the preceding argument. Otherwise its projection is proportional to that of the other outsider y′, and the new exceptional relation must be k=2 with nonzero target at a heavy point p′ of P, or it already succeeds. Thus v(b)∈span(y′,p′), and it cannot be y′ itself since that gives zero target. Furthermore no D_y column can be outside W in a failure: such a column is outside D_z and can be made live in the phase killing z,y (free signs/common annihilator); choose z≠p nonheavy, guaranteed since at most two P points are heavy. Then D_z has a live slot and gives a true triangular minor. This justifies using the indicated three-dimensional table for all columns of the two outsider supports, even at unbounded ambient rank.

## 3. A single heavy target on P: a shared physical column space, not a bound on its size

Assume p is the unique heavy point on P; other S points may be double. Then D_y above is supported only at y and L: within Q only p,y,y′,L occur, with p and y′ excluded. Put Z=S−{p}; these three marks are nonheavy. Among q,u let Y consist of the nonheavy ones. Y is nonempty, since otherwise p,q,u would be three heavy collinear points, excluded by either hypothesis. For each y∈Y there is at least one L slot in D_y. For every z∈Z,y∈Y use the phase killing exactly z,y in A. All D_y columns on L are live; those on y are dead. For D_z all off-own columns are live, and at least one exists. If one were off L as well, it would be outside D_y (y∉span(z,L)), giving a triangular minor. Thus also D_z lies wholly on z and L. Every one of these nonheavy rows has a nonzero true coordinate projection to the same block of B columns at L. Failure of the two-zero test at each pair now says their actual projections on this block are rationally proportional, since these are exactly the live restrictions. The bipartite incidence of all z∈Z with all y∈Y is connected. Consequently ALL these nonzero projected vectors are proportional; one does not need to bound the number of physical B columns at L.

Among the five distinct points Z∪{q,u} at least two are simple, as p already uses one of the at most four repeat points. These two simple marks belong to Z∪Y. They have no own-point B coordinates, so their whole physical rows already equal their projections. Proportionality contradicts distinct physical unit axes. This removes every one-heavy-target shared pencil under (A) or (B).

## 4. Two heavy targets on P: a three-space necessary support certificate

Let p,r′ be the two heavy points on P (r′ is a point, not the rank), z₀,z₁ the remaining two P points. Both z rows are nonheavy, but either may be double. By orienting a projective coordinate basis of W (p,r′,q) we may use the following complete table, interchanging the names z₀,z₁ or the outsider names if necessary:
    p=100, r′=010, z₀=110, z₁=120, q=001, u=101, L=102.
For y∈{q,u}, let y′ be the other and M_yi=span(z_i,L)∩span(r′,y′). These are single projective points. Their ordered pairs (i=0,1) are
    M_q=(121,111),       M_u=(011,012).
All four are distinct and outside P and Q. On the z side the near-annihilator gives
    D_zi points in {z_i, L, M_qi, M_ui}.
On the y side the true §2 exchange restriction uses target p or r′ and gives
    D_y points in {y, L, M_y0, M_y1}.
Indeed the two allowed lines are Q and span(r′,y′), with p,r′ and y′ excluded. The two-zero phase with kernels z_i,y kills exactly the own point z_i among its four listed z slots; among the listed y slots exactly y and M_y,1−i die. This crossed index is essential; it follows from span(z_i,y)∩span(r′,y′)={M_y,1−i}. The checker derives all these incidences by arithmetic in F₃³.

We supply a small complete *necessary-condition* enumeration. It is independent of direction count and multiplicity, and does not supply rational slots chosen by fiat. Order the nine possible points as
    (z₀,z₁,q,u,L,M_q0,M_q1,M_u0,M_u1).
The global repeat mask restricted to these nine has at most two bits, since p,r′ are already distinct heavy points. Its heavy submask does not contain either z_i. Under (A) this submask is empty; under (B) the restricted repeat set together with p,r′ must be a cap. Points outside these nine cannot provide a column by the preceding restrictions. For a point at z₀,z₁,q,u, there can be no B slot if simple, at most one if doubled, and unboundedly many if heavy; the original indexed mark is in A. At any other simple point there can be at most one B slot, at a double at most two, and at a heavy point the number may be unbounded. For the sole purpose of testing |D|≥2 we use the upper capacity truncated at 2. A point of unbounded multiplicity is never asserted to have at most two actual columns. The candidate support of each of the four actual rational rows is encoded only by the set of projected points at which at least one physical support column occurs. Its total clipped upper capacity must be at least two; each occupied point must have positive capacity. This forgetful relaxation cannot lose an actual support.

For every i and y discard a candidate quadruple if it violates either test:
* The z live set (after removing z_i) is nonempty, and if the y live set is nonempty then it must be the same SET OF PROJECTIVE TAGS as the z live set. Indeed the two nonzero restricted physical coordinate vectors must be proportional in a failure, hence their physical index supports and therefore their projective tags agree. Only this necessary, weaker comparison of tags is used.
* If both nonzero tag sets equal the respective FULL tag sets, then both entire physical supports are simultaneously live. Actual z_i and y are independent rational vectors, contradiction. Liveness is constant on each tag so this test is valid even at unbounded multiplicity.

The 46 eligible local (repeat,heavy) masks for (A) give no support quadruple even at this stage. The 55 eligible local masks for (B) give exactly ten surviving relaxed quadruples. Counts for (A) and (B) are separate and may overlap. Every one of these ten has, for one y, the union of the three supports of z₀,z₁,y equal as tags to {L,M_y0,M_y1}, ALL THREE TAGS SIMPLE. Thus there is exactly one physical column at each of these three occupied tags, and six actual unit marks (those three B slots and z₀,z₁,y) have rational rank at most three. But their true ternary pattern is the rank-three minimal six-blocker and forces rational rank at least four.

Here is a direct physical check of the last step. The reductions of B_L,B_M0,B_M1 are ternary independent. Orient their representatives so the other three, up to sign, reduce to e₁+e₂,e₁+e₃,e₁+e₂+e₃ in this basis (one choice of base signs on the displayed digits is +,+,+ for q and +,+,− for u). If the actual rank were three, their coordinates in this basis would lie in Z_(3), as their reductions form a basis of the mod-three span of the group generated by the six. More explicitly the intrinsic rank-three group reduces isomorphically onto its 3-dimensional image in V, so this physical basis has index prime to 3. For each extra actual unit vector t the norm equation on the off-diagonal Gram entries has coefficients 2t₁t₂,2t₁t₃,2t₂t₃. The three equations have coefficient matrix invertible modulo three (successive pivots 12,13,23), so actual Gram entries are themselves in Z_(3), despite the possible irrational coordinates of the axis directions in the Euclidean plane. Reducing the norm equations gives g₁₂=g₁₃=1, g₂₃=0 over F₃ and diagonal entries 1. The resulting determinant is −1 mod three, whereas the true Gram matrix of three vectors in the real plane is singular. This is the localized six-mark physical rank gap, not general good reduction of arbitrary Gram matrices. It rules out all final ten configurations. The standalone code in §7 verifies the entire finite support relaxation, not just a selected orbit of surviving support examples.

Together §§2–4 show that under either global hypothesis every eligible partition retaining this same full pencil, if it were to fail, would have to have k=3 with homogeneous target p=0. This quantifier over eligible exchanges is required below.

## 5. Disjoint homogeneous pencil and triangle: proportionality of surviving projections

The three relation slots I form a true ternary triangle in a vector plane Q disjoint from P, with missing projective point L. The other T slots are free modulo P⊕Q. Units are actual axes but P,Q describe only their residues. For z∈S the near-character kernels z on P and L on Q give v(D_z)⊆span(z,L) by independent signs. For q∈I and b∈D_q exchange q with b. Since T−q is a basis modulo P the partition is again eligible. It retains P, so by §§2–4 the new unique relation remains a three-term homogeneous triangle: b projects nontrivially and uses exactly two of the free basis slots T−q modulo P, whose actual signed residues also span v(b) before quotient. If v(b)∈span(z,q), its projection is proportional to q, so those two slots must be I−q and v(b)∈Q; hence it is on q itself. If also b∈D_z, its point in span(z,L) projects to L (nonzero), which also truly uses both remaining slots I−q. The same homogeneous lifting forces v(b)∈Q and hence on L. These are the exact homogeneous exchange rigidity facts; they do not assert all D_q slots lie in the four-space.

Let Z⊆S and Y⊆I consist of ALL their nonheavy marked points. Both sets are nonempty under (A) or (B), since no projective line has three heavy points. For every z∈Z,q∈Y, the two-zero phase with kernels z and q has common annihilator span(z,q). All off-own D_z slots are always live and at least one exists. Each off-own D_q slot can individually be made live because the previous paragraph rules out any other D_q point in that common annihilator. At least one such slot exists as q is nonheavy. If D_q had an off-own slot off L, it would be outside D_z, could be made live, and would give a triangular minor. If D_z had an off-own slot off L, it would be outside D_q, always live and combine with a live off-own D_q slot. Thus for all these nonheavy rows D_z lies on z and L, D_q on q and L; their projections onto the B columns at L are nonzero and CONSTITUTE their live restrictions for every corresponding pair. The complete bipartite failure tests force all such true projections proportionate over Q. Of the seven distinct marked S and I points at least three are simple under |R|≤4. All three belong to Z∪Y; on each such physical row there are no own-point B columns, so in particular two distinct actual rows would be proportional. Impossible. This argument allows arbitrarily many genuine B columns on L. This closes the last pencil and proves the theorem.

## 6. Application and boundaries

For the specific previously classified density-five inclusion-minimal non-W quartet with a maximal nonspanning high-m₃ old flat, use ONLY the established interface: the flat has the displayed hereditary mixed ceiling with m=3 and its actual reduction embeds into that of the full group. Our χ makes the nonzero old residues central, with a rationally independent zero set and hence an intrinsic binary choice there at zero old winding. With all four true heights nonzero mod three, extend and shift by the three height phases, giving at most one zero outsider for some shift; a nonzero height makes that outsider independent of the old zeros. This yields P in that case. In the other previously classified large-speed cases the cited zero-old-winding extension supplies W. The result rules out the specified loop-free old-flat configurations, not all density five and not all plane colorings. With three repeats a possible residue now requires a collinear triple all of whose multiplicities are at least three. With four, it requires both at least three heavy repeat points and a collinear repeat triple; other structural constraints such as the earlier double short circuits still apply. There is no existence claim for the surviving heavy configurations, no general loopful conclusion, and no claim to have determined whether the whole plane is six-colorable.

## 7. Standalone exact support and incidence verification

JavaScript, no packages. Standard output:
    two-heavy-on-pencil mask pairs by hypothesis [at most two heavy; cap] 46,55
    compatible supports before physical gap: 0,10 then rejected: 0,10
    all true-space tables and both minimal six-point forks verified. PASS

```js
'use strict';
// Exact common-target and crossed-target incidence and degree-two support relaxation.
// No external packages. Field elements are 0,1,2, indexed points are projective.
const ok=(x,m)=>{if(!x)throw Error(m)}, pc=m=>{let n=0;while(m){n++;m&=m-1}return n};
const tags=['110','120','001','101','102','121','111','011','012'];
const p='100', r='010', norm=v=>v.map(a=>a*v.find(t=>t)%3).join('');
const line=(a,b)=>{ok(a!==b,'line rank');return [a,b,...[1,2].map(k=>norm([...a].map((x,j)=>(+x+k*(+b[j]))%3)))].sort()};
const meet=(a,b)=>a.filter(x=>b.includes(x));
const eq=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
const kMask=I=>I.reduce((m,i)=>m|(1<<i),0), on=(m,i)=>!!(m&(1<<i)), all=Array.from({length:512},(_,m)=>m);
const plane=[tags[0],tags[1],p,r], Q=[p,tags[2],tags[3],tags[4]];
ok(eq(line(tags[0],tags[1]),plane)&&eq(line(p,tags[2]),Q),'canonical planes');
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const z=tags[i],y=tags[2+j],u=tags[3-j],L=tags[4], M=tags[5+2*j+i], N=tags[5+2*j+1-i];
 ok(eq(meet(line(z,L),line(r,u)),[M])&&eq(meet(line(z,y),line(r,u)),[N]),'cross index');
 ok(eq(line(z,L),[z,L,tags[5+i],tags[7+i]]),'z supports');
 ok(eq(meet(line(z,y),[y,L,M,N]),[y,N]),'y dead');
}
function cap(h){const A=[p,r,...tags.filter((_,i)=>on(h,i))];return A.every((x,i)=>A.every((y,j)=>j<=i||A.filter(t=>line(x,y).includes(t)).length<=2))}
function isBlock(S){for(let n=0;n<27;n++){const v=n.toString(3).padStart(3,'0');if(S.every(t=>[...t].reduce((s,x,j)=>s+(+x)*(+v[j]),0)%3))return false}return true}
for(let j=0;j<2;j++){const S=[tags[0],tags[1],tags[2+j],tags[4],tags[5+2*j],tags[6+2*j]];ok(isBlock(S)&&S.every((t,k)=>!isBlock(S.filter((_,i)=>i!==k))),'rank-three minimal six fork')}
const count=[0,0], pre=[0,0], rejected=[0,0];
for(const m of all.filter(m=>pc(m)<=2))for(const h of all.filter(h=>(h&~m)===0 && !(h&3))){
 // p and r are heavy, the two other pencil rows cannot be heavy.
 // m: additional repeated points among the nine tags. h: those which are heavy.
 const small=(h===0), inCap=cap(m);if(!small&&!inCap)continue;
 if(small)count[0]++;if(inCap)count[1]++;
 // Multiplicity bound for B slots, truncated at 2 FOR THE DEGREE TEST ONLY.
 const c=tags.map((_,i)=>Math.min(2,(i<4?0:1)+(on(m,i)?1:0)+(on(h,i)?1:0)));
 const sz=s=>c.reduce((n,v,i)=>n+(on(s,i)?v:0),0);
 const cand=I=>all.filter(s=>(s&~kMask(I))===0&&sz(s)>=2&&c.every((x,i)=>x||!on(s,i)));
 const D=[[0,4,5,7],[1,4,6,8],[2,4,5,6],[3,4,7,8]].map(cand);
 for(const z0 of D[0])for(const z1 of D[1])for(const q of D[2])for(const u of D[3]){
  const T=[z0,z1,q,u];let possible=true;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    const Z=T[i]&~(1<<i),Y=T[2+j]&~kMask([2+j,5+2*j+1-i]);
    if (!Z || (Y && Z!==Y) || (Y && Z===T[i] && Y===T[j+2]))possible=false;
  }
  if(!possible)continue;
  if(small)pre[0]++;if(inCap)pre[1]++;
  // Six-point physical rank gap: use only if all of L,M0,M1 are globally simple,
  // hence AT MOST ONE genuine B slot each, and all three actually occur.
  let physicalGap=false;
  for(let j=0;j<2;j++){
    const cols=kMask([4,5+2*j,6+2*j]);
    if(!(m&cols) && (T[0]|T[1]|T[2+j])===cols)physicalGap=true;
  }
  if(!physicalGap)throw Error('unexpected surviving relaxation: '+[m,h,...T]);
  if(small)rejected[0]++;if(inCap)rejected[1]++;
 }
}
console.log('two-heavy-on-pencil mask pairs by hypothesis [at most two heavy; cap]',count.join(','));
console.log('compatible supports before physical gap:',pre.join(','),'then rejected:',rejected.join(','));
console.log('all true-space tables and both minimal six-point forks verified. PASS');
```
