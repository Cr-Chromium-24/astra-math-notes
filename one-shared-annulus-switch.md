# Switching one cluster at a time across a nonclear annulus

Use the six closed supports and robust cycle locus \(Z\) of [the unit-pair theorem](unrestricted-unit-pair.md). Write \(\Gamma_p\) for the unit circle centered at \(p\).

**Proposition.** Suppose **no two sites of \(Z\) at unit distance share two or more closed labels**. Then:

1. Every site of \(Z\) has exactly three supported labels.
2. Sites of \(Z\) with complementary supported triples are at distance at least two.
3. In particular a unit pair of \(Z\) exists and every such pair shares **exactly one** label. For each \(p\in Z\), every cycle site in a sufficiently thin closed annulus around \(\Gamma_p\) uses one label at \(p\) and two of its complementary triple.

The proposition does not exclude the one-label case. Its main additional tool is an angular circulation using only the labels outside \(S(p)\), even when the annulus meets \(Z\).

## 1. A local graph projection by radial sides

Fix any \(p\in Z\), put \(A=S(p)\), \(B=\{1,\ldots,6\}\setminus A\). Take a sufficiently thin closed annulus
\[
                   K=\{1-\delta\le |x-p|\le 1+\delta\}
\]
with \(0<\delta<1/10\). Every site of \(Z\cap K\) has **at most one** label of \(A\). This follows from the assumption on \(\Gamma_p\), by compactness and closedness of \(Z\) and of the support loci. We can decrease \(\delta\) further at will.

For fixed small \(\epsilon>0\) take the components of the relative \(\epsilon\)-neighborhoods of the closed hues **restricted to \(K\)** as in [the complementary gap, §2](unrestricted-complementary-gap.md). For all sufficiently small \(\epsilon\) every such cluster of a label in \(A\) misses at least one of the two boundary circles of \(K\). Otherwise a subsequential Hausdorff limit of the compact connected closures would be a connected set of that hue joining the two boundary circles, impossible by nonstraddling against \(p\).

Take a sufficiently fine oriented mesh with words and cluster lifts as in [the shared-hue argument](shared-hue-unit-pair.md). Choose chart centers in \(K\); every cluster used in a triangle contains the triangle and the chart center, by choosing charts sufficiently small compared with \(\epsilon\) and using uniform local path connectedness in \(K\). Denote by \(C_-,C_+\) the lifted circulations on the inner and outer boundary circles, both oriented counterclockwise, and by \(c_f\) the boundary circulation of a positively oriented triangle \(f\). Then
\[
                          C_+-C_-=\sum_f c_f .
\]
If \(c_f\ne0\), its center lies in \(Z\): in a tree all net counts vanish, and each label has a unique lift on the whole triangle. Thus in its entire signed support \(c_f\) touches at most one cluster of a label in \(A\).

Declare a cluster \(U\) in \(A\) to be outer-selected when it misses the outer boundary. Define
\[
           C=C_-+\sum_{f:\ c_f\text{ touches an outer-selected cluster}}c_f .
\]
Every edge of \(C\) touching a cluster \(U\) in \(A\) has coefficient zero. Indeed for an outer-selected \(U\) every cell contribution on such an edge has been added, so the coefficient equals that of \(C_+\), zero since \(U\) misses the outer boundary. Otherwise \(U\) misses the inner boundary and no nonzero cell contribution on that edge can have been selected: no such cell touches another cluster in \(A\). The coefficient then equals that of \(C_-\), also zero.

The new circulation has angular winding **one**. Use for each cluster the midpoint direction of its bearing arc on the entire annulus, not merely one boundary. This arc has length strictly less than \(90^\circ\) for small \(\epsilon\), since cluster diameters are at most \(1+o(1)\) and radii at least \(1-\delta\). Its points are actual bearings in the cluster closure by connectedness. Use short angular steps between these midpoints. The inner boundary word has winding one by radial interpolation on each mesh edge. Every \(c_f\) has winding zero since all its midpoints lie in a common open semicircle about the bearing of its chart center. This proves the assertion without requiring the modified circulation to be the trace along a single physical curve.

For each nonzero cluster edge in \(C\) one has a **mark** or a **span**:

* a point of \(Z\cap K\) supporting both labels in the two prescribed clusters;
* or a nondegenerate common-contact continuum in both clusters joining the two boundary circles of \(K\).

Indeed any nonzero cell coefficient on that edge supplies a mark. Otherwise the edge was nonzero on \(C_-\) and all cells have zero total there. Some connected group of carrying triangles has nonzero net count at the inner boundary, and by cancellation must reach the outer one as well. Passing to Hausdorff limits at fixed \(\epsilon\), as in [unrestricted gaps, §3](unrestricted-unit-cycle-gaps.md), gives the span. This holds on every sufficiently fine mesh since only finitely many relevant clusters occur for fixed \(\epsilon\).

## 2. Exclusion of an enclosing triple

Suppose \(q\in Z\) has exactly three supported labels containing \(B\) and \(0<|p-q|<2\). Shrink \(\delta\) further so the rays from \(p\) toward and away from \(q\) have strictly opposite unit comparisons to \(q\) throughout \(K\), with a positive margin.

Every mark of a \(B,B\) edge misses \(\Gamma_q\), since it shares two labels with \(q\). No span of such an edge lies on \(\Gamma_q\) either. Indeed \(G_q\) is a triangle, so an arc of the two labels cannot have a point with precisely these two supports: the nearby common continuum of that central pair yields strict straddling in such a two-label ball, as in [the complementary gap, §1](unrestricted-complementary-gap.md). A further label at each point gives a subarc with a fixed third label by closedness. This would put a robust triangle sharing those two labels on \(\Gamma_q\), contrary to the hypothesis.

Every span is on one weak side of \(\Gamma_q\) by nonstraddling against \(q\). Thus a mark or span has a strict point on its chosen side and the same is true of its limit along any subsequence with \(\epsilon\to0\) and the two labels fixed: a limiting mark is still a mark in the closed-support sense and a limiting span still joins both boundaries. As in [the complementary gap, §3](unrestricted-complementary-gap.md), for sufficiently small \(\epsilon\) no cluster can be incident to two witnesses on opposite sides. Otherwise a connected limit of the cluster closures in a single closed hue at \(q\) would contain both strict signs. Also such a cluster is uniformly on the chosen side up to \(o(1)\), by the same reasoning with any violating point in its closure.

Take a cycle of nonzero angular winding from \(C\). All its labels lie in \(B\). Its incident cluster closures therefore all lie on one side up to \(o(1)\), yet must meet both of the indicated rays. Indeed each step between cluster midpoints can pass through a common witness bearing without changing angular increment, since it splits into two steps shorter than \(90^\circ\) each. The resulting nonzero-winding angular walk uses only bearings of the cluster closures. This is a contradiction.

## 3. Consequences

No site \(p\in Z\) has five or more labels: [unrestricted gaps](unrestricted-unit-cycle-gaps.md) supplies a unit neighbor with at least three labels, sharing at least two. If \(p\in Z\) has four labels, the same result supplies a unit neighbor \(q\in Z\), necessarily with exactly three labels containing both labels outside \(S(p)\). This is forbidden by §2. Thus all sites have exactly three labels. Applying §2 again excludes every complementary pair at distance below two. The final assertion follows from [the unit-pair theorem](unrestricted-unit-pair.md), the hypothesis and compactness.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
