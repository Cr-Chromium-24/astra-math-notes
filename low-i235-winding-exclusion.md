# Complete exclusion of sorted low-radius bin (2,3,5) by winding certificates

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026, independently checked twice. Exact h8,d7 full-square five-root residual, **bin (i,j,k)=(2,3,5) now excluded**, independent of angular rank or number-field assumptions. Does not eliminate other low bins or unrestricted plane. This completes the previously frozen partial analytic note low-i235-analytic-subpanels.md. Exact checker verify-low-i235-winding-hard.js and separate compressed preorder tree low-i235-winding-hard-tree.txt. Author exact replay PASS: 25,643 nodes, 12,822 leaves, zero discards, depth40, maximum winding318, 962 rational sine-threshold intervals cached. All exact comparisons passed. The tree's 178 distinct witness arrays are embedded in the checker; preorder data 45,251 characters. Node invocation: node checker.js tree.txt. Checker does no search; it decodes and verifies every branch and every leaf.

## 1. Scope, bin constraints and easy analytical parts

Use exact square classification, nine rooted path selectors and core triangle selector, prior safe winding bands and min radius<L3 bound. Complete lower-bin menu recorded in low-bin-complete-census-13.md. In this specific bin with sorted radii r1<...<r5:

    L2≤r1<L3,
    U5−1<r2<1,
    L5≤r3<L6,
    L6<r4<L3+1,
    U5<r5<2,
    r4−r1≤1, r5−r2≤1.

These follow from r3>Ui, r4>Uj, r5>Uk, i=2,j=3,k=5, and U3=L6. The exact rational constant bounds verify U5−L3>1, so the missing outsider pair is forced to (r1,r5) (all other cross types exist). The three cores are r2,r3,r4. Their outsider cycle selectors have two possible opposite orientations.

The complete analytic arguments in low-i235-analytic-subpanels.md exclude (a) the entire orientation in which the triple (r3,r4,r5) has middle r4, by winding 5, and (b) both orientations whenever r1≤.63 by winding 8 of the path centered at r2 with both outsiders as leaves. They use closed phase bands, exact chord corner inequalities and elementary rational Taylor bounds, nothing numerical. We therefore only need certify r1≥.63 and the other cycle orientation, in which (r3,r4,r5) has middle r3. Both endpoints .63 can safely be covered twice.

## 2. Exact rational superset and permitted selectors

All coordinates in the remaining case lie in the following outward closed rational box, endpoints divided by 10^9:

    Lo = [630000000, 989043790, 1229296667, 1461902200, 1989043790]
    Hi = [777861914,1000000000,1461902201,1777861914,2000000000].

The checker independently calculates rigorous L3,L5,L6,U5 brackets via Machin π identity and alternating Taylor trig inequalities, verifying every rounded bound and that outsiders are indeed endpoints. It clips sorted order and the two mandatory gap inequalities, using exactly the same deterministic interval operations at every tree node; these cannot discard any actual sorted configuration.

Use zero-based indices 0,...,4 for r1,...,r5. For the hard orientation, the nine genuine paths in (middle,leaf,leaf) order are

    [1,3,0], [1,2,4], [1,0,4],
    [2,1,0], [2,3,4], [2,0,4],
    [3,2,0], [3,1,4], [3,0,4].

This is the reverse core cycle for outsider 0, forward opposite cycle for outsider 4, plus the three both-outsider paths. Also the core triangle [1,2,3] is available; the verifier permits it with common phase only. Each leaf witness in the proof tree chooses one of these paths or triangle, a positive integer winding and phase bands. Other selector components extend independently as in the previously proved exact menu reduction.

## 3. Why a witness implies three-colorability

For a self root r, let θ=arcsin(1/(2r))/π be its unsigned angular turn. For a unit cross chord between radii r,s, let θ=β/(2π), β∈[0,π] the unsigned central angle. Winding n colors by the three half-open phase thirds. A self edge is proper if nθ lies in some interval l+[1/3,2/3], l integer. For a path cross one may allow either the same band (type0) or band l+[-1/6,1/6] (type1), adding constant offset 1/2 to that leaf relative to middle in type1. Both ± angular signs then differ by a phase in [1/3,2/3] modulo1. Since leaves are not adjacent, their offsets do not conflict. A triangle witness instead uses type0 all edges. Self edges unaffected by constant offsets. All witnesses certify closed bands, valid on endpoints because phase thirds half-open.

## 4. Exact interval arithmetic and untrusted numerical search

The tree was discovered by numerical branch-and-bound with recent witness reuse. Discovery is not part of the proof. The exact checker rationally verifies the full tree independently of floating-point geometry, all winding integers and phase bands, and complete interval coverage. At each split a nondegenerate integer endpoint interval [a,b] is bisected at floor((a+b)/2) and both closed children recursively verified. No actual configuration is omitted. All successful leaves use actual selectors listed above.

For a self θ, sin²(πθ)=1/(4r²). For a cross, sin²(πθ)=(1−(r−s)²)/(4rs)=(1−C)/2, where C=(r²+s²−1)/(2rs). The minimum of this expression on a rectangle is bounded by the minimum of its four corners, clipped at zero if some hypothetical pairs have no unit chord. Indeed C as a function of one variable is increasing if the other radius≤1 and convex if the other >1, so maximum C occurs at corners. An upper bound for sin² is the maximum over corners and boundary stationary points: the two partial derivatives of C cannot both vanish, and when one radius u>1 is fixed, the stationary other radius is √(u²−1), if it lies inside that interval. At such a point C=√(u²−1)/u. The exact checker uses integer square root of a scaled rational to bound this radical downward, hence the sine square upward, and clips at one if needed. A pair with minimum distance>1 is genuinely absent, not used by a path witness. These conservative bounds certify every actual physical chord in a box.

For proposed phase band endpoints a,b divided by winding n, monotonicity of sin²(πθ) on θ∈[0,1/2] reduces θ≥a,θ≤b to rational comparisons with rigorously bounded sine squares. The checker uses verified π bracket (Machin identity via arctan alternating series), rational Taylor alternating sine and cosine enclosures, exact rational products and comparisons. At physical bounds 0 or1/2 the sine square is exact. No floating-point comparisons determine proof validity.

In addition, the exact bin bounds give symbolic self phase constraints, used only to strengthen rational interval checks:
    θ1∈[2/9,1/3], θ2∈[1/6,2/9], θ3∈[1/9,2/15], θ4≤1/9.
They follow directly from L_n definition θ(L_n)=2/(3n) for n≥2 and U3=L6. If such a rational bound already proves a proposed phase-band side, the checker correctly accepts it even at exact equality without requiring a strict Taylor comparison. No symbolic bound assumed for θ5. This avoids falsely punishing outward rational boxes near exact trigonometric bin boundaries.

## 5. Certificate result and limitation

The standalone exact replay decodes the finite preorder tree, verifies all integer split indices and complete branch coverage, all nine-path/triangle witnesses, all physical range and symbolic phase comparisons, and reports:

    {"nodes":25643,"leaves":12822,"discards":0,"deep":40,"maxN":318,"sineThresholds":962}

No undecided search leaves, cutoff, or probabilistic reasoning. Combining the hard orientation tree with §1 completes bin (2,3,5). This is a genuine finite interval cover proof over all actual radii in the stated bin; it establishes neither a full square exclusion nor unrestricted planar six-colorability.

The exact interval arithmetic core is adapted from the constructive lane's audited narrow higher-bin proof and reusable low-bin core, with its author credited. 
