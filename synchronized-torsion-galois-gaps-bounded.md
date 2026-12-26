# Synchronized Galois unit-gap flags of three distinct torsion radii: uniform bounded-order theorem

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This is a qualitative finite reduction, not an explicit numerical bound or an elimination of all torsion triples. It is independent of the finite rank-eight frame enumeration and may be useful for the remaining algebraic-unit rank-one branch.

## Statement

For distinct positive radii
    R_i = 1/(2|sin(pi θ_i)|), i=1,2,3,
where θ_i are nonzero rational points of T=R/Z, suppose the following synchronized Galois property: writing N for their common denominator, for every k in (Z/N)^×, either all three pairwise absolute differences |R(kθ_i)−R(kθ_j)| are <=1, or all three are >1 (the same alternative for all three pairs at that multiplier).

**There is an absolute finite B such that every such triple has all three torsion orders <=B.** In particular only finitely many rational phase triples can have synchronized flags and distinct radii. No explicit B is proved here.

This is stronger than merely requiring all conjugate pairs to be realizable in a short unit-chord gap. The proof uses compactness of primitive Galois orbits and a topological no-mixed-gap theorem for connected torus cosets.

## 1. Torus line lemma

Write R(θ)=1/(2|sin(pi θ)|) for θ≠0. On T³ define the open MIXED set M of points with all three coordinates nonzero for which
    min_{i<j}|R(θ_i)−R(θ_j)| < 1 < max_{i<j}|R(θ_i)−R(θ_j)|.
Consider a connected positive-dimensional torus coset C⊂T³ (a translate of a rational subtorus), such that every coordinate constant on C is nonzero. If C avoids M then **all its coordinate radii coincide**, in the sense |sin(pi θ_1)|=|sin(pi θ_2)|=|sin(pi θ_3)| for every θ∈C, including at their zeros.

Proof. The integer direction lattice of the underlying rational subtorus spans its tangent space. Choose an integer direction v in it such that v_i≠0 for each coordinate nonconstant on C; existence follows by avoiding the finite union of coordinate hyperplanes on that lattice. For any basepoint b∈C consider the periodic line θ_i(t)=b_i+v_i t mod1, t∈R/Z. Its constant coordinates are nonzero by assumption; at least one coordinate varies. There are finitely many singular times when one or more varying coordinates are zero, and at least one such time.

On each connected open interval avoiding these singular times, all three R_i(t)=R(θ_i(t)) are continuous. By avoidance of M the finite triple always belongs to one of the two closed states
    S: max pair gap <=1;
    L: min pair gap >=1.
They are disjoint: for any three real numbers, if all three pairwise gaps are >=1, the sorted adjacent gaps have sum >=2, so the largest gap cannot be <=1. Therefore a finite continuous triple cannot switch between S and L on such an interval (their preimages form two disjoint closed sets covering a connected interval).

At a singular time t_0, if at least one coordinate remains finite while another is singular, the maximum gap tends to infinity from each side; hence both neighboring intervals are in state L near t_0. If all three coordinates are singular, then
    R_i(t) ~ 1/(2 pi |v_i||t−t_0|).
If the absolute slopes are not all equal, again maximum gap tends to infinity on both sides and the neighboring intervals have state L. If the absolute slopes are equal, all three phases vanish simultaneously and have the same absolute slopes, so the three functions |sin(pi θ_i(t))| coincide identically along the whole line, as desired.

Suppose the line does not have identical three radius functions. Then every singular time is of one of the first two kinds, so all adjacent finite intervals are in L. Since every finite interval is bounded by singular times on the parameter circle, state L holds at every finite time.

Take any varying coordinate and another coordinate. They have a time t_* at which their phases are both nonzero and their radii equal. If the second is constant and nonzero, take the varying phase equal to that constant (modulo 1). If both vary, invert signs independently so their integer slopes m,n are positive (absolute sine unchanged). The equation θ_i(t)+θ_j(t)=0 in T has m+n solutions in the parameter circle. At most min(m,n) of these solutions can be simultaneous zeros of the two phases, so one has both nonzero. At that solution the absolute sines and radii agree. If the third phase is nonzero too, the minimum pair gap is zero, contradicting L. If the third is zero, approach this time through ordinary finite times: the chosen pair stays finite and has gap tending to zero, while the third radius diverges, giving an open M point, also impossible.

Thus every such line has identical absolute sine functions, including by continuity at zeros. Since the basepoint b of the line was arbitrary, the asserted equality holds throughout C. This proof treats boundary gap exactly 1 by using the closed states S,L, and does not assume smoothness or connectedness of the finite-point locus.

## 2. Weak limits of primitive multiplier orbits

Suppose for contradiction that synchronized triples of distinct radii exist with unbounded maximum order. Choose a sequence θ^(n)=(θ_1^(n),θ_2^(n),θ_3^(n)) with at least one fixed coordinate's order tending to infinity, passing to a subsequence if needed.

For every integer vector ℓ in Z³, pass by diagonal extraction to a subsequence on which the rational point ℓ·θ^(n) has either a fixed rational value eventually, or its order tends to infinity. This is possible for each vector since bounded order gives only finitely many rational values, and there are countably many vectors. Let L⊂Z³ be the set of vectors of the first kind. It is an additive subgroup. It is primitive/saturated: if a nonzero integer a times ℓ is in L, then the order of ℓ·θ^(n) divides |a| times the eventual bounded order of aℓ·θ^(n), hence is bounded, so ℓ is also in L. Since at least one coordinate order tends to infinity, L has rank <=2. In particular its annihilator subtorus has positive dimension.

Choose an integral basis ℓ_1,...,ℓ_s for L (s<=2) and let c_j be their eventual rational evaluations. Let M be a common denominator of these values (M=1 if L has rank zero). For large n, the actual common phase denominator N_n is divisible by M. Let μ_n be uniform probability on the multiset of primitive multiplier orbit points
    k θ^(n), k in (Z/N_n)^×.
For an integer frequency ℓ with eventual rational value c, evaluation of the Fourier coefficient is eventually the average of exp(2 pi i k c) over primitive k modulo the order of c, because reducing units modulo a divisor is a surjective homomorphism and its fibers have equal size. If the order m_n of ℓ·θ^(n) tends to infinity, the same coefficient is the normalized Ramanujan sum μ_Mobius(m_n)/φ(m_n), tending to zero. This elementary formula follows by summing primitive roots using Möbius inversion; |μ_Mobius|<=1 and φ(m)≥sqrt(m/2)→infinity.

Define a probability measure μ as the average, for j uniformly in (Z/M)^×, of normalized Haar measure on
    C_j={x∈T³: ℓ_a·x=j c_a for a=1,...,s}.
(If M=1 use the single trivial multiplier.) The primitivity of L means its basis extends to a basis of Z³, so these cosets are nonempty translates of a CONNECTED rational subtorus, of dimension 3−s>=1. Haar Fourier coefficients vanish for ℓ not in L. For ℓ in L the average matches the eventual primitive multiplier coefficient on the fixed rational evaluation. Hence μ_n converges weakly to μ by density of trigonometric polynomials in continuous functions on T³.

Each coordinate constant on any C_j corresponds to its standard basis frequency lying in L, and has the eventual rational value of θ_i^(n) multiplied by a primitive j. This value is nonzero because all original θ_i^(n) are nonzero and a bounded-order eventually fixed value cannot be zero unless actual θ_i^(n)=0. Primitive multiplication preserves nonzero. Thus the hypothesis about constant coordinates in the line lemma is met.

## 3. Contradiction from diagonal phase marginals

The synchronized orbit condition implies μ_n(M)=0 for every n. Since M is open, weak convergence gives μ(M)=0. Each C_j is a compact torus coset with full-support Haar measure, appearing with positive weight. Therefore every C_j avoids M entirely. By Section 1, on every such coset all absolute sine coordinates coincide. In particular for each pair i,j, μ is supported on
    {θ_i−θ_j=0 in T} ∪ {θ_i+θ_j=0 in T}.
But for distinct original physical radii, neither θ_i^(n)−θ_j^(n) nor θ_i^(n)+θ_j^(n) is zero. Under the extraction of Section 2, each corresponding Fourier frequency either has an eventually fixed nonzero rational value (of order m>=2), or its order tends to infinity. The primitive orbit marginal for this frequency converges respectively to uniform measure on primitive m-th phases, none zero, or to Haar measure on T, which has no atom at zero (the Ramanujan formula applied to every nonzero integer multiple). Hence μ assigns mass zero to each of the two diagonal events. Their union cannot have mass one. This contradiction proves an absolute finite order bound.

## 4. Application to the rank-one torsion-core square residual

In the exact full-square five-root residual, suppose all three core self steps u_i=x_i² are torsion and their three mutual cross angular units z_ij are non-torsion, but the full angular group has rank one. These are the relevant necessary conditions in the exactly-two-infinite-root layout (the adjacent-torsion cross case is excluded by the earlier two-root/three-ring coloring theorem; that prerequisite remains separate).

Write z_ij=η_ij t^{p_ij}, with root-of-unity η_ij and nonzero integers p_ij. Under ANY number-field embedding σ the condition |σ(z_ij)|=1 is equivalent to |σ(t)|=1, the same for all three pairs. The torsion half-selfs remain on the unit circle, so their absolute physical conjugate radii R_i=1/|σ(x_i−x_i^-1)| are positive and at least 1/2. The exact chord trace is
    σ(z_ij+z_ij^{-1})=± (R_i²+R_j²−1)/(R_i R_j);
the sign comes only from the signs of the pure imaginary self half-differences. Thus this real trace has absolute value <=2 exactly when |R_i−R_j|<=1 (the other triangle inequality R_i+R_j>=1 is automatic). And a complex reciprocal-root pair z,z^-1 with real trace lies on the unit circle exactly when that trace has absolute value <=2. Consequently the three gap flags of every embedding are synchronized. Every primitive multiplier embedding of the cyclotomic field generated by u_1,u_2,u_3 extends to the ambient algebraic field, so the synchronized Galois hypothesis holds for the rational full-self phases.

By the theorem, their three torsion orders are bounded by an absolute constant, including when t is an algebraic unit. This is a finite-reduction result in the remaining unit branch. It does not give a numerical order cutoff or establish that the finitely many possible triples are absent; any exact finite elimination requires an effective bound or another argument. If all conjugate gap flags are small, the earlier scoped finite torsion-pair work may apply; the present theorem does not assume that and covers the potentially mixed small/large embedding classes uniformly.
