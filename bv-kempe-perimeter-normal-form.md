# Kempe paths forced by perimeter minimization in weak BV colorings

*AI-assisted research draft; not peer reviewed.*

**Result.** If the plane has a weak proper finite coloring whose color classes have locally finite perimeter, it has one in which every pair of adjacent, differently labeled actual domains is joined by an alternating finite chain of interior unit contacts in those two labels. Adjacency here means a common reduced interface of positive arclength; unit contacts are exact and use open interiors rather than closure points. In the same normal form, for any subset of labels the perimeter measure of their union splits exactly over the interior unit graph components induced by those labels. This is a necessary condition on a minimizing representative within the BV class, not a proof that six colors are impossible or that arbitrary weak measurable colorings are BV.

## 1. An exact weak perimeter minimizer

Let \(A_1,\ldots,A_k\) be a weak proper partition with each \(\mathbf1_{A_i}\in BV_{\mathrm{loc}}(\mathbb R^2)\). Weak properness means its monochromatic unit-displacement indicator vanishes for product-almost every spatial base point and unit angular direction. Choose a strictly positive continuous weight \(w\) that gives this partition finite weighted energy \(E_w(A)=\sum_i\int w\,d|D\mathbf1_{A_i}|\). For example use a locally finite partition of unity by an inner cutoff and compact annular cutoffs, and take the positive annular coefficients small enough relative to the given total perimeters on their supports.

Minimize \(E_w\) over weak BV proper colorings with at most these labels. Because \(w\) is bounded below on each compact, a minimizing sequence has uniformly bounded local perimeter on that compact. The BV compactness theorem and diagonal subsequence produce a partition converging in \(L^1_{\rm loc}\) (pass also to an a.e.-convergent subsequence of label indicators). Exact weak properness passes to the limit: changing a coloring on a disagreement set changes the unit-defect integral in a bounded base window by at most twice the disagreement area in its unit enlargement, since either endpoint label must change. Lower semicontinuity against compactly supported nonnegative continuous weights followed by exhaustion gives minimality for \(w\).

We use [the Jordan-domain saturation](bv-saturation-jordan-normal-form.md): indecomposable BV carriers can be filled and selected to yield actual disjoint open rectifiable Jordan domains with conull union, diameter at most 1 and locally summable full boundary lengths, with exact weak properness and each label perimeter measure nonincreasing. In a minimizer the saturation has no work to do: dropping an original carrier from the maximal family loses its positively weighted perimeter; retaining it and filling a nontrivial hole loses the hole's positively weighted perimeter by the perimeter-additive decomposition of the complement. Either would strictly decrease \(E_w\). Thus we may work in an exact weak minimizer with these actual Jordan representatives. The finite-perimeter decomposition input is [Ambrosio, Caselles, Masnou and Morel, JEMS 3 (2001), Theorem 1 and Proposition 3](https://ems.press/journals/jems/articles/120), as applied in [the signed component note](bv-component-signed-supports.md).

For distinct labels \(i,j\), let \(\mathcal G_{ij}\) be the graph whose vertices are actual domains with those labels, and whose edges are exact unit pairs of **interior points** between an \(i\) and a \(j\) domain. A connected component is defined by finite paths, even if it contains infinitely many vertices.

## 2. Countable Kempe swap and exact perimeter drop

Take any graph component of \(\mathcal G_{ij}\). Let \(P,Q\) denote respectively the unions of its actual domains of labels \(i,j\), and let \(R,T\) denote the unions of the other domains of those labels. These are countable open unions with locally finite perimeter by local summability of the carriers' full perimeters. The exact original BV component decomposition, on bounded windows after stabilization as in the [signed-component lemma](bv-component-signed-supports.md), gives
\[
 |D\mathbf1_{A_i}|=|D\mathbf1_P|+|D\mathbf1_R|,\qquad
 |D\mathbf1_{A_j}|=|D\mathbf1_Q|+|D\mathbf1_T|.
\]
Indeed the component perimeter measures within each label are mutually singular and locally summable (ACMM Theorem 1 and Proposition 3). The unions' vector derivative measures sum from their component derivatives by local \(L^1\) convergence, and the variation is the sum by mutual singularity. Together with the unchanged other color phases, these unions give a Caccioppoli subpartition. Nothing here requires finitely many tiles in a compact.

Swap \(i\) and \(j\) on this whole graph component. The new phases are \(R\cup Q\) and \(T\cup P\). The only new same-label comparison between interiors with originally different colors would be a pair from \(R,Q\) or from \(T,P\). Such an exact unit pair would be an edge crossing between the chosen graph component and its complement, impossible. All other comparisons preserve properness. The conull open-domain union is unchanged, so the new partition is weak proper on the plane after arbitrary labels on the leftover null set.

For a.e. disjoint locally finite-perimeter phases \(E,F\), their reduced normals are opposite on the common reduced boundary: disjoint half-plane limits of volume half are complementary. Therefore
\[
 |D\mathbf1_{E\cup F}|=|D\mathbf1_E|+|D\mathbf1_F|
 -2\mathcal H^1\llcorner(\partial^*E\cap\partial^*F).
\]
Apply this to \(R,Q\) and \(T,P\) and the exact original split. The weighted total perimeter difference, new minus old, is
\[
 -2\int_{\partial^* R\cap\partial^*Q} w\,d\mathcal H^1
 -2\int_{\partial^* T\cap\partial^*P} w\,d\mathcal H^1. \tag{1}
\]
Both integrals are finite because the old weighted total is finite. This is exact in locally infinite Jordan tilings; accumulation does not contribute extra variation. If two original \(i,j\) domains share positive reduced interface and only one is swapped, its perimeter measure is a submeasure of its selected half-phase's perimeter and the other domain's perimeter a submeasure of its unswapped half-phase's. Their common interface is included modulo length zero in one of the integrals in (1). Since \(w>0\) the drop is strict, a contradiction. This proves the pairwise claim.

## 3. Exact palette-perimeter splitting and connected patches

Fix \(S\). For each component \(\mathcal C\) of the interior unit graph induced by \(S\), put \(E_{\mathcal C}=\bigcup_{U\in\mathcal C}U\), and let \(A_S=\bigcup_{i\in S}A_i\). Then
\[
 |D\mathbf1_{A_S}|=\sum_{\mathcal C}|D\mathbf1_{E_{\mathcal C}}|
 \quad\text{as local measures}. \tag{2}
\]
All unions are locally BV by local perimeter summability, and each derivative is the sum of the corresponding actual domain derivatives by local \(L^1\) convergence. At \(\mathcal H^1\)-a.e. point of an actual reduced domain boundary there are exactly two actual domain half-planes with complementary normals. Explicitly the domain perimeter is carried by its original label perimeter by additivity; at almost every reduced boundary point of this label the finite partition has exactly one opposite reduced label by the density \(0,\tfrac12,1\) dichotomy. The opposite label's reduced boundary is carried by one actual domain a.e., again by perimeter additivity. Distinct components of one label have mutually singular perimeter measures. Countability discards all these exceptions simultaneously.

If both of the two interface labels are in \(S\), their pair lies in the same graph component at arclength-a.e. such point: the exceptional interfaces crossing graph components have length zero by the pairwise theorem and countability of domain pairs. Then the two normals cancel in \(D\mathbf1_{A_S}\) and in that one \(D\mathbf1_{E_{\mathcal C}}\) measure. If just one label is in \(S\), its normal survives in \(D\mathbf1_{A_S}\) and in exactly one component's derivative; if neither label is in \(S\), no term survives. This proves (2), including equality of measures, not merely total perimeters.

For a bounded finite-perimeter indecomposable subset \(F\subset A_S\) a.e., choose a sufficiently large closed concentric disk containing \(F\) up to null sets and with a good clipping radius \(r\). For a.e. \(r\), the perimeter measures of \(A_S\) and all \(E_{\mathcal C}\) charge no part of \(\partial B_r\), and the a.e. traces onto \(\partial B_r\) of all the indicators add as a partition: indeed a.e. sphere point is an actual open Jordan-domain interior for a.e. \(r\) by polar Fubini on the plane-null complement. The BV trace formula for clipping assigns the original variation in \(B_r\) and the inside trace perimeter on \(\partial B_r\). Thus (2) gives
\[
 P(A_S\cap B_r)=\sum_{\mathcal C} P(E_{\mathcal C}\cap B_r).
\]
These are globally finite for the chosen radius. Decompose each clipped piece into actual indecomposable sets and apply uniqueness of the perimeter-additive ACMM decomposition to their aggregate. The maximal indecomposable components of \(A_S\cap B_r\) are among those constituents and each is contained in one clipped \(E_{\mathcal C}\). By maximality, \(F\) is contained a.e. in one of them. This includes indecomposable \(F\) with no open interior.

In particular an open connected \(O\) filled a.e. by labels in \(S\) has \(|D\mathbf1_{A_S}|(O)=0\). By (2), every \(\mathbf1_{E_{\mathcal C}}\) has derivative zero on \(O\), so it is constant a.e. there. Some actual domain has an interior intersection with \(O\) by conull coverage, and its component's constant is 1. Every actual domain having an interior intersection with \(O\) must therefore lie in the same component. This is a relation on **global** graph paths; the edge witnesses need not lie in \(O\) (if \(\operatorname{diam}O<1\), no edge can be witnessed entirely inside \(O\)).

## 4. A connection to binary circular seams

In the [binary near-contact geometry](bv-binary-near-four-support.md), a binary endpoint \(x\) of a near tag has a local two-label circular seam centered at the opposite endpoint \(y\), with near-inside label \(i\) and far-outside label \(j\). Let \(I,J\) be its two actual source domains. Both signs hold on full support neighborhoods by [binary sign stability](bv-binary-patch-sign-stability.md). Take a fixed small \(\tau>0\), set \(e=y-x\), and choose the two points \(x+\tau e\in I\) and \(x-\tau e\in J\). For any \(i\)-interior point \(q\) sufficiently close to \(y\), its distance to \(x\) is strictly less than 1: the germ is near and equality would be violated by moving \(q\) slightly away from \(x\) in its open interior. A \(J\)-interior point sufficiently close to \(x\) is strictly short to \(q\), whereas \(x-\tau e\) is strictly long by its fixed positive margin at \(y\). Interpolating within the connected local \(J\) side gives an interior unit edge to \(J\). For an interior \(j\) point near \(y\) the inequalities reverse, giving an interior edge to \(I\). In the minimizing coloring the source domains share a positive-length interface, hence their graph components agree by the theorem. All of the corresponding ghost-label domains near \(y\) therefore belong to the same bichromatic component as both source domains.

This is a global connectivity requirement, not a bound on the length of those paths and not a prohibition on the paths. It does not eliminate the larger-palette or degenerate configurations of a hypothetical weak BV coloring.
