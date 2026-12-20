# Unit-block regularization and pointwise Borel completion

For finite k, suppose closed monochrome blocks cover R², each block has diameter at most 1, and different blocks of the same hue have mutual distance at least 1. Blocks of different hues may overlap. Then there exists a pointwise Borel proper k-coloring of R² without any monochromatic strict relay (two successive distances <1 and the end distance >1). Its discontinuities lie in a closed set E which is locally covered by finitely many restrictions of Lipschitz graphs, and
[
\mathcal H^1(E\cap B(z,R))\le 256k(2R+1)^2 .
]
In particular its hue regions are Lebesgue measurable with locally finite perimeter; off E the coloring is locally constant. No count of Jordan vertices, piecewise polygonality, exclusion of unit arcs or map-type structure is claimed.

By the finite unit disk subcoloring criterion ([finite disk-graph criterion](unit-disk-subcolor-relay-free-bridge.md)) this stronger representative exists if and only if every finite strict unit disk graph k-subcolors. The pointwise unrestricted k-colorability of the plane is not assumed sufficient. No six-subcoloring theorem or counterexample is supplied.

## 1. Enlarge the blocks

Nonempty blocks can be enumerated: per hue a chosen point from each in B(z,R) makes a 1-separated family, of size at most (2R+1)^2 by half-unit disk packing. The same bound applies to all blocks of that hue meeting the ball (choose the representative inside it). This also ensures local finiteness. Process the blocks one at a time. For current block Q let L=conv(Q) and let S be the union of the current versions of all its same-hue siblings (previously enlarged and not yet enlarged). S is closed by local finiteness, and L compact convex with diameter at most one since Q is compact. Replace Q by
[
 B=L\cap\{x:d(x,S)\ge1\}.
]
If S is empty, omit the second constraint. The replacement contains Q, preserves diameter, separation, closedness and coverage. Each block is processed only once. For every pair of final blocks the desired separation holds as soon as the later is processed. Final local finiteness with the same packing bound follows anew. Remember separately the old obstacle S for each final block; it need not equal the union of its final siblings.

Every x in the boundary of a final B admits an exterior tangent open unit disk missing B. On the boundary of its L take a unit disk in a supporting exterior half-plane; a lower-dimensional L is handled the same way. Otherwise x is in int(L) with d(x,S)=1 and a closest point of S is an exterior disk center. Write E for the union of all final block boundaries. It is closed by local finiteness.

## 2. Quantitative rectifiability

One block B fits in a square of side one. Subdivide into 16 subsquares of side 1/4, of diameter <1/2. Fix also 16 evenly spaced unit directions. Split the boundary in each subsquare by choosing an exterior center x+u(x) and a nearest one of the 16 directions u0; then |u(x)-u0|<1/4. For x,y in such a piece put w=y-x. Since the unit disks are exterior,
[
 w\cdot u(x)\le |w|^2/2,\qquad w\cdot u(y)\ge-|w|^2/2,
 \qquad |w\cdot u_0|\le |w|/2.
]
Projection onto the line perpendicular to u0 therefore has inverse Lipschitz constant at most 2/sqrt(3) on the piece. The piece lies on a Lipschitz graph, whose restriction to the interval spanned by the projection has length less than 1 (extend the height function over gaps linearly or by a Lipschitz extension; its slope bound is 1/sqrt(3)). There are at most 256 pieces per block. Counting blocks meeting the ball proves the displayed bound. The finite-perimeter assertion follows, for example, by slicing or the usual inequality perimeter ≤ Hausdorff boundary length when the latter is locally finite; the graph-cover conclusion itself is elementary.

## 3. Generic rays enter a strict membership cell

For each x only finitely many final blocks can meet a fixed neighborhood. For each of them, apart from at most finitely many angular directions v on the unit circle, the points x+t v for all sufficiently small t>0 are either in its interior or in the interior of its complement. Which of the two occurs is constant on each of the finitely many open angular sectors.

Here are the details. For a convex constraint L, points in its interior or outside it are settled without exclusions. At a boundary point, form the closed tangent cone T=closure{a(y-x):a≥0, y in L}. Outside T a ray is out; in the planar interior of T it enters int(L), by taking two directions to points of L strictly bracketing v by less than pi and using their triangle with x. The interior case cannot arise for lower-dimensional L. The cone boundary cuts out at most two unit directions: all cone cases including a line, ray, or {0} are included. For the distance constraint there is no problem except when d(x,S)=1. Let N={x-y:y in S, |x-y|=1}, nonempty and compact, and K={v:v·n≥0 for all n in N}. Outside K some dot product is negative, whence the distance becomes strictly <1 along the ray. In int(K) all dot products are strictly positive, uniformly by compactness: near-closest obstacles |x-y|≤1+eta then have dot product at least a positive constant for some eta>0, and farther obstacles remain strictly farther than 1 for t<eta. Thus the ray enters {d>1}. Again at most two directions on the boundary of K are exceptional. Intersect these angular partitions for the finitely many nearby blocks. All conclusions are for each fixed generic ray and sufficiently small t depending on x and the ray: no uniform radial threshold across x is used.

## 4. Canonical pointwise Borel completion

Let g assign the hue of the first final block containing the point, in the fixed enumeration. It is Borel. On the complement of E it is locally constant and proper. Indeed for a pair of points in interiors of blocks of one hue, if the distance is 1, shift one point a little farther from the other in the same-block case, or a little closer in the distinct-block case. This contradicts diameter or separation. Also strict monochrome relays do not occur even for the raw selector g: two short links must all be in one selected block.

Set v_n=(cos(1/n),sin(1/n)), indexing n≥1. Treat hues as numbers from 1 to k and define
[
 f(x)=\lim_{n\to\infty}\limsup_{m\to\infty} g(x+v_n/m).
]
For each x, all sufficiently large n lie in one fixed good sector immediately counterclockwise from angle zero. For those n the inner value is eventually constant in m, reached at points outside E, and independent of n. Hence the outer limit exists, and f is Borel. It agrees with g wherever x is outside E. For any finite list of points choose one sufficiently large n for all and then one sufficiently large m. Translating the whole list by v_n/m realizes all its f labels by ordinary g labels at points outside E. In particular f has no monochromatic unit pair or strict relay. This explicit two-scale argument is needed since a fixed direction can be tangential at some points, and arbitrary compactness completion need not itself be Borel.

## Scope

For k=6 this reduces the relay-free branch to a regular Borel coloring, not to polygonal or even locally finite Jordan-map colorings. In particular the hypotheses of Sokolov–Voronov, [On the chromatic number of the plane for map-type colorings](https://arxiv.org/abs/2502.01958), are not automatic. Local length control alone allows repeated crossings and tangencies; no exclusivity or new general lower bound is asserted.

---

AI-assisted research, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
