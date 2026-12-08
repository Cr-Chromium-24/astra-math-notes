# No six labels for lattice-anchored Jordan tilings with a common symmetric hull

AI-assisted research draft, not peer reviewed. This extends the trivalent common-hull lattice result to mixed valence without imposing periodic shapes or smooth seams. It is a restricted tiling theorem, not an exclusion of arbitrary six-colorings.

**Theorem.** Let a rank-two lattice \(\Lambda\) index one bounded closed Jordan tile \(T_a=a+K_a\) at every anchor \(a\in\Lambda\), forming a tiling of the plane with disjoint interiors. Assume all relative convex hulls \(\operatorname{conv}K_a=P\) agree, where \(P=-P\) has nonempty interior. Then no proper uniform labeling of the interiors uses at most six colors. The hull may have diameter strictly below one. No periodicity of \(K_a\) or colors, no seam differentiability, and no prescribed vertex valences are imposed. Local finiteness follows from bounded \(P\) and discreteness of the full lattice; the ordinary topological seam graph then follows from the common-hull pair-intersection lemma.

Translating the full anchor lattice by any fixed vector just changes the physical origin, so the same statement holds for any one full lattice coset of anchors. The result does not cover an arbitrary discrete subset or a union of multiple lattice cosets.

## 1. One full incidence coset determines a lattice basis

**Honeycomb lemma.** In a lattice-anchored, common-hull Jordan tiling as above, suppose a point \(x\) lies in three actual closed tiles at relative positions \(p_0,p_1,p_2\), noncollinear and all contained in every relative tile closure. Hull symmetry is unnecessary here, and the selected points need not have exactly three incident tiles. Define
\[
u=p_1-p_0,qquad w=p_2-p_0.
\]
Then \(u,w\) are a lattice basis of \(\Lambda\).

Here the positions \(x+\lambda\), \(\lambda\in\Lambda\), all lie in the three selected tile closures of anchors \(x+\lambda-p_i\), because the relative positions are common. Each such point is on the three boundaries (interior of one tile is disjoint from the closure of any other). Choose a marker \(X_a\) in the open interior of each actual tile. In that tile draw disjoint radial spokes of a Jordan disk chart from the marker to the finitely many chosen boundary points; in fact this tile is selected exactly three times. Record the selected triple site \(x+\lambda\) as a separate graph vertex. The resulting embedded bipartite graph uses only these spokes, regardless of whether any of the selected actual tiles are seam-neighbors with one another. Extra tiles at a selected site and all nonselected junctions are ignored.

Index the site \(Y_b\) by its first anchor \(b=x+\lambda-p_0\), which ranges over all of \(\Lambda\). Its marker neighbors are precisely \(X_b,X_{b-u},X_{b-w}\); conversely \(X_b\) meets \(Y_b,Y_{b+u},Y_{b+w}\). The actual embedded graph is locally finite: spokes stay in their bounded tile closures and the center coordinates are in one lattice coset. If \(L=\mathbb Zu+\mathbb Zw\), its abstract components are indexed by \(\Lambda/L\), each the usual bipartite honeycomb with these adjacency formulas.

In one component, for each \(b\) consider the six-cycle
\[
X_b,\ Y_{b+u},\ X_{b+u},\ Y_{b+u+w},\ X_{b+w},\ Y_{b+w},\ X_b .
\tag{1}
\]
It is a simple Jordan curve in the actual spoke embedding. Its bounded interior contains no graph vertex. To see this in its own component, use integer coordinates in the \(u,w\) basis relative to \(b\). The removed \(X\)-vertices are \((0,0),(1,0),(0,1)\) and the removed \(Y\)-vertices are \((1,0),(1,1),(0,1)\). Every other vertex can escape to infinity avoiding these six: if either coordinate lies outside \([0,1]\), alternate \(X,Y\) steps monotonically farther out in that coordinate, using the adjacency formulas. The only remaining vertices in that coordinate box are \(X_{1,1}\) (take the positive \(u\) ray) and \(Y_{0,0}\) (take the negative \(u\) ray). These rays are physically unbounded because marker locations are within a fixed distance of their lattice anchors and all selected site coordinates have a fixed offset from their first anchors. A different graph component is connected and unbounded, so its vertices likewise cannot lie in the bounded Jordan disk. An extra graph edge inside would have to join two boundary vertices, since edges cannot cross the curve and there are no inside vertices. There is no chord of (1) by the displayed adjacency. Thus each such bounded open disk is a true face of the selected graph.

For one fixed component, the union of the closures of all these elementary faces is the whole plane. It is closed: all face boundaries, hence their bounded disks, stay in a uniform bounded physical neighborhood of their index anchor \(b\), and the anchors are locally finite. It is also open. Each edge is in two distinct elementary faces, sharing just that edge, on its two sides. Each vertex is in exactly three elementary faces, with each pair sharing one of the three incident edges. These statements follow from (1): at \(X_b\) the face indices are \(b,b-u,b-w\); at \(Y_b\) use the graph symmetry \(X_c\leftrightarrow Y_{-c}\). The corresponding closed Jordan disks glue to a disk through a shared edge or to three disk sectors glued cyclically at the vertex. In each case the edge interior or the vertex is interior to that disk in the plane. Explicitly, parametrize shared edge arcs coherently, homeomorphically identify each sector boundary with that of a round disk sector, and extend to the disk by the Jordan disk property. The glued sector map gives an embedded neighborhood of the vertex (planar invariance of domain). This does not assume a Euclidean angular separation of the actual spokes. Thus openness at edges and vertices, together with the face interiors, yields full coverage by connectedness.

No different component could then have any vertex, so \(L=\Lambda\). Because \(u,w\) are noncollinear, this is exactly the basis assertion. The proof is an incidence proof: no selected pair was assumed to share a seam, and no shape periodicity was used.

## 2. A residual far edge supplies a full exposed triple coset

Suppose a proper six-labeling exists. A tile's open interior is connected, so same-label open products have uniformly near (\(<1\)) or far (\(>1\)) distances, and the weak inequality on the closed products. The [topological common-hull residual stress theorem](topological-central-hull-residual.md) needs only the central common hull and the locally finite Jordan tiling above. In a closed disk of radius \(R>3\), it gives a nonzero finite nonnegative signed stress with net force zero at all its sites and equal near/far masses in each matched direction. Crucially **all its far edges join actual trivalent junctions with three distinct labels**, regardless of other vertices' valences in the original tiling. This is the specific one-sided far-detuning reduction from that theorem, not an assumption that ordinary stress always avoids higher-valence vertices. Its closed-cover input is [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3#Thmtheorem1.3).

Recall the exact central common-hull matching rule: if an oriented unit vector \(v\) has a near comparison \(v=t+q-p\), then \(q=-p\) are the unique relative projection extrema, and the far version is \(v=t'+p-q\) with reverse slots, hence \(t+t'=2v\). Every near comparison convexifies to \(t+P-P\subseteq\overline B_1(0)\); its extrema belong to every actual relative tile, and the short quadratic midpoint substitution proves reversal as in [Section 1 of the common-hull note](common-hull-higher-valence-no-six.md). At a supporting incidence with relative slot \(p\) and signed inward normal \(f\), the same convexified disk comparison gives
\[
f\cdot(r-p)\ge \tfrac12|r-p|^2\quad(r\in P),
\tag{2}
\]
where \(f\) is normalized to length one. On either sign in a matched line the relative slot determines the force orientation. At the opposite slot \(-p\), the physical hull with that anchor satisfies the opposite inequality at their common site. The two such physical hulls thus meet only at the site, so they cannot both be present in an actual trivalent star, where every pair of its three tiles shares a nontrivial local seam.

There is at least one far edge by balance and nonzero stress. Let it join \(x,y\). **All three actual slots at \(x\) are used in the stress.** If at most two were used, those tiles share a nontrivial seam through \(x\), since it is an actual trivalent junction (for a single used tile take an incident seam). Take another point \(z\ne x\) of that seam. Every used force at \(x\) has strictly positive projection on \(z-x\) by (2), expressed in the actual tile coordinates. This contradicts equilibrium and uses no tangent. The same holds at \(y\), though only the three slots at \(x\) are needed for the topology.

Write the three used relative slots at \(x\) as \(p_0,p_1,p_2\). Each is exposed in \(P\) by (2), hence belongs to every actual relative tile. They are distinct (different anchors) and noncollinear (of three different collinear points the middle would not be extreme). Thus they supply exactly the hypotheses of the honeycomb lemma, even if some of the other selected points \(x+\lambda\) have extra incident tiles. Write \(u=p_1-p_0,w=p_2-p_0\); these now constitute a basis of \(\Lambda\).

## 3. A balanced exposed triple cannot be quarter-lattice

At \(x\), sum the strictly positive weighted inward forces belonging to each slot to get three resultant vectors \(F_0,F_1,F_2\). By (2) a resultant is nonzero and strictly minimized over \(P\) at its own slot. Therefore the three outward resultants \(g_i=-F_i\) each uniquely expose \(p_i\), and \(\sum_i g_i=0\).

We claim \(0\in\operatorname{int}\operatorname{conv}\{p_0,p_1,p_2\}\). First it cannot lie on a side: two boundary points on opposite radial rays in the central hull are antipodal, and an antipodal pair of supported slots at \(x\) is impossible by (2) and trivalence. If zero were outside, strict separation of the compact triangle from zero places all three points in one open radial half-plane. Let its two bounding rays hit \(\partial P\) at \(r,-r\), ordered counterclockwise so that the three points lie on the open boundary arc from \(r\) to \(-r\). The radial order agrees with the boundary order for a convex disk with zero in its interior.

Take an outward support normal \(n\) at \(r\), rotate coordinates so \(n\) points right, and use the counterclockwise orientation. The boundary arc from \(r\) on the right support line to \(-r\) on the left support line runs along the remainder of the right face, the upper boundary chain, and the beginning of the left face. Along this arc any nonzero outward supporting normal has nonnegative vertical component. One elementary proof is the vertical-slice description of a convex body: at nonextreme horizontal coordinates each point of the upper chain is the upper endpoint of its slice and cannot have a downward supporting normal; at the side faces the remaining boundary pieces share the horizontal normals, and any endpoint normal on this upper chain is in the closed upper normal semicircle. Equivalently this is monotone cyclic order of supporting normals for convex polygons and their convex limits; it does not require smoothness at the three slots. Thus the outward \(g_i\) all have nonnegative vertical components. They cannot be either horizontal normal, since in those directions \(r\) or \(-r\) is also an extremizer different from \(p_i\). In particular at least one (indeed each) of the components is positive, contradicting \(\sum_i g_i=0\). The claim follows.

Consequently we can write
\[
p_0=-\alpha u-\beta w,\qquad \alpha,\beta>0,\quad\alpha+\beta<1.
\tag{3}
\]
But the far edge \(x\to y\) has opposite relative slots \(q,-q\). Thus \(x\equiv q\) and \(y\equiv-q\pmod\Lambda\). Since \(2(y-x)=t+t'\in\Lambda\) by matching, it follows that \(4x\in\Lambda\). Each \(p_i\equiv x\pmod\Lambda\), so \(4p_0\in\Lambda\). In the established basis \(u,w\), (3) leaves only the pairs \((\alpha,\beta)=(1/4,1/4),(1/4,1/2),(1/2,1/4)\). These respectively give
\[
-p_0=\tfrac12(p_1+p_2),\qquad
-p_2=\tfrac12(p_0+p_1),\qquad
-p_1=\tfrac12(p_0+p_2).
\]
Each left side is exposed by central symmetry, whereas the displayed nontrivial midpoint is not extreme. This contradiction proves the theorem.

## 4. Optional structural consequence of the two forced cosets

The arithmetic proof above needs only one selected full triple coset. In fact the far-edge endpoints also force two distinct such cosets: their three exposed slots are each common, and if their physical lattice cosets were equal then exact trivalence at \(x,y\) would make the three relative slot lists equal, containing the antipodal pair \(q,-q\), impossible by (2). In the first selected honeycomb graph, an unselected triple site lies inside one true hexagonal face and its three spokes can end only at that face's three marker corners. The second full coset's marker triples are translates of one such triple, and (1) gives exactly one hexagonal face for each translate of its marker-corner set. Hence the second coset supplies a genuine interior triple in every hex face. If one also draws its three spokes, each hexagon is split into quadrilaterals; an extra incidence at a first-coset selected center would have to run to the opposite marker corner of one original hexagon, now separated by the second coset's three spokes. This is an alternative combinatorial route to global trivalence. It is not used to infer the theorem's contradiction.

**Scope relative to map-type results.** [Sokolov--Voronov, arXiv:2502.01958v1, Theorem 1](https://arxiv.org/html/2502.01958v1#S3) asks for locally finite Jordan maps, a unit-arc restriction and a restriction on vertex chromaticity in higher valence. The theorem here uses the different exact hypotheses of full lattice anchors and a shared central relative hull, so makes neither of those seam/valence restrictions. The contact obstruction used is the closed-cover theorem of Voronov cited above, not an application of the Sokolov--Voronov map-type conclusion.
