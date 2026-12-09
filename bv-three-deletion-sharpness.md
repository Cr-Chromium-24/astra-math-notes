# Sharpness of two-label deletion for arbitrary finite palettes

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed. The [deletion-two theorem](bv-two-deletion-connectivity.md) holds for every saturated finite weak BV palette. Deleting three can disconnect the actual interior-unit graph. Below is an explicit whole-plane countermodel (first with a square grid, then with 10 colors). It is **not** a six-color model and leaves that smaller palette question open.

## 1. A separating three-color annulus

Put \(r=1/100\), \(R_-=1-r=99/100\), \(R_+=1+r=101/100\), and take the open annulus \(R_-<|z-x|<R_+\) about a center \(x\). Split it into nine open sectors of angle \(2\pi/9=40^\circ\); give the sector of index \(k\) the deleted label \(k\bmod 3\). The radial boundaries are null and may be assigned arbitrarily. Each sector is an open rectifiable Jordan domain.

There is no interior unit pair of any one deleted label. In one sector an upper bound for any distance is
\[
     2r+2R_+\sin(\pi/9)
       <\frac1{50}+\frac{101}{50}\cdot\frac7{20}<1,
\]
using \(\sin s\le s\) and \(\pi/9<7/20\). In two distinct sectors of one label the principal angular separation is at least \(4\pi/9=80^\circ\). The squared-distance formula gives the lower bound \(2R_-\sin(2\pi/9)\) on their distance. Since \(2\pi/9>\pi/5\), both angles are below \(\pi/2\), and \(\sin(\pi/5)=\sqrt{(5-\sqrt5)/8}>\sqrt{11/32}>11/20\), this lower bound is strictly greater than \(1\).

Make the central disk \(U=B(x,r)\) one actual open domain of a *surviving* color. Fill the two other surviving regions \(r<|z-x|<R_-\) and \(|z-x|>R_+\) by restrictions of a proper base tiling using no deleted colors. For any \(p\in U\) and interior point \(q\) in a surviving base region, \(|p-q|<1\) in the inner region and \(|p-q|>1\) in the outer region, by the strict triangle or reverse triangle inequality. In particular no interior edge survives from \(U\) to any other surviving carrier. Since the annulus has positive width, this is not isolation of a single null point or an assignment of boundary labels.

## 2. Square-grid implementation and clipping verification

Take \(x=0\) at a grid vertex, square side \(1/10\), and label a base square with its two integer indices modulo 12 (144 surviving labels). Its interior diameter is less than \(\sqrt2/10\); distinct squares of the same label have boundary distance at least \(11/10\) in one coordinate. Give \(U\) one fresh surviving label.

None of the three circles of radii \(r,R_-,R_+\) is tangent to a grid line: a tangency radius would be an integral multiple of \(1/10\). None contains a grid vertex, because squared norms of grid vertices belong to \((1/100)\mathbb Z\), whereas the three squared radii are \(1/10000,9801/10000,10201/10000\). Restrict each open square to the two surviving radial regions and take each nonempty connected piece as a domain.

For a full justification of the Jordan claim, the following argument also works for a convex polygon \(P\) with \(x\notin P^\circ\) and with the circles meeting sides transversely and missing all vertices. For either clipped set
\[
       O=P^\circ\cap\{r<|z-x|<R_-\},\qquad
       O=P^\circ\cap\{|z-x|>R_+\},
\]
its boundary consists of finitely many line pieces and circular arcs. At a transverse side-circle crossing, the local open set is the intersection of two open sides, so one line piece and one arc meet there and no branch occurs. An original polygon vertex on the boundary contributes its two adjoining sides; it is never on a circle. The circles have different radii, hence do not cross one another. Thus the boundary is a finite disjoint family of Jordan curves (with the usual interpretation when there is no clipped boundary component); there are no tangential point junctions. The complement is connected: it is the union of the outside of \(P^\circ\) and the radial obstacles, and each radial obstacle meets the outside of \(P^\circ\). For a closed inner disk this uses \(x\notin P^\circ\), and for an outer obstacle it follows from unboundedness. A component of \(O\) cannot have two boundary curves because an inner curve would surround a bounded component of the complement. Each nonempty connected piece is therefore one open rectifiable Jordan domain. In particular this applies to every grid square, since \(x\) is never inside one. Open interiors of all clipped pieces, the annulus sectors, and \(U\) are disjoint and cover up to planar null sets.

Each piece stays inside its original square, preserving properness exactly. The sums of full boundary lengths in bounded windows are finite by local finiteness of the grid and the finitely many cuts. Same-label pieces of different squares are strictly separated; distinct pieces of one square are separated by the deleted radial region or belong to different disjoint boundary cycles, so share no positive boundary length. Each piece is indecomposable (connected open with finite perimeter), and exact additivity of perimeter for these separated pieces makes them exactly the actual carriers. The three annular labels also have separated carriers, and \(U\) is its own actual carrier. Thus the example is in the saturated Jordan normal form, not an arbitrary over-refinement of a single color.

## 3. Ten-color implementation

The large square palette can instead be replaced by a standard seven-color triangular-lattice hexagonal tiling, retaining all the above conclusions. For completeness let its lattice centers be
\[
 \ell_{a,b}=a(\sqrt3/2,0)+b(\sqrt3/4,3/4),\qquad a,b\in\mathbb Z,
\]
and use their open Voronoi hexagons, of circumradius \(1/2\), with label \(a+3b\bmod7\). The center lattice is equilateral of side \(\sqrt3/2\); its perpendicular bisectors to its six nearest neighbors bound a regular hexagon of inradius \(\sqrt3/4\) and circumradius \(1/2\). Other lattice centers are at distance at least \(3/2\), hence do not cut this hexagon. Distinct same-label centers have squared distance at least \((3/4)7\): for \(a+3b\equiv0\pmod7\), the positive lattice norm \(a^2+ab+b^2\) is at least seven. If \(|b|\ge3\) use \((a+b/2)^2+3b^2/4\) and integrality; \(b=0,\pm1,\pm2\) follow by taking the nearest allowed \(a\) to \(-b/2\) in the residue \(-3b\bmod7\). The closest cases give \(b=1,a=-3\) and \(b=2,a=1\), both norm seven; negative \(b\) is symmetric. Thus distinct same-label hexagons are strictly farther than one, since \(\sqrt{21}/2-1>1\). Within one open hexagon there is no unit pair: its closure has diameter exactly one, which cannot be attained by two interior points.

Take \(x=(\sqrt3/4,1/4)\), a vertex incident to the hexagons of centers \(\ell_{0,0},\ell_{1,0},\ell_{0,1}\). All tiling vertices have coordinates in \((\sqrt3/4)\mathbb Z\times(1/4)\mathbb Z\), so their squared distances from \(x\) belong to \((1/16)\mathbb Z\). The unit normals of side lines are of type \((\pm1,0)\) or \((\pm1/2,\pm\sqrt3/2)\); taking scalar products with vertex coordinate differences shows that squared distances from \(x\) to these lines belong to \((3/64)\mathbb Z\). None of the three squared radii is in either set. Therefore the same no-tangency, no-vertex clipping proof applies, and \(x\) is in no original open hexagon. No side line not through \(x\) is within \(r\) of \(x\), since its distance is at least \(\sqrt3/8\). Hence only the three incident hexagons approach \(U\), and we can assign \(U\) one of the four surviving labels not incident at \(x\). It remains a separate actual carrier; using that existing label is proper by the radial distance inequalities, and creates no shared same-label interface at \(U\).

This produces ten colors in total (seven base labels and three annular labels), countably many actual open rectifiable Jordan domains, exact proper interiors, and locally summable perimeters. Deleting the three annular labels leaves the isolated \(U\) and other graph vertices elsewhere. No part of this construction rules on whether deleting three labels can disconnect a hypothetical **six**-color saturated weak BV partition.
