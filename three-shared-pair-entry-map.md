# Pair entry unless four labels are shared on a high edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent; not peer reviewed. This is a proof map for a structural implication in a fixed sample.

Take six pairwise disjoint open sets in the plane with dense union, each avoiding unit distance, terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Write \(S(p)\) for the set of labels whose **closures** contain \(p\), and \(\Gamma_p\) for the unit circle centered at \(p\). A high site has at least four labels. A high edge joins high sites at unit distance. A label pair from \(S(p)\) is active at \(p\) if it occurs as the **exact** list throughout a nonempty relatively open interval of \(\Gamma_p\).

**Theorem.** Suppose there is a high edge. At least one of the following holds in the same sample.

1. Some high edge shares at least four labels.
2. There is a directed high edge \(X\to Y\) and a pair \(ij\subseteq S(X)\cap S(Y)\) such that arbitrarily near \(Y\) on \(\Gamma_X\) there are nonempty open arcs with exact list \(ij\).

This does not require a prescribed original edge to be retained, nor does it say that the entry in 2 is on a three-shared edge, that \(ij\) activates at \(Y\), or that both directions have entry. Condition 2 allows the intervals to accumulate without a fixed one-sided arm. It is stronger than abstract activation of a shared pair somewhere on the emitter's circle.

## Proof and dependency order

Suppose neither conclusion holds. Write (T3) for the upper bound of three shared labels on every high edge and (R) for the absence of any entry in 2. Equivalently, at each high site the closure of the union of its exact active-pair intervals on its circle contains only low sites. Indeed the possible pairs form a finite list, and limit labels persist by closedness. Every high edge is four–four or four–five by counting labels. A six-site not incident to an edge is not excluded this way.

### A. Private passage

Use [four-site activation and local tests](three-shared-active-entry.md), [the local binary hexagon](three-shared-local-hexagon.md), and the [four-site](three-shared-triangle-entry.md) and [five-site](three-shared-five-triangle.md) triangle tests. There are no high triangles, and every four-site activates at least one pair. On any three-shared edge the unique private label of its four-end passes through that end on the opposite circle: for a four-site opposite, this follows from the central-only local test and (R). The five-site opposite requires more:

* [Common neighbors](three-shared-five-poles.md), [list deletion](active-pair-list-deletion.md) and [five-site paths](three-shared-five-path.md) give the local types and preliminary active graphs.
* In the nonpassing case [equal singles](three-shared-equal-singles.md), [at least one double](three-shared-double-primary.md), [the transverse sector test](transverse-sector-interface.md) and [both doubles](three-shared-both-doubles.md) reduce to two double primaries.
* [The isolated vertex](three-shared-isolated-activation.md) and [private passage](three-shared-private-passage.md) then exclude nonpassage. Thus the private label has just one unit witness at the four-end.

### B. The activation lists needed for a wall

Use [dual overlap](three-shared-dual-overlap.md), [exterior-free states](three-shared-exterior-free-states.md) and the [local pure-edge comparison](three-shared-local-pure.md). The latter requires two shared letters only on the particular edge to which it is applied. [Dual circles](three-shared-dual-rim.md) and [the five-pole count](three-shared-five-pole-count.md) restore the needed low-switch and incidence tests, not low order on the whole rim. The [dual exclusion](three-shared-no-dual.md) and [short-path reduction](three-shared-short-path.md) leave exactly one active pair at every four-site, and a path on four vertices plus an isolated vertex at every five-site.

### C. A wall with a suitable origin

A continuum in two closed hues \(c,d\) can have infinitely many doubles (points in both). [Zero-component crossing](zero-component-crossing.md) and [the signed band](binary-wall-signed-band.md) supply the topological and radial comparisons without assuming finiteness. [Radial reflection](three-shared-radial-reflection.md) uses private passage and unit summands of wall sites to control the possible five-neighbors of a four-site double. [Eligible sites](three-shared-eligible-sites.md) selects a four-site with genuine component comparisons and multiple witnesses for each label from any sourced wall.

If any five-site occurs, [the five-site wall](three-shared-five-wall.md) supplies such a wall. Otherwise a high-edge endpoint is four, and [the four-site wall](three-shared-four-wall.md) applies there. In either case that last proof, §5, gives an eligible origin and allows the four-site construction at **every** eligible origin of this sample.

### D. The contradiction

Choose the eligible origin of [the pure radial gap](three-shared-pure-gap.md), and name its labels \(ijcd\) with sole activation \(ij\) and exteriors \(h,g\). As at every eligible origin, the four-site wall supplies a nonempty sourced set of doubles in \(cd\), each having unit double neighbors on both open radial sides. By radial reflection §2 there are no adjacent fives, and each four has at most one five-neighbor in that set. Thus it contains a four–four edge, one end of which is private, meaning that it activates its two extras. The pure radial gap excludes extras \(ij\) and \(hg\). [The mixed-wall cut](three-shared-mixed-wall.md) at this same origin excludes every extra pair with one member from each of \(ij,hg\). These exhaust the possibilities, proving the theorem.

All steps after obtaining the prepared sample work in that sample. The conclusion is a necessary local alternative; it does not by itself exclude a six-coloring.