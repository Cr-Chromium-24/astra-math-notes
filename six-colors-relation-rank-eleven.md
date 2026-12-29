# Eleven independent integer direction relations suffice for ordinary six colours

Research manuscript, 29 December 2026. Two independent proof reviews passed: [first](six-colors-relation-rank-eleven-independent-review.md), [second](six-colors-relation-rank-eleven-independent-review-2.md). The six-direction input uses the explicitly cited Wang–Xue 3D symmetric flatness preprint theorem, not reproved here. Theorem: every finite menu of distinct unoriented actual unit vectors in the plane with integer relation rank s=N−dim_Q span_Q(direction vectors)≤11 is ordinarily six-colourable, irrespective of its number N of directions. The ordinary six-colouring may be lifted from a many-to-one torus homomorphism, not necessarily a six-band character. The previously proved s≤6 six-band theorem is used; the earlier s≤7 ordinary result is superseded as a universal bound, but all earlier statements remain valid.

**Dependencies:** the complete six-direction three-band theorem (triangle and no-triangle proofs distinctly reviewed, as indicated in the project record), the existing two-relation three-band theorem, the half-character lifting lemma, and the 23-direction construction with the new robust Haar flexibility in `robust-23-wave-torus-flexibility.md`. The robust wave inequalities are verified by `verify-robust-wave-torus-constants.js`. The abstract matroid operations use the classical Edmonds matroid intersection/union rank formulas (e.g. Schrijver, *Combinatorial Optimization*, Ch.41; [Oxley, Matroid Theory, Ch.11.3](https://www.math.ens.psl.eu/~benoist/refs/Oxley.pdf) or Edmonds' original matroid partition result). There is no independent reproof of the external flatness theorem underlying the six-direction result, and no claim about general s≥12 or plane six-colourability. The probabilistic argument below is an exact existence proof with strict Haar measure inequalities, not a finite simulation or an assumed random model for actual plane colourings.

## 1. The group and its binary relation-column and rational direction matroids

For a finite direction list S={u_i}, choose one actual vector from each unoriented axis. The subgroup G=∑ Z u_i is a finitely generated torsion-free abelian group with rank r=dim_Q span_Q(S). The relation lattice L=ker(Z^N→G) is primitive of rank s=N−r. Because the exact sequence splits over the integers, its reduction modulo2 is exact
0→L/2L→F2^N→G/2G→0.
Write C=L mod2 as the binary row subspace of dimension s, and write c_i for its relation-basis matrix columns. On S the column matroid of these c_i is denoted M_C with rank r_C, and the matroid of actual rational unit-vector directions is M_Q with rank r_Q. These are different, neither is radial cycle rank.

Recall the half-character lemma: if a basis J of the column matroid M_C admits a three-band character on the group it generates, the whole menu has a six-band character. Its complement is an actual basis of G/2G by the exact sequence (a relation supported on the complement and zero on the column basis must vanish). Extend the three-band character to G, take a half-character, and adjust its root by an arbitrary binary homomorphism on that complementary basis. The two roots on each J direction are in the six-band interval, and one root on each complementary direction lies in [1/4,3/4]. Complete proof in the prior half-character lifting manuscript. By the newly proved six-direction three-band theorem, this always works if s≤6; and at arbitrary s it works if a column basis J has actual relation rank≤2, by the earlier two-relation theorem.

## 2. A stronger flexible half-shift lemma on a rational flat

Let F⊆S be a core, with rational span U=span_Q(F) and subgroup H it generates. Assume F already has a six-band character f:H→R/Z; let E=S\F. Define k=r_C(E). Suppose there exist k outside directions J⊂E whose C columns form a basis of span_C(E), and whose actual rational vectors are independent modulo U. Then the entire original menu has a six-band character.

Indeed H plus the integer span of these J directions is an additive direct sum, so extend f to this group by assigning phase 1/4 to each J direction. Extend that character to G (by the elementary subgroup Smith normal form and divisibility of the target circle, as in the half-character proof). Call it θ0. On F retain every phase. On each outside direction not in J choose a bit b_i∈{0,1} such that θ0(u_i)+b_i/2 lies in the six-band interval [1/6,5/6]; one of two antipodal phases always lies there. On J both choices are safe because initial phase 1/4 becomes 1/4 or3/4. Choose their bits to solve the linear equation
∑_{i∈J} c_i b_i=−∑_{i∈E\J} c_i b_i
over F2. This is possible since the J columns are a basis of the outside column span. Give every F bit zero. Then the resulting full bit vector annihilates C, or equivalently annihilates the modulo2 reduction of every actual integer relation, so it defines an additive homomorphism G→Z/2. Adjust θ0 by half this homomorphism. All directions are now safe, including every original F direction unchanged.

This lemma does **not** assume F directions vanish modulo2 or that the inside/outside C spans split; just the selected outside column basis and its independent actual rational image. It is an unbounded sufficient condition that is stronger than the original half-character lift in some regimes.

## 3. Flat enlargement by matroid intersection

We derive a common reduction applicable to any s≥7. If the matroids M_C,M_Q have a common independent set of cardinality s−2, extend it to an M_C column basis. That basis has s entries and actual rational rank at least s−2, hence relation rank at most two. It has a three-band character, so the original half lift solves the menu.

Otherwise the matroid intersection formula on the finite ground set S gives some A⊆S with
r_C(A)+r_Q(S\A)≤s−3.
Take F to consist of *all* directions lying in the rational subspace U=span_Q(S\A). This is the rational flat of S spanned by the complement. Let r_F=dim_Q U and k=r_C(E), E=S\F. Then E⊆A and consequently
r_F+k≤s−3.                                            (I)

At any step of the following iteration take F to be an actual rational flat, retain invariant (I), and denote its own integer relation rank by s_F=|F|−r_F. If s_F≤6 it has a six-band character by §1. Test the two matroids on E: its C column matroid (rank k) and the actual rational vector matroid after quotienting by U. If there exists a common independent k-set, it is exactly the flexible set J of §2, so we have the desired full six-band character. (This includes k=0.)

If no such common independent k-set exists, matroid intersection gives A'⊆E with
α+β≤k−1, where α=r_C(A'), β=dim_Q span of the images of E\A' in V/U, V=span_Q(S).
Enlarge the rational subspace U to span_Q(U∪(E\A')) and take the whole new rational flat F'. Then r_F'≤r_F+β, its outside set E'⊆A', and k'=r_C(E')≤α. Consequently
r_F'+k'≤r_F+k−1.
The outside binary rank strictly decreases. Thus this iterative process either yields a six-band character or reaches a step with s_F≥7, while retaining (I). No upper bound on the number N of directions enters; the process stops after finitely many strict rank decreases. It remains to handle that core step by the ordinary torus-extension lemma below. Note the distinction between the rational flat step and projected relation-matrix absorption: the latter need not produce a rational flat, and will not use this iteration again.

## 4. Projected relation constraints for a core

Fix any core F⊆S (not necessarily a flat for this section), outside E, and let L_F be the part of the actual integer relation lattice supported on F (extend such relations by zeros). The quotient L/L_F identifies with its image under projection to the E coordinates, so is free abelian of rank
d=s−s_F.
Choose an integer basis of this quotient, lifted to full relations. Their outside coefficients form a d×|E| integral matrix R of full rational row rank d; the corresponding core-vector sums h_j in the real plane are known. Here k=rank over F2 of R mod2 is exactly r_C(E): the projected full relation lattice has rows generated integrally by R. The first core palette, once chosen in §5, maps core directions to their actual rotated coordinate images in its colour torus T. Use the same notation h_j for their images there. To assign a safe torus displacement v_i to each outside direction, the entire group character exists precisely when
∑_{i∈E} R_{ji} v_i + h_j=0 in T, all j=1..d.
Core-only relations are already satisfied, and the chosen quotient basis generates all remaining relations modulo them. Thus no original relation is omitted.

Below we change the core by absorbing some actual outside directions **before fixing its colour palette**. If absorb A⊆E leaving X=E\A, then the new projected relation lattice is exactly the projection of the old one to X. Hence its ranks are
d'=rank_Q(R restricted to X), k'=rank_F2(R restricted to X mod2).
This is not an assumption of primitive projection; it follows because all actual original relation rows are still represented by projecting the same quotient onto the remaining coordinates. Build a fresh integer basis of the new projected relation lattice at each stage. These rank changes are exact.

## 5. A torus extension with absorption budget d+2k, for d≤4

**Lemma.** Suppose the current core has |F|+d+2k≤23 and d≤4, with d,k the projected relation ranks of §4. Then the complete menu is ordinarily six-colourable. The number of actual extra directions that must be absorbed into the core before choosing its wave palette is at most the original d+2k.

Here is the combinatorial absorption algorithm and final continuous construction. At each stage form R as in §4. If d=0, there are no further relations, choose the core's 23-direction wave palette and assign arbitrary safe shifts to all extras. Otherwise choose an integer row basis so its first k reduced rows are independent over F2 and its final d−k rows have all-even coefficients. Such a row basis exists because Gaussian elimination over F2 uses invertible elementary row operations, which lift to unimodular integer operations. Carry out the same operations on h. Let M be the matrix formed from the first k rows unchanged, final d−k rows divided by two. Its rational rank remains d and its rational column matroid is the same as R; its entries are integers. Let P be the binary column matroid of R (equivalently of the first k rows), rank k.

### 5.1. Matroid union and full-coloop absorption

Try to select pairwise disjoint sets J_+,J_-,I⊂E, each of J_+,J_- a binary column basis of P, and I a rational column basis of M. The standard matroid union formula for two copies of P and one of M is
max{|U_1∪U_2∪U_3| : U_1,U_2 independent in P, U_3 independent in M}
= min_{X⊆E} (|E\X|+2 r_P(X)+r_M(X)).
The desired packing exists if this maximum equals 2k+d: their sizes cannot exceed k,k,d, so equality in the total union size ensures disjoint full bases. If it fails, choose a minimizing X with
|E\X| < 2(k−r_P(X))+(d−r_M(X)).
Absorb the actual directions E\X. By §4, their cost in extra core size is strictly less than the drop of the potential d+2k. Rebuild the matrices and repeat.

If the packing succeeds, put Y=E\(J_+∪J_-); its rational M column rank is d by the included set I. A coloop is a column whose deletion lowers rational column rank. If some coloop of M restricted to Y is also a coloop of the full M on E, absorb this one actual direction; the full rank d decreases by one, and the projected binary rank cannot increase. Its unit cost is at most the drop in d+2k. Rebuild and repeat. Thus every absorbed direction is paid for by this nonnegative integer potential, and the process terminates safely with an enlarged core of at most 23 directions, d≤4 unchanged or reduced. It either has no remaining relation or has a packing with NO restricted coloop also a full coloop. No wave geometry has yet been chosen, so there is no risk of invalidating an already fixed phase assignment when absorbing.

In the latter case obtain the robust 23-direction wave palette of the enlarged core (all core directions actual), with the safe rectangle Q, doubled set D=2Q, flexible doubled subsets V_+,V_- and their measures
Haar(T\D)=ε,  Haar(V_+)=Haar(V_-)=f,
f>4ε,  2ε<1/4.
The periods and two independent 2-torsion shifts t_+,t_- are exactly as in the robust-wave manuscript. Every doubled class w in V_± has a specified pair of roots in Q differing by t_±. Also 0∈D. We use here normalized or actual period torus interchangeably (Haar invariant); all equations below are equations in that same torus.

### 5.2. Solve the doubled equations with probabilistic choice inside D

Introduce doubled variables w_i=2v_i. For each odd row j≤k impose
∑ R_{ji} w_i = −2h_j;
for each even row j>k impose
∑ (R_{ji}/2) w_i = −h_j.
This is the M system with prescribed torus targets. In odd rows it will leave only a 2-torsion error in the undoubled equations, corrected later; even rows will already hold exactly.

For i∈J_+ independently choose w_i with normalized Haar distribution on V_+; for i∈J_- independently choose distribution on V_-. Their bounded densities are ≤1/f. Do not choose their actual root signs yet.

Let c be the number of rational coloops of M_Y. These columns are linearly independent modulo the span of the non-coloops, and that non-coloop span has rank d−c; otherwise a nontrivial combination of a coloop with the other columns would contradict its coloop property. Choose a rational basis of the non-coloops, and for each basis column choose one further nonbasis non-coloop with nonzero coefficient in that basis coordinate in its expansion. Such a column exists for every basis coordinate because no basis column under consideration is a coloop of M_Y. Keep the union of these columns (at most 2(d−c)), along with all c coloops. This active subset B of Y has full rank d and exactly those c coloops; every additional selected column belongs to a dependence with its basis, and every selected basis column is in such a dependence with one additional column. Zero columns need not be kept. All inactive variables in Y are fixed to w_i=0∈D.

Conditional on the independent preset J values, the remaining M_B equations are a surjective integer torus matrix map T^B→T^d, since the real matrix has full row rank (lift any targets to real vectors and solve there). Choose Haar probability on its affine solution fibre (translate Haar of the compact kernel). Conditional sampling can be made measurable, for example by integer Smith normal form, choosing deterministic representative lifts of the target, then adding a uniform kernel element. No independence of these remaining variables is asserted or needed.

**Non-coloop marginals.** A non-coloop active column gives a nonzero component in some real vector of the kernel of M_B: its column is in the real span of the others. Consequently the associated coordinate projection of the compact torus kernel is surjective onto T (scale a real kernel vector by a freely chosen real two-vector before reducing coordinates modulo the period lattice). Haar pushes forward to Haar. Conditional on every preset value, each such coordinate has uniform marginal on T, and its probability of missing D is exactly ε.

**Coloop marginals.** Let i be one of the c coloops. There is a nonzero rational row functional on M killing all other columns of Y and not killing column i. Clear denominators and divide entries by their gcd to choose a primitive integral row functional λ. The resulting equation has the form
g w_i = b − ∑_{j∈J_+∪J_-} n_j w_j
for nonzero integer g. At least one n_j is nonzero, since otherwise i would be a coloop in the full M on E, excluded by the absorption test. Conditional on the preset values the marginal w_i is uniform among ALL the |g|² roots of this equation. To check completeness of those roots, extend λ to an integer row basis (primitive functional), so the first transformed row has only g at coordinate i among B. After assigning any such root to w_i the other B columns have rank d−1 in the remaining rows, hence the other target equations are solvable in the torus. The kernel projection onto w_i is therefore the full g-torsion subgroup, and conditional Haar pushes to the uniform fibre. This also covers g<0.

Unconditionally the right-hand side of the g-equation has density ≤1/f with respect to Haar on T: at least one independent preset w_j has density ≤1/f, multiplication by its nonzero integer n_j preserves Haar and cannot increase this upper density bound, and adding the other independent variables and a constant retains the bound (convolution/translation). Conditional uniform choice of every g-root then implies the unconditional marginal of w_i also has density ≤1/f. For example, integrating a set over the g-root average and using the Haar pushforward under multiplication by g shows its probability is at most Haar(set)/f. Thus each coloop's probability of missing D is at most ε/f. We do not assume that the preset variables are independent of the realised fibre root, only that their own draws are independent, as specified.

Applying the ordinary union bound to the c coloop and at most 2(d−c) non-coloop active marginals gives
Pr(any active w_i outside D) ≤ c ε/f+2(d−c) ε < d/4 ≤1,
for d≤4, since f>4ε and 2ε<1/4. (If there are zero active variables the conclusion is immediate; otherwise strictness follows from the positive count and strict constants.) Thus some choice satisfies every doubled equation and assigns every outside coordinate w_i∈D. All J coordinates and all inactive Y coordinates are in D automatically. This is exact positive probability; no numerical simulation is used.

### 5.3. Correct the odd equations by the two flexible bases

Choose a half-root v_i∈Q for each w_i∈D. For each i in J_+ or J_- choose a root in the appropriate specified pair with the other root differing by t_+ or t_-, respectively. Then every even row j>k satisfies the original undoubled equation because R_j=2M_j. In each odd row the undoubled error has double zero, hence is a 2-torsion vector of T, and can be uniquely written in the two binary components for the independent t_+,t_-.

Flipping v_i by t_+ on a member of J_+ toggles that component of the errors in exactly its R mod2 column; all these flips preserve Q. The J_+ binary columns form a basis of the k-dimensional row parity space, so choose the flips to cancel every first-component error in the k odd rows. Independently use the disjoint J_- basis with t_- flips to cancel every second-component error. Even rows are unaffected because their coefficients are all even. The original full relation system now holds. The projected quotient basis and the core-only relations together enforce every actual integer relation, so this defines a group homomorphism from G to the wave colour torus, preserving actual core coordinate shifts and mapping each added direction to a safe displacement.

Finally, apply the wave torus palette to this homomorphism on the group after one common generic torus translation. The seam set has Haar measure zero. Since G is finitely generated, it is countable; the union of all translates of the null seams by the images of its elements is still Haar-null. Choose an origin outside it. Every actual edge in the direction graph maps to a safe displacement (the core ones by the robust wave construction, all others by Q), and endpoints avoid seams. This is a proper ordinary six-colouring on G. Translate individually to the additive cosets in the full plane for the same finite menu. We do not require continuity of this ordinary colouring on the original plane.

Thus the lemma is established, including the number of directions absorbed into its core. The only external general algebraic facts are classical matroid union, elementary integer row operations/Smith normal form, and elementary Haar measure on compact tori; all probabilistic bounds and safe shifts are explicit.

## 6. Universal dispatch through relation rank 11

Take s≤11. The s≤6 case has a six-band character already. For 7≤s≤11 apply §3. Either we obtain a six-band character by the original half-lift or by the flexible flat enlargement, or we reach a rational flat F with s_F≥7 and r_F+k≤s−3. Its projected relation rank d=s−s_F≤4 and binary rank k≤d. Its size is |F|=r_F+s_F, hence
|F|+d+2k = s+r_F+2k ≤ 2s−3+k ≤ 2s−3+(s−7)=3s−10≤23.
Every hypothesis of the robust torus extension lemma holds. This gives an ordinary six-colouring of the full actual direction graph. This final calculation includes all possible rational ranks, outside binary ranks and huge numbers of original directions.

Consequently any hypothetical finite non-six-colourable unit-distance realization in the plane needs at least twelve independent integer relations among its distinct unoriented selected unit directions, in addition to the separately proved at least 24 distinct directions, and the separate radial-cycle restrictions. This is a strict improvement of the previous rank-seven ordinary theorem, but it gives no assertion that a rank-twelve obstruction exists or that a full plane six-colouring follows. The new torus extension lemma at quotient rank at most four is independently useful whenever its core-size budget holds, even at unbounded original relation rank.

The deterministic safe-rectangle extensions in the robustness manuscript also give the intermediate rank-nine and rank-ten conclusions without the Haar argument, but the single rank-eleven theorem subsumes their universal statements. Their geometric safe-rectangle/root properties remain useful, not additional independent proof claims.
