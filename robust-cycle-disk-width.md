# Robust cycle sites meet every disk of radius $1/\sqrt3$

Let $O_1,\ldots,O_m$ be disjoint open sets of dense union in the real plane, each avoiding distance one, and write $F_i=\overline{O_i}$. At $p$ take the graph $G_p$ on $\{i:p\in F_i\}$ with an edge $ij$ when every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$, not necessarily through $p$. Call $p$ a **cycle site** if $G_p$ contains a simple cycle, and write $Z$ for the closed set of these sites.

**Theorem.** Every closed disk of radius $R=1/\sqrt3$ contains a cycle site. More generally, for any finite closed cover with connected robust graphs and component diameters at most $D>0$, the radius $D/\sqrt3$ suffices.

The genuine sample meets these hypotheses by [local robust connectedness](robust-contact-cycles-closed-cover.md) and the diameter bound: if a component of $F_i$ contained two points at distance greater than one, a nearby genuine approximation of one would have distances strictly bracketing one on the component. Yet a genuine point is never unit from its own closed support, by translation. No triangle palettes, area estimates or minimality are used.

## 1. The known disk-width bound

The constant is classical: see Maliszewski and Szyszkowski, *Level sets on disks*, American Mathematical Monthly **121** (2014), 222–228, Corollary 3.9, for the disk width. We give a short self-contained lower-bound argument in the cover formulation. The point of the application is the compatible map from local robust trees and the control of individual connected inverse-star components in §2.

Any finite relatively open cover of a closed planar disk of radius $r>0$ with multiplicity at most two has a member of diameter at least $\sqrt3\,r$.

Suppose all diameters are smaller and center the disk at the origin. For each cover member meeting the boundary, its closure meets the boundary in a set contained in an open semicircle. Indeed a compact subset of the circle not so contained has the origin in its convex hull. By the planar convex hull theorem some at most three of its points have this property. Either two are antipodal, or three have consecutive gaps at most $\pi$ and some gap at least $2\pi/3$. Their diameter is at least $\sqrt3\,r$, impossible.

For each such member choose a unit vector $a_j$ with strictly positive scalar product on its boundary-circle portion, including its closure. Choose arbitrary unit vectors for the other members. The strict margins and finiteness allow avoiding all antipodal pairs of chosen vectors. Take a partition of unity $\rho_j$ subordinate to the cover. Then
$$
                     v(x)=\sum_j\rho_j(x)a_j
$$
is nowhere zero because at most two terms are positive. On the boundary $v(x)\cdot x>0$. Thus $v/|v|$ restricted to the boundary is homotopic to the radial unit vector by the straight-line homotopy followed by normalization. Its degree one contradicts extension over the disk.

## 2. A cycle-free disk gives small connected members

Work in a closed disk $K$ of radius $r>D/\sqrt3$. Suppose every $G_p$ on $K$ is a tree. For any $\epsilon>0$, give $K$ a fine triangulation (curvilinear triangles are allowed) in which every closed triangle lies in a ball of radius less than $\epsilon$ centered at some $p\in K$ with $G_z\subseteq G_p$ throughout the ball. This is possible by compactness and the closed vertex and robust-edge loci. Realize the graphs as subgraphs of the geometric complete graph on the $m$ labels.

Map each mesh vertex to one supported label. Map every edge by one continuous graph path joining its assigned endpoints in the union of the graphs along that edge. This union is connected: a decomposition into distinct components would partition the spatial edge into disjoint relatively closed sets given by the finite label supports, since each point's graph is connected. Thus each triangle boundary maps into the tree of its chart center. Fill it in that tree. This gives a continuous map $f_\epsilon:K\to K_m$, with $K_m$ here regarded as a graph, not the full simplex.

Use the open vertex stars of this graph: a star consists of its vertex and the open interiors of all incident edges, omitting the other endpoints. These open sets cover with multiplicity at most two. Every point mapped to the star of $i$ belongs to a triangle whose chart center supports $i$, so its distance to $F_i$ is less than $\epsilon$.

Take the connected components of each inverse star separately. These are relatively open by local connectedness of the disk. Their diameters are uniformly at most $D+o(1)$ as $\epsilon\downarrow0$. Otherwise there would be components for one fixed label of diameter at least $D+\delta$ for some $\delta>0$ and $\epsilon$ tending to zero. A subsequence of their closures converges in the Hausdorff metric to a compact connected subset of $F_i$ of diameter at least $D+\delta$, impossible.

For small enough $\epsilon$, a finite subcover of these connected members violates §1. This proves the result for $r>D/\sqrt3$. Decreasing concentric closed disks to radius $D/\sqrt3$ and using closedness of the cycle locus proves the assertion at equality.

## 3. A local obstruction to a common alternating hue

In the unit-distance setting fix **any** site $p\in Z$ and any hue $i$. Not every cycle site within distance $2/\sqrt3$ of $p$, including $p$, can alternate that same hue. Here alternation has the [usual unit-gap meaning](one-alternating-hue-unit-gap.md). In particular if $p$ alternates $i$, there is a different site within this bound which does not.

Otherwise the sites of $Z$ in that closed ball have pairwise distances at least one and form a finite set $P$. Write $R=1/\sqrt3$. Every point $x=p+Ru$ of its concentric radius-$R$ circle has a competitor $q\in P\setminus\{p\}$ at distance at most $R$. Indeed use the theorem at $p+(R+1/n)u$, whose radius-$R$ disk cannot contain $p$, and pass to a convergent subsequence of the sites obtained. The limit belongs to $Z$ by closedness, belongs to $P$ by the triangle inequality, and differs from $p$ since $p$ is isolated. This argument does not require isolation of the other sites from points outside the ball.

Consequently the Voronoi cell of $p$ for the **finite** set $P$ lies in the closed $R$-disk: along each ray the indicated competitor is strictly closer beyond that radius, by the affine squared-distance difference. This bounded polygon has nonempty interior by separation. At a vertex there are at least three closest sites of $P$, on a circle of radius at most $R$. Mutual distances at least one force a regular unit triangle by the chord bound. But a common alternating hue at three pairwise unit sites is impossible by the unit-gap theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
