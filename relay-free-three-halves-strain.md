# A two-sided three-halves strain barrier for unit-block covers

Suppose the plane has a closed k-hue unit-block cover: nonempty compact blocks of diameter at most 1 cover the plane, and two distinct blocks of the same hue are at distance at least 1. For a finite graph laid out at planar points let t_e denote the length of an edge, after any one common dilation of the layout. Define
```
b(t)=(arccos t-t sqrt(1-t²))/2,                 0≤t≤1;
h(t)=b(t)/(π/2-b(t)),                          0≤t<1;
h(1)=0;
h(t)=4(t-1) arccos(1/t)/π,                     1<t<2/sqrt(3).
```
For t≥2/sqrt(3) use the trivial collision bound 1. For every set of nonnegative real edge weights w_e,
```
min over all k-labelings c of Σ_e w_e 1[c(x_e)=c(y_e)]
  ≤ Σ_e w_e q_k(t_e),
q_k(t)=min(1,k h(t)) for 0≤t<2/sqrt(3), and q_k(t)=1 otherwise.
```
In particular a graph not k-colorable and with all lengths in the displayed kernel's range must satisfy Σ_e h(t_e)≥1/k. Apply the bound for every scale, including longest-edge normalization, in which only the first branch is required. At t=1−ε the kernel is asymptotic to (4 sqrt(2)/(3π)) ε^(3/2); at t=1+ε it is asymptotic to (4 sqrt(2)/π) ε^(3/2). The first term follows by integrating sqrt(1-t²), namely b(t)=∫_t^1 sqrt(1-x²) dx. Thus the requirement is two-sided of order 3/2 rather than linear and uses no prior regularization or boundary-length estimate.

## 1. Common random placement and measurability

The blocks of each hue are locally finite: one point from each block meeting a fixed ball is 1-separated within that ball. Enumerate the blocks and select the hue of the first one containing each point. This raw selector is Borel and need not be proper at every exactly unit pair. Its labels after one common uniform rotation and an independent common translation uniform in a radius-R disk give a random k-labeling. At each edge of length t, conservation of area or a shift of the translation variable lets us integrate over a radius-(R+C) disk for its first endpoint or midpoint, where C depends only on the fixed finite layout and is independent of the rotation. All spatial upper bounds below have a factor π(R+O(1))² instead of πR²; it tends to 1 upon normalization. The estimate counts whether there is a same-hue block assignment at the two endpoints, an upper bound regardless of selector.

## 2. Short edges and a sharp single-block lens

For t<1 the endpoint blocks must coincide if their selected hue agrees. Fix a length-t vector v and one block Q; put A=Q∩(Q−v). For a,b in A both pairs a+v,b and b+v,a belong to Q. Therefore A−A lies in the intersection of the closed unit disks centered at v and −v. The area of this lens is 2(arccos t−t sqrt(1−t²)). By planar Brunn–Minkowski, 4 area(A)≤area(A−A), so area(A)≤b(t); empty cases are immediate. This single-block estimate is attained by a closed disk of diameter one. For each same-hue block with nonempty overlap contributing an endpoint to our integration disk choose any two points in it separated by v. Their open half-unit disks have union area π/2−b(t). These unions are disjoint across blocks of that hue and all lie in a disk enlarged by a constant because block diameters are at most one. Consequently the expected spatial proportion per hue is at most b(t)/(π/2−b(t)) in the radius limit, uniformly in the orientation. This conclusion includes t=0, possibly trivially.

## 3. Parallel area and the long-edge midpoint

For a compact block Q write V_Q(r)=area{x:dist(x,Q)<r}. For 0<a<b, V_Q(b)≤(b/a)² V_Q(a). For a finite set of centers, partition its b-offset by nearest-center Voronoi cells, up to area-zero ties; each convex cell contains its center. Homothety of ratio a/b about the center sends that piece into its a-offset piece. Sum and then pass to arbitrary compact sets by increasing dense finite subsets and continuity of area from below at each fixed open radius. This inequality also implies the level dist(x,Q)=r has area zero for every r>0 (apply it to r+η and r and then pass to the limit).

Fix 1<t<2/sqrt(3). Since Q has diameter at most 1, a same-hue pair has to be in two different blocks, say z−tu/2 in A and z+tu/2 in B, for midpoint z and direction u. Each of A,B is at distance between 1−t/2 and t/2 from z: the upper bound uses its endpoint, and a closer point than the lower bound would lie within distance <1 of the other endpoint. The closed disk around z of radius t/2 meets at most two blocks of that hue. Otherwise pick three points, one in each such block. Among these three, some pair has angular gap ≤120° around z (a point at z is even easier), and distance at most sqrt(3)t/2<1. Indeed maximizing distance with angular gap ≤120° over radii in [0,t/2] gives sqrt(3)t/2.

For a fixed ordered pair (A,B) of these blocks all realizing u occupy a set of circular diameter ≤α=2 arccos(1/t): if u,u' are two, then opposite labeled endpoints across realizations give t|u+u'|/2≥1. Since α<π/3, these directions fit in a single arc of length α: unwrap relative to one realizing angle into [−α,α], of width <π, then the extreme separation is itself ≤α. If N(z) counts blocks of this hue in the specified distance window, at most N(z) ordered pairs can contribute, as there are at most two (and zero pairs if fewer than two). Hence the conditional angular proportion is at most N(z)α/(2π).

The spatial integral of N over a radius-R disk is bounded by the sum of the distance-window areas over blocks meeting its t/2 expansion. For each such Q that area is
```
V_Q(t/2)−V_Q(1−t/2)
 ≤ [t²−(2−t)²]V_Q(1/2)=4(t−1)V_Q(1/2).
```
This uses the parallel-area inequality in opposite directions around radius 1/2. The open half-unit offsets are disjoint among all blocks of this hue, and those used in the sum sit within B(0,R+t/2+1+1/2), so the normalized spatial mean in the radius limit is at most 4(t−1). Multiplying by the angular fraction yields the asserted upper bound 4(t−1) arccos(1/t)/π per hue.

At t=1 the within-block lens has area zero. For a pair of distinct blocks the midpoint is at distance exactly 1/2 from both blocks; the countable union of such level sets has planar area zero. This proves zero random collision probability also for exact lengths without assuming pointwise propriety of the raw selector.

## 4. From pair estimates to certificates

Sum over hues and edges and take the radius limit. The finite minimum over all k-labelings is at most the expected weighted conflicts under each common random placement, giving the theorem. In particular a layout with weighted unavoidable conflict strictly larger than the displayed sum disproves unit-block coverability, and by the established strict unit-disk subcoloring equivalence rules out the relay-free branch. It does NOT show ordinary k-colorability of the plane fails unless an independent unrestricted bridge is proved (or the witness itself is exactly unit). No actual violating near-unit graph is supplied here.
