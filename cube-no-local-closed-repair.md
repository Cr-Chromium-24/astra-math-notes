# The signed cube cannot be repaired by local closed color sets

This strengthens the exact [signed-cube realization](signed-cube-triple-core.md). It excludes disconnected local repairs preserving the remote color pieces, not merely a motion of distinguished junction points, a fixed local partition, or a first-order projection model. The obstruction is only to obtaining a **closed** unit-free cover by modifications near these eight sites. The same bounded patch already has a valid pointwise coloring. Neither a global six-color obstruction nor any complement extension is claimed.

## 1. A prescribed-two-root disk lemma

Let \(D\) be a topological closed disk, with \(\partial D\) divided into three closed arcs with distinct successive endpoints. Let \(A,B,C\) be closed subsets of \(D\) covering it, and suppose their traces on \(\partial D\) are exactly those three arcs, respectively. Thus each arc interior has only its own label and at each arc endpoint the two neighboring labels occur. Let \(A_0\) be the component of \(A\) containing its whole boundary arc, and similarly \(B_0\). Then
\[
A_0\cap B_0\cap C\ne\varnothing .
\tag{1}
\]
The pair of specified roots can be any two of the three; the third set need not contribute its root. Since no boundary point carries all three labels, the point in (1) is in the disk interior.

For a finite ordinary partition one can see this by tracing the interface of the two adjacent root components from their unique boundary seam until it meets the third label. The following proof avoids any finite-component or smooth-boundary hypothesis.

For a compact metric space \(K\) and \(z\in K\), let \(K_n(z)\) be the equivalence class under finite chains with steps \(<1/n\). Every chain class and its complement are relatively open, so \(K_n(z)\) is clopen in \(K\), hence compact. The classes are nested and their intersection is the connected component of \(z\): the intersection contains that component by clopenness. If the intersection were disconnected, write it as the union of two disjoint nonempty compact pieces. They have disjoint open neighborhoods at positive distance, and by nested compactness all sufficiently late classes lie entirely in the union of the neighborhoods. Their chains with steps \(<1/n\) cannot pass from one neighborhood to the other for large \(n\), yet each class contains both pieces. This contradiction makes the intersection connected, proving the claim.

Suppose (1) false. Pick any \(a\) on \(A\)'s boundary arc and \(b\) on \(B\)'s. Applied to the compact sets \(A,B\), the nested chain classes have intersections \(A_0,B_0\), so for some common \(n\) their compact clopen classes \(A_*,B_*\) satisfy \(A_*\cap B_*\cap C=\varnothing\). Otherwise nested compactness supplies a point in the supposedly empty intersection of the limits. Define
\[
C_*=C\cup(A\setminus A_*)\cup(B\setminus B_*).
\]
This is closed, the three new sets still cover the disk, and their triple intersection is empty because the two added sets cannot meet \(A_*\cap B_*\). Their original boundary traces are exactly unchanged: each connected boundary arc lay inside its root. This contradicts the elementary disk form of Sperner. To see the latter directly, use a homeomorphism from a triangle to the disk with corners at interior points of the three prescribed boundary arcs, cyclically. On each boundary side only the corresponding two labels occur. Choose at each vertex of a fine triangle triangulation a label present at its image in the closed cover. Sperner gives a tricolored small triangle; take refining triangulations of mesh tending to zero and use uniform continuity, compactness and closedness to obtain a common point of the three labels. This proves (1).

## 2. The local closed-repair statement and its witnesses

Use the signed cube coordinates \(x_b\), hexagons \(T_{b,i}\), six labels and edge signs from the realization note. Let \(Q=\bigcup_{b,i}T_{b,i}\), and \(L_c\subseteq Q\) be the old union of closed tiles carrying label \(c\). At each site denote its three incident labels by \(I_b\). There are radii \(R>r>0\) and perturbation tolerances such that the following cannot all hold:

1. A homeomorphism \(F\) is sufficiently uniformly close to the identity on \(Q\); a norm \(N\) is sufficiently uniformly close to Euclidean on the Euclidean unit circle and \(C^1\)-close in the three fixed direction neighborhoods of the nonlinear signed-cube lemma. The identity map and Euclidean norm are allowed.
2. Six relatively closed color sets \(L'_c\subseteq F(Q)\) cover \(F(Q)\), and have no same-label pair at \(N\)-distance one. The same conclusion applies to a cover on a larger domain upon restricting it to \(F(Q)\).
3. In original coordinates they retain exactly the old pieces outside the small repair disks: for every \(c\),
\[
F^{-1}(L'_c)\cap\bigl(Q\setminus\textstyle\bigcup_b B_r^{\mathrm{open}}(x_b)\bigr)
=L_c\cap\bigl(Q\setminus\textstyle\bigcup_b B_r^{\mathrm{open}}(x_b)\bigr).
\tag{2}
\]
Inside the small disks no regularity, topology, number of components or choice of palettes is assumed. Relative closedness is enough because the compared domain is compact.

We first identify fixed finite witnesses for the sites' complementary colors. For a missing label \(c=(j,1-p_j(b))\), where \(p_j(b)=\sum_{k\ne j}b_k\pmod2\), take a cube neighbor \(y\) of \(x_b\) in any direction \(i\ne j\). Its \(j\)-tile has label \(c\), because changing bit \(i\) flips \(p_j\). Write \(x=x_b\) and \(v=y-x\). At \(y\) the cone of its \(i\)-tile lies strictly in one of the open \(v\)-half-planes away from its origin. Indeed its fixed radial support position is one of \(\pm\epsilon v_i\), exposed strictly by the radial normal; along either inward edge, the inward radial projection is strictly positive, as the edge joins distinct vertices on the same Euclidean circle. All three corner cones have aperture \(<\pi\) and partition a neighborhood of \(y\). Each of the two other cones therefore has interior directions on both sides of the line \(v^\perp\): it has directions in the \(i\)-cone's half-plane near their common boundary ray, and it must include part of the opposite half-plane, since neither of the two cones alone can cover a half-plane of aperture \(\pi\). This applies to the \(j\)-tile.

Consequently we can choose two points \(s_-,s_+\) in the interior of that \(j\)-tile, close to \(y\) but different from it, with
\[
|s_- -x|<1<|s_+ -x|.
\]
Indeed for an interior cone direction \(d\), \(|y+td-x|^2-1=2t(v\cdot d)+t^2|d|^2\), whose strict sign for small positive \(t\) is that of \(v\cdot d\). The whole segment \([s_-,s_+]\) lies inside that convex tile's interior and is a positive distance from every site (different stars are separated; \(y\) is a boundary point). Choose one such segment for each missing label at each site.

Now take \(R>0\) small enough that the closed disks \(D_b=\overline B_R(x_b)\) are disjoint, lie in the original three-sector neighborhood of the corresponding site, and miss all the fixed complementary witness segments. Decrease \(R\) so the opposite strict inequalities at the endpoints of each witness segment persist uniformly for all test centers in \(D_b\) in Euclidean distance. This is possible by the finite list and strict original inequalities. By decreasing the norm and spatial perturbation tolerances, the inequalities also persist as
\[
N(F(s_-)-F(z))<1<N(F(s_+)-F(z))
\qquad(z\in D_b).
\tag{3}
\]
For example uniform displacement of \(F\) adds at most twice its bound to each Euclidean difference, and uniform norm closeness on the Euclidean sphere gives an error bounded by that closeness times the Euclidean length; all lengths here remain uniformly bounded. The homeomorphic image of the witness segment remains connected and is colored throughout by \(c\) by (2), provided \(r<R\). Therefore (3) forces **absence** of \(c\) at every point of \(F(D_b)\) in any purported unit-free cover. This excludes all three missing labels at each site, even if they were freely allowed in the local repair.

For each incidence \((b,i)\), choose also a root witness \(a_{b,i}\) in the interior of its original angular sector on \(\partial D_b\). It lies in the interior of the actual tile and is distinct from \(x_b\). If \(x_d\) is the neighbor in direction \(i\) (either orientation), the old closed same-label comparison between \(a_{b,i}\) and \(x_d\) is strictly of sign \(\sigma_{bd}\), because the only unit realization in that product is the two sites. Thus we may choose \(r<R\) sufficiently small, and decrease the perturbation tolerances, so uniformly
\[
\sigma_{bd}\big[N(F(a_{b,i})-F(z))-1\big]>0
\qquad (z\in B_r(x_d))
\tag{4}
\]
for all directed incidences. Again this only uses finitely many fixed witnesses and their positive strict margins. Make \(r\) and the displacement tolerance small enough that each possible physical point in \(F(B_r(x_b))\) is sufficiently near \(x_b\) for the robust nonlinear signed-cube lemma.

## 3. Choose the two roots consistently across all cube edges

In the preimage disk \(D_b\), the three closed sets of labels in \(I_b\) cover by the complement exclusion. On the boundary they have exactly the three old closed sectors' three successive arcs by (2). In the outer annulus \(D_b\setminus B_r^{\mathrm{open}}(x_b)\) the old label pieces have no tricolor point: in this disk they are exactly the three cones, intersecting all together only at \(x_b\).

Use the directed Hamiltonian cycle of the cube from the realization note. At each site designate the label corresponding to its **outgoing** edge on this cycle as optional. Apply the disk lemma to the other two labels' root components, treating the optional label as \(C\) there. We obtain \(p_b\in B_r^{\mathrm{open}}(x_b)\) in all three local labels, and in the respective root components for each of the two nonoptional labels. The location in the small disk follows from the absence of tricolor points in the unchanged annulus, not merely from the interior statement of the disk lemma. Each such chosen root is connected to its witness on \(\partial D_b\), since that witness lies on the entire boundary arc defining the root.

For each cube edge \(bd\), either it is not used by the cycle (its label is nonoptional at both endpoints) or it is used in exactly one outgoing orientation (nonoptional at the other endpoint). Thus its common label has at least one root endpoint, say \(p_b\). Hold \(F(p_d)\) fixed. The function \(z\mapsto N(F(z)-F(p_d))-1\) is continuous and nonzero throughout that label's root component in \(D_b\) by the assumed closed-cover unit avoidance. It has constant sign there by connectedness, and its strict sign at \(a_{b,i}\) is fixed by (4). Thus the selected physical vertex pair has the original strict sign:
\[
\sigma_{bd}\big[N(F(p_b)-F(p_d))-1\big]>0 .
\]
The same conclusion holds if the root endpoint is \(d\). All twelve comparisons therefore attain their prescribed strict signs simultaneously for nearby vertex positions and the nearby norm. This contradicts the robust nonlinear signed-cube lemma, proving the claimed no-local-closed-repair theorem.

This obstruction makes no assertion about deformations that modify the fixed witness pieces as well, color changes extending outside the eight small disks, or how the partial cube patch may or may not sit in an actual global tiling. In particular, extraction of a signed cube from a hypothetical full six-color map has not been proved.

## Context and status

For the map-type setting and the distinction from point colorings, see [Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*](https://arxiv.org/abs/2502.01958). Their local recoloring and map-type exclusions concern different hypotheses; the statement here fixes the remote pieces of one explicitly colored bounded patch and asks for a cover by closed, exactly unit-free classes.

AI-assisted research and independent cross-checks with GPT‑6.2 Astra; not peer reviewed. \(\chi(\mathbb R^2)\in\{6,7\}\) is not decided here.
