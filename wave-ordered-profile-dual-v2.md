# Sharp all-profile dual bound for the fixed Pritikin–Parts two-stack skeleton

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen v2, 26 December 2026. Scope repair after independent review: nonoverlap is now explicitly ordered A-left/B-right at every common full horizontal section; the reversed-order alternative is not covered. Constructive lane: a rigorous near-optimality certificate for a broad class of partial constructions, not a universal six-coloring obstruction. It identifies a change of combinatorial/metric row geometry, rather than more complicated front curves, as necessary for improving this template materially.

**Theorem.** Put \(H=1/2,\ W>0\). Preserve the two-stack scaffold specified below, but permit arbitrary independently varying measurable horizontal interval fronts on every tile (no polygonality, convexity, periodicity, prescribed circular arcs, or fixed hole shape). Under the declared ordered-section, unit-block diameter, and cross-column separation conditions, the missing area has uniform asymptotic lower density at least
\[
 \delta_0=\frac{357543}{2500000000}=0.0001430172,
\]
and in fact at least \(\delta_0+8C/W\), where \(C>2\cdot10^{-12}\) is an explicit absolute constant. Parts [arXiv:2010.12668, §2.3, Table 1](https://arxiv.org/pdf/2010.12668) reports its optimized curved 17-gon blank fraction \(\delta_6\approx0.000143017209\). The present bound (even dropping \(8C/W\)) is about \(9\cdot10^{-12}\) below that rounded report in absolute fraction, or about 0.0000063% relative. Neither a new better six-cover nor an independent certification of Parts's numerical construction is asserted.

This is an all-profile bound *within the stated skeleton*. It does not cover reversed or interleaved sectional order, empty/disconnected horizontal sections, short-distance (Siamese) same-hue adjacent tiles, changed row supports or palette phases, or arbitrary plane colorings. The periodic connected-shape subclass below does not require an additional long-pair assumption in the high-coverage range.

Primary antecedents: D. Pritikin, *All Unit-Distance Graphs of Order 6197 Are 6-Colorable*, JCTB 73 (1998), 159–163, [DOI 10.1006/jctb.1998.1819](https://doi.org/10.1006/jctb.1998.1819), Fig. 2–3. J. Parts, *What percent of the plane can be properly 5- and 6-colored?* [arXiv:2010.12668](https://arxiv.org/abs/2010.12668), §2.3, optimizes a family of polygonal/curved parameters. Our lower certificate is a continuum dual argument. O'Neill–Kirkby–Astra–Fable, [24 November 2026 preprint, §2](https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf), defines a restricted wave family and studies random-edge probabilities rather than this unrestricted-front zero-conflict partial cover. No comprehensive priority claim is made.

## 1. Scaffold and explicit hypotheses

Use physical coordinates (u,y). In integer column i use horizontal coordinate \(v=u-iW\in(0,W)\) and relative vertical coordinate \(w=y-3i/4\). A tiles have rows \(jH<w<(j+1)H\), gauge label \(A_{j\bmod3}\). B tiles have rows \((j-1/2)H<w<(j+1/2)H\), label \(B_{j\bmod3}\); palettes are disjoint triples. Each A tile has open horizontal section \(l_{A,i,j}(t)<v<r_{A,i,j}(t)\) at \(w=jH+t\), \(0<t<H\). Each B tile is described from the right wall by \(l_{B,i,j}(t)<W-v<r_{B,i,j}(t)\) at \(w=(j-1/2)H+t\). The measurable profiles obey \(0\le l<r\le W\) for almost every t. Require **ordered** nonoverlap in the same column, a.e.: at every common full horizontal section the A interval lies to the left of the B interval, i.e. its right endpoint is at most the B interval's physical left endpoint. Thus r_A(t_A)+r_B(t_B)≤W with the actual staggered row arguments. Mere disjointness is insufficient: the reversed order B-left/A-right would instead satisfy l_A(t_A)+l_B(t_B)≥W, and is not assumed impossible here. Rows and vertical boundaries can be omitted without area loss.

Each declared tile has diameter at most 1. For horizontally neighboring columns, each pair of tiles with the same palette type and the same row label modulo 3 has all cross distances at least 1. Only two nearest row matches across each boundary are used: for A or B row j in column i, row j and row j-3 in column i+1. The distance hypotheses can be imposed on the conull full sections alone. No endpoint/seam ownership claims needed. These are the usual inner/outer unit-block constraints. No additional regularity is needed.

For two fixed periodic profiles (one A shape and one B shape, all their translated copies), with the above ordered nonoverlap and \(W\ge9/5\), that are connected open tiles in a genuinely proper partial coloring with nonempty horizontal sections throughout the rows, the diameter hypothesis is automatic. If either profile area is at most 1/4, their combined area per W-by-H cell is at most 1/4+1/2, since the other tile has diameter ≤1 and height H. Blank fraction is then at least \(1-3/(2W)\ge1/6\), much larger than our bound. Otherwise both have area >1/4 and horizontal span >1/2. For any same-type adjacent-column pair, the horizontal supremum of separations is at least the sum of their two spans, since the columns are disjoint and ordered. Thus a cross distance >1 is realized. Connectedness of both tiles makes the distance image an interval, so properness forces all cross distances >1. Thus in this periodic connected high-coverage subclass the long-pair condition is automatic. It is not claimed automatic for independently varying profiles.

## 2. Necessary linear constraints

First take just two fixed profiles, or averaged profiles. Write \(F(s)=\sqrt{1-s^2}\) for \(0\le s<1\). For A and B separately, the inner diameter bound implies on any two full sections at y,z in (0,H)
\[
 r(y)-l(z)\le F(|y-z|).
\]
Indeed take section endpoints by limits. For A in adjacent columns with matching hue, horizontal gap from source right endpoint to target left endpoint is \(W+l(z)-r(y)\ge0\). The actual vertical differences for the two nearest matches are \(3/4+z-y\) and \(-3/4+z-y\); the smaller absolute difference is \(3/4-|y-z|\in(1/4,3/4]\). Long-distance separation gives
\[
 r(y)-l(z)\le W-F(3/4-|y-z|).
\]
For B the horizontal gap instead reads \(W+l(y)-r(z)\). Swapping arguments and using both row matches produces the same two inequalities on the B profile. No farther same-type copy is needed.

Let \(S(y)=(y+1/4)\bmod H\). A/B ordered nonoverlap gives \(r_A(y)+r_B(S(y))\le W\). Averaging A/B profiles \(r=(r_A+r_B)/2,\ l=(l_A+l_B)/2\) preserves the two linear inner/outer inequalities and gives \(r(y)+r(S(y))\le W\) by also applying nonoverlap at S(y). Average again with the reflected profile \(y\mapsto H-y\): inner/outer constraints and half-period nonoverlap are invariant, and area unchanged. We may use symmetric l,r about H/2. Intersect conull sets of full sections with the finitely many half-period/reflection images. The dual below uses further affine argument maps of absolute derivative 1 on subintervals, so evaluations are still valid a.e.; no product-almost-everywhere assertion is evaluated illicitly on a diagonal.

Set \(x(y)=W-r(y)\). On \(0<y,z<1/4\) apply the two inequalities with the reflected argument H-z to get
\[
 x(y)+l(z)\ge\max\{W-F(1/2-y-z),\ F(1/4+y+z)\}.\tag{1}
\]
The half-period nonoverlap gives \(x(y)+x(1/4-y)\ge W\). Thus
\[
 G(y)=x(y)+x(1/4-y)-W\ge0,\qquad 0<y<1/8.
\]
Counting one full tile of each type per W-by-H cell, after averaging/reflection its blank fraction is
\[
 \delta=1-\frac{2\int_0^{1/2}(r-l)}{W/2}
 =\frac8W\left(\int_0^{1/4}l(y)\,dy+\int_0^{1/8}G(y)\,dy\right).\tag{2}
\]
No row seam contributes area or is claimed colored.

## 3. Continuum dual certificate by matched intervals

Take any \(0<2n<L<1/4\). Put \(a=1/8-(L-2n)/2,\ s=1/8+L/2\). The y intervals (0,n) and (a,1/8) are disjoint since \(a-n=1/8-L/2>0\). Their dual charges cover exactly the l interval (0,L) without double counting.

For \(0<y<n\), use the INNER term of (1) at \(z=y\), then at partner \(y'=1/4-y,\ z'=L-y\). Adding,
\[
 G(y)+l(y)+l(L-y)\ge W-F(1/2-2y)-F(1/4-L+2y).
\]
The two l-images are (0,n) and (L-n,L), with absolute derivative 1. For \(a<y<1/8\), use the OUTER term at \(z=s-y\), then at partner \(y'=1/4-y,\ z'=s-y'\). The two y-plus-z sums equal s, so
\[
 G(y)+l(s-y)+l(s-1/4+y)\ge2F(3/8+L/2)-W.
\]
The l-images partition (n,L-n), again with absolute derivative 1. Integrate and use nonnegativity of unselected l and G:
\[
 \int_0^{1/4}l+\int_0^{1/8}G\ge
 nW-I(n,L)+(L-2n)(F(3/8+L/2)-W/2),\tag{3}
\]
where
\[
 I(n,L)=\int_0^n [F(1/2-2y)+F(1/4-L+2y)]\,dy.
\]
Equivalently the right side is \(W(2n-L/2)+C(n,L)\), with
\[
 C(n,L)=(L-2n)F(3/8+L/2)-I(n,L).
\]
This is a pointwise-profile dual, requiring no finite discretization, regularity of unknown fronts, or optimality conjecture.

## 4. Exact rational numerical seal

Choose \(n=33448254/10^{10}=0.0033448254,\ L=133435473/10^{10}=0.0133435473\). They satisfy the strict domain conditions and \(8(2n-L/2)=357543/2500000000\) exactly. The companion **verify-wave-ordered-profile-dual.js (unchanged numerical certificate)** certifies \(2.00\cdot10^{-12}<C(n,L)<2.02\cdot10^{-12}\) by exact rational arithmetic. In fact
\[
 C\ge2012541938735756375\cdot10^{-30}.
\]
For independent checking, use
\[
 F(t)=1-\sum_{k\ge1}c_k t^{2k},\quad c_1=1/2,\quad
 c_{k+1}/c_k=(2k-1)/(2k+2).
\]
Coefficients positive and nonincreasing. On [0,1/2], truncating at k=32 is an upper polynomial for F. Subtract uniform tail bound \(c_{33}(1/2)^{66}/(1-(1/2)^2)\) for a lower polynomial. The integral I is half the sum of two F integrals on [1/2-2n,1/2] and [1/4-L,1/4-L+2n], both in [0,1/2]. Integrate the polynomial termwise exactly; use the lower F bound at 3/8+L/2. The checker uses reduced BigInt fractions, no floating point/transcendent calls. Its printed enclosure in units 10^-30 is:
- C_lo in [2012541938735756375, 2012541938735756376] × 10^-30;
- C_hi in [2012541938736119320, 2012541938736119321] × 10^-30;
- uniform F tail in [27199991, 27199992] × 10^-30.

Here C_lo and C_hi are certified rational lower and upper bounds, not exact C. Substitution into (2)–(3) gives the asserted δ bound. The selection n,L was identified from exploratory profile optimization and active interval mappings at Parts's published profile. At Parts's numerical parameters (n≈0.0033448254, total cutoff L≈0.0133435475), the two active left-front circular portions are matched by the first interval, and the linear middle portion by the second. This explains near tightness but is not needed for the exact proof.

## 5. Uniform nonperiodic extension inside the scaffold

Let each tile's profiles independently vary with (i,j), retaining every hypothesis of §1 including ordered nonoverlap. Average A and B separately over arbitrary N consecutive column indices and N consecutive row indices. A common conull set of complete sections exists (countably many profiles), and inner inequalities average exactly. For outer inequalities the partner average is displaced in index space by at most one column and three rows, so differs from its undisplaced average by at most 8W/N: each function lies in [0,W], and symmetric difference of the two N-by-N index boxes has at most 8N entries (harmless even for N<3). Both signs of vertical offset were available before averaging. For B reverse which endpoint is sourced, or translate the averaging box; same bound. Nonoverlap matches j or j+1 depending on half-period phase and introduces error ≤2W/N. After averaging A/B and reflecting y, (1) holds with additive right-side error \(\varepsilon_N=10W/N\), and \(G\ge-\varepsilon_N\); \(l\) remains nonnegative. More precisely INNER is exact, OUTER may require subtracting ε_N, and nonoverlap may require subtracting ε_N.

Integrate the same dual (3). The two outer inequalities on the second interval cost at most \((L-2n)\varepsilon_N\). Unselected G contributes at worst \(-\varepsilon_N/8\). Even allowing ε_N on both inner inequalities would add at most \(2n\varepsilon_N\). Use the simple total error bound \((L+1/8)\varepsilon_N\). Formula (2) now gives \(\delta_{\rm avg}\ge\delta_0+8C/W-O(1/N)\), uniformly in initial indices for fixed W.

The physical index block i0≤i<i0+N, j0≤j<j0+N is the union of N column rectangles with relative vertical window \(j_0H<w<(j_0+N)H\). It has area \(N^2WH\). A rows are the selected N rows per column; B rows have a fixed half-row shift, so actual B coverage differs from the sum of selected N full B tile areas by at most \(2NWH\) (loose bound for the two boundary fragments). Hence actual block blank fraction differs from δ_avg by at most 2/N. This proves a uniform block lower bound approaching δ0+8C/W.

For fixed N, blocks with initial indices multiples of N partition the plane up to null boundaries and have a fixed finite diameter depending only on N,W. The union of full blocks inside a radius-T disk contains its concentric smaller disk of radius T minus that diameter, up to boundaries. Sum the block inequalities, divide by πT², take liminf as T→∞ uniformly over disk centers, then let N→∞. This gives the claimed uniform asymptotic lower density. No convergence of profiles, periodic limit, or locally finite boundaries is assumed.

## 6. Relevance and remaining positive route

This says that arbitrarily intricate slice/front optimization cannot materially improve the known Parts density while retaining these ordered sectional supports, row supports, half-stagger, and long-pair scaffold. A new design must change at least one structural feature (color incidence, reversed/interleaved sectional order, additional interval components, close/Siamese tile pairs, or row support changes) rather than only curving seams. Not a bound for unrestricted plane six-colorings or a finite seven-chromatic graph.

Exploratory (not certificates): a symmetric knot-profile LP reduces to symmetric max-weight assignment. For knots in [0,H), x_i+l_j≥max(W-F(d),F(3/4-d)), x_i+x_partner≥W, x,l≥0; average left/right assignment potentials. Inner constraints extend by concavity; the nearer-shift outer bound is semiconcave with curvature ≤4, so extends with margin 2h² for mesh width h. N=256 and N=512 candidates approach Parts's reported fraction. An analytic envelope optimizer for fixed cutoff l reproduces Parts's reported 0.000143017209 when using its rounded parameters and two radius-1/2 cutoff arcs. Finite pilot phase, alternate-height, and simple shear tests did not improve. No universal conclusion on those other geometries.

A distinct near-full Pritikin two-overlay selector was explored: for two proper partial layers with identical labels, disagreement cells carry a directed implication graph; optional blanks give a weighted min vertex cut. Equal nonzero statuses can be ignored (any offered conflicting color would contradict the corresponding original layer). Numerical small-translation experiments found directed unit walks between forced-layer holes, and conservative overlap-cell mincuts through fine subdivisions remained at the original one-layer gap density in tested cases. No certified improvement or general impossibility came from those experiments.
