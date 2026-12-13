# A paired-cluster switch in a trivalent annulus

Let the six genuine open hues have dense union and avoid unit distances within each hue, and let \(F_i\) denote their closures. Use the [robust graphs and cycle locus \(Z\)](robust-contact-cycles-closed-cover.md). Assume only that **each site in \(Z\) supports exactly three labels**. No finiteness or restriction on labels shared at unit distance is assumed.

**Proposition.** Any two sites of \(Z\) supporting complementary triples are at distance at least two. For \(p\in Z\) with \(A=S(p), B=A^c\), the switched angular circulation and limiting torus trace about \(p\) can be constructed even if some sites on its unit circle use **two** labels from \(A\). We give the precise terminal and orientation properties below.

## 1. A gate for a pair of central labels

Write \(\Gamma_x\) for the unit circle centered at \(x\). At every \(p\in Z\) the graph is a full triangle on its supported triple. Its circle is covered by the complementary triple by [the six-switch proof, §1](six-complementary-switches.md). Thus if \(q\in Z\cap\Gamma_p\) carries exactly two labels \(i,j\) of \(A\), with remaining central label \(c\), then \(F_c\) contains a **through-arc** of \(\Gamma_q\) at \(p\): locally \(c\) is the only available label outside the triple of \(q\). It follows that the only possible point of \(\Gamma_p\) in \(F_c\) is \(2p-q\). Indeed a unit contact from \(p\) transverse to that arc violates nonstraddling, and \(q\) itself does not carry \(c\).

Take \(p=0\), and a sufficiently thin fixed closed band
\[
                 K=\{1-\delta\le |x|\le1+\delta\},\qquad 0<\delta<1/10.
\]
No site of \(Z\cap K\) uses all of \(A\), by circle coverage and compactness. Call a site there carrying two \(A\) labels a double site, of pair \(ij\) if these are its two labels. Different pairs of double sites on \(\Gamma_p\) can only occur at antipodes, by the preceding observation. Thus, after shrinking \(\delta\), different pair loci in \(K\) are separated by distance greater than \(3/2\). We may additionally exclude from \(K\) every double pair not occurring on \(\Gamma_p\). These applications of compactness use the closedness of \(Z\) and of all support loci.

Fix \(0<\tau<\delta\). For each pair \(ij\) of \(A\) choose a nondegenerate compact continuum
\[
                         P_{ij}\subset F_i\cap F_j\cap B(0,\tau/4)
\]
using robustness at \(p\); it need not contain \(p\). For any connected compact subset of either \(F_i\) or \(F_j\), all distances from it to \(P_{ij}\) are weakly on one side of one, by [the component sign lemma](short-lifted-cycle-barrier.md). At most one point of the plane is at distance one from **every** point of \(P_{ij}\), since two distinct unit circles intersect in at most two points. We call such a point, if it exists, a gate.

## 2. Two scales and the selection

Use clusters as in [the one-cluster switch](one-shared-annulus-switch.md). For labels of \(B\) take the components of the open \(\epsilon_B\)-neighborhoods of their closed supports restricted to the radius-four closed disk (relative neighborhoods in this disk). For labels of \(A\) use relative clusters in \(K\) at scale \(\epsilon_A\). The order is: fix \(\delta\), take \(\tau\) small, fix sufficiently small \(\epsilon_B>0\), then take \(\epsilon_A>0\) sufficiently small, and use arbitrarily fine meshes and charts compared with these fixed scales. The \(B\) clusters may instead be confined to \(K\) unless inside terminals are required. Their diameters are at most \(1+o(1)\) as the respective scale tends to zero, by connected compact limits. A cluster of an \(A\) label can therefore meet double sites involving it for at most one double pair, by the separation above.

Select \(A\) clusters as follows:

* If \(U\) meets a double site using its label and pair \(ij\), take the minimum and maximum of \(|x-z|-1\) for \(x\in\overline U,\ z\in P_{ij}\). Select \(U\) if their sum is negative.
* Otherwise select \(U\) if it meets \(\{|x|\le1-\tau\}\).

Each selected cluster misses \(\{|x|\ge1+\tau\}\); each unselected cluster misses \(\{|x|\le1-\tau\}\). This holds for all sufficiently small \(\epsilon_A\): otherwise take a fixed case, passing to Hausdorff limits of the cluster closures. The first rule has a strict comparison in the required direction at a point in either radial region, and the same weak comparison on the rest of the limiting continuum by the component sign lemma. Thus the sum has strict limiting sign. In the second rule use nonstraddling against \(p\) itself.

Use the fine annular mesh, carrying words and lifts of the one-cluster switch. In particular all appearances of a hue around an oriented triangular cell belong to the same cluster, containing its chart center. Write \(C_-,C_+\) for the counterclockwise inner and outer boundary circulations, \(c_f\) for the boundary circulation of a positively oriented cell. Then
\[
                           C_+-C_-=\sum_f c_f.
\]
A nonzero \(c_f\) is an integer multiple of the oriented triangle on the three labels of its chart center in \(Z\), with the indicated cluster lifts.

## 3. Resolving conflicting cells

The key assertion is:

> If \(A\) clusters \(U,V\) of distinct labels \(i,j\) are given opposite selections, **the sum of all \(c_f\) using both in their signed support vanishes as a full lifted circulation**.

Here and below this is for all sufficiently small \(\epsilon_A\) at fixed \(\tau,\epsilon_B\) and then all sufficiently fine meshes. Group the closed triangles whose words carry a step \(U,V\) by connected components of their union, including vertex contacts. Every contributing \(c_f\) has a double site as center. Within one group the total signed \(U,V\) coefficient is zero unless it meets a band boundary, by cancellation of interior steps. Consequently, if the group's full sum is not zero, it either meets a band boundary or uses at least two different third clusters from \(B\) in contributing cells. Indeed if all nonzero contributions use the same three cluster vertices, the signed \(U,V\) coefficient determines the whole sum.

If the assertion failed, take a sequence \(\epsilon_A\to0\) and sufficiently fine counterexample meshes with mesh and chart diameters tending to zero. Choose offending groups and pass to a fixed pair \(ij\), fixed selections, and Hausdorff limits of the two cluster closures. In the boundary case both limits contain a common boundary point, since each carrying cell lies within the two clusters. This point gives a strict comparison against \(P_{ij}\), forcing the **same** selection in both clusters.

In the other case take the chart centers of two contributing cells with distinct third clusters. Their limits are distinct. For the same third label, two centers in different \(B\) clusters cannot coalesce at fixed \(\epsilon_B\): the limit lies in that closed hue and its small relative neighborhood belongs to a single cluster. For different third labels, coincidence would put at least four labels at a point of \(Z\), forbidden by trivalence. Both limiting points lie in **both** limiting \(A\) continua. At least one is not the gate of \(P_{ij}\). Hence there is again a strict comparison and the same selection, a contradiction.

Add to \(C_-\) the nonzero \(c_f\) touching at least one selected cluster of \(A\). For any selected cluster its edge totals now agree with \(C_+\); for any unselected cluster they agree with \(C_-\), because any added contributions using it are sums from the assertion just proved. Both give zero on the corresponding edges, by the radial misses. The resulting circulation \(C\) thus uses only \(B\). It has angular winding one, using bearing-hull midpoints of clusters on the band: the angular steps and their winding are justified in [degree transport, §2](switched-degree-transport.md). Only cluster diameter, common small-chart bearings and whole-edge interpolation are needed here.

## 4. The complementary gap

Suppose \(q\in Z\) supports \(B\) and \(0<|q|<2\). At either transverse intersection of \(\Gamma_p,\Gamma_q\) there is **no** cycle site. Otherwise its triple includes both kinds of labels by the two circle coverages. If it has just one \(A\) label, that label fills a through-arc of \(\Gamma_q\) there, impossible against \(p\); interchange \(A,B\) for the other case. Shrink \(\delta\) so \(Z\cap K\) misses \(\Gamma_q\), and so the rays toward and away from \(q\) have strictly opposite comparisons throughout \(K\).

For this argument confine \(B\) clusters to \(K\). Each nonzero edge of \(C\) has a mark in \(Z\cap K\) or a nondegenerate common-contact span joining both boundaries, by [the one-cluster switch, §1](one-shared-annulus-switch.md): any nonzero cell coefficient gives a mark; otherwise carrying groups cancel internally and one joins the boundaries. A span cannot lie entirely on \(\Gamma_q\). Such an arc of two \(B\) labels would have subarcs of a fixed additional \(A\) label by circle coverage and closedness, putting points of \(Z\cap K\) on \(\Gamma_q\). Thus every witness lies weakly on one side of \(\Gamma_q\) with a strict comparison somewhere, also in subsequential compact limits as \(\epsilon_B\to0\) at fixed band. As in [the one-cluster switch, §2](one-shared-annulus-switch.md), witnesses sharing a cluster cannot have opposite signs for small enough \(\epsilon_B\); the whole incident clusters have the witness sign up to an error tending uniformly to zero. A nonzero-winding cycle therefore lies on one side up to that error, but must meet both indicated rays by connected bearing traces, a contradiction.

## 5. The trace and inside terminals

We now use whole-disk \(B\) clusters. By the complementary gap we can take \(K\) to have no cycle site of type \(B\). For a \(B,B\) edge of \(C\), the connected-group argument of [the torus trace, §1](switched-torus-trace.md) applies unchanged: any nonzero annular cell coefficient on it comes from a site with **exactly one** label of \(A\). Consequently each such edge has a common-contact witness with the stated low and high endpoints, passing to the unit-circle limit as \(\tau,\epsilon_B\to0\). Every \(B\) edge limiting event also has an inside terminal, as in [degree transport, §2](switched-degree-transport.md). For this latter assertion triangulate the inner disk as well, lifting \(B\) labels with the same clusters and leaving \(A\) labels literal throughout after the correction. Its inner-plus-selected triangle sum gives \(C\) with these projections. A nonzero \(B,B\) cluster edge thus occurs at a terminal on the inner disk or at a selected center in \(K\) of radius at most \(1+\tau\). The limiting terminal lies in the closed unit disk and shares both actual hue components with the corresponding unit-circle point by compactness. All intervals, horizontal endpoint properties, forest fibers and the monotone lift of [the torus trace, §§2–3](switched-torus-trace.md) then apply: an annular cycle site has **at most** two \(B\) labels, which suffices for those steps.

We record one extra feature of these choices. Suppose \(q\in Z\cap\Gamma_p\) is a double site of type \(ijb\), and the antipode \(s=2p-q\) has the complementary type at a site of \(Z\). Then **no limiting inside terminal of that complementary type can equal \(s\)**. Indeed its only \(A\) label is \(c=A\setminus\{i,j\}\) (identifying that singleton with its element). By §1 the only point of \(\Gamma_p\) that could have label \(c\) is \(s\), and this site is not double. By the choice of the band no double pair using \(c\) occurs there. Thus the second selection rule applies. The through-arc of \(F_c\) at \(p\) on \(\Gamma_q\) contains a point at distance strictly greater than one from \(s\). It follows that no sufficiently late selected \(c\) cluster can approach \(s\): for **fixed** \(\tau\), a sequence with \(\epsilon_A\to0\) approaching a sufficiently small closed neighborhood of \(s\) would have a connected limit containing a point strictly far from that point of the through-arc and a point strictly near \(p\), impossible by the component sign lemma against the arc. The neighborhood is independent of \(\tau\); take \(\epsilon_A\) sufficiently small at each stage. These extra requirements are simultaneous: for a given \(c\) there is at most one such antipode by §1. This proves the feature because the inner-disk radius is bounded below one by the fixed band width.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
