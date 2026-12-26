# Staggered adjacent-seam circular-lens chain: a periodic six-colored domain with clean holes in every seam column

> Working manuscript developed with GPT-6.2 Astra Ultra; two independent internal mathematical reviews passed in the stated scope. Not externally peer reviewed. This is a partial coloring, not a strip-width or density record.

Frozen 26 December 2026. A second **positive** module, beyond the nonadjacent whole-seam construction in clean-seam-lens.md. Two neighboring vertical seam columns can have simultaneously erased holes at a vertical displacement of 1/4, with exact compatible circular fronts. By taking the width to be the sum of their two endpoint-circle widths and repeating a six-quarter-row pattern, the module extends over **arbitrarily many adjacent columns; in fact the whole horizontal direction**. It gives a full horizontal open strip of height 0.65 within a globally proper six-colored connected open domain. It does not give arbitrarily large *perpendicular strip width*, nor eliminate every hole. The earlier clean-seam module gives a wider perpendicular vertical strip (>3.65), but only on nonconsecutive seam columns.

Primary starting geometry: D. Pritikin, *All Unit-Distance Graphs of Order 6197 Are 6-Colorable*, JCTB 73 (1998), 159–163, [DOI](https://doi.org/10.1006/jctb.1998.1819). We retain his staggered A/B rows and disjoint triples of hues, but change the slab width, corner cuts and shared interfaces. This manuscript describes the new periodic shape, not a density/strip-width record or a whole-plane coloring.

## 1. Exact staggered layout

Let
\[
 H=1/2,\quad m=5/2,\quad M=\sqrt{m^2+1},\quad
 u=\sqrt3/2,\quad v_*=\sqrt{15}/4,\quad W=u+v_*,
\]
\[
              b=(2M-3/4-mW)/2,\qquad D=1/20.
\]
Thus \(b\approx0.02474335315>0\), \(D>2b\), \(W\approx1.83427124034\), and \(mW+3/4=2M-2b\). The auxiliary b is just a useful support-separation parameter; all ACTUAL cuts below are either 0 or D.

Place slabs \([iW,(i+1)W]\) and both row families exactly as in the clean-seam note. Family A faces right from the left seam, with local horizontal coordinate \(X=x-iW\), vertical local coordinate \(v=y-3i/4-jH\in[0,H]\), and hue \(1+(j\bmod3)\). Family B faces left from the right seam, with local \(X=(i+1)W-x\), vertical local \(v=y-3i/4-jH+1/4\in[0,H]\), and hue \(4+(j\bmod3)\).

The common vertical seam at \(x=iW\) has hole centers \(y_{ij}=3i/4+jH\), because the B row boundaries from slab \(i-1\) and the A row boundaries from slab i match. Define its selected clean ordinates
\[
     P_i=(3/2)\mathbb Z + \begin{cases}0,&i\text{ even},\\ 1/4,&i\text{ odd}.\end{cases}
\]
These are every third row boundary of each seam. For each of the two corner endpoints of a tile, choose cut 0 if that base-seam endpoint is in \(P_i\) for its own seam i; otherwise choose cut D. Thus the local lower horizontal profile in any tile is
\[
 X_{\min}(v)=\max\bigl(0,(a_0-v)/m,(a_1-H+v)/m\bigr),
 \quad 0\le v\le H,
\]
where \(a_0,a_1\) are these lower/upper cuts at its base seam. Crucially the cuts on the two sides of any actual seam point agree.

Now define a continuous real periodic interface width \(f(y)\) of period \(3/2\) as follows. Use \(G_t(y)=\sqrt{1-(y-t)^2}\) only on the specified intervals where it is real. On \([-3/4,3/4]\):
- \([-3/4,-1/2]\): the linear interpolation from \(v_*\) to u.
- \([-1/2,-1/4]\): \(G_0(y)\).
- \([-1/4,0]\): \(W-G_{1/4}(y)\).
- \([0,1/4]\): the linear interpolation from u to \(v_*\).
- \([1/4,1/2]\): \(G_0(y)\).
- \([1/2,3/4]\): \(W-G_{1/4}(y)\).

The values at successive quarter nodes are
\[
              v_*, u,v_*,u,v_*,u,v_* .
\]
Each neighboring formula agrees at its shared endpoint, and the period endpoints agree. In particular the **tuned exact width** \(W=u+v_*\) is what makes neighboring p and q circular constraints meet. Throughout, \(u\le f(y)\le v_*\).

In even slab i use local A width \(f(y)\) and local B width \(W-f(y)\). In odd slab i use A width \(W-f(y)\) and local B width \(f(y)\). Thus the odd slab is a horizontal mirror of the even one, with the necessary swap of A/B row phases. At every y the two local widths sum to W. Tiles consist of points between their prescribed base profile and this frontier in their own row.

Remove precisely the closed diamonds
\[
     K_{ij}=\{m|x-iW|+|y-y_{ij}|\le D\}
           \quad\text{if } y_{ij}\notin P_i.
\]
Remove nothing at selected clean ordinates. Let \(\Omega\) be the complement of this locally finite collection. By construction it is entirely covered by the closed tiles.

Use the **same all-point ownership rule** as the previous clean-seam module: half-open slab \(iW\le x<(i+1)W\); half-open row \(0\le v<H\); vertical seam belongs to A of the slab on its right; in the slab interior A owns points strictly below its width and B owns the remainder. Thus every common interior slab frontier (all arc and line pieces and intersection corners) belongs to B; B never owns its base seam; no tile owns its horizontal top. Since both cuts on each missing diamond are removed as closed sets, this gives a tile owner to every point of \(\Omega\), including all newly cleaned seam points. The rest of the proof establishes properness.

## 2. Finite arithmetic plus exact curved-segment reduction

Two horizontal widths always lie between u and \(v_*\), while the left/base vertex coordinates lie in \([0,D/m]\). In particular base intervals are nonempty and all widths are strictly below 1. For two points of the same tile, maximizing their squared distance over their horizontal intervals at fixed vertical ordinates requires only base or front endpoints of those intervals. Base–base distances are at most \(H^2+(D/m)^2<1\); front–front at most \(H^2+(v_*-u)^2<1\). For base–front distances, a base vertex comparison suffices by convexity along each linear base segment.

For a fixed base vertex \((X_b,y_b)\) and a direct circular front of width \(G_c(y)\), the squared distance is
\[
 (G_c(y)-X_b)^2+(y-y_b)^2
   =1+X_b^2+(y-y_b)^2-(y-c)^2-2X_b\sqrt{1-(y-c)^2}.
\]
The difference of squares is affine in y and the last term is convex since \(X_b\ge0\). For a complementary circle width \(W-G_c(y)\) the identical argument uses the positive coefficient \(W-X_b\) in place of \(X_b\). Linear frontier segments give convex squared distance directly. Thus for every base vertex the maximum on any quarter-row front segment occurs at an endpoint. This proves an exact finite reduction, regardless of curved boundary convexity of the whole tile.

It suffices to check only even slab 0 and the six row types over one vertical period:
- A row start \(y_0=-1/2,0,1/2\);
- B row start \(y_0=-3/4,-1/4,1/4\).
Other even slabs have these same phases modulo the period, and odd slabs are horizontal reflections exchanging the A/B roles. The checker verifies the 48 strict distances from all nonzero-cut base vertices to each of the three front nodes of each row, including the appropriate other endpoint of asymmetric base cuts. The remaining 24 base-vertex/node comparisons involve duplicate zero-cut corner vertices, and are supplied by the exact circular bounds below. The strict test maximum squared-distance upper bound is 0.9775. These arithmetic comparisons are performed using directed BigInt intervals, not floating measurements.

### 3. Exact upper circle bounds for the zero-cut corners

In even slab 0 the cleaned A base corner is at \(p=(0,0)\) modulo vertical period, the cleaned B base corner at \(q=(W,1/4)\) modulo period. For the two A tiles touching p their vertical ordinates range over \([-1/2,1/2]\), and we claim
\[
                       f(y)\le G_0(y)
                 \qquad(-1/2\le y\le1/2).
\]
On the two explicit direct-circle intervals this is equality. On \([-1/4,0]\) it is equivalent to \(G_0+G_{1/4}\ge W\); both terms are nondecreasing there, and their sum at the left endpoint is exactly \(v_*+u=W\). On \([0,1/4]\) the linear interpolation from u to \(v_*\) lies below the concave function \(G_0\), as both endpoint inequalities hold.

For the two B tiles touching q their ordinates range over \([-1/4,3/4]\); likewise
\[
                      W-f(y)\le G_{1/4}(y)
                \qquad(-1/4\le y\le3/4).
\]
Equality holds on the specified complementary-circle intervals. On \([1/4,1/2]\) the equivalent sum inequality \(G_0+G_{1/4}\ge W\) follows from both terms being nonincreasing, their sum at the right endpoint being W. On \([0,1/4]\) the complementary linear interpolation lies below the concave \(G_{1/4}\) by its two endpoint comparisons.

These bounds show distance at most 1 from each zero-cut corner to every front point of its own tile. Combined with §2, every tile has closure diameter at most 1; any equality can occur only between an actual zero-cut corner and a front point. Indeed all nonzero-cut base endpoints were strictly tested, and any other base point belongs to a segment with at least one strict endpoint, so cannot attain equality; the base–base and front–front bounds are strict. The horizontal intervals have positive length, so convexity in each selected horizontal coordinate is strict away from its endpoints. A tile excludes its frontier, and B tile excludes its base. Therefore the actual owned points in every individual tile have no unit pair, even in equality cases.

## 4. Same-hue tiles in different charts

Within one slab, same-hue rows differ by a nonzero multiple of three; their vertical gap is strictly greater than 1 by exclusion of the row top. Across slab index difference at least two the horizontal gap is \(>2W-1>1\). Across adjacent slabs, the only potentially close same-hue rows have vertical displacement \(+3/4\) or \(-3/4\) in the chart orientation toward the front (left-to-right for A and right-to-left for B); all others have vertical gap at least \(7/4\).

For the nearest rows, there are two cases according to whether the relevant corner of the next tile has cut D or zero. Positive displacement uses the bottom corner of the next tile and the functional \(mX+v\). Negative displacement uses its top corner and the functional \(mX+H-v\). The chart translation contributes \(mW+3/4=2M-2b\), and the normal norm is M.

**Positive-cut next corner.** Verify that the first tile's appropriate functional maximum is strictly below \(M-2b+D\). On linear pieces the maximum is at a frontier endpoint; on a complementary circle it also is, by convexity. On a direct circular subinterval with coordinate t=y-c the functional is \(m\sqrt{1-t^2}+\sigma t+\text{constant}\), \(\sigma=+1\) or -1. The interval is either \(t\in[1/4,1/2]\) or its negative. If sigma is opposite to the sign of t, the maximum is at an endpoint; otherwise use the Cauchy bound \(M+\text{constant}\). All applicable endpoint bounds and direct-circle Cauchy bounds are verified by the checker, on the six rows over one period. They use only the relevant next-corner condition, not a spurious support assumption at zero cuts. For positive displacement the next corner ordinate is \(y_0+3/4\), for negative \(y_0-1/4\). In even slab the adjacent next base-seam phase is the other of the p and q phases. The checker tests exactly 24 support endpoint comparisons and 4 direct-circle Cauchy comparisons; all are strict. Hence the functional separation is
\[
         (2M-2b)+D-\sup(\text{first tile functional})>M.
\]
The owned points of the two tiles are at Euclidean distance strictly greater than 1.

**Zero-cut next corner.** Here use the exact circle bounds rather than a linear separating normal. In even slab A going right, the nearest selected corner on the right seam is q modulo the vertical period. Its two potentially close A companion rows occur in the two signed bands with \(|y-1/4|\in[1/4,3/4]\). We need horizontal distance from q to every A point to be at least \(G_{1/4}(y)\), which is ensured by
\[
             W-f(y)\ge G_{1/4}(y)
               \quad \text{for }y\in[-1/2,0]\cup[1/2,1].
\]
On \([-1/4,0]\) and \([1/2,3/4]\) this is exact equality. On \([-1/2,-1/4]\) it is the inequality \(G_0+G_{1/4}\le W\); both terms are nondecreasing there and their sum at the right endpoint is W. On \([3/4,1]\) use periodicity to identify the complementary linear segment on \([-3/4,-1/2]\), where \(W-f\ge u\); here \(|y-1/4|\ge1/2\) so \(G_{1/4}\le u\).

In even slab B going left, the corresponding selected corner p is on the left seam. The required bound is
\[
                 f(y)\ge G_0(y)
                 \quad \text{for }y\in[-3/4,-1/4]\cup[1/4,3/4].
\]
This is equality on the two direct-circle arcs. On \([-3/4,-1/2]\), \(f\ge u\ge G_0\). On \([1/2,3/4]\) use \(f=W-G_{1/4}\) and the sum inequality \(G_0+G_{1/4}\le W\); both terms are nonincreasing and their sum at the left endpoint equals W. This proves the four zero-cut cross-row cases over a period; odd slabs are reflected copies.

Now translate the relevant zero-cut corner to the origin and reflect coordinates as needed. The second tile lies in \(x\ge0,y\ge0\), and the first lies in the opposite quadrant, vertically at distance between \(1/4\) and \(3/4\), with strictly negative horizontal coordinate. By the circle bounds just proved, the first point is at distance at least 1 from the corner. Coordinatewise comparison implies distance at least 1 from every point of the second tile. Equality can only occur if the second point is precisely that corner and the first lies exactly on its own common slab frontier. If the first tile is A, its frontier belongs to B and the equality cannot occur in the ownership coloring. If the first tile is B, the second tile is B and excludes its base corner. Thus the boundary rule removes all equality conflicts.

This proves full properness on \(\Omega\), including all colored seam points and arc points. In particular there is no uncolored seam line retained at the staggered cleaned corners.

## 5. What is now covered; what remains uncolored

The plane domain has the full-rank color periods \((2W,0)\) and \((0,3/2)\). Translating by \(2W\) switches row numbers by three and preserves slab parity; translating by \(3/2\) switches row numbers by three. Geometry and cuts also repeat. Every seam column has one clean hole out of every three rows, and **adjacent seam columns have compatible clean holes** at the absolute ordinates 0 and 1/4 modulo \(3/2\). This holds for all columns simultaneously.

Near these selected ordinates, the nearest undeleted centers below the chain have altitude at most \(-1/4\), and those above have altitude at least \(1/2\). Consequently the entire *horizontal* open strip
\[
               -1/4+D<y<1/2-D,\quad x\in\mathbb R
\]
is properly six-colored, with strip height \(3/4-2D=13/20=0.65\). The construction gives no finite bound on x: it extends through any number of adjacent slabs. It does **not** provide arbitrarily large strip height or a larger perpendicular-width strip than the previous nonadjacent clean-seam lens module. The horizontal strip repeats every \(3/2\) in y.

Every unclean hole is still an actual closed diamond of diameter \(2D=0.1\) containing an open missing region. These holes are locally finite and uniformly separated, so their complement is open and path connected (finite detour around any holes meeting a compact path, just as in the previous clean-seam note). The periodic missing area fraction is
\[
                 \frac{4D^2}{mW(3/2)}
                     =0.0014538017105\ldots .
\]
There are two unclean centers per seam within each vertical period. This gap fraction is larger than the original Pritikin one. The meaningful advance here is the compatibility of **neighboring** cleaned seams and a genuine indefinitely extendable horizontal chain, not density improvement.

There is no claim that the current fixed template allows erasing all the other phase holes. In fact if two adjoining full base-row families make both front-width constraints exact simultaneously over an interval, the two distinct unit-circle arcs can coincide only if their centers agree, which does not hold between different seam columns. The exact neighboring-hole compatibility in this construction uses a single displacement \(1/4\) (or its mirror), meeting at isolated quarter endpoints and alternating the forced arc intervals. The other phase holes are essential to this layout. It remains unknown whether a different varying topology can lead to arbitrarily wide fully colored strips or to a whole-plane coloring.

## 6. Exact replay

Run **verify-staggered-clean-seam-chain.js** as a standalone Node script. It encloses every algebraic number with directed \(10^{40}\)-scale BigInt intervals. Expected PASS:
- 48 strict base/front tests, with 24 duplicate zero-cut endpoint tests handled by §3;
- 24 positive-cut support endpoint tests, plus 4 direct-circle Cauchy maximum tests;
- 4 zero-cut cross-row cases handled by §4;
- all auxiliary width, separation, cut, band height inequalities.

No sampled geometry is used in the proof. The six-quarter-segment periodic pattern and its exact W calibration were discovered after exploration of local repairs; the proof above includes the precise equality ownership and complete periodic extension.
