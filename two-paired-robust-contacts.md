# Two paired robust contacts in every fully witnessed component

Let $O_1,\ldots,O_m$ be pairwise disjoint open subsets of the plane with dense union. Suppose each avoids unit distance. Write $F_i=\overline{O_i}$. At a point $p$, the robust graph $G_p$ has the supported labels as vertices, with edge $ij$ when every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$; that subset need not contain $p$. Put
$$
 R_{ij}=\{p:ij\in G_p\},\qquad
 Z_{ij}=\{p:\text{a simple cycle of }G_p\text{ uses }ij\},\qquad
 Z_i=\bigcup_{j\ne i} Z_{ij}.
$$
All these loci are closed, by finiteness and the neighborhood definition.

**Paired-contact theorem.** Fix $x\in O_i$ with a point of each $F_j,\ j\ne i$, at unit distance from $x$. Write $C$ for the component of $F_i$ through $x$. There are **at least two distinct labels** $j\ne i$, each admitting a compact connected set
$$
             K_j\subset C\cap R_{ij},\qquad
             |K_j\cap Z_{ij}|\ge2 .
$$
Here $|\cdot|$ counts points. We do not assert that the two pairs of endpoints are disjoint. No palette hypotheses or local finiteness are needed.

This strengthens [the indispensable-hue component result, §§2–4](every-hue-robust-cycle.md). In particular, in the situation there where $m-1$ colors are impossible, every translated finite obstruction whose vertices all lie in the genuine opens supplies such a component for every hue: for each $i$, some $i$-vertex must have neighbors of every other hue, or all $i$-vertices could be recolored simultaneously.

## 1. A uniform small-loop test

Use the mesh, chart paths and binary $i$-flag contour construction of [the component result, §§1–2](every-hue-robust-cycle.md), within one fixed square centered at $x$ whose boundary is farther than two. Mesh sizes and chart radii tend to zero. As there, all components of each $F_j$ have diameter at most one. No compact connected subset of $F_j$, for $j\ne i$, separates $x$ from infinity: otherwise, in the two opposite directions along the line to a unit witness $y\in F_j$, a separating continuum would have points at positive distances $a,b$ from $x$, with $a+b\le1$. Their distances to $y$ strictly bracket one. This is impossible by connectedness after approximating $y$ by genuine $j$ points.

Consequently **every closed curve in the fixed square sufficiently close to $F_j$** has index zero about $x$, where closeness means every point of the curve has distance at most a common small bound from $F_j$. Otherwise take a Hausdorff subsequential limit of the compact connected images of offending curves with the bound tending to zero. The limit is a compact connected subset of $F_j$ missing $x$. A fixed path from $x$ to outside the square avoiding the limit would avoid all sufficiently late images, contradicting nonzero index. One bound works for all finitely many $j\ne i$.

## 2. Constant-mark runs

For each sufficiently fine mesh let $A$ be the positive flag component through $x$. It misses the square boundary, and every Hausdorff subsequential limit of these components lies in $C$. Choose a simple contour of its boundary surrounding $x$, with a fixed orientation. At each crossing of an original mesh edge the non-$i$ label of the subdivided transition is the **mark**. In an original triangle a contour arc joins two marks $j,k$ by a boundary word $i,j,\ldots,k,i$ with intervening path avoiding $i$. If $j\ne k$, call this a change, split its contour arc at an arbitrary interior point, and assign the two halves their adjacent marks. Its chart center lies in both $Z_{ij}$ and $Z_{ik}$, by simplifying the intervening path. When the two marks coincide assign the whole arc that mark.

Thus every maximal constant-$j$ run stays uniformly close to $R_{ij}$: every triangle it uses has a robust $ij$ step at its chart center. Each change belongs to the contour and lies uniformly close to the indicated cycle loci, with the error tending to zero. A contour with no changes is impossible by §1.

For each fixed mark, if there are runs with endpoints a distance bounded below apart on arbitrarily fine meshes, a Hausdorff subsequential limit is a continuum $K_j$ as required. Also, if $C\cap Z_i$ contains any nondegenerate continuum $D$, the result already follows for two marks. Indeed $D$ is covered by the finitely many closed loci of particular simple cycles through $i$, and one has nonempty relative interior. A nonempty relatively open subset of a nondegenerate continuum contains a nondegenerate subcontinuum: take a small closed ball about one of its points missing some other point and with intersection inside that open subset; the component through its center meets the ball boundary by boundary bumping. Use the two edges of this cycle incident with $i$.

## 3. Why a single exceptional mark cannot suffice

Suppose at most one mark has the stated paired contact. Choose $h\ne i$ to include that mark if present. By §2 all runs of marks other than $h$ have endpoint distances tending uniformly to zero. Also $C\cap Z_i$ is totally disconnected.

Group consecutive non-$h$ runs into maximal blocks in cyclic order, allowing the whole contour as a block. Within any block the changes, including the two ends of the block, have diameter tending uniformly to zero. Otherwise choose a sequence of offending blocks and take a Hausdorff limit of their finite sets of change points. Consecutive changes are separated by distances tending uniformly to zero, so the limit is connected: a separation by disjoint open neighborhoods of positive mutual distance contradicts the chain property on late meshes. The limit lies in $C\cap Z_i$ and would be nondegenerate.

In each such block fix one of its change points $p$. Replace each individual non-$h$ run from $s$ to $t$ by the segments $[s,p],[p,t]$. The difference between the old run and its replacement is a closed curve uniformly close to the single $F_j$ of that run: the added segments are uniformly short and its two ends are already close to $F_j$. It has index zero by §1. Thus all these replacements preserve the contour's nonzero index, however many runs there are. The intermediate backtracks cancel. A block equal to the whole contour would reduce to index zero. Otherwise the result is a curve of $h$-runs connected by uniformly short detours, uniformly close to $F_h$. This too has index zero. The contradiction proves the theorem.

## 4. A signed refinement when $Z_i$ is locally finite

Under this extra hypothesis, **one** site $p\in C\cap Z_i$ can be chosen with a circulation on $G_p$ having at least two nonzero incident coefficients, and for **every** incident edge $ij$ of nonzero coefficient there is a continuum as above joining $p$ to a different $Z_{ij}$ site. The coefficients can be taken as the total signed mesh charges at $p$ on arbitrarily fine meshes, in the sense of nonzero support, not necessarily stable magnitude.

Choose the square boundary to avoid $Z_i$. As in [the fan construction, §1](98047-literal-endpoint-charge.md), use disjoint shrinking polygonal stars at the finitely many points of $Z_i$ in the square, with all triangles in each star fanned from its central vertex and assigned the one chart centered there. Use off-$Z_i$ charts on the remaining compact surface, subdividing star boundaries as necessary. At each star center choose a sufficiently close genuine witness of hue $i$ as the vertex label, possible since it belongs to $F_i$. Maintain $x$ as a separate vertex. Every positive flag region of a star triangle is connected to its central $i$-vertex, by coning to the positive triangle barycenter. Thus if any of its contours belongs to the boundary of $A$, the whole fan's contours do.

Orient all boundary contours of $A$ with positive flag to their left; their indices about $x$ sum to one. Suppose all touched fans had zero total coefficient on every edge $ij$ incident with $i$, where coefficients count $i\to j$ minus $j\to i$ in positively oriented triangle walks. At each fan center the incoming and outgoing counts of $j$-runs at changes would then agree: a change from $j$ to $k$ contributes $+1$ on $ij$ and $-1$ on $ik$, and nonchanges contribute zero. All changes occur in the fans. Close and concatenate the runs of each mark at their respective change centers, joining each endpoint to its actual chart center by a short segment. These segments cancel in opposite pairs over all marks at each change. Runs with no change already form closed loops. We obtain finitely many single-mark closed walks with indices summing to one, each uniformly close to its own $F_j$, impossible by §1.

Thus for every sufficiently fine mesh there is a touched fan with a nonzero coefficient. Along a subsequence its center $p$ and the set of nonzero incident coefficients are fixed; $p\in C$ by convergence of the positive components. Its summed triangle walks give a circulation, so there are at least two such incident edges. For each $ij$ among them, group all closed triangles of the **whole square** carrying an $ij$ step by connected components of their union. The group at $p$ contains every $ij$-carrying triangle of its fan. A limiting continuum lies in $R_{ij}$ and contains $p$, so lies in $C$. Such groups eventually miss the boundary by diameter. Internal cancellation then gives zero total group coefficient, and all off-fan coefficients vanish. Hence some other fan in the group has opposite nonzero signed coefficient, and its center belongs to $Z_{ij}$. Taking a fixed such center on a subsequence proves the refinement. No equality of the absolute values of the two coefficients is required.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
