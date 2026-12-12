# A nonzero component-lifted circulation on every sufficiently large disk

Use a finite closed cover $F_1,\ldots,F_m$ of the plane with connected local robust graphs $G_p$, and with every connected component of every $F_i$ of diameter at most one, as in the [cycle-site width theorem](robust-cycle-disk-width.md). Here $ij\in G_p$ means every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$. Write $R_{ij}$ for the closed edge locus. **Assume in addition** that the locus $Z$ of graphs with a simple cycle is locally finite.

There is a canonical integer circulation $a(p)$ on $G_p$ from a small positive loop about $p\in Z$, described below. Lift it to a circulation $\widehat a(p)$ on the graph whose vertices are labeled components $(i,C)$, $C$ a connected component of $F_i$, replacing each $i$ by its component through $p$. Use only edges between different labels. This graph need not be finite, but each sum below is finite.

**Theorem.** For **every** $h\in\mathbb R^2$ and $r\ge1/\sqrt3$, the closed-disk sum
$$
             A(h,r)=\sum_{p\in Z,\ |p-h|\le r}\widehat a(p)
$$
is nonzero. In the directed support of this circulation there is a simple cycle with **strictly more** than
$$
                         \frac{\pi}{\arcsin(1/(2r))}
$$
different component vertices. Every support edge $(i,C)(j,D)$ has a compact connected subset of $C\cap D\cap R_{ij}$ meeting the circle $|x-h|=r$, containing a site of $a_{ij}$ of one sign inside the closed disk and another of opposite sign strictly outside it.

At radius one this gives at least **seven distinct component vertices on one cycle**. For a genuine center of hue $g$ in a proper dense-open sample the whole selected cycle uses labels other than $g$: genuine-to-closed noncontact excludes $F_g$ from that rim. This is **not** a count of distinct colors. Different components of the same hue must not be merged; the ordinary label-level net counts are not asserted to be nonzero. Nor is local finiteness assumed to hold for unrestricted samples.

## 1. Charges are abelian

On a spatial path avoiding $Z$, use small balls in each of which all graphs are contained in the tree at its center. Such balls exist by closedness of the finitely many vertex and edge loci. Label subdivision points by supported labels and connect endpoints of a subpath by an edge word in the union of the graphs along that subpath. This union is connected: different components would partition the connected subpath into disjoint relatively closed sets by the finite supports.

Count each oriented step $i\to j$ positively and its reverse negatively, with one orientation chosen per edge. In a tree these counts depend only on the endpoint labels. Subdivision and changes of intermediate labels do not affect the result: insert the connecting word within the graph at the subdivision point, with opposite orientations on the two sides. A subdivision of a path homotopy into small charted cells proves homotopy invariance for closed loops, since each cell has zero net counts. The counts on a small positive loop about an isolated $p\in Z$ are the circulation $a(p)$, supported on $G_p$ by upper semicontinuity.

This construction uses only signed edge counts. A loop with vanishing counts need not be null-homotopic in a graph having several cycles.

## 2. Lifting a mesh to connected neighborhoods

First take $s>1/\sqrt3$ with no site of $Z$ on the circle $\Gamma=S(h,s)$. In a larger disk $K$ of radius more than $s+2$, with boundary also missing $Z$, use a fine triangulation containing $\Gamma$ as an edge chain. Use disjoint small polygonal fans at all sites of $Z$ in $K$, clear of $\Gamma$ and of the outer boundary. Triangles of a fan all have its site as a vertex and chart center; all other triangles have charts centered away from $Z$, hence mapping to trees. The charts have radii less than $\epsilon$, each containing its closed triangle and having its center graph contain every graph on the triangle. Such meshes follow by choosing small fans first, triangulating the remaining compact surface sufficiently finely with the prescribed circle and fan boundaries subdivided, then coning the fans. Give vertices supported labels and use one edge word from the union along each edge, reversed for reversed orientation as above.

In another closed disk $K'$ concentric with $K$ of radius larger by two, consider the connected components of the relatively open sets
$$
                  V_i^\epsilon=\{x\in K':\operatorname{dist}(x,F_i)<\epsilon\}.
$$
Call these labeled components clusters. We record two compactness facts.

* The diameters of the clusters are bounded by $1+o(1)$ uniformly as $\epsilon\to0$, by taking Hausdorff limits of their connected compact closures as in the width proof.
* A component $C$ of $F_i$ meeting $K$ lies wholly inside $K'$ by the diameter bound. It therefore lies in a single cluster. As $\epsilon\to0$ that cluster's closure tends to $C$ in Hausdorff distance: any subsequential limit is connected, contained in $F_i$ and contains $C$. For the finitely many components through the sites of $Z$ in $K$, distinct components of a given label thus lie in distinct clusters for all sufficiently small $\epsilon$.

Lift each occurrence of a label $i$ in a triangle's words to its cluster. This is unambiguous: the **whole triangle** lies in $V_i^\epsilon$ since its chart center supports $i$. The cluster agrees between incident triangles for each occurrence on a common edge. All occurrences of $i$ in one fan likewise agree, since the corresponding triangles contain the fan center. Thus net counts on a tree triangle still vanish after lifting, and on each fan the lifted total is its canonical $a(p)$ assigned to the clusters through $p$; internal edge steps cancel and the boundary loop defines the charge. This remains true even if a fan boundary is a nontrivial commutator.

Summing inside $\Gamma$, the lifted signed boundary counts equal $A(h,s)$ with components replaced by their clusters. This equality is exact and the replacement is injective on the finite incident component list. In particular for each lifted edge of nonzero net count, a boundary step occurs between the two specified clusters. Taking limits gives a point of $\Gamma$ in $C\cap D\cap R_{ij}$, by the choice of actual robust steps along edges, the cluster convergence, and closedness.

## 3. Actual paired transitions

For one such edge retain all closed triangles of the **larger** mesh that carry its cluster step in either direction. Take connected components of their union, allowing vertex contacts. Some group has nonzero net count across $\Gamma$ because the boundary count is nonzero and both triangles of each contributing boundary step lie in the same group.

A Hausdorff subsequential limit of the group is compact connected, meets $\Gamma$, and lies in $C\cap D\cap R_{ij}$ by the shrinking chart radii and convergence of the two clusters. Thus the groups eventually miss the outer boundary by the diameter bound. Within the group all carrying triangles of any touched fan belong to the group because they meet at its center. Internal counted steps cancel. The sums from inside and outside $\Gamma$ therefore give opposite nonzero signed counts, each supplied by whole-fan coefficients. Choose a positive site on one side and a negative site on the other and pass to a fixed pair by finiteness. They lie in the limiting continuum.

## 4. Angular degree and the length of a simple cycle

For a cluster meeting $\Gamma$, its set of radial directions there lies in an open semicircle for all sufficiently small $\epsilon$: its diameter is then less than $\sqrt3\,s$, so use the boundary argument in [the width proof, §1](robust-cycle-disk-width.md). For each of the finitely many clusters occurring in the lifted boundary walk choose a unit vector with strictly positive scalar product on those directions.

Specifically, for every vertex $(i,C)$ of the support of $A(h,s)$, take the midpoint direction of the shortest arc containing the radial directions from $C\cap\Gamma$. This set is nonempty by §2; its arc length is at most
$$
                      \alpha(s)=2\arcsin(1/(2s))<2\pi/3
$$
since it lies in an open semicircle and has chord diameter at most one. These **fixed** midpoint directions meet the strict positivity requirement on their corresponding clusters for all small enough $\epsilon$, by the convergence of §2. This prescription imposes no conditions if the circulation is zero.

Realize the lifted boundary walk in directions by joining successive chosen vectors along short circular arcs, traversing each finite word on its own spatial edge. All vectors in that word have strictly positive scalar product with the radial direction at **every** point of that spatial edge, since the whole edge lies in each corresponding cluster. Hence consecutive vectors are not antipodal and their short arc retains the positive scalar product. The resulting loop of directions is homotopic to the radial direction, so its total signed angle is $2\pi$.

Reverse steps have opposite angles. Thus by §2 the sum of the signed short angles against the finite signed edge counts of $A(h,s)$ is exactly $2\pi$. This proves nonvanishing without requiring any graph filling of a zero-charge fan. For each remaining edge, the two prescribed midpoint directions differ by an angle of absolute value at most $\alpha(s)$, since the two component arcs share a direction by §2 and each has half-length at most $\alpha(s)/2$.

Decompose the integral circulation into directed simple cycles, repeating edges according to their counts. Each cycle has angular sum an integer multiple of $2\pi$, so at least one has nonzero angular sum. Its number of distinct vertices is at least $2\pi/\alpha(s)$.

Finally, for the given **closed** disk of radius $r\ge1/\sqrt3$, choose $s>r$ sufficiently close that there are no additional sites of $Z$ at distances in $(r,s]$, by local finiteness. Then $A(h,s)=A(h,r)$, and the simple-cycle bound at $s$ is strictly greater than $2\pi/\alpha(r)$. The continuum of §3 for each support edge already joins a site at distance at most $r$ to one at distance strictly greater than $s$, so it meets the original radius-$r$ circle as well. This proves all assertions.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
