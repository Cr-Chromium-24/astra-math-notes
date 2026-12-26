# Majority-cell robust grids characterize locally finite-perimeter weak colorings by a linear missing-area rate

*Working manuscript. Independently checked by two reviewers; not externally peer reviewed.*

Frozen December 26, 2026. Companion to bv-near-unit-covariogram.md. This is an exact finite-grid regularization/compactness theorem, not a numerical result about the existence of six colors. It distinguishes arbitrary weak proper colorings from those with BV_loc hue indicators by an explicit O(h) local uncolored-area rate plus a simple adjacency-buffer condition.

## 1. Definitions and theorem

Fix k≥2, and a fixed square coordinate grid of side h>0 (origin fixed, no favorable random translation needed). A partial cell labeling assigns to each cell either blank (0) or a hue 1,...,k. The following two constraints are imposed:
- **Robust unit condition**: no points at distance one occur in the closed cells of the same nonzero hue (including a single cell). Close the cell solely for the geometric conflict test; integrals and actual partial labeling use half-open cells.
- **Adjacency buffer**: edge-adjacent nonblank cells have the same hue. Several same-hue neighbors may form a larger region; there is no forced blank between them. Diagonal adjacency could also be forbidden but is unnecessary.

Use partial grids on all of R², or on increasing grid-aligned boxes containing every bounded subset eventually; outside the finite boxes take all cells blank. For fixed bounded Lebesgue-measurable Q, let B_h(Q) be the area of blank cells intersected with Q.

**Theorem.** The following are equivalent:
1. There exists a weak measurable proper k-coloring on R² with every hue indicator in BV_loc.
2. There are partial grids with both robust constraints, mesh h_n→0, and B_{h_n}(Q)=O_Q(h_n) for each fixed bounded Q.

More quantitatively, choose ε=min(1/8,1/k). If a given weak coloring has locally finite perimeter, the construction below yields, for any h with sqrt(2)h<1 and any bounded measurable Q,
    B_h(Q) ≤ (2/ε) h ∑_i |D1_{A_i}|(Q+B(0,4h)).             (1)
For k=6 the constant is 16. If using arbitrary Q the Minkowski neighborhood on RHS may be replaced by an open slightly larger neighborhood (needed only if Q not Borel). The finite truncation to an aligned bounded rectangular grid uses the same inequality for blank cells inside the rectangle; outer boundary is handled separately.

Moreover the same majority rule, applied to **any** weak proper measurable coloring without BV, has B_h(Q)→0 for every bounded Q. Conversely a sequence of partial grids satisfying robust unit condition and B_h(Q)→0 yields ordinary proper k-colorability by finite common translations and compactness, even without the adjacency buffer. With the previously proved ordinary-to-weak transfer, this recovers an exact grid existence criterion in all regularity classes, and the linear missing-area rate with adjacency buffer is equivalent to BV_loc existence.

Neither the existence of ordinary six colorings nor that of BV_loc weak six colorings is decided.

## 2. Majority rule and robust geometry, no BV yet

Write A_i for the measurable hue classes. By local L¹ translation continuity, weak planar-times-angular unit exclusion implies that for every fixed unit u, the set of x with x,x+u both in A_i is planar-null: on any bounded domain the integral of 1_{A_i}(x)1_{A_i}(x+u) is continuous in u, nonnegative, and zero a.e. on S¹. This allows using exact common translations without selecting an exceptional direction.

For each h-cell C, let C⁺ be its concentric open square of side 3h. It contains the cell with a one-mesh buffer on every side; |C⁺|=9h². Give C the hue i if
    |A_i∩C⁺| ≥ (1−ε)9h²;
otherwise give it 0. Since ε≤1/8, at most one hue qualifies.

Suppose same-hue closed cells C,D contain x,y with |x−y|=1. Translate both by a common t∈(−h,h)² (area 4h²). For every such t, x+t∈C⁺, y+t∈D⁺ even if x,y are closed-cell corners. For each endpoint the translations failing hue i have measure at most ε 9h². Combined failures have measure at most 18εh²≤9h²/4<4h². Thus a positive-measure family of translations gives both endpoints hue i at exactly unit distance, impossible by fixed-direction weak properness. This proves robust unit condition for every pair of assigned cells, without knowing their geometric separation along centers. Also no self unit pair if side h<1/sqrt(2).

Two edge-adjacent cells C,D have enlarged-square overlap area 6h². If they had different hues i,j, each enlarged square omits its assigned hue on area≤9εh², so the disjoint original hue sets must overlap in area at least 6h²−18εh²>0, impossible. Hence adjacency buffer. The same argument also rules out distinct diagonal-adjacent hues (overlap 4h²), but only edge adjacency is used later.

For weak proper measurable coloring without BV, a.e. spatial x is a density-one point of one hue. In the cell C_h(x) containing x, its enlarged square C_h(x)⁺ lies inside B(x,3h) and has area 9h². Thus for sufficiently small h its omission fraction of that hue is <ε by differentiation. The cell is assigned. Blank-cell indicators tend to zero a.e, hence B_h(Q)→0 on every bounded Q by dominated convergence. No guarantee of rate in general.

## 3. Linear area control from BV

Assume A_i locally finite perimeter. On an open square W of side a the elementary L¹ BV Poincaré inequality is
    ∫_W |f−f_W| ≤ (a/2)(|D_1 f|(W)+|D_2 f|(W)) ≤ (a/√2)|Df|(W).
Proof for a smooth f, or by BV slicing: ∫|f−f_W| ≤ |W|^{-1}∫∫|f(x)−f(y)|. Connect x to y through the one-coordinate-change point, sum the two differences. On a 1D interval (0,a), ∫∫|g(s)−g(t)| dsdt≤∫2r(a−r)d|Dg|(r)≤(a²/2)|Dg|, by integrating over intervals containing each variation point. Integrating the complementary coordinate proves first estimate. Second is triangle/Cauchy for the vector-valued variation measure. This also justifies the inequality for BV directly.

For every blank cell C, pick i with maximal hue-density p=|A_i∩C⁺|/(9h²). Then p≥1/k≥ε and p<1−ε. Since p(1−p)≥ε(1−ε),
    ∫_{C⁺}|1_{A_i}−p| =18h² p(1−p) ≥18h² ε(1−ε).
Using a=3h and the weaker a/√2≤3h gives
    |D1_{A_i}|(C⁺) ≥6h ε(1−ε).
Sum over all blank cells C that meet Q. Their enlarged squares lie in the open 4h-neighborhood of Q (distance from any cell point to any enlarged square point at most 2sqrt(2)h<4h). At any given point, at most 3 such open intervals of length3h on each coordinate axis can cover it, hence each point is counted at most 9 times even for Radon variation measures supported on grid lines. Therefore
    #blank_cells_meeting_Q ·6h ε(1−ε) ≤9∑_i |D1_{A_i}|(Q+B(0,4h)).
Each blank cell has area h², so
    B_h(Q) ≤ [3/(2 ε(1−ε))] h∑_i P_i(Q+B(0,4h)) ≤ (2/ε)h∑_i P_i(...),
using ε≤1/8. This proves (1). If constructing only a finite box, count blank cells inside it; same area and overlap bound for those cells.

We also have a uniform local perimeter bound for the pure grid hue sets. By adjacency buffer every grid edge contributing to any nonzero hue boundary must border a blank cell. For boundaries in a fixed bounded Q, the neighboring blank cells lie within Q+B(0,2h); each such blank cell contributes at most 4h of boundary length in total across all hue sets. Thus the same counting estimate controls ∑_i P(A_{i,h};Q) by 4h times the number of relevant blank cells, at most (8/ε)∑_i P_i(Q+B(0,6h)). This holds on all-plane grids; finite box outer edges at most the external rectangular perimeter, absent on any fixed Q for large boxes.

## 4. Converse: rate and adjacency buffer force BV compactness

Suppose h_n→0 and partial grids satisfy robust unit condition and adjacency buffer, B_{h_n}(Q)=O_Q(h_n) for every fixed bounded Q. Let F_{i,n} be indicators of the grid's pure nonzero hue sets, using half-open cells. Each has piecewise straight boundary and locally finite perimeter. Every edge contribution to ∑_i |DF_{i,n}| within fixed bounded open square Q borders a blank cell by adjacency buffer, at most 4h_n per blank cell. For all sufficiently large n, every blank cell touching Q is contained in a fixed larger bounded Q' and, for expanding finite boxes, Q' is strictly inside the box. Hence
    ∑_i |DF_{i,n}|(Q) ≤ (4/h_n) B_{h_n}(Q') = O_{Q'}(1).
Combined with bounded L¹ norms, BV compactness on bounded squares yields a common subsequence of all hue indicators converging strongly in L¹_loc by diagonal exhaustion. The limits are binary a.e (extract pointwise subseq), nonnegative, disjoint, with sum1 a.e because blank area→0. Lower semicontinuity gives each limit in BV_loc.

Robust unit condition gives for each n and every fixed unit u, ∫_Q F_{i,n}(x)F_{i,n}(x+u)dx=0. The product integrals pass to the limit by
    ∫_Q |F_{i,n}(x)F_{i,n}(x+u)−F_i(x)F_i(x+u)| dx
      ≤ ||F_{i,n}−F_i||_{L¹(Q)} + ||F_{i,n}−F_i||_{L¹(Q+B(0,2))},
uniformly for u∈S¹. Thus the limit coloring is weak proper (indeed exact fixed-direction null overlap). This proves equivalence.

Without the linear rate and buffer, if B_h(Q)→0 for every bounded Q, the ordinary compactness implication is elementary: for any finite unit graph with all vertices in a fixed disk, translate by x uniform on a fixed disk of positive area. For each vertex v the probability v+x lands in blank area ≤ B_h(Q')/area(translation disk), for fixed larger Q'; union bound tends to zero. Hence one translation avoids all blanks. Its vertices properly k-colored by robust condition. Every finite unit graph has a proper k-coloring, giving ordinary plane k-colorability. Ordinary→weak transfer (OpenAI Sep23 2026) supplies the other direction of this unregularized criterion. No BV inference from merely vanishing blank area is valid.

## 5. Finite constraints, scope and provenance

Closed square pair conflict condition is exact in a finite grid: their difference is a closed rectangle; minimum and maximum Euclidean norms on it are computable from coordinate extrema, so there exists a unit pair iff min≤1≤max, inclusive. Adjacency-buffer constraint is a separate local label rule. Thus for expanding finite grid boxes one can pose joint constraints of robust unit avoidance, blank labels and no adjacent different colors; a linear-in-mesh missing-area bound on every fixed window is a complete existence criterion for locally BV weak solutions. In particular a superlinear obstruction in the sense that the minimum blank fraction divided by h must be unbounded on some fixed bounded window, for all sufficiently fine meshes with these constraints, would rule out BV weak colorability. A positive lower blank fraction independent of h would rule out ordinary colorability. Neither has been established for k=6 here.

This is a regularity-sensitive strengthening, not a substitute for genuine finite unit graph noncolorability. In particular the conflict graph's vertices are cells, not individual points, and the adjacency buffer forbids some additional label pairs; an UNSAT finite mesh cannot by itself rule out ordinary full-plane coloring. A constant that depends on Q and the unknown hue perimeter is essential.

Classical ingredients: fixed-direction weak overlap and ordinary-to-weak transfer from OpenAI Sep23 2026; standard BV compactness, slicing, lower semicontinuity from Ambrosio–Fusco–Pallara (Oxford 2000) Ch.3; the L¹ Poincaré inequality was proved above. Prior Pritikin, Parts, Mundinger et al., and O'Neill et al. almost-coloring work uses missing area to infer finite graph colorability; no novelty claimed for that elementary direction. The earlier weighted-grid-energy-cert.md has a universal angular-energy projection bound, but not this exact buffered-cell missing-area rate, nor equivalence to BV existence. Targeted searches found broad almost-coloring and BV covariogram literature, not the specific majority-buffer/BV characterization; no absolute priority claim. No unrestricted regularization to BV is assumed.