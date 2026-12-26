# A clean-seam lens module: hole-free vertical strips wider than 3.65 inside a connected six-colored domain

> Working manuscript developed with GPT-6.2 Astra Ultra; two independent internal mathematical reviews passed in the stated scope. Not externally peer reviewed. The Hadwiger–Nelson six-colorability question remains open.

Frozen 26 December 2026. This is a positive geometric construction, not an obstruction. It does **not** six-color the plane. It replaces an arbitrary collection of nonadjacent vertical hole columns of the original Pritikin partial six-coloring by completely colored vertical seams, including all boundary points. Every chosen seam then lies inside a fully colored open strip of width greater than 3.65. The remaining holes are on unchosen columns only, have diameter at most 0.076, and the domain is connected and open. The module repeats at every other column if desired, with a two-dimensional periodic proper six-coloring. The periodic missing area fraction increases relative to the original Pritikin construction: this is a new shape/connection module, not a new density record or a plane coloring.

Primary geometric starting point: D. Pritikin, *All Unit-Distance Graphs of Order 6197 Are 6-Colorable*, JCTB 73 (1998), 159–163, [DOI](https://doi.org/10.1006/jctb.1998.1819), Fig. 2–3. The starting polygon and palettes are his. The exact complementary circular-lens fronts, independent clean-seam modules and full boundary ownership below are the new construction in this note. No comprehensive priority or strip-width record is claimed.

## 1. Coordinates and statement

Use the original exact rational parameters
\[
  m=249557/100000,\quad b=6811/500000,\quad H=1/2,\quad
  M=\sqrt{m^2+1},\quad x_0=(M-H-b)/m,
\]
\[
 x_1=x_0+1/(4m),\qquad W=x_0+x_1=(2M-3/4-2b)/m.
\]
Choose two slightly larger positive cut parameters
\[
                 D=19/500=0.038,\qquad E=7/250=0.028.
\]
We will use \(D>E>2b\).

The slab with integer index i is \(iW\le x\le(i+1)W\). Family A in slab i is anchored at the LEFT boundary, with local horizontal coordinate \(X=x-iW\), rows j having \(v=y-3i/4-jH\in[0,H]\), and hue \(1+(j\bmod3)\). Family B in slab i is anchored at the RIGHT boundary, with local horizontal coordinate \(X=(i+1)W-x\), rows j having \(v=y-3i/4-jH+1/4\in[0,H]\), and hue \(4+(j\bmod3)\). Thus the A and B row grids are shifted vertically by 1/4 and have disjoint palettes.

A local tile with cut amount a and width function f is the closed region
\[
  0\le v\le H,\quad
  \max\bigl(0,(a-v)/m,(a-H+v)/m\bigr)\le X\le f(v).
\]
For the original stencil, all cuts equal b and all widths are
\[
            f_0(v)=x_0+\min(v,H-v)/m.
\]
These A/B fronts are complementary because the two row phases differ by 1/4:
\(f_0(v)+f_0(v+1/4\bmod H)=W\), with the continuous endpoint convention.

Take an **arbitrary** set \(S\subset\mathbb Z\) with no two consecutive members. We shall erase the holes along every vertical seam of index \(s\in S\), i.e. \(x=sW\); the geometry outside the modified slabs is still the original arrangement except some existing corner cuts enlarge. Define the lens/companion widths
\[
 g(v)=\sqrt{1-\max(v,H-v)^2},\qquad
 h(v)=W-\sqrt{1-(1/4+\min(v,H-v))^2}.
\]
Exactly \(h(v)+g(v+1/4\bmod H)=W\).

In each slab i set the widths and cuts as follows.
- If \(i\in S\), its A tiles have width g and cut zero. Its B tiles have width h and cut D.
- If \(i+1\in S\), its B tiles have width g and cut zero. Its A tiles have width h and cut D.
- If neither holds, both widths are \(f_0\). The A cut is E if \(i-1\in S\), otherwise b. The B cut is E if \(i+2\in S\), otherwise b.

Equivalently, A's zero cuts are exactly slabs indexed by S; its companion cuts D occur immediately to the left of S; an E cut occurs immediately to the right of S unless it is already D. B is the reflected description. These rules do not conflict because S contains no consecutive integers, and D>E. Constants depend only on the slab, not on the row j. This is important: the construction includes an entire infinite seam, not just a central point patch.

All width profiles are complementary in each slab, so they partition the region between the two cuts in each horizontal section. Denote the A cut of slab i by \(a_i\) and the B cut by \(d_i\). At seam i, the row boundary ordinates match on both sides:
\[
     3i/4+jH=3(i-1)/4+(j+2)H-1/4.
\]
For every i outside S and integer j, delete the following compact set (two possibly unequal half-diamonds):
\[
 K_{ij}=\{x\ge iW:m(x-iW)+|y-y_{ij}|\le a_i\}
       \ \cup\
       \{x\le iW:m(iW-x)+|y-y_{ij}|\le d_{i-1}\},
 \qquad y_{ij}=3i/4+jH.
\]
For i in S, DELETE NOTHING, not even the central point. Put
\[
                 \Omega=\mathbb R^2\setminus\bigcup_{i\notin S,j\in\mathbb Z}K_{ij}.
\]
Each undeleted seam is wholly covered by the adjoining zero-cut families. We prove a proper six-coloring of **all points** of this open domain.

## 2. A single-valued ownership rule, including every seam and arc boundary

At any point of \(\Omega\), use slab i determined by \(iW\le x<(i+1)W\). Within each family use row j with \(0\le v<H\), so a horizontal row top always belongs to the next row. On a vertical seam \(x=iW\), give the point to family A of slab i, including its bottom corner if the seam is clean. At every nonvertical-seam point, use A if its local coordinate is **strictly below** the A width function; otherwise use B. In particular every shared interior slab front belongs to B, including every circular-arc point and its row endpoints.

Complementarity and the exclusion of the closed cuts ensure that this assigns every point of \(\Omega\) to a valid closed tile. In a nonclean vertical seam, exclusion of both half-diamonds ensures the A tile contains the assigned point. On a clean seam both cuts are zero and there is no exclusion. The rule has three properties used below:
1. A never owns its right front.
2. B never owns its base (the right vertical seam of its slab).
3. No tile owns its horizontal top.

No point of \(\Omega\) is left uncolored, including the circular interfaces and all intersection corners that are not part of an actual deleted hole.

## 3. Diameter tests for all three tile types

For an unmodified profile \(f_0\) and cut b, the seven closed vertices are
\[
 (b/m,0),(0,b),(0,H-b),(b/m,H),(x_0,H),(x_1,H/2),(x_0,0).
\]
The checker verifies all 21 pairwise squared distances are strictly below 1. Increasing the cut to E (or more) only shrinks this polygon, and hence all unmodified-profile tiles have diameter strictly below 1.

For a lens tile with no cut and width g, consider two points with horizontal local coordinates \(X\ge X'\). Then
\[
 (X-X')^2+(v-v')^2
 \le g(v)^2+\max(v,H-v)^2=1 .
\]
Equality requires \(X=g(v)\), \(X'=0\), and \(v'\) a farthest vertical endpoint (0 or H). An A lens tile cannot own the first point, since it excludes its entire front. A B lens tile cannot own the second, since it excludes its entire base. Therefore each actually owned lens tile is strictly unit-independent, despite closure diameter 1.

For a companion tile with cut D and width h, its base boundary is the polygonal path through
\[
   (D/m,0),(0,D),(0,H-D),(D/m,H).
\]
Its frontier values at \(v=0,1/4,1/2\) are
\[
                      h_0=W-\sqrt{15}/4,\quad
                      h_m=W-\sqrt3/2,\quad h_0.
\]
For a fixed base vertex \((X_b,v_b)\), the squared distance to a front point is
\[
 (W-X_b-\sqrt{1-t(v)^2})^2+(v-v_b)^2,
 \qquad t(v)=1/4+\min(v,H-v).
\]
On each half row, t is affine of slope +1 or -1. On expansion the quadratic v terms cancel, leaving an affine function plus
\(-2(W-X_b)\sqrt{1-t(v)^2}\), a convex function. Here \(W-X_b>0\), and the square root is concave on its domain. Thus the maximum on each half row occurs at an endpoint. For each fixed front point, the squared distance to any base segment is convex along that segment, so its maximum is at a base vertex. All base-front distances are therefore bounded by the 12 endpoint/vertex comparisons in the checker; all are strictly below 1. Front-front squared distances are at most \((h_m-h_0)^2+H^2<1\), and base-base at most \((D/m)^2+H^2<1\). To cover arbitrary points, at any selected pair of vertical coordinates each horizontal coordinate ranges over one interval between base and front; the maximum squared difference occurs at endpoints of these intervals. Hence the three types of boundary comparisons prove strict diameter below 1 for the whole companion tile, even without needing its shape to be convex.

The checker also verifies the base/front intervals are nonempty and all widths \(x_1,g(1/4),h_m\) are less than 1. Its largest old-poly squared-distance upper bound is about 0.9999994346902742, and largest companion base-front upper bound about 0.9997052510076129. The actual signs are checked using directed integer arithmetic, not these displayed approximations.

## 4. Separation of different tiles of the same hue

Only A–A or B–B pairs matter, since the palettes are disjoint. The following proof works for A going from left to right, and identically for B going from right to left after horizontal reflection. The direction-reversal changes the same-row displacement choices, but the two nearest vertical shifts remain precisely \(\pm3/4\).

Within one slab, distinct same-hue rows differ by a nonzero multiple of three. Their minimum vertical gap is at least \(3H-H=1\), and strictly greater than 1 for actually owned points because the lower tile never owns its top. Slabs separated by at least two indices have horizontal gap \(>2W-1>1\), using the above uniform width bound. Across adjacent slabs, a same-hue row displacement is \(3/4+3H n\), \(n\in\mathbb Z\), for A left-to-right (and \(-3/4+3H n\) for B right-to-left). Except for the nearest shifts \(+3/4\) and \(-3/4\), the vertical gap is at least \(9/4-H=7/4>1\).

It remains to treat nearest same-hue rows across adjacent slabs in the orientation going from base toward front. For positive displacement \(+3/4\), use the normal functional \(mX+v\); for negative displacement use \(mX+H-v\). The physical translation in that functional between the two local charts is \(mW+3/4=2M-2b\) in either case. The norm of the normal is M.

### Ordinary first tile

Its width is \(f_0\), so each functional has maximum at most \(M-b\) (direct from its formula). The second same-hue tile in the next slab has cut at least b: if it were a zero-cut lens, the first would necessarily be a companion, not ordinary. Its functional minimum is at least its cut a. Thus the functional separation is at least
\[
     (2M-2b)+a-(M-b)=M+a-b\ge M.
\]
Equality can occur only on the second tile's relevant cut line. Since a is positive, every such cut-line point is part of an excluded closed half-diamond, so actually owned points have separation strictly greater than M, hence Euclidean distance strictly greater than 1.

### Lens first tile

Because \(g(v)\le\sqrt{1-v^2}\) and \(g(v)\le\sqrt{1-(H-v)^2}\), Cauchy–Schwarz gives both functional maxima at most M. The second same-hue tile necessarily has cut at least E, by definition of the neighboring slab (possibly D, but \(D>E\)). Thus the functional separation is at least
\[
                   (2M-2b)+E-M=M+E-2b>M .
\]
Again the Euclidean separation is strictly greater than 1.

### Companion first tile followed by a zero-cut lens

Here the linear functional is replaced by the exact balanced circular contact. In the A orientation, the first is a companion on the left of a cleaned seam, the second is a zero-cut A lens on its right. Let p be the bottom-left corner of the second tile in the positive-shift case, and its top-left corner in the negative-shift case. In the B orientation reflect the argument: p is the corresponding bottom-right or top-right corner, and horizontal distance is measured in the opposite direction.

In either orientation, translate p to the origin and, if needed, reflect the vertical coordinate so the second tile has \(x\ge0,y\ge0\) and the first has \(x\le0,y\le0\). The first tile's vertical distance r from p lies in \([1/4,3/4]\). Its horizontal distance to the cleaned seam is at least the width of the opposite-palette lens in the first slab, namely \(g(r\bmod H)\). This follows from width complementarity; here p is at a row boundary of that lens family because both base row grids on the cleaned seam match. For \(r\in[1/4,1/2]\),
\[
               g(r\bmod H)=\sqrt{1-r^2}.
\]
For \(r\in[1/2,3/4]\),
\[
               g(r\bmod H)=\sqrt{1-(1-r)^2}
                       \ \ge\ \sqrt{1-r^2},
\]
with strict inequality for \(r>1/2\). The endpoint conventions agree at the row boundary. Thus every first tile point q has \(|q-p|\ge1\). As q lies in the opposite closed quadrant to every second tile point z, coordinatewise comparison gives \(|q-z|\ge|q-p|\). Since the first point has strictly negative x in these relative coordinates (its horizontal distance from the seam is positive) and strictly negative y (at least 1/4 from p), equality with distance 1 requires \(z=p\) and \(q\) on the circular frontier of the companion tile. If the first tile is A, q is not owned by A because all fronts belong to B. If the first tile is B, the second tile is B and does not own p on its base seam. In both cases an actually owned equal-color unit pair is impossible.

This completes the full pairwise unit-independence proof. It includes points on the common circular arcs, on all slab and row boundaries, and at the newly colored corners p. In particular no uncolored slit of measure zero is being silently retained on a cleaned seam or on either arc interface.

## 5. Full strips, connectivity, periodic extension, and limitations

All missing sets are precisely the prescribed half-diamond unions on unclean seams. Each lies inside the closed radius-D disk around its original lattice center, since \(m>1\) and both cuts are at most D. Distinct missing sets are compact, uniformly separated, and locally finite: vertical spacing is 1/2, horizontal spacing W, and their extents are bounded by \(D\) vertically and \(D/m\) horizontally. Their complement \(\Omega\) is open and path connected. Indeed any compact segment meets only finitely many of these bounded polygonal holes; the holes are pairwise positively separated, and a segment can be detoured around each along a sufficiently small surrounding polygonal neighborhood without meeting any other hole. The half-diamond unions are simple closed polygonal regions (possibly unequal left/right extents, with the common central segment), so such local detours exist. This gives a connected open domain, not merely disconnected open tile interiors.

If \(s\in S\), the closest possible holes to the left and right are at seams \(s-1\) and \(s+1\), and reach toward s by at most \(D/m\). Therefore the entire open vertical strip
\[
           (s-1)W+D/m < x < (s+1)W-D/m,\quad -\infty<y<\infty
\]
is colored, including **every** point on all its inner seams and front arcs. Its width is
\[
             2(W-D/m)=3.6558345472\ldots>3.65
\]
by the exact checker. The case \(S=\{0\}\) already gives a full such strip within a globally compatible open domain, not a stand-alone strip imposed without checking its surroundings.

The construction can be repeated independently on any nonconsecutive collection S. In particular take \(S=2\mathbb Z\). Every odd seam then has cut D on both sides, and every even seam has no gaps. The geometry and coloring have full-rank periods \((2W,0)\) and \((0,3H)\): translating by \(2W\) changes row indices by three, preserving hues, and the slab types/cuts repeat; translating vertically by \(3H\) changes row indices by three. The deleted sets on the odd seams are exactly diamonds \(m|x-iW|+|y-y_{ij}|\le D\), of diameter \(2D=0.076\). There are half as many hole centers per unit area as in the original stencil. Their total missing area fraction is
\[
                  \frac{D^2}{mWH}=0.0006278676476\ldots,
\]
compared with the original Pritikin gap fraction \(2b^2/(mWH)=0.0001613662327\ldots\). The new construction has more uncolored area and some larger holes, but it demonstrates an exactly gap-free strip and a genuine extendable topology-changing repair module with explicit circular-boundary contacts. No claim of improving the numerical density record is made.

We do not permit adjacent cleaned seams in the construction, and do not assert that all seams can be cleaned. There remain actual open diamonds on every odd seam in the periodic form, so this is not a dense open domain, not a whole-plane coloring, and not a proof of six-colorability. The next positive question is whether distinct seam geometries can be coupled to remove further hole columns without creating new open gaps.

## 6. Exact numerical replay

The accompanying file is **verify-clean-seam-lens.js**. Run with Node as a standalone script. It checks all required rational/radical comparisons using \(10^{40}\)-scale directed BigInt intervals and integer square-root enclosure, including:
- 21 strict old polygon diameter comparisons;
- 12 companion endpoint/base-vertex distances, plus the front-front and base-base bounds;
- strict \(D>E>2b\), width and nonempty base-section bounds;
- \(2W-1>1\), strip width \(>3.65\), and separation of holes;
- the direction of the periodic gap-fraction comparison.

The analytic arguments above handle the infinite extent, arbitrary S, curved intervals, exact equality contacts, and all boundary ownership; no sampled geometry is a premise. Expected replay status PASS, oldChecks=21, compChecks=12. Numerical search was used only to discover D,E and the lens shape.


## Prior-art comparison

This does not improve the known unrestricted strip-width construction: Axenovich et al., [*On the Chromatic Number of Subsets of the Euclidean Plane*](https://www.math.kit.edu/iag6/~axenovich/media/euclid-submitted-4-2011.pdf), Graphs and Combinatorics 30 (2014), 71–81, gives a six-colored strip of width √3 + √15/2 ≈ 3.66854; see also Oostema, Martins and Heule, [*Coloring Unit-Distance Strips using SAT*](https://easychair.org/publications/paper/69T4) (2020). The contribution here is the exact local seam-repair module, compatible with the surrounding Pritikin partial coloring, not a record strip width or density improvement.
