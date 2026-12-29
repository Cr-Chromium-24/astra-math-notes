# A six-band core palette with full safe doubling and two winding loops

Author-level theorem, 29 December 2026, Two independent proof reviews passed: [first](full-doubling-two-loop-sixband-palette-cold1.md), [second](full-doubling-two-loop-sixband-palette-cold2.md). Developed with GPT-6.2 Astra Ultra; not peer-reviewed. This is a different concrete six-colour torus palette from the robust physical wave and from the previously used product embedding. It simultaneously (i) embeds EVERY six-band circle character, (ii) has two independent genuine SAFE closed loops, (iii) has full doubled safe image 2S=T, and (iv) has two independent flexible torsion root pairs at one common doubled target. It gives an arbitrary-target projected relation extension with two disjoint binary bases plus a disjoint rational basis in WHATEVER integer rank, without the old Haar probability/rank bounds. It is not an all-plane six-colouring and does not yet eliminate the density-three minimal-bad case.

## 1. Explicit quotient palette, all the claimed safe points

Use real coordinates (x,z) and lattice
    Λ=Z(1,0)+Z(-1/3,1),
    T=R²/Λ.
Define the colour c(x,z)=floor(6x)+2 floor(z) modulo six. This is invariant under both lattice generators: the first increases the colour by six and the second decreases floor(6x) by two while increasing 2 floor(z) by two. Delete seams where 6x or z is integral; they are invariant under Λ and Haar-null in the quotient.

A class is SAFE if no off-seam pair at that displacement has identical colour. For any horizontal displacement Δx, the possible increments of floor(6x) are floor(6Δx), ceil(6Δx), with only the exact integer at integral 6Δx. Similarly vertical floor increments are floor(Δz),ceil(Δz). Thus:
- At Δz=0, every Δx∈[1/6,5/6] safe: horizontal floor increments from 1 through 5 only.
- At 0<Δz<1, every Δx∈[1/6,1/2] safe: horizontal increments from 1 through 3, vertical contribution 0 or2, so total from 1 through 5, not zero mod6.
- At 0<Δz<1, ALSO Δx=5/6 is safe: horizontal increment is exactly 5 and vertical contribution 0 or2, giving 5 or7. This is a genuine isolated SAFE vertical line. The exact integer increment at this boundary matters; no open horizontal neighborhood claimed.
- At Δz=1, reducing by Λ's (-1/3,1) gives (Δx+1/3,0). For Δx∈[1/6,1/2], the reduced x lies [1/2,5/6]; for Δx=5/6 reduced x=7/6 modulo1=1/6. Hence the vertical endpoints of both preceding sets are also safe. At Δz=0 they are already contained in the first safe horizontal band. All safety statements include endpoints as written and require only original off-seam colour points. The seam is not an uncontrolled forbidden-shift boundary.

Define S as the compact union in T of
    H=[1/6,5/6] × {0},
    Q=[1/6,1/2] × [0,1],
    V={5/6} × [0,1].
These are sufficient safe shifts, no claim they exhaust the full safe set. In particular when a direction group has six-band character χ, embed it by g↦(χ(g),0). A common generic torus translation avoids countably many translated seams, giving a proper six-colouring on every generated-group coset. This embedding is a group homomorphism since (1,0)∈Λ, not a representative-dependent map.

## 2. Two genuinely independent safe winding loops

One lifted path runs continuously from (1/2,0) to (1/6,1) along the straight diagonal inside Q, with endpoint difference (-1/3,1)=λ2. It projects to a safe closed loop.

A second lifted path goes from (5/6,0) up the entire isolated line V to (5/6,1), then along z=1 from x=5/6 to x=3/2. The latter segment reduces modulo λ2 to the horizontal interval [7/6,11/6] at z=0, i.e. precisely H shifted by (1,0), entirely safe including both endpoints. Its lifted endpoint difference is (2/3,1)=λ1+λ2. This gives another continuous projected safe closed loop. Their winding vectors are linearly independent (indeed determinant ±1 in period basis). The isolated line is exact and not a presumed positive-width corridor.

Thus the palette qualifies in the previous GOOD definition (two independent safe loops, null seams), and the unbounded two-disjoint-rational-bases theorem via continuous bounded-lift Brouwer applies exactly as before. No claim is made that both loops have open tubular neighborhoods.

## 3. The doubled image really fills T (not just a two-sum)

Represent an arbitrary target class with (X,Z), 0≤Z<1. For Z>0 take lower root z=Z/2, x in [1/6,1/2]; then double has representative (2x,Z), whose horizontal x-range modulo1 is [1/3,1]. Take upper root z=(Z+1)/2, also in (0,1), same safe x range; its double representative (2x,Z+1) reduces by λ2 to (2x+1/3,Z), horizontal range [2/3,4/3] modulo1. These two closed intervals together cover the entire circle. Endpoints and carry exactly follow λ2 and do not depend on a rectangular-period assumption. Thus every target with 0<Z<1 has a root in Q. If Z=0, use z=0 roots from H: double of the horizontal [1/6,5/6] interval has length4/3 and covers the horizontal circle. This proves
    {2v:v∈S}=T.
In particular any doubled torus variable may be chosen freely, then restored to some safe root. This says existence of at least ONE safe root everywhere; it is NOT a claim arbitrary target has two choices in each torsion direction. For example, for doubled target (X,Z)=(1/2,1/2), the four roots in the fundamental strip are (1/4,1/4),(3/4,1/4),(1/12,3/4),(7/12,3/4); only the first is safe, by the closed safe-strip description above.

## 4. A single common doubled target has all three nonzero torsion roots safe

The torus 2-torsion has independent basis
    t1=(1/2,0),   t2=(-1/6,1/2)
because their doubles are λ1 and λ2 respectively. Their sum t3=(1/3,1/2). All three nonzero torsion points are safe in S:
- t1∈H.
- t2 has representative (5/6,1/2)∈V.
- t3∈Q.
Their doubles equal zero modulo Λ. Thus at doubled target 0 there is a two-root pair differing by t1, namely {t2,t3}, and another pair differing by t2, namely {t1,t3}. Also a pair for t3 if desired. The two choices in each pair are genuine points of this very same palette, not roots borrowed from a different palette. They are closed safe shifts even when the representative lies on V. Only target 0 is needed below. Zero displacement itself is not safe.

## 5. Unbounded arbitrary-target extension with three disjoint bases

Let R be any d by n integer matrix of full rational row rank d. Let k=rank_F2(R mod2). Assume its columns contain pairwise disjoint J1,J2,I, where J1 and J2 are each full binary column bases of rank k (of R mod2) and I a full rational column basis of rank d. For any target b∈T^d, there exist safe v_i∈S with Rv=b. There is NO bound on d and no physical-target assumption.

Use integer unimodular row operations lifting ordinary F2 elimination so first k rows are independent modulo2, final d-k even. Carry same operations to target. Form integer M by retaining first k R rows, dividing remaining even rows by two. Its rational column matroid agrees exactly with R. Define doubled equations on w_i:
    ∑ R_{ji}w_i=2b_j (j≤k),
    ∑ (R_{ji}/2)w_i=b_j (j>k).
Preset w_i=0 for every i in J1∪J2 (and also all inactive variables outside I). Solve the M equations using the full rational column basis I; the induced integer matrix map T^I→T^d is surjective since for any real lift of the target the real full-rank square matrix has a solution, which projects. No saturation assumption on projected rows and no determinant-one condition. In the previous wave/Haar argument these solved values might miss the doubled safe set; here 2S=T, so EVERY solved variable admits a safe half-root. Choose arbitrary such roots outside J1,J2. On J1 use the pair {t2,t3} differing by t1; on J2 use the pair {t1,t3} differing by t2, all over preset zero.

Now even original rows hold exactly (coefficient division accounted for). Odd row errors have double zero, hence uniquely their two binary coordinates in basis t1,t2. Flip roots independently in J1 by t1 to correct first-coordinate error on all k independent odd rows, and independently in J2 by t2 to correct second-coordinate error. Their column bases are surjective in the required binary row space. Even rows are untouched by either flip since coefficients even. Thus the original integer system holds exactly with all shifts safe. d=0 or k=0 are immediate subcases; empty bases permitted.

This is a direct algebraic-topological construction, not an approximate probability argument. The flexibility pairs need not have positive Haar measure (indeed only one doubled target used) because the remaining rational basis is unrestricted.

## 6. Actual group extension, and absorption budget under a correct core predicate

For a finite actual generator menu S0, core F, outside E, let L be the full primitive integer relation lattice and L_F its supported part on F. Project L/L_F to actual outside columns; take an integer basis of this actual projection (possibly nonsaturated), rank d, binary rank k. Embed an actual six-band character of F into horizontal H above. The targets for projected equations are negatives of their actual core contributions. Theorem 5 solves them whenever the three disjoint bases exist, preserving the precise core character. Core-only relations plus lifted quotient basis generate all actual relations, so resulting shifts define homomorphism of the actual generated group. No original relation dropped. The same palette retains both genuine safe loops and full doubling. Generic seam translation gives ordinary six-colouring. This establishes GOOD for the full menu in this setting; it is NOT automatic for a core merely known ordinarily six-colourable, nor for an arbitrary previous GOOD palette.

The exact matroid-union failure formula for two copies of the binary column matroid and one rational gives a subset X of outside columns with
    |E−X| < 2(k−r_2(X))+(d−r_Q(X)).
Absorb E−X as actual directions BEFORE selecting core phases. The new projected ranks are exactly ranks of the old actual restricted quotient columns (rechoose actual integral basis), so potential |F|+d+2k strictly decreases and rank decreases if packing fails. Continue only with a guarantee that resulting core admits a six-band character (or this SAME kind of stable full-doubling palette with needed torsion pair, which must be justified separately). In particular every proper subset of a hypothetical inclusion-minimal non-GOOD density-three menu is independently six-band by the earlier hereditary-density≤2 result. Thus if this absorption reaches a proper core with packing, it contradicts non-GOOD; if it reaches the entire menu without such independent core predicate, no solution has been proved. The budget by itself does not improve the older strict minimal density estimate in the critical density-three case, because its mixed-density deficiency forces k>q=outside rational quotient dimension (see separate ongoing structural work). Do not assert closure of density three from this palette alone.

One supplementary consequence: any single projected coefficient of magnitude at least two can solve an arbitrary torus target in this palette. For magnitude 2 this is full doubling. For |m|≥3, choose any target vertical root z=Z/|m| in [0,1/|m|]; if Z>0, x interval Q length1/3, so multiplied width |m|/3≥1 covers entire horizontal class without carry; if Z=0 use H. Negative coefficients reverse target (not assumed safe symmetry). This is useful for projected singleton equations, still subject to compatible actual targets and other remaining equations.

## 7. Remaining mechanism

Full doubling is genuinely stronger than S+S=T. Nevertheless the present three-bases extension requires enough distinct columns to solve the doubled equations while presets occupy two binary bases. In critical dense menus this packing may be impossible, and one needs more refined simultaneous root flexibility, actual target structure, or a new palette. In particular arbitrary doubled values do NOT each offer independent root-pair choices. The three nonzero torsion points at zero suffice for the proven theorem only. No claim arbitrary projected relation matrices, arbitrary density-three menus, or all actual unit directions solved.
