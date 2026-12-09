# No six labels for arbitrary anchors with a common parallelogram hull

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This applies to actual Jordan tiles with arbitrary (in particular nonlattice) anchors; the individual tiles need not be parallelograms or congruent.

**Theorem.** Let \(\{T_a=a+K_a\}\) be a locally finite tiling of the plane by bounded closed Jordan disks with pairwise disjoint interiors. Suppose the convex hull of every relative tile \(K_a\) is the same full-dimensional parallelogram \(P\). Then no proper unit-distance labeling constant on each tile interior uses at most six labels. No smoothness, periodicity, uniform lower clearance, or assumed bound on junction valence is required.

## Why the central residual applies off lattice

Translate the relative anchor convention so \(P=-P\). The [topological central common-hull residual theorem](topological-central-hull-residual.md) assumes a **locally finite** Jordan tiling with one centrally symmetric relative convex hull, not lattice anchors. Its finite tagged stress clip, no-four-palette argument and one-sided far detuning use only the shared hull and local finiteness; the lattice first enters the different [lattice-anchor corollary](lattice-common-hull-mixed-valence.md). Its source input is [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3#Thmtheorem1.3) on six closed sets in a normed radius-three disk.

In the topology used by that residual theorem, two distinct actual tile closures meet in at most one point or one closed Jordan arc, by the [common-hull pair-intersection lemma](common-hull-diameter-one-topological.md#2-the-ordinary-topological-seam-graph-follows). The link at every genuine junction is a cycle of distinct actual tile sectors, by local finiteness and the pair-arc property. No smoothness or a uniform valence bound is required; each individual junction meets finitely many actual tiles by local finiteness. In particular if there are exactly three actual tiles, **every pair shares a nontrivial local seam arc**, because all three pairs are adjacent in that cycle. This is a statement about actual tiles, not merely three different labels in a higher-valence star.

Suppose there is a proper six-labeling. The central residual theorem gives a finite, nonzero, angular-balanced contact stress in any closed disk of radius \(R>3\), whose far edges all end at genuine trivalent trichromatic junctions. In its proof a nontrichromatic-triple junction can use at most two singleton slots, and if supported then opposite resultants make it a safe receiving site; the cap detuning removes **every far entry with at least one such endpoint**. Thus a residual far endpoint has exactly three actual tiles, not merely three visible colors. Equal angular mass of both signs ensures there is a far edge, so fix such an endpoint \(x\).

At every stressed incidence at \(x=a+p\), with actual relative slot \(p\in P\) and signed unit force \(f\), the matched central comparison gives
\[
f\cdot(r-p)\ge \tfrac12 |r-p|^2\qquad(r\in P).
\tag{1}
\]
If at most two of the actual tiles at \(x\) were used, choose \(z\ne x\) on their common local seam, or on an incident seam if just one is used. Formula (1) gives \(f\cdot(z-x)\ge |z-x|^2/2>0\) for every used incidence at \(x\). That contradicts equilibrium with positive weights. So all three actual tiles at \(x\) use exposed slots of \(P\); exposure follows from the unique minimum in (1).

## Parallelogram contradiction

The only exposed marks of \(P=\{su+tv:|s|,|t|\le1\}\), where \(u,v\) are linearly independent, are its four vertices. Distinct anchors at the same site give distinct relative slots. Any selection of three vertices contains a pair \(p,-p\) opposite about the center. If two actual tiles at \(x\) use these slots then their physical hulls are \(x+(P-p)\) and \(x+(P+p)\). In the coordinates \(u,v\) they occupy opposite closed quadrants and their intersection is exactly \(x\). For example \(p=u+v\) gives component intervals \([-2,0]\) and \([0,2]\) in both coordinates, with other vertices handled by coordinate sign changes. These tiles cannot share any nontrivial seam arc, contradicting actual trivalence at \(x\).

Equivalently, the proof gives a criterion for other centrally symmetric relative hulls: form a graph on exposed marks by joining \(p,q\) only when \((P-p)\cap(P-q)\) contains a nonzero point. An actual stressed trivalent triple gives a triangle in this graph, so a triangle-free graph suffices. The parallelogram graph is the four-cycle.

The arbitrary-anchor class is nonvacuous. For example tile by congruent horizontal squares in unit-height rows with anchor shifts \(s_0=s_1=0\), \(s_2=\sqrt2/2\), and arbitrary further row shifts modulo one. The anchor difference group includes \((1,0),(0,1),(\sqrt2/2,1)\), hence \((\sqrt2/2,0)\), so the anchors are not contained in any translate of a discrete lattice. A uniform scaling can make the diameter less than one. The theorem rules out six labels in these examples too; it does not assume the puzzle is about row tilings.

The scope differs from [Sokolov and Voronov’s map-type theorem](https://doi.org/10.1016/j.disc.2026.115321): the present shape hypothesis permits arbitrary locally finite vertex valence and arbitrary Jordan interface geometry, including unit-radius arcs where compatible with the tiles. It is not a result about arbitrary hulls or the point-coloring problem.
