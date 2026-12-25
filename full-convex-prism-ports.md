# Arbitrarily shaped strictly convex unit-edge polygon prisms: three-column obstruction

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a shape generalization of full-regular-prism-ports.md, not an unrestricted six-coloring result. It uses that manuscript's directed-edge port inequalities and the independently cross-checked full/five-support star theorem. The map class is identical: locally finite Jordan open regions, finite incident connected regions near each point, distinct hues on adjacent regions, proper six colors on the open regions. No restriction on other boundary shapes, no periodicity, no separation between disjoint same-hue regions.

Let P be the n vertices, in cyclic order, of ANY strictly convex polygon all of whose side lengths are one; n≥3. Let |v|=1, and assume P∩(P+v)=∅ (all 2n points distinct). Suppose all these points have all six hues in their closed supports.
 
The new theorem: this is impossible unless n=4 or n=6. For n=4 and n=6 the port-only compatibility test permits exactly the indicated patterns below, not an actual coloring. For n=6 the regular hexagon special case remains excluded by the geometric fact that six full points cannot lie on a unit circle. No claim is made about nonregular six-sided prisms, n=4 prisms, polygons with collinear successive sides, self-intersecting/nonconvex chains, or overlapping P,P+v.

The proof gives a stronger finite ladder restriction: three consecutive columns of either type A A A or D D D (defined below) are forbidden even without closing the polygon. This is stronger than the previous regular-prism AB D D D five-column test.

## 1. Exact graph and port feasibility applies
Each p_j∈P has the previous and next polygon vertices, plus p_j+v, as three distinct full unit neighbors, and the analogous three for each translated vertex. Since the geometric star theorem bounds any unit circle by three full sites, every prescribed site must have exactly these three full neighbors; any additional unit adjacency to another full site would already be a contradiction. Strict convexity gives non-antipodal polygon neighbor directions. The translation axis cannot be parallel to ANY polygon edge: because both lengths are one, v would be that oriented edge's displacement or its negative, implying a common vertex of P and P+v. Thus at each site all three full-neighbor directions have distinct projective axes. Exactly six local sign sectors occur with distinct labels and positive opening by the star theorem; the directed-edge port compiler and inequalities (2.2) from the regular-prism manuscript apply to every horizontal polygon edge and every matching cross edge.

The proof needs only these necessary constraints. A feasible abstract port assignment does not imply an embedding of open hue regions.

## 2. Convexity forces a single B and C in the column word
Choose a counterclockwise traversal of the strictly convex polygon. Unwrap the directed side angles d_j of p_j→p_(j+1) so that
                 0 < δ_j = d_j - d_(j-1) < π,
and one traversal increases the angle by 2π. This is the usual strictly convex exterior-turn identity; δ_j equals π minus the interior angle at p_j, and the interior angle sum is (n-2)π. The side-length equality is not needed for turning monotonicity, but is needed for the unit-neighbor graph.

Let w be the directed angle of the unit translation v. Rotate the relative direction frame at column j so that the previous-neighbor vector (angle d_(j-1)+π in the original frame) is at zero. The next-neighbor vector then has relative directed angle
                         β_j = π + δ_j,
and the top matching direction is
                         γ_j = w - d_(j-1) - π mod 2π.
The bottom matching direction is the antipode γ_j+π, the other two directions unchanged. Since δ_j∈(0,π), the four boundary directions of the two polygon-side axes, sorted in the relative frame, are 0, δ_j, π, β_j, followed by 2π.

Define the column types by the interval of its top matching direction:
         A: β_j < γ_j < 2π,
         B: π < γ_j < β_j,
         D: δ_j < γ_j < π,
         C: 0 < γ_j < δ_j.
The endpoints cannot occur because v is nonparallel to all polygon sides. For any δ_j within (0,π), these four cases fix the cyclic order of the three oriented axes and their antipodes, hence of all six tangent rays. In/out membership and the directed port endpoint indices therefore depend only on the type, not on δ_j or the size of the gap. The same four fixed representatives as the earlier verifier apply: previous angle 0°, next 270°, and top matching A 315°, B 225°, D 135°, C 45° (bottom adds 180°). Each representative has the indicated cyclic order, and any local rotation/reindexing of sector numbers is absorbed by the complete bijection enumeration.

Interpret these four intervals in the original directed polygon angles. A B column occurs exactly when the unwrapped exterior turn from d_(j-1) to d_j crosses w modulo 2π: indeed γ_j∈(π,π+δ_j) iff w-d_(j-1)∈(0,δ_j) mod 2π. A C column occurs exactly when that turn crosses w+π modulo 2π. The angles w and w+π never equal any side direction (nonparallel axis), and strictly monotone angles make each crossing occur once. The same turn interval cannot contain both, since δ_j<π. Thus there is exactly one B and one C column.

Cyclically begin at B. While d_(j-1),d_j both lie strictly between the already crossed w and the upcoming w+π, the difference w-d_(j-1)-π reduced mod 2π is w+π-d_(j-1) in (0,π), and lies above δ_j precisely because d_j<w+π. So these intermediate columns are all D. After the C turn and before the next B, both side angles lie between w+π and w+2π. Then γ_j=w+3π-d_(j-1) mod 2π is in (π,2π) and exceeds π+δ_j because d_j<w+2π. So these intermediate columns are all A.

This proves the entire cyclic column word is
                            B D^k C A^l,
where k,l≥0 and k+l=n-2. No spacing hypothesis, regularity of the polygon or equality of turning angles was used. In particular the four-type reduction does not require a representative translation angle for a nonregular polygon; its actual monotone direction crossings already determine the word.

## 3. Shorter open-chain obstruction and complete closed case list
Use the exact integer-angle port compiler from the earlier regular-prism verifier. Each vertex state is one of 720 hue permutations in its six cyclic local sectors. A column is a compatible top/bottom pair. Consecutive columns must satisfy both directed horizontal port tests and the next column's cross test. In any tested open chain, globally relabel the first top permutation to identity, and start with all nine compatible first-bottom states. Relabeling is global, never separate at individual vertices.

Additional exact subchain replays are
    open word | successive reachable pair counts
    DDD       | 9,4,0
    AAA       | 9,4,0.
For clarity, at each step the next top and bottom possibilities are the lists compatible with the preceding ports (nine each), tested for cross compatibility, and deduplicated as a set of resulting ordered column pairs. Both open chains have no possible labeling after the third column. They forbid k≥3 or l≥3 in the convex cyclic word. This restriction is stronger than the previous five-column AB DDD test and does not rely on a closing cycle.

For k,l∈{0,1,2}, excluding k=l=0 because n≥3, enumerate all closed-compatible column sequences exactly. The replay fixes the first top identity, loops over each possible first bottom separately, accumulates paths with BigInt counts, then applies both wraparound horizontal compatibility tests. Counts:

 k | l | n | word   | normalized assignments
 0 | 1 | 3 | BCA    | 0
 0 | 2 | 4 | BCAA   | 0
 1 | 0 | 3 | BDC    | 0
 1 | 1 | 4 | BDCA   | 2
 1 | 2 | 5 | BDCAA  | 0
 2 | 0 | 4 | BDDC   | 0
 2 | 1 | 5 | BDDCA  | 0
 2 | 2 | 6 | BDDCAA | 1

Thus only (k,l)=(1,1) or (2,2) satisfy the necessary abstract constraints. All n≥7 are already excluded by the open-chain argument; n3 and n5 are excluded by the finite closed cases. This proves the shape-general theorem. The possible port exceptions correspond to a translation axis placing two side directions on each side in n4, or three on each side in n6. Neither exception supplies a six-color map. Regular n6 is separately forbidden by geometric full-site incidence.

The independent replay is verify-full-convex-prism-ports.js. It is a self-contained copy of the already supplied regular/triangle compiler and replays plus the two new open-chain and eight closed-word checks. Running it produces the preceding exact counts. It uses no geometric approximation, floating-point angle sampling or randomized search.

## 4. Scope and potential continuation
The two open chain restrictions are genuinely finite: even an isolated run of three columns whose six sites have three prescribed full unit neighbors each, nonantipodal local axes, and paired local port templates all A (or all D) cannot occur, regardless of how the endpoints attach to the rest of the map. This can provide local restrictions in other parallel ladders beyond convex polygon cycles, provided the exact port templates and all full-degree hypotheses are independently verified. Arbitrary twisted/nonparallel ladders are not covered by these words.

No inference is made that a hypothetical plane coloring contains a full center or any such prism. The result narrows full-support configurations in locally finite map models, not ordinary plane six-colorability.
