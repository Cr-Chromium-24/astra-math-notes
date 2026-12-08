# A nonlattice six-color obstruction from three diametric directions

This is a global exclusion for a geometric subfamily, not for all regular maps or all common hulls. The tile shapes and their anchors need not be congruent, lattice-indexed or periodic.

## Statement

Consider a locally finite plane tiling by bounded closed Jordan tiles \(T_i=a_i+K_i\), with disjoint interiors and the usual ordinary seam structure: regular two-sided \(C^1\) open seams, finitely many seams in each compact set, and at each junction \(d\ge3\) distinct actual tile sectors with nonzero one-sided seam tangents. All tiles have the same relative convex hull \(\operatorname{conv}K_i=P\), where \(P=-P\) is centrally symmetric, full-dimensional, and \(\operatorname{diam}P=1\). Color tile interiors with uniform labels; a proper labeling has no same-label interior unit pair.

The only diametric projective directions of \(P\) are assumed to be those of
\[
u_1=(1,0),\qquad u_2=(-t,s),\qquad u_3=(-t,-s),\qquad s=\sqrt{1-t^2},\quad 1/2\le t<1,
\tag{1}
\]
after a rigid change of coordinates. A diametric projective direction means a line parallel to a length-one segment of \(P\). If \(t>1/2\), assume also
\[
P\subseteq\{(X,Y):|Y|\le s/2\}.
\tag{2}
\]
There is no additional support-face assumption when \(t=1/2\).

**Theorem.** Under these assumptions there is no proper labeling by six or fewer colors. In particular for every \(t\in[1/2,1)\) this excludes the centrally symmetric hexagonal hull
\[
P_0=\operatorname{conv}\{\pm u_1/2,\pm u_2/2,\pm u_3/2\}.
\]
The actual tiles need not be convex, and may have seams containing unit-circle arcs.

## 1. Residual contacts force opposite triple orientations

Use the [common-hull rigidity](common-hull-higher-valence-no-six.md) and [residual stress theorem](residual-trivalent-stress.md), with the same regularity and relative-hull assumptions. They give two facts in a hypothetical six-label map:

1. No physical point belongs to closed tiles of four distinct labels.
2. In each fixed closed disk of radius \(R>3\) a nonzero, finite, nonnegative signed equilibrium contact stress exists whose far edges have only trichromatic trivalent endpoints. Its support has balanced near/far mass on each projective direction, and vanishing net force at every supported site.

Recall that a same-label open tile product has either only distances \(<1\) (near) or only distances \(>1\) (far), by connectedness and properness, with the weak inequality on its closure. A unit pair there is a signed contact. For a near comparison with anchor displacement \(a\), convexification gives \(a+P-P=a+2P\subseteq\overline B_1(0)\). Since \(P=-P\) and \(\operatorname{diam}P=1\), its circumradius is \(1/2\), and some diametric pair is \(\pm q\) with \(|q|=1/2\). Thus \(|a\pm2q|\le1\). Squaring and adding yields \(a=0\). So any near contact is within one actual tile (anchors are distinct for distinct tiles by common-hull anchor uniqueness). Its signed unit direction is a diametric direction, and a length-one segment in a disk of radius \(1/2\) must join antipodes. It follows in particular that \(\pm u_i/2\in P\) for all three prescribed directions.

Angular balance implies every used far direction matches a near direction, so the only possible lines in the finite stress are those in (1). If this line is represented by a directed unit vector \(v\), the near relative endpoints are \((-v/2,+v/2)\). Exact central common-hull matching reverses them in every far comparison in direction \(v\), to \((+v/2,-v/2)\). Explicitly the signed forces are \(+v,-v\) at the near endpoints and \(-v,+v\) at the far endpoints. Thus, at **any** support incidence, a force vector \(f\) at site \(x\) uses the unique relative slot \(-f/2\), and its tile anchor is \(x+f/2\).

At a trivalent site a single projective line cannot supply both opposite force orientations: their two anchored hulls would lie in radius-\(1/2\) disks centered at \(x\pm v/2\), meeting only at \(x\), whereas any two of the three actual incident tiles share an initial seam arc. Therefore one or two force lines cannot balance there. Every supported trivalent site uses all three directions, exactly one relative slot for each line. The relation \(2t u_1+u_2+u_3=0\) is positive and is the only linear dependence up to scale. Consequently the three force orientations at the site are either \((u_1,u_2,u_3)\) or \((-u_1,-u_2,-u_3)\); this conclusion does not require all edges at that site to carry the same sign, or a bound on the number of edges per slot.

There is at least one far edge since the stress is nonzero and the near/far masses balance. It has a trichromatic trivalent endpoint by the residual theorem, so all three force lines are present there, in particular the \(u_1\) line. Balance on that projective line yields a far edge in the \(u_1\) line itself, both endpoints of it again trichromatic triples. The per-line balance is the angular test against smooth even functions selecting each distinct line in the finite support. Equivalently, in this three-line case one can test affine spatial fields (with a smooth cutoff outside the disk) and use linear independence of the three rank-one symmetric matrices \(u_i u_i^{\mathsf T}\). Orient the selected far edge \(x\to y=x+u_1\). Its endpoint forces are \(-u_1,+u_1\), hence all three tile anchors at \(x\) are \(x-u_i/2\), and at \(y\) are \(y+u_i/2\).

Their trichromatic palettes have exactly one common label, the realizing far label. Indeed any other shared label would give some same-label tile product through the same physical unit pair. A far comparison in this matched direction must use the same exact relative slots, hence the same two anchors and the same tiles; this is not another label. A near comparison would use the opposite slots at the trivalent endpoints, impossible by the tangent disks argument above (also a near comparison requires equal anchors here). This proves that the two other labels at \(x\) and the two other labels at \(y\) are all distinct.

## 2. Exposed marks give a midpoint or force a crossing

All six points \(\pm u_i/2\) are exposed by their own radial normals: their norm is \(1/2\) and all other points of \(P\) lie in the radius-\(1/2\) closed disk. Therefore every actual \(K_i\) contains all these points. This holds for any compact set with convex hull \(P\): the exposing linear functional attains its maximum on that set, and the maximizer in \(P\) is unique. No assumption that a tile contains a whole diameter segment is used.

If \(t=1/2\), let \(m=(x+y)/2\). For each other \(x\)-tile of anchor \(x-u_j/2\), \(j=2,3\), the relative coordinate of \(m\) is \((u_1+u_j)/2=-u_k/2\), where \(k\) is the other one of \(2,3\). This is a mandatory exposed mark. At each other \(y\)-tile of anchor \(y+u_j/2\) the relative coordinate is \(-(u_1+u_j)/2=u_k/2\). Thus \(m\) lies in the four actual closed tiles of the four distinct labels found in Section 1, contradicting the palette bound. There is no inference that any such mark is in a tile interior.

Now suppose \(t>1/2\), with the strip assumption (2), and translate \(x\) to the origin. At \(x\) take the tile of anchor \(-u_3/2=(t/2,s/2)\); at \(y\) take the tile of anchor \(u_1+u_2/2=(1-t/2,s/2)\). Both physical hulls lie in the closed upper half-plane. Their bottom face intervals on the horizontal axis, in axial coordinate, are respectively
\[
[0,t],\qquad [1-t,1].
\]
Indeed the two relative marks \(u_3/2=(-t/2,-s/2)\) and \(-u_2/2=(t/2,-s/2)\) give the endpoints. No other horizontal extent is possible at that supporting height inside the radius-\(1/2\) disk. All four endpoints belong to the two actual closed tiles as appropriate, by exposure, though the whole face need not belong to either tile. Their interiors lie in the open half-plane, and the four mark positions strictly alternate: \(0<1-t<t<1\).

Each actual Jordan tile has a simple arc joining its two marked boundary points with all other arc points inside its own open interior (use a Jordan disk chart). Two such arcs in the same upper half-plane between the alternating pairs must cross: join the first arc to its boundary interval \([0,t]\) on the axis to make a Jordan curve. The second arc starts at the interior boundary point \(1-t\), with its adjacent open-half-plane points on the bounded side of that curve, and ends at \(1\) on the unbounded side. Away from its endpoints it cannot meet the axis, so it must cross the first arc in the open half-plane. This contradicts disjoint actual tile interiors, regardless of their seam shapes elsewhere.

## 3. Scope relative to map-type restrictions

The conclusion here uses extra exact relative-hull and direction assumptions, not any general assertion about arbitrary Jordan maps. Its seam/vertex assumptions differ from those in [Sokolov--Voronov, arXiv:2502.01958v1, Thm. 1](https://arxiv.org/html/2502.01958v1#S3), which imposes finite intersection of each seam with each unit circle and excludes high-degree trichromatic junctions. Neither hypothesis is made here; repeated labels across a seam also need not be ruled out, and closed palette memberships are used without requiring a boundary assignment. The proof uses the independent normed closed-cover input in [Voronov, arXiv:2304.10163v3, Thm. 1.3](https://arxiv.org/html/2304.10163v3), through the residual theorem, not the map-type theorem's coloring obstruction.

The unit-arc allowance is nonvacuous geometrically. For example start with the ordinary translate tiling by \(P_0\) and choose a compact subpatch of a sloped seam strictly away from its endpoints and midpoint, disjoint from its centrally inverted patch modulo the tiling lattice. Make a sufficiently small smooth outward bump there that is exactly a unit-circle arc on a subinterval, and add its opposite bump using central inversion and lattice periodization. This can be realized by a small odd periodic plane diffeomorphism supported in disjoint chosen subpatch neighborhoods: in local tangent/normal coordinates the prescribed seam graph on the subinterval is the unit sagitta \(1-\sqrt{1-\xi^2}\), joined to zero by a smooth cutoff. Shrink the patch and deformation so every tile stays in its own radius-\(1/2\) circumdisk, strictly inside that disk on the modified subpatches; the six old vertices remain fixed. The relative hull is then centrally symmetric, has diameter one with exactly the same three diametric lines, and for \(t>1/2\) retains (2), since the changed sloped patches lie strictly within the strip. The resulting seam really does contain a unit-circle arc. This example concerns the geometric class, not a proper six-label assignment. No lattice relation is part of the theorem.

AI-assisted research and independent cross-checks with GPT‑6.2 Astra; not peer reviewed. The unrestricted Euclidean plane problem is not decided here.
