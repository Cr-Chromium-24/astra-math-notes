# Complete exclusion of low bin (1,3,5) by two direct n5 panels and min-free winding tree

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026, author exact replay PASS (independently checked twice). This is the precise sorted-bin case (i,j,k)=(1,3,5) of the five-root full-square residual h8,d7; angular rank independent; not a complete square or plane result.

## 1. Complete bin region

Recall L1=1/2, L2=1/√3, U1=L2; L3=(2sin(2π/9))^{-1}, U3=L6=(2sin(π/9))^{-1}, L4=1; L5=(2sin(2π/15))^{-1}, U5=.5cot(2π/15)+√3/2. The prior safe-band proof forces r4>U_j and r5>U_k in sorted case, with r4−r1≤1 and r5−r2≤1. For i1,j3,k5 this yields
    1/2≤r1<L2,
    U5−1<r2<1,
    L5≤r3<L6,
    L6<r4<L2+1,
    U5<r5<2.
Here r2 lower follows from r5>U5 and r5≤r2+1. Exact bound U5−L2>1 forces outsider pair r1,r5. Three core roots r2,r3,r4, two possible opposite orientations. The precise nine path geometry is the prior verified selector theorem, including triple (r3,r4,r5) with either middle r4 (easy orientation) or middle r3 (hard). All other selected components extend by prior exact lemma.

## 2. Direct n5 subpanels

The entire easy orientation is excluded by common winding n=5 on selected path middle r4 and leaves r3,r5. This is the same geometric bound as the easier i235 orientation: r3,r4 belong to [L5,U5] common safe band. For r4,r5∈[1.46,2] both ≥L5, upper chord angle 4π/15 exceeds or reaches unit length. At lower angle 2π/15 the square chord is separately convex and <1 at every corner (sin π/15 <22/105, equal corner bound 16(22/105)^2<1, mixed .54²+4·1.46·2·(22/105)^2<1). Thus all selected shifts satisfy n5 common closed phase band [1/3,2/3].

In the hard orientation, if r3≥5/4, the selected path with middle r3 and leaves r4,r5 also colors by n5. Same self and core-pair common band; remaining pair r3∈[1.25,1.462], r5∈[1.989,2]. At angle φ=2π/15 the squared distance is r3²+r5²−2r3r5 cosφ. The rigorous lower bound cosφ>.913 (alternating Taylor), and corner convexity give a strict upper bound below1 on that rectangle: worst lower-r3/upper-r5 corner gives 5.5625−1.826·2.5=.9975<1; other corners smaller. Upper angle 2φ reaches at least1 as both radii≥L5. Thus same n5 common angular coloring. The exact verifier independently certifies these two n5 path witnesses on the **entire closed widened boxes**, directly via rational angular range bounds and symbolic self phase, no approximate assertions. This leaves only hard orientation r3≤1.25; endpoint purposely overlaps.

## 3. Hard residual finite certificate

Outward rational bounds (integer units 10⁻⁹):
    Lo=[500000000,989043790,1229296667,1461902200,1989043790],
    Hi=[577350270,1000000000,1250000000,1577350270,2000000000].
All constants verified by independent directed integer trig bounds. Tree clips r4≤r1+1, r5≤r2+1, and ordered roots weakly. Internal split at floor midpoint, both closed children. **No witness uses the minimum root r1**, and the tree does not subdivide its coordinate. This is a four-dimensional cover (r1 retained only for safe clipping). It checks all leaves for the one hard orientation; full triple witnesses may be used if all its real angular cross types proper, because the exact selector theorem provides its path or triangle. Every path witness is one of the nine legitimate selectors for this hard orientation. Binary leaf contains positive witness only.

For actual self or cross angle δ, sin²(δ/2)=1/(4r²) or (1−(r−s)²)/(4rs). The cross partial derivative signs s²−r²−1 and r²−s²−1 cannot both vanish; all edge stationary points (varying radius √(fixed²−1)) are maxima. Minimum at corners with clamp0, maximum corners plus stationary values (1−sqrt(1−1/r²))/2, safely upper-rounded using integer lower square root. All extrema and comparisons rational. For winding n, self type0 requires nδ/(2π) in k+[1/3,2/3]; cross type0 same or type1 k+[-1/6,1/6] with offset1/2. On path leaves shifts independent; full triangle needs even number of type1 edges (all used triples have no missing cross). Colors half-open thirds, endpoints valid. If target bounds within physical half-angle [0,π/2], compare exact sine-square intervals monotone. Trig is rigorously enclosed via integer fixed-point scale D=10^30, Machin arctan alternating series with directed rounding, alternating Taylor odd/even terms, and exact special sin² endpoint values at q=1/6,1/4,1/3. Symbolic self bounds from true bins: θ1∈[1/3,1/2],θ2∈[1/6,2/9],θ3∈[1/9,2/15],θ4≤1/9. These valid endpoint bounds avoid false rejection from outward rounding. No floating point used in proof acceptance. Discovery search is untrusted and not needed to replay.

Packed positive tree stream uses alphabet A–Z a–z 0–9 + /. Tokens 0..4 axis split; 5 empty (unused); 6 witness leaf follows base-32 varint from same alphabet (continuation bit32), dictionary contains entire leaf arrays. Verifier checks complete stream, every nondegenerate split, all selected edge phase inequalities, no missing actual orientation, and both direct n5 subpanels. Two stream chunks 40,000 and 27,367 chars, total 67,367. Frozen `verify-low-i135-winding.js`, chunks `plane6_low_i135_winding_hard_tree_0_v1.txt`, `..._1_v1.txt`. Run with same-directory chunks.

Exact replay:
    nodes 44,911; leaves 22,456; zero discards; depth30
    witness instances 22,456 (single each leaf)
    distinct witness arrays 21
    max winding 141; distinct winds 14
    2,952 full triples; 19,504 selected paths
    115,232 exact angular comparisons among hard leaves
    111 cached exact sine threshold pairs including direct subpanels.
Complete positive replay PASS, no capped/undecided boxes. Bin (1,3,5) therefore excluded. Credit the prior v4/v5 safe bands, exact nine-path geometry, Global's i235 n5 easy orientation and author reusable winding core. No claim about i133/i134 or all full-square/plane.
