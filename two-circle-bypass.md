# A two-circle bypass forces nonzero literal charges

Work with finitely many disjoint open hues of dense union in the plane, each avoiding unit distance. Use their closures $F_i$, the support $S(p)=\{i:p\in F_i\}$, and the [connected robust graphs](robust-contact-cycles-closed-cover.md). Write $R_{ij}$ for the locus where every neighborhood contains a nondegenerate continuum of $F_i\cap F_j$, and $Z_{ij}$ for the locus where a simple cycle of the robust graph uses the edge $ij$. These loci are closed. A genuine $i$ point has no unit neighbor in $F_i$, by approximation.

**Lemma.** Fix distinct $i,j$, assuming only that $Z_{ij}$ is locally finite. If
$$
              p\in F_i\cap F_j,\qquad |p-x|=1,\qquad S(x)=\{i,j\},
$$
there is a compact connected subset of $R_{ij}$ containing two distinct points of $Z_{ij}$ with nonzero canonical $ij$ charges of opposite sign. In particular a single exact two-label point on the unit circle suffices; no open arc or nontrivial component at $p$ is needed. The paired points are **not** asserted to be on that circle.

## 1. Literal charges and their pairing

As in [component-lifted circulation, §1](component-lifted-circulation.md), count steps $i\to j$ positively and $j\to i$ negatively on a labeled path. On the complement of $Z_{ij}$, every point admits a small ball in which all graphs are contained in its center graph and all closed walks of that graph have net $ij$ count zero. This last assertion holds even if other cycles occur: split the walk into simple cycles and backtracks. Use such balls on the path, labeling subdivision points by supported vertices, connecting consecutive labels by words in the union of graphs on that subpath. This union is connected, for a separation would partition a connected subpath by two disjoint closed supports. As in the path proof, subdivision, changes of intermediate labels and choice of words do not affect the signed sum for fixed endpoint labels. Closed-loop sums are invariant under homotopy off $Z_{ij}$, by subdivision into sufficiently small charted cells. Thus each site $u\in Z_{ij}$ has a canonical integer coefficient $a_{ij}(u)$ on a small positively oriented loop. If all are zero, every loop count is zero, by cutting a disk containing the loop about its finitely many punctures.

Whenever $a_{ij}(u)\ne0$, there is an oppositely signed $v$ in the same $R_{ij}$ component. For detail, take a square centered at $u$, with boundary farther than two and missing $Z_{ij}$, and use shrinking disjoint polygonal fans at the finitely many punctures. The triangles of each fan all contain its center, with all their graphs contained in that center graph. Triangulate the remaining compact surface with mesh and chart radii tending to zero in off-puncture charts, subdividing the fan boundaries and joining the new vertices to the corresponding centers. As in [the signed paired contact proof, §4](two-paired-robust-contacts.md), use one supported label per vertex and one edge word from the union along each edge, reversed on reversal. Each off-fan triangle has zero coefficient. The signed total for each fan is the corresponding loop charge by cancellation.

Group all closed triangles carrying an $ij$ step by connected components of their union, including vertex contacts. The group at $u$ contains **all** carrying triangles of that fan. Any subsequential Hausdorff limit is a compact connected set in $R_{ij}$ through $u$: each carrying word uses a robust edge somewhere on the mesh edge. Such a limit has diameter at most one by the usual same-hue nonstraddling, so the group eventually misses the square boundary. Every carrying interior edge then cancels within the group. Since each touched fan contributes its entire coefficient, there is an opposite-sign site $v$ in the group. Fix $v$ on a subsequence; a Hausdorff limit gives the assertion.

## 2. The bypass loop

Take a small open ball about $x$ supporting only $i,j$. Inside this ball $Z_{ij}$ is empty. Choose genuine $i$ and $j$ points $p_i,p_j$ arbitrarily close to $p$, so the translated points
$$
                  x_i=x+p_i-p,\qquad x_j=x+p_j-p
$$
belong to the ball. The circle $S(p_i,1)$ misses $F_i$, and $S(p_j,1)$ misses $F_j$. In particular $x_i$ supports just $j$, and $x_j$ just $i$. The straight segment from $x_i$ to $x_j$ has net $ij$ count $-1$, since only two labels occur. The two circles intersect, because their centers are distinct and less than two apart. Return from $x_j$ to $x_i$ along the two circles via an intersection. This path misses $R_{ij}$ altogether, hence has count zero. The resulting loop avoids $Z_{ij}$ and has nonzero count. Section 1 supplies the two sites.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
