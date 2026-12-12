# Two distinct changes of guard class on a critical component

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Use a weak measurable unit-distance coloring with dense genuine opens $O_j$, closed supports $F_j=\overline{O_j}$, and allowed unit-equilateral palettes $\mathcal M$. For distinct $i,j$, let $J_{ij}$ be the graph of peripheral pairs $ab$ with both $iab,jab\in\mathcal M$. Let $G_p$ be the local robust graph: labels supported at $p$ are adjacent when every neighborhood contains a nondegenerate compact continuum in the two closed supports. Write $H$ for any upper graph containing all these edges.

Fix a hue $i$. Partition its possible neighbors in $H$ into classes $B$. For each class choose a guard hue $g_B\ne i$ such that
$
          \text{for every } j\in B,\quad
          \text{no edge of }J_{ij}\text{ is incident to }g_B .
$
The guard may itself belong to the class; the test for $j=g_B$ is automatic.

**Theorem.** Suppose $x\in O_i$ has a unit neighbor in $O_{g_B}$ for every guard. Let $C$ be the component of $F_i$ containing $x$. Then $C$ contains at least **two distinct points** $p$ where some simple cycle in $G_p$ uses $i$ with its two cycle neighbors in **different classes**. Their distance is at most one.

This can force a cycle through a particular edge, not just a particular vertex. No finiteness of the full cycle locus is assumed. Taking each class to be a singleton with its own label as guard recovers the coloring application of [the two-point theorem](two-distinct-cycle-points.md).

## 1. Barriers protected by one guard

A nondegenerate compact continuum
$
                  K\subseteq F_i\cap\bigcup_{j\in B}F_j
$
has no unit contact with $O_{g_B}$. Otherwise there is a nonempty relative open part of $K$ and an open angular interval on which all corresponding unit neighbors lie in $O_{g_B}$. Shrink this part to a nonempty relative open subset lying in a single $F_j$, using the finite closed cover of $K$. A nonempty relative open part of a nondegenerate compact continuum contains a nondegenerate compact subcontinuum, by boundary bumping as in [the genuine wheel lemma, §1](common-star-no-genuine-support-continuum.md). Use that lemma on this subcontinuum of $F_i\cap F_j$, with the prescribed angular window. A genuine wheel gives a rim edge of $J_{ij}$ incident to $g_B$, impossible.

The component $C$ has diameter at most one by connectedness of the distance image and genuine-to-closed unit noncontact. It lies in the **open** unit disk about $x$ since $x$ is genuine. Therefore no such $K\subseteq C$ can enclose $x$. Indeed choose the genuine guard neighbor $y=x+u$, $|u|=1$. Distances from $K$ to $y$ are either all less than one or all greater than one. In the first case the ray from $x$ in direction $-u$ misses $K$; in the second case the ray in direction $u$ does, using the open disk containment.

## 2. Keep only changes of class

Let $Z$ be the set of points having the cycle described in the theorem. It is closed, by closedness of each robust-edge locus and finiteness of the possible cycles. Suppose $C\cap Z$ has at most one point.

Use the [mesh construction, §§1–2](every-hue-robust-cycle.md) and the [two-point contour proof](two-distinct-cycle-points.md), with the following modification. The positive piecewise-linear component containing $x$ stays in the interior of the large square for sufficiently small meshes, and any Hausdorff subsequential limit lies in $C$. On a surrounding contour of this component, the two endpoint marks $j,k$ of an original triangle's contour arc are neighbors of $i$ at that triangle's chart center. They are connected by a walk avoiding $i$ in its robust graph. Mark the contour crossings now by their **classes**, in agreement on shared original edges. Different classes at the ends of an arc imply the center belongs to $Z$, by extracting a simple path from the walk and adjoining the two edges to $i$.

If $C\cap Z$ is empty then no change of class is possible for sufficiently small meshes. Otherwise all changes of class are contained in a disk of radius tending to zero about the unique point of $C\cap Z$, by compactness of the positive components, closedness of $Z$ and the vanishing chart radii. The disk misses $x$, which supports only $i$. Cut each change arc once, and close the resulting successive paths by short straight segments inside this disk. With no changes, keep the original contour. The sum of the resulting winding numbers about $x$ equals that of the original loop: the closing segments together form a cycle in the disk missing $x$. At least one closed path has nonzero winding.

Choose one such path per mesh. Its nonclosing part lies in the positive component and within the mesh error of $\bigcup_{j\in B}F_j$ for a single class $B$, including the half-arcs at its cuts. Indeed each arc's chart center supports both endpoint labels. Its closing segment, if any, has vanishing length. Take a subsequence with fixed class and a Hausdorff limit $K$ of the compact path images, also taking a limit of the positive components. Thus $K$ is compact, connected and contained in $C\cap\bigcup_{j\in B}F_j$. It misses $x$, yet every path from $x$ to the exterior of the large square meets $K$, by nonzero winding and compactness. In particular $K$ is nondegenerate. This contradicts §1.

For a minimum-color dense-open coloring, an $x$ seeing all other genuine hues exists for each hue $i$, by translating a finite non-$(m-1)$-colorable unit graph into the dense open union and recoloring the independent set of $i$-sites if none sees all other labels. This does not impose the guard partition on that auxiliary recoloring.
