# The locally non-\(\sigma\)-finite core of the critical transition

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This sharpens the [non-\(\sigma\)-finite-length obstruction](critical-locus-nonsigmafinite-length.md) for P1/P2 in the [four-pair profile catalog](four-pair-profile-catalog.md). It concerns arbitrary **weak measurable** colorings constrained to either of those two palette lists. No priority normalization, finite perimeter, or curve hypothesis is imposed on the coloring or on its critical locus.

Let \(K=\Lambda_{24}\) be the closed direct transition locus for phases 2 and 4, and set
\[
 K_*=\{x\in K:\ \mathcal H^1|_{K\cap B(x,r)}
                 \text{ is not }\sigma\text{-finite for every }r>0\}.
\]
Write \(A_i\) for phase \(i\). At a center \(w\), put \(v_w(t)=\mathbf 1_{A_2}(w+e^{it})\) on its unit circle. An **essential change angle** is one at which both values have positive angular measure in every neighborhood. A **signed approximate jump** is an angle at which the two opposite values have one-sided angular density one on the two different sides.

**Theorem.** In a weak P1 or P2 coloring, \(K_*\) is closed and \(K\setminus K_*\) has \(\sigma\)-finite \(\mathcal H^1\). For almost every \(w\in A_3\), every essential change angle of \(v_w\) lands on \(K_*\). In particular \(K_*+S^1\) has positive planar area. More precisely, for **each fixed Borel \(\sigma\)-finite-length subset \(L\subseteq K\)**, almost every \(w\in A_3\) has no signed approximate jump of \(v_w\) landing on \(L\). The exceptional set of centers in this last assertion may depend on \(L\).

## 1. A signed approximate jump cannot charge a thin subset

Fix such an \(L\). Decompose it into countably rectifiable and purely \(1\)-unrectifiable parts. The latter's unit-circle shadow is planar null by [Simon–Taylor's circular projection result](https://arxiv.org/html/1707.01407), Theorem 5.1, applied to simple circular arcs, and the annulus covering estimate for length-null subsets. See [the full finite-piece and chart details](critical-locus-nonsigmafinite-length.md#2-the-jumps-can-be-taken-on-transverse-rectifiable-charts). On the rectifiable part use bounded Lipschitz charts \(\gamma(s)\), discarding the length-null exception to spatial density one of \(A_2\cup A_4\) at their roots, provided by the [exact rectifiable transfer](critical-locus-nonsigmafinite-length.md#appendix-exact-transfer-at-length-almost-every-root). Its circle shadow is again null. The incidence map
\[
                 G(s,t)=\gamma(s)-e^{it}
\]
has planar-null image of its nondifferentiability and zero-determinant parameters, by Lipschitzness and the area formula. This includes all parameters with \(\gamma'(s)\cdot e^{it}=0\). We are thus left with transverse incidences.

If the centers with a signed approximate jump on \(L\) were not planar null, some chart and sign choice would have a positive-measure set \(\mathcal J\) of such parameters \((s,t)\), since a parameter-null set has planar-null image under \(G\). For measurability, the signed approximate-jump tests can be expressed using the one-sided integrals of \(v_{G(s,t)}(t+\tau)\) at dyadic angular widths, and convergence of their averages to the two specified opposite values. By Egoroff, restrict to a positive-measure subset of \(\mathcal J\) where both one-sided angular failure lengths on windows of width \(h\) are \(o(h)\) **uniformly**. Monotonicity of failure lengths and the factor-two bound between consecutive dyadic widths extend this to every real \(h\downarrow0\).

Fix one incoming angle \(t_0\) on a positive-measure parameter section \(E\) of this subset, by Fubini. At any density-one parameter \(s_0\in E\), put \(x_0=\gamma(s_0)\). The map
\[
 F(s,\tau)=\gamma(s)-e^{it_0}+e^{i(t_0+\tau)}
\]
has invertible derivative at \((s_0,0)\), with columns \(\gamma'(s_0),Je^{it_0}\), where \(J\) denotes the positive quarter-turn. For some fixed \(C>0\) and every small \(r>0\), it maps the radius-\(Cr\) parameter ball onto a set containing \(B(x_0,r)\). This follows from differentiability and Brouwer exactly as in [the exact-step proof](critical-locus-nonsigmafinite-length.md#3-freeze-an-incoming-direction-to-produce-true-two-phase-blowups). With \(\ell\) the linear functional annihilating \(\gamma'(s_0)\) and taking value 1 on \(Je^{it_0}\), one has \(\ell(F-x_0)=\tau+o(r)\) uniformly on that ball. Thus away from a spatial strip of area \(o(r^2)\) all available preimages have the correct sign of \(\tau\). The portion of the parameter ball with \(s\notin E\) has area \(o(r^2)\). For \(s\in E\), the total angular failure length within \(|\tau|<Cr\) is \(o(r)\) uniformly, so its parameter bad area is again \(o(r^2)\) by Fubini. These bad sets have planar image area \(o(r^2)\) by Lipschitzness. The resulting spatial blowup of \(A_2\) is therefore a full halfplane, with boundary tangent to the chart.

The retained roots have guard-union density one, hence phase 4 has the opposite full halfplane blowup. The eligible density parameters have positive measure and nonzero speed, so their image has positive length. This contradicts the [bipartite mixed-chord interface veto](mixed-chord-relative-normal-veto.md) for P1/P2. This proves the approximate-jump assertion for each fixed \(L\).

## 2. Localization to the thick core

Points of \(K\setminus K_*\) have neighborhoods whose intersection with \(K\) is \(\sigma\)-finite for length. The collection of such neighborhoods is open; by a countable base its intersection with \(K\) is itself \(\sigma\)-finite. This proves that \(K_*\) is closed and its complement in \(K\) is thin in the required measure sense.

For almost every guard-3 center \(w\), the [one-guard distribution slice](guarded-transition-cuts.md#1-direct-transitions-and-exact-single-guard-slices) puts the closed set of essential change angles of \(v_w\) in the angular hits of \(K\). Indeed the other three cross-loci \(\Lambda_{21},\Lambda_{25},\Lambda_{26}\) are locally finite in P1/P2 and almost every circle misses them. The [circular finite-piece counting estimate](critical-locus-nonsigmafinite-length.md#1-positive-area-of-switching-shells-and-countably-many-cut-points) implies that almost every circle has only countably many intersections with the fixed \(\sigma\)-finite set \(K\setminus K_*\).

Suppose an essential change angle landed in \(K\setminus K_*\) at a center satisfying both these a.e. statements and §1 for \(L=K\setminus K_*\). Choose an open angular interval around the angle mapped into a spatial ball on which all of \(K\) has \(\sigma\)-finite length. All \(K\)-hits in that ball belong to \(K\setminus K_*\). The essential change set restricted to the interval is nonempty, countable and relatively closed. It is locally compact Hausdorff and hence Baire, so it has an isolated point in the interval. On the near left and right of that point \(v_w\) is constant almost everywhere, by connectedness and the absence of essential changes on each open side; the two constants are different by essential change at the point itself. This is a signed jump landing in \(K\setminus K_*\), contrary to §1. Thus every essential change lands in \(K_*\).

Finally \(v_w\) is nonconstant on a positive-area set of guard-3 centers by the no-five merger test for labels 2 and 3 and the unit chord at angle shift \(\pi/3\); see [the initial switching argument](critical-locus-nonsigmafinite-length.md#1-positive-area-of-switching-shells-and-countably-many-cut-points). Every such shell has an essential change. Up to a planar null exception all these centers belong to \(K_*+S^1\), a closed set since \(K_*\) is closed and \(S^1\) compact. Thus that shadow has positive area.

The result does not imply \(\dim_H K_*>1\), or that \(K_*\) has positive area, a connected component of positive diameter, or any smooth track. It does not exclude arbitrary P1/P2 and does not settle whether the plane needs six or seven colors.
