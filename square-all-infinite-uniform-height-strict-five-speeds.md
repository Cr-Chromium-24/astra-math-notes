# Uniform strict three-of-five speed phases and absolute height bounds for the all-infinite rank-one unit square

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing local date). This establishes a new universal strict phase theorem for five positive real speeds, including uniform finite time and margin after normalizing the minimum speed. Using rank-one archimedean near-additivity, it bounds absolute Weil heights of all angular units in the all-infinite algebraic-unit square residual, with no lower bound on the free generator's house or degree. It does NOT bound free exponents without an independent lower height bound for t, and does not close the square.

## 1. Complete strict triple criterion for positive integer speeds

For a positive integer triple a,b,c define good if some real t makes all three phases belong to the OPEN interval I°=(1/3,2/3) mod1. Equivalently its maximum loneliness ML=max_t min_i||t v_i|| exceeds 1/3. Scaling all speeds by a common positive factor and changing individual signs do not affect the property; repetitions allowed.

We prove the following classification: after sorting, a triple is not good precisely if it contains an exact doubling pair, or c=a+b, or is a common multiple of (1,5,8) or (2,3,10). No distinctness restriction. The doubling and additive cases are elementary obstructions: doubling a phase in I° lies outside I°; sum of two phases in I° mod1 lies outside I°. The sporadic cases are checked exactly below.

For the converse, divide by gcd to assume primitive vector v=(a,b,c) in Z³. Denote its circle subtorus T_v. Let pi be orthogonal projection onto v-perpendicular plane. The lattice pi(Z³) has Euclidean covolume 1/|v|₂: extend primitive v to an integer basis v,w1,w2 of determinant ±1, then their projected parallelogram has the indicated area. Minkowski's convex-body theorem in dimension two (applied to a Euclidean disk, with limiting radius) gives a nonzero projected vector pi(w) of Euclidean length lambda satisfying
    lambda² <= 4/(pi_constant * |v|₂).

The rational plane span_R(v,w) projects to a connected two-dimensional torus S containing T_v with primitive integer normal m. Every point of S is represented by t v+s w; subtract a nearest integer multiple of w, then absorb its component parallel to v into the line parameter. Thus that point in the torus has distance at most lambda/2 (in coordinate sup metric, bounded by Euclidean) to T_v. Consequently
    ML(T_v) >= ML(S)−lambda/2
since distance of each coordinate to its nearest integer is 1-Lipschitz.

For S={x: m·x=0 mod1}, its maximum loneliness is exactly
    ML(S)=1/2                               if sum_i m_i even,
    ML(S)=1/2−1/(2||m||_1)                  if sum_i m_i odd.
Indeed the centered cube around (1/2,1/2,1/2) of sup-radius r maps under m onto the interval centered at (sum m)/2 with half-width r||m||_1. It reaches an integer first at distance 0 or 1/2 respectively. If sum m odd, ||m||_1 odd. Odd norm1 would force a zero coordinate of v; norm3 would imply a doubling pair or additive triple (nonzero v entries all positive, so only two coefficients 2 and −1, or three coefficients ±1, can cancel). Both are excluded in this converse case. Hence ML(S)>=2/5. If ML(T_v)<=1/3, then lambda>=2(2/5−1/3)=2/15. Combining with Minkowski,
    |v|₂ <=225/pi_constant <72.
In particular the largest integer speed <=71. This reduces the remaining classification to a small exact finite enumeration, with no arbitrary cutoff.

Standalone companion verify-strict-three-of-five-speeds.js checks all sorted 1<=a<=b<=c<=71 of gcd1 after dropping doubling/additive cases. For each speed, the open allowed intervals have rational endpoints (3k+1)/(3v), (3k+2)/(3v). Sort all endpoints by cross-products, combine coincident events, and test the open intervals between consecutive distinct endpoints for an active count of three. Endpoints themselves cannot rescue a strict good case; their neighboring interval must also work if all three phases are strict. All exact comparisons use small integers. Author replay: 49,334 triples, exactly the two sporadic exceptions (1,5,8),(2,3,10); both explicitly checked with no strict overlap. This proves the classification.

## 2. Every multiset of five positive integer speeds has a good triple of distinct indices

Use the preceding classification. If some length occurs at least three times, choose those three: half-turn phase. If a length a occurs twice and some other speed b is not a/2 or 2a (and not a), the repeated triple (a,a,b) has no doubling, additive, or sporadic obstruction, hence good. Otherwise the three remaining speeds are in {a/2,2a}. Either three are equal, or two equal one value and the last is the other at ratio4, again giving a good triple. Thus assume five distinct positive speeds.

Build the doubling graph, joining x and 2x when both present. It is a disjoint union of paths (on positive powers of two chains). Any independent triple of this graph has no doubling obstruction. Suppose, for contradiction, no triple of the five is good.

If some independent triple is sporadic, normalize that triple by common scalar to one of A=(1,5,8) or A=(2,3,10). Each of the two unknown remaining speeds x must be in a finite menu:
- if it is double or half of some member of A, include those six values;
- otherwise the triple formed with the first two anchor labels a,b has no doubling, so its badness implies x=a+b, x=|a−b|, or x completes one of the two sporadic triples (all placements checked by the fixed ratio a/b).
Omit anchor values; these rational menus are exact. The companion checker enumerates every two distinct menu choices and tests all ten triples by the established classification. For (1,5,8), menu {1/2,3/2,2,5/2,4,6,10,16}, 28 pairs. For (2,3,10), menu {1,3/2,4,5,6,20}, 15 pairs. Every one of the 43 five-speed panels has a good triple, contradiction. Fractions are cleared by their denominator lcm before testing; no floating approximation.

It remains that every independent triple must be additive. If the graph has an independent set of size four, the two triples formed by its smallest two and either larger element cannot both be additive (their largest would both equal the sum of the smallest two), contradiction. Thus its independence number is at most three. On five vertices the only path-component size partitions with sum ceil(size/2)<=3 are 5; 4+1; 3+2; 2+2+1. Each fails:
* 5: chain a,2a,4a,8a,16a. Independent triple a,4a,16a is not additive.
* 4+1: chain a,2a,4a,8a and b. Both independent triples (a,4a,b),(2a,8a,b) would be additive, forcing b∈{3a,5a}∩{6a,10a}, impossible.
* 3+2: chains a,2a,4a and b,2b. Additivity of (a,4a,b),(a,4a,2b) requires both b,2b to belong to {3a,5a}, impossible.
* 2+2+1: pairs a,2a and b,2b with singleton c. For (a,b,c),(a,2b,c) both additive, b and 2b must be the two distinct values |a−c| and a+c, so a+c=2|a−c|, equivalently max(a,c)=3 min(a,c). Replacing a with 2a gives max(2a,c)=3 min(2a,c) as well, impossible for positive a,c.
Contradiction. The strict three-of-five theorem for integer speeds follows.

## 3. Uniform finite time and margin for arbitrary real speeds bounded below

Let I_epsilon=(1/3+epsilon,2/3−epsilon) mod1. There exist absolute finite T>0, epsilon>0 such that for EVERY five real speeds s_i>=1, some t in [0,T] simultaneously has three coordinates t s_i modulo1 in I_epsilon. No bounded ratio hypothesis. This strengthens the pointwise integer theorem.

Suppose this fails. For each positive integer N choose speeds s_i^(N)>=1 such that for all t∈[0,N] no three phases belong to I_(1/N). Write w_i^(N)=N s_i^(N), and let mu_N be the law on T^5 of u w^(N) with u uniform on [0,1]. For every integer frequency ell∈Z^5, diagonal-subsequence extract such that the real dot product ell·w^(N) either converges to a finite real h(ell) or diverges in absolute value. Let L be the subgroup of frequencies of the first kind. It is additive and primitive: if a ell has finite limit for a nonzero integer a, then ell also does. The map h:L→R is additive. Since w_i^(N)>=N→infinity, no coordinate frequency e_i belongs to L. In particular its rank is <=4 and primitive annihilator S⊂T^5 is a connected rational subtorus of positive dimension, with every coordinate nonconstant.

For each u∈[0,1], let C_u be the coset of S defined by ell·x=u h(ell) mod1 for all ell∈L. Since L is primitive, a basis extends to an integer basis of Z^5, so these cosets exist and have a continuous real translation b(u) with b(0)=0. Define mu as average over u of normalized Haar on C_u. The Fourier coefficients of mu_N are
    integral_0^1 exp(2 pi i u ell·w^(N)) du.
These converge to integral_0^1 exp(2 pi i u h(ell)) du if ell∈L and zero otherwise, exactly the coefficients of mu. Hence weak convergence by density of trigonometric polynomials.

Because S is rational and every coordinate is nonconstant, its tangent integer lattice contains an integer vector with all five coordinates nonzero (avoid finitely many coordinate hyperplanes). The line for this vector lies in S. Apply §2 to their five absolute values; I° is sign-symmetric, so some point of S has three coordinates strictly in I°. There is a relative open Haar-positive neighborhood in S on which these same three coordinates lie in I_eta for some eta>0. For u in a sufficiently small positive interval near zero, its translates by b(u) still have those coordinates in I_(eta/2). Therefore mu gives positive mass to the open set of points with three coordinates in I_(eta/2). But for N>2/eta and all N in the subsequence, mu_N assigns this set zero mass by construction. Portmanteau contradicts weak convergence. Thus the absolute T,epsilon exist. Values not evaluated; no claimed numerical constants.

The proof also shows existence for each arbitrary positive real five-speed list by dividing by its smallest speed and rescaling time.

## 4. Archimedean approximate additivity robustly colors a triple, including the core triangle

Use now exact full-square 5-root selector geometry and enlarged rank-one angular group; assume every half-self x_i=lambda_i t^m_i has m_i nonzero and t an algebraic unit. Each actual cross z_ij=eta_ij t^p_ij. All coefficients lambda_i,eta_ij are roots of unity.

At any archimedean embedding with |t|!=1, put r=abs(log|sigma(t)|), u_i=|m_i| r, w_ij=|p_ij| r. Orient each half-self by inversion so its conjugate local magnitude is exp(u_i), adjusting the sign of cross units when needed for the exact chord law; freely invert crosses so magnitude is exp(w_ij). Inversion/sign changes are harmless for the free projected angular color law because both physical signs are retained and torsion killed.

Let L0>0 be a common lower bound on the u_i at this embedding. Write X=exp(u_i),Y=exp(u_j), Z=exp(w_ij)>=1, a=x−x^-1,b=y−y^-1. Exact cancellation identity already used by other lanes:
    z+z^-1 = xy+(xy)^-1 + (x/y−y/x)^2/(ab).
Hence with q=exp(−2 L0),
    |(z+z^-1)/(xy)−1| <= q²+4q²/(1−q)^2 = A_q.
This follows from |a|>=X(1−X^-2), |b|>=Y(1−Y^-2) and
    |(x/y−y/x)^2/(ab xy)| <= (X^-2+Y^-2)^2/((1−X^-2)(1−Y^-2)).
Also Z−Z^-1 <= |z+z^-1| <= Z+Z^-1, so the absolute discrepancy between Z and |z+z^-1| is <=1. As XY>=exp(2L0),
    |Z/(XY)−1| <= A_q+q.
For large enough L0 with A_q+q<1/2, use |log(1+d)|<=2|d| to obtain
    |w_ij−u_i−u_j| <= rho(L0):=2(A_q+q), which tends to zero.
Crucially no division by r appears.

Choose an absolute L0 sufficiently large so that T rho(L0)/(2 L0)<epsilon, with T,epsilon from §3 (and A_q+q<1/2). With the explicit T,epsilon in the companion five-speed-strict-phase-cover-uniform.md, an effective choice is L0=4+ceil(T/epsilon): q=e^(−2L0)≤1/(1+2L0)≤1/9, A_q<9q²≤q, rho≤4q<2/L0; hence T rho/(2 L0)<T/L0²<epsilon and A_q+q<1/2. Suppose some embedding has ALL five u_i>=L0. Apply §3 to s_i=u_i/L0>=1, get t0 in [0,T] and a triple whose full-self phase t0 u_i/L0 lies strictly in I_epsilon. Define free circle character chi by chi(generator t)=t0 r/(2L0), killing torsion. Let h_i=t0 u_i/(2L0), so 2h_i is in I_epsilon mod1 on the chosen triple. There exists beta_i=0 or1/2 so that
    h_i−beta_i mod1 lies in (1/6+epsilon/2,1/3−epsilon/2).
Use offset beta_i on ring i, with three equal half-open sectors of its angle-character. All its self steps have phases in I°=[proper band interior] up to sign. The free phase of a selected actual cross, up to sign, is t0 w_ij/(2L0), which differs from h_i+h_j by <epsilon. Moreover beta_j−beta_i≡beta_i+beta_j≡−(beta_i+beta_j) mod1, since each beta in {0,1/2}. Thus after offset, BOTH signs of this cross phase differ by <epsilon from ±((h_i−beta_i)+(h_j−beta_j)) mod1, whose sum lies in (1/3+epsilon,2/3−epsilon); the negative interval is the same modulo one. Both cross directions are proper. This works simultaneously for ALL actual crosses among the chosen triple, including a genuine CORE TRIANGLE, not only paths. No cyclic parity obstruction is omitted: the half-turn offsets were induced by the individual half-phase parities.

Every triple of roots is a valid selector: two cores+one outsider or one core+both outsiders give selected paths, all three cores give triangle. The resulting triple is three-colorable as required for original six-color extension. This is a contradiction to full-square residual.

## 5. Uniform absolute Weil height of all all-infinite self and cross units

No embedding can have min_i u_i>=L0. Since |m_i| are fixed integers, select one root i* of minimal |m_i|, which realizes min_i u_i at EVERY embedding with |t|!=1. At embeddings with |t|=1 all u_i zero. Hence
    log max(|sigma(x_i*)|,|sigma(x_i*)|^-1) < L0
at every embedding, and x_i* algebraic unit gives h(x_i*) <= L0/2.

Use the adjacent-pair height growth inequality already proved in square-adjacent-height-propagation.md: at any actual edge between non-torsion self units, with equal principal finite-place ideals (unit t), h(x_j)<12h(x_i)+11. Its proof only requires b²!=−1 for b=x_i−x_i^-1, automatic when x_i is non-torsion. The actual K5-minus-one-edge graph has diameter at most two. Propagation thus yields h(x_i)<72 L0+143 for every self. Finally each a_i=x_i−x_i^-1 has h(a_i)<=2h(x_i)+log2, and the reciprocal quadratic cross trace C=a_i/a_j+a_j/a_i+a_i a_j gives h(C)<=3(h(a_i)+h(a_j))+log3; for unit z, 2h(z)<=h(C)+log2. Thus all nine cross heights also bounded by an absolute constant.

The uniform bound is independent of torsion factor orders, [Q(t):Q], or conjugate house of t. This establishes the absolute-height bound for the all-infinite unit branch. It does not give an absolute bound on h(t) from below: no uniform free-exponent or degree bound is asserted for the all-infinite case. Nor does bounded height alone in unbounded degree imply finiteness (Northcott needs a degree bound). Full square and plane remain unresolved.

## Replay and review

Companion verify-strict-three-of-five-speeds.js performs the exact integer triple classification (49,334 primitive tuples after elementary exclusions, only two sporadics) and all 43 sporadic anchored five-speed completions. Author replay PASS. Uses standard Minkowski convex-body theorem and elementary Fourier weak convergence; no unverified external computation, no house lower-bound assumption, no approximate negative search. Independent double review completed.
