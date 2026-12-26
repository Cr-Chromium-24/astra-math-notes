# Full-square radius bound below 2 + L₃ (v5): exact exceptional-bin cover

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

**Frozen 26 December 2026; author exact replay PASS, independently checked twice.** Strengthens `full-square-radius-bound-3.md`, preserving v4 unchanged. Scope: precise five-root full-square residual h=8,d=7, independent of angular rank and arithmetic. No complete square exclusion or unrestricted plane result.

## Statement

Every remaining full-square residual has minimum radius

    r₁ < L₃ = 1/(2 sin(2π/9)) ≈ 0.7778619134.

Thus its maximum is strictly below 2+L₃ ≈ 2.7778619134 and every core radius below 1+L₃ ≈ 1.7778619134. Use the exact square selector theorem (nine rooted paths, actual core triangle); other components extend independently by the prior selector lemmas.

## 1. Add the n=3 safe band

Recall from v4 c=2π/3, φ_n=c/n, L_n=1/(2sinφ_n), U_n=.5 cotφ_n+√3/2. For n≥4, [L_n,U_n] is a safe common n-wind three-color band: every unit chord angular displacement δ∈[φ_n,2φ_n]. Both L_n,U_n increase.

This also holds at n=3, φ=2π/9. Indeed the same corner proof applies. At angular displacement 2φ squared chord length (r−s)²+4rs sin²φ≥1 for r,s≥L_3. At φ the mixed corner (L_3,U_3) has squared distance1 by the U formula; equal corners are ≤1 since

    U_3 = L_6 = 1/(2sin(π/9)).

To verify the identity use 2cos(π/9)=cos(2π/9)+√3 sin(2π/9), the elementary cosine difference formula. Hence U_3 is exactly the largest self radius with δ≥φ. Separate convexity gives the angular lower bound throughout the rectangle, as v4. Both endpoint phases valid for three half-open thirds.

The v4 overlap inequalities for n≥4 remain unchanged:
    U_(n+2) > L_(n+1)+1,
    U_n > L_(n+3).
At n=3 the second becomes equality U_3=L_6, sufficient for the sorted-bin argument.

## 2. Exact narrow exceptional box

Sort five distinct radii r₁<r₂<r₃<r₄<r₅. K5 minus the outsider edge gives r₄−r₁≤1, r₅−r₂≤1, global spread≤2. Suppose min≥L_3 and no safe band [L_n,U_n] contains at least three of these roots. Write i≤j≤k for the largest lower-bin indices n≥3 for r₁,r₂,r₃, respectively. Then r₃>U_i, r₄>U_j, r₅>U_k. If i≥4, the v4 sorted-bin proof already contradicts this. Hence i=3 and r₁<1.

Since U_3=L_6, r₃>L_6 and k≥6. Also r₄≤r₁+1<2<U_6, so j≤5. If j=3, r₂<1, contradict r₅>U_k≥U_6>2 while r₅≤r₂+1. If j=4, the v4 first overlap inequality with n=4 gives U_k≥U_6>L_5+1>r₂+1≥r₅, contradiction. Thus j=5. The same first overlap inequality with n=5 forces k≤6; hence k=6.

In this sole exceptional bin pattern we have

    U_5−1 < r₁ < 1
    U_6−1 < r₂ < L_6
    L_6   < r₃ < L_7
    U_5   < r₄ < 2
    U_6   < r₅ < L_6+1.

Here lower bounds for r₁,r₂ follow from r₄>U_5,r₅>U_6 and the two gap≤1 constraints. In particular r₅−r₁>1, so the sole absent cross must be exactly the outsider pair r₁,r₅; cores are r₂,r₃,r₄. There are exactly two opposite orientations of the two outsider-associated core cycles, and both will be checked.

We use the following **closed rational superset** of this exceptional region, deliberately widened:
    
    r₁ in [0.989, 1]
    r₂ in [1.239, 1.462]
    r₃ in [1.461, 1.697]
    r₄ in [1.989, 2]
    r₅ in [2.239, 2.462]
    r₄≤r₁+1, r₅≤r₂+1.

Every rounding inequality is checked by the exact rational trig routines in the companion. The region need not impose all other radius ordering or unit cross existence constraints: any actual configuration is contained in this superset, and every certified leaf concerns only actual selected types.

## 3. Finite winding cover and exact acceptance criterion

For each of the two cycle orientations, encode all nine selected rooted paths by triples of indices (first leaf,middle,second leaf), indexing r₁..r₅ as 0..4. The three both-outsider paths always have leaves 0,4 and one core middle. The other six use one outsider and an oriented core pair, with middle-to-core directions forming opposite 3-cycles for outsiders 0 and 4. Both explicit lists are present in the checker.

A finite binary subdivision tree covers the closed rational superset. Coordinates are integer units of 10⁻⁹ for radius intervals. At every node tighten upper r₄ to upper r₁+1 and lower r₁ to lower r₄−1, similarly for indices 1,4 using r₅≤r₂+1. These changes preserve the constrained intersection. Each internal node splits one coordinate at its integer floor midpoint, taking both closed subintervals (overlap at endpoint is intentional). Every leaf certifies one of the nine actual selectors, a positive integer winding n≤128, and five exact phase-band choices for its three self and two cross types.

For actual unsigned unit chord angle δ, the phase magnitude is nδ/(2π), and

    sin²(δ/2) = (1−(r−s)²)/(4rs).

For self types use r=s. For cross types between two radius intervals, bound |r−s| between nearest and farthest endpoint differences; use corresponding numerator bounds (lower clamped to zero), and product bounds 4*low_r*low_s, 4*high_r*high_s. This gives an exact rational interval for sin²(δ/2), requiring only that the actual selected cross type has a real unit chord. No approximation of an inverse trig function is needed for acceptance.

For a self type certify nδ/(2π) in an interval [k+1/3,k+2/3]. For a cross type certify either the same interval (leaf shift 0) or [k−1/6,k+1/6] (leaf shift 1/2). These imply both angular signs of every selected edge lie in the proper closed phase band modulo one after its leaf offset. The two leaf offsets independent on a path.

To certify a phase interval, translate its endpoints into half-angles δ/2=π(phase)/n and compare the actual sin² interval with the sine-squared values at those endpoints. Since δ/2∈[0,π/2], monotonicity applies; clip the target interval to that physical angular range when appropriate. For nontrivial lower bound use a rigorous upper bound of endpoint sin²; for nontrivial upper bound use its rigorous lower bound. Equalities accepted only when these conservative inequalities pass.

The verifier builds a rational π bracket with denominator 10²⁴, checked by Machin's exact identity π=16 arctan(1/5)−4 arctan(1/239) and alternating rational series (40 terms plus error). For every endpoint angle in [0,π/2), monotone sine and alternating Taylor sums through degrees 19 and 21 give rigorous lower/upper values at the rational angle interval endpoints. It checks the angles lie in monotone range. Squaring nonnegative rational bounds yields exact sin² threshold intervals. Cosine alternating series is used only for the initial L_n,U_n rounding inequalities, with a separately squared rational bracket for √3. All acceptance comparisons BigInt rational, no floating-point trig or inverse trig. The finite certificate was found by approximate adaptive search, but its search algorithm is not part of the proof.

## 4. Replay counts and conclusion

Companion standalone checker `verify-square-radius-L3.js` contains both finite binary trees and all exact rational routines. Full author replay:

    hard cycle orientation: nodes 2517, leaves 1259, depth28
    easy cycle orientation: nodes 85, leaves43, depth25
    no discarded-empty leaves in either tree; every nonempty leaf certified
    172 distinct cached exact sine-squared thresholds

Both orientations of every actual configuration in the exceptional box are therefore covered by an available proper three-color selector. Prior v4 handles i≥4; n3 safe band and above exact exceptional-bin cover eliminate all cases with min≥L₃. The maximum/root adjacency consequences follow from the global spread≤2 and each core's actual edge to the minimum root (unless identical). 

**Scope.** This direct geometric bound is independent of angular group rank and arithmetic, but only applies to the exact residual configuration. Remaining minimum in [1/2,L₃) not covered by this proof. No ordinary whole-plane coloring or contradiction beyond that residual. Credit the earlier v4 safe bands and exact square selector geometry; the new part is the n3 identity, sole-bin reduction, and verified finite winding cover of both exceptional orientations.
