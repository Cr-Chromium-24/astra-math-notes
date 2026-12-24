# Two-circle bipartite bases at large separation, with at most four explicit loop defects

**Theorem.** Consider a finite base B of sites on two distinct geometric unit circles centered at p,t, with neither center in B, and let s=|t−p|.

1. If s>1+sqrt(3), the ordinary induced geometric unit-distance graph on B is bipartite.
2. If s>sqrt(7), deletion of an explicitly described geometrically independent set Z⊂B of at most four sites leaves a bipartite geometric unit-distance graph. There are no deletions needed in the first range.

This gives an actual coloring-extension criterion for a larger marked graph Q on B plus exceptional sites E, optionally including p but not t, with E outside both rings and the included center. If E∪Z is three-colorable then Q is five-colorable: give B−Z two other colors, and if p is included it has no edges to E and at most two neighbors in Z (from its own ring), so one of the three E∪Z hues remains available for p. In particular when s>1+sqrt(3) only three-colorability of E is needed. For a six-critical, t=5-sized two-circle nucleus from the earlier sunflower theorem, the remaining interval 1+sqrt(3)<s≤(sqrt(3)+sqrt(15))/2 therefore requires an exceptional graph E of chromatic number at least four, not merely an odd cycle. The theorem does **not** exclude exceptional graphs that need four hues.

Dependencies: the audited unit three-sum description of cross contacts and the companion [two-circle-vector-far-close-extension.md](two-circle-vector-far-close-extension.md) for small-core far exclusion and close-circle extension. The direction graph, monotonicity, and loop deletion here are analytic, no enumeration. The proof colors the geometric graph, hence also any graph omitting marked unit edges.

## 1. Eligible directions and summand triples

Normalize p=0,t=s>0 real. If s>3, there are no cross-unit edges and each ring is bipartite by alternating angular hexagon directions; take Z empty. We can now assume sqrt(7)<s≤3. The two rings actually have no geometric intersection since s>2, so a physical site belongs to a unique shore (the disjoint assignment convention remains valid).

Use outward direction x for the first ring and reflected direction z=s−y for the second. A direction u of norm one is called eligible if |s−u|≤2. This is exactly the condition allowing it to appear in a multiset of three unit vectors of total sum s. Every cross-contact direction is eligible. Since s>sqrt(7)>1, s−u is nonzero. Its unordered two-unit-summand decomposition is unique, including equality of the two summands at tangency. Consequently each eligible direction belongs to exactly one unordered summand multiset T={u,v,w}; all its members are eligible by the same residual condition. A geometric cross unit edge relates two copies of labels of one such multiset. Repeated labels in this multiset are allowed and need no distinct-centre assumption for the direction uniqueness.

Write

    θ₀=acos((s²−3)/(2s)).

All eligible directions have a well-defined real angle θ in [−θ₀,+θ₀], with θ₀≤acos(2/sqrt(7)) and strict inequality when s>sqrt(7) (the cosine bound is increasing in s). In particular θ₀<atan(sqrt(3)/2)<π/3. For two eligible directions separated by 60°, one must be negative and the other positive and their ordinary real angular difference is +π/3 from the negative to positive. A negative eligible direction can have a positive angular unit partner only if its angle is ≤−a, where a=π/3−θ₀>0; the corresponding positive angle is ≥a. Call these two ranges the negative and positive extreme ranges. If a>θ₀, both are empty.

Every summand multiset contains at most one member in either extreme range, counting multiplicity. Indeed if two angles are at most −a their negative sines have magnitude at least 2 sin a, while a third summand can supply positive sine at most sin θ₀. But 2 sin a>sin θ₀, equivalent to tan θ₀<sqrt(3)/2 in this interval. The imaginary sum then cannot vanish. The positive case is symmetric. This also covers possible repeated summands; two copies of an extreme direction would violate the same bound.

## 2. A directed graph of triples has no nontrivial cycles

Form a direction graph whose vertices are the summand multisets. Whenever an eligible negative extreme direction α and its rotated partner β=α+π/3 are both eligible (angles written as reals within the arc), put a directed edge from T(α) to T(β). By the extreme-count bound each vertex has outdegree ≤1 and indegree ≤1, even if both physical shores contain those labels (this edge is defined once on directions, not separately per physical shore). Loops are permitted, at most one per vertex. Two edges in the same direction between distinct triples would violate one of these degree bounds.

We claim there are no directed cycles of length at least two. For a positive extreme angle β such that its triple has a negative extreme member, the latter angle is

    f(β)=arg(s−exp(iβ))−acos(|s−exp(iβ)|/2).

Indeed the other two unit summands of s−exp(iβ) have the usual symmetric directions around its argument; the negative extreme member, if present, is the smaller as there is only one negative extreme. All directions lie in [−θ₀,+θ₀] without wrap ambiguities and arg(s−exp(iβ)) has positive real denominator s−cosβ>0. The formula also extends continuously at equal remaining summands.

The function f is strictly increasing across the positive extreme angular range [a,θ₀] when this range is nonempty. For a<β<θ₀ write R=|s−exp(iβ)|, with 0<R<2, and differentiate:

    f′(β) = (1−s cosβ)/R² + s sinβ/(R sqrt(4−R²)).

The second term is positive. If the first term is negative, comparison by positive squaring is legitimate and f′>0 is equivalent to

    R^4 > 4(s cosβ−1)^2,

hence to cosβ < (s²+3)/(4s). This inequality holds throughout β≥a: at s=sqrt(7), using cosθ₀=2/sqrt(7), sinθ₀=sqrt(3)/sqrt(7), one has cos a=5/(2 sqrt(7))=(s²+3)/(4s). For larger s the left bound cos a decreases (θ₀ decreases), whereas (s²+3)/(4s) increases. Thus the inequality is strict. Continuity extends strict monotonicity to the endpoints; if the interval is a singleton there is nothing to prove.

On a directed cycle every triple has both an incoming positive extreme and an outgoing negative extreme. If its successive negative extreme angles are α_i, each next one is f(α_i+π/3). A strictly increasing real map has no finite orbit of length greater than one: starting at the smallest member, a nonfixed next member would make the sequence strictly increase under successive iterations, incompatible with return. Equality would identify the negative direction and hence its unique multiset, so a cycle with distinct vertices cannot evade this argument. A pair of opposite directed edges between two vertices is included in this exclusion.

After removing loops, the underlying graph on distinct triples is therefore a forest: each vertex has indegree and outdegree at most one, so an undirected cycle would necessarily be a directed cycle (each of its two incident edges must be one incoming, one outgoing). Any vertex with a loop is isolated from all other triples since that loop consumes both its sole slots. This reasoning does not require enumerating all infinitely many eligible directions; any finite subgraph on relevant direction triples has the stated forest property.

## 3. Loops and the four-site defect set

If s>1+sqrt(3), two angular-unit-related directions cannot be members of the same summand triple, since their vector sum has norm sqrt(3) and the third summand has norm one, giving total norm at most 1+sqrt(3). Thus there are no loops in this range.

For sqrt(7)<s≤1+sqrt(3), a loop corresponds to two directions u and ωu in one triple, with u the negative extreme and ω=exp(iπ/3). The third is w=s−(1+ω)u. Its unit length implies that the point z=(1+ω)u lies in the intersection of the circle of radius sqrt(3) about 0 and the unit circle about s. At most two such points and hence at most two loops exist. For s>sqrt(7) the three loop labels are distinct: if w=u or w=ωu, the sum is 2u+ωu or u+2ωu of norm sqrt(7), impossible. The third label is not extreme for an internal eligible unit edge (both extreme slots are already consumed).

For each loop delete from B the negative label u on both possible physical shores, namely sites u and s−u when present. Thus Z contains at most four physical sites. These are pairwise geometrically nonunit. Within one shore the possible two loop-negative labels have angular difference at most 2ψ, where their z angles are symmetric ±ψ about the positive axis and

    cos ψ = (s²+2)/(2s sqrt(3)) ≥ 9/(2 sqrt(21)) > sqrt(3)/2.

The lower estimate follows because (s+2/s)/(2sqrt(3)) increases for s>sqrt(7). Hence ψ<π/6, so their angular difference is strictly less than 60°, and the same holds on the reflected shore. Across different loops, cross unit edges would force both labels to be in the same unique summand multiset, impossible. Across copies of the same loop-negative label, a cross unit edge would require a repeated negative label in that summand multiset; we already excluded repeated loop triples for s>sqrt(7). Also there are no physical coincidences between the shores here (s>2). This proves the independence of Z.

## 4. Construct the actual bipartition

Use any two-coloring of the finite forest on relevant summand triples obtained after discarding loops, with each loop vertex retained as an isolated vertex. Give each surviving physical eligible site the XOR of its triple color and its shore bit (0 for the first shore, 1 for the reflected second). Cross unit edges are within one summand multiset and run across shores, so their colors differ. Internal angular unit edges between two surviving eligible labels on one shore connect different triples by a forest edge (the deleted loop-negative labels remove the only possible self edges), so their colors also differ.

Finish by alternating colors along each angular hex orbit in each shore. Within one orbit, there are at most two eligible direction values because the eligible arc has width <120°. If both are present and not deleted, they differ by exactly one 60° step, are connected by the direction forest edge, and their prescribed colors are opposite. If only one surviving eligible label is present, it fixes that orbit's alternating phase; if none, choose a phase arbitrarily. Thus every actual inactive site can be colored consistently, including any angular positions whose eligible counterparts on that shore are missing. The deleted sites need not be assigned colors in this bipartition. Inactive sites have no geometric cross unit edge by their definition. Therefore every geometric edge in B−Z is properly two-colored.

When s>1+sqrt(3), Z is empty and this gives a proper bipartition of the entire base, not merely its marked graph. For sqrt(7)<s≤1+sqrt(3), the independent Z of ≤4 sites is the only obstruction used by this construction.

## 5. Application and limits

In a two-circle nucleus write E for sites outside both circles and any included center p. If E∪Z is three-colorable, combine its three hues with two distinct hues for B−Z. If p is included, it is geometrically nonunit from E and from the other shore (because s>2), and has at most two neighbors in Z on its own ring (one per loop). Give p any of the three exceptional hues missed by those at most two neighbours. This gives a five-coloring of the entire graph. A convenient sufficient condition is that E admits a proper three-coloring in which each Z site has at least one of those three hues absent from its E neighbors; Z is independent, so each can take any such hue. If E is bipartite the third exceptional hue can be assigned to all of Z. No claim is made that every E with a small cardinality satisfies the stronger condition.

For the previously derived structured t=5 six-critical nuclei, |E|≤19 (centers omitted), or ≤18 (one included). The preceding extension implies that when s>sqrt(7), the exceptional induced graph E∪Z must itself need at least four colors; if s>1+sqrt(3), already E must need at least four. The new far-center theorem excludes s>(sqrt(3)+sqrt(15))/2 irrespective of E coloring. Thus in the remaining interval between these last two thresholds a small nucleus necessarily carries an off-site graph of chromatic number at least four, and in the preceding interval (sqrt(7),1+sqrt(3)] it necessarily carries a graph of chromatic number at least four on E plus no more than four explicit independent loop defects. This is a qualitative localization of part of the coloring obstruction, not exclusion of all five-core nuclei. No assertion that the residual exceptional graphs are impossible, or that the plane is six-colorable, follows.

*AI-assisted mathematical research, independently checked but not peer-reviewed.*
