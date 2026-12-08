# Equilateral lifts rule out four-way palette locks at a two-diagonal resonance

This is an obstruction at a **genuine two-diagonal resonance**, distinct from the earlier splitting argument for one active diagonal. No cut of the tiling is used; the contradiction is between two translated local seam germs.

## Statement

Let the translates \(K+\lambda\), \(\lambda\in\Lambda\), of a bounded Jordan tile closure form a regular quadrivalent lattice tiling as in [the one-diagonal note](monoresonant-quadrivalent-surgery.md): all junctions have four actual incident tiles, all remaining boundary points are on two-sided regular \(C^1\) seams, junctions are locally finite, and the seams have nonzero one-sided tangents. There is one orbit of junctions. In relative coordinates centered at the middle of the parallelogram corner scaffold, its four corners are \(a,b,-a,-b\). Assume:

1. \(4|a|>1\) and \(4|b|>1\). More generally it suffices that each of the two diagonal pairs of tiles touching at a junction contains interior points at distance greater than 1.
2. The lattice has at most two projective Euclidean unit directions (or at most two **admissible** ones: those for which opposite corners are the unique projection extrema of \(K\)).
3. For each such admissible oriented unit vector \(v\), both \(R_{60}v\) and \(R_{-60}v\) are nonzero modulo \(\Lambda\), and
   \[
   R_{60}v\equiv R_{-60}v \pmod\Lambda .
   \tag{1}
   \]
   Here \(R_\alpha\) is the counterclockwise rotation through \(\alpha\) degrees. Negating \(v\) leaves this condition unchanged.

Then the tiling admits no proper assignment of six colors to its tile interiors. Colors may be aperiodic, and literal unit-circle arcs in seams are allowed. In particular, the conclusion holds for **all** regular quadrivalent Jordan translate tiles with the indicated rectangular corner scaffold on each of the rectangular lattices
\[
\Lambda_L=\frac{1}{\sqrt L}\bigl(\sqrt3\,\mathbb Z\times\mathbb Z\bigr),
\qquad L=7,13 .
\tag{2}
\]
Here the scaffold is the rectangle with side vectors \(u=(\sqrt3,0)/\sqrt L\), \(w=(0,1)/\sqrt L\); another parallelogram basis on the same lattice need not satisfy the span condition. Both opposite corner diagonals are geometrically active for the actual rectangles at these two resonances, and remain active in examples with curvilinear seams containing unit-circle arcs.

## 1. Why a hypothetical coloring has a lattice palette lock

The local closed-cover stress, deduced from [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3), balances signed forces and near/far angular mass in any fixed closed disk of radius greater than three. A near sign means the full closed equal-label tile product has only distances \(\le1\), a far sign only distances \(\ge1\). The sign is strict on the open tile product. Both are possible on the same geometric unit edge through different tile pairs; call that edge a **lock**.

Here are the inputs from the quadrivalent and later [matched endpoint notes](monoresonant-quadrivalent-surgery.md), with no arithmetic parity assumption needed for these particular inputs. In a matched direction \(v\), orient both contacts the same way and write
\[
v=t+q-p=t'+q'-p' .
\]
Near relative endpoints \(p,q\) are respectively unique projection minimum and maximum on \(K\). By separate and simultaneous substitutions in the two products, all four displacements
\[
v,\quad v+(p'-q),\quad v+(p-q'),\quad v+(p'-q)+(p-q')
\]
are unit. If both differences are nonzero, the squared equations make them orthogonal and the fourth vector equals \(-v\), giving \(t'=-t\). This contradicts equality of the distance ranges at \(t,-t\), since \(K-K\) is symmetric. For example if only \(p-q'\ne0\), the alternate unit displacement uses near endpoints \(q',q\) and far endpoints \(q,p\). A mismatch at a smooth relative point is impossible: the original far and alternate near directions must both be normal to the same relative tangent, so the new displacement is \(v\) (no mismatch) or \(-v\) (the unchanged maximum or minimum is then an extremum of both opposite projections, impossible). Applying this to the original and alternate contacts forces both mismatched relative points \(p,q'\) to be corners. The unchanged \(q\) must also be a corner, because it is the same maximum in both near directions and at a smooth point those unit normals would again be collinear. The two near contacts then have opposite corner extrema in the symmetric corner scaffold, so \(p=q'\), a contradiction. The other single mismatch is symmetric. Thus in every matched direction the far endpoint pair exactly reverses the near pair.

If a lock had a smooth endpoint, its far relative coordinate would equal the opposite near coordinate, so the other physical endpoint would be its lattice translate and also smooth. Two smooth endpoints both have a nontrivial common trace of their near and far endpoint tiles. Both signs would force every cross-distance between the two traces to be 1, impossible. (The two tiles at either end must differ, since otherwise fixing the other endpoint puts a whole open tile on a circle.) Hence all locks are between junctions. At other points smooth stress is transmitted only along the local normal through two opposite unit neighbors with the same sign, as in [the finite-chain argument of Section 3](curvilinear-lattice-hexagons.md#3-a-trivalent-branch-supported-in-all-three-of-its-tiles). The same sign continuation proof is valid here because a double sign is absent at any regular point. Straight chains in a bounded disk end at the finite set of junctions, and their endpoints determine the chain, so the stress is finite. Opposite near steps cannot pass through a two-tile seam point: both supporting unit disks, externally tangent there, would have to contain its nontrivial common trace. All supported near edges therefore join junctions. Every supported far contact has a matching near direction, and by reversal has the same two relative corner positions swapped. Thus the support directions are lattice unit vectors through unique opposite corner extrema.

For at most two projective directions, any nonzero net weight (far weight minus near weight on a geometric edge) would have to continue along its straight line: independent direction components cannot cancel, and on each line only the two opposite unit neighbors can carry force at a vertex. A finite support cannot have such a nonzero continuation, by taking an endpoint on the line. All net weights vanish. Nonzero supported mass thus forces a lock between two lattice junctions \(x,y=x+v\).

At this lock the two diagonal near/far tile pairs exchange two colors \(A,B\) between \(x\) and \(y\), and those colors are different. If they coincided, the tiles using the same relative corner at both ends would have anchors differing by \(v\), with equal label; the same relative interior point would give an interior unit pair. Any other overlap of the endpoint palettes is impossible, since an equal-label tile pair at endpoints gives a closure unit contact and its sign must select the corresponding opposite corner pair. In particular, neither of the other two slots at \(x\) or \(y\) has color \(A\) or \(B\), and the other colors at one site are disjoint from the other colors at the other site.

The two remaining slots at either site are themselves diagonally opposite. Condition 1 forces them to have distinct colors: their closures touch (distance approaching zero from interiors), whereas choosing the two extreme opposite corners in the product shows maximum at least \(4|a|\) or \(4|b|\) (the tile centers differ by twice the relative corner, and the selected relative endpoints differ by another twice). If both tiles had the same color, connectedness of the open product would then yield distance 1. Consequently the endpoint palettes \(P_x,P_y\) both contain four colors, with \(P_x\cap P_y=\{A,B\}\). Since there are six colors in all, their two complementary pairs \(Q_x,Q_y\) are disjoint.

## 2. Crossing circles force differently oriented seams in the same lattice coset

For any point \(x\), let \(P_x\) be the set of labels of tiles whose closures contain \(x\). At any interior point \(z\) of a tile on the unit circle about \(x\), the tile's label must lie outside \(P_x\). For if it were also the label of a tile with \(x\) in its closure, take interior \(x_n\) of that tile tending to \(x\); then \(z+x_n-x\) belongs to the open tile of \(z\) for all large \(n\), and is exactly unit from \(x_n\). This excludes the label independent of any boundary assignment.

The two unit circles of the lock at \(x,y=x+v\) meet at the equilateral points \(z_\pm=x+R_{\pm60}v\). By (1), these are regular seam points if they are boundary points: neither lies in the junction coset. They cannot be interior points, because a label there would need to be in the two disjoint complements \(Q_x,Q_y\). At either \(z_\pm\) the two circles have different tangent lines. At least one circle is transversal to the regular \(C^1\) seam through that point, and consequently has nearby interior points in **both** of the seam's two incident tiles. Both side labels therefore lie in the complementary pair for that transversal circle. Thus no nearby point of the other circle can be interior to either tile, because its own allowed pair is disjoint. The entire local subarc of that other circle lies on the seam. A regular seam containing such a subarc through the point agrees with it as a germ (use a local graph or interval coordinate). Hence the seam germ at \(z_\pm\) is an actual unit-circle germ with curvature center either \(x\) or \(y\).

The two possible center offsets from \(z_+\), and those from \(z_-\), are respectively
\[
\{-R_{60}v,\ R_{-60}v\},\qquad
\{-R_{-60}v,\ R_{60}v\}.
\tag{3}
\]
For example \(y-z_+=v-R_{60}v=R_{-60}v\). The sets in (3) are disjoint; this uses the orientation of the circle center, not just its tangent line. The seam germs at \(z_+,z_-\) must be lattice translates of one another by (1), so their curvature-center offsets must be equal. This contradicts (3).

## 3. Two exact resonances and curve robustness

In the basis \(u=(\sqrt3,0)/\sqrt L,w=(0,1)/\sqrt L\), the lattice unit equation is \(3m^2+n^2=L\). For \(L=7\) its solutions are \((\pm1,\pm2)\), and for \(L=13\) they are \((\pm2,\pm1)\), with signs independent. Thus there are exactly two projective directions in both cases, both oblique. For \(v=mu+nw\), the two rotated points have basis coordinates
\[
R_{60}v=\Bigl(\frac{m-n}{2},\frac{3m+n}{2}\Bigr),\qquad
R_{-60}v=\Bigl(\frac{m+n}{2},\frac{-3m+n}{2}\Bigr).
\]
Both coordinate pairs are congruent to \((1/2,1/2)\) modulo integer coordinates when \(m,n\) have opposite parities, as here. Neither is the junction coset. The rectangle scaffold diagonal has length \(2/\sqrt L\), so its opposite corner vectors have length \(1/\sqrt L\) and \(4|a|=4|b|=4/\sqrt L>1\) in (2).

For the straight rectangle \(K\) with sides \(u,w\), take a direction \(v=mu+nw\) with \(m>0,n\ne0\) among the above solutions. Its near and far shifts can be \(t=(m-1)u+(n-\operatorname{sgn}n)w\) and \(t'=(m+1)u+(n+\operatorname{sgn}n)w\). Indeed \(K-K\) has coordinate extents \([-1,1]\) in both axes in this basis. In the near product the maximum absolute coordinate values after shifting are \(m,|n|\) (including the case of a zero shift in one coordinate); in the far product their minima are the same. Thus the near maximum and the far minimum are exactly 1, and all their unit contacts have both endpoints in the corners. The two sign choices of \(n\) select different corner diagonals. This concerns geometric availability of both signs, not an assumption that some proper coloring actually realizes them.

There are genuinely curvilinear examples with the same availability. Choose a small regular seam patch away from all corners and extend a local normal displacement smoothly and periodically, e.g. use \(1-\sqrt{1-t^2}\) on a smaller patch in orthonormal tangent coordinate \(t\) and cut it off smoothly. The periodized displacement is \(C^1\)-small for sufficiently small patches, so gives an ambient periodic diffeomorphism fixing the corners and inserting an exact unit-circle subarc. All newly moved relative endpoints are contained in fixed small corner-disjoint neighborhoods, where the old near/far products for the displayed finitely many shifts have strict gaps whenever either point is there: their contacts were corner-only. Thus for small enough displacements the stated near/far inequalities survive by compactness, and the corner contacts themselves are unchanged. The lattice, the two resonances, and the true four-way junctions are preserved.

## Scope

This is a separate obstruction for some resonant cases with both diagonals active. The old line-equilibrium argument had forced locks there but did not prohibit them. Here the actual curvature centers of two forced seam germs are inconsistent across a lattice orbit. When a lock does not have two four-color palettes, its complementary pairs need not be disjoint; when the equilateral points do not share a regular lattice orbit, their forced seam germs need not agree. Those are exact limitations of this argument. Unlike simply forbidding circular arcs, the result allows all regular seam shapes with the specified rectangular scaffolds.

---

AI-assisted research note, 8 December 2026. The proof has been independently cross-checked but not peer reviewed.
