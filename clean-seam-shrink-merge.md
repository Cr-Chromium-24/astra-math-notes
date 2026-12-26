# Exact shrinking merger of complementary clean-seam six-colorings

> Developed with GPT-6.2 Astra Ultra. Two independent internal reviews passed; not externally peer reviewed. This is a partial coloring, not a solution of planar six-colorability.

Frozen 27 December 2026 (Beijing time). This is a positive, rigorous **merger** of two complementary partial six-colorings. Their domains cover the plane but they cannot simply be superposed; a particular pointwise selection of the two source colors, after retaining most of each source's holes, produces a new proper partial coloring. The new uncolored fraction is

\[
 q_{\rm merge}=\frac{4d^2}{mW}
       =0.0001589945310126\ldots,
\]

strictly smaller than either source (0.0007234110...) and than Pritikin's original partial-coloring blank fraction (0.0001613662...). It is **larger** than Jaan Parts's published approximately 0.000143017209, and therefore is not a density record. The residual closed holes contain nonempty open missing regions, so no whole-plane six-coloring or arbitrarily wide strip follows. The contribution of this note is the exact pointwise complementary-source merger and the reduction of its cross-conflicts to explicit scalar inequalities. Priority for these details has not been established.

Background and attribution: Pritikin's seven-sided stencil, JCTB 73 (1998), 159–163, [DOI](https://doi.org/10.1006/jctb.1998.1819). Aubrey de Grey already described removing whole columns of Pritikin holes by unit-circle interdigitating fronts in the 16 June 2018 [Polymath16 seventh thread](https://dustingmixon.wordpress.com/2018/06/16/polymath16-seventh-thread-upper-bounds/). The exact compatible source modules used here were elaborated in clean-seam-lens.md, with the published prior art corrected in its addendum. Parts's improved proper partial coloring is recorded as density \(1/6992.1655\ldots\) by O'Neill, Kirkby, Astra and Fable, *Six colours suffice for every unit-distance graph with at most 10,689 vertices or 245,510 edges* (24 Nov 2026), §1, https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf. Their newer vertex bound also uses imperfect monochromatic-edge statistics and subsequent repairs; it should not be equated with the blank fraction of a proper partial coloring.

## 1. A general switch criterion

Let c and e be proper colorings (with the same palette) on vertex sets U,V of any undirected graph. We seek a proper coloring on \(U\cup V\) using at each vertex either its c color or its e color where defined. Write a switch state 0 for c, 1 for e. The vertices \(V\setminus U\) are forced to state 1, and \(U\setminus V\) to state 0. For every undirected edge \(\{p,q\}\) with \(p\in U,q\in V\) and \(c(p)=e(q)\), draw the directed implication \(q\longrightarrow p\). This forbids the switch choice 1 at q, 0 at p. Do this also for the reversed pair if it satisfies the condition.

**Criterion.** Such a selection exists if and only if there is no directed path from a forced-1 vertex to a forced-0 vertex. Necessity follows by propagation. Conversely select 1 on all vertices reachable from a forced-1 vertex (including itself), and 0 on the others. The reachable set is closed under all arrows and contains no forced-0 vertex. Each vertex's chosen source is defined; an edge with equal output colors cannot use the same source by properness of that source, and an edge using different sources would violate an implication. This argument does not require the graph to be finite. If a vertex is in both domains with the same color, its switch choice is immaterial; properness precludes any directed conflict incident to it.

The same construction permits deleting vertices first. On a finite partition into regions of constant available color pair, with an over-approximation of all potential unit edges between the regions, the minimum-weight deletion giving a safe componentwise selection is a directed vertex-capacitated source/sink cut. Forced states attach to source/sink, and vertex capacity is the region's deleted-area cost. No such coarse-partition inference is used for the exact theorem below: its choice is pointwise and analytic.

Even when \(U\cup V\) is the entire plane, the criterion need not hold: see §7 for an explicit pointwise obstruction to the unshifted full merger of the original-parameter clean-seam sources. We therefore seek a partial merger that shrinks the union of their holes.

## 2. Parameters and the two source colorings

Set
\[
 H=\tfrac12,\quad m=\tfrac{12}{5},\quad M=\tfrac{13}{5}=\sqrt{1+m^2},\quad
 W=\tfrac{23039}{12500}=1.84312,
\]
\[
 b=\tfrac{1657}{125000}=0.013256,
 \qquad D=\tfrac1{25}=0.04,\qquad d=\tfrac{663}{50000}=0.01326 .
\]
Then \(mW+3/4=2M-2b\), and \(b<d<D\), \(D>2b\).

In slab \(iW\le x\le(i+1)W\), family A faces right from its left base with local coordinate \(X=x-iW\), and vertical rows indexed by j, with local ordinate \(v=y-3i/4-jH\in[0,H]\), hue \(1+(j\bmod3)\). Family B faces left from the right base with \(X=(i+1)W-x\), \(v=y-3i/4-jH+1/4\in[0,H]\), hue \(4+(j\bmod3)\).

Write \(F(s)=\sqrt{1-s^2}\), and define
\[
 g(v)=F(\max(v,H-v)),\qquad
 h(v)=W-F(1/4+\min(v,H-v)).
\]
If A and B are in their contemporaneous staggered rows, their farther-corner distances
\(s_A=\max(v_A,H-v_A)\) and \(s_B=\max(v_B,H-v_B)\) satisfy
\[
 s_A,s_B\in[1/4,1/2],\qquad s_A+s_B=3/4.
\]
Thus the A lens width at y is \(G_A=F(s_A)\), the B lens width is \(G_B=F(s_B)\); their companion widths are \(W-G_B\) and \(W-G_A\), respectively. A tile with width profile w and cut amount a is the region
\[
    0\le v\le H,\quad
    \max(0,(a-v)/m,(a-H+v)/m)\le X\le w(v).
\]

Coloring c cleans every EVEN vertical seam. In even slab i it uses A lens with cut0, B companion with cutD; in odd slab A companion with cutD, B lens with cut0. Coloring e reverses the parity: odd slabs have A lens, B companion; even slabs A companion, B lens. Both sources use EXactly the same slab and row phases and the same hue number for each family/row. Their respective domains U,V remove only the closed diamonds of cut D on the odd or even seam columns, centered at
\[
              (iW,\ 3i/4+jH),\quad i,j\in\mathbb Z .
\]
The source holes are disjoint between U and V, so \(U\cup V=\mathbb R^2\).

Use the all-point ownership rule of the clean-seam manuscript for both sources. Slabs are half-open on their right edge, rows half-open at the top, every vertical seam belongs to family A of the slab on its right, and interior slab fronts belong to family B (A only owns \(X<f_A(y)\)). Closed source diamonds are genuinely uncolored, including their boundaries.

The clean-seam proof applies to these tuned parameters directly. To verify without assuming the original Pritikin numerical values, the only two tile types now present are lens and companion. Lens closure diameter≤1 by \((X-X')^2+(v-v')^2\le g(v)^2+\max(v,H-v)^2=1\) for \(X\ge X'\); equality requires a front point and a base endpoint. A never owns its front, B never owns its base. Companion front values at \(v=0,1/4,1/2\) are \(h_0=W-\sqrt{15}/4,h_m=W-\sqrt3/2,h_0\); its base vertices are \((D/m,0),(0,D),(0,H-D),(D/m,H)\). As in the previous proof, distance squared to a fixed base vertex is convex on each half of its circular front (the quadratic terms cancel and the remaining negative square-root term is convex). Hence 12 endpoint/vertex inequalities suffice, plus the base-base and front-front bounds. All are verified strictly below 1 in the checker.

Same-slab distant rows and nonadjacent slabs are separated as before, using width<1 and top exclusion. Across adjacent same-palette slabs the two nearest matching rows have shifts \(\pm3/4\). If the first tile is a lens, its two linear support maxima are at most M by Cauchy–Schwarz, and the next tile has cut D, yielding separation at least \((2M-2b)+D-M>M\) in the normal of length M. If the first tile is a companion and next is a zero-cut lens, translate the relevant next base corner to the origin. First tile is in the opposite quadrant, at vertical distance \(r\in[1/4,3/4]\) from that corner. Its horizontal gap from the seam is at least the opposite family's lens width \(g(r\bmod H)\). This equals \(\sqrt{1-r^2}\) on \(r\in[1/4,1/2]\) and is \(\sqrt{1-(1-r)^2}\ge\sqrt{1-r^2}\) on \([1/2,3/4]\). Thus only a corner/front equality could give a unit pair. If the first tile is A its frontier is unowned by A; if B the next B base corner is unowned by B. These arguments prove both source colorings are proper including all retained boundary points.

## 3. The retained-hole merger domain

Delete now only the CLOSED smaller diamonds of cut d on EVERY seam column:
\[
 K^d_{ij}=\{m|x-iW|+|y-3i/4-jH|\le d\},\qquad
 \Omega=\mathbb R^2\setminus\bigcup_{i,j}K^d_{ij}.
\]
In each original source hole of cut D, all previously uncolored points outside the small diamond now receive the color from the other source, which is defined there. Thus such *retained hole points* are in the half-diamond annuli
\[
       u,w\ge0,\qquad d<mu+w\le D
\]
relative to the respective corner (u horizontal distance from base, w vertical distance from the corner along its row). Their projection choice is forced. This includes points at the outer diamond boundary and on the vertical seam if \(mu+w>d\).

If both sources are defined and agree, simply use the common hue. The only remaining choices occur on the interior slab front band between the two profiles \(G_A\) and \(W-G_B\), where the sources offer one A and one B hue from the corresponding rows. At a point of exact profile equality the two sources agree by the shared B-front ownership rule. We show the front-band choices can always be made to avoid conflicts with the retained hole points. The result is a proper coloring of **every** point of \(\Omega\), not just its tile interiors.

## 4. Two analytic envelopes for safe choices

Define for \(s\in[1/4,1/2]\)
\[
 U_d(s)=\min\{d/m+F(s),F(s-d)\},
 \qquad L_d(s)=\max_{0\le w\le d}\bigl[F(s+w)-(d-w)/m\bigr].
\]
The two key bounds, proved below, are
\[
 U_d(s_A)+U_d(s_B)>W,\qquad
 L_d(s_A)+L_d(s_B)<W.
\]
These inequalities apply at EVERY ordinate, including half-open row starts.

### Own-base separation (<1)

Consider a front-band point assigned to a hue whose same-color retained hole points lie at its OWN base seam. In its orientation let the point have width X and local ordinate v. Put \(s=\max(v,H-v)\). Any same-row retained hole point is at one of the two base corners, with coordinates \(u,w\) along the row as above. Its horizontal difference from the frontier point is \(X-u>0\), since every band point has width at least \(\min(\sqrt3/2,h_0)>.8\) and \(u\le D/m\). Its vertical difference is at most \(s-w\). For example at the bottom corner \(|v-w|\le s-w\), using \(2w\le2D<H\) in the case v<w; the upper corner is reflected.

The function \(u+F(s-w)\) is concave along the inner cut line \(mu+w=d\), and strictly increasing in u and w in the relevant range \(s\ge1/4>D\). The minimum on that inner segment is \(U_d(s)\). Every point of the retained annulus lies strictly beyond that line, so its value is STRICTLY greater than \(U_d(s)\). Consequently the choice
\[
                         X\le U_d(s)
\]
gives \((X-u)^2+(v-v_{\rm hole})^2<1\) to ALL relevant retained own-base points. Integral translations of the same hue to other rows are vertically at least one unit away (strict distance because positive horizontal gap); the lower/upper half-open ownership ensures no untracked row corner.

### Cross-base separation (>1)

Now consider a front-band point assigned a hue with retained same-color hole points at the OPPOSITE base seam in the neighboring slab. In its own orientation, its width is X, with \(W+u-X>0\) horizontal gap to such a retained point. The potentially close matching rows have vertical shifts \(\pm3/4\). Their nearest corner is at vertical distance at least
\[
           r=\min(3/4-v,\,1/4+v)=1/4+\min(v,H-v)=3/4-s .
\]
Each retained point of those rows is at a vertical distance at least \(r+w\): for the closer corner it moves farther away by w, and for the more distant corner the distance is larger by at least \(H-2w>0\). All farther same-hue rows are automatically separated (vertical gap at least 7/4).

If \(r+w\ge1\), horizontal gap is positive and distance>1. Otherwise \(F(r+w)-u<L_d(r)\) strictly: for \(w\le d\) we have \(u>(d-w)/m\), and for \(w>d\) the result follows by strict decrease of F and \(u\ge0\). Thus
\[
                    X\le W-L_d(r)
\]
guarantees horizontal gap strictly greater than \(F(r+w)\), and Euclidean distance>1 to all the relevant cross-base retained points.

### Uniform inequalities

The functions \(F(s)+d/m\) and \(F(s-d)\) are concave, and their pointwise minimum is concave, so \(U_d(s)+U_d(3/4-s)\) is concave on \([1/4,1/2]\). Its minimum is at the endpoints. Exact integer-interval arithmetic gives
\[
 U_d(1/4)+U_d(1/2)>W
 \quad (1.843123443962\ldots>1.84312).
\]

For \(w,w'\in[0,d]\), put \(t=(3/4+w+w')/2\). Concavity of F and Cauchy–Schwarz give
\[
\begin{aligned}
 F(s_A+w)+F(s_B+w')-(2d-w-w')/m
 &\le 2F(t)+2t/m-(3/4+2d)/m\\
 &\le (2M-3/4-2d)/m.
\end{aligned}
\]
Taking both maxima yields
\[
 L_d(s_A)+L_d(s_B)\le (2M-3/4-2d)/m<W
\]
because \(d>b\); the numerical upper bound is \(1.8431166666\ldots\). In particular the maximum in L is a genuine continuous maximum, not an endpoint-only approximation (it can attain an interior stationary point).

## 5. Explicit pointwise choices and complete conflict check

At an ordinate y within a slab, put \(G_A=F(s_A)\) and \(G_B=F(s_B)\), and use local horizontal coordinate \(X=x-iW\) measured from the A base. Define one front threshold as follows.

**If \(G_A+G_B\le W\)** (the gap between two lens widths), choose
\[
             t_A(y)=\min(W-G_B,U_d(s_A)).
\]
Then \(G_A\le t_A\le W-G_B\), since \(U_d(s_A)\ge G_A\). In the differing band assign A for \(X<t_A\), B otherwise. The A choice has width at most \(U_d(s_A)\); the B choice has width \(W-X\le U_d(s_B)\), since both terms of the defining minimum are at least \(W-U_d(s_B)\) by the uniform inequality and \(U_d(s_B)\ge G_B\). Thus each choice satisfies the own-base (<1) bound with the newly restored hole points of its hue.

**If \(G_A+G_B\ge W\)** (the overlap of two lens widths), choose
\[
             t_A(y)=\min(G_A,W-L_d(s_B)).
\]
Now \(W-G_B\le t_A\le G_A\), since \(L_d(s_B)\le G_B\). The A choice for \(X<t_A\) satisfies the cross-base (>1) bound \(X\le W-L_d(s_B)\). The B choice for \(X\ge t_A\) satisfies \(W-X\le W-L_d(s_A)\): indeed \(G_A\ge L_d(s_A)\) and \(W-L_d(s_B)>L_d(s_A)\). At equality between G_A+G_B and W, the differing band has zero width; either formula gives the shared frontier.

In either case assign exactly B at \(X=t_A\). For points where one source alone is defined, assign that source (this includes the retained source-hole annuli). For points where both source hues agree, keep that hue. Otherwise the above band choice gives one of the two actual source hues because the selected threshold is between the two original thresholds, with matching B-front ownership even at their endpoints. The same half-open slab and row conventions are used throughout. Every point outside the small closed diamonds has an assigned color, with no extra uncolored slits.

Here are all possible conflict types.

1. Both choices from the same source: impossible by properness of that source. If both sources are defined at a point with common hue, any other selected point can be compared in its own source, so common-hue points cause no new conflicts.
2. Two forced retained-hole points from opposite sources: the seams are of opposite parity and have horizontal gap at least \(W-2D/m>1\), so no unit pair.
3. Two differing-front points choosing different sources: if their resulting hue is equal, they are in the SAME family and same hue row type, because palettes are globally disjoint. In a single slab they are either in the same row, with both horizontal coordinates in the band between \(\min(g_0,h_0)\) and \(\max(g_m,h_m)<1\) (their total diameter there is \(<1\)), or in rows differing by at least three, with vertical gap>1 by the half-open top convention. In distinct slabs every such band has horizontal coordinate between its slab's minimum bound \(g_0\) or \(h_0\) and a maximum less than1, so the minimum horizontal separation even for adjacent slabs is \(>W+\min(g_0,h_0)-1>1\). Thus front-to-front cross-source pairs cannot conflict.
4. A differing-front point and a retained-hole point from the other source: only hole points on the one neighboring seam missing in the front point's selected source can possibly conflict; farther seams are horizontally more than a unit away. In the own-gap case \(G_A+G_B<W\), the chosen A color comes from the companion source (its own left base has the source's holes), while the chosen B color comes from the other companion source (its own right base has that source's holes). Same-palette forced points on that seam are therefore own-base points. The own-base bound in §4 applies to the selected threshold. In the cross-overlap case \(G_A+G_B>W\), the selected A and B colors instead come from their respective lens sources (clean own bases): forced points of the matching hue now lie at the opposite seam in the adjacent slab, so the cross-base bound applies. All other hue choices use the other palette, or are the vertically farther matching rows already covered. The inequalities are strict for every retained point because the residual cut is excluded as a CLOSED diamond.

This list is exhaustive: differences between the two source domains occur only in the original large holes; elsewhere the two sources are both defined and either agree or differ in the specified band. The proofs rely on actual source row/slab ownership, so all row/seam/front boundaries in \(\Omega\) are included. This is a full pointwise proper partial six-coloring.

## 6. Density, connectivity, and limits

The residual holes of cut d are locally finite closed diamonds, pairwise uniformly separated. Their complement is open and path connected by finite detours around holes. The coloring has periods \((2W,0)\) and \((0,3/2)\) (in fact the threshold does not depend on slab parity); all source rows/hues recur under these translations. On every seam there is one residual hole per distance H in y, of area \(2d^2/m\). The uncolored area fraction is thus
\[
               q_{\rm merge} = \frac{2d^2}{mWH}
                    = \frac{4d^2}{mW}
                    =0.0001589945310126\ldots.
\]
Each source blank fraction is \(D^2/(mWH)=0.0007234110276777\ldots\). The exact original Pritikin parameters yield \(q_P=0.0001613662326789\ldots\), while Parts's proper partial coloring gives the smaller published approximately 0.000143017209. Our result reduces the two complementary source blank densities substantially and slightly improves the specific original Pritikin stencil. It does not improve the Parts density record, the newer finite vertex-count bound, or resolve six-colorability. The residual diamonds have nonempty interiors. Iterating the merger or beating Parts remains open; it cannot be inferred just from this one shrinking step.

## 7. Explicit failure of the unshifted *full* merger for the original parameters

For clarity, the merger is not an automatic gluing of two complementary six-colored domains. With the original clean-seam module parameters \(m_o=2.49557,b_o=.013622,W_o=(2\sqrt{1+m_o^2}-.75-2b_o)/m_o,D_o=.038\), the same even/odd source c/e pair has pointwise forced conflict. At
\[
                          q=(.973,.251)
\]
in slab0, the A lens width is \(F(.251)<.973\), the A companion width \(W_o-F(.499)>.973\), so \(c(q)=5,e(q)=1\). In the left/below quadrant of the odd seam source hole centered \((W_o,.75)\), the clean e color is 5. Its two points
\[
              p_0=(W_o-.0001,.75-.0001),\quad
              p_1=(W_o-.01,.75-.01)
\]
lie strictly in the open diamond since \((m_o+1).01<D_o\), and their squared distances from q are respectively \(1.005878217\ldots>1\) and \(0.978969141\ldots<1\). The segment supplies an actual unit neighbor forced to color5 if filling all source holes. Likewise the right/above quadrant of the even seam hole at (0,0) is forced to color1; points \((.0001,.0001)\) and \((.01,.01)\) have squared distances 1.00948522 and 0.98545 from q. Its segment supplies an actual forced-color1 unit neighbor. Thus neither source option at q can be selected in a full merger of these unshifted sources. This is a pointwise obstruction, not merely a coarse partition conflict. No claim concerning arbitrary permutations, phase-shifted sources or more than two source colorings follows.

## 8. Arithmetic certificate

Run the standalone **verify-clean-seam-shrink-merge.js** in Node. Directed \(10^{40}\)-scale BigInt arithmetic verifies:
- exact parameter identities and auxiliary width/cut/separation inequalities;
- all 12 strict source companion endpoint/base-vertex tests, plus base-base/front-front bounds;
- the own-gap endpoint sum, cross-overlap upper bound, and exact residual/source/original density comparison;
- all signs in the concrete aligned-source full-merger failure.

The analytic proof supplies the full continuous geometry, strict inequalities for retained annuli, equality ownership, and all cross-source conflict cases. No sampled computation is a premise of the result.

**Prior-art comparison.** The whole-column idea goes back to Aubrey de Grey (2018); see our [attribution note](clean-seam-prior-art-addendum.md). The blank fraction here is smaller than that of the original Pritikin partial coloring but larger than known later constructions, including Parts and the recent PC6* geometry. No priority or density-record claim is made. The deleted diamonds are closed sets with nonempty open interiors.
