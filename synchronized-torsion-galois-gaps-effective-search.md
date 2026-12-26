# Effective search procedure for the synchronized torsion-gap order bound

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This is a theoretical EFFECTIVIZATION of the qualitative boundedness theorem in synchronized-torsion-galois-gaps-bounded.md. It provides a terminating exact finite-certificate search for some absolute integer bound, but no numerical bound has been computed. It is not a claim that the remaining finite torsion triple set has been eliminated.

## 1. Computable positive mixed-gap test

For θ∈T³ put s_i=|sin(pi θ_i)| and
    D_ij=|s_i−s_j|−2 s_i s_j.
Define
    F(θ)=(s_1 s_2 s_3) max(0,min(max_{i<j}D_ij, −min_{i<j}D_ij)).
This explicitly computable continuous periodic function is nonnegative and positive exactly on the open finite mixed-gap set M of the prior paper: when all s_i>0, the sign of D_ij is the sign of |R_i−R_j|−1. At any singular coordinate F=0. It has a computable modulus of continuity (all operations are bounded Lipschitz on compact domains). Thus standard constructive trigonometric approximation (e.g. Fejer kernels with uniform modulus bounds and rational approximations of their coefficients) supplies a computable sequence of real trigonometric polynomials P_j with rational complex Fourier coefficients and rigorously certified uniform errors ε_j→0. These approximations need not be positive.

## 2. Compact class of limiting orbit measures

An abstract limiting relation assignment consists of a primitive sublattice L⊂Z³ of rank<=2 and a homomorphism c:L→Q/Z. For any frequency in L assign its finite rational value c(ℓ); others are tagged infinity. Require all standard coordinate frequencies e_i and pair sum/difference frequencies e_i±e_j (i<j) to be either tagged infinity or assigned a nonzero rational value. For each such assignment take the measure μ given by the prior theorem: the equally weighted primitive-multiplier Haar cosets of L with the rational values c on a basis. Its Fourier coefficient at ℓ equals normalized Ramanujan sum of the order of c(ℓ) when ℓ∈L, and 0 otherwise.

This class of measures is sequentially compact. To verify directly, take any sequence of assignments and diagonal-extract over countably many frequencies so each is either eventually a fixed finite rational value, or its finite orders tend to infinity (allow also infinity tags). The eventual fixed-value frequencies form a subgroup with additive c, and the subgroup is primitive: if aℓ has fixed finite order d, then in each sufficiently late assignment ℓ is also in that assignment's primitive lattice and its finite order divides |a|d. At least one fixed coordinate is tagged infinity along a subsequence (all lattices rank<=2), so the limiting lattice rank<=2. The special nonzero restrictions persist. Ramanujan estimates and Fourier uniqueness give weak convergence to the measure of this limiting assignment.

By the prior line lemma and pair-phase marginal argument, every such μ satisfies integral F dμ>0: otherwise its positive-dimensional Haar cosets avoid M, all absolute sines coincide, but both sum and difference marginals of every distinct pair give zero mass to phase zero. The class is compact, so
    δ := inf over these μ of integral F dμ > 0.
This number need not be evaluated for the procedure below.

## 3. Finite label constraints

For integers K>=2, B>=2, label every ℓ in the finite integer cube [-K,K]^3 by either an exact rational value mod1 of order<=B, or a LARGE tag (order>B). Include the following finite tests, each necessary for actual rational phase triples of common orbit denominator arbitrary:
1. If ℓ,k,ℓ+k are in the cube and any two of their three labels are exact, use addition or subtraction to obtain the third rational value. Require that exact label if its order<=B; otherwise require LARGE. Also require ℓ=0 label zero.
2. For any ℓ and positive integer a with aℓ in the cube (ℓ nonzero), if aℓ is exact of order d and ad<=B, require ℓ exact and a times its value equal to the given value. This holds since order(ℓ phase) divides ad.
3. The standard coordinate and pair sum/difference labels must not be exact zero. At least one coordinate has LARGE, expressing the case to be excluded in order to certify B.

All constraints are decidable over finite rational labels. There may be spurious assignments, which is harmless. Their limiting behavior as K and B tend to infinity is controlled: diagonal extraction of exact fixed values versus diverging orders/LARGE tags yields an assignment of Section 2. Indeed rule 1 gives additive finite relations, rule 2 gives primitivity, and rule 3 gives the nonzero special frequencies and rank<=2 (choose subsequence with same LARGE coordinate index).

For a finite label assignment define bounded Fourier coefficient intervals: exact label of order m gives exactly μ_Mobius(m)/φ(m); LARGE gives the interval [-sqrt(2/(B+1)),sqrt(2/(B+1))], since φ(m)>=sqrt(m/2) for order m>B. This follows from the same primitive multiplier Fourier formula as in the prior theorem. For rigorous arithmetic use any rational upper approximation to sqrt(2/(B+1)) tending to zero.

## 4. A finite order-bound certificate and why search terminates

Given one P_j with frequencies inside the cube, compute for every surviving label assignment the exact lower bound on integral P_j over orbit measures: sum its fixed-frequency terms plus the minimum possible contribution of LARGE terms using the coefficient bounds (or conservatively subtract their coefficient absolute values times a rational upper bound). Subtract its certified uniform error ε_j to lower-bound integral F. If this is strictly positive for EVERY surviving label assignment, the integer B is certified as an absolute upper bound: an actual synchronized triple with any order>B has an allowed label assignment, but its orbit avoids M and has integral F=0, contradiction.

All tests are finite; dovetail over j,K,B (with required frequencies in cube), enumerating all rational label assignments and checking lower bounds. This algorithm terminates. Indeed take a fixed j so ε_j<δ/4, where δ>0 exists from Section 2. If no sufficiently large K,B passed with this j, select a sequence K_n,B_n→infinity of failing stages and a failing surviving label assignment from each. Their diagonal limit yields an assignment of Section 2. For each frequency of the FIXED polynomial P_j, its fixed-order coefficient stabilizes, or its coefficient and error bound tend to zero by the Ramanujan estimates. Thus along the subsequence the computed lower bounds converge to integral P_j dμ−ε_j, which is at least δ−2ε_j>0. This contradicts failure of every selected assignment. A finite successful stage must exist.

No estimate for the runtime or size of the certified B is asserted. The simple brute-force enumeration is far too large to attempt without additional symbolic pruning or quantitative analysis. Once an effective B is found, the finitely many phase triples of denominators <=B can be checked exactly by algebraic cyclotomic arithmetic, including boundary equality. The bound algorithm is independent of the full rank-eight proof and does not by itself exclude every bounded triple.

## 5. Scope

In the rank-one configuration with three torsion core selfs and all three core cross units non-torsion, the previous synchronized-gap application applies and this gives a constructive finite reduction in principle. Neither a numerical order cutoff nor a complete unit-generator closure has been obtained yet.
