# A physical length-two bound for universally weak elements of a non-equilateral unit triple, and elimination of every non-equilateral all-thirds three-circuit in five-axis relation-rank-two cores

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Author manuscript, 31 December 2026 Beijing. This is a strict structural extension of the genuine actual rank-two unit-list weak-extension research. The first theorem is a physical inequality in the OPPOSITE direction from the old forced-central length-two theorem: in a genuine non-equilateral rank-one three-axis unit list, an actual element whose phase NEVER lands in the CLOSED central band must have physical norm STRICTLY LESS THAN TWO. This is a statement about all genuine character phases, not coordinate size. It fails for an equilateral triangle, for which entire sublattices can have forced-zero phase. We then use it to eliminate all rank-three genuine five-axis relation-rank-two cores containing a non-equilateral true three-support relation whose actual triple admits an all-thirds phase. No quantitative direction/rank threshold, no simulation, no ordinary-coloring conversion. The remaining low-rank core branches need independent treatment.

## 1. Precise triple theorem and genuine actual group phase model

Let T={v1,v2,v3} be genuine distinct unoriented planar unit axes, of actual rational rank two. Orient each to make its unique primitive actual integer relation positive:
    a1 v1 + a2 v2 + a3 v3 = 0,     ai>0, gcd(ai)=1.
All ai nonzero (an actual relation on ≤2 distinct unit axes is impossible). For every i, ai < sum of the other two: strict physical polygon inequality, since equality in physical triangle inequality forces them collinear, which contradicts distinct axes. If (a1,a2,a3)=(1,1,1) the actual triangle is equilateral (with the chosen signs); we EXCLUDE this case. For all other triples the following holds.

**Theorem A.** Put H_T=<T>_Z, C=[1/3,2/3]⊂R/Z and L^o=(-1/3,1/3) modulo1. If λ∈H_T has χ(λ)∈L^o for EVERY actual χ:H_T→R/Z with χ(vi)∈C for all i, then |λ|<2. Equivalently, any actual element of physical norm at least2 can be centralized in the CLOSED band simultaneously with this non-equilateral triple. No universal claim for arbitrary length-one/full-center or for general rank-one lists with more than three marks.

The actual phase space of T is exactly
    α∈[1/3,2/3]^3, Σ a_i α_i∈Z.
It is not a phase space on a different saturated rational lattice. Indeed H_T is free with presentation by precisely the primitive row a (actual torsionfree rank2). Every point satisfying the row defines a genuine character. Write λ=Σ d_i vi with d_i integers; adding an integer multiple of a leaves its actual expression and phase unchanged. We assume all actual phases of λ avoid C, i.e. fall in L^o. On any connected convex actual slice of the above real box cut by one equation Σ a_i α_i=n∈Z, the lifted numbers Σ d_i α_i lie in one of the disjoint open intervals (j−1/3,j+1/3), j integer. In particular REAL width on that slice is STRICTLY less than 2/3. Endpoints of the original closed central band are allowed throughout; strictness of the target weak band is critical.

## 2. Central hyperplane slices: every case except near-degenerate positive relation with slack one

Put S=Σ a_i. Order the three ratios d_i/a_i; call i maximal, j median, k minimal (ties arbitrary). Subtract the REAL multiple t=d_j/a_j of a for measuring differences across a fixed row slice (this is a real algebra calculation of width and vector λ, NOT an integer change of representation unless we explicitly subtract an integer). Write
    p=d_i−a_i t≥0,    q=a_k t−d_k≥0.
Then actual vector λ=p vi−q vk, hence physical |λ|≤p+q. For any two points on same actual real slice, difference in their lifted d·α phases equals difference of p α_i−q α_k, since the t a·α term constant. This simple dual width observation avoids any enumeration of relation magnitudes.

Write α_l=1/2+s_l, |s_l|≤1/6. If S even, take the actual central slice Σ a_l s_l=0 (Σ a α=S/2 integer). Choose s_i=+1/6, s_k=−1/6 and solve s_j=(a_k−a_i)/(6 a_j); it lies in the box by strict triangle inequality. Likewise opposite signs. Their d·α difference is (p+q)/3. Hence strict weak forcing implies p+q<2, proving Theorem A in all even-S cases.

If S odd choose the genuine slice Σ a_l s_l=1/2 (Σ a α=(S+1)/2 integer). If a_j≥|a_i−a_k|+3, both same extreme assignments s_i=±1/6, s_k=∓1/6 can be solved for s_j=(3∓a_i±a_k)/(6 a_j) in the CLOSED box. Again width at least(p+q)/3, strict weak forcing gives |λ|<2. In particular this holds when ALL positive integer triangle slacks S−2a_l≥3. Because S odd, every slack is odd and positive. Only remaining triangle shapes have smallest slack exactly1. Then after relabeling their coefficients are a,b,c=a+b−1 with a,b positive. If a=b=1 this is exactly the excluded equilateral. If a,b≥2 and c is the median RATIO coefficient, the above inequality still holds: c−|a−b|=2min(a,b)−1≥3. Thus only the case of the largest coefficient c extreme in the ratio order, or one of a,b=1, needs extra work.

## 3. Slack one, both smaller coefficients at least two: exact width and endpoint obstruction

Write the largest coefficient c=a+b−1≥3, with a,b≥2. It is unique largest. By replacing λ by −λ if necessary (L^o symmetric), assume c is the highest ratio coefficient (ties can be treated by either case). Let the median coefficient be a_j and remaining low one a_k; both ≥2. Denote the integer coefficients of λ by d_c,d_j,d_k here. Choose its actual representative by subtracting an INTEGER multiple of the true relation row so that
    t=d_j/a_j∈[0,1).
Put p=d_c−c t≥0, q=a_k t−d_k≥0 as above. Since c=a_j+a_k−1,
    p+q = d_c−d_k−d_j+t.                         (3.1)
Use again the actual slice c s_c+a_j s_j+a_k s_k=1/2. Two explicit points of its closed box:
    X: s_c=1/6, s_k=−1/6, s_j=(4−a_j)/(6a_j);
    Y: s_j=s_k=1/6, s_c=−1/6+1/(3c).
Indeed a_j≥2 makes X valid (at a_j=2 the last coordinate is exactly endpoint); both equations verify by c=a_j+a_k−1. Y valid since c≥3. Their phase difference is
    (p+q−p/c)/3.
This is nonnegative. Strict weak on the connected slice gives
    p+q−p/c<2.                                  (3.2)
Suppose for contradiction |λ|≥2, then p+q≥2. Since p≤p+q, (3.2) gives p+q<2c/(c−1)≤3, strictly. By (3.1) with t∈[0,1), we must have integer d_c−d_k−d_j=2, so
    p+q=2+t,   t<p/c<2/(c−1).                  (3.3)

Now examine the genuine endpoint X phase itself, not just width. The original alpha coordinates there are 2/3 (c), 1/3 (k), 1/3+2/(3a_j) (j). Thus
    χ_X(λ) = (2d_c+d_k+d_j+2t)/3 mod1
            = (1+2t)/3 mod1,
using actual integer d_c=d_k+d_j+2. Since t∈[0,1), this value is in [1/3,1) and falls in L^o only for t>1/2 (closed central endpoint t=1/2 forbidden). Combining with (3.3) contradicts c≥5. If c=3, necessarily a_j=a_k=2 and t is 0 or1/2. If c=4, a_j∈{2,3}, t>1/2 requires only t=2/3 with a_j=3, contradicting strict t<2/(c−1)=2/3. These exhaust the two small integer shapes, not a finite enumeration over direction systems. Thus |λ|≥2 impossible. No projection of real coordinate t into actual lattice was used: only integer change of d to arrange its rational ratio.

## 4. Slack one with a coefficient one: (1,n,n), n≥2, exact full central interval analysis

The remaining non-equilateral positive row is (1,n,n), n≥2. Actual v1=−n(v2+v3), so H_T is precisely free on actual v2,v3 (rationally independent). Write λ=d v2+e v3 with actual integers d,e, K=d+e, P=d−e. Its physical squared norm is
    |λ|² = K²/(4n²)+P²(1−1/(4n²)),              (4.1)
because |v2+v3|=1/n, |v2−v3|²=4−1/n² and these vectors perpendicular. This uses the actual relation coefficient1 to give exactly integer d,e; no rational saturation.

For phases x=χ(v2), y=χ(v3) in closed C, put S'=x+y and D'=x−y. They are central iff S'∈[2/3,4/3] and |D'|≤min(S'−2/3,4/3−S'). Phase of v1=−n S' modulo1. In particular the complete genuine strip
    S'=1+u/n, u∈[1/3,2/3],
    |D'|≤1/3−u/n
is valid (n≥2, right hand nonnegative). All such phases define actual central T. On this strip λ phase equals (K S'+P D')/2 modulo1. At the first slice u=1/3 the D' width in this phase is |P|(n−1)/(3n), hence the strict weak premise gives
    |P|<2n/(n−1).
Thus |P|≤2 for n≥3 and ≤3 for n=2. On the full line D'=0, u∈[1/3,2/3], its lifted phase width is |K|/(6n)<2/3, so |K|<4n. Negate λ if necessary to make K≥0, preserving |P| and weak condition. Put t=K/(6n)∈[0,2/3). K and P have the same parity.

If K even, the D'=0 interval modulo1 is lifted, apart from integer K/2, as [t,2t]. To stay wholly in L^o, t<1/3 and then 2t<1/3 (connected interval cannot cross central). Hence K<n. For P=0, (4.1) gives |λ|<1/2. For |P|=2, the u=1/3 slice above has lifted midpoint t and half-width (n−1)/(3n). Both must fit the same open weak interval (−1/3,1/3), so t+(n−1)/(3n)<1/3. Consequently t<1/(3n), K<2; K even entails K=0. Then |λ|²=4−1/n²<4.

If K odd, D'=0 interval modulo1 has continuous lift [1/2+t,1/2+2t]. Its first value in (1/2,7/6) must lie in (2/3,4/3), and then last value <4/3. Thus t>1/6 and t<5/12, equivalently n<K<5n/2. If |P|=1, (4.1) gives |λ|²<(5/4)²+1<4. Only |P|=3, n=2 still possible, then integer odd 2<K<5 forces K=3. At u=1/3 the phase center modulo1 is 1/2+K/(6n)=3/4, half-width |P|(n−1)/(6n)=1/4, so that interval [1/2,1] hits central, contradiction. All cases give |λ|<2. This completes the exact proof of Theorem A.

The theorem is sharp in the strict qualitative sense: in (1,n,n), λ=v2−v3 always has weak phase and physical norm sqrt(4−1/n²) approaching2, though to assert *strict* weak for every phase one checks that a simultaneous extremal difference ±1/3 would have S'=1, then v1 phase0 noncentral, so not feasible. The equilateral positive row (1,1,1) is a genuine exception: all central phases are uniform endpoints and many lattice elements (e.g. multiples of3 of a direction) have phase0 for every central character and arbitrarily large norm. No claim of universal norm bound for that case.

## 5. Application: zero strict forced-center elements in rank-three five-axis non-equilateral cores with a genuine all-thirds triple

Now actual finite unit list A has relation rank TWO. Remove all actual rational coloops, which give independent literal free direct summands. If h strict forced-central on A (every actual central character on all listed marks sends h to OPEN central C°), its coefficients on any rational coloop vanish: varying that free variable independently through closed C gives interval length≥1/3 for any nonzero integer coefficient, incompatible with fitting open central width1/3. Thus study genuine noncoloop core.

Assume this core has rational rank3, hence five directions, and contains a true triple T of actual relation rank1, with positive primitive relation as above. Assume T NON-EQUILATERAL and admits at least one actual all-thirds phase (each of its three generators has phase in {1/3,2/3}). This last condition is exact: its primitive row has ≥2 nonzero coefficients mod3; with signs ±1 their possible sign sums include0 (one nonzero fails, two cancel, three either appropriate signs or same if all normalized). No ordinary 3-coloring implies this. Let two other directions u,w. Both must have nonzero projection modulo V_T and their rational projections span exactly one dimension with dependence. If one in V_T and the other outside, the latter would be a rational coloop of the core, impossible. Complete the primitive T relation to actual rank-two row basis, so there is a relation
    b u + c w + λ = 0,  b,c positive integers, λ∈H_T,
orient u,w as needed. Both b,c nonzero. Because the row lattice is saturated, the primitive T row is primitive in that lattice and extends to its integral basis; the displayed relation and sole T row are the full genuine presentation.

Fix any chosen all-thirds central phase on T, with phase λ=τ/3 modulo1, integer τ. Write exterior phases α_u=(1+t_u)/3, α_w=(1+t_w)/3 with t_u,t_w in [0,1]. Their exact remaining row condition is
    b t_u+c t_w ≡ K0 ≡ −τ−b−c mod3,  K0∈{0,1,2}.
All such solutions define actual central phase on A; at least one exists by the known true unit relationrank≤2 three-band theorem, or in this fixed T slice by b+c≥2 and the interval covers every residue integer 0,1,2. If h forced OPEN central, no all-endpoint t_u,t_w∈{0,1} can solve, since all generator phases then thirds. Thus K0≠0, at most one of b,c nonzero mod3 (two nonzero coefficients give subset sums covering F3), and if exactly one, K0 is its other nonzero residue.

I independently restate the old exact endpoint/progression lemma to avoid relying on equality of triangle phases beyond the fixed all-thirds choice. Suppose b=3f with f≥1 and c≥K0. Choose t_w=K0/c in [0,1]; both t_u=0,1 solve. Let d_u be an integer coefficient of h in generator expression. Comparing actual phases forces d_u divisible3, because difference d_u/3 not otherwise in same OPEN central interval of width1/3. Next set t_w=0 and t_u=(K0+3j)/(3f), j=0,...,f−1. These all solve. Writing d_u=3e_u, their h phase differences are e_u/f, full translate of finite cyclic subgroup. Since nontrivial subgroup coset cannot fit open central, f divides e_u. Then first actual h phase is sum of thirds plus (e_u/f)K0/3, a third, contradiction. Thus a 3-multiple coefficient must have TOTAL other weight<K0; in our two variable case, other coefficient <K0≤2. Both divisible3 impossible, and if one divisible3, the other must be exactly1 and K0=2. Hence up to exchanging u,w the full relation necessarily is
    3f u + w + λ =0, f≥1, τ≡0 mod3.             (5.1)
It follows literal H_A=H_T⊕Zu, since w eliminated with coefficient1 and u independent of rational V_T. This reduction was formerly proved for an equilateral T in `triangle-ranktwo-forced-center-classification-and-partner.md`; it needed ONLY a genuine all-thirds T character, not equilateral geometry. It is being generalized exactly within that condition.

Write actual h=g+n u, g∈H_T, n∈Z, using this literal direct sum. For the fixed all-thirds T, g phase ℓ/3. Equation (5.1) gives 3f t_u+t_w≡2 mod3. The attainable u phases are precisely the closed intervals
    I_j=[1/3+(1+3j)/(9f), 1/3+(2+3j)/(9f)], j=0,...,f−1.
Indeed allowed total residues in [0,3f+1] exactly 2+3j, t_w spans all [0,1], and each resulting t_u in (0,1). If n=0, h third impossible. Negate h if needed so n>0. For h strict central every interval image length n/(9f)<1/3 ⇒ n<3f. Its midpoint values are constrained in a SINGLE strict central subarc of length (3f−n)/(9f)<1/3. For f≥2 consecutive midpoint values differ n/(3f) mod1; unique lifts into this subarc thus have SAME signed least increments (no ambiguity since width<1/2), whose span over f points is (f−1)min(n,3f−n)/(3f). Hence
    3(f−1) min(n,3f−n) < 3f−n.
If n≤3f/2 this gives (3f−2)n<3f, hence n=1; otherwise contradiction 3(f−1)<1. If f=1 n=1,2; n=2 doubles sole midpoint1/2 to integer, so adding ℓ/3 gives third and violates strict center. Thus ALWAYS n=1 (up to original sign). Also ℓ≡0 follows from smallest u interval endpoint and shifts ±1/3, though we need only n=1. This exact arithmetic uses the full allowed roots, no assumption non-equilateral T has no other phases. 

Now return to ALL genuine central characters χ_T on the literal T group, including not thirds. If one of them sends λ to CLOSED C, then BOTH u-phase endpoints α_u=1/3 and 2/3 yield a valid actual full central extension: assign w phase −3f α_u−χ_T(λ)=−χ_T(λ) modulo1, central since C symmetric. By integer presentation (5.1) these are true extensions, g phase fixed. Their h=g+u values differ1/3, impossible in OPEN central. Consequently λ is strictly weak (outside CLOSED C) under EVERY actual central T phase. Theorem A for NON-EQUILATERAL T implies |λ|<2. But actual (5.1) implies
    |λ|=|3f u+w| > 3f−1 ≥2,
strict by distinct unit axes: equality at 3f−1 would force w antiparallel u. Contradiction. Thus no strict forced h can occur. 

**Theorem B.** A genuine actual rank-two relation list whose noncoloop rational rank is3 and which contains any non-equilateral genuine three-support relation with an actual all-thirds character has universal weak avoidance of arbitrary actual h: one can choose a true character central on the entire list and weak (closed L) on h. This restores any original actual rational coloops by independent phases. It is not necessary to assume any rational girth, nor the whole core uniform. If h involves a free coefficient, independent width suffices as before. If the group is extended to actual G, any h outside literal H_A also weak-centralizable using a character of actual G/H_A after extending the phase (true root coset cannot fit C°). No ambient F2 parity is automatically obtained.

## 6. Exact scope and application to the old relative q1 problem

Theorem B, plus the already dual-audited genuine unit relationrank2 noncoloop rank≥4 universal theorem and all genuine rank≤1 relation theorem, closes the actual old-zero-phase flexibility for a broad short-circuit class. For relative q1 P gluing with an actual ambient χ whose old zero set A has genuine relationrank2 and rank3 core as in Theorem B, any desired equal-frequency outside pair has an actual difference h; whether in literal H_A or outside, it can be made weak in a legitimate phase centralizing A. For distinct positive free projection frequencies the primitive two-slot affine width≥1 already allows centralization independently. Thus previous conditional all-odd/one-even/two-even ambient pairing proof applies without failure from this true short-circuit class (old necessary equal-even rigidity still used where specified). This is not existence of actual ambient χ or actual packing, not a general density5 W or whole-plane solution. All P→W usage remains in its exact prior scope.

If the genuine core contains an equilateral T, the norm bound of Theorem A deliberately does not apply; actual triangle forced coset classification remains the prior genuine exception. For non-equilateral triple with sole nonzero coefficient mod3 there is no all-thirds phase, so the endpoint argument of §5 cannot instantiate its hypothesis. The separate next author note treats that residual. Actual rank-two noncoloop core (four axes), and genuine ambient deficient packing, also remain separate. No numerical sample is asserted as evidence for these theorems; all proof branches above are algebraic inequalities and true actual phase fibers, using only elementary physical unit geometry and ordinary genuine relationrank≤2 central existence where needed (retain original theorem dependencies, including its transitive Wang–Xue input when applicable). Independent review requested.
