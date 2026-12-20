# A total edge-length distortion test for the relay-free branch

Assume all finite strict unit disk graphs k-subcolor. Consider ANY finite simple graph G, a point placement p_v in R², and weights w_e≥0. Write
\[
 D_w(p)=\sum_{uv\in E} w_{uv}\big|\;|p_v-p_u|-1\;\big|,\qquad
 b_k(G,w)=\min_{c:V\to[k]}\sum_{uv:c_u=c_v}w_{uv}.
\]
Then
\[
 \boxed{\,D_w(p)\ \ge\ {\pi^2\over96k}\ b_k(G,w)\,}.
\]
In particular a single abstract non-six-colorable graph drawn with total unweighted absolute unit-length error strictly below π²/576 (about 0.01713) would rule out every relay-free six-coloring and imply that some finite strict unit disk graph is not six-subcolorable. The drawing need not have any exactly unit-length edges. It would not, without more, be an ordinary seven-chromatic unit-distance witness. We neither exhibit such a drawing nor infer its existence. By contrast an exact unit-distance witness is sufficient with zero error.

## Boundary cost 12 per block

Use the closed block criterion and the pointwise Borel regularization of the companion unit-block regularization note. In particular we have a Borel proper coloring f, locally constant off the union E of the boundaries of the enlarged closed blocks. Every point x on the boundary of a block B has an exterior open unit disk centered at x+u_x for a unit vector u_x. Color boundaries of the final coloring are contained in E. Here and below a block has diameter at most 1, including degenerate blocks.

In fact each block boundary is covered by six Lipschitz curves of total length at most 12. Split according to the nearest of six evenly spaced unit directions u0 to u_x, hence angle at most π/6. For x≠y in the same piece, w=y−x satisfies w·u_x≤|w|²/2 and (−w)·u_y≤|w|²/2 because the open unit disks are exterior. Since |w|≤1, both directions w and −w make angle at least π/3−π/6=π/6 with u0. Thus the projection of w on the line normal to u0 has magnitude ≥|w|/2. Projection onto this line is injective on the piece with inverse Lipschitz constant 2. The height graph has slope bound sqrt(3); extend linearly across gaps (and by continuity to projected closure) over the spanned interval of length at most one. The extended graph has length ≤2. Singleton pieces cause no problem. No global intersection-count assumption is needed.

## Average over one rigid motion

For a disk B(0,R) of translations choose t uniformly in the disk, and independently choose a uniform rotation A about 0. Label each vertex by f(t+A p_v). Fix an edge oriented uv, let d=p_v−p_u, and choose the unit vector a parallel to d in its direction (arbitrary unit a if d=0). Its error is δ=|d−a|. The labels at t+A p_u and t+A(p_u+a) always differ. For the edge to be monochromatic, the segment from t+A(p_u+a) to t+A p_v must meet E: a connected segment missing E has constant label. Thus the allowed t lie in a translated sweep of boundary curves by a segment of length δ parallel to A(d−a). A zero-error edge has no such event.

Only blocks meeting B(0,R+M) matter, where M=max_v |p_v|+1. The list of these blocks may be fixed independently of A. At most k(2(R+M)+1)² meet it by disjoint half-unit-disk packing within each hue. Cover their boundaries by the curves above of total length at most 12k(2(R+M)+1)². For a rectifiable Lipschitz curve gamma, its sweep by a length-δ segment in direction u has planar area at most δ times the integral of |gamma'(s) × u| ds. This is the area inequality for the Lipschitz parametrization (s,l)→gamma(s)+lu, 0≤l≤δ; multiplicities can only increase the integral. The same inequality can also be obtained by slicing orthogonal to the segment and the one-dimensional area formula. For uniform rotation, the mean of the absolute transverse factor is (2/π)|gamma'(s)|. Translating each sweep by an angle-dependent base point does not change its area; clipping to the disk of candidate t only reduces it. Hence the mean probability of monochrome on this edge is at most
\[
 {\delta\over \pi R^2}\,{2\over\pi}\,12k(2(R+M)+1)^2.
\]
Each resulting labeling has bad weight at least b_k. Multiply by w_e, sum, and let R→∞ to obtain b_k≤(96k/π²)D_w(p). No independent choices of motions for different edges, stationarity hypothesis, or limit coloring are needed.

For unweighted graphs that need at least k+1 colors, b_k≥1. Beyond the unweighted test, nonnegative weighting can improve a certificate when every labeling incurs several substantial conflicting edges. A robust annular family in which b_k divided by total edge weight decays more slowly than its mean length error would therefore suffice to refute the relay-free branch for that k. Merely knowing the interval chromatic number is seven gives no such rate.

The [Borel regularization theorem](relay-free-borel-block-regularization.md) provides the cover used here. See also the [finite disk-graph criterion](unit-disk-subcolor-relay-free-bridge.md).

---

AI-assisted research, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
