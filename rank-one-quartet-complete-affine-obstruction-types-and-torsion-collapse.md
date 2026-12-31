# Which actual rank-one quartets can obstruct a scalar six-band extension?

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

## Statement and scope

Let Γ be a finitely generated abelian group of rational rank one with four indexed marks e₁,…,e₄. Assume any three marks generate the entire actual Γ, every mark has nonzero free coordinate, and dim(Γ/3Γ)=1. Orient each mark and offset together so its integer coordinate kᵢ in the primitive free quotient is positive. For four arbitrary phases aᵢ∈ℝ/ℤ, seek an actual character φ:Γ→ℝ/ℤ such that
```
          ||aᵢ+φ(eᵢ)|| ≥ 1/6       for each i.
```
Here ||·|| is distance to the nearest integer. This is the closed band U=[1/6,5/6]; subtracting 1/2 gives precisely the closed near-zero band L=[−1/3,1/3].

**Classification.** Some choice of four offsets makes this infeasible exactly for the following groups and indexed lists, up to the orientations and a permutation:
1. Γ=ℤ with speeds (1,1,1,m), any integer m≥1;
2. Γ=ℤ with speeds (1,1,2,m), m≥2 and m not congruent to 3 modulo 6;
3. Γ≅ℤ⊕ℤ/2, all speeds 1 and exactly two copies each of the two distinct marks of height 1.

In particular, at binary dimension one an obstructing actual group has no torsion at all. All listed families satisfy the any-three-generate hypothesis. The classification asks whether there exist *some abstract offsets* giving failure; it does not assert failure for actual offsets arising from unit geometry.

Application: by `density-five-fullspan-residual-modthree-quartet-or-two-deletion-scalar-structure.md` §3, a hypothetical inclusion-minimum non-W finite planar unit-direction menu of density five with a nonspanning m₃=3 core has a maximal such full flat F of codimension one and density three. The true quotient Γ=G/⟨F⟩ and the four outside marks satisfy exactly the hypotheses above. Extend an audited hereditary-density-three scalar character on F to θ₀ on G by divisibility. With aᵢ=θ₀(eᵢ), a feasible actual quotient character would extend this to a scalar certificate on the whole menu, hence W. Only the three listed configurations can remain in this high branch. Neither the possible physical occurrence of arbitrary obstructing offsets, nor the impossibility of a different core rephasing or W certificate, was proved. The low-m₃ branches, full hereditary-density-five W, and plane six-colorability remain open. The previously audited physical-core inputs and their Wang–Xue dependency are retained; no physical norm hypothesis is required for the abstract result.

### Inherited and external interfaces

Write bₚ=dim Γ/pΓ. If an affine failure exists, b₂≤2; if b₂=2, the only possible group and marks are those in case 3. This is the prior two-prime gap and binary quartet argument in `relative-mthree-two-mixed-crt-deficit-one-and-rankfour-two-surplus-closure.md` §§1,4: its §4 uses only the present actual group and generation hypotheses and an inclusion-minimal affine failure, not unit geometry. Minimality here is automatic: for at most three nonzero speeds, fix a torsion character and vary the free parameter around the circle. Each open unsafe set has measure 1/3. At most three such sets cannot cover: in the only possible equality case their open intersections have measure zero and hence are empty, contradicting connectedness of the circle. Thus every proper sublist is feasible, including on its own subgroup. Translate offsets by 1/2 when invoking the near-zero formulation. Case 3 can really obstruct arbitrary offsets: assign offsets 0,1/2 on one pair and 1/4,3/4 on the other. Torsion only interchanges positions within the antipodal pairs after a common translation. Four open bad arcs of length 1/3 centered a quarter apart cover the circle strictly.

Now b₂=b₃=1, so in a splitting Γ=ℤ⊕T, |T| is prime to 6. Write eᵢ=(kᵢ,uᵢ). The four phases have the form aᵢ+τ(uᵢ)+kᵢt with τ a character of finite T and an independently adjustable t∈ℝ/ℤ. Two literature inputs will be used for **distinct** speeds only:
- D. Alcántara, F. Criado and F. Santos, [Covering radii of 3-zonotopes and the shifted Lonely Runner Conjecture](https://arxiv.org/html/2506.13379v1), Conjecture 1.1 proved for n=4 in Corollary 1.4. For four distinct nonzero speeds with arbitrary starting points there is a time at distance ≥1/5 from the stationary origin for all moving runners. So four mutually distinct positive free speeds here are solved at any fixed τ. This part is a direct application, not a new distinct-speed theorem.
- J. Cslovjecsek, R. D. Malikiosis, M. Naszódi and M. Schymura, [Computing the covering radius of a polytope with an application to lonely runners](https://arxiv.org/abs/2009.12080), §4, Conjecture 4.3 as proved for d=3 (see also Alcántara–Criado–Santos §1). The three-distinct-speed arbitrary-offset guarantee is ≥1/4. For two distinct positive speeds k,l we use the elementary 1/3 bound: with g=gcd(k,l), the actual phases have one primitive row with coefficients l/g and −k/g. The image of [1/3,2/3]² under that row is an interval of length (l+k)/(3g)≥1. Its translate can meet the prescribed target, and the primitive equation suffices since its kernel is exactly the (k,l) circle subtorus by Bezout.

## 1. Literal index of an equal-speed pair

Let a,b have identical positive free coordinate k, and set d=ord(a−b) in T (1 for equality). The subgroup H=⟨a,b⟩ has H∩T=⟨a−b⟩ (the two coefficients must sum to zero), and [Γ:H]=n=k|T|/d. Any triple generates, so the quotient is cyclic and each remaining mark generates it separately. Choose a character safe on the given pair (already possible by measure on the free circle), and fix its restriction to H. The n extensions in its fiber give each remaining mark all n equally spaced roots, at most ceil(n/3) of which are unsafe since the forbidden arc is open of length 1/3. For n=3 or n≥5, 2ceil(n/3)<n, so the two other marks can be solved together. Consequently failure requires
```
    k |T|/ord(a−b) ∈ {1,2,4}
```
for EVERY equal-speed pair. Since |T| is prime to 6, each such difference generates T and k∈{1,2,4}. If T is nontrivial it is therefore cyclic of order h≥5 coprime to 6. Any pair of equal-speed offsets can be brought within distance 1/(2h)≤1/10 by choosing τ.

## 2. Uniform exclusion of every nontrivial T at binary dimension one

**Multiplicity 2+1+1.** Bring the repeated pair within 1/(2h) and replace it by its short-arc midpoint of the same speed. Three distinct midpoint/single speeds attain distance ≥1/4 together at these arbitrary initial phases. Every original therefore attains ≥1/4−1/(4h)≥1/5>1/6.

**2+2.** On all h choices of τ, each of the two pair differences traverses a translate of the uniform h-grid. For either pair at most ceil(h/3) characters leave distance >1/3 (one open arc). As 2ceil(h/3)<h, both pairs can be brought within 1/3 simultaneously. Their midpoints have distinct speeds and can take distance ≥1/3 simultaneously by the two-speed calculation. For each member, subtract at most 1/6; the closed bound holds.

**3+1.** Deleting the singleton shows that the triple speed generates the primitive free quotient, so is 1. Let l≥2 be the other speed. Arrange one pair distance δ≤1/10. Of the three equal-speed positions the smallest gap is ≤δ, hence the largest ≥(1−δ)/2. The open forbidden time arcs have length 1/3 with these gaps between centers (up to reflection). The feasible times of the triple contain a closed interval of length ≥(1−δ)/2−1/3≥7/60. For l≥3 its phase length is ≥21/60>1/3, so not entirely unsafe. For l=2 the two close bad arcs merge to an open arc A of length 1/3+δ. The third unit-speed one is B of length 1/3. The speed-two mark has two closed safe intervals length 1/3 each and two intervening open gaps length 1/6. If A misses either interval, B alone cannot contain that closed interval. If A meets both, it traverses at least one intervening gap in full. The total measure covered by A and B in the two closed intervals is at most (1/3+δ)−1/6+1/3<2/3. Both cases give feasibility.

**All four equal.** Again k=1. Each difference of distinct torsion marks is a generator of ℤ/h. For fixed τ, existence of a safe common translation t is equivalent to some cyclic gap between the four phase positions having length ≥1/3: an open forbidden arc of length 1/3 can be placed in that gap. In a failure every gap is strictly <1/3 for every τ. In particular no two phase positions coincide, as any three have a gap ≥1/3.

Fix any ordered pair of torsion coefficients a,b. Subtract the phase of the first point. Parameterize τ in cyclic steps chosen so that the relative position of b increases by 1/h; this is possible because b−a is a unit mod h. For any other c the corresponding increment is v/h with v=(c−a)/(b−a) mod h. Take two adjacent steps straddling a collision: b's relative coordinate increases from s−1/h to s with 0<s<1/h. If s were zero, a collision would already solve the problem. At the positive step the arc [0,s] contains no other point: if it did, the complementary arc of length 1−s>2/3 would be covered by at most two gaps, impossible. The remaining two points in order belong to (1/3,1/3+s) and (2/3,2/3+s). Indeed the first is <s+1/3 by its previous gap and >1/3 by the two following gaps to 1; the second is >2/3 by the last gap and <s+2/3 by the two gaps from s. Similarly, at the negative step putting u=1/h−s, the consecutive anchored pair is −u,0; the other two positions are in (1/3−u,1/3) and (2/3−u,2/3).

Let j,j′∈{1,2} label the windows of c at the positive and negative steps. Their difference modulo one belongs to
```
              ((j−j′)/3, (j−j′)/3+1/h).
```
When j=j′ this contains no possible increment v/h. For j−j′=1 or −1 the unique possible residues v are respectively ceil(h/3) and ceil(2h/3) modulo h, using 3∤h and strict endpoints. Since each window is singly occupied at each step, the two remaining points take opposite cases. Thus for every ordered pair the coefficient set, normalized by sending a,b to 0,1, is exactly {0,1,ceil(h/3),ceil(2h/3)}. In particular reversing the pair preserves the normalized set; undoing normalization shows that x↦a+b−x preserves the original four-element coefficient set for every pair. With a fixed and b,c distinct from it, the composition of two such reflections is translation by ±(c−b), a generator of ℤ/h. A nonempty invariant set must then be all h≥5 elements, contradiction. No primality of h or assumption about cyclic order across other steps is used. This completes all nontrivial T.

## 3. Necessity for free speeds outside one infinite doublet family

Now Γ=ℤ and any three speeds have gcd one. With at least three equal speeds that speed is necessarily 1 (delete the singleton, if any). For a repeated pair at speed k, §1 gives k∈{1,2,4} and any other speed is coprime to k by three-generation. With x=kt, the repeated pair forbids two open arcs each of length 1/3, leaving a closed interval of length ≥1/6: intersecting arcs have a connected union of length ≤2/3, and disjoint arcs leave two gaps of total length 1/3. Endpoint coincidences are allowed.

When k∈{2,4}, fix any such available x. Another mark of speed l takes all k roots of the phase z=lx+constant on the k preimages of x. To cover all times, each of the two remaining marks must be unsafe at exactly one root for k=2, respectively two roots for k=4, since these are their individual maxima. For k=2 this requires z∈(−1/3,1/3) mod 1. For k=4 it requires z∈(1/3,2/3) (for 0≤z<1, two integers j must satisfy −2/3<z+j<2/3). Thus the entire closed x interval of length at least 1/6 must be sent by this speed l inside one open arc. We get l<4 for k=2 and l<2 for k=4. For k=2 the remaining speeds are 1 or 3, and cannot both be 3 since a repeated speed 3 was excluded by §1. This leaves just (1,1,2,2) and (1,2,2,3). For k=4 it leaves only (1,1,4,4).

For k=1 we may assume the remaining speeds 2≤l≤m, unless there are three ones. With l=m the pair index test allows only l=2 or 4. If 3≤l<m, take a closed interval J of length 1/6 safe for the two ones. The portion safe also for l contains a closed interval of length at least
```
       d_l = min( 2/(3l), (1/6−1/(3l))/2 ).
```
If J meets two distinct open forbidden components of l it contains a full closed safe component between them of length 2/(3l); otherwise deletion of at most one bad open interval of length at most 1/(3l) leaves at most two pieces. If m d_l≥1/3 the last phase cannot stay unsafe throughout that interval. As m>l makes 2m/(3l)>1/3, necessity is m<4l/(l−2). Thus only l=3 with m=4,…,11; l=4 with m=5,6,7; and l=5 with m=6 remain. These twelve plus (1,1,4,4) and (1,2,2,3) are all universally feasible by the exact continuous-offset finite check in §5. They add no failure to the two free families.

## 4. Exact infinite families for the free quotient

For (1,1,2,m), translate the time origin so the safe set of the speed-two runner is I₀∪I₁ with I₀=[0,1/3] and I₁=[1/2,5/6] (modulo one). Write A and B for the two open unit-speed bad arcs, each of length 1/3. For odd multiples m of 3 the two endpoints of I₀ have equal phase under multiplication by m; the two endpoints of I₁ have the antipodal phase. If at least one endpoint of each interval is outside A∪B, these two available times cannot both become unsafe for the last mark, regardless of its initial phase.

If both endpoints of one I are covered by A∪B, each of A and B must meet that I, as no one open arc of length 1/3 contains the two endpoints at circle distance 1/3. If neither meets the other I, the latter is completely available. If just one meets the other I, it traverses a gap of length 1/6, hence takes at most 1/6 from that other I, attached to one of its endpoints. There is a closed available interval of length ≥1/6. Finally if both meet both I, each arc spends at least 1/6 of its length in a gap, and intersects each I in an interval attached to an endpoint: it cannot enter via both ends by the longer complementary arc, nor contain all of I. At least 1/3 in total remains available within the two I. The uncovered portion of each I is a single closed interval, a point, or empty (only endpoint-attached pieces were removed). One has length ≥1/6. This is more than enough for m≥3 to leave its open bad arc at some time. This settles m≡3 (mod 6) without a finite check.

Conversely, let m≥2 not congruent to 3 modulo 6. If m is even, choose one endpoint of each I separated by 1/2; if m is odd and not divisible by 3, choose separation 1/6. After multiplication by m their circle distance d is respectively 0 or 1/6. Put A and B initially over the interiors of I₀ and I₁; shift each by ε to the left or right so that only a small closed piece at its chosen endpoint remains uncovered in that I. For 0<ε<1/6 these arcs do not cross to the other I. The only times safe for the first three marks therefore lie within ε of the two chosen endpoints. Their m-images are contained in an arc of length at most d+2mε<1/3 when 0<ε<(1/3−d)/(2m). Choose the fourth open bad arc to contain this compact set **strictly**. This is an actual covering at some offsets, not just equality at critical endpoints.

Likewise for (1,1,1,m), take the three unit-speed open bad arcs starting at 0, 1/3−ε, 2/3−2ε. They overlap in succession for 0<ε<1/6, and the only available times belong to the closed interval [1−2ε,1] on the circle. Choose 2mε<1/3 to put its entire multiplied image strictly in the last unsafe arc. These arguments establish the *existence* of bad abstract offsets for every listed free speed type, not the failure of every offset. Every listed free speed vector has at least two unit speeds, so any three generate ℤ as required.

## 5. Reproducible finite proof for the 14 exceptional small lists before the final exclusion

We give the finite continuous-parameter reduction in detail; a dense or random scan would not establish the theorem. Write K=(f,g,h,m) in the order used by the verifier (the first three are fixed and the last phase is eliminated exactly). Use the **time of a bad-arc start** uᵢ as the offset coordinate: the bad set is
```
   ⋃_{j=0}^{kᵢ−1} ( uᵢ+j/kᵢ, uᵢ+j/kᵢ+1/(3kᵢ) ) mod 1.
```
The uᵢ range modulo 1/kᵢ and one common translation sets u₁=0. This parametrizes all phase choices. Put L₀=6·lcm(f,g,h,m) and M=3L₀. **Grid lemma:** if there is any choice of all four offsets that strictly covers the circle by these open arcs, there is one with u₂ and u₃ respectively of the form
```
     (3i+s)/M  and  (3j+3−s)/M,       s∈{1,2},
     0≤i<L₀/g, 0≤j<L₀/h,               u₄ still arbitrary.
```
Proof: strict covering is open in the four offsets. Indeed the minimum over the compact circle of the maximum signed distance into the bad phases (1/6−||kᵢt+aᵢ||) is strictly positive for a covering, and small perturbations preserve it. With u₁=0 fixed, choose generic covering u₂,u₃,u₄ so the four fractional parts of L₀uᵢ are distinct. Every endpoint of the i-th mark's bad set has the same fractional part upon multiplication by L₀ because L₀/kᵢ and L₀/(3kᵢ) are integers. On a normalized unit cell choose an increasing homeomorphism fixing 0,1 and sending the two fractional parts belonging to u₂,u₃ to 1/3,2/3 in the same order. Apply it period by period on L₀-scaled time. It commutes with integer translations, preserves the circle and the complete ordered arc diagram, and maps the four systems to valid systems of the same velocities with exactly the claimed u₂,u₃. In particular u₄ need not be rounded or sampled, and failure on a lower-dimensional coincidence stratum cannot evade this check. Equivalently, infeasible offsets have a strictly positive margin; feasible offsets include their limit boundaries by compactness of time and closedness of U.

At each resulting pair of offsets the verifier forms the exact **closed** safe set for the first three marks as a union of closed arcs and any isolated endpoints. It uses integer coordinates in units of 1/M with all endpoints integral. Its membership test uses doubled coordinates to test exact midpoints with no rounding. It sends every resulting closed interval through multiplication by m; if one wraps fully, no fourth offset can obstruct it. Otherwise it splits wrapped arcs at zero and computes the largest circular gap complementary to their union, counting isolated points as degenerate arcs. Some fourth open bad arc of length 1/3 can contain *all* images iff this gap has length **strictly greater than 2/3**; equality is safe. All arithmetic on these finite inputs uses exact small integers (periods divided by speeds or by 3 are exact integers, and lcm values here are ≤198 after multiplication by 6). The fourth arbitrary offset is accounted for by the gap criterion, not rounded.

Here is a standalone JavaScript verifier; run with Node.js. The counts are the numbers of exact grid representatives, two per (i,j), not counts of random samples. The twelve candidates (1,1,l,m) follow from strict (l−2)m<4l in §3; two other lists are appended. All fourteen return no obstruction. Two known strict-cover controls and the analytically safe (1,1,2,3) are checked too.

```js
// Exact continuous-offset classes for four positive integer speeds, U = [1/6,5/6].
function gcd(a,b) { while (b) [a,b]=[b,a%b]; return a; }
function lcm(a,b) { return a/gcd(a,b)*b; }
function mod(a,b) { return (a%b+b)%b; }

function fourthCanCover(K,M,u) {
  const ks=K.slice(0,3), m=K[3], pts=new Set([0,M]);
  for(let i=0;i<3;i++) {
    const k=ks[i], P=M/k;
    for(let j=0;j<k;j++) {
      const a=mod(u[i]+j*P,M);
      pts.add(a); pts.add(mod(a+P/3,M));
    }
  }
  const xs=Array.from(pts).sort((a,b)=>a-b), img=[];
  function tripleSafeDoubled(z) {
    return ks.every((k,i)=>{
      const P=2*M/k, r=mod(z-2*u[i],P);
      return !(r>0 && 3*r<P);
    });
  }
  // Return false if the image already contains the whole circle.
  function addImage(a,b) {
    const d=m*(b-a);
    if(d>=M) return false;
    const v=mod(m*a,M), w=v+d;
    if(w<=M) img.push([v,w]);
    else img.push([v,M],[0,w-M]);
    return true;
  }
  for(let j=0;j+1<xs.length;j++) {
    const a=xs[j], b=xs[j+1];
    if(tripleSafeDoubled(a+b) && !addImage(a,b)) return false;
    if(tripleSafeDoubled(2*a)) addImage(a,a);
  }
  if(img.length===0) throw Error("three open bad sets cannot cover");
  img.sort((a,b)=>a[0]-b[0]);
  const first=img[0][0]; let end=img[0][1], maxGap=0;
  for(let j=1;j<img.length;j++) {
    maxGap=Math.max(maxGap,img[j][0]-end);
    end=Math.max(end,img[j][1]);
  }
  maxGap=Math.max(maxGap,first+M-end);
  return 3*maxGap>2*M;
}
function classify(K) {
  const L=6*K.reduce(lcm), M=3*L;
  let cells=0;
  for(let i=0;i<L/K[1];i++) for(let j=0;j<L/K[2];j++)
    for(let s=1;s<=2;s++) {
      const u=[0,3*i+s,3*j+(3-s)]; cells++;
      if(fourthCanCover(K,M,u)) return {cover:true,cells};
    }
  return {cover:false,cells};
}
const small=[];
for(let l=3;l<=5;l++) for(let m=l+1;(l-2)*m<4*l;m++)
  small.push([1,1,l,m]);
small.push([1,1,4,4],[1,2,2,3]);
const counts=[3456,5400,864,10584,13824,1944,21600,26136,
              7200,2592,14112,12960,288,648];
let total=0;
for(let j=0;j<small.length;j++) {
  const r=classify(small[j]);
  if(r.cover || r.cells!==counts[j]) throw Error(JSON.stringify([small[j],r]));
  console.log(small[j].join(",")+" : "+r.cells+" safe");
  total+=r.cells;
}
if(small.length!==14 || total!==121608) throw Error("bad total");
for(const K of [[1,1,2,2],[1,1,1,5]])
  if(!classify(K).cover) throw Error("missed strict cover");
if(classify([1,1,2,3]).cover) throw Error("false cover");
console.log("14 tables, "+total+" cells, 0 failures; controls passed");
```

Expected output, reproduced by running this code:
```
1,1,3,4 : 3456 safe
1,1,3,5 : 5400 safe
1,1,3,6 : 864 safe
1,1,3,7 : 10584 safe
1,1,3,8 : 13824 safe
1,1,3,9 : 1944 safe
1,1,3,10 : 21600 safe
1,1,3,11 : 26136 safe
1,1,4,5 : 7200 safe
1,1,4,6 : 2592 safe
1,1,4,7 : 14112 safe
1,1,5,6 : 12960 safe
1,1,4,4 : 288 safe
1,2,2,3 : 648 safe
14 tables, 121608 cells, 0 failures; controls passed
```

The strong and weak endpoint distinctions are essential throughout: a time on a scalar band boundary is admissible, equal largest gap 1/3 is admissible when translating all equal runners, and largest mapped gap 2/3 is not enough for a covering by one open bad arc of length 1/3. The finite calculation is a proof only after the alcove reduction above; the all-distinct case, all repeated-speed large-frequency reductions, all torsion exclusions, and the infinite exceptional-family classification have separate analytic proofs. Further progress for the true plane problem needs freedom of scalar-core rephasing or another coloring certificate for these exceptional configurations, not further enumeration over arbitrary distinct speeds.

