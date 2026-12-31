# Cold1 independent review: characteristic-three specialization of the actual Gram ring and the ternary obstruction lists of relation rank at most three

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**Verdict: PASS as stated.** The theorem gives a genuine nonvanishing F3 character on the true integer group M under the stated condition on the actual Gram ring. The proof is characteristic-three linear algebra plus a small, complete finite classification. Neither arbitrary high relation rank nor all actual Gram rings are covered. I checked the frozen 31 December 2026 author note independently, reran the full provided JavaScript, and implemented a second exhaustive classification without its subset signed-sum DP or its row-generator orbit traversal.

## 1. Exact functional problem

M is finite-rank free abelian, being a finitely generated torsion-free subgroup of the real plane viewed additively. The marked residues span the true V=M/3M, of dimension r, so the full relation dimension is |A|−r. For an indexed subset S the kernel W_S in that same V embeds in the full kernel by zero extension. A value list on S extends to a linear functional on V precisely if it annihilates the true W_S; take the induced functional on the marked span, then extend to a basis. Hence relaxing the ith nonzero requirement allows an arbitrary value at i, still with respect to this same V. The minimality argument does not switch to intrinsic residues of a subgroup. In particular, lifting a row from W_S to integers produces a sum in 3M, not necessarily zero over the real plane, nor necessarily in 3〈S〉.

Choose an inclusion-minimal obstructing S. For a row basis of W_S the column equation requires a linear combination with every coefficient ±1 to vanish. Relaxing any one column's sign permits zero there and nonzero values elsewhere, and the relaxed coefficient must actually be zero or it would already solve S. A zero column cannot occur (choose its coefficient freely). Two nonzero proportional columns cannot occur either: fixing all other coefficients from a relaxed solution, the sum of two signed coefficients on that one line can realize each of 0,1,−1 once the independent orientation signs are absorbed. The original pair could both be made nonzero, a contradiction. Thus the columns form a spanning simple subset of the projective points of F3^s, s=dim W_S≤3. Orienting an actual unit vector or changing row bases implements the column signs or GL action without changing normalized unit lengths; s=0 is never an obstruction.

## 2. Complete exact classification

I reran the supplied JS as written. The mask/orbit pairs returned were [1,1] at rank one; [15,1] at rank two; and [187,234], [127,78] at rank three with exactly the printed six- and seven-column representatives. The signed-sum recurrence tests every mask of the normalized projective points. If no full signed sum vanishes, relaxing i succeeds exactly when deleting i leaves a signed zero-sum, since its newly permissible value is zero. The spanning test by nonzero annihilating row, elementary GL row generators, normalization up to ±1, and comparison by deleting the ENTIRE orbits from the enumerated set all check out.

My independent enumeration iterated every coefficient word in {0,+1,−1}^l for l=1,4,13, marked its support iff its signed sum was zero, filtered missing full support with all one-deletions present and full row span, then enumerated ALL 3^(s²) candidate square matrices directly. I rejected a matrix if it killed any projective point and applied each remaining matrix to each listed representative. Exhaustive data:

| s | projective labels | coefficient words | nonsingular matrices | disjoint full orbit sizes |
|---|---:|---:|---:|---|
| 1 | 1 | 3 | 2 | 1 |
| 2 | 4 | 81 | 48 | 1 |
| 3 | 13 | 1,594,323 | 11,232 | 234 and 78 |

Equality with the complete minimal-mask set was checked pointwise, not inferred from cardinalities. The rank-three masks correspond respectively to e3,e2,e2−e3,e1,e1+e3,e1+e2 and e3,e2,e2+e3,e2−e3,e1,e1+e3,e1−e3. The finite numerical exhaustions use only small exact integers.

## 3. What the Gram specialization proves

For the true unital R_A⊂R, 3R_A=R_A iff 1/3 is in R_A. Otherwise a maximal ideal above 3R_A gives a field k of characteristic exactly three; the argument needs neither a real nor an F3-valued reduction. For any Z-basis of M its Euclidean Gram matrix has entries in R_A by integer expansion in A. Every 3×3 minor vanishes identically in that ring by the physical two-dimensional realization. Reduction therefore bounds the bilinear rank on M⊗k by two. Quotienting by its radical makes the reduced symmetric bilinear space nondegenerate of dimension at most two; a marked unit retains norm square one, in particular does not die there. A row relation lifts to a sum in 3M, which maps to zero in M⊗k; all row relations needed thus persist into its radical quotient. There is no appeal to Euclidean positivity after specialization.

For unit x,y,z in that quotient with x+y+z=0, expansion of B(x+y,x+y)=1 gives B(x,y)=1 in characteristic three. Then y−x is isotropic and perpendicular to x. The line kx is nondegenerate; its orthogonal complement has dimension ≤1 and is nondegenerate. Even over a non-real field, a nondegenerate one-dimensional form has no nonzero isotropic vector. Thus y=x and z=−2x=x.

In the rank-one list the nonzero unit would have to vanish. In rank two, x2+x3+x4=0 forces x3=x4 so x1+x3−x4=0 forces x1=0. In the six-column rank-three list the two triples force x3=x5=x6 and x1−x3+x5=0 kills x1. In the seven-column list the two triples force x3=x4 and x6=x7, and x1+x3−x4+x6−x7=0 kills x1 again. These are equations for actual specialized unit images in the normalized orientations, not abstract Euclidean lift claims. Exhaustion of the minimal supports consequently supplies a genuine functional on V and hence M.

## 4. Additive alternative at relation rank ≤2

L_A is generated as an additive group by a finite basis list of norm squares and the polarizations 2〈b_i,b_j〉 (from taking differences of norm squares). It contains all integer-combination norm squares and is contained in R_A. In the nonempty unit case 1 belongs to it; absence of 1/3 means 1 represents a nonzero class modulo 3L_A, on which some F3-linear map takes value 1. For its additive pullback λ, the difference ||x+3y||²−||x||²=3(2〈x,y〉+3||y||²) belongs to 3L_A. Thus Q=λ(||·||²) is well-defined on the TRUE M/3M, quadratic with the parallelogram identity, and all marked values are one. The rank-one case is impossible since Q(0)=0. In the rank-two case v1=v4−v3 and v2=−v3−v4, so 2=Q(v1)+Q(v2)=2Q(v3)+2Q(v4)=4 in F3 is a contradiction. No two-dimensional physical-space assumption is needed in this corank-two additive variant; nothing here removes the ring hypothesis in the corank-three theorem.

For a=(1,0), b=(17/18,√35/18) one has ||b||²=324/324 and ||a−b||²=1/9, so v=3(a−b) is a distinct unit in 3M for the three-mark menu. Its residue cannot be nonzero under any functional. Meanwhile 1−〈a,b〉=1/18 implies 1/3 is in the ring. For just a,b the ring still contains 1/3, yet their rational independence gives a ternary character immediately. The examples establish the exact logical direction claimed, not failure or success of a full outer configuration.

## 5. Application and limits

Within the actual old partition F=A⊔B with central factor on M and genuine binary parity on 〈B〉, a ternary character of the *true* central factor and heights all nonzero mod 3 suffice by the prior Prüfer-dilation theorem. That theorem uses extension to the divisible 3-primary circle subgroup followed by changes of unit multiplier and height translation; it does not need the ternary character to extend ternarily to all G, nor a global binary character. If speeds are normalized on the rank-one K, the same argument may be performed on M+〈E〉 using its primitive integer height, and the final circle character then extends to G. This covers the two stated speed patterns, any actual finite visible torsion, including the 0013 order-four affine exception. If no such eligible inner partition exists, or if every eligible one has 1/3 in the relevant ring, there is no conclusion of non-P. No statement about unrestricted high m3, all density-five menus or the chromatic number of the plane follows.

**Disposition:** Accept the ring theorem, the restricted stronger additive test and the conditional P application. The distinctions between reduction in the actual ring, true mod-three dependencies, physical minors, and arbitrary ambient saturation are all preserved.

