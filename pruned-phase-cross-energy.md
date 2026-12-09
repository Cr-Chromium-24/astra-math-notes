# A length-null obstruction to simultaneous densities for pruned color pairs

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. For each common-star-pruned label pair, a finite critical cross-energy implies that simultaneous positive densities of the pair along any shared sequence of radii can occur only in a set of zero one-dimensional Hausdorff measure. The result requires neither a first variation bound nor a measure-theoretic boundary of finite length. It constrains density vectors, but does not eliminate any unrestricted six-coloring by itself.

We work with weak proper measurable six-colorings whose equilateral unit triangles use a fixed allowlist, and with the permitted phase-transition graph of the [common-star screen](guarded-transition-cuts.md#2-consequence-for-the-permitted-transition-graph). Maximal palettes below are those of the [primary plane coloring paper](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex).

## 1. A finite angular discrepancy off the saturation set

Let \(i,j\) be a pruned pair whose common pruned link is contained in a star with center \(s\) among the four other labels (possibly empty). Let \(S_s\) be the set of roots where the maximal shell occurrence mask of label \(s\) has mass \(1/2\). This set is uniformly separated, hence closed and locally finite, by the [singleton separation lemma](weak-six-angular-saturation.md#1-uniform-separation-of-saturated-masks). Fix a compact \(K\) disjoint from \(S_s\), and a sequence \(\psi_k\) of smooth angular weights dense in angular \(L^1\). Write \(g_{p,k}(x)=\int\psi_k(t)1_{A_p}(x+e^{it})\,d\sigma(t)\). Then there exist \(N<\infty,\epsilon,h_0>0\) such that for each \(0<|h|<h_0\), at a.e. crossing
\[
 C_{ij}(K,h)=\{x\in K:\{c(x),c(x+h)\}=\{i,j\}\},\qquad
 \sum_{p=1}^6\sum_{k=1}^N|g_{p,k}(x+h)-g_{p,k}(x)|^2\ge\epsilon .
\tag{1}
\]

Otherwise choose \(h_n\to0\), \(x_n\in C_{ij}(K,h_n)\) with the first \(n\) squared discrepancies summing to \(<1/n\). For each fixed \(h_n\) the exceptional set for the bound has positive area, so we can choose both endpoints in the spatial conull set of typical shells with allowed rooted-link poses angular-a.e. Pass to \(x_n\to x\in K\), then weak-* limits of the simultaneous endpoint traces and the two consecutive-slot pair laws from the two root labels. The dense tests make the traces the same \(p(t)\), omitting both \(i,j\) because each endpoint's actual label was omitted on its own shell. The consecutive marginals \(p(t),p(t+\pi/3)\) are realized by a pair law in each pruned link. Their supports are disjoint by primary maximal-palette transfer. If both have size at least two, they exhaust the four residual labels, hence contain \(s\). Otherwise one is a singleton and every pair from it to the other support must occur in both link laws; all such pairs meet \(s\). Thus \(s\) is in one of every two consecutive maximal palettes and at most one by sixty-degree exclusion. This gives \(x\in S_s\), contradiction. The constants in (1) are for the fixed coloring and compact set.

## 2. Cross-energy and simultaneous disk densities

The same finite discrepancy bound implies more than dyadic summability. On each compact \(K\) as in §1,
\[
 {\cal E}_{ij}(K)
 :=\int_{0<|h|<h_0}\frac{|C_{ij}(K,h)|}{|h|^3}\,dh <\infty .
\tag{3}
\]
Indeed write the \(h\)-integral in polar coordinates and apply (1), Plancherel and Tonelli after writing the finitely many weighted averages on a neighborhood of \(K\) as convolutions of a compactly supported \(L^2\) phase indicator with the smooth weighted circle measure. Its multiplier is \(O((1+|\xi|)^{-1/2})\) by the ordinary stationary-phase estimate for a circle. The radial integral of \(r^{-2}\min(4,r^2|\xi|^2)\) is \(O(1+|\xi|)\), which is canceled by the squared circle multiplier. The constants are uniform over the displacement angles. Equation (3) is a finite critical interaction of the **two** phases across this excluded transition, not a perimeter bound for either full phase.

Consequently, outside an \(\mathcal H^1\)-null set in the **entire plane**, the two pruned phases \(i,j\) do not have simultaneous positive disk densities along any common sequence of shrinking radii. To see this locally, take a compact subset of the interior of \(K\), fix \(\delta>0\), and consider points with arbitrarily small balls \(B(x,r)\) having both \(|A_i\cap B(x,r)|,|A_j\cap B(x,r)|\ge\delta r^2\). For each small \(\eta>0\), the \(5r\) covering lemma selects disjoint witnessing balls of radii \(r\le\eta\) whose fivefold enlargements cover the set; all balls can be kept in \(K\). Each ball consumes at least \(\delta^2 r/8\) of (3) from ordered pairs with one point in each of its two phases, since their distance is at most \(2r\). These internal pair sets for disjoint balls are disjoint. Thus the sum of selected radii is bounded by a constant times the interaction tail of (3) on \(|h|\le2\eta\), which tends to zero. Taking \(\eta\downarrow0\) gives zero length, and countably many thresholds and compacts cover the claim off \(S_s\); that separated set itself has zero length.

In particular whenever one of the two phases has positive lower density, the other has zero upper density at these \(\mathcal H^1\)-generic roots. This applies at length-almost every point of any rectifiable or nonrectifiable tangent set; no track assumption is used. For all common-star-pruned pairs in a fixed six-color profile, at \(\mathcal H^1\)-a.e. spatial point every cluster vector of the six disk-density fractions has support a clique of the permitted graph. The finite family of exceptional length-null sets is independent of the choice of approach scales. This does not force the density vector to converge, or control vertices joined by a permitted edge.
