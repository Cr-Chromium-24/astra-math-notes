# Two distinct robust cycle points on an indispensable component

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Use the notation of [Every indispensable hue lies on a local robust cycle](every-hue-robust-cycle.md). Thus $O_i$ are disjoint open sets of dense union, $F_i=\overline{O_i}$ have connected components of diameter at most $D$, and $Z_i$ is the closed locus where the local robust graph has a simple cycle **through** hue $i$.

**Theorem.** For $x\in O_i$, let $C$ be its connected component of $F_i$. If $|C\cap Z_i|\le 1$, then a compact connected subset of a single other $F_j$ encloses $x$, meaning $x$ belongs to a bounded component of its complement.

Consequently, for a proper dense-open coloring with the chromatic minimum number of hues, for each $i$ some component of $F_i$ contains **at least two distinct** points of $Z_i$. Those points have distance at most one. In fact this holds for the component of every $x\in O_i$ whose unit circle meets each of the other genuine opens.

## Proof

The case of no cycle point is the earlier theorem. Suppose $C\cap Z_i=\{p\}$. Then $p\ne x$, since $x$ has a single supported hue. Use exactly the mesh construction in [§§1–2 of the earlier proof](every-hue-robust-cycle.md). In a large square about $x$, the level-$1/2$ contour of the binary piecewise linear flag has a simple polygonal loop enclosing $x$, on the boundary of the positive component $A_\epsilon$ containing $x$. This part uses only the component diameter bound: every Hausdorff subsequential limit of the $A_\epsilon$ is connected, contains $x$, and lies in $C$. In particular the positive component cannot reach the square boundary for small mesh.

Decompose the loop into its finitely many successive arcs in original mesh triangles. Each crossing of an original mesh edge is marked by its unique non-$i$ endpoint label in the subdivided transition word. Each arc has both marks in the support of its chart center, which is less than $\epsilon$ from every point of that triangle. As before, if the two marks of an arc differ, its chart center lies in $Z_i$: a walk avoiding $i$ connects the two different marked neighbors of $i$ in that graph, giving a simple cycle through $i$.

All such change arcs are contained in a disk $B(p,\delta_\epsilon)$ with $\delta_\epsilon\to0$. Indeed any limit of a subsequence of their chart centers belongs to $Z_i$ by closedness and to $C$ by the compactness argument for $A_\epsilon$, and thus equals $p$. Enlarge the corresponding radii by $2\epsilon$ to include the full arcs. Take the mesh small enough that this disk misses $x$.

Orient the loop. Cut each change arc at one interior point. Between successive cuts we now have a path carrying just one other mark $j$: a cut arc uses its incoming mark on the first piece, its outgoing mark on the second. Every point of this path is within $\epsilon$ of $F_j$. Close each such path by the straight segment from its last cut back to its first cut inside $B(p,\delta_\epsilon)$. The sum of the winding numbers of the resulting closed paths about $x$ is the winding number of the original loop. The added segments together form a closed polygonal chain in a disk missing $x$, hence add zero. If there were no changes, simply keep the loop itself.

At least one of the resulting closed paths has nonzero winding about $x$; it need not be simple. Its image is compact and connected and is within $\epsilon+2\delta_\epsilon$ of a single $F_j$, since the added segment has length at most $2\delta_\epsilon$. Extract a subsequence with fixed $j$ and a Hausdorff limit of these images. The limit is a compact connected $K\subseteq F_j$ disjoint from $x$. Every path from $x$ to the exterior of a fixed sufficiently large square meets each selected image, by nonzero winding, hence meets $K$. This proves the enclosing claim. There is no bound needed on the number of changes.

In the coloring setting the [two-ray argument](every-hue-robust-cycle.md) excludes an enclosing $F_j$ barrier as soon as $x$ sees a genuine $j$ point at unit distance. Every minimum-color dense-open sample has, for each $i$, such a site simultaneously seeing all other hues: translate a finite graph not colorable with one fewer hue into the dense open union. If no $i$-vertex saw every other hue on its neighbors, the independent set of all $i$-vertices could be recolored individually. Each $F_i$ component has diameter at most one, yielding the last assertion.
