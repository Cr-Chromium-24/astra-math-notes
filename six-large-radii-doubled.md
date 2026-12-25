# Six circles of radii at least 1.23, and a six-point radial partition lemma

This is a broad complementary constructive result to the small-radius doubled-center theorem. It uses only ordinary three-color sectors, not the possibly nonmeasurable two-circle colorings in earlier manuscripts.

**Theorem.** For every list of at most six positive real radii all at least 123/100=1.23, the full concentric circles and common center have a pointwise proper Borel six-multicoloring with two hues assigned to the center. The common center has no unit neighbors in these circles, so its two hues can even be chosen arbitrarily. In combination with the independently checked [construction for six radii <=2.28](six-small-radii-doubled.md), any list of up to six radii also qualifies if, upon cutting at gaps strictly larger than one, every resulting consecutive cluster has all radii <=2.28 or all radii >=1.23. Such clusters are mutually unit-disconnected, by the reverse triangle inequality, so six hues can be reused. This condition DOES NOT cover every mixed small/large list; a cluster may run from below 1.23 to above 2.28 with no gap >1. No full-plane or negative six-color claim.

## 1. Purely one-dimensional partition lemma

For any six (not necessarily distinct) ordered real numbers x_1<=...<=x_6, split them into two groups such that each group separately is a disjoint union of clusters of diameter <=67/100, with successive clusters separated by distance strictly >1. Fewer numbers handled by repeating a last number or discarding auxiliary entries after partition. The result is metric-combinatorial, not a general partition theorem for arbitrary point sets in the plane. Its proof is exact finite enumeration of monotone endpoint patterns plus rational difference constraints, as detailed below; no sample grid or approximate SAT.

Index the sorted numbers from 0 to 5. Let a_i be the greatest j with x_j-x_i<=.67, b_i the greatest j with x_j-x_i<=1; both >=i, and a_i<=b_i. Both endpoint arrays are nondecreasing, since increasing the start point shifts the upper endpoint to the right. The checker generates ALL nondecreasing six-entry integer arrays i<=endpoint_i<=5 recursively and thus includes the true arrays. There are exactly 132 such arrays; among pairs (a,b), exactly 4719 satisfy a_i<=b_i. For any fixed pair of arrays, test all 2^5 assignments of the six sites to two groups with the initial site assigned group 0 (global group exchange loses nothing). For each group track the first and last site in its current cluster. A new site starts a fresh cluster if none exists or its index j>b_last, meaning distance from that last site >1; otherwise it lies in the present cluster and is acceptable iff j<=a_first. By sorting, if every step succeeds each cluster has diameter <=.67 and the successive gaps are >1. Conversely if a group can have such clusters, the groups obtained by connecting consecutive sites at gap <=1 are exactly the mandatory components, so the test detects every valid assignment.

For 2742 pairs there is such a group assignment, irrespective of whether the endpoint pair actually comes from real numbers. The remaining 1977 nested pairs have no such assignment, but ALL are infeasible as metric endpoint arrays. To verify feasibility, impose orderedness x_i<=x_{i+1}; for i<j impose
    j<=a_i: x_j-x_i<=67/100;
    a_i<j<=b_i: 67/100<x_j-x_i<=1;
    b_i<j: 1<x_j-x_i.
These are precise strict/non-strict difference constraints. They are necessary for the actual arrays, not a weaker heuristic. Multiply coordinates by 100 to make all constants integral. For a directed edge u->v representing y_v-y_u<=W, use integer weight S W with S=7; for a strict inequality y_v-y_u<W use S W-1 instead. This finite conversion preserves feasibility: in every simple constraint cycle (length <=6), originally integer total W of negative value, or zero total with any strict inequalities, contradicts even the original strict constraints. Conversely a negative cycle for the scaled weights contains a simple negative cycle; since at most 6 strict terms were subtracted, any underlying integer total >=1 would have scaled total at least 7-6>0. So that simple cycle is originally contradictory (negative total, or zero and a strict inequality). If there is no negative scaled cycle the standard shortest-path potential yields a solution to the scaled nonstrict differences; dividing by S satisfies the original differences, strictly for the converted edges. (For the needed rejection implication we only require the negative-cycle contradiction.)

The checker runs Bellman–Ford with all initial potentials zero, equivalently add a zero-weight super-source. If after a complete pass no edge relaxes, a feasible scaled potential is found; if relaxation persists through the sixth pass there is a negative cycle, by standard shortest-path length bound of five simple edges among six vertices in the absence of negative cycles. All quantities are small signed integers. For every no-partition endpoint pair it finds infeasibility. Counts: 132 endpoint arrays, 4719 nested pairs, 2742 partitionable, 1977 rejected by exact difference cycles. This proves the lemma; no ordering of specific input real radii is used in the code.

## 2. Measurable three-coloring of every full band [l,h] with l>=1.23 and h-l<=.67

Use N equal half-open angular sectors, N a multiple of three, N>=6; assign colors cyclically mod 3. Let u=sin(pi/N), v=sin(2pi/N). The following STRICT certificates suffice:
    2 h u <1, (h-l)^2+4lh u^2<1, 2l v>1.
Within one sector the maximum squared distance for radial choices occurs at radial endpoints by separate convexity in the two radii (or the law of cosines), and the angular separation is at most 2pi/N. The two equal-endpoint maxima and mixed-endpoint maximum are controlled by the first two inequalities. Within two different sectors of the same hue, their cyclic angular separation is at least 4pi/N, so their points' squared distance is (r-s)^2+4rs sin²(delta/2)>=4l²v²>1. This controls both cyclic wrap and boundary points. Angular sectors are Borel.

For l in [1.23,3.25] choose row below (lengths in hundredths):
    lower upper  N
    123   147    15
    147   171    18
    171   195    21
    195   219    24
    219   243    27
    243   267    30
    267   291    33
    291   315    36
    315   325    39
For a given row, let L and H denote the lower and upper listed possible inner radii (divided by 100), w=.67. Check 2(H+w)u<1, w²+4H(H+w)u²<1, 2Lv>1, sufficient by monotonicity for every band therein. The checker tests these nine rows using integer rational arithmetic, bounding pi by 333/106 and 355/113 and sin x on [0,1] by x-x³/6 <= sin x <= x-x³/6+x⁵/120. Both bounding polynomials are increasing on [0,1], hence substitute the upper rational for pi in the upper sine, lower rational for pi in the lower sine; both sine arguments are checked <1. This yields strict inequalities, no transcendental rounding reliance.

For l>=3.25 one can instead use the earlier large-radius band construction (prior https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/five-arbitrary-concentric-circles.md §2). Set N=3 ceil(3h); it satisfies 9h<=N<=9l+9.3<=12l for h-l<=.67<.7 and l>=3.25. Then 2hu<=2pi/9<1 and
    (h-l)^2+4lh u^2 <= .49+4pi²/81<1.
With x=2pi/N<1/2, sin x>=x-x³/6>=(23/24)x, so
    2l sin(2pi/N) >= 23pi/72 >1.
The three rational inequalities using pi enclosures are independently checked in the script. Thus every such band has a pointwise Borel 3-coloring.

## 3. Assemble the six circles

Use the partition lemma on the at most six radii, repeating an endpoint if needed. Assign two disjoint palettes of three hues to the two groups. Within each group, for every cluster independently color the full annular band from its minimum to maximum radius by §2; retain the requested concentric circles. Successive clusters in that group are separated at radial distance >1, so no unit edge between them, and palettes may safely be reused. Across the two groups all hues are distinct. This is a pointwise proper and Borel six-coloring. Since all radii >=1.23 none connects to the center, so give center any two hues. As noted in the theorem, whenever the entire radius list cuts into clusters separated by gaps >1, use this large-radius theorem or the independent <=2.28 doubled-center construction as appropriate on each cluster. The same two prescribed center hues can be obtained by separate global palette permutations per independent cluster (large clusters never contain radius1; only a small cluster containing radius1 cares). This is enough to rule out doubled angular phase certificates of size <=6 in either stated radial range; no claim outside the clearly specified mixed-gap class.

Replay companion: [verify-six-large-radii-doubled.js](verify-six-large-radii-doubled.js), exact finite pattern counts and 9 sector rows. This broad argument differs from ordinary prior arbitrary-five circles by avoiding the two-circle ordinary/nonmeasurable lemmas and by establishing the 6-radii radial grouping. The band coloring itself is standard/prior and credited. No tiny SAT controls are used.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
