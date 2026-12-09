# Twenty-five genuine Parts charts cannot all have constant six-color outputs

AI-assisted research note, independently checked; not peer reviewed. Use the [same rational two-fold Parts tile cover](parts-local-step-two-disagreement.md), but make **no assumptions on the actual colors assigned to physical tiles**, no period assumption for any color or selector, and in fact no offered lists are needed for this statement.

Write each actual tile as \(H+kA+nd\), with \(A=(.780412,0)\), \(d=(-.2745605,.3933525)\), where \(n\bmod 2\) is its physical layer. For \(b\in\{0,1\}\), the chart \(C(n,k,b)\) is the nonempty open overlap of this tile and the opposite-layer tile \(H+(k+b)A+(n+1)d\). A chart is an actual open convex polygon, not just a pair of tile types modulo translations.

**Theorem.** In the tiles indexed by any four consecutive columns and any six consecutive rows there are 25 actual such overlap charts, both their parents in the given tile block, whose unit-contact graph is not six-colorable. The graph regards two charts as adjacent if some pair of their strict interior points is at unit distance. Therefore every proper coloring of the strict region with at most six outputs must be nonconstant on one of those charts. In particular for *any* physical tile assignment, every proper strict selector must sometimes vary between the two offered colors inside a single overlap chart in every such block.

This excludes whole-chart-constant outputs, **not** arbitrary selectors. Adjacent graph vertices are adjacent open regions; the originating unit edges need not have a common endpoint for different contacts in one chart. Treating the 25 chart vertices as 25 points of a real unit graph would be wrong.

## Exact geographic witness

The sparse certificate uses 25 of the 40 possible charts with lower index \(0\le k\le 3\), \(0\le n\le4\), and \(b=0,1\). In the proof support, no type-\(1\) chart has \(k=3\), so the *upper* parent columns also lie in \([0,3]\). The exact footprint of all used parent tiles is \([0,3]\times[0,5]\). Translation by \(k_0A+n_0d\) maps these actual charts to those in the desired block (an odd shift of \(n_0\) simply exchanges the layers).

In coordinates scaled by \(10^6\), let \(u_b=d+bA\) and \(K_b=H\cap(H+u_b)\), using the same scale for all terms. The six scaled vertices of \(H\) are \((-390206,-312632),(158915,-474073),(390206,-312632),(390206,312632),(-158915,474073),(-390206,312632)\). The midpoint \(u_b/2\) is strictly inside each polygon. For example \(H\) contains the rectangle \([-.390206,.390206]\times[-.312632,.312632]\) in unscaled coordinates, and the two midpoints and their negatives are strictly inside it. Consequently \(K_b\) is the closure of the strict open overlap: take a segment from any point of the closed intersection toward this common strict point.

For each named chart link the verifier places the two copies of \(K_b\) at their actual indexed centers. Their closed difference polygon is the convex hull of all differences of vertices; it has exactly computed minimum and maximum squared norms. The maximum is at a vertex. If the origin is in the hull then the minimum is zero; otherwise the minimum occurs at the perpendicular projection on some boundary edge, clamped to that edge's endpoints. For all 145 used links the minimum is strictly below and the maximum strictly above the scaled squared unit \(10^{12}\). Thus a below-unit pair and an above-unit pair can both be moved into their actual strict intersections, staying below and above by continuity. Interpolation of the two endpoints independently inside the two open convex polygons yields an actual strictly interior unit pair. This uses only positive contacts; there is no need to assume, sample or verify the absence of any unused edge.

The discovery graph was generated from the first three horizontal residue columns, with exact links to all necessary translates. Each witness link in the main graph records **which** translated placements realize it. During replay these actual indices are recomputed and checked against the two named vertices in the actual block. No quotient incidence is substituted for an actual contact. The certificate also retains the small initial quotient proof (61 links, 15 proof nodes), which only applies to periodic outputs and is not a premise of the stronger actual-chart proof.

## Exact finite proof and replay

A short branch certificate forbids any assignment of six colors to the named charts. At a node, choose a previously uncolored vertex. For each forbidden color a certified incident edge points to an already colored vertex carrying that color. All other previously used colors are tried, together with the next unused color if fewer than six are used. Trying just that one unused name loses nothing by color symmetry; colors already used keep their names. Every resulting assignment is recursively ruled out, and at every leaf all six choices are accounted for. The verifier checks all tree children and blocking edges; it does not ask a solver or infer anything from DSATUR's search order. The actual-tree proof has 71 nodes, uses 145 distinct links and touches 25 distinct charts.

Run:

~~~sh
python3 -B verify_parts_period_three_chart_lift.py
~~~

The two files needed are this standard-library script and the adjacent parts-period-three-mixed-chart-lift.cert.json. All geometry checks use integer and rational arithmetic. The script also prints the exact footprint and rejects mismatching translations. The optional discovery code is not needed.

## Positive-area and topological splitting

If the selector is measurable, there is a uniform \(c>0\) depending only on this finite witness such that at least one witness chart has at least \(c\) area of points outside its largest color. To prove this, choose a most frequent color on each chart. The non-six-colorable contact graph has a used edge with equal chosen colors at its ends. Pick for that fixed contact a strict unit pair \(p,q\) and two congruent open disks of equal positive radius around \(p,q\) contained in the respective charts. For every sufficiently small common translation, the corresponding unit edge prevents the most frequent color being chosen at both endpoints. Integrating over translations, the total exceptions to the respective most frequent colors in the two disks are at least one full disk area. A uniform \(c\) is half the smallest such area over the finitely many used links. For an almost-everywhere proper measurable selector (unit violations null in the product of position and direction), a strict unit pair persists under small changes of direction and position. Fubini permits a nearby good direction, then the same argument on possibly smaller fixed congruent disks. This quantitative proof does not assume properness at a prescribed null family of directions.

In particular a weak proper selector must actually use both offered colors on positive-area subsets of a single witness chart; two identical tile offers cannot be the required split. For an exact selector whose color classes have the Baire property, one also gets a chart with two nonmeager colors: otherwise each chart has a unique comeager color, and at a contact of two matching colors a small translation of the strict witness pair can meet both comeager sets. This contradicts exact properness. For Baire color classes the two nonmeager colors are comeager in respective nonempty open subpatches. These are necessary internal variations, not an obstruction to all measurable or arbitrary selectors.

