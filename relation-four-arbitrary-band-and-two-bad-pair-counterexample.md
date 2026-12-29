# Two auxiliary lemmas: arbitrary rank-four relation menus and a genuine double bad-pair base

Author-level auxiliary results, 29 December 2026. Two independent proof reviews passed: [first](relation-four-arbitrary-band-and-two-bad-pair-counterexample-cold1.md), [second](relation-four-arbitrary-band-and-two-bad-pair-counterexample-cold2.md). Developed with GPT-6.2 Astra Ultra; not peer-reviewed. Neither is asserted to resolve density-three minimal non-GOOD menus.

## 1. Arbitrary generators of relation rank at most four have a six-band character

Let S be a finite family of nonzero vectors in a rational vector space (equivalently a finite list of nonzero elements of a torsion-free finitely generated additive group). Allow arbitrary non-unit vectors. Remove equal/opposite duplicates, which can only decrease relation rank and do not affect a symmetric safe-band requirement. Let N be the resulting size and r rational rank, s=N-r. There is a rational linear homomorphism to Q, followed by clearing denominators, taking all directions to NONZERO integers with at most s+1 distinct absolute values.

Proof by repeatedly collapsing a one-dimensional rational subspace that merges a pair without killing ANY existing generator. If current rational dimension d≥2, choose a rational linear map to Q² such that all finitely many nonzero generators have nonzero image and all pairs that are Q-independent have nonparallel images. Such maps exist: for each generator or independent pair, vanishing of the relevant dot coordinates/determinant is a proper polynomial condition on the map parameters; finitely many such conditions cannot cover rational space (or choose integer maps in an expanding finite box by elementary polynomial root counting). There are at least two distinct image unoriented axes. Choose two consecutive distinct axes in the cyclic angular order modulo π and representatives a,b oriented so the open cone between their images has angle in (0,π) and contains no other represented direction, including sign reversals. The image of a+b is nonzero and its ray strictly interior to that cone, hence its line is not parallel to the image line of any existing generator. Consequently a+b is nonzero and not rationally proportional to any existing generator. Quotient the actual Q-space by Q(a+b). No generator becomes zero (would require proportionality), while a and b become negatives, so after identifying equal/opposite duplicates at least one direction removed. Current rational rank exactly decreases by one. Repeat for d-1 dimensions, retaining every original direction as a nonzero image up to sign. At rank one, at most N-(r-1)=s+1 distinct absolute magnitudes; choose rational basis of the line and clear all generator denominators to integers. Composition is a legitimate additive group homomorphism.

For s≤4 the positive speed count is at most five. Use the classical proven Lonely Runner theorem for at most five MOVING nonzero speeds relative to a stationary runner: there exists real t with each speed*t mod1 in [1/(k+1), k/(k+1)]⊆[1/6,5/6]. Primary external source for k=5 is Bohman, Holzman and Kleitman, *Six Lonely Runners*, Electronic Journal of Combinatorics 8(2) (2001), R3 (abstract explicitly states exactly the five-positive-reals version, https://www.combinatorics.org/ojs/index.php/eljc/article/view/v8i2r3 ; accessible text https://scispace.com/pdf/six-lonely-runners-5asorwj7xu.pdf). The four-speed case also has elementary proof in Bienia–Goddyn–Gvozdjak–Sebő–Tarsi, *Flows, View Obstructions, and the Lonely Runner*, JCT B 72 (1998), https://www.sciencedirect.com/science/article/pii/S0095895697917706 . If desired pad a shorter positive list to five distinct positive integer speeds and apply the five-speed case. The nontrivial LRC theorem is cited as external, not proved here. Composing the rational/integer projection with t multiplication mod1 gives six-band on original additive group. No planar geometric or unit-vector premise is needed. This more general collapse mechanism may help when actual unit directions are aggregated into non-unit pair sums. It is a sufficiently short auxiliary argument and not presented as novel priority over all LRC literature.

## 2. Exact double bad-pair example on the SAME rank-two actual base

Let ω=(-1+i√3)/2 and set
    u=1,
    v=(17+i√35)/18,
    w=3(u-v)=(1-i√35)/6.
All three are unit: norm v²=(289+35)/324=1, norm w²=(1+35)/36=1. Take base menu
    F0={u,v,ωv,ω²v,w}.
Its actual rational rank is 3, with two independent relation rows: v+ωv+ω²v=0; 3u-3v-w=0. Indeed W_B=v Q(i√3) is a rational rank-two plane, and u not in W_B since v not in Q(i√3). Thus rank at least3 and these actual relations give rank≤3. They are also an integral relation basis: in the rational basis (u,v,ωv), the coefficients of an integer relation satisfy m_u+3m_w=0, m_v−m_2−3m_w=0 and m_1−m_2=0, with m_1,m_2 the coefficients of ωv,ω²v. Solving gives exactly the integral span of the two displayed relations. All five axes distinct up to sign (u,w,v in Q(i√35) with different angles; ωv,ω²v not in that field, and distinct from each other since ratio ω). F0 has three-band character by prior actual-rank-two theorem (can also choose phases for v triangle thirds, θ_u=1/2, θ_w=1/2). EVERY three-band character χ of F0 assigns all three oriented v triangle phases equal, either 1/3 or2/3 since their sum integer. Thus 3χ(v)=0, and χ(w)=3χ(u) modulo1. For χ(u),χ(w)∈[1/3,2/3], this forces χ(u)∈[4/9,5/9] strictly inside central band. So any vector h∈H0 differing from u by integer triangle combination with coefficient total divisible3 has χ(h)=χ(u) STRICTLY central for every three-band character. A pair of external actual unit directions summing to h cannot have both central phases, because sum of two central phases maps into closed nearzero arc [-1/3,1/3]. Signs permitted by reorienting.

### First bad pair

Take {−ωu,−ω²u}, summing to u. They are actual unit axes distinct from F0. The full two triangle rational spaces W_A=Q(i√3), W_B=vQ(i√3) intersect solely at zero because nonzero intersection would imply v belongs to the field Q(i√3), impossible from √35/√3 irrational. Thus adding ωu and ω²u to F0 increases rational rank from3 to4, and resulting seven-direction menu has exactly three relations. Both added directions outside span_Q F0; their sum is actual H0 vector u. They form a series pair with coefficients ±1 in every relation, and the only extra relation modulo F0 supported relations is their signed sum=u. Because χ(u) forced strictly central on F0 as above, no three-band extension to both. This is a genuine rank3 bad-three-band menu (it is not known or claimed bad for six colours, and indeed earlier finite direction bounds give six).

### Second DIFFERENT bad pair

Let
    S=u+(ω−1)v
     =(-15-√105)/36 + i(17√3-3√35)/36.
The triangle part (ω−1)v has integer coefficients +1,-1, hence coefficient total zero, so χ(S)=χ(u) forced strictly central for every F0 three-band. Compute
    |S|²=1+3+2Re((ω−1)v)=(21-√105)/18,
strictly between 0 and4. Define
    t=√((4-|S|²)/|S|²)>0,
    b=(S/2)(1+i t),
    c=(S/2)(1-i t).
Then b+c=S and |b|=|c|=1 by construction. They distinct and nonopposite since S nonzero and t>0.

Let K=Q(i√3,i√35)=Q(√105,i√3), whose real subfield is F=Q(√105). The whole original F0 and its first pair are contained in K. I check b,c outside K and thus outside that first enlarged menu's rational span:
    t²=(51+√105)/(21−√105).
If it∈K, since (it)²=−t² is real, write it=A+B i√3 with A,B∈F. Its square has imaginary coefficient 2AB, forcing AB=0, and A² alone cannot be negative at the given real embedding. So t²/3=B² would be a square in F. But its field norm to Q is
    (51²−105)/(9(21²−105))=2496/3024=52/63,
not a square in Q (odd exponent of13 and7). This is impossible. (The square of a field element would have square rational norm.) Since S∈K nonzero, if b∈K or c∈K its defining equation would put it∈K, contradiction. Therefore b,c new distinct actual axes; adding them to F0 increases rational rank exactly one (their sum in span F0, either vector outside), from3 to4. New seven-dir menu again relation rank3 and a genuine series pair with coeff±1. χ(S)=χ(u) forced strictly central, so no three-band extension. The two pair additions are entirely different even in rational space.

This explicit same-base example disproves the naive strategy “a rank-two actual core has at most one pair of distinct external unit axes whose sum in the base group obstructs three-band.” It does not satisfy or disprove global minimal non-GOOD δ3 conditions, and it is not a six-colour counterexample. The global mixed-density/binary residue exchange proof must use its additional assumptions rather than such local uniqueness.
