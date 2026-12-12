# Every indispensable hue lies on a local robust cycle

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $O_1,\ldots,O_m$ be pairwise disjoint open subsets of the plane of dense union, and put $F_i=\overline{O_i}$. Thus the $F_i$ cover the plane. Suppose each connected component of each $F_i$ has diameter at most $D$. At $p$ the robust graph $G_p$ has vertex set $S(p)=\{i:p\in F_i\}$; it has an edge $ij$ when every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$, not necessarily containing $p$. Write $Z_i$ for the set of $p$ where a simple cycle of $G_p$ actually **uses** vertex $i$. This is closed, since each robust edge locus is closed and the number of possible cycles is finite.

**Component theorem.** For $x\in O_i$, let $C$ be the connected component of $F_i$ containing $x$. If $C\cap Z_i=\varnothing$, there is a single $j\ne i$ and a compact connected set $K\subseteq F_j$ such that $x$ lies in a bounded component of $\mathbb R^2\setminus K$.

**Coloring corollary.** If each $O_i$ avoids distance one and the plane is not $(m-1)$-colorable at unit distance, then for **every** $i$ some $x\in O_i$ has a component $C$ meeting $Z_i$. In particular, using [OpenAI’s exclusion of five colors](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf), every hue of a six-hue proper dense-open sample must occur on some local robust cycle. Different hues need not use the same cycle, or even the same location.

The component theorem is purely planar topology. The corollary uses no triangle law and does not claim that the auxiliary recoloring preserves an allowed palette list.

## 1. Graph paths along a fine triangulation

Fix $x\in O_i$ and a large closed square $P$ centered at $x$, with distance from $x$ to its boundary greater than $D$. Use a sequence of meshes with parameter $\epsilon\downarrow0$. As in [the closed-cover cycle theorem, §§1–2](robust-contact-cycles-closed-cover.md), give every point $p\in P$ a ball $U_p$ centered there of radius less than $\epsilon$, so that:

* every hue meeting $\overline U_p$ in its closed set belongs to $S(p)$;
* for each pair not robust at $p$, the compact intersection $F_a\cap F_b\cap\overline U_p$ is totally disconnected.

The second property follows by shrinking inside a neighborhood without any nondegenerate compact continuum for that pair. Triangulate $P$ with $x$ a vertex and with every closed triangle contained in one such open ball, called its chart. A fine regular mesh suffices by compactness and a Lebesgue number.

For each abstract edge of the mesh, choose a thin connected open neighborhood of its physical segment contained in the charts of all adjacent triangles. At every vertex choose a physical point very close to it in all incident edge neighborhoods, avoiding the finitely many forbidden totally disconnected compact sets in its incident charts. Choose one of the closed hues at that point. At $x$ choose $x$ itself and hue $i$: it belongs to no other $F_j$, so is not forbidden.

On each edge join the two chosen points by a path in its neighborhood avoiding every forbidden compact set of the adjacent charts. This uses the planar detour lemma in [§1(B)](robust-contact-cycles-closed-cover.md). The encountered closed hues form a connected overlap graph, using an edge only for hues met simultaneously on the path: otherwise their preimages would partition the parameter interval into disjoint nonempty closed parts. This overlap graph is a subgraph of the robust graph at each adjacent chart center. Choose a finite graph path from the first selected hue to the second, using the same path in reverse on reversal of the abstract edge. Subdivide the abstract edge by its word of hues. For identical endpoint hues a constant word suffices. In particular, any consecutive distinct boundary labels of a triangle are joined in its chart graph.

## 2. A binary contour with one neighboring hue

Flag every subdivided edge vertex by $1$ for hue $i$ and $0$ for all others. Subdivide each triangle by coning its subdivided boundary to its barycenter. Give the barycenter flag $1$ if **any** boundary vertex has flag $1$, and $0$ otherwise. Interpolate linearly on the resulting small triangles to a continuous function $f_\epsilon:P\to[0,1]$.

Let $A_\epsilon$ be the connected component of $\{f_\epsilon\ge1/2\}$ containing $x$. Every original triangle meeting this component has a boundary hue $i$, so its chart center belongs to $F_i$ and every point of that triangle is within $\epsilon$ of this center. Consequently any Hausdorff subsequential limit of $A_\epsilon$ is a compact connected subset of $F_i$ containing $x$, hence lies in $C$. Here we use compactness of the nonempty compact subsets of a fixed compact square in the Hausdorff metric, and preservation of connectedness under such limits (a separated limit would separate all sufficiently close approximants).

For all sufficiently small meshes, $A_\epsilon$ misses $\partial P$, and every original triangle it meets has chart center outside $Z_i$. Otherwise take a Hausdorff convergent subsequence and, respectively, a limit of offending boundary points or of centers within $\epsilon$ of the component. This would put a point of $C$ on $\partial P$, contrary to the diameter bound, or in the closed set $Z_i$, contrary to hypothesis.

The level $1/2$ misses all vertices of the coned triangulation. Thus in the interior it consists of polygonal arcs without branching. The boundary of $A_\epsilon$ is a finite union of disjoint simple polygonal loops; at least one surrounds $x$. For instance a generic ray from $x$ to $\partial P$ crosses this boundary an odd number of times, so one loop is crossed oddly.

Follow a surrounding loop. Inside any original triangle with both flags on its boundary, the barycenter has flag $1$. Each contour arc there joins the two flag transitions at the ends of one maximal boundary run of non-$i$ labels. The run is a walk in the chart graph avoiding $i$, with both its first and last labels adjacent to $i$. **Those labels must coincide.** If distinct, a simple path between them in that walk, together with their two edges to $i$, gives a simple cycle through $i$ in the chart graph. The chart center would belong to $Z_i$. A triangle with constant boundary flag has no contour at all.

At a crossing of a mesh edge the non-$i$ endpoint of its subdivided transition is the same on both sides. It follows that every transition on the surrounding loop has one and the same other hue $j_\epsilon$. Each triangle through which it passes has this hue at its chart center. In particular the entire loop lies within $\epsilon$ of $F_{j_\epsilon}$.

Pass to a subsequence with fixed $j_\epsilon=j$ and with loops converging in the Hausdorff metric to a compact connected $K\subseteq F_j$. We have $x\notin F_j$. Every fixed path from $x$ to a point outside $P$ meets each surrounding loop and therefore meets $K$ by compactness of the path image. The component of the open complement of $K$ containing $x$ is path connected, hence bounded. This proves the component theorem.

## 3. Filling the holes at unit distance

Suppose the $O_j$ avoid unit distance. No point of $O_j$ is unit from $F_j$, by approximating the closure point and translating the genuine point by the same small amount. Thus every connected component of $F_j$ has diameter at most one: for two points farther apart, distance from a sufficiently close genuine approximation to the first would take values on both sides of one on that component.

Let $B_j$ be the union of all bounded complementary components of all compact connected subsets $K\subseteq F_j$. It is open. Suppose $z$ lies in such a hole of $K$, and $|y-z|=1$. The two opposite rays from $z$ along the line to $y$ meet $K$ at positive distances $a,b$ from $z$, forward and backward. Then $a+b\le1$, so these points of $K$ have distances $1-a<1$ and $1+b>1$ from $y$. In particular:

* $y\notin F_j$. Otherwise approximate $y$ by a genuine $j$ point; the strict brackets persist and connectedness would force a unit contact with $K$.
* $y\notin B_j$. Otherwise apply the two-ray argument to a barrier around $y$, with $z$ as the external test site. Connectedness gives a point of $F_j$ at distance one from $z$, contradicting the first conclusion.

Hence $O_j\cup B_j$ avoids unit distance, including between different new holes.

If every $x\in O_i$ had its component missing $Z_i$, the sets $O_j\cup B_j$, $j\ne i$, would cover a dense open set by the component theorem. They need not be disjoint. For any finite unit-distance graph embedded in the plane, a single translation places all its vertices in this union: the possible translations contain a finite intersection of dense open sets. Choose any available hue at each translated vertex; each such hue avoids unit distance. All finite subgraphs would thus be $(m-1)$-colorable. By graph-coloring compactness the whole plane would be $(m-1)$-colorable, a contradiction. This is why no conull hypothesis on the open sample is required.

## 4. Localization by finite graphs

Under the corollary's hypotheses set
$
        U_i=O_i\cap\bigcap_{j\ne i}(O_j+S^1).
$
This is the open set of genuine $i$ sites with genuine sites of every other hue on their unit circle. Every $x\in U_i$ has its $F_i$ component meeting $Z_i$: otherwise it lies in a hole of another hue $j$, which by §3 forbids even a closed $j$ site on that circle. Consequently $U_i$ lies in the closed distance-one neighborhood of $Z_i$.

Take any finite embedded unit-distance graph $H$ not colorable with $m-1$ colors; one exists by compactness. Whenever all its vertices lie in the union of the opens, its induced coloring has, for **each** $i$, some vertex of hue $i$ adjacent in $H$ to vertices of every other hue. Otherwise each $i$-vertex can be changed to an individually missing neighbor hue; these vertices form an independent set, so the changes yield an $(m-1)$-coloring. In particular the vertex set meets $U_i$ for every $i$.

For every congruent copy of $H$, arbitrarily small translations put all vertices into the dense open union. Taking limits, each copy has a vertex in $\overline{U_i}$ for each $i$, hence one at distance at most one from $Z_i$. Thus if $H$ fits in a disk of radius $R$, every closed disk of radius $R+1$ meets $Z_i$ for every $i$. This gives no explicit numerical radius without a suitable finite host.
