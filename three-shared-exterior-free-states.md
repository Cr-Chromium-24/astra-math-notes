# Exterior-free pair states on a five-centered circle

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one six-hue sample terminal for [ordinary preparation, §2](nonfull-edge-preparation.md). Lists refer to closed supports. High means at least four labels, and low means at most three. Fix a five-site \(O\), with five central letters and one missing letter \(q\). Its active graph \(E\) consists of the central pairs occurring as exact lists throughout open intervals of its unit circle \(\Gamma_O\).

**Local hypothesis.** At each high point \(X\) of this circle, \(q\) occurs throughout a relative neighborhood of \(X\). High points elsewhere are unrestricted. The hypothesis holds at every five-site if all high edges share at most three labels and there are no entries, by [private passage](three-shared-private-passage.md).

**Claim.** The closed states below satisfy the five-site comparisons and intersection-list rules of [five-pole endpoints, §§2–4](edgeless-five-ends.md), without assuming a low rim. In particular every pair state is entirely low, and \(E\) is a path on four vertices plus an isolated vertex, a path on five, or a pentagon. No assertion about the number of points in an intersection is included in this claim.

## 1. The change of states

For \(e\in E\), take \(U_e\) to be the closure of the relative interior in \(\Gamma_O\) of
\[
                     \{x:e\subseteq S(x),\ q\notin S(x)\}.
\]
Take \(K\) to be the closure of the complement of the union of the \(U_e\). The exclusion of \(q\) **before** closing is important.

Every \(U_e\) is low by the hypothesis. Every point of \(U_e\) has its pair and a robust edge in that pair by the approaching common intervals. Here a robust edge means common nondegenerate compact continua arbitrarily near the point. An exact central pair persists on an interval since a central singleton is impossible against \(O\).

An exact all-central triple \(T\) anywhere on the rim must contain an \(E\) edge. Otherwise its exact locus would be open: only those labels could occur nearby, and singletons and pairs have just been excluded for this locus. Its closure would miss all high points by the local hypothesis, hence contain only the same triple, making it the whole circle. This contradicts transverse exclusion at a unit chord. Consequently \(K\) carries \(q\): on an interval free of \(q\) a dense open set has locally constant lists, each containing an \(E\) edge. Thus such an interval lies in the union of \(U_e\). The interiors used in defining the pair states are disjoint from \(K\); conversely, no \(U_e\) meets the interior of \(K\).

These states are closures of their interiors and cover the circle. Generic parameters, at which lists and memberships are locally constant at all six slots spaced by 60 degrees, are dense and open by finite closedness. At a generic slot \(K\) excludes every pair state, neighboring slots have disjoint lists by transversality, and one may choose any available state. A meeting of \(K\) with \(U_e\) has exactly the triple \(q+e\). Two different pair states can meet only at an all-central triple comprising their union. There is no multiplicity statement about different pair states having a common interval.

## 2. Comparisons

Use [the local contact tools, §1](three-shared-active-entry.md), including complementary coverage of the unit circle at every exact triple, local absence of a nonrobust pair as a robust edge, and the impossibility of a two-label ball on the circle of a site robust in those two letters.

Two low slots 60 degrees apart cannot both retain \(q\) and the same central \(h\). Indeed if \(qh\) is nonrobust at the first or robust at the second, near the first on the second's circle some other label is compulsory. A singleton in the two is impossible against the second, and their exact pair would respectively require local robustness or contradict the two-label ball test. But any third letter is central and unique, so its through-arc is impossible against \(O\). Thus the first would have to be robust and the second nonrobust, contrary to reversal. This test is used at intersections involving \(K\) and a pair state, not at unrestricted high points of \(K\).

Two triples 60 degrees apart, one all-central, cannot share two letters. The other's complementary coverage on its circle at the all-central one would either be impossible or force the one remaining central letter through against \(O\).

At opposite generic positions, chosen pair states have intersecting pairs. Otherwise the four through labels exclude all four in short open sectors about both tangent directions at \(O\), by strict bracketing with points on the corresponding arcs. Only the fifth central letter is left in these sectors. Two opposite rays there not perpendicular to its fixed unit witness strictly straddle that witness on the connected set through \(O\), impossible.

## 3. Graph and exceptional points

The partition argument of [five-pole endpoints, §3](edgeless-five-ends.md) now applies. For precision, partition into parts of sizes two and three with no active edge between them, if possible. Use the two unions of pair states from the separate parts as extremes, with \(K\) in the middle. Extremes are disjoint by low order of all pair states. At 60-degree separation generic choices differ, since in each part any two pairs intersect. A meeting of the middle with the same extreme cannot repeat at 60 degrees, by the low comparison of §2. Thus the sign of the generic order comparison at spacing 60 is constant: a reversal at a common limit of the signs requires an exchange of the same two consecutive ranks, since only consecutive ranks can coexist at each limiting position. This contradicts going around six slots. So there is no such partition. Active degree at most two follows from the robust-degree condition on activated labels. Paths and cycles of sizes at most three alone would permit the forbidden partition. A four-cycle is excluded by [the five-site projection test](five-cusp-projections.md) under ordinary terminality. This proves the graph claim.

In particular \(E\) contains no triangle and no three states meet. In the five-vertex cases use the cyclic labeling \(v_0,\ldots,v_4\), \(e_i=v_iv_{i+1}\) modulo five, with the missing edge assigned empty state. Thus
\[
                     N_i=K\cap U_{e_i},\qquad T_i=U_{e_i}\cap U_{e_{i+1}}
\]
are the only possible intersections. A high point can occur only in the interior of \(K\). Neither the low-slot comparison nor any complementary-triple argument above is being applied to a putative high switch.
