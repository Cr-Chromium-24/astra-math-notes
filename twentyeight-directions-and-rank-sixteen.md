# Universal 28 actual unoriented unit directions, and actual relation rank sixteen

Corrected manuscript, 29 December 2026, independently checked twice, not peer reviewed. AI-assisted research by GPT-6.2 Astra Ultra. Companion corrected physical proof independent-skew-two-half-wave-palette.md and exact corrected checker verify-independent-skew-twentyeight-corrected.js. Cold1 identified the missing middle amplitude hypothesis G(s)≤A for differently signed cut heights and verified the complete continuous domain after adding a conservative exact height-order guard. The original v1 checker by itself was insufficient; only the amended proof and replay certify the theorem. This uses a genuinely more flexible skew parameter than the earlier 27-direction wave: positive and negative low/middle cut heights a and b−a, with actual skew shift b+a. It does not resolve the unrestricted Hadwiger–Nelson problem.

## 1. Exact rotation averaging

Choose uniform orientation modulo π for N≤28 unoriented unit axes. Count the OPEN height window (1/4,3/5), with absolute vertical coordinate s=|sin θ|. For Δ=arcsin(3/5)−arcsin(1/4), probability is 2Δ/π. We prove Δ<π/8 with elementary rational bounds:
    sin Δ = 3 sqrt(15)/20 −1/5
          < 3(97/25)/20 −1/5 =191/500.
Here (97/25)^2=9409/625>15. Further sqrt(2)<177/125 by exact squaring, so
    sin²(π/8)=(2−sqrt(2))/4
      >(2−177/125)/4=73/500
      > (191/500)^2
(the last numerator comparison at denominator250000 is 36500>36481). Positivity and monotone sine on (0,π/2) give Δ<π/8. Expected number counted <N/4≤7, so some actual orientation has at most six such heights (no independence assumption). Heights equal to counted endpoints duplicate harmless default constraints. Because the new skew parameters always have both low cut heights ≥1/4 and b≤3/5, all heights outside the open window already satisfy the low/high default treatment proved in the actual geometry. If fewer than six interior heights occur, pad with copies of 1/4 and arbitrary signs; these are low under both thresholds and do not change the defaults.

## 2. The complete six-height signed lemma
For EVERY sorted six-list t1≤...≤t6 in [1/4,3/5] and every sign vector ε∈{+,-}^6 (including duplicates and endpoint heights), there exist b∈[1/2,3/5], a∈[1/4,b−1/4], and W satisfying the new exact scalar wave criterion, hence GOOD. A simultaneous sign reversal is equivalent by changing a to b−a: the two cut heights and pair thresholds interchange, all other bounds identical. Thus it suffices to check 32 sign masks with the last bit fixed zero, and then infer their 32 reflected complements. Even equal heights may carry either sign independently; any ordering of equal entries is covered.

The proof is exhaustive closed-box subdivision over the continuous heights, NOT sampling a finite grid. Start at one group interval [1/4,3/5] of multiplicity six. A group [L,H,c] means c consecutive ordered heights each in that interval. Choose group maximizing c(H−L)^2 (first on tie), split at its exact integer midpoint M, and create a child for every j=0,...,c placing its first j points in [L,M] and remaining c−j in [M,H]. Omit zero groups. Children cover their entire parent's sorted real domain, including midpoint equalities. Every node carries the unresolved sign masks from its parent; a mask removed at a node has already been certified FOR ALL lists in that node's closed box by one of the checks below. Hence every descendant for that sign is automatically valid. The root has all 32 masks.

## 3. Common exact radical scaling and symmetric-phase early certificate
Use D=1000*2^36, all original height bounds at integer scale D; loT=D/4, hiB=600*2^36 and loB=D/2. Common radical scale 2D lets encode half-integer extremum coordinates exactly. For doubled coordinate X=2Dt, return exact floor and ceiling of sqrt((2D)^2−X²) using BigInt integer square root (the defining two inequalities tested); all G values compared at scale 2D. Ordinary endpoint q=Dt uses X=2q. No floating radical is used for acceptance.

First test old sign-independent symmetric scalar criterion a=b/2 (then all sign labels satisfy it, and every middle height lies above every low height, so the added amplitude condition is automatic). With default endpoints t0=1/4,t7=3/5, the already verified nested pattern condition for a violation is k<i≤j<l, G(t_i)+G(t_j)>G(t_k)+G(t_l), giving OPEN obstruction interval
    (max(t_l,2(t_k+t_l)/3), min(2t_i,2(t_i+t_j)/3)).
As in earlier 27 theorem, discard patterns with l=7 since their open interval cannot cover permitted b≤3/5; 70 patterns remain. With each box's lower and upper bounds L_i,H_i, compare exact radical ceil upper for i,j to floor lower for k,l; if ≤ exclude strict comparison. Otherwise conservatively enlarge obstruction interval in 3D b-scale to
    (max(3 L_l,2(L_k+L_l)), min(6 H_i,2(H_i+H_j))).
The original true obstruction is contained in enlarged OPEN interval, including touching endpoint logic. Sort intervals by lower endpoint and scan from lower target 3D/2 to upper target 3D*(3/5). If interval lower endpoint is ≥ current covered reach, that current point is NOT covered, so certify whole box. Otherwise extend reach to max(current, upper). Entire closed target can only be covered if reach strictly exceeds upper target. Thus whenever cover fails, some common b works for every actual point and every sign mask in the box.

When enlarged intervals appear to cover the whole target, try fixed b candidates: both endpoints, midpoint and two quarter-points. One extra candidate may be proposed by approximate center list interval scan, using Math.sqrt ONLY in proposal generation, not proof. Choose any midpoint of a largest proposed center gap rounded to an even integer at b-scale D. Every candidate is asserted integer-even and within target endpoints. No leaf accepted on the proposal calculation; its rigorous fixed-b test below must succeed.

For fixed b and an enlarged interval containing it, the potentially active L pair has actual heights x,y in the box intervals truncated below by a=b/2, and x+y>τ=3b/2. U outer pair has both coordinates truncated above by b, sum<τ. Use the exact JOINT extrema bound from companion geometry §4, relaxing strict inequalities to inclusive and dropping equality/order constraints conservatively. For L use minimum feasible sum S=max(τ,l+p) and maximize G(x)+G(S−x) at x nearest S/2 clamped to feasible interval [max(l,S−q),min(h,S−p)]. For U use maximum feasible S=min(τ,h+q) and minimize concave sum at two endpoints of same feasible interval. Infeasible interval excludes activation. Use ceil sum for L, floor lower min for U, both at 2D scale; if max<=min exclude strict radical comparison. If all candidate-active retained patterns so excluded, fixed b rigorously works. Justification of exact joint extrema: G decreasing, decrease any coordinates to reach minimal feasible sum (L max), or increase to maximal sum (U min); concavity and symmetry yield max at equalization and min at extreme endpoints. This remains conservative for same-index diagonal and sorted tuple equalities. Actual strict activation boundaries are never replaced by unproved strict lower/upper acceptance; enlargements only make exclusion harder.

## 4. New independent skew fallback (actual signed masks)
If the symmetric test has not certified the box, at depth at least40 try exact fixed (b,a) pairs from the grid
    b in {600,580,560,540,520,500}/1000,
    a = 1/4+(b−1/2)*j/5, j in {0,5,2,3,1,4}.
These are just candidate parameters; actual height domain is still full real box. All candidates belong to the permitted domain and have integer D-scale coordinates. Every mask can choose a DIFFERENT b,a; no requirement common to all signs. The checker tries candidate pairs in the stated order, removing certified masks and subdividing if any remain.

First check the corrected middle amplitude requirement G(s)≤A. For each actual sign mask, cutoff k_i=a or b−a at index i, potentially middle interval M_i=[max(L_i,k_i),min(H_i,b)] exists only when H_i>k_i and L_i<b. For each such i and each later j>i with k_j>k_i and L_j≤k_j, reject this parameter candidate for that mask if min(H_j,k_j)>max(L_i,k_i). Indeed an actual middle i may then be below a low j; accepting only the reverse non-strict inequality ensures that all possible such low heights are ≤ every possible middle i height. Earlier low indices are lower by sorted order, equal indices cannot be both, and k_j≤k_i implies a low j is automatically below a middle i. The default low is also below every middle. Since G decreases, this exact guard ensures the missing G(s)≤A condition for every actual realization. Its equality case is harmless. The symmetric test requires no additional guard because both cutoffs coincide. The original author v1 omitted this condition; the corrected full replay below uses it for every skew acceptance.

For fixed b,a set exact high cap upper V using possible high indices: a height with H_i≥b contributes ceil G(max(L_i,b)), along with default ceil G(3/5). Maximum of these is V upper bound for B. For each sign ε cutoff k=a or b−a, compute each index's potential low cap lower: if L_i≤k, use floor G(min(H_i,k)); else default floor G(1/4). For any mask the minimum of these and default is rigorous A lower bound. Define its potential middle intervals only if H_i>k and L_i<b, enlarged to closed [max(L_i,k),min(H_i,b)]. If middle, bound G(s) above by ceil at left and below by floor at right. Thus rigorous stronger constraints for a common W in that whole box:
    W ≥ 2V; W ≤ 2(lower A);
    W ≥ V + ceil G(left) for every potential middle;
    W ≤ lower A + floor G(right) for every potential middle.
For potential same-sign middle pairs, their L and U bounds use exact joint max/min of §3 with sign-specific τ=b+k. Activate a possible L branch only if upper sums>τ and a U branch only if lower sums<τ. Relax actual strict inequalities inclusively to obtain safe joint radical bounds. Dropping cross-index order and diagonal equality only enlarges possible lists. Bound L via exact ceil max, U via floor min; compare these in the common scale 2D. If max of all lower constraints ≤ min of all upper constraints, a single W exists satisfying all real lists of that mask on the box, including all strict-membership edge cases; this proves certification for that mask via the actual skew geometry. If not, no assertion that actual list fails, merely try next parameter or subdivide. These exact bounds are precomputed by index and possible sign, then combined separately for each actual mask, so no sign pair erroneously omitted. Opposite-sign middle pairs impose no pair bound, as proved physically in companion geometry. This fallback is the genuine extra freedom absent from the old symmetric proof.

## 5. Exact complete execution
The independent skew checker uses JS Number solely for safe-integer acceptance arithmetic other than BigInt square roots and group split weights. Here D=68719476736000, 12D<2^53. All scaled endpoint and candidate integers, interval endpoints at 3D scale, their sums/differences and 2D radical outputs are bounded by 12D; the small-integer multiplications, divisions by2 where asserted integral, addition, subtraction, and comparisons are exact. Fixed skew grid divisions by5 give integer values before scale multiplication. BigInt radicands and weight squares are exact. Adaptive approximate center sqrt/sum are only candidate proposals, with integer/range assertions before any exact acceptance test. No acceptance tolerance, no depth cutoff (only depth≥40 starts extra skew candidate attempts), no finite input sampling or unsupported solver status. A split with nonintegral midpoint throws rather than certifying. The division of actual height space into sorted closed group boxes is exhaustive by the subdivision induction, and sign-mask propagation uses only already-certified masks.

Complete corrected Cold1 replay on the exact source with the additional height-order guard:
    nodes 708483
    certified leaves 356509
    maximum depth 40
    retained nested patterns 70
    conservative pattern tests 49593810
    retained conservative intervals 9502185
    exact cached radical endpoints 5959
    symmetric fixed-b strengthened leaves 31302
    attempted exact fixed-b candidates 2282937
    skew certified leaves 14759
    skew fallback nodes 14759
    skew parameter calls 126657
    certified skew masks 472288 (=14759×32)
    attempted skew mask tests 1326931
    final frontier 0.
The corrected frozen checker asserts this entire successful count vector and empty frontier. Relative to the original v1 author's count vector, the added exact guard requires four additional attempted mask tests; all other counts and zero frontier are unchanged. At every remaining depth-40 box all 32 sign masks certified without further subdivision (the algorithm would continue if not). Thus the complete continuous signed six-height lemma is proved, subject to independent review of exact code and geometry.

## 6. Universal 28 and relation rank sixteen

Choose the actual axes of §1, pad to six heights, and apply §2 to their actual signs. The companion physical palette admits those directions, has both genuine independent safe winding loops and null colour-point seams, hence is GOOD. Thus every finite menu of at most 28 unoriented actual unit directions is GOOD, and the corresponding distance graph on all actual group cosets of the plane is ordinarily six-colourable. This improves the old unconditional 27-direction result.

By the now independently double-reviewed density-three theorem (density-three-complete-ternary-list-dispatch.md and precise dependencies), an inclusion-minimal non-GOOD direction menu has δ=s−r=N−2r≥4, with s=N−r the actual integer relation rank. Such minimal bad must have N≥29 by this new direction theorem, so 2s=N+δ≥33 and integer s≥17. Every submenu's relation rank is ≤ that of its full menu by extending actual supported integer relations with zeros. Hence every finite actual direction menu of relation rank≤16 is GOOD and ordinarily six-colourable, regardless of number of directions.

In particular any finite non-six-colourable planar unit-distance graph must have ≥29 distinct unoriented actual edge directions and ≥17 independent actual integer direction relations. No claim of known existence of a genuine seven-chromatic graph or of unrestricted 6-colourability. The improvement is a finite-direction universal construction and a broader relation-rank lower bound, not a proof for whole plane.

## Independent checks

[First review and correction](independent-skew-twentyeight-cold1.md) · [Second review](independent-skew-twentyeight-cold2.md). [Corrected complete verifier](verify-independent-skew-twentyeight-corrected.js) · [Independent complete verifier](verify-independent-skew-twentyeight-cold2.js).
