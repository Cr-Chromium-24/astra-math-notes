# Synchronized full-site ports: triangle parity and regular polygon prism exclusion

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a geometric restriction on full-closure-support sites in a hypothetical six-hue locally finite Jordan map with finite incident connected open regions. It does not establish existence of such sites or rule out arbitrary six-colorings. It uses the independently cross-checked full/five-support star pressure theorem in the companion full-five-support-star-pressure.md, especially Sections 1–3 and 5. No convexity, separation between different components of a hue, common hull, periodicity, or bound on total perimeter is assumed.

Main conclusions.
1. At an equilateral unit triangle of full-support sites, each degree three in the full-support unit graph and with no antipodal pair of its three neighbor directions, the third (nontriangle) unit edge axes must lie in the short projective angle between their two triangle edge axes at an EVEN number of the three vertices: zero or two. A further necessary condition is that the three edge near-label sets have a common hue. In particular three pairwise parallel third-edge axes are impossible.
2. For every n≥3 other than n=4, a translated regular unit-edge n-gon prism cannot consist entirely of full-support sites. More precisely, if P is the vertex set of a regular planar n-gon of side length one and |v|=1, and P∩(P+v)=∅ (so 2n distinct sites), it is impossible that all of P∪(P+v) are full. The n=6 exclusion uses the earlier geometric full-support unit-circle incidence. The abstract square n=4 port test admits two normalized assignments; these are NOT actual map colorings or evidence that square prism is realizable. We claim no result here for overlapping/degenerate translated polygons.

## 1. Map and incident sign ingredients
The six open hue classes are unions of connected open map regions. Write F_i for the closure of hue i, and call p FULL if p∈all six F_i. The earlier star theorem proves that there are at most three distinct full sites on any unit circle; if exactly three, its center is full and its local six regions are exactly the six sign sectors (including cusps if two neighbors antipodal) of the three unit circles centered at those neighbors, each with a different hue. When no pair of the three directions is antipodal, their six tangent rays are distinct, and all six sectors have positive opening. The full-site graph of unit edges has maximum degree three.

For a full unit edge pq, all i-regions incident at p lie on one strict side of the unit circle around q, and the same holds vice versa; their signs match for each hue (both inside or both outside). This is the near-label subset N(pq) shared by both endpoints. If each endpoint has three full neighbors in distinct projective axes, N has size three. These facts were proved by comparing connected regions and strict distances in the companion. In particular they require genuine local connected regions, not an arbitrary merely dense-open sample with infinitely many islands at a point.

## 2. The directed-edge port restrictions
Suppose p,q are full sites at unit distance, each having exactly three full neighbors in distinct projective axes. Orient the edge from p to q and use coordinates p=(0,0), q=(1,0). At OMIT NO side of the edge the local six sectors at each end are exact, so the circle around the opposite endpoint has two incident boundary half-arcs at that endpoint. Each half-arc separates one near and one far hue. Define geometric U,L (upper and lower) at BOTH p and q using the common positive/negative vertical directions in these coordinates. Denote the hues of its near/far regions immediately incident to the U/L half-arc by n_U,n_L and f_U,f_L, respectively. They are the two endpoint hues of the near block, and the two endpoint hues of the far block, in the cyclic order of local sector labels; within each block they are distinct.

Claim:
 n_U(p)≠n_L(q),  n_L(p)≠n_U(q),
 f_U(p)≠f_U(q),  f_L(p)≠f_L(q).                     (2.1)

Proof of the first and third inequalities (the lower half-arc gives the other two by reflection). The upper arc of the unit circle centered q departing p consists locally of points y=q+u with u=(-cos θ,sin θ) and θ>0 small. The near hue at p adjacent to this arc lies inside B(q,1); the far hue lies outside. Both are incident open connected regions whose boundaries include the relevant upper arc near p. For any actual hue-i points z sufficiently close to q, their distances to the near arc's connected region of hue i (if i is that near hue) are all <1: start with a fixed interior point of the region strictly inside B(q,1), preserve its strict sign under z→q, and use connectedness/properness. Therefore |z-y|≤1 for points y in its arc closure. For the far arc hue the analogous inequality is |z-y|≥1. This is the same connected-region argument used at a single unit contact; we apply it at any fixed small nonzero θ.

If the near arc hue equals n_L(q), its q-sector approaches the downward tangent ray (0,-1) from within the near side at q. Because the sector has positive opening and its other boundary circle has a different tangent axis, actual points of that hue z=q+t w exist for sufficiently small t>0 with w in an arbitrarily small one-sided angular neighborhood of (0,-1). Here u·w<0 can be ensured since sin θ>0. Then |z-y|²=1+t²-2t u·w>1, contradiction to ≤1 for that near arc. If the far arc hue equals f_U(q), its source sector approaches (0,1) at q from the far side. Choose w close to (0,1) giving u·w>0 and take t>0 so small that t<2u·w. Then |z-y|²<1, contradiction to ≥1 for the far arc. This proves the claim. The existence of actual points in these directions follows directly from the exact local sign regions cut by the three smooth circles with distinct tangent axes: every strictly intermediate direction remains in its designated region for all sufficiently small radial distances. No cusp case was used or claimed here.

For computation use DIRECTED port names at each endpoint, i.e. upper is +90 degrees from its edge vector toward the other endpoint, and lower is -90 degrees from that edge vector. At q that vector is opposite, so q's directed upper/lower are the geometric lower/upper in (2.1). Thus the exact compatibility test on two directed ports a,b is
 a.N=b.N,
 a.nu≠b.nu, a.nl≠b.nl,
 a.fu≠b.fl, a.fl≠b.fu.                               (2.2)
This formulation is symmetric in a,b. The two inequalities for each near or far block constrain only that block; with a fixed adjacent port there are three of the 3! permutations of that shared near set and three of the 3! permutations of its far complement, hence nine candidate states at the other endpoint. The verifier checks this count throughout. These are necessary constraints; no sufficiency for a real map is claimed.

## 3. Exact finite port compiler
Each local site has three neighbor directions in distinct projective axes. Their six tangent rays (±90 degrees from each directed neighbor vector) cut the local small circle into six positive sectors. Enumerate all 6! bijections between these cyclic sectors and the six labels. For a port directed at angle α, the three near sectors are those whose interior angles have positive cosine relative to α (inward half-plane in the tangent limit). In the chosen exact integer-degree representatives, choose midpoint angles and compare their doubled circular signed angular difference to 180 degrees, avoiding floating-point trigonometry. The port's directed n_U,n_L,f_U,f_L occur just before α+90, just after α-90, just after α+90, and just before α-90, respectively. Integer ±1 degree probes suffice for all representatives here because their tangent directions are separated by at least 30 degrees (in column reps at least 45). Every edge's two ports are then tested by (2.2).

Changes of direction that do not change the cyclic order of tangent rays preserve this discrete compiler: the signs relative to each edge and adjacent sectors on each side of its tangent ray are determined by that order and the directed vector orientation. Cyclically reindexing the local sectors merely permutes the 6! states. A global permutation of hue names leaves every compatibility rule invariant; fixing the first site's ordered sector list to (0,1,2,3,4,5) is a valid normalization, because any feasible labeling can be globally relabeled to this list. We do not normalize permutations separately at different vertices.

The standalone verifier verify-full-regular-prism-ports.js contains the actual exact port compiler, all enumerations and assertions. It uses only finite permutations, integer angle arithmetic, comparisons, bit masks and BigInt for counts. 

## 4. Unit equilateral triangle parity and common-near condition
For equilateral p0=(0,0), p1=(1,0), p2=(1/2,√3/2), the known neighbor directions at the three vertices, in increasing order of OTHER triangle vertex ID, are
 p0: 0°,60°; p1: 180°,120°; p2: 240°,300°.
Each third axis is projective (its orientation may be reversed, but the port constraints between the two triangle edges only depend on this axis). It is distinct from the two triangle-edge axes because our three neighbor directions are nonantipodal and all neighbor sites distinct. There are exactly two available projective intervals: a short gap 60° and a long gap 120°. Write acute=1 for the first, 0 for the second. Representatives chosen for (short,long) at p0,p1,p2 respectively are (30°,120°),(150°,60°),(90°,0°). Their tangent-ray order is the same as all axes in the appropriate open interval.

For each of the 8 acute-bit triples, compile the three vertex states. Fix the first to identity, enumerate all 720 at second and 720 at third, keep those satisfying (2.2) on the first two edges, then check the remaining edge. For the three shared near subsets A=N(01), B=N(12), C=N(20), we also record sorted pair intersection sizes, triple intersection size, and common far size |[6]∖(A∪B∪C)|. The exact replay counts (first-site normalized) are:

 acute bits | count | sorted pair intersections; common near; common far
 000 | 8 | 2,2,2 ; 2 ; 1  (all 8)
 100 | 0 | -
 010 | 0 | -
 110 | 8 | 1,1,2 ; 1 ; 0  (all 8)
 001 | 0 | -
 101 | 8 | 1,1,2 ; 1 ; 0  (all 8)
 011 | 8 | 1,1,2 ; 1 ; 0  (all 8)
 111 | 0 | -

This finite proof gives even parity of the short-gap placements and at least one common near hue. In particular three parallel third axes would have one common projective angle not equal to a triangle-edge axis. The three vertices' short 60° gaps are (0,60),(120,180),(60,120) modulo 180°, partitioning all such axes. Thus exactly ONE acute bit would be present, contradiction. This excludes a full unit triangle with those parallel third spokes under all stated nonantipodal degree-three assumptions. It does NOT exclude arbitrary triangles of full sites with fewer than three neighbors or with antipodal directions.

## 5. General regular n-gon prisms: reduction to a four-type word
Let P be regular unit-edge n-gon, n≥3, and v unit displacement with P and P+v disjoint. Assume every one of their 2n distinct sites full. Each p in either polygon has its two polygon neighbors and one translated matching neighbor at distance one, three distinct other full sites. The full-site incidence theorem forbids any fourth full unit neighbor, so each prescribed site's full degree is exactly three. Any extra unit edge to any other full site would already contradict that theorem. The two polygon neighbor directions cannot be antipodal for a nondegenerate regular polygon. If the translation were parallel to any polygon side, its unit length would equal that side's vector or its negative, causing a vertex to coincide between P and P+v. Thus by disjointness the translation axis is nonparallel to every polygon edge, and all three directions at each site are in distinct projective axes.

Orient polygon edges counterclockwise, indexed j=0,...,n-1 with vector directions d_j=360j/n degrees after a rotation, and use columns j consisting of p_j and p_j+v. A cyclic reindexing of the starting side rotates the direction frame by integer multiples of 360/n. Modulo 180°, for n odd these shifts are twice the step 180/n and run transitively through the n equally spaced side axes (2 invertible modulo odd n); for n even they are the step 360/n on the n/2 equally spaced side axes. Therefore in both cases the axis gaps are permuted transitively by the allowed cyclic reindexing/frame rotation. Swapping polygon layers reverses v and permits selecting its actual angle in the positive representative gap. We may put the translation direction in the first projective gap immediately after 0°: width 180/n if n odd, 360/n if n even. Since no axis crosses any side axis while varying within this open gap, the cyclic port compiler is unchanged. Take the representative θ=90/n degrees for v, strictly inside in either parity.

Scale all angles by n, for exact integer arithmetic. The full angle circle is now 360n. At top column j the previous polygon edge points to p_(j-1) at scaled direction 360(j-1)+180n (mod 360n), next edge points at 360j, and matching edge at 90. In a relative frame with previous edge direction zero, the directed next-edge angle is
                      β=180n+360,                  (5.1)
and the top cross-edge angle is
                      γ_j=180n+450−360j mod 360n.   (5.2)
(The bottom cross direction differs by 180n; previous and next directions unchanged.)

For n≥3, the oriented axes of previous and next edges and their antipodes, in increasing relative circle order, are
                     0, 360, 180n, β,
with 360<180n<β<360n. The local paired top/bottom tangent-ray cyclic orders remain fixed while γ ranges in any one of the four open intervals. Denote their paired column types:
 A: β<γ<360n; B: 180n<γ<β;
 D: 360<γ<180n; C: 0<γ<360.
No endpoint is included (our representative avoids all coincident axes). These paired types are independent of n, because tangent ray order is obtained from the order of directed axes and their antipodes by a common 90° rotation. One can compile their top/bottom ports using previous direction 0°, next 270°, and representative cross angles A 315°, B 225°, D 135°, C 45° (bottom cross adds 180°). The directed next angle 270° has the same cyclic location relative to previous and antipodes as (5.1), and rotating/reindexing sectors does not affect the state set.

Now (5.2) gives γ_0=β+90 in A, γ_1=180n+90 in B. Before the first wrap, decrease by 360 at each step j. The unique j with 0<180n+450−360j<360 is j_C=floor(n/2)+1; this follows by dividing by 360 (n/2+1.25 lies strictly between successive integers for both odd/even n). For j=2,...,j_C-1, the direction lies in D. After j_C it wraps near 360n and remains in A until j=n-1. Thus the exact cyclic word is
        A B D^[floor(n/2)−1] C A^[ceil(n/2)−2].     (5.3)
For n=3 both exponent rules give zero and the word is ABC. For n=4 it is ABDC. This formula is a consequence of the angle inequalities, not an extrapolation from a finite scan over n.

## 6. Exact open and closed ladder replays
A column state is an ordered pair of one top and one bottom sector permutation compatible on their matching unit edge. Horizontal connections between consecutive columns must satisfy (2.2) at both top and bottom; the last column connects similarly back to the first for a prism. There are no other constraints used in this negative test.

A particularly useful open-chain word is AB D D D. Fix the first top site's permutation to identity (global relabeling); its first bottom compatible states number nine. Propagate reachable pairs to successive columns, enumerating the at most nine permitted new top states and nine permitted new bottom states from their respective preceding ports, and retain exactly those satisfying cross-port compatibility. Deduplicate resulting pairs, since only reachability matters. The exact counts including column 1 are
                   9, 12, 27, 22, 0.              (6.1)
This is a finite OPEN five-column obstruction, not a condition depending on closure at large n. In (5.3), for every n≥8 there are at least three D columns immediately after A,B; thus every such full prism would contain this forbidden open chain. Arbitrarily long prisms are excluded by the same finite proof.

For n=3,...,7, instead count all closed-compatible sequences of column states. For each of the nine initial bottom states separately (initial top still fixed), propagate integer path counts by the same transitions, retaining multiplicity of prior sequences; then impose both final-to-first horizontal tests. The standalone verifier uses BigInt. The exact results are:
   n | word | normalized closed port assignments
   3 | ABC | 0
   4 | ABDC | 2
   5 | ABDCA | 0
   6 | ABDDCA | 1
   7 | ABDDCAA | 0

The n=6 result is intentionally NOT reported as zero: it passes this port-only abstract test once. But the geometric family is impossible anyway by the earlier full-support circle bound: a unit regular hexagon has circumradius exactly one, so its six full vertices surround a radius-one circle, forbidden. No actual map is implied by the abstract nonzero counts at n=4 or n=6. We claim no square obstruction from these port data.

The n=3 exclusion also follows from Section 4's triangle parity, independently checked by both replays. Combining the exact cases with the all-n word and (6.1) proves the announced distinct-site regular prism obstruction except n=4. Extra cell subdivisions cannot evade it, since the full-neighbor theorem already forces the exact six local sectors at each degree-three site. Extra full unit neighbors only strengthen the independent degree-three contradiction.

## 7. Limits and possible use
These results constrain potential high-support networks of locally finite hypothetical six-hue maps. The prior cusp row has only two full unit neighbors at each shown center; it is unaffected. No inference is made for arbitrary irregular degree-three graphs, or for full sites whose neighbors do not have the required degree three/nonantipodal directions. The open-chain obstruction and triangle parity might be useful in a future global classification, but do not force every hypothetical six-coloring to contain a full site (let alone a regular prism). No whole-plane conclusion or probabilistic-energy bound is claimed.

Credit the earlier full/five-support star pressure theorem and Sokolov–Voronov connected-region contact geometry. The new part is the directed port inequality at exact full-site sectors and its two exact finite propagations, including the all-n regular prism reduction. Independent 
