# Closed explicit (very large) order bound for synchronized Galois torsion triples by quantitative Fourier rank recursion

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026, author derivation; independently checked twice. This strengthens the qualitative boundedness and terminating finite-certificate search of `synchronized-torsion-galois-gaps-bounded.md` and `synchronized-torsion-galois-gaps-effective-search.md`: a **closed, fixed three-step arithmetic recursion gives an explicit absolute integer upper bound** (in symbolic form; extremely large). It does NOT produce a practical small cutoff, enumerate any configuration, or resolve torsion-core/unit/square/plane. Uses the previously audited torus line lemma and standard elementary cyclotomic/arithmetic facts only.

## 1. Statement and explicit recurrence

For a rational phase triple θ=(θ1,θ2,θ3) in T³, θ_i nonzero and all radii R(θ_i)=1/(2|sin πθ_i|) distinct, assume every primitive multiplier of its joint denominator has synchronized pair gap flags (all <=1 or all >1). Define integer pairs K_0=B_0=2 and execute the following **exactly three times**, for r=0,1,2, with K=K_r,B=B_r:
    V=10 K²,
    Q=2 K² B²,
    D=1024 V Q,
    H=2^(1024 Q),
    J=16 (4 H)^(D²),
    f0=1/[16 · 8^(32 Q J)],
    δ=f0^4/[2 Q (240 V)^3],
    h=δ/320,
    m=ceil(12/(δ h²)),
    B'=ceil(32 (2m+1)^6/δ²),
    K_(r+1)=max(K,m),
    B_(r+1)=max(B,B').
All are explicit rational/integer arithmetic, with positive denominators. No undetermined constant, search, asymptotic threshold, or numerical root finding in this recurrence. Then **each of the three torsion orders is at most**
    6 K_3³ B_3³.
In fact the same bound holds for the JOINT denominator, by the common Cramer denominator in §4. This is a symbolic explicit bound, not evaluated in decimal, astronomically beyond practical finite enumeration. The existing finite squareclass exclusion N≤512 does not exhaust this bound.

The same result follows even under the weaker property that primitive orbit avoids open MIXED set M (min finite pair gap<1<max), i.e. all flags <=1 or all >=1, allowing equality. Only nonzero, distinct-radius assumptions plus M avoidance used.

## 2. Known bounded-order relations and a finite-dimensional Haar measure

Let μθ be uniform primitive multiplier orbit of θ. Let `ℓ_1,...,ℓ_s` (s≤2) be independent **integer frequencies** with all coordinate entries ≤K in absolute value and pairing phase c_i=ℓ_i·θ mod1 of order ≤B. For s=0 list empty. Let L be saturation of their span: L=span_Q(ℓ_i)∩Z³, primitive rank s. Put c(ℓ)=ℓ·θ in Q/Z. All special frequencies e_i and e_i±e_j have nonzero actual pairings, because θ coordinates nonzero and distinct radii imply no equal or opposite phase.

Let A matrix of these rows. Choose rational lift b∈Q³, such that A b=A θ EXACTLY over real representatives θ∈[0,1)^3; solve a nonzero s×s pivot minor, setting free coordinates0. Entries Aθ are rationals of denominators equal to respective c_i orders (integer parts harmless). Cramer's rule gives common denom Q_0 of b dividing |det minor| · lcm(order c_i) ≤ s! K^s B^s ≤ Q=2K²B². For s=0 use b=0, Q_0=1. Then b−θ in real nullspace, and every ℓ∈L has ℓ b≡c(ℓ) modulo1. Let M_c be common denominator of the values of c on a basis of L; M_c divides Q_0, in particular ≤Q, and M_c divides original orbit joint denominator N. Form μ_L averaging Haar measures on connected cosets C_j of annihilator H_L as in prior weak-limit theorem:
    C_j={x:ℓ·x=j c(ℓ) for all ℓ∈L}, j primitive mod M_c.
Weight of j=1 coset C_1≥1/Q. By primitive multiplier/Ramanujan formula, Fourier coefficients of μ_L coincide EXACTLY with those of μθ for every ℓ∈L; are zero when ℓ outside L. The Haar target coset C_1 contains b.

## 3. Uniform constructive mixed-gap mass on a bounded-complexity coset

We prove integral F dμ_L ≥ δ in recurrence, where F is previous nonnegative continuous mixed-gap detector:
    s_i=|sin πθ_i|,
    D_ij=|s_i−s_j|−2s_i s_j,
    F=(s_1 s_2 s_3) max(0,min(max D_ij,−min D_ij)).
On compact torus with sup geodesic metric, 0≤F≤1 and Lipschitz ≤40. In fact s_i≤1 and Lipschitz π<4; D Lipschitz≤3 times sum of individual sine differences ≤24; product of s_i Lipschitz≤12; nested max/min term bounded1 and Lipschitz≤24, total≤36. F positive precisely on M, exact equality boundaries zero.

### 3a. Short line with an open M interval

Choose integer directions spanning real nullspace of A, each component abs ≤V, and choose integer direction v on it with nonzero projection of every one of the nine special frequencies e_i and e_i±e_j lying OUTSIDE L. If s=0, spanning basis coordinate e_i, choose v=(1,2,4). If s=1, pick nonzero pivot ℓ_p. Two null vectors v_j=ℓ_p e_j−ℓ_j e_p for other coordinates independent, entries≤K. Use v=v_1+t v_2 for t∈{0,1,...,9}; for each special frequency outside L its evaluation not identically zero on nullspace, excludes at most one t, so exists one choice valid for all 9. Entries ≤10K ≤V. If s=2, choose cross product of two relation rows, nonzero int vector with entries≤2K² and all outside-L special projections nonzero. V=10K² dominates all. These directions for later Haar parameterization can be chosen as full spanning integer nullspace vectors just described (need not generate the full primitive lattice).

Line θ(t)=b+v t mod1, t∈T, lies in C_1. A constant coordinate necessarily e_i∈L, phase c(e_i)≠0. For any pair special frequency in L, pairing on line is fixed nonzero; if outside L, varies nontrivially and has only finitely many zero times. Thus no pair of absolute sine functions can coincide identically along line: equality for a pair requires one of its two special phases zero, each fixed nonzero or only finitely many zeros. Prior torus line lemma, applied to this connected 1D coset with nonzero constant coords, implies line intersects M (otherwise all abs sines coincide). M open, nonempty interval exists. We will bound length and function value without computing exact intersection.

### 3b. Elementary algebraic root separation for the line

On parameter t∈[0,1], T=exp(iπt), let ρ_i=exp(iπ b_i) roots of unity in Q(ζ_{4 Q_0}) (include i). Define Laurent polynomials P_i=ρ_i T^{v_i}−ρ_i^{-1} T^{-v_i}, so P_i/(2i)=sin π(b_i+v_i t). All coefficients algebraic integers, l1 norm (sum abs coefficients) ≤2 in every embedding. Critical parameter points for being in M are zeros of the following finite list:
- the 3 P_i;
- for each pair, each of four choices ε_i,ε_j∈{±1}, ε_i P_i−ε_j P_j (where absolute sine order may switch);
- for each pair, ε_i,ε_j and σ∈{±1}, the 8 choices
      σ ε_i P_i − σ ε_j P_j + i ε_i ε_j P_i P_j.
  This last expression is precisely 2i D_ij on intervals where signs of raw sines are ε_i,ε_j and σ is sign of their resulting difference. It follows by P_i=2i sin, so −2s_i s_j=+ ε_i ε_j P_i P_j/2.
- T−1,T+1 for endpoints.
At most 41 polynomials; omit any identically zero (then relevant sign expression identically zero, not a transition). Multiply each Laurent polynomial by T^{2V} to clear inverses. Degree ≤4V (endpoints degree1), l1 norm≤8 in every cyclotomic embedding. Products, coefficient cancellation or identically zero cause no issue.

Take product of all Galois conjugates of all nonzero cleared polynomials, obtaining nonzero G(T)∈Z[T]. Field degree ≤4 Q_0≤4Q, number polynomials≤64, so degree ≤D=1024 VQ, l1 norm≤8^{64·4Q}≤H=2^{1024Q}. Include endpoint roots ±1. Thus all critical times in [0,1] map to roots of G on the upper unit semicircle; on each open interval between consecutive critical times, signs of each relevant continuous real sine/order/D expression fixed (identically zero permitted) and membership in M constant. Since M nonempty and open, some such entire interval I is contained in M.

**Root separation (elementary).** Every root of G has modulus≤1+H by Cauchy bound. Let squarefree primitive integer radical G_sf = product of its distinct primitive irreducible factors, whose leading coeff absolute≤|lead G|≤H and degree d≤D. Nonzero integer discriminant has absolute≥1. For any pair of distinct roots with complex distance ρ, all other distances≤2(1+H)≤4H. Thus
    1≤ |lead G_sf|^(2d−2) · ρ² · (4H)^(d(d−1)−2),
so ρ≥(4H)^(-D²) by crude exponent bound. (Endpoint roots ensure d≥2.) Chord distance between exp(iπt), exp(iπt') is ≤π|t−t'|<4|t−t'|. Therefore every I length≥(4H)^(-D²)/4. Choose J=16(4H)^(D²), integer. Then some t*=k/J strictly inside I, not a critical time (interval length≥4/J).

### 3c. Algebraic lower value and Haar neighborhood

At t*, T root of unity of order dividing 2J. Combining coefficients and T gives cyclotomic field degree ≤lcm(4Q_0,2J)≤8QJ. Every evaluated cleared polynomial an algebraic integer; if nonzero, all conjugates abs≤8 since T and coeff factors roots of unity, each l1 norm≤8. Its norm is nonzero integer, absolute≥1. Thus absolute value at actual embedding at least 8^(-8QJ). T^{2V} modulus1. At t*∈M, all s_i positive and strict max D>0, min D<0. Each of these three s_i and either signed nonzero D magnitude defining F thus ≥(1/2)8^(-8QJ). Consequently
    F(θ(t*))≥ (1/16)8^(-32QJ)=f0.
No need identify which critical point/grid sample, only existence and uniform numerical lower bound.

Parameterize H_L by T^{d_H}, d_H=3−s, map via the spanning integer null vectors of §3a (not necessarily primitive basis). Continuous torus homomorphism image is connected, compact subgroup with full tangent space in connected H_L, hence surjective; pushforward of Haar is Haar. Every parameter box with geodesic coordinate radius ε=f0/(240 V) about preimage of θ(t*)−b maps inside sup geodesic distance ≤3Vε=f0/80 of θ(t*). Lipschitz40 ⇒ F≥f0/2 there. Parameter measure (2ε)^{d_H}≥ε³ (ε≤1/2, d_H≤3). Thus Haar integral on C_1≥(f0/2) ε³. Weight at least1/Q in μ_L gives integral≥f0^4/[2 Q(240 V)^3]=δ. This proves explicit uniform lower mass for every bounded relation datum with rank≤2 and nonzero special pairings, including empty L.

## 4. Three-step Fourier rank forcing

Let h=δ/320 (<1/2), m=ceil(12/(δ h²)). Form P=F convolved with product of three Fejér kernels K_m. Each kernel normalized integral1, nonnegative finite trigonometric polynomial frequencies |ℓ|<m. At torus distance |t|≥h, K_m(t)=sin²(mπ t)/(m sin² πt)≤1/(4mh²), since sin π|t|≥2|t| for |t|≤1/2. Product kernel mass where any of three coordinate distances≥h ≤3/(4mh²); elsewhere F differences ≤40h. Bound |F|≤1, so uniform
    ||F−P||∞ ≤40h+2·3/(4mh²) ≤ δ/8+δ/8=δ/4.
Fourier coefficients of P each abs≤1 (F bounded1 and Fejér multipliers ≤1), support cube [-m,m]^3, count≤(2m+1)^3. This analytic polynomial need not be explicitly computed; estimates suffice.

Assume EVERY frequency outside L in that cube has order of pairing ℓ·θ>B'=ceil(32 (2m+1)^6/δ²). Normalized Ramanujan primitive Fourier bound |hat μθ(ℓ)| ≤ sqrt(2/order)<δ/[4(2m+1)^3], from φ(order)≥sqrt(order/2). For ℓ in L, μ_L same coeff as μθ by §2; for outside L, μ_L coeff0. Thus
    |∫P dμθ−∫P dμ_L|≤δ/4.
Using ∫F dμ_L≥δ, uniform ε≤δ/4 twice, obtain
    ∫F dμθ≥δ−2·δ/4−δ/4=δ/4>0,
contradicting actual synchronized primitive orbit avoiding M, hence F=0 there. Therefore some integer ℓ outside L, entries abs≤m, has pairing order≤B'. Since L saturation, this is independent of previous rows. Add it to list and update K,B as in recurrence. Repeat for ranks s=0,1,2 (no unknown restart). After three steps get independent 3×3 integer row matrix A with entries ≤K_3 and all pairings of orders≤B_3. Nonzero determinant |det A|≤6K_3³ by Leibniz. Cramer's rule on lift Aθ gives common denominator dividing |det A| times lcm of three pairing orders, hence ≤6K_3³ B_3³. This proves even joint denominator bound directly, stronger than cubed coordinate upper. All constants explicit. The earlier displayed conservative joint denominator cube is unnecessary but true; final tighter joint bound can be stated.

## 5. Limit and applications

This is an explicit but wildly impractical symbolic upper bound (already first-step parameters enormous), not a small bound near the exact N≤512 squareclass sieve. It applies to synchronized torsion-core rank-one branch by prior Galois synchronization derivation, unit or nonunit. Combined division-group theorem still only gives finite possibilities for actual outsider angular units with fixed non-torsion core cross, no effective height listing asserted. No elimination by this recurrence, no numerical arithmetic rollout, and no broad plane claim. It is substantively stronger than mere existence/termination of a search as bound is a known rational-integer expression of fixed depth without an unknown δ, while still ineffective for practical finite enumeration.
