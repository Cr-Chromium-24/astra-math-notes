# A no-go theorem for three coarse hexagon labels with arbitrary two-color refinement

**Theorem.** Tile the plane by regular hexagons of circumradius r in [2/5,1/2]. Ignore all tile boundaries. Assign each open hexagon any one of three coarse labels A,B,C, independently and without periodicity. Give each coarse label two distinct fine labels (the three two-label palettes are disjoint). It is impossible to properly color the union of all open hexagons with these six fine labels subject only to their prescribed coarse palettes. Within every hexagon and among hexagons of the same coarse label, the two labels may be assigned by completely arbitrary pointwise rules, even nonmeasurably. In particular one need not keep any hexagon monochromatic, and the family includes the earlier r=4/9 stock scale.

This is an independent obstruction to a specific proposed three-domain construction. It is NOT a statement about arbitrary six-colorings, arbitrary coarse partitions, or tilings made of other shapes. We do not assume actual three-hue palettes of equilateral triangles or use previous fixed-petal/annex proofs.

## 1. A general open-domain compression for two colors

For any open S in the plane define its active set U={p in S: there exists q in S with |p-q|=1}. This set is open: fix one unit displacement taking p to q, and translate both endpoints a sufficiently small amount. Define the equivalence relation on U of even-length walks in the actual unit-distance graph of S, allowing length zero and allowing repeated vertices. All nonzero paths consist only of active vertices, and all even walks compose.

Each equivalence class is relatively open, in fact contains an ordinary neighborhood of each of its points. Fix p in U. The unit circle about p meets the open S in a nonempty arc, so choose two unit neighbors q_1,q_2 for which w_j=p-q_j are nonparallel. Let R_alpha denote ordinary rotation by angle alpha. For sufficiently small alpha,beta, consider the four-edge walk
    p -> q_1 -> p+d_1 -> q_2+d_1 -> p+d_1+d_2,
    d_1=(R_alpha-I)w_1, d_2=(R_beta-I)w_2.
Its first and third edges are translates of fixed unit edges; second and fourth edges are rotated unit edges. All vertices lie in S by openness, for small enough parameters. The endpoint map from (alpha,beta) has derivative columns J w_1,J w_2 at (0,0), where J is rotation by pi/2; the columns are independent. The inverse function theorem therefore puts a neighborhood of p in its even class. Since the classes form an open partition of U, each connected component of U lies in a single even class. In any proper two-coloring all points of a component of U must share the same label.

This gives an exact general criterion: form a graph on the connected components of U with an edge whenever actual unit-neighbor points occupy those two components, including a self-loop if an actual edge lies inside a component. S has a proper two-coloring iff this graph is bipartite (no loop or odd cycle). Necessity is the previous even-walk result; sufficiency colors components by a bipartition, and all points of S outside U are isolated. No regularity of the underlying two-coloring is needed. Since U is open it has countably many open components; a bipartition here gives Borel labels on S by assigning isolated points arbitrarily to one label. This construction makes three open coarse domains a plausible geometric approach: if three disjoint open domains cover a conull set and each such component graph is bipartite, they give a proper six-coloring on the conull union and hence a full-plane proper Lebesgue-measurable six-coloring by the known density-core completion (Davies, arXiv:2610.12301, Lemma B.1). Below we show a natural coarse-domain family in which it cannot work.

## 2. Hexagonal geometry and contact ports

Use coordinates (u,v) with physical map (r/2)(sqrt(3)u,v). The weighted norm is |(u,v)|_w²=3u²+v². A unit physical edge has weighted length L=2/r in [4,5]. The open tile
    H={|u|<1, |u|+|v|<2}
has closure vertices (0,-2),(1,-1),(1,1),(0,2),(-1,1),(-1,-1). Its weighted circumradius is 2, inradius sqrt(3). The center lattice is (2m+n,3n), m,n in Z. Rotating by 60 degrees in physical coordinates permutes the six nearest-neighbor vectors, preserves H and the weighted norm.

For a source tile H+a and a target H+b define the contact port P_{a,b} to consist of all p in H+a having at least one actual unit physical neighbor in H+b. It is open in the plane. At a given p this is equivalent to
    min_{q in closure(H+b)} |p-q|_w < L < max_{q in closure(H+b)} |p-q|_w.       (1)
Indeed if there is a unit neighbor in the open target, a small motion of that neighbor toward or away from p preserves target membership and changes the distance strictly. Conversely strict inequalities allow interior target points with smaller/larger distances by approximation, and the segment between those points lies in the open convex target and crosses length L.

We need only pairs of tiles occurring in a seven-tile flower (a tile plus six nearest neighbors), so the weighted center distances are sqrt(12),6,sqrt(48). For every such pair the contact port, if nonempty, is connected. Here are exact proofs valid throughout L in [4,5].

- Nearest-neighbor case: by translation and rotation reduce to source H and target H+(2,0). For each p in H, the point p+(2,0) belongs to the target at distance sqrt(12)<4, giving the first inequality of (1) everywhere. To show the second inequality defines a connected portion of H, note that all target points have u'>1, so moving a source point leftward at fixed v monotonically increases each distance to the target. Define the continuous curve
      u_*(v)=-(9/10) min(1,2-|v|),   -2<v<2.
  It lies strictly inside H, with u_*<0. Every source point with u<=0 has distance squared >=27 from the target closure vertex (3,1), hence lies in the port because L²<=25. For each p in the port, the horizontal segment to (u_*(p_v),p_v) is inside H and stays in the port: if it moves left use monotonicity of maximum distance, and if it moves right both endpoints and the segment have u<0. The continuous curve then connects all these segments. The argument covers all six nearest directions.
- Center distance 6 or sqrt(48): for p in the source tile the distance to the target center is at least 6-2=4. The target closure contains its weighted disk of radius sqrt(3), so its maximum distance from p is at least 4+sqrt(3)>5. Thus (1) is equivalent only to the minimum-distance inequality; the port is the intersection of a convex open source with the Minkowski sum of the open target and an open weighted disk of radius L. This is convex, hence connected if nonempty.

If two source ports P_{a,b},P_{a,c} meet and the three tiles carry the same coarse label, they are connected open subsets of the active set of that coarse domain. Consequently every port point facing b and every port point facing c are even-walk related, whether or not the coarse domain contains further tiles.

## 3. Seven-tile flower: strict certificates for the required port intersections

Index the seven centers as
    0=(0,0), 1=(2,0), 2=(1,3), 3=(-1,3),
    4=(-2,0), 5=(-1,-3), 6=(1,-3).
Consider any source a and unordered pair b,c of other flower centers. There are 7*15=105 cases. Under dihedral rotations and reflections of the flower they have 12 orbits: central source, three separation cases; outer source, nine cases (residual reflection across its diameter). For every orbit except the diametral endpoint (a,b,c)=(1,0,4) we exhibit a point in P_{a,b} intersect P_{a,c} simultaneously for ALL L in [4,5]. There is no need to decide the omitted orbit for this obstruction. Our certificates use strict min distance <4 and max distance >5.

Representatives and source-relative p=(i/20,j/20):
    a b c     i   j
    0 1 2    -7  -7
    0 1 3    -6 -18
    0 1 4     0 -39
    1 0 2     7  -7
    1 0 3    -4  35
    1 2 3   -19 -12
    1 2 4   -19 -20
    1 2 5   -18 -21
    1 2 6    12   0
    1 3 4   -19 -20
    1 3 5   -19   0

The small companion exact verifier [verify-coarse-hex-bipartite.js](verify-coarse-hex-bipartite.js) checks that each listed p is strictly interior (|i|<20 and |i|+|j|<40); for each of the two target closures it checks squared weighted min<16 and max>25, using integer arithmetic at scale 20 (thresholds 6400 and 10000). For minimum it suffices to witness a vertex or a perpendicular projection onto an edge, using squared distance D-B²/A where A is the edge squared norm and B its weighted dot with p minus the edge start, requiring 0<B<A. All comparisons use BigInt cross-products. A maximizing vertex suffices for max. Strict closed-target distances imply strict interior witnesses and (1). The verifier enumerates all 105 triples and their dihedral canonical forms, confirms 12 orbits and coverage of 99 cases by the 11 listed orbits; only 6 cases, all outer endpoints of diametral triples, are intentionally omitted. In particular every non-diametral three-tile set has ALL three source-port intersections proved. The central source of a diametral triple is also covered but not needed.

Now suppose some non-diametral triple of tiles a,b,c in the flower has one common coarse label. Choose an actual edge between a,b, another between b,c, another between c,a; these exist by the nonempty ports. At each tile the two endpoints of its incident chosen edges belong to the connected intersecting ports, hence are joined by an even walk inside that coarse domain by §1. Combining the three unit edges and the three even walks gives an actual odd closed walk inside the coarse domain, contradictory to any two-color refinement. No assumption of a geometric unit equilateral triangle in those three tiles is made. Thus any monochromatic coarse triple in a flower must consist of its center and an opposite pair of neighboring tiles.

## 4. Global forcing: parallel whole coarse-color rows

Every seven-tile flower has at least three tiles with some common coarse label, by pigeonhole. Four of a common label are impossible: among them there are three not forming a diametral triple of that flower (in particular choose three excluding its center). Three of a common label must include the center, so at most one of the three coarse labels occurs three times. The only possible multiplicities on a seven-tile flower are therefore (3,2,2), with precisely its center and one opposing nearest-neighbor pair having the first label.

Apply this at every lattice site. Each site has exactly two nearest neighbors of the same coarse label, in opposite directions. If two such sites are adjacent, their common edge fixes the opposite pair direction at both sites. Inducting along that direction shows they belong to a complete doubly-infinite straight row of one coarse label. Every lattice site lies in such a row.

In lattice coordinates (m,n), the unoriented row directions are (1,0),(0,1),(1,-1). Any two nonparallel full rows in these directions intersect at a lattice site, because each pair of primitive direction vectors has determinant ±1 (the linear equation for their intersection has integer coefficients and a unimodular inverse). If the two rows carried different coarse labels this gives conflicting labels at their intersection. If the labels coincided, the intersection site would have four same-label nearest neighbors, contradicting exactly two. Thus all occupied rows are parallel and every site is on one of them. The coarse label is constant along every row. Adjacent parallel rows must have different labels because they have nearest-neighbor contacts; the two neighboring rows of a site must also have different labels, since each contributes two nearest neighbors and the four nonmatching neighbors are two of each other label. Hence the array is forced to be the three colors cyclically on successive parallel rows (up to permutations and reversal).

## 5. No infinite row can be two-colored, even with slits removed

In fact a single infinite row suffices for contradiction. Rotate the row to the horizontal direction. Its open tiles fill the band |y|<r/2 except vertical seams x=(m+1/2)sqrt(3)r (up to an overall translation): horizontal cross sections at |y|<r/2 have exactly the full tile width sqrt(3)r, with open endpoints. Throughout r>=2/5 the upper half-width is at least 1/5.

Take odd n=49, c=n/(n+1)=49/50, a=sqrt(1-c²)=sqrt(99)/50<1/5. Starting at (x_0,0), make n+1=50 unit steps rightward of horizontal component c, with vertical component +a,-a alternating. The vertices have y in {0,a}, and the endpoint is (x_0+n,0). Return leftward via n=49 horizontal unit steps of length one. This is an odd closed walk of length 2n+1=99 (indeed a simple cycle: gcd(n,n+1)=1 prevents intermediate zigzag x coordinates from coinciding with integer-return x coordinates). All vertices are inside the narrow band since a<r/2. A common horizontal translate x_0 can be chosen to avoid every seam for all finitely many vertices: the forbidden translates form a countable set. Therefore there is an actual odd cycle of unit edges among the open tiles of this one row. Those tiles all have the same coarse label, so two fine colors cannot color it.

This contradiction completes the theorem throughout the full closed radius interval [2/5,1/2]. At the endpoints open tiles and strict port inequalities still apply; no unit-distance edge along a removed boundary is used. The result eliminates three coarse labels constant per regular tile as an approach even with arbitrary two-color freedom inside and across tiles. It leaves genuinely different coarse cell shapes, coarse labels that split original tiles, and all unrestricted six-colorings open.


*AI-assisted mathematical research, independently checked but not peer-reviewed.*
