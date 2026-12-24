# Vector deficit of a two-circle basis, far small-core exclusion, and close-circle five-color extension

**Scope.** This analytic note concerns finite marked planar unit-distance graphs whose vertex set lies on two distinct geometric unit circles, apart from some exceptional vertices E and optionally one included circle center p. Write the centers p,t and their separation s=|t−p|. If a center is included, it is p and the other t is omitted; E is then defined outside both rings and {p}. If both centers are omitted, E is simply outside both rings. Partition the geometric ring sites into disjoint shores X,Y; an intersection point is assigned to one shore only. The marked edges need not include every geometric unit pair.

**Results.**
- For any such finite base B=X∪Y (neither center included in B), writing b=|B|, its marked base-degree deficit satisfies b s/3≤Σ_{v∈B}(4−d_B(v)) for 0<s≤3. In particular a nonempty 4-regular finite two-circle base with distinct centers is impossible.
- If a six-critical core has at most 19 off-sites with both centers omitted, or at most 18 off-sites with one center included, then **s≤(√3+√15)/2**. This excludes the strictly farther center subbranch of the structured t=5 sunflower nuclei, not all such nuclei.
- There are concrete five-color extensions for close centers (s<1/4) and a bipartite exceptional graph, or for a more general 3-hue off-site deletion pattern with separated points as stated below. At separation s>(1+√13)/2 the assigned base admits a proper three-coloring, giving a five-color extension whenever the exceptional graph is bipartite. These are sufficient conditions, not claims that the exceptional graphs of all small nuclei satisfy them.

Dependencies: the exact unit-direction cross three-sum geometry proved earlier in [two-ring-pair-threshold.md](two-ring-pair-threshold.md); Gallai low-degree forest theorem; the audited e₆≥182 bound (de Grey–Parts, arXiv:2303.14714, p.3); and for the sunflower application the [companion two-circle offsite thresholds](sunflower-geometric-nucleus.md). All new distance and coloring results below are analytic, with optional tiny integer replay for one scalar bound.

## 1. The complete labeled cross-component description

Normalize p=0,t=v as complex numbers. For a first-shore physical pin use unit direction x; for a second-shore physical pin use reflected unit direction z=v−y. A geometric cross unit edge satisfies

    x+z+w=v,    |x|=|z|=|w|=1.

No labelled x or z can equal v: that would put a physical pin at the other low or omitted center, neither of which belongs to B. Hence for any fixed direction x, the representation of the nonzero v−x as the sum of two unit vectors has a unique unordered pair of summands (allowing equal summands at tangency). The same holds on the other shore. Thus cross connections with any fixed labeled direction belong to a single summand multiset {a,b,c} of total sum v.

For three distinct directions with none excluded, the full cross graph comprises the two copies of {a,b,c} with equal-label pairs omitted: a six-cycle with directions in order a,b,c,a,b,c up to renaming. A repeated triple {a,a,b} gives at most the alternating four-vertex path with successive directions b,a,a,b; a triple of all equal directions gives at most one edge. If a summand equals v (only possible when |v|=1), the other two are opposite unit directions and label v is excluded on both shores. Only isolated points or matching edges of opposite directions remain in that summand group. Different multisets cannot be connected because the nonzero two-sum uniqueness would then identify them. These statements cover all distances of the two distinct centers; when s>3 no unit summand triple is possible. Physical overlap of geometric circles causes no change since base physical sites have been assigned once to their own shore. We do not identify cross labels or add self edges.

When some geometric cross contacts are unmarked, the marked graph is a subgraph of this geometric graph. In particular all **cycles** of the marked cross graph are complete alternating six-cycles. Marked paths have at most six vertices: a single missing marked edge may cut a full geometric C6 into a six-vertex path, which must not be omitted from any path classification. A geometric four/six-cycle component cannot give a marked shorter cycle, and the repeated or singular cases supply no cycles. Isolated direction labels require no triple.

## 2. A vector degree-deficit inequality

Within either assigned shore, each marked component is a path in a regular angular hexagon (including isolated point or cut six-vertex path), or an intact hex C6. The directions of a path are consecutive along one orientation and have sum of norm at most two (a finite geometric series of ≤6 consecutive powers of exp(iπ/3)); the full hex sum is zero. Each path contributes exactly two to Σ(2−d_internal). Therefore

    |Σ_X x| + |Σ_Y z| ≤ Σ_B (2−d_internal).

Now suppose 0<s≤3. For a full cross hex its direction sum is exactly 2v, which is its size six times v/3. For a path with k directions in a distinct triple's hexagon, its directions are consecutive in a,b,c,a,b,c, possibly reversed. Its sum differs from k v/3 in norm by at most 4/3: every group of three contributes v and a leftover one or two has difference of the form (2a−b−c)/3 or (a+b−2c)/3, with norm ≤4/3. A six-vertex path gives zero difference. For a repeated triple path b,a,a,b with v=2a+b, direct one/two/three/four subpath sums have the same bound (three sums are v, the other errors are bounded multiples of a−b). A singular matching edge has opposite directions and difference norm 2|v|/3=2/3. An isolated direction, even without any valid triple, differs from v/3 by at most 1+s/3≤2. Hence every marked cross path/isolated component contributes error norm at most two, and each contributes exactly two to Σ(2−d_cross).

Summing and applying triangle inequality gives

    b s/3 ≤ |Σ_X x+Σ_Y z| + |Σ_X x+Σ_Y z−b v/3|
          ≤ Σ_B(2−d_internal)+Σ_B(2−d_cross)
          = Σ_B(4−d_B).                                      (1)

This is a genuine distance-dependent restriction rather than a cardinality-only bound. For a six-critical Q with both centers omitted, every base vertex needs at least 5−d_B off-base marked neighbors and every outside site sees at most four base sites, so (1) implies b(1+s/3)≤4|E| and edges(B)≤(2−s/6)b when 0<s≤3. It does not give the same bound for s>3, which instead has no cross contacts at all.

## 3. Cross-active directions at large center separation

Call a labeled direction active if its pin has some marked cross edge. A necessary condition for any geometric cross edge is |v−x|≤2 (or the same with z). Thus for s>0 its angle to v satisfies

    cos θ ≥ (s²−3)/(2s).

If s>(1+√13)/2, this allowed angular arc has width strictly less than 120°. In each orbit of directions under rotation by 60°, at most two directions can be active, necessarily one angular step apart when two. Therefore within the active subgraph each vertex has at most one same-ring neighbor and at most two cross-ring neighbors (degree at most three). Unit-distance graphs have no geometric K4. By Brooks' theorem each finite active connected component is three-colorable (the odd-cycle exception also takes three colors). Extend greedily to the inactive vertices, which have only same-ring neighbors, at most two. This proves a proper three-coloring of the assigned base in this entire strict distance range (including s>3, when all vertices are inactive).

If E is bipartite, two spare hues extend to E. If the center p itself is included, it has no edge to E by its definition, so it too can take one of these two spare hues. Thus such a graph is five-colorable under that sufficient condition.

If

    s > s₀ := (√3+√15)/2,

the arc width is strictly less than 60° (or empty if s>3). Every angular hexagon orbit has at most ONE cross-active labeled vertex. This stricter geometry gives a quantitative exclusion for small six-critical cores, without assuming E bipartite.

### Both centers omitted, |E|≤19

For any angular orbit with n≤5 selected sites, the internal marked degree sum is at most 2n−2 (the induced subset of a hexagon is a forest), and summed cross degree at most two because at most one site is active. Thus its total base degree sum is at most 2n. For a full six-site angular orbit, its total base degree sum is at most 12+2=14. In all cases degree sum ≤(7/3)n. Therefore on the base b, edges(B)≤7b/6; minimum degree five in the six-critical Q gives at least (8/3)b off-base incidences. Each E site has at most four base neighbors, so |E|≤19 implies b≤28. The elementary unit-codegree/Cauchy edge bound gives edges(E)≤61 for at most 19 sites (62 would give 4·62²−2·62·19>2·19²·18). Consequently

    edges(Q)≤floor(7·28/6)+4·19+61=169<182,

contradicting e₆≥182. Hence this small-core type cannot have s>s₀.

### The center p included, |E|≤18

Write x=|X|, y=|Y|. For the marked internal graph on each shore, write f,g for its numbers of whole six-cycles and m,n for numbers of path components (isolated points and cut six-paths count as paths). Then

    edges(X)=x−m,   edges(Y)=y−n;
    f≤floor(x/6), g≤floor(y/6);
    ceil((x−6f)/6) ≤ m ≤ x−6f,
    ceil((y−6g)/6) ≤ n ≤ y−6g.

Each complete cycle or path is contained in one angular orbit, and each orbit has at most one active direction. Thus the count c of marked base cross edges satisfies c≤2 min(f+m,g+n). The marked center-edge count is at most x; E has at most 36 edges into each shore separately.

Each full marked hex cycle must contain a vertex of degree at least six in the six-critical graph Q: otherwise its six marked edges make an even cycle in the degree-five induced Gallai forest, whose geometric clique blocks have size at most three. Therefore the degree excess sums Σ_X(d_Q−5) and Σ_Y(d_Q−5) are respectively at least f and g. Upper bounds for these sums give

    c−2x−2m+36 ≥ f,       c−3y−2n+36 ≥ g.                  (2)

Here the X calculation permits at most x center edges, and Y has no marked center edge because s>s₀>2. Combining (2) with the active capacity gives x≤18+f/2≤19.5 (so x≤19), and y≤12+g/3≤12.75 (so y≤12). For example x≤18+floor(x/6)/2 implies x≤216/11<20, and y≤12+floor(y/6)/3 implies y≤216/17<13.

We also improve the off-site edge cap: **any marked unit graph on at most 18 vertices has at most 56 edges**. The usual codegree bound already excludes 58 or more. For 57 edges on exactly 18 vertices, convexity of integer degrees with sum114 gives

    Σ_v binom(deg(v),2) ≥ 12·15+6·21=306=2 binom(18,2).

The minimum has twelve degrees six and six degrees seven (moving one degree from a larger to a smaller degree decreases a convex pair sum). Thus all pair-codegree inequalities must be saturated: every two physical vertices have exactly two distinct common marked unit neighbors in the set. But select a generic linear projection with unique maximum site a and next site b. Their two common geometric unit apices c₁,c₂ are distinct from a,b; their sum is a+b (the two-apex parallelogram identity). Each has projection strictly below b, contradicting their summed projection equaling that of a+b. This proves the claimed strict cap. Fewer vertices can be padded with isolated far sites to 18 (or use the codegree bound directly).

Therefore if Q had the required at least 182 edges then its base plus center edges would have to number ≥54, since E-to-base edges ≤72 and E edges ≤56. Necessarily

    V := 2x+y−m−n+c ≥54.

But c≤2min(f+m,g+n)≤(f+m)+(g+n), so V≤2x+y+f+g. With x≤19,y≤12 this forces x=19,y=12,f+g≥4. Indeed x≤18 gives ≤53; x=19,y≤11 gives at most 53. If g=2, then n=0, c≤4, but the X inequality in (2) requires c≥2+2m+f≥7 (x=19 and f≤3 give m≥1,f≥2). Thus g=1,f=3 and since only one X site is outside the three whole hexagons, m=1.

The desired V≥54 now reads c≥5+n, while c≤8 and c≤2(1+n); hence n=3,c=8. That saturates the capacity of at most four cross-active vertices on each shore: there must be exactly four actual active vertices per shore, all with cross degree two. The eight vertices would decompose into marked alternating six-cycles, impossible. The C6-only assertion was proved in §1 and remains true under omissions of marked edges. This is the final contradiction. Thus e≤18 is also impossible for this included-center core when s>s₀.

Optional [exact integer replay](verify-two-circle-far-exclusion.js) of the above scalar inequalities (no geometry and not needed for the analytic proof). Loop x=0..21,y=0..13,f=0..floor(x/6),g=0..floor(y/6). Discard if x−f>18 or 3y−2g>36 (these weaker bounds follow from (2), and imply x≤21,y≤13). Loop m,n in their component ranges. At each set c=2min(f+m,g+n), discard if either (2) fails at this maximal c, then retain only V≥54. There are respectively 27,160 tuples after the preliminary bounds, 12,686 after (2), and one surviving tuple [x,y,f,g,m,n,c]=[19,12,3,1,1,3,8]. Its cross C6 impossibility as above rejects it. The stronger analytic proof does not rely on this replay.

## 4. Close centers: actual five-color extension

Suppose s<1/4. Color the assigned base by three repeating labels in nine angular sectors of width 2π/9 on each unit circle, using the same angular phase and the **outward** directions on both rings (not the reflected z used in the vector proof). The same-color directions have either circular separation at most 40° (one sector) or at least 80° (different sectors of that same hue). Same-ring unit contacts make 60°. A cross unit contact has outward-direction chord between 1−s and 1+s by triangle inequality, hence strictly between 3/4 and 5/4. Its circular angle lies strictly between 40° and 80° because 2 sin(π/9)<3/4 and 2 sin(2π/9)>5/4 (elementary sine bounds). Thus all such base unit edges are properly colored.

If E is bipartite, assign it two spare colors and also an included center p one spare color (it has no unit contact to E). This already gives a five-color extension regardless of the number of E sites.

A stronger conditional extension handles some three-chromatic off-site graphs. Suppose there is an independent set I⊂E (marked independence suffices) such that E−I is bipartite. Require every v∈I to have distance at least δ>0 from both centers, s≤δ, and

    |I| (s/δ + sqrt(s)/2) < 1/9.                          (4)

For each v∈I with geometric unit-neighbor sites on both rings, their possible unit directions relative to each center are the two angles about that center-to-v direction, offset by ±arccos(|v−center|/2). Match the plus and minus branches separately (when tangent they coincide). Let d_p=|v−p| and d_t=|v−t|, both at most 2 in this case. The difference of the two normalized direction vectors has norm at most 2s/δ, since |d_p−d_t|≤s; hence their angular separation is at most 2 arcsin(s/δ)≤π s/δ. The offset angle change is at most (π/2)√s: for angles α,β in [0,π/2], their cosine difference is 2 sin((α+β)/2)sin(|α−β|/2)≥2 sin²(|α−β|/2)≥2(|α−β|/π)². Apply this with cosine difference |d_p−d_t|/2≤s/2. Consequently each corresponding potential-neighbor pair has circular angular distance at most

    η = π s/δ + (π/2) sqrt(s).

Choose the common sector phase uniformly over a sector width w₀=2π/9. A fixed pair at circular separation at most η lands in different sectors with probability at most η/w₀ (if this is larger than one the inequality is trivial). Each v∈I seeing both rings has at most two such potential pairs; if it sees only one ring there are at most two potential neighbors and no pairing constraint is needed. Thus the probability any of these at most 2|I| pairs straddles a sector boundary is at most 2|I|η/w₀<1 by (4). Some phase avoids all the pairs. With this phase each v∈I sees at most two of the three base hues, because its possible neighbors can be grouped into two pairs of equal color. This includes tangent, unoccupied or unmarked potential sites, and partitioned circle-intersection sites.

Choose for each v∈I an available one of the three base hues. Since I is independent their choices do not conflict. E−I is bipartite and receives the two spare hues; if center p is included give it one spare hue, as there is no geometric unit edge from it to E. This proves the full five-coloring under (4). In particular if E is 3-colorable one can try one of its independent color classes as I; the condition must hold on that chosen class, and it is not asserted that every 3-coloring of E satisfies the center separation requirement. When I is empty the condition is automatic.

## 5. Precisely what is excluded

The earlier sunflower theorem at t=5 (with sufficient near radius r=17) can force a two-circle induced six-critical nucleus with ≤19 off-sites when both centers are omitted, or ≤18 when one shared distinguished center is included, only above its stated large certificate-family threshold. The present far-center argument forces any such nucleus to have s≤s₀. The actual extension theorems rule out some close-center or large-separation bases with bipartite E or the specific deletion-set condition. Neither the geometry of exceptional E nor the remaining intermediate center distances are eliminated in general. In particular there is no assertion that all such t=5 nuclei are five-colorable, that all five-core graphs are impossible, or that the ordinary six-colorability question is solved.

*AI-assisted mathematical research, independently checked but not peer-reviewed.*
