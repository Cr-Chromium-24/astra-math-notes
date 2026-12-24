# Exact bipartiteness threshold for the union of two unit circles

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

Let C_a={x in R²: |x−a|=1}, and give C_a ∪ C_b the ordinary unit-distance graph (all distinct points at distance exactly one adjacent). No measurability assumption on colorings is made.

**Theorem.** This graph is bipartite if and only if |a−b|=0 or |a−b|>1+sqrt(3). In the bipartite cases an everywhere-defined Borel two-coloring exists. For 0<d=|a−b|<sqrt(3)−1, it contains an actual finite odd cycle of length at most
    4 ceil(4*pi/(3d)) + 5.
For sqrt(3)−1≤d≤sqrt(3)+1, it contains an equilateral unit triangle. In particular all distinct centers with separation at most 1+sqrt(3) give finite obstructions to two colors.

This is a statement about two *unit-radius* circles with arbitrary centers, not two concentric circles of differing radii, arbitrary circles, a proof of seven-colorability, or a solution of the planar six-color question.

Provenance and priority: OpenAI, *The Euclidean plane is not five-colorable* (23 September 2026), §5.3, Lemma 5.5 and equations (5.8)–(5.10), uses the same two-circle cross-direction transport machinery to prove uniform separation of centers admitting binary maximal angular trace palettes; see the [primary source, Lemma `lem:binary-separation`](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex). For sufficiently small d the explicit branch is the very same cross map, not merely a similar map. Their statement handles almost-everywhere maximal trace palettes, which is different and in that sense stronger than a finite odd cycle on literal circles. We do not claim their trace-separation theorem as new, and a finite odd cycle alone does not contradict an angular coloring permitted exceptional angles. The present proof uses an explicit branch of that cross geometry, an intermediate value argument to get finite odd walks for every small d, and a different unordered triple decomposition to obtain an exact upper threshold and a Borel coloring beyond it. Targeted searches for exact bipartiteness/odd cycles of two nonconcentric unit circles found no direct prior threshold; this is not a complete novelty survey.

## 1. Finite odd walk for small separation

Use the complex plane, centers 0 and d (d positive real), and put kappa=pi/3, R=e^(i kappa). Suppose 0<d<sqrt(3)−1 (in particular d<3/4 and d<sqrt(3)/2).

For every real t set p=e^(it), a=p−d. Its modulus is strictly between 0 and 2. Choose the continuous argument lift
    A(t)=t+Arg(1−d e^(−it)),
where Arg is the branch in (−pi/2,pi/2), valid since the real part is positive. The angle deviation satisfies |A(t)−t|≤arcsin d<kappa: a ray through a point in the disk of center 1 and radius d must come within distance d of 1, and the ray has positive horizontal component.

Define
    beta(t)=A(t)+acos(−|a|/2),
    F(t)=beta(t)−2 kappa.
The inverse cosine is the usual value in [0,pi]. Thus beta(t)−A(t) lies strictly between pi/2 and pi, and F is continuous with F(t+2pi)=F(t)+2pi. With w=e^(i beta(t)), we have |a+w|²=|a|²+1+2|a|cos(beta−A)=1. Therefore r=p+w is on C_d, and
    p, r, w, R^(−1)w, R^(−2)w=e^(i F(t))
is a four-edge unit walk in C_0 ∪ C_d. The first two differences have length one because they are w and p, respectively; the remaining differences are chords subtending kappa on C_0. Every iterate F^n therefore represents an even walk of length 4n.

To control the displacement, compare the angle beta_0=t+2 kappa (the value at d=0). The function
    g_t(b)=|a+e^(ib)|²−1
has derivative −2 |a| sin(b−A(t)), strictly negative for A(t)<b<A(t)+pi. Both beta(t) and beta_0 lie in this open interval: beta by construction, beta_0 because |A(t)−t|<kappa. Thus the sign of F(t)−t equals the sign of g_t(beta_0), with equality zero iff g_t(beta_0)=0. Use 1+e^(2i kappa)=e^(i kappa) to obtain the exact expression
    g_t(beta_0)=d²−2d cos(t+kappa).
Since |g_t'|≤2|a|≤2(1+d)<4, whenever kappa≤t≤2 kappa we have cos(t+kappa)≤−1/2, hence
    g_t(beta_0)≥d²+d>d,
    F(t)−t>d/4.
This uses the mean value theorem on the segment from beta_0 to beta; no asymptotic expansion or numerical approximation is involved.

There is an exact fixed point
    t_a=acos(d/2)−kappa,
with t_a<kappa (indeed t_a<pi/6). At t_a, g_t(beta_0)=0, so F(t_a)=t_a.

Start an orbit at t_0=kappa. Until it exceeds 2 kappa, every successive step exceeds d/4. Therefore at some first integer N≤ceil(4 kappa/d)+1,
    F^N(kappa)−kappa>kappa.
At t_a the continuous function G(t)=F^N(t)−t is zero. The intermediate value theorem on [t_a,kappa] gives a real t_* with G(t_*)=kappa. The 4N-edge walk from e^(it_*) to e^(i(t_*+kappa)), followed by the single reverse kappa chord, is a closed walk of odd length 4N+1≤4 ceil(4 kappa/d)+5. A finite odd closed walk in a simple graph contains an odd simple cycle no longer than itself: repeatedly split at repeated vertices and retain an odd-length part. Consecutive vertices of this walk are distinct because all traversed edges have length one. Other coincidences cause no difficulty. This completes the small-d lower bound.

## 2. Triangle for intermediate separations

If sqrt(3)−1≤d≤sqrt(3)+1, the circles of radii sqrt(3) and 1 centered at 0 and d intersect (tangency at the endpoints is permitted). Choose r in their intersection, let z=r/sqrt(3), and set p=z exp(i pi/6), q=z exp(−i pi/6). Then p,q∈C_0, p+q=r∈C_d, and |p−q|=1. Both differences r−p=q and r−q=p are unit vectors. Thus p,q,r form a unit equilateral triangle. Together with §1 this proves the negative half of the threshold for all d in (0,1+sqrt(3)].

## 3. Cross contacts decompose into triples

Now suppose 1+sqrt(3)<d≤3. The two circles are disjoint because d>2. A point p=e^(it)∈C_0 has some unit neighbor r∈C_d iff |d−p|≤2 (the lower triangle inequality is automatic). In this range the left contact set is the closed arc
    −alpha ≤ t ≤ alpha,  alpha=acos((d²−3)/(2d)).
For d=3 the arc consists of one point. The right contact set is exactly its reflected image under p↦d−p. At d>sqrt(3)+1,
    cos alpha > (5−sqrt(3))/4 > 4/5,
    sin alpha < 3/5.
The first strict inequality follows by monotonicity of d/2−3/(2d) and substitution at sqrt(3)+1. The second follows from 9>5 sqrt(3). In particular alpha<kappa, and sqrt(3) cos alpha>2 sin alpha, since sqrt(3)>3/2. The case alpha=0 satisfies the same inequalities.

For any unit cross edge p∈C_0, r∈C_d, put
    w=r−p, z=d−r.
These three unit vectors obey p+w+z=d. Thus they form an unordered multiset T={p,w,z} of three members of C_0 (allow repetitions). Conversely, if three unit vectors p,w,z sum to d, then all three belong to the left contact arc: |d−p|=|w+z|≤2, and similarly for w,z. The reflected positions d−p,d−w,d−z belong to the right circle and are cross-contact points.

For each fixed contact p, the unordered multiset of other two unit vectors w,z with w+z=d−p is unique. Indeed the vector sum is nonzero (d>2); the two perpendicular offsets from its midpoint have lengths sqrt(1−|d−p|²/4), with repetition allowed at zero offset. This uniqueness implies that the full left contact arc is partitioned into the underlying distinct sites of the multisets T. In particular if two such triples share any site they are the same multiset. Every cross edge joins a site from the left triple T to a reflected site from the same right triple d−T, whether or not there are repeated entries. It is enough to give all left sites of T a common bit b(T), and all right sites of d−T the opposite bit.

For completeness, each such triple has angular span uniformly less than kappa. For any two entries p,w, the identity p+w=d−z yields |p+w|≥d−1>sqrt(3). Since p,w have angles in [−alpha,alpha] of total length <2 kappa<pi, their angular difference in that interval is at most
    B=2 acos((d−1)/2)<kappa.
This includes repeated entries and d=3, where B=0. In particular no actual unit edge within either circle has both endpoints in the same triple class.

## 4. The triple graph is a disjoint union of finite paths

Form a simple auxiliary graph on the multisets T. Put an edge between T,T' whenever a left contact site of one and a left contact site of the other are at distance one. Every edge between right contact sites gives the same auxiliary edge, by reflection. All angles here lie in [−alpha,alpha]⊂(−kappa,kappa). Hence if two contact angles t<s are at unit distance, then necessarily s=t+kappa. Orient each such edge from the class of t to the class of s. There are no loops by the span bound. The lower site must be in the left tail [−alpha,alpha−kappa] and the upper site in the right tail [kappa−alpha,alpha]. If alpha<kappa/2 these tails have no valid sites and there are no auxiliary edges.

Each multiset has at most one entry in the left tail and at most one in the right tail. Indeed put gamma=kappa−alpha>0. If two entries (counting repetitions) have angles ≤−gamma, their combined sine is at most −2 sin gamma, and that of the third at most sin alpha. Since alpha<pi/2, these sine bounds are valid throughout the contact arc. But
    2 sin gamma−sin alpha
      = sqrt(3) cos alpha−2 sin alpha >0
by the bounds of §3, contradicting that the imaginary part of the sum d is zero. Reflection gives the right tail conclusion. Each site in either tail has only one possible partner with angle differing by kappa within the arc. Consequently each triple vertex has at most one outgoing and at most one incoming oriented edge, even if we had retained multiple edges. Opposite orientations between the same vertices are excluded by the next strictly increasing quantity.

Write M(T) for the largest angle in T. If T→T' arises at a lower angle t∈T and upper t+kappa∈T', then
    M(T') ≥ t+kappa ≥ M(T)+kappa−B.
The gap epsilon=kappa−B is a strictly positive constant depending only on d. Thus M strictly increases by at least epsilon along every directed edge and lies between −alpha,alpha. There is no directed cycle, and every directed walk has length at most floor(2 alpha/epsilon). With indegree and outdegree at most one, any undirected cycle would necessarily be directed: at each vertex on it the two cycle edges would be one in and one out, forcing consistent orientation around the cycle. There is no such cycle. Each component is therefore a finite (possibly singleton) directed path, since following predecessors or successors terminates within the uniform bound. This avoids any hidden choice/ergodicity issue for infinitely many triples.

Color the auxiliary graph by b(T)=parity of the number of predecessor steps from T to its unique initial vertex. Adjacent T have opposite bits. The predecessor is explicit: test for the unique upper-tail entry, subtract kappa from its angle, and form that contact point's unique triple using the midpoint formula in §3. Cutoffs and root formulas are Borel; there are uniformly finitely many predecessor steps. All b(T) are consequently Borel functions of any member p. Assign left contact p color b(T_p), and right contact d−p color 1−b(T_p). All cross edges are opposite by the triple partition; all same-circle contact edges are opposite by the auxiliary coloring.

## 5. Extension from contact arcs to entire circles

On one unit circle, all unit edges join angle theta to theta±kappa, so its components are precisely six-point rotation orbits, each an even cycle C_6. On the left circle, the contact arc has angular length 2 alpha<2 kappa. An orbit therefore contains at most two contact points; if it contains two, they have angle difference exactly kappa within the arc and are adjacent. Their already prescribed bits are opposite, so can be extended by alternation to the entire orbit. If it contains one, propagate that bit by alternation. If it contains no contact points, choose alternation by the unique representative angle in the half-open interval [0,kappa), and assign that representative bit zero. The right circle uses the reflected angular coordinate p↦d−p, with the same orbit argument. This gives a Borel assignment on every point: inspect only six candidate orbit members and propagate from the least angle contact if present. All cross edges have both endpoints in their contact arcs, so there are no new unhandled constraints. This proves the positive half for sqrt(3)+1<d≤3, including tangency of the contact arcs at d=3.

If d>3 there are no cross edges and the independent six-orbit alternating colorings work. For d=0 the two circles coincide and the single alternating coloring works. The threshold theorem is proved.

## 6. Consequence for hypothetical measurable multicolor covers

Here is one application that explains why a finite witness is useful. Suppose measurable sets A_1,...,A_k cover almost all of the plane, possibly overlapping, and
    integral_W integral_{S¹} 1_{A_i}(x) 1_{A_i}(x+u) d sigma(u) dx = 0
for every bounded window W and each i, where sigma is normalized angular measure. Each full-density set D_i of A_i is literally unit independent: if x,y are two density-one points distance one apart, take x' uniform in B(x,h), and u' independently uniform on an angular arc of positive measure with |u'−(y−x)|<h. The probability x' belongs to A_i tends to one; x'+u' has density ≤1/(pi h²) and support B(y,2h), so its probability of belonging to A_i also tends to one. Positive product-measure unit incidence follows, contradiction. The D_i are measurable and their union conull by Lebesgue differentiation.

Fix a set S of k−2 distinct labels, and suppose A=intersection_{i∈S} D_i has positive measure (k≥3). There is a small nonzero h, |h|<sqrt(3)−1, such that A∩(A−h) has positive measure: use a bounded positive-measure subset A_0 and continuity of translations in L¹, which makes |A_0∩(A_0−h)| positive for all sufficiently small h. Fix the exact finite odd cycle on the union of the unit circles about 0 and h supplied by §1 (rotation of coordinates is permitted). For almost all translations x, each of its finitely many vertices translated by x lies in union D_i, since the failures are a finite union of plane-null sets. Choose such an x in A∩(A−h). Both centers x,x+h lie in every D_i with i∈S. Each translated cycle vertex is a unit neighbor of at least one center, so cannot belong to any D_i with i∈S; it belongs to at least one of the two remaining D_i. Select either remaining hue present at each vertex. Since each D_i is literally independent, this would properly 2-color a finite odd cycle, contradiction.

Thus any such measurable weak independent cover has at most k−3 simultaneous memberships almost everywhere (for k≥3, if k−2≤0 the statement is not used). In particular a measurable weak six-cover cannot have a positive area of overlap of four specified hues. This positive-measure consequence is already obtainable from the stronger angular binary-center separation of OpenAI Lemma 5.5 by adapting their weak-five-partition argument to a finite k-cover using a measurable selection and typical-circle Fubini; it is not claimed as an independent resolution of that theorem. The distinct contribution here is the fully finite two-circle witness and exact ordinary bipartiteness threshold.

The bound of three simultaneous support memberships for k=6 is locally sharp: let A be the open disk of radius 1/10, carrying all of three fixed hue supports, and color the surrounding .9<|x|<1.1 annulus using the other three hues cyclically on nine half-open sectors of width 2pi/9 (40 degrees). A has diameter .2. Within an annular sector, the squared distance is (r−s)²+2rs(1−cos theta) ≤ .2²+4(1.1)² sin²(pi/9)<.04+4(1.1)²( (pi/9)² )<1. For distinct sectors of the same hue the shortest angular separation is ≥4pi/9 (80 degrees), so distance ≥1.8 sin(2pi/9)>1 (e.g. sin 40°≥ 2pi/9−(2pi/9)^3/6 > 5/9 by the alternating Taylor bound and elementary rational pi enclosures). Each of the six supports is therefore individually unit independent on this partial domain; all unit neighbors of A indeed lie within that annulus. No assertion of extension to the rest of the plane or of a proper six-coloring of the plane.

## 7. Matching order of small-separation odd girth

For 0<d≤1/4, fix one of the two possible circle centers for each vertex of an odd cycle and let its unit radial vector be measured relative to that center. For each unit edge the radial chord length ℓ lies between 1−d and 1+d by the triangle inequality. Its signed angular increment modulo 2π can be represented by ±2 asin(ℓ/2), differing from ±κ by at most 4d/3: the derivative of 2 asin(ℓ/2) on [.75,1.25] is at most 8/√39<4/3. For an odd cycle of length n, the sum of the n signed ±κ increments has distance at least κ from 2πZ, whereas the sum of the actual increments belongs to 2πZ. Hence n·4d/3≥κ, i.e. n≥π/(4d). All coincidences of sites on both circles are harmless because the center is fixed per vertex. Together with §1 this proves that odd girth grows as Θ(1/d) as d tends to zero through positive values.
