# A finite contact cycle around an indispensable open site

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Use the [every-hue notation and mesh construction](every-hue-robust-cycle.md): the $O_i$ are disjoint unit-distance-avoiding opens of dense union, $F_i=\overline{O_i}$, $G_p$ is the local robust graph, and $Z_i$ is the closed set of points where a simple cycle in $G_p$ uses hue $i$. Take $x\in O_i$ whose unit circle meets every other $O_j$. Such a site exists for each hue in a minimum-color sample by the finite-graph argument. Let $C$ be its component in $F_i$ and assume
$
                            P=C\cap Z_i
$
is finite. By the [two-distinct-points theorem](two-distinct-cycle-points.md) it has at least two points. Here is a further constraint: there must be actual common-support continua joining some of these points, not just arbitrarily close local edge witnesses.

## 1. The incidence graph

Construct a finite bipartite graph.

* At each $p\in P$, group its neighbors of $i$ according to their connected component in $G_p-i$. For each group $B$ with at least two distinct labels, make a left vertex $(p,B)$.
* For each $j\in B$, let $K$ be the connected component of $C\cap F_j$ containing $p$. Make a right vertex $(j,K)$, reusing it at all incidences with the same label and component. Join $(p,B)$ to $(j,K)$ by an edge marked $p,j$. Each such $K$ is compact and connected.

**Theorem.** This graph has a simple cycle. Consecutive left vertices on it are at distinct locations joined by a nondegenerate continuum in $F_i\cap F_j$, with $j$ the intervening right label. At each left vertex the two incident cycle labels $j,k$ differ, and a single simple cycle in $G_p$ uses both $ij$ and $ik$. Nonconsecutive left vertices need not be claimed to have distinct locations.

## 2. Paths of fixed neighboring hue

Use the positive mesh component $A_\epsilon$, its surrounding contour and the change-arc cuts of [the two-point proof](two-distinct-cycle-points.md). We recall the needed controls. Every Hausdorff subsequential limit of $A_\epsilon$ is a connected subset of $F_i$ containing $x$, hence in $C$. Each original triangle crossed by the contour has a chart center at distance less than $\epsilon$ supporting $i$ and the non-$i$ marks at both ends of the contour arc. A change from $j$ to $k$ implies those two neighbors of $i$ are connected in the chart graph with $i$ deleted. The center therefore belongs to $Z_i$.

All change-arc centers approach $P$ uniformly as $\epsilon\downarrow0$. Otherwise a subsequence away from $P$ would limit to a point of $C\cap Z_i$. Since $P$ is finite, assign each change to its unique nearest $p\in P$ for small meshes. Its chart graph is a subgraph of $G_p$: the support and robust-edge loci are closed, and only finitely many exclusions at finitely many $p$'s are needed. Thus its entering and exiting marks specify a left vertex $(p,B)$.

At each change cut insert a straight trip to that assigned $p$ and back. This adds no winding about $x$, since these trips have uniformly vanishing lengths and $x\notin P$. Break the modified loop at the visits to the assigned points. Each intervening path has one label $j$, starts at some $p$, ends at some $q$, and lies uniformly within $o(1)$ of $F_j$ as well as of $C$. This last assertion follows from the chart controls, the sizes of the trips, and compactness of the mesh components.

For small enough meshes every such path joins points of the **same component** of $C\cap F_j$. Otherwise take a sequence of counterexamples, fix $p,q,j$ by finiteness, and take a Hausdorff limit of the path images. This would give a compact connected subset of $C\cap F_j$ containing $p,q$. Thus the succession of visits and paths is a closed walk in the bipartite graph, allowing immediate backtracks. The case of no change is excluded in the next step.

## 3. Winding cannot be carried by backtracks

For each $j\ne i$ choose $y_j\in O_j$ at unit distance from $x$. Distances from $y_j$ to all of $F_j$ avoid a fixed open interval about one, since otherwise moving $y_j$ slightly inside $O_j$ would give a genuine-to-closed unit contact. Also $C$ is contained in the open unit disk about $x$ with a positive margin by compactness, its diameter bound, and genuine-to-closed noncontact.

Consequently each modified path of label $j$ lies in that disk and strictly on one side of the unit circle about $y_j$, for all sufficiently small meshes. Its assigned component $K$ is on the same side, since the common endpoint belongs to both. On the inner side choose a single branch of the argument about $x$ cut along the ray away from $y_j$; on the outer side cut along the ray toward $y_j$. The respective regions within the disk avoid these rays. Use the same choice $\theta_{j,K}$ at every visit to the same right vertex. The change in argument on such a path is exactly
$
                         \theta_{j,K}(q)-\theta_{j,K}(p).
$
If the entire contour had one label, the same single-branch argument on its whole image would give zero winding. Thus for all sufficiently small meshes there is at least one change.

Give each directed graph edge from $(p,B)$ to $(j,K)$ the weight $-\theta_{j,K}(p)$, and give the reverse edge the opposite weight. The resulting closed walk has total weight equal to the change in argument on the surrounding loop, namely $\pm 2\pi$. A closed walk splits into simple cycles and backtracks, whose weights add; backtracks cancel. Some simple cycle must have nonzero weight. This proves the claim. For the endpoint assertions, a fixed $j$ belongs to only one group at $p$, and a fixed group has only one edge of that label; two distinct neighbors in the group have a simple joining path in $G_p-i$.

## 4. A finite-locus criterion

Suppose the local cycle states all force at least one [alternating hue on the entire dense unit-circle charts](one-alternating-hue-unit-gap.md). A set of diameter at most one then contains at most two such centers per alternating hue. In a six-hue sample this gives $|P|\le12$ whenever the condition holds for all states carrying a cycle through $i$. Also any two left locations sharing an alternating hue have distance exactly one. These are necessary restrictions, not a converse construction.
