# Zero relative ternary loops, binary rank two: exact finite phase-profile certificate and actual two-torsion rigidity

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Author manuscript, 31 December 2026 Beijing. Continue the already established mixed density-five maximal-core q1 reduction, and the two preceding exact one-/two-ternary-loop rigidity manuscripts (the latter results independent of this proof). Here the final relative quotient has FOUR outside original axes, rational rank one, NO actual relative mod-three zero mark, and true relative binary rank TWO. We obtain an exact classification of the only possible relative group and necessary genuine old half mismatch. The finite step is a complete exact enumeration of a very small PHASE-PROFILE and linear relation system, with reproducible integer-only verifier included, NOT a finite search over directions, ranks, coefficients, angular fields or actual integer lattices. All rational denominators/frequencies remain unbounded in the input to the enumeration; necessary linear equations force the final exact free coefficients. Every equality used is derived from actual zero-winding relations, not presumed converse.

**Result.** Assume an inclusion-minimal density-five non-W D contains a genuine zero-old-winding W maximal nonspanning density-three core F of codimension1 as in previous reduction. If all four relative ternary residues are nonzero and binary residue rank2, then, after orientation and relabeling, every outside actual free coefficient equals1, the four binary types are TWO parallel pairs of distinct nonzero types, and the actual literal quotient Gamma=G/H is Z direct sum Z/2. Each same-binary-type pair DIFFERENCE h belongs to actual H and rational span V_bad of the old genuinely noncentral marks, with
    psi_H(h)-ell(h)=1/2 mod1.
Here ell is their real signed-lift linear functional determined by zero old winding. Thus each such difference has even order class modulo the actual old bad subgroup, and this entire rank2 subcase impossible if old H_bad is 2-saturated IN H. Without that extra hypothesis the obstruction is genuine and not closed. As a supplementary exact certificate, in the rank1 binary residue case it is impossible to have THREE relative binary loops and just one nonzero binary mark (still all relative ternary nonloop). Other rank1 distributions remain open here.

## 1. Actual relative assumptions and necessary equations

We use exactly the earlier dual-reviewed relative reduction: true G=<D> torsionfree, true maximal nonspanning density-three core F containing the original zero-old-winding W phase nucleus, H=<F>, actual Gamma=G/H of rank1, no 3-primary torsion, E=D minus F has four actual marks all with nonzero rational projection. Its true mod3 space Gamma/3Gamma rank1, mod2 rank at most2, here studying first rank2. No assumption quotient finite torsion trivial. Every actual relative ternary residue beta_3(e) nonzero in this case.

Fix an identification of Gamma/torsion with Z. Orient each unit axis separately now so its integer free coefficient k_i satisfies k_i==1 mod3, which is possible because beta_3 nonzero and no3-torsion. This may give NEGATIVE k_i, which is deliberately allowed in the exact proof. Orientation leaves original actual group, central band membership and W parity/relations unchanged (modify coefficients and signed lifts compatibly). All normalized relative ternary columns now the same 1. Free coefficient gcd in absolute values equals1 since E generates the actual quotient. Write u_i=1/k_i, a nonzero rational number, integral at3 and congruent1 modulo3 (i.e. denominator prime to3 and reduction 1). The proof below does not impose any upper bound on k_i or posit equal magnitudes.

Choose a genuine actual zero-old-winding W phase psi_H on H. Old genuine bad marks B_0 have real nearzero lifts r_b∈(-1/3,1/3); zero old winding gives a well-defined Q-linear ell on V_bad=span_Q(B_0), ell(b)=r_b. Extend ell arbitrarily Q-linearly to V_D just for coordinates. On actual H_bad=<B_0> we have psi_H=ell mod1. No scalar or pure order-three assumption on psi_H. If at any extension >=3 of the four outside marks central, at most one outside bad has nonzero rational projection, so every zero-winding relation old, even by old W. Hence no actual extension can have >=3 outside central in the supposed counterexample.

If exactly two new bad i,j, failure W forces an actual odd-coefficient-sum TRUE zero-winding relation among bad with both outside coefficients nonzero; no all-old such relation, or relation with just one nonzero projected coefficient possible. Its free-coordinate equation n_i k_i+n_j k_j=0 gives
    e_i/k_i-e_j/k_j in V_bad,
    (r_i-ell(e_i))*u_i = (r_j-ell(e_j))*u_j.           (1)
For second subtract real ell of the actual relation from the zero-winding sum, cancel all old contributions and eliminate n_i,n_j. These remain necessary if relation's projected coefficients have large integer index. We do NOT assert (1) sufficient for W failure or lift parity.

For actual fixed extension psi, vary by all genuine relative binary and ternary shifts vanishing H. In binary rank2 choose coordinates on Gamma/2Gamma=F2², actual columns v_i in {0,1,2,3} represented by two bits (ordinary binary integer masks). All 4 binary functionals b have evaluations popcount(b & v_i) mod2; all 3 actual ternary shifts are g/3 common to all indexed marks by normalized orientation. Add both actual characters b/2+g/3 (can do so jointly irrespective of quotient torsion; these are each actual characters). This gives 12 actual phase choices preserving H. For rank1 binary we can still use two bits with columns only0,1: duplicate shift states harmless and cover all actual shifts. The code below checks every such state. If any state has at most one new bad => W contradiction. If exactly two, record its necessary equality (1), witnessed by that TRUE bad pair at that genuine shifted phase.

Every initial phase psi(e_i) mod1 belongs to one of twelve EXACT categories:
    p_i even: exactly p_i/12, a multiple of 1/6;
    p_i odd : in the open interval ((p_i-1)/12,(p_i+1)/12).
Take ordinary representative in [0,1); p_i=0 is phase EXACTLY0, and the final odd interval11 is (5/6,1) with no endpoint wrap. The midpoint representative p_i/12 for odd slots is used ONLY to record the central/noncentral states and real lift changes for ALL 12 shifts; this is not approximate arithmetic. Indeed all shifts b/2+g/3 integral multiples1/6, and C endpoints 1/3,2/3 on same even grid. Each whole open interval is mapped to another such interval, with central membership constant and signed bad representative in one fixed connected segment of (-1/3,1/3). At boundaries (even categories) membership counted exactly CLOSED. Thus in state (b,g) compute numerator
    n_i=(p_i+6*(popcount(b&v_i) mod2)+4*g) mod12,
    bad iff n_i<4 or n_i>8,
    representative bad signed numerator rrep_i=n_i if n_i<4; n_i-12 if n_i>8.
Let d_i be actual initial phase minus its p_i/12 representative (0 for even, |d_i|<1/12 for odd). For every state where i is bad its actual signed real lift is rrep_i/12+d_i, with no wrap error because the open intervals and even endpoints exactly partition possible cut values. Set formal constants z_i=12(d_i-ell(e_i))*u_i. Then necessary equality (1) for bad pair i,j in a state becomes
    z_j-z_i = rrep_i*u_i-rrep_j*u_j.                   (2)
Thus across all at-most-2-bad states for a fixed initial profile, actual unknowns z_i (real), u_i (nonzero rationals congruent1 mod3) must solve all these equations. We use ONLY the homogeneous integer equations on u forced by consistency around cycles of the pair graph. This is a weaker necessary test than the actual W problem, so any contradiction here is valid.

For each pair-state edge i->j attach formal row d_ij = rrep_i e_i^* - rrep_j e_j^* in Z^4, where e_i^* is coordinate unit vector; reverse edge has negative. Take any graph spanning forest, assign formal potential P_i in Z^4 with root zero and P_j=P_i+d_ij along forest. For every edge require (P_i+d_ij-P_j) dot u=0. This produces exactly the necessary cycle linear equations (parallel edges included), no false identification of actual relations because (2) known for each edge separately and z cancels. The ordinary rational row-span may then be reduced to canonical primitive integral RREF rows. We discard a row-space if ANY row has only one nonzero entry (forces u_i=0), or has coefficient sum not divisible by3 (since all u_i integral at3 and congruent1, its row equation would be nonzero mod3). These are only NECESSARY tests, not asserted sufficient for an actual admissible phase profile.

Finally EV_i is the set of such surviving row-spaces at PHASE PROFILE WITH p_i=0. For each i, actual free t can make phase i exactly0 because k_i nonzero, while other phases then some of the 12 categories. Therefore u in any hypothetical failure must lie in a row-space kernel from EV_i for each i. Combining one candidate from each by taking their union row-space (then reducing and applying same necessary tests) yields an exact FINITE elimination of some possible patterns. The finiteness is only phase category and binary residue types, not coefficient sizes: u remains an unrestricted rational vector subjected to homogeneous equations. This exact reasoning is fully independent of actual torsion restriction above, valid for each actual initial extension, and checks all mandatory shifts and event choices.

## 2. Exact verification and resulting row-space certificate

In relative binary rank2, up to GL2(F2) relabeling of its three nonzero vectors and permutation of outside marks, the column quadruple has one of SIX forms:
    (0,0,1,2), (0,1,1,2), (0,1,2,3),
    (1,1,1,2), (1,1,2,2), (1,1,2,3).
This exhausts by number of binary zeros and multiplicity partition of nonzero types of rank2. Actual beta residues need not be rationally independent; just canonical field column pattern. The code below uses exact BigInt elimination, no real floating comparisons except trivial exact integer loop bounds and modular array arithmetic on small bounded integers. Signed lifts used in cycles exactly numerator integer; all actual real offsets removed using d_i in (2). RREF is computed by integer row elimination with exact gcd cancellation and primitive row normalization. At each step all surviving row-spaces are deduplicated by canonical primitive rows. Each possible event profile (at most 12^4 overall including multiple event indices) checked explicitly. Combining events uses all Cartesian candidates, pruning only the two proven NECESSARY conditions.

Exact certificate counts, independently checked in the mathematical executor with BigInt operations. For each v pattern, "profileCounts" is the number of surviving profiles at each p_i=0 event before dedup, "eventSpaces" the numbers of distinct remaining row-spaces, "successive" counts after intersecting the four event kernel conditions in index order 0,1,2,3.

    v          profileCounts       eventSpaces        successive
    0,0,1,2    0,0,0,0             0,0,0,0             0,0,0,0
    0,1,1,2    0,0,0,0             0,0,0,0             0,0,0,0
    0,1,2,3    0,6,6,6             0,1,1,1             0,0,0,0
    1,1,1,2    0,0,0,0             0,0,0,0             0,0,0,0
    1,1,2,2    84,84,84,84         6,6,6,6             6,6,2,1
    1,1,2,3    8,8,0,0             2,2,0,0             2,0,0,0

For the unique surviving pattern (1,1,2,2), the unique final primitive RREF row-space has rows
    (1,0,0,-1), (0,1,0,-1), (0,0,1,-1).
Thus u_i all equal, so all k_i equal, and their absolute gcd1 combined with k_i==1 mod3 under chosen normalization forces k_1=k_2=k_3=k_4=1, not -1. In particular all signed coefficients now positive, so the actual group can be coordinatized with all projected free coefficients +1. No arbitrary frequency restriction was made in this enumeration: these exact equalities in unconstrained rational variables force the result. The actual beta2 types are exactly two pairs of distinct nonzero projective types, not necessarily their full relative cosets yet.

As an additional rank-one binary check, run the SAME finite elimination on pattern (0,0,0,1), using the redundant two-bit functional enumerator (the true rank-one evaluations are simply duplicated). Event profileCounts=(0,0,0,162), eventSpaces=(0,0,0,1); the last surviving single row-space has row (1,1,1,0). The absence of ANY event at the first three marks already contradicts ability to freely reach phase0 for every mark. Hence z3=0 and relative binary rank1 with exactly three binary zero columns is impossible. Rank-one binary patterns with two, one, or no zero columns are not excluded by this certificate.

Complete standalone exact JS verifier follows, needing no input, libraries or network. It emits the stated counts and row-space. Functions use BigInt for every row coefficient and primitive normalization. The four-index loops are fully bounded finite profile enumeration, not a search over physical directions/coefficients.

```javascript
const pop=x=>(x&1)+((x>>1)&1);
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
function norm(r){
  let g=r.reduce(gcd,0n);
  if(!g) return r;
  let a=r.map(x=>x/g);
  if(a.find(x=>x)<0n) a=a.map(x=>-x);
  return a;
}
// Primitive integral rescaling of canonical rational RREF.
function basis(M){
  let A=M.filter(r=>r.some(x=>x)).map(r=>norm([...r]));
  let i=0;
  for(let c=0;c<4;c++){
    let j=A.findIndex((r,k)=>k>=i&&r[c]);
    if(j<0) continue;
    [A[i],A[j]]=[A[j],A[i]];
    for(let k=0;k<A.length;k++) if(k!==i&&A[k][c]){
      let g=gcd(A[i][c],A[k][c]);
      let p=A[i][c]/g,q=A[k][c]/g;
      A[k]=norm(A[k].map((x,l)=>p*x-q*A[i][l]));
    }
    i++;
  }
  return A.slice(0,i).map(norm);
}
function eqs(cols,ph){
  let edges=[];
  for(let b=0;b<4;b++) for(let g=0;g<3;g++){
    let bad=[];
    for(let i=0;i<4;i++){
      let n=(ph[i]+6*(pop(cols[i]&b)%2)+4*g)%12;
      if(n<4||n>8) bad.push([i,BigInt(n>8?n-12:n)]);
    }
    if(bad.length<2) return null;
    if(bad.length===2) edges.push(bad);
  }
  let adj=Array.from({length:4},()=>[]);
  for(let [[i,ri],[j,rj]] of edges){
    let d=[0n,0n,0n,0n];
    d[i]=ri; d[j]=-rj;
    adj[i].push([j,d]);
    adj[j].push([i,d.map(x=>-x)]);
  }
  let p=Array(4).fill(null), eq=[];
  for(let i=0;i<4;i++) if(p[i]===null){
    p[i]=[0n,0n,0n,0n]; let Q=[i];
    for(let v of Q) for(let [j,d] of adj[v]){
      let z=p[v].map((x,k)=>x+d[k]);
      if(p[j]===null){p[j]=z;Q.push(j);}
      else {
        let r=z.map((x,k)=>x-p[j][k]);
        if(r.some(x=>x)) eq.push(r);
      }
    }
  }
  return basis(eq);
}
function valid(A){
  return !A.some(r=>r.filter(x=>x).length===1
                    || r.reduce((a,b)=>a+b,0n)%3n!==0n);
}
function key(A){return A.map(r=>r.join(",")).join(";");}
let cases=[];
for(let cols of [[0,0,1,2],[0,1,1,2],[0,1,2,3],
                  [1,1,1,2],[1,1,2,2],[1,1,2,3],
                  [0,0,0,1]]){
  let lst=Array.from({length:4},()=>new Map());
  let profileCounts=[0,0,0,0];
  for(let ph0=0;ph0<12;ph0++)
  for(let ph1=0;ph1<12;ph1++)
  for(let ph2=0;ph2<12;ph2++)
  for(let ph3=0;ph3<12;ph3++){
    let ph=[ph0,ph1,ph2,ph3];
    if(!ph.includes(0)) continue;
    let A=eqs(cols,ph);
    if(A===null||!valid(A)) continue;
    for(let i=0;i<4;i++) if(ph[i]===0){
      lst[i].set(key(A),A); profileCounts[i]++;
    }
  }
  let cur=new Map([["",[]]]), sizes=[];
  for(let i=0;i<4;i++){
    let nxt=new Map();
    for(let A of cur.values()) for(let B of lst[i].values()){
      let C=basis([...A,...B]);
      if(valid(C)) nxt.set(key(C),C);
    }
    cur=nxt; sizes.push(cur.size);
  }
  cases.push({cols,profileCounts,eventSpaces:lst.map(x=>x.size),
              successive:sizes,remaining:[...cur.keys()]});
}
console.log(JSON.stringify(cases,null,2));
```

The exact sixth pattern plus rank1 extra row uses the same actual shift set; for the additional rank1 test one binary bit unused duplicates states, which duplicates equalities harmlessly. The final result is a finite complete necessity certificate, not claiming that any surviving row-space actually has a corresponding physical menu or a valid old phase; many unnecessary candidates deliberately allowed. For remaining pattern we now derive actual quotient and old mismatch.

## 3. Further exact event certificate at all free coefficients equal1

Let v=[1,1,2,2] and true normalized k_i all1 as established. Thus in (2) all u_i=1 exactly. For EVERY initial extension choose free t making phase of mark0 equal0. The exact possible representative profiles are (0,p_1,p_2,p_3) as before. For each, reject any state with <2 bad, record the edges with exactly2 bad. Now the potentials may be ordinary INTEGERS since u_i=1 and equation (2) becomes
    z_j-z_i = rrep_i-rrep_j.
Set graph-root potential P_i=0 and propagate integer differences as in §1. Reject profile if any cycle inconsistent. These checks necessarily hold in the alleged non-W configuration, now no extra mod3 tests required since u fixed1. Exact enumeration of all 12^3 such profiles gives exactly FIFTY-FOUR survivors; for every survivor the unordered recorded edge set is precisely
    {(0,2),(0,3),(1,2),(1,3)}
(the whole cross K_2,2 graph between the two binary types). In each of the two same-type pairs (0,1) and (2,3),
    (p_j-p_i+P_j-P_i) mod12 = 6.                       (3)
These are integral exact assertions with no unknown real signs; because graph connected, potential differences independent of forest root choices. Here P_i are just symbolic numerical consequences from shift-state edge equalities, not redefined phases.

Complete exact independent scalar-potential verifier (bounded integer calculations only):
```javascript
const cols=[1,1,2,2], pop=x=>(x&1)+((x>>1)&1);
let count=0, edgeMasks=new Set, mismatches=new Set, violations=[];
const mod12=x=>((x%12)+12)%12;
for(let a=0;a<12;a++) for(let b=0;b<12;b++)
for(let c=0;c<12;c++){
  let ph=[0,a,b,c],edges=[],adj=Array.from({length:4},()=>[]);
  let ok=true;
  for(let u=0;u<4;u++) for(let g=0;g<3;g++){
    let bad=[];
    for(let i=0;i<4;i++){
      let n=(ph[i]+6*(pop(cols[i]&u)%2)+4*g)%12;
      if(n<4||n>8) bad.push([i,n>8?n-12:n]);
    }
    if(bad.length<2) ok=false;
    if(bad.length===2){
      let [[i,r],[j,s]]=bad;
      edges.push([i,j]);
      adj[i].push([j,r-s]); adj[j].push([i,s-r]);
    }
  }
  if(!ok) continue;
  let pot=Array(4).fill(null);
  for(let i=0;i<4;i++) if(pot[i]===null){
    pot[i]=0; let Q=[i];
    for(let v of Q) for(let [j,d] of adj[v]){
      if(pot[j]===null){pot[j]=pot[v]+d;Q.push(j);}
      else if(pot[j]!==pot[v]+d) ok=false;
    }
  }
  if(!ok) continue;
  count++;
  let E=[...new Set(edges.map(e=>e.join(",")))].sort().join(";");
  edgeMasks.add(E);
  let m1=mod12(ph[1]-ph[0]+pot[1]-pot[0]);
  let m2=mod12(ph[3]-ph[2]+pot[3]-pot[2]);
  mismatches.add(m1+","+m2);
  if(E!=="0,2;0,3;1,2;1,3"||m1!==6||m2!==6)
    violations.push({ph,pot,E,m1,m2});
}
console.log(JSON.stringify({count,edgeMasks:[...edgeMasks],
              mismatches:[...mismatches],violations},null,2));
```
Exact output: count54, edgeMasks=["0,2;0,3;1,2;1,3"], mismatches=["6,6"], violations=[].

We now TRANSLATE these exact category equations to actual group results without losing fractional offsets. For any recorded edge i,j (actual state with exactly two bad), normalized k_i=k_j=1, necessary (1) says e_i-e_j in V_bad and real signed lift difference equals ell(e_i-e_j). Since event graph is full cross connected, all normalized outside vectors are one class modulo V_bad, so ALL differences in V_bad. For cross pair h=e_i-e_j with distinct binary types, its free coordinate zero, beta3(h)=0 (all normalized beta3 equal). At the state giving that bad pair, psi'(h)=ell(h) mod1 by real lift equation; psi' differs from actual unshifted event phase by a binary half and ternary third, the latter vanishing h and former adding0 or1/2. Hence the UNshifted event phase obeys
    psi(h)-ell(h) in {0,1/2} mod1.                    (4)
Because h has zero free coordinate, same assertion holds at the arbitrary extension before its t-to-event. Importantly (4) is forced for EVERY actual extension of fixed psi_H: every such extension produces some event profile, and the complete cross graph always present. We must not mistakenly conclude mismatch exactly0 at the unshifted extension from a shifted equality; the possible half is real here.

Thus the actual finite torsion class of each cross h in Gamma has order<=2, since varying genuine characters on Gamma gives its full cyclic value orbit and it's confined to {0,1/2} after fixed ell. But its relative beta2 residue is NONzero, difference of the two distinct nonzero binary types. It therefore is not in H, so order EXACTLY2. Binary dimension2 with free rank1 implies the finite 2-primary subgroup of Gamma has a single cyclic factor, hence a unique nonzero order-two element tau. All cross differences thus the SAME tau in Gamma. (Their opposite signs same because order2.) Consequently the two indices of each same-type pair have equal actual classes in Gamma, not merely same beta2, and the entire Gamma generated by one with free coefficient1 and the nonzero order-two tau. This literal group is Z direct sum Z/2: the subgroup generated by the infinite-order element is free cyclic, no intersection with the genuine order-two subgroup by free projection, and these generate all actual four outside cosets. Any larger finite torsion is impossible because E generates. This is an actual classification without assuming torsion trivial or taking actual mod2 rank as a substitute for it.

In particular each SAME-type difference h=e_j-e_i belongs to H (the classes equal), and belongs V_bad via cross class. From equations (2) with u_i=1, actual z_i=12(d_i-ell(e_i)) and the propagated integer potentials P_j-P_i=z_j-z_i along edges, since the verified cross graph connected. Therefore
    ell(e_j-e_i)=d_j-d_i -(P_j-P_i)/12.
The actual UNshifted phase of e_j-e_i at the event is (p_j-p_i)/12 +d_j-d_i modulo1. Subtracting gives exactly
    psi_H(h)-ell(h) = (p_j-p_i+P_j-P_i)/12 = 1/2 mod1
by the independently exact check (3). No unknown open-interval d_i remains. This is not inferred merely from same-type residue and does not require comparing physical vectors at equal phases. Both internal pair differences have this actual half mismatch. Since h in H∩V_bad, its class modulo actual H_bad has finite positive order M. On H_bad psi_H=ell mod1 by actual old zero winding, so applying M to mismatch implies M/2 integral: M EVEN. Consequently if H_bad is 2-saturated in H, impossible. Specifically H_bad intersect 2H=2H_bad would imply no 2-torsion in H/H_bad by H torsionfree, and hence no even-order finite class. No assertion it is automatically saturated.

One can also read from the second event certificate that the same-type pair's unshifted phase separation at an event with one member phase0 lies strictly in (1/3,2/3): p_j=5,6,7 in all actual compatible profiles when p_i=0; the paired mismatch (3) and actual group result are the claims made here. The important necessity is true half mismatch, not a numerical spacing estimate.

## 4. Scope and exact independence of the finite steps

This is an EXACT finite-profile proof for the z_relative3=0, binary-rank2 subcase of the final mixed q1 reduction, not an enumeration of physical directions, actual menu orders, free frequencies, old core ranks or lattice indices. The unknown u_i were unrestricted nonzero rationals integral at3 with reduction1, and the exact linear necessary rows FORCE them equal. The p-grid partition is exact for actual phases of ANY denominator or irrational constants because every applied shift is multiple1/6 and central endpoints on the grid, with signed nearzero lifts explicitly preserved. Event profiles p_i=0 are reachable freely for every i by their nonzero actual quotient free coefficients. All shifts are genuine relative field characters preserving H. The two exact tests discard only proven impossible cases, so absence of survivors or forced equation is a mathematical necessity, not an assumption that all survivors realize an actual unit menu. The second profile verifier derives actual cross bad pairs and both internal half mismatches for every compatible event, and then actual quotient torsion is handled by varying ALL extensions. This makes it valid even if hypothetical original G/H had nontrivial prime-to3 torsion.

The rank2 z0 case now reduced to exact (1,1,1,1), actual Gamma=Z⊕Z/2, two binary-type duplicate coset pairs, genuine old even-order mismatch on each paired difference. If old bad group 2-saturated, excluded; the unresolved even-class-old mismatch is not a fabricated obstruction but follows from (1) in exact phases. Additional rank1 beta pattern three binary zeros ruled out; relative binary rank1 z0 with other distributions remains. The one-ternary-loop and two-ternary-loop rigidity earlier manuscripts use their own analytic proofs; their remaining old saturation conditions (and 3-saturated uniform nucleus bypass for two relative loops) are separate. No general W density-five, no scalar-six-band theorem, no ordinary6 converse, and no whole-plane conclusion.

Independent audit requested: verify exact orientations k_i==1 mod3 and necessity u_i reduction1; every true zero-winding pair yields the real equation underlying symbolic potential (including old bad dependency), correct signed numerator and grid boundary classification, canonical integer elimination, pruning only necessary and complete projective type enumeration; independent replay both verifiers and counts; event reachability and intersection of row-spaces forcing k=1; cross-pair mod1 difference under actual shifts (half allowed, do not overclaim exact0 on unshifted event); literal quotient torsion `Z plus Z/2` argument and both true same-type half mismatches transferring integer potentials to actual offsets. Preserve all inherited conditions and the final even-order caveat. No external computations or software beyond the included finite integer certificate.

## Reproducible scripts

The two embedded verifier bodies are also provided separately, unchanged, as [phase-profile RREF enumeration](mixed-relative-qone-zero-ternary-loops-binary-ranktwo-exact-phase-certificate-phase-rref.js) and [54-profile compatibility verification](mixed-relative-qone-zero-ternary-loops-binary-ranktwo-exact-phase-certificate-final-profiles.js). Run each with Node.js; the independent reviews include actual exact replays and alternate certificates. These check the finite phase constraints, not an enumeration of unit direction menus or a full-plane coloring theorem.
