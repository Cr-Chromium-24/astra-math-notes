# Even-column torus extension and the full-binary-rank one-deficit theorem

Research manuscript, 29 December 2026. Two independent proof reviews passed: [first](even-basis-and-full-binary-one-deficit-cold1.md), [second](even-basis-and-full-binary-one-deficit-cold2.md). This uses the exact robust six-wave safe set S and two-variable sum theorem, and the new dense one-defect extension. The separate [two-loop theorem](six-colors-relation-rank-twelve.md) establishes universal relation rank twelve without using this manuscript. In particular, read all full-binary-rank hypotheses carefully: short-support blocks of binary rank smaller than rational rank may behave differently.

## 1. An even rational basis

Let R be a full-row-rank d-by-N integer matrix with d<=8. Suppose it has a rational column basis J of size d such that EVERY entry of these basis columns is even. Assume no column of J is a rational coloop of the whole matrix R. Then for any prescribed target b in the d-fold robust colour torus, there is an exact solution Rv=b with all shifts in Q (and hence S).

Proof: for the nonbasis variables j in E\J choose v_j independently uniformly in Q. The actual horizontal circle marginal of each is uniform on an interval of length 2a>17/18, with bounded density 1/(2a). Solve
\[
 (R_J/2) w=b-\sum_{j\notin J} R_j v_j
\]
on the torus, choosing uniformly from its nonempty finite fibre. The matrix R_J/2 is integral of full rank. For any basis column i choose a primitive integral row functional annihilating all the other columns of R_J/2. The resulting isolated equation is
\[
 g w_i=b_i-\sum_{j\notin J} n_j v_j,\qquad g\ne0.
\]
At least one n_j is nonzero because i is not a full rational coloop of R. Conditional on the nonbasis choices, the horizontal marginal of w_i is a uniform choice of the |g| roots of this horizontal equation. To justify this, extend the primitive functional to an integral unimodular row basis; fixing any of the |g|^2 full torus roots leaves the other d-1 rows surjective on the other basis variables. Hence the finite uniform Haar solution projects uniformly to all these roots, and projecting horizontally gives each horizontal root exactly |g| times with equal probability. This is the same finite-fibre argument as in the earlier robust extension, here used for a fully square basis.

Multiplication by a nonzero integer and convolution with an independent variable preserve a density upper bound on the horizontal circle. Uniform inverse-root choice does so too. Thus each horizontal w_i density is <=1/(2a). Since the doubled safe set D misses only horizontal strip of measure h=2-4a<1/9, we have
\[
 \Pr[w_i\notin D]\le h/(2a)<2/17.
\]
For d<=8 the union bound is strictly less than 16/17. Choose a simultaneous successful assignment, and for each i in J choose any safe root v_i in Q with 2v_i=w_i. Because all the basis columns R_i are even, (R_i/2)w_i=R_i v_i exactly on the torus; there is no remaining parity correction. All original equations hold. This works for arbitrary targets and doesn't assume the nonbasis physical displacements are retained. For d=0 the statement is trivial. A full coloop with an even coefficient does not satisfy the hypothesis and need not be solvable at arbitrary target.

## 2. Rank notation, deficit, and a safe binary-packing-failure block

For the whole integer matrix R of rational rank d, binary rank k, write r_Q(X), r_P(X) for the column rational and binary ranks of a subset X of the ground set E. The adjusted doubled matrix M used previously has the same rational column matroid as R. Define
\[
 \Delta(R)=\max_{X\subseteq E}\{2(k-r_P(X))+(d-r_Q(X))-|E\setminus X|\}.
\]
This nonnegative integer is the maximum deficiency of the two P bases plus one rational basis packing, by exact matroid union. For a removed set C, put q=d-r_Q(E\setminus C), p=k-r_P(E\setminus C), c=|C| and define its contribution \(\delta_C=2p+q-c\). For every additional set of columns removed from the remainder the contribution adds exactly, since both rank drops telescope. Thus the remaining matrix has deficiency <=Delta(R)-delta_C.

We describe a useful binary failure dispatch. Suppose two disjoint binary bases do not exist, Delta(R)<=2, and R has no full rational coloop. The two-copy matroid union criterion gives C with
\[
 c<2p,\qquad \delta_C=2p+q-c\ge q+1\ge1.
\]
Let X=E\C, and let L be ALL rational coloops of the restricted rational matrix on X. Since its deficiency is <=1, none of these coloops can decrease its binary rank individually: such a coloop would have rational drop one, binary drop one, cost one, contribution 2, contradictory. More strongly, removing ALL of L leaves the binary rank unchanged. To see this, if a set of t rational coloops removes binary rank t'>0, its total contribution is 2t'+t-t=2t'>1; this too contradicts the residual deficiency <=1. Let l=|L|. Their rational deletion drops rank l exactly, so the total rational rank drop of C union L is q+l, binary drop still p, and total contribution still delta_C. All remaining rational columns have no coloop. (Deleting a rational coloop cannot create a new coloop: every basis contains it, so deletion merely deletes that element from all bases.)

There is a rational row subspace of dimension q+l consisting of rows of R supported on C union L. Its integer lattice of row functionals is primitive, being the kernel of the integral map annihilating the remaining columns. Choose a basis and extend it to an integral unimodular row basis of R; its supported equations can be solved first, with arbitrary targets, if one has a safe solution method for that block. After fixing its variables, the other rows on the remaining columns have full rational rank d-q-l, exactly the intended restricted rank, and the binary rank of their remaining column matrix is the intended restricted binary rank as well (discarded rows vanish on those columns). The targets are now arbitrary but the rank/deficiency properties stay exact. This is triangular elimination, not late physical absorption.

If q=0 then this block has rational rank l and its L columns form a rational basis. They are ALL EVEN in the supported original row equations. Indeed every such row vanishes on X\L even modulo two. Since removing L did not reduce binary rank of X, it must then vanish on L modulo two. To justify the rational-basis assertion, when q=0 the original R_X still has full rank d, and its l coloops span a direct-summand l-dimensional column space complementary to the span of X\L. The supported row space identifies isomorphically with the dual quotient of that l-dimensional space. Thus the L images have independent rank l. No column becomes a full rational coloop of this supported block: a singleton-supported row in the block would be a singleton-supported row of the original R, contrary to no full coloop. Hence §1 solves the block for arbitrary targets (if l=0 simply choose its unconstrained variables in Q). Its removal leaves a matrix with no full rational coloop and deficiency <=Delta(R)-delta_C. If q>0, the same even L columns give only PART of a rational basis of the block; the even-basis theorem alone does not assert arbitrary-target solvability.

In the important case Delta(R)<=1, binary packing failure forces q=0 and delta_C=1 by the strict inequality c<2p. Thus the preceding even-basis dispatch always applies, and the remaining matrix has deficiency zero. Two disjoint full binary bases and one disjoint full rational basis exist there. With no full rational coloop, the previously proved robust horizontal-Haar method (d<=8) solves it for any target, using the usual doubled equations and torsion correction. We have therefore proved:

**Lemma 1.** Any full-row-rank projected integral relation system of rank d<=8, no full rational coloop, packing deficit <=1, and failure of two-disjoint-binary-bases packing is solvable in S for arbitrary torus targets. No equality k=d is needed. This does not rely on physical half-shift restoration. (For deficit two, a witness with q=0 similarly reduces to a residual deficit at most one, but the latter may have two binary bases and needs its own extension theorem.)

## 3. Full-binary-rank theorem for packing deficit at most one

**Theorem.** Let R be a full-rational-row-rank integer matrix of rank d<=5 whose rank modulo two equals d. Suppose Delta(R)<=1. Then every prescribed torus target Rv=b has a solution in S. No physical target hypothesis is needed and the number of columns is unrestricted.

First, no full rational coloop is possible under these hypotheses: an integer primitive row functional isolating one column has nonzero binary image because R mod2 has full row rank. Removing that column lowers both binary and rational ranks by one, giving contribution 2+1-1=2>Delta(R). If two disjoint binary bases fail, apply Lemma 1 above.

Otherwise choose two disjoint binary bases and a disjoint rational independent set whose size is d-Delta(R). This can be ensured by the matroid union formula with the rational matroid truncated to rank d-Delta(R). Indeed for every X the required inequality is
\[
 |E\setminus X|+2r_P(X)+\min(r_Q(X),d-\Delta(R))\ge 2d+(d-\Delta(R)).
\]
When r_Q(X)<=d-Delta(R) it follows from the original deficit bound; when r_Q(X)>d-Delta(R), it follows from existence of the two binary bases alone. Equality of the desired maximum cardinality forces the two binary bases full and the rational set at its target rank.

If Delta(R)=0, use the established robust Haar extension directly. Otherwise retain just the two full binary bases and the disjoint rational independent set of size d-1, fixing all other variables arbitrarily in S and subtracting their contributions from the target. The retained matrix has N=3d-1 columns, full rational rank d, full binary rank d, and deficit at most one: its displayed disjoint packing has size 3d-1, so the matroid union maximum is at least that. Therefore its lack of full rational coloops persists. There is no hidden assumption that arbitrary column deletion preserves deficit; this particular retained packing proves the bound anew.

Proceed by induction on d.
* d=0 is vacuous. d=1 can also be solved by the established one-row S+S theorem; at least two nonzero columns occur if the deficit <=1 and binary rank full.
* If there is NO nonzero rational row-space vector supported on <=3 coordinates, apply the dense one-defect theorem from \`opposite-flex-sum-and-dense-one-defect.md\`. Its conditions hold: d<=5, deficit<=2, N=2k+d-1, two disjoint binary bases, and remaining rational rank d-1.
* Otherwise choose a nonzero rational row of minimum support A, with |A|=2 or3 (no singleton coloop). The supported row subspace has rational dimension q>=1; binary drop p>=q since the original matrix has full binary rank. The deficit constraint forces q=1 and p=1: if q>=2 or p>=2, the contribution 2p+q-|A|>=2 exceeds one. The primitive integer row functional spanning the supported row lattice extends to a unimodular row basis and its equation consists of at least two nonzero coefficients, by minimal support. Solve this first equation on A for arbitrary target using the one-row S+S theorem. Fix these choices, subtract their contributions from the other rows, and discard the first row. The remaining matrix has rational and binary rank exactly d-1 (the column rank drops are q=p=1), and deficit at most \(\Delta(R)-(3-|A|)\le1\) by exact telescoping. Its target is arbitrary but the induction hypothesis handles it. No future direction is absorbed physically; all later solutions are arbitrary-target solutions. This completes the induction.

Consequently every projected full-binary-rank system of rank at most five with one unit of matroid-union deficiency is harmless for the robust wave palette, even when its projected target is not the physical one. This is stronger and cleaner than merely assuming the dense one-defect hypothesis.

## 4. Scope and the rank-twelve project

The previous flat reduction for total relation rank s=12 has d<=5 and potentially budget |F|+d+2k up to 26. If the initial deficit is large enough, the existing physical absorption proof solves it. In the critical budget 25 or26 cases, full-binary-rank (d=k) initial matrices with deficit zero or one are now solved without ANY physical absorption; this includes all their short supports and failures of two-binary-base packing. The hard remaining cases include deficit two with a two-missing-row dense block, and binary-rank-deficient matrices where a supported short row need not remove a full binary rank. The even-basis lemma handles several of these but not automatically all. In particular nothing here asserts that a general two-row, three-column block of mod-two rank one is solvable at all arbitrary targets; the rank-two theorem in the earlier safe-sum manuscript still requires two disjoint RATIONAL bases. Likewise one must not demand a singleton height-two root for an arbitrary target in a nonconstant wave palette. These were the limitations of this particular approach; the separate [two-loop theorem](six-colors-relation-rank-twelve.md), now independently reviewed, establishes universal total relation rank twelve. The present results retain their scoped independent arbitrary-target value.
