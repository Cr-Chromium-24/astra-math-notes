# Removing unit-circle boundaries by displacing finite concentric stacks

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by separate mathematical reviewers; not peer reviewed.

## Statement and scope

Let a proper k-coloring of the plane be a locally finite Jordan map in the sense of Sokolov–Voronov: each open region is monochromatic, neighboring regions have distinct colors, and each boundary point is assigned a color of one of its incident open regions. Assume each map edge is a finite concatenation of straight or circular-arc pieces. Suppose:
1. Whenever a unit-circle boundary piece centered at O separates hues A and B and both occur in the closures of open regions at O, those hues share a nontrivial boundary germ at O. This is automatic for a cubic/trivalent map, since every pair of incident hues is adjacent.
2. For each center O of a unit-circle boundary piece, the total number of boundary pieces centered at O with positive integer radii is finite.

Then there exists a proper k-coloring with the same map incidence and face labels whose boundaries are locally finite piecewise real-analytic semialgebraic arcs, and every unit circle meets the boundaries in a finite set.

In particular, by Sokolov–Voronov Theorem 1, **a proper six-coloring of the plane by a cubic locally finite map with piecewise straight/circular boundary edges must have at least one unit-arc center with infinitely many concentric boundary pieces of positive integer radii, which by local finiteness have unbounded radii. This does not assert one common angular interval or an infinite linked chain.** This excludes all such cubic maps of bounded circular radii, including any periodic finite-template cubic map made from straight and circular arcs. More generally the same exclusion holds for maps satisfying (1) and having no trichromatic vertices of degree greater than three. It does not exclude arbitrary measurable/ordinary six-colorings, maps with nonadjacent hue supports at an arc center, noncircular curved edges, or maps with genuinely infinite concentric stacks. It is a structural restriction on a constructive architecture, not a determination of the plane's full chromatic number.

We use the ordinary proper pointwise condition, including all boundaries. The replacement will preserve that condition directly, with no null-set argument.

## 1. Elementary consequences of properness

Write U_A for the union of open regions of hue A and F_A=closure(U_A). An actual point of hue A belongs to F_A under the boundary-ownership hypothesis.

**Side/normal lemma.** Let p be an interior point of a smooth boundary piece incident to hue A. If q∈F_A and |p−q|=1, then q lies on the normal line at p and is a boundary point of the old map.

For the normal assertion, if the tangential derivative of the distance to q were nonzero along the boundary at p, there would be two nearby boundary points at distances strictly below and above one from q. Approximate them by interior points of the same local incident A region, preserving the strict inequalities. Take an interior A point arbitrarily close to q and use a path between the two nearby interior points in that local A region. The intermediate value theorem forces a forbidden unit pair. Therefore the tangent at p is perpendicular to q−p. If q were itself an interior A point, a nearby interior A point p' approaching p would have its unit circle meet the small A neighborhood of q (equivalently translate q by p'−p), also a contradiction.

At p=O+r e(θ), where e(θ) is the unit vector of angle θ and r>0, this lemma gives q=O+(r±1)e(θ). For integer r≥1 these are the adjacent concentric radii, with the minus case equal to O when r=1.

**Center lemma.** A unit-circle border piece centered at O cannot separate two hues A,B both in support at O if they share a boundary germ there. To prove this, fix any interior point p on that piece and call the outside adjacent hue A and inside adjacent hue B. Choose interior nearby points x_A radially outside p and x_B radially inside p. For all z sufficiently close to O, |x_A−z|>1 and |x_B−z|<1. If z∈F_A in that small neighborhood, then |p−z|≥1: otherwise approximate p by an interior A point with distance<1, approximate z by interior A, and use a path to x_A in the same local region to find a unit pair. Similarly z∈F_B there implies |p−z|≤1. Thus every point of the common A/B boundary germ at O is, sufficiently near O, at distance exactly one from p. Apply this to two distinct interior points p,p' of the original unit-circle piece. A nontrivial initial part of the common germ would then lie in the intersection of two distinct unit circles, which has at most two points, impossible. By hypothesis (1), at least one of the two adjacent hues is absent from the support F_A,F_B at O.

**Concentric side lemma.** Consider two boundary pieces on radii r and r+1 about O, present on an overlapping open angular interval, with r≥1. If both have hue A as an incident color, that hue must be on the inner side of the lower arc and the outer side of the higher arc.

Indeed, the two points on a common radial ray have distance one. Equal inward/outward signs on the two circles would give an actual pair of interior A points at radial separation exactly one by moving both by the same sufficiently small signed amount. If A faces into the gap (outer side at r, inner side at r+1), interior points on an aligned ray have distance<1. On slightly distinct rays the corresponding boundary points have distance>1 by the cosine law; approximate them by A interiors. A product of sufficiently small one-sided connected A neighborhoods of the aligned points contains both strict-sign configurations and hence a unit pair, contradiction. The sole remaining orientation is the claimed away-from-gap pair. These three observations use only properness and elementary local connectedness of the two incident faces; they do not assume any regularity of the pointwise boundary assignments.

## 2. Organize the finite stacks

For each center O of any old unit-circle boundary piece, choose an integer K_O bounding all positive-integer radii of old pieces centered at O (exists by hypothesis 2). There are only finitely many such pieces for this O. Split their angular domain into finitely many open intervals I, with finitely many endpoints discarded as cut points, so that on each I:
- each radius j=1,...,K_O either has no centered boundary piece or has one fixed piece with constant labels on its inward and outward sides;
- no angular parameter interior to I corresponds to an intersection of S(O,j−1) or S(O,j+1), for j≥1 and positive neighboring radius, with any old boundary piece not supported on that very circle.

The first condition follows by cutting at old piece endpoints. For the second, all circles of relevant radii lie in a compact disk and intersect only finitely many old pieces. Two distinct supporting circles or a circle and a line meet in at most two points; no overlap is possible except on the supporting circle already included under its relevant integer radius. Include endpoints of those coinciding pieces in the first cut set. Also subdivide so each interval has length <π and the corresponding pieces admit a rational half-angle parameter t∈(a,b) with finite endpoints. Thus each surviving arc is a smooth one-sided boundary chart with constant hues. The cuts add no map vertices: they merely subdivide edge parameterizations.

For intervals I which have a unit-radius arc, select one displacement plan:
- If its outer hue is absent at O, plan to move this unit arc inward, growing the outer hue. No other arc need move. By the normal lemma, the only possible contacts of that hue are at O or radius two. The former is absent by selection. A persistent contact at radius two would contradict the concentric side lemma because the lower arc has hue A on its outer side. Isolated nonconcentric contacts were removed by the cuts.
- Otherwise its inner hue is absent at O by the center lemma. Move the unit arc outward, growing the inner hue. At a currently marked radius j, if the grown hue also occurs on the centered arc at radius j+1 over I, mark that upper arc for outward motion too. The concentric side lemma says this common hue is necessarily the higher arc's outer hue, so at the higher arc we grow a different hue, its inner one. Continue upward until no such link occurs. The chain is finite, terminating no later than K_O.

In an outward chain call a growing arc's next linked arc its successor, if any. By the normal and concentric side lemmas, at every point p interior to a growing arc the only possible unit contact q∈F_A of its grown hue A is the aligned point on its successor, when that exists. For radius one the inward contact O is absent by choice; for larger radius the inward-link contact would have A on the inner side of the higher arc, impossible by the concentric side lemma. Every nonconcentric candidate was cut out, and a candidate q in an interior region of hue A is impossible by the normal lemma. Thus the asserted list is exhaustive.

A boundary piece on a circle of center O cannot be a piece centered at any other point. Consequently different center constructions never request conflicting displacements on the same open piece. At a fixed center the angular intervals are disjoint, and within one interval there is at most one chain initiated from the radius-one piece. Inactive pieces stay unchanged.

## 3. Choose disjoint open collars for all pieces

Regard all active arcs over their subdivided angular intervals and all other old edge pieces as the family of old closed pieces, with endpoints included. It is locally finite: a given old piece has just one supporting center and is split finitely many times in that center's construction. Pieces have disjoint relative interiors and can meet only at endpoints. For each active piece P at radius j over I, choose a positive continuous function h_P(θ), semialgebraic in the rational half-angle chart parameter t, on I, vanishing at endpoints, at most 1/100 and much smaller than the Euclidean distance from p=O+j e(θ) to the union of all *other* old pieces. For instance take a small fraction of the minimum of that distance (capped at one), a positive function vanishing at the two ends, and 1/100.

Such a function exists with the stated semialgebraicity: on the compact chart, only finitely many other pieces within distance one can matter; each is semialgebraic, distance to their union is a continuous semialgebraic function. At any interior point of P that distance is positive. The union is locally finite and closed. The polar collar

    V_P = {O+(j+z)e(θ) : θ∈I, |z|<h_P(θ)}

is open and meets no old boundary other than its own open piece. Its two halves lie on the two fixed incident faces. By choosing h_P≤one quarter of the distance bound just described, all these collars are pairwise disjoint, even across different centers: if a point of two collars came from anchors p,q on distinct pieces, then |p−q|≤h_P(p)+h_Q(q)≤|p−q|/2. On one circular piece radial rays give the claimed two distinct sides, since h_P<j.

For a growing arc P of hue A, let W_P=V_Q if it has successor Q, and W_P=empty set otherwise. Define the anchor gap

    g_P(p)= min(1, inf_{z∈F_A \ W_P} ||p−z|−1| ).

The set inside the infimum is closed, and the only possible contact on the full F_A is the aligned successor point, which lies in the open excluded collar W_P. Thus g_P(p)>0 at every interior anchor. Infimum may be restricted to a fixed compact disk containing the entire piece and its distance-two neighborhood, together with the cap of one. The gap is a continuous semialgebraic function of the chart parameter: in a compact disk the closure of the union of old open A faces is semialgebraic by finite piece arrangement, regardless of arbitrary actual labels on their boundary points. The capped minimum over the closed semialgebraic set is semialgebraic by real quantifier elimination. The gap is Lipschitz in p (the minimized function is one-Lipschitz). This also covers the case W_P is empty.

## 4. Uniformly small bump on each finite chain

Use one positive polynomial bump w(t)=ε[(t−a)(b−t)]^N over the entire common angular chart of each chain, with integer N≥3. For an inward move use displacement magnitude δ_1=w; for an outward chain use δ_j=4^(j−1)w at its marked successive integer radii. Choose N and then ε>0 so small that, simultaneously at every interior anchor of every marked piece on that chain,

    δ_j < h_P/4,    δ_j < g_P/4,    δ_j < 1/100,

and √δ_j, viewed as a function of angle on I extended by zero to the entire angular circle, is Lipschitz with constant ≤1/(10π).

Here only finitely many h,g functions are involved and each is positive continuous semialgebraic on the closed-chart interior. Each admits a lower bound by a positive constant times a sufficiently large power of (t−a)(b−t). For reference this mild one-variable fact is also elementary from real quantifier elimination: the graph of a positive semialgebraic function lies in the zero set of a nonzero polynomial (take the product of the nonzero polynomials defining its sign formula, since otherwise a graph point would lie in an open two-dimensional region). Remove any maximal power of the value variable; the remaining constant term is a nonzero polynomial in t. Near an endpoint its absolute value has a polynomial lower bound, while the other terms are bounded by a constant times the positive function after capping that function at one. Thus the power lower bound follows near each end and on the interior by compactness. Applying this to the finite minimum of the scaled bounds yields a sufficiently high N. For N≥3, the square root of the polynomial bump has bounded angular derivative up to the two ends (the half-angle chart is smooth there) and vanishes at the ends, so its Lipschitz constant on the angular circle tends to zero with √ε. The maximum over the finite chain can be made ≤1/(10π). This proves existence without assuming a uniform lower bound along an open arc or across different chains.

Move each marked arc radially by its signed δ_j: all signs positive along outward chains, the sole inward move negative. The swept closed strip at angular parameters interior to I is recolored to the growing hue, including the shifted boundary; old endpoints retain their old labels. These are the only actual changes.

The new map has identical incidence because each move is effected by an increasing piecewise linear change of the radial coordinate inside its collar, sending z=−h to itself, z=0 to the signed displacement, and z=h to itself, and identity outside. Collars are disjoint. At all ends these changes and their inverses tend to the identity since h and δ vanish. The union map is a homeomorphism, locally a union of finitely many such changes (collars within 1/100 of their locally finite old pieces), preserving faces, adjacency and vertex degrees. The face labels are the same; the pointwise boundary assignment just specified is allowed regardless of which adjacent hue formerly owned a point.

## 5. Properness, including adjacent-chain and boundary points

For this proof treat every point in a swept closed strip as newly assigned, even if its old label was already A. Every newly assigned point x of hue A has an anchor p∈F_A on its old growing arc P and |x−p|≤δ_j(p). Old unchanged points of hue A belong to F_A.

**Old versus new outside an excluded collar.** For an unchanged point y∈F_A\W_P,

    ||x−y|−1| ≥ ||p−y|−1|−|x−p| > 0

because the former gap is at least g_P(p) and |x−p|<g_P(p)/4. This includes every old point when there is no successor.

**Old versus new inside the successor collar.** The growing arc is on radius j≥1 of an outward chain, hue A being inward there. Its successor is radius j+1 and has A on its outer side; its outward shift removes A from the entire old collar segment between old and new boundaries, now grown to the other hue. Consequently any surviving old A point y in W_P on angular ray φ has radius r_y≥j+1+δ_{j+1}(φ). The new A point x on ray θ has radius j≤r_x≤j+δ_j(θ). Suppose |x−y|=1. Put t=the shortest unsigned angular difference between θ and φ (0≤t≤π). The cosine law gives

    2 r_x r_y(1−cos t)
       =1−(r_y−r_x)^2
       ≤1−(1−δ_j(θ))² ≤2δ_j(θ).

Since r_x,r_y≥1 and 1−cos t≥2t²/π², we have t≤π√δ_j(θ). The Lipschitz bound from §4 yields

    √δ_j(φ) ≥ √δ_j(θ)−t/(10π) ≥ 0.9√δ_j(θ).

Here φ is in the same chain interval (by collar definition), and the circle metric handles wraparound. Hence δ_{j+1}(φ)=4δ_j(φ)≥3.24δ_j(θ)>δ_j(θ). We get r_y−r_x>1, impossible. This strict inequality also handles all points chosen on a boundary. No assumption of radial alignment of the possible forbidden pair has been made.

**New versus new.** For two newly assigned points x,y of the same hue A with anchors p∈P,q∈Q, neither anchor lies in the other one's excluded collar. Indeed the excluded collar of P contains only the old boundary piece of its successor (at angular parameters in the same interval). That piece grows a different hue, not A, by the chain construction. It cannot supply the anchor q of a new A point. Thus q∈F_A\W_P and p∈F_A\W_Q, and

    D=||p−q|−1|≥g_P(p),g_Q(q)>0.
    |x−p|+|y−q|< (g_P(p)+g_Q(q))/4≤D/2.

The reverse triangle inequality excludes a unit pair. This includes anchors on the same piece (and coincident anchors). Original endpoints not assigned anew are old points. Old-old pairs remain proper by the hypothesis. Together these cases establish pointwise properness globally.

## 6. The altered boundaries have no unit-circle subarc

Every old unit-circle piece was subdivided into finitely many intervals I and displaced on each open interval. Every other displaced integer-radius arc lies in some finite outward chain. A new piece is

    t ↦ O + (j ± δ_j(t)) e(t),

where e(t) is the rational half-angle parameterization of the original circle, and δ_j is a nonzero polynomial which vanishes to order at least three at the endpoints. It is real analytic and semialgebraic on the closed-chart parameter interval; at each end it has the same tangent and curvature as the old arc. If any subinterval lay in a unit circle, the analytic identity theorem applied to the circle equation would force the whole piece to lie in that circle. For j>1, the preserved endpoint and its curvature 1/j rule this out. For j=1, the two distinct preserved endpoints and tangent at the first uniquely determine the old supporting circle (equivalently, the matching curvature vector at an endpoint determines its center). But the radial displacement is nonzero throughout the open interval. This is impossible too.

More explicitly, substituting the perturbed rational parametrization into any unit-circle equation gives a rational function whose denominator never vanishes on the chart. Its numerator cannot be identically zero by the preceding argument and therefore has finitely many zeros. Thus each displaced piece intersects each unit circle in finitely many points. Each untouched piece is a straight segment or nonunit circular arc, which has the same property. The modified family is locally finite and each edge is a finite concatenation of such pieces. Since a unit circle is compact, it intersects only finitely many pieces in finitely many points. This is precisely the no-unit-arcs/finite-intersections condition of Sokolov–Voronov, not just absence of a smooth subarc.

Applying their Theorem 1 to the resulting trivalent (or no-high-degree-trichromatic) map gives the stated six-color obstruction.

## Context and credits

G. Sokolov and V. Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958v1, https://arxiv.org/pdf/2502.01958, especially Conditions 4–7, Theorem 1/Corollary 1, and §9 Question 2; journal DOI 10.1016/j.disc.2026.115321. They proved the result when unit-circle intersections are finite and no trichromatic vertex has degree greater than three, and asked about dropping constraints. Their Proposition 1/2 already supply the basic same-color path obstruction used in §1. Our new step is the simultaneous guarded deformation of whole finite concentric stacks, including strict interchain safety and boundary preservation. No novelty is claimed for the elementary intermediate-value lemma, planar map topology, Tarski–Seidenberg, or the known map six-color lower bound. Our preceding independent geometric research also identified integer-radius cascades under a different maximal-open-cover normalization; the present theorem applies directly to actual maps in its stated piecewise-circular setting and does not rely on that normalization. A preliminary literature check of Sokolov–Voronov was made; absolute priority is not certified.

The assumption of a finite concentric stack per center is essential to the proof's finite simultaneous amplitude choice. An infinite chain could force displacements tending to zero and may not admit this argument. Likewise nonadjacent repeated sectors at a center can invalidate the center lemma's adjacency premise; we do not claim such maps are impossible. Thus this result is a constructive architecture obstruction and a partial restriction on Sokolov–Voronov's question, not a solution of general Hadwiger–Nelson six-colorability. See the [finite-disk consequence](concentric-stack-disk.md) and [semialgebraic edge extension](concentric-stack-semialgebraic.md).
