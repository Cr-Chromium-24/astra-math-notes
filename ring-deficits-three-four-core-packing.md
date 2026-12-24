# Gallai ring deficits and unconditional palette packing for three or four high cores

**Main results.** Let H be a finite six-chromatic geometrically marked planar unit-distance graph. For a geometrically independent triple S of high sites with one distinguished w∈S, call it a palette triple if N_H(S)∪{w} sees all six hues in every proper high six-coloring. Count distinct physical S, not choices of pivot. If H has exactly three induced six-vertex-critical cores, there are at most **18** such triples (improving 27). If H has exactly four such cores, there are at most **12,672** such triples, unconditionally, without a lower-size hypothesis on the cores. The four-core bound is large but finite.

The key new geometric result is a ring deficit inequality for k-critical graphs, improving the minimum off-circle population of a six-critical core: outside a single geometric unit circle at least 28 sites when its center is omitted, or at least 25 outside the ring-plus-center when the center is included; outside two unit circles at least 15 sites when both centers are omitted, or at least 12 outside the ring-union-plus-center when just one center is included. All bounds refer to a six-critical graph with the previously verified e₆≥182. These restrictions concern small-core structure, not the existence or chromatic number of the full plane.

Dependencies: Gallai's theorem for vertices of degree k−1 in a k-vertex-critical graph (the earlier low-layer theorem, and geometric clique number at most three here); geometric unit-circle codegree; min degree five six-criticality; de Grey–Parts v₆≥42,e₆≥182 (arXiv:2303.14714, p.3, earlier checked); and the audited general-t assignment of near cores avoiding the two source pins, with r(3)=5 and r(4)=10 from [general-t-palette-nucleus.md](general-t-palette-nucleus.md). Everything newly proved below is analytic (no graph or geometric search). Unmarked geometric unit pairs are allowed.

## 1. Ring deficit inequality

Let Q be a finite k-vertex-critical marked unit-distance graph, k≥4. Take any subset X of its vertices lying on a geometric unit circle about a center p. Write d_X(x) for marked internal degree of x within X. The marked unit graph on X is a subset of disjoint angular hexagons, because same-ring unit chords make angular steps ±π/3. Thus its connected components are paths (including singleton paths), or entire marked six-cycles. Each component has at most six sites.

In a path component the sum of 2−d_X is two. In a component which is a full marked six-cycle, not all six vertices can have degree k−1 in Q: otherwise those six marked edges form an even simple cycle in the degree-(k−1) induced subgraph. By Gallai that induced graph consists of blocks which are complete graphs or odd cycles. Geometric clique number at most three means every such complete block has at most three sites. An even cycle cannot occur in such a graph, since every simple cycle lies inside a block; the six-cycle is not required to be induced in the larger low graph. Thus some vertex of this complete marked ring component has degree at least k in Q. (This addresses possible additional chords or outside low edges.)

Each ring component contributes at least one to the sum of the nonnegative local degree deficits and excesses, and at least ceil(|X|/6) components are needed. Therefore

    Σ_{x∈X} [(2−d_X(x))+(d_Q(x)−(k−1))] ≥ ceil(|X|/6).       (1)

The argument uses the **marked** ring degrees, even if some geometric hexagon edges are unmarked. A full geometric ring with missing marked edges produces path components rather than a cycle.

A useful general extension follows. If the vertices of any k-critical marked graph are partitioned into s geometric unit-circle groups X_i with all their centers outside Q, plus E (the remaining vertices), then for every i

    edge(X_i,E) ≥ (k−1−2s)|X_i| + ceil(|X_i|/6).               (2)

Indeed a vertex of X_i has at most two marked neighbors in each other circle (its site cannot equal their centers). Subtract these and its own ring degree from its total degree and apply (1). Conversely edge(X_i,E)≤2|E| by the same circle intersection cap. This gives a general support restriction whenever k−1≥2s, not just the six-critical case.

All uses of overlapping unit circles below take the disjoint partition X=Q∩Γ_p (excluding any specially enumerated center), Y=(Q∩Γ_t)−X (also excluding such center). No physical site is counted twice.

## 2. Off-circle populations in a six-critical core

For any n-site induced marked unit subgraph, the common-neighbor bound and degree Cauchy give

    4m² − 2mn ≤ 2n²(n−1),                                   (3)

where m is its edge count. In particular edge caps for n≤11,13,14,24,27 are 27,35,39,87,104 respectively. They follow by substituting the first forbidden edge count 28,36,40,88,105 into (3) at the listed maximal n (or add isolated vertices for smaller n). We also use the elementary upper bound of half the summed degree inside geometric ring partitions.

### One unit circle

If its center p is outside Q, write X for the ring and E for the remainder, e=|E|. Equation (2) gives 3|X|+ceil(|X|/6)≤2e, hence |X|≤12e/19. Edges of Q are bounded by |X|+2e+edges(E). If e≤27, then |X|≤17 and edges(Q)≤17+54+104=175<182. Thus e≥28.

If p∈Q, take X=Q∩Γ_p, E=Q−(X∪{p}). For each x∈X subtract its ring degree and at most one edge to p; (1) gives 2|X|+ceil(|X|/6)≤2e and |X|≤12e/13. The center p has no geometric unit edge to E by definition. Edges of Q are at most 2|X|+2e+edges(E), counting ring edges and center edges separately. For e≤24 this is ≤44+48+87=179<182, so e≥25.

### Two circles, both centers p,t outside Q

Let X,Y be their disjoint base partition and E the rest. By (2) with s=2, |X|+ceil(|X|/6)≤2e and likewise Y. Hence if e≤13 each base group has at most 22 sites. Base edges ≤4·22, off-base edges ≤4e, and E edges ≤35 by (3), giving total ≤88+52+35=175<182. Thus e≥14.

We strengthen this to e≥15. Suppose e=14 and write B=X∪Y, b=|B|. Base degree is at most four, so every base site needs at least one E neighbor. Let L denote base sites with exactly one E neighbor and R the remaining base sites, write l=|L| and r=|R|. All L have degree precisely five in Q and base degree precisely four. Every R has at least two E neighbors; the total edge count from E to B is at most 4e=56. Consequently r≤56−b.

There are at most four geometric unit triangles within B. Each needs two sites on the same assigned ring, say Γ_p, and a third on Γ_t, since neither ring admits an internal unit triangle. For any unit pair on Γ_p, its only possible third high unit apex other than p is at distance √3 from p. On Γ_t at most two such sites exist (the circle of radius √3 about p and the unit circle about distinct t intersect at at most two sites). Each such third site has at most two Γ_p contacts, hence determines at most one triangle of this kind. The symmetric orientation gives another two. This argument is for the disjoint base labels, so shared-circle physical sites cause no extra triangles.

Within L, all sites are low degree-five vertices of Q; their marked induced graph is a Gallai forest with bridges, triangular blocks, and odd cycles of length at least five. If l>0 and it has c components and τ triangular blocks, then τ≤4. The number of nontriangular odd blocks is at most (l−c−2τ)/4, since each such actual block contributes at least four to the block sum Σ(|block|−1)=l−c. Hence

    edges(L) ≤ (5/4)(l−c)+τ/2 ≤ (5/4)l+3/4.

This latter bound is also safe for l=0. Since each L site has four base neighbors and R base degrees are at most four, 4l−2 edges(L)≤edge(L,R)≤4r. Rearrangement gives 3b−3≤11r. Together with r≤56−b this implies b≤44.

Using edge count ≤2b+56+39 gives <182 unless b=44. If b=44, the bounds require r=12,l=32. The Gallai estimate gives edges(L)≤40 (integer), so edge(L,R)≥128−80=48. This saturates the twelve R vertices' base-degree four; every base vertex has base degree exactly four. For each assigned base vertex, both its same-ring and other-ring marked degree caps are two, so its same-ring degree is exactly two. X and Y therefore each consist of disjoint whole marked hexagons; both cardinalities are multiples of six, incompatible with b=44. This contradicts the sole remaining case, proving e≥15.

### Two circles, just one center p included in Q

Let t be the omitted center. Put X=Q∩Γ_p, Y=(Q∩Γ_t)−(X∪{p}), and E the remaining vertices other than p. Sites of Y and E are geometrically nonunit from p by their definitions. Every Y site sees at most two X sites; upon subtracting internal Y degree and applying (1), its E incidence count is at least |Y|+ceil(|Y|/6). Hence |Y|≤12e/7. Every X site sees at most one p and has internal X neighbours, so (1) gives 2|X|+ceil(|X|/6)≤2(|Y|+e).

If e≤11, these bounds give |Y|≤18 and |X|≤26 (27 would require 54+5>2(18+11)). The base X∪Y has at most |X|+|Y|+2 min(|X|,|Y|)≤|X|+3|Y|≤80 edges, using marked ring and cross-circle degree caps. Its edges to E are at most 4e≤44, edges from p at most |X|≤26, and edges within E at most 27 by (3). Consequently |E(Q)|≤80+44+26+27=177<182. Hence e≥12. This is the needed improvement over pure minimum-degree bounds for a common distinguished core-center.

## 3. Three cores: unconditional eighteen triples

Use the already checked general near-core assignment: for each physical palette triple choose one distinguished pivot and an induced core Q avoiding its two source sites, with at most r(3)=5 points outside N_H(S)∪{w}. Thus it lies on its three circles with at most six total exceptions, including possible pivot. Sets assigned to the same core cannot overlap in zero pins (would give |Q|≤18+12=30), nor in one (shared center excluded: ≤20 off-sites and ≤13 on-ring, for total ≤33; if common center belongs to Q it must be both distinguished pivots, giving ≤18 outside the ring-plus-center and ≤18 on-ring, for total ≤37). This uses v₆≥42 and degree five as before. So each cluster is pairwise two-intersecting. The earlier elementary triple-family lemma says it has either a common pair or at most four triples in a four-site pool.

For a common pair {p,t} in one cluster, write m distinct triples {p,t,w_i}. If both centers are outside assigned Q, §2 gives e≥15 off base. For every third center w_i at least e−6 off-sites are geometrically unit from it, since the two shared circles are omitted from the off-site definition. Counting unordered pairs of E on the m distinct third circles gives

    m·binom(e−6,2) ≤ e(e−1).

Each pair sees at most two distinct centers. For e≥15, m≥6 violates this inequality: 6(e−6)(e−7)>2e(e−1) at e=15 and the difference is increasing thereafter. Thus m≤5. If a shared center p belongs to Q, it is distinguished for every triple, and the other shared center is omitted. By §2 e≥12 outside ring-union-plus-p; the pivot is no longer an exception and each third center meets at least e−5 off-sites. Hence m·binom(e−5,2)≤e(e−1), which for e≥12 excludes m≥7 (the strict polynomial inequality holds at 12 and increases thereafter). Thus m≤6. Overall each cluster contains at most six triples and three cores give at most 18. The previous 27 bound is surpassed without relying on any newer geometric chromatic estimates.

## 4. Four cores: a finite bound via disjoint petals

Now r(4)=10. A cluster of triples all assigned the same core is pairwise intersecting: if two sets were disjoint, at most 2·3·3+22=40 Q sites could lie on their intersected covers and combined exceptions, below v₆≥42.

First any fixed pair {p,t} occurs in at most 132 triples of the cluster. They form a family {p,t,w_i} with distinct w_i. If neither shared center belongs to Q, e≥15 and each w_i hits at least e−11 off-sites, so m·binom(e−11,2)≤e(e−1). At e≥15 this excludes m≥36 (36·6>15·14 and the strict quadratic inequality increases). If p belongs to Q, it is distinguished for every triple, t omitted; e≥12 and all w_i hit at least e−10 off-sites. Thus m·binom(e−10,2)≤e(e−1), which excludes m≥133 (133>12·11 at e=12; strict difference increases). This proves the uniform pair cap 132.

Second, for a fixed pin p, the cluster cannot have more than twelve triples {p,u_i,v_i} whose two-site petals are mutually disjoint. Write m for their number. There are 2m distinct petal centers. For Q chosen as their assigned core, let E be outside Γ_p and {p} if it belongs to Q. Let d_j count E sites geometrically unit from the j-th petal center. If p∉Q, every triple collectively covers at least e−11 E sites by its two petal circles. Thus Σ d_j≥mL with L=e−11. If p∈Q it is distinguished in each, no extra pivot exception remains after removing p, and the same statement holds with L=e−10.

By common-circle codegree Σ d_j(d_j−1)≤2e(e−1), and by Cauchy it is at least m L(L−2)/2: at total incidence D≥mL, the lower bound D²/(2m)−D is increasing for D≥m; here L≥15. Consequently

    m L(L−2) ≤ 4e(e−1).

For omitted p, §2 gives e≥28; with L=e−11 the inequality excludes m≥12 (12·17·15>4·28·27 and the polynomial difference increases thereafter). For included p, e≥25 and L=e−10, excluding m≥13 (13·15·13>4·25·24, again increasing). Uniformly at most 12 disjoint petals are possible.

Finally bound the whole finite pairwise-intersecting triple cluster combinatorially. If it has a common pin p, form a simple graph whose edges are the two-site petals of triples containing p. Its matching number is at most 12 by the preceding bound. The at most 24 endpoints of any maximal matching cover all petal edges. Each endpoint v is in at most 132 petal edges by the fixed-pair cap on {p,v}. Thus the total cluster size is at most 24·132=3168.

If there is no common pin, fix a triple S₀ in the cluster. For each a∈S₀ choose a cluster triple T_a omitting a. Every member that contains a must meet T_a by pairwise intersection, hence lies in one of its three fixed-pair families {a,x} for x∈T_a. There are at most 3·132 such triples for each a. Every cluster member intersects S₀, so there are at most 3·3·132=1188 members. Therefore every cluster has at most 3168 distinct triples; the four assigned cores give at most **12,672** in total.

## 5. Limits and next obstruction

The theorem is unconditional for an exactly-three or exactly-four-core H, and applies to all compatible failed type-B triples rather than a particular low path shape. In the c=2 both-leafless seven-critical branch, the earlier odd-block comparison puts each rich low in the pair-apex menu of one of these triples. Therefore the low total cap n≤18·18−12=312 for t=3, or n≤18·12672−12=228084 for t=4, using the standard leafless cactus degree budget. The latter is large; its purpose is to show **finite** geometric control even without excluding small induced high cores.

The obstruction for general larger t is still real. For a common distinguished center in a pair-sunflower, the ring analysis forces e≥12 off the basis, but a near radius r(t)≥17 for the t=5 sufficient bound could fail to force any individual third-circle contact among those offsites. New arguments exploiting the marked critical-core colouring itself, or stronger off-circle separation/extension bounds, would be needed. The general-t bounded-nucleus dichotomy remains available but no bound here on arbitrary t or on existence of such smaller critical nuclei is proved. This is not a solution of planar six-colorability.

*AI-assisted mathematical research, independently checked but not peer-reviewed.*
