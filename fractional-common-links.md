# Common pruned links constrain fractional label overlap

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This concerns weak limits of a fixed triangle-palette class, not the fractional chromatic number. In weak-* limits of weak proper measurable six-colorings with a fixed list of allowed unit-triangle palettes, a measurable label mixture is much more restricted than the ordinary pairwise support conditions suggest. At a site supporting two labels on positive-area sets, their common pruned link must contain a triangle. A similar conclusion holds for three simultaneous labels; no site can have four on positive area. For the seven exactly-four profiles this gives strongly compact phase unions and a simple support-selection rule. These conclusions do not exclude a profile or prove BV or any quantitative regularity.

## 1. Fractional laws and statement

Write \(c_n\) for weak proper measurable six-colorings with unit triangle palettes in a fixed family \(M\subseteq\binom{[6]}3\) almost everywhere on the translation-by-angle pose space. Let \(f_i\) be any subsequential local weak-* limit of \(\mathbf1_{\{c_n=i\}}\), and set \(S_i=\{f_i>0\}\) and \(\mathcal S(y)=\{i:f_i(y)>0\}\); use Borel representatives. Then \(f_i\ge0\), \(\sum_i f_i=1\) a.e. On a unit triangle retain a weak-* limit of the entire finite joint tuple indicator, after a further subsequence without changing the \(f_i\). Its pair marginals at two distinct sites \(y,z\) are \(f_i(y)f_j(z)\) a.e. on the pose space.

This last assertion is the [weighted-circle pair compactness](uniform-complementary-triangle-windows.md#1-concentrated-pair-tests-remain-products-in-weak-limits). For completeness, reanchor at the first site and rotate coordinates in the angle variable so the relative displacement is \(re^{it}\) for a fixed \(r>0\). A smooth angular weight gives a circle-convolution Fourier multiplier tending to zero at infinity by stationary phase. After bounded spatial cutoffs the corresponding convolution is compact on \(L^2\): the bounded-frequency truncations have square-integrable convolution kernels on bounded input/output windows, and the tail operator norm tends to zero. Consequently, against finite product tests in anchor and angle, the second weakly converging factor goes strongly in \(L^2\) after convolution and can be paired with the first. Approximation by these product tests and boundedness handle arbitrary \(L^1\) tests of compact pose support. Countable bounded exhaustions give all assertions for the same subsequence. The joint pose law is supported on allowed palettes because each forbidden tuple is absent from the approximants. In particular on unit pairs the supports \(\mathcal S(y),\mathcal S(z)\) are a.e. disjoint; each \(S_i\) separately weakly avoids unit distance.

More generally the theorem applies whenever bounded measurable \(f_i\ge0\) sum to one and an a.e. unit-triangle joint law is supported on \(M\) with all these pairwise product marginals. For \(T\subseteq[6]\) let \(W=[6]\setminus T\), and define the common pruned link on \(W\) by
\[
 C_T=\big\{ ij:\ i,j\in W,\ i\ne j,\ \{t,i,j\}\in M
                                      \text{ for every }t\in T\big\}.
\]
**Claim.** If \(|T|\ge2\) and \(\{y:T\subseteq\mathcal S(y)\}\) has positive area, then \(C_T\) is not bipartite. In particular it contains a triangle, and \(|T|\le3\).

## 2. Common-link parity with two possibly different conditional laws

Suppose \(B=\{y:T\subseteq\mathcal S(y)\}\) has positive area. At product-a.e. unit triangle with root \(x\in B\) and peripheral sites \(y=x+u,z=x+Ru\), \(R=R_{\pi/3}\), pair propriety gives \(\mathcal S(y),\mathcal S(z)\subseteq W\) and disjoint. Conditional on any root label \(t\in T\), the joint peripheral law exists and has marginal probabilities \(f_i(y)\), \(f_i(z)\) by the pair-product hypotheses with that root site. Each conditional law is supported on the pruned \(t\)-link. The conditional laws for different \(t\) need not agree jointly.

If either peripheral support is a singleton, then every pairing with that singleton has the same positive probability in every conditional law; every such pair edge is therefore in \(C_T\). This covers every angle when \(|W|\le3\). Assume now \(C_T\) is bipartite. For a bipartition \(E,F\) of \(W\), put \(q=f_E-f_F\). We will obtain \(q(y)=-q(z)\) at product-a.e. pose on \(B\), along with \(f_T(y)=f_T(z)=0\), except for one explicitly treated star.

It suffices to establish the parity relation when both peripheral support sets have size two and \(|W|=4\), so \(|T|=2\). A bipartite graph on four vertices admits a bipartition of size \(2+2\) unless it is \(K_{1,3}\): components are paths, even cycles or isolated vertices if its maximum degree is at most two, and the only bipartite case with a degree-three vertex is the full star. Choose a balanced partition in the non-star case. If both support lists are monochromatic they have opposite sides and \(q(y)=-q(z)\). Otherwise both lists are mixed. Index each list with side \(E\) first and \(F\) second. The two conditional \(2\times2\) laws have equal row and column marginals, so their difference is
\[
                 \tau\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
\]
The two diagonal cells cannot belong to both laws' supports because they are same-side edges of \(C_T\)'s bipartition. Since the two diagonal differences have the same sign, some one law has both diagonal entries zero: use the second law for \(\tau>0\), the first for \(\tau<0\), and either at zero. That law pairs only opposite sides, forcing exactly the desired equality of the marginal signed masses. The equality also holds in the earlier singleton case because every paired edge is common.

For \(C_T=K_{1,3}\) with center label \(s\), at every admissible shell pair just considered one support contains \(s\): if one support is singleton all edges are common, and otherwise the two lists together cover \(W\). Exactly one contains \(s\) by disjointness. At a.e. fixed root \(x\in B\) the actual shell of the sets \(S_i\) is a typical constant trace, including this half-occupied \(s\)-mask. The primary [sixty-degree exclusion](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex) makes the maximal \(s\)-mask at most half, so it is saturated. The [uniform separation of saturated singleton masks](weak-six-angular-saturation.md#1-uniform-separation-of-saturated-masks) rules out positive area of such roots. Apply both facts to the binary indicator of \(S_s\): only the unit avoidance of the distinguished set and its own trace transfers are used. The indicator of its complement need not avoid unit distance. At the typical roots in question, the constant trace of \(S_s\) from angular sampling belongs to its maximal occurrence mask, so mass at least one half suffices. Thus the exceptional star is also excluded.

## 3. A real-valued angular parity identity cannot hold on positive-area marked roots

Here is the real-valued density transport in the precise setting above. Suppose \(q(y)=-q(z)\) and \(f_T(y)=f_T(z)=0\) at product-a.e. \(B\)-rooted pose. Take a density-one point \(x\) of \(B\). At a direction \(u\) put \(z_j=x+R^j u\) for \(j=0,1,2\), with unit edge vectors \(d_j=z_{j+1}-z_j\), \(j=0,1\). Perturb
\[
 p_0=z_0+rX,\qquad p_{j+1}=p_j+\operatorname{Rot}(r\theta_j)d_j,\qquad
 w_j=p_j+R\operatorname{Rot}(r\theta_j)d_j .
\]
Here \(X\) and \((\theta_0,\theta_1)\) range over unit disks, and \(\operatorname{Rot}(s)\) is angle rotation. The \(w_j\) are the exact rooted triangle apices, lie in \(B(x,3r)\), and at each fixed pair of angles are translates of \(rX\). Thus failure of either to belong to \(B\) is \(o(1)\) in normalized parameters, uniformly in \(u\). At fixed other angle, the coordinates \((X,\theta_j)\mapsto(w_j,\text{edge angle})\) are nonsingular. Null pose exceptions therefore remain null. The two rooted parity identities show that, off a parameter set of measure \(o(1)\), \(q(p_0)=q(p_2)\) and both endpoints have \(f_T=0\).

The endpoint map covers two independent disks of radius \(r/4\) about \(z_0,z_2\). Indeed in normalized coordinates its displacement in the second disk is \(X+F_r(\theta)\), where \(\|F_r-L\|\le r/2\) on the unit angle disk and \(L\theta=\sum_j\theta_j Jd_j\), with \(J\) a quarter-turn. The two vectors make angle \(\pi/3\), so \(\|L^{-1}\|=\sqrt2\). For \(|v|\le1/2\), Brouwer on the unit disk solves \(F_r(\theta)=v\) using \(\theta\mapsto L^{-1}(v-(F_r-L)(\theta))\) for \(r\) small. The endpoint Jacobian is at most one since the two angular derivative columns are unit vectors. Thus the image of the bad parameter set is \(o(1)\), and independent uniform points in the two disks satisfy the matching-value and \(f_T=0\) requirements with probability \(1-o(1)\), uniformly in \(u\).

For independent draws the probability of matching real values with both draws having \(f_T=0\) is the sum of the products of their corresponding atom masses. It is at most the largest such atom mass for either draw. It follows that each ball \(B(x+u,r/4)\) is filled up to \(o(r^2)\) by one real value of \(q\) with \(f_T=0\), uniformly in \(u\). Overlapping nearby balls have area overlap bounded below by a fixed positive fraction, so distinct dominant atom values cannot occur on adjacent overlapping balls for small \(r\). Chaining around the circle makes this a single value at each such scale. A one-edge version of the displayed perturbation, with spatial/angle parameters in a sufficiently smaller fixed box, puts its peripheral sites in two corresponding dominant balls and its root in \(B\) except for \(o(1)\) errors. At each fixed edge angle the two peripheral positions are translations of \(rX\), so each bad-ball portion costs \(o(1)\) of the parameter measure. On the remaining positive-measure poses the common dominant value equals its negative. It is zero. Consequently
\[
                      Q=\{q=0,\ f_T=0\}
\]
has spatial density one at every point of \(S(x,1)\), at every density-one point \(x\) of \(B\).

For a.e. such root \(x\), its angular-a.e. circle avoids the planar-null exceptions to Lebesgue differentiation for \(Q,S_i\), and its unit-neighbor support-pair propriety holds at a.e. angular slot by Fubini. Thus \(x+u\) actually belongs to \(Q\) angular-a.e. At a \(Q\)-site \(f_E=f_F=1/2\), so its support contains at least two names. Consecutive disjoint supports both have at least two names in \(W\). If \(|W|\le3\) this is impossible. If \(|W|=4\), the supports cover \(W\) and each fixed residual label occupies exactly half the shell. Its maximal occurrence mask is saturated as in the preceding star case, giving the same contradiction to positive area \(B\). This completes the claim.

For a pair \(T=\{a,b\}\) a nonbipartite four-vertex \(C_T\) contains a triangle. For a triple \(T\), the three remaining labels must form the entire common-link triangle, equivalent to the nine allowed faces consisting of one member of \(T\) and two of its complement. Larger supports are impossible a.e.

## 4. The seven exactly-four completions

Use representatives P1–P7 from [the published four-pair catalog](four-pair-profile-catalog.md). In the table, the second column consists of pairs that pass the necessary common-triangle test; the third consists of triples that pass the nine-face test. These are allowed overlaps by this test, not claims of occurrence.

| Profile | Pairs passing | Triples passing |
|---|---|---|
| P1 | 14, 15, 16, 23, 45, 46 | 145 |
| P2 | 15, 16, 23, 45, 46, 56 | 456 |
| P3 | 12, 15, 16, 25, 26, 34 | 125 |
| P4 | 15, 16, 26 | none |
| P5 | 12, 34, 35, 36, 45, 46 | 345 |
| P6 | 16, 23, 25, 35, 46 | none |
| P7 | 15, 16, 25, 26 | none |

Every connected component of the graph in column two gives a strongly compact phase union, in the following sense. At a.e. spatial point its support lies in a single graph component. The fractional aggregate for that component is therefore 0 or 1. If \(g_n\) is the original indicator of that phase union and \(g\) its local weak-* limit, then on any bounded window \(D\)
\[
               \|g_n-g\|_{L^1(D)}
                 =\int_D(g_n+g-2g_ng)\longrightarrow0 .
\]
In particular for P1/P2 the group \(\{2,3\}\) and its complement are strongly locally precompact under arbitrary sequences of weak proper \(M\)-colorings. This is qualitative; no quantitative translation rate or finite perimeter follows.

We also obtain an all-selectors statement. A measurable support selector picks some member of \(\mathcal S(y)\) at a.e. spatial point. Its weak properness follows from disjoint unit supports. If a triangle has a singleton at one site, then every choice from the other two lists has strictly positive joint probability together with that singleton: their pairwise marginal is the product of two positive probabilities and the first site is deterministic. Any such selection therefore respects \(M\) on that pose. If a triangle has no singleton, all three lists must be disjoint 2-sets exhausting the six labels. They form a perfect matching in column two.

Enumerate these matchings as in the accompanying [exact catalog replay](verify_fractional_common_links.py). If two forbidden transversals differ by only one support choice, the corresponding pair of shared choices at the other two sites has strictly positive product marginal but cannot extend to either choice of the third site. Such a matching is impossible. For P4/P6/P7 column two has no perfect matching. Both matchings in P3 and both in P5 are impossible by the adjacent-forbidden-transversals test. Thus for P3–P7 **every measurable support selector preserves the prescribed palettes** a.e. on poses.

In P1/P2 matching \(15|23|46\) is impossible because both \(245,345\) are forbidden, differing only in the \(23\) slot. The other matching \(16|23|45\) has exactly one forbidden transversal: \(135\) for P1, \(246\) for P2. Therefore it suffices in P1 that a selector choose \(2\) whenever its exact support is \(\{2,3\}\), or in P2 that it choose \(3\) on that exact support. Every other choice on every other support can be made arbitrarily and measurably. The statement is weak a.e. palette preservation; it does not assign any constraint to originally exceptional null poses or require a pointwise rule there.

The input may be an exact weak-* limit as above, or an approximate sequence with vanishing local unit and outside-profile triangle defects: pair compactness and the joint pose law then give identical support arguments. No phase or profile is declared impossible on the basis of these restrictions.
