# A local lattice anchor island obstructs six labels

AI-assisted research draft, not peer reviewed. This localizes the incidence part of [the full-lattice theorem](lattice-common-hull-mixed-valence.md); it does not require that the anchors elsewhere follow any lattice. It remains an obstruction for common symmetric hull Jordan tilings, not unrestricted point colorings.

**Theorem.** Let a locally finite plane tiling by bounded closed Jordan tiles with disjoint interiors have one common centrally symmetric relative convex hull \(P=-P\) with nonempty interior. Let \(A\) be the set of actual anchors. Suppose there are a point \(c\) and an affine rank-two lattice \(\Lambda_0\) for which
\[
\Lambda_0\cap\overline B_{16}(c)\subseteq A,
\qquad
A\cap\overline B_{9/2}(c)\subseteq\Lambda_0.
\tag{1}
\]
Then its interiors have no proper uniform labeling by at most six colors. In particular agreement with a full affine lattice in one closed radius-16 disk already suffices. Extra nonlattice anchors in the outer annulus are allowed by (1); outside the larger disk no constraint is imposed. The proof assumes no seam differentiability or periodicity of actual tile shapes.

## 1. Input from the central-hull residual theorem

Assume for contradiction a proper six-labeling. Since every open tile is connected and individually unit-independent, its diameter is at most one; thus \(P\subseteq\overline B_{1/2}(0)\) by symmetry. The [topological residual theorem](topological-central-hull-residual.md), applied in \(\overline B_4(c)\), supplies a far contact \(x\to y\) between actual trichromatic trivalent junctions. Every used direction is matched by angular equilibrium. By the same argument as in Sections 2--3 of the [lattice theorem](lattice-common-hull-mixed-valence.md), the three actual relative slots \(p_0,p_1,p_2\) at \(x\) are used, all exposed, and their triangle contains zero in its interior. This uses equilibrium and the strict projected support of every matched force; at most two used slots would share a seam whose second point has strictly positive projection against every such force. The inward resultant at each slot gives its unique outward exposing normal. Noncollinearity and the zero-interior statement then follow as in that proof, without any smooth Gauss map assumption.

All these anchors, as well as the two far realizing anchors, lie in \(\overline B_{9/2}(c)\), because \(|p_i|\le1/2\). Likewise the anchors of the matching near contact, whose actual endpoints are in the same clip, lie there. By (1) all these anchors lie in \(\Lambda_0\). Translate coordinates so that \(\Lambda_0=\Lambda\) is a linear lattice, preserving the center notation \(c\). Set
\[
a=x-p_0\in\Lambda,\qquad u=p_1-p_0,\qquad w=p_2-p_0,qquad L=\mathbb Zu+\mathbb Zw.
\]
The differences \(u,w\) belong to \(\Lambda\), are independent, and have lengths at most one. It remains to force \(L=\Lambda\) by a finite patch argument.

## 2. A finite honeycomb patch with genuine bounded faces

Use all lattice markers \(X_b\) for \(b\in\Lambda\cap\overline B_{16}(c)\). A selected site \(Y_b\) is at physical point \(b+p_0\) whenever the three markers with anchors \(b,b-u,b-w\) are present. Connect these three markers to \(Y_b\) by inside-tile spokes. This is an actual embedded graph, using Jordan disk charts within each tile: every required relative position \(p_i\) is an exposed mark in every actual tile. The graph ignores extra nonlattice tiles and extra incidences at a selected site. Its marker and site indices are their anchor _labels_; the physical positions of both sorts are within \(1/2\) of the indexed lattice point. Abstractly it is a finite portion of the honeycomb on each \(L\)-coset, with \(Y_b\) adjacent to \(X_b,X_{b-u},X_{b-w}\).

For every \(b\in\Lambda\cap\overline B_{11}(c)\) consider the cycle
\[
X_b,\ Y_{b+u},\ X_{b+u},\ Y_{b+u+w},\ X_{b+w},\ Y_{b+w},\ X_b .
\tag{2}
\]
All its spokes are present. Its boundary and closed bounded Jordan disk lie in \(\overline B_{3/2}(b)\), since the three actual tiles containing its spokes have anchors \(b,b+u,b+w\) and hull radius at most \(1/2\).

Its bounded interior has no graph vertices. To prove this, a putative inside vertex has its index within distance two of \(b\). In the abstract complete honeycomb in its \(L\)-coset it can follow an alternating coordinate ray avoiding the six vertices of (2), exactly as in the full honeycomb proof: in the cycle's own coset use integer coordinates relative to \(b\) and move farther outside the coordinate square \([0,1]^2\); of the two vertices surviving inside that square, \(X_{1,1}\) takes the positive \(u\)-ray and \(Y_{0,0}\) the negative one. In another coset any coordinate ray avoids the cycle. **Stop at the first vertex whose index is farther than \(5/2\) from \(b\).** The physical index ray goes to infinity, no matter how short \(u,w\) are or how nearly parallel. There is no required combinatorial step bound: before the stop every index is within \(5/2\); the last is within \(7/2\) because index changes have length at most one. Every anchor needed to realize the traversed \(Y\)-sites is within \(9/2\) of \(b\), hence strictly inside the full lattice patch in (1). So the stopped ray is an **actual embedded path** avoiding the cycle. Its last physical vertex lies farther than two from \(b\), outside the cycle's bounded disk. A Jordan curve cannot be escaped this way. No chord of (2) exists by its abstract adjacency, so there is also no graph edge in its interior. Consequently (2) is a true bounded Jordan face of the finite selected graph.

## 3. The interior of the patch forces the index one lattice

In the selected graph consider the union of the closed Jordan faces (2) whose indices are in the single coset \(a+L\) and within \(\overline B_{11}(c)\). This union is closed, and is relatively open in \(B_8(c)\). In the interior of a face this is immediate. On an edge or at a marker, every abstract incident elementary face has index within \(3/2\) of that point: the edge is inside one incident marker tile and its anchor differs from either corresponding face index by at most \(|u|\) or \(|w|\). At a selected site \(Y_d=d+p_0\), its incident face indices \(d-u,d-w,d-u-w\) are within \(5/2\) of the point. Thus if the point lies in \(B_8(c)\), all incident faces are among the genuine ones already proved in the radius-11 list. Their Jordan disks glue along the edge or cyclically at the vertex to cover a neighborhood, exactly as in the full lattice proof. This uses the combinatorial incident faces, not a claim that the original tiles at these sites are trivalent.

The union meets \(B_8(c)\) at \(X_a\), since \(|a-c|\le9/2\) and its marker is within \(1/2\). Therefore the union covers all of \(B_8(c)\) by connectedness. If \(L\ne\Lambda\), take another coset of \(L\) in \(\Lambda\), and reduce any of its representatives into the centered fundamental parallelogram of \(L\) about \(a\). This gives a lattice point in that coset at distance at most \((|u|+|w|)/2\le1\) from \(a\). Its marker is present and is within distance six of \(c\). It cannot be inside a true face of the selected graph and cannot lie on the boundary of a face of a different coset. This contradicts coverage of \(B_8(c)\), so \(L=\Lambda\).

The arithmetic contradiction is unchanged: the far edge has opposite relative slots, hence \(y\equiv -x\pmod\Lambda\), and exact matching with the near anchor shift gives \(2(y-x)\in\Lambda\). Therefore \(4p_0\equiv4x\equiv0\pmod\Lambda\). In the basis \(u,w\), the zero-interior triangle condition gives \(p_0=-\alpha u-\beta w\) with \(\alpha,\beta>0\), \(\alpha+\beta<1\). For quarter-integers the only three possibilities each make one of \(-p_0,-p_1,-p_2\) a nontrivial midpoint of the other exposed marks, as detailed in the full lattice proof. This contradicts central symmetry and exposure.

The only external obstruction used is [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3#Thmtheorem1.3), through the topological residual theorem. The radius 16 is a safe absolute bound from this finite patch proof; no optimization or claim for approximate lattice positions is intended.
