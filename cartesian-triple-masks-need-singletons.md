# Cartesian triple masks need singleton crossings

Let \((x,y)\) be any two independent real linear coordinates on the Euclidean plane. Prescribe one three-label palette \(S(x)\subset[6]\) along each column coordinate and one \(T(y)\subset[6]\) along each row coordinate. A site may use only a label in \(S(x)\cap T(y)\). The masks need not be periodic, measurable, or constant on long intervals. An open-chart version can start with dense open coordinate domains and omit their boundaries.

**Theorem.** If every prescribed crossing has at least two allowed labels, no ordinary proper six-coloring respects the masks (assuming the unions of both families are all six; if either union has fewer, the known ordinary lower bound of six applies). In particular this is not a necessary property of any hypothetical plane six-coloring: explicitly prescribed singleton crossings are the remaining escape in this architecture.

## 1. Exact combinatorial reduction

Write \(\mathcal A,\mathcal B\) for the two families of three-label palettes. If two triples in \(\mathcal A\) are disjoint, no triple in \(\mathcal B\) can intersect each in two labels. If their intersection has size 1, a triple intersecting both in two labels must consist of that shared label and one from each of the two disjoint pairs. The whole union of \(\mathcal B\) would then use just the five labels of their union, contrary to hypothesis. Thus pairs within \(\mathcal A\) intersect in at least two, and similarly within \(\mathcal B\). Cross intersection was assumed, so \(\mathcal A\cup\mathcal B\) is a clique in the graph of triples joined by two-label overlap.

Such a clique either has a common pair or lives in a set of at most four labels. To check, choose two distinct members \(123,124\). A member lacking the pair \(12\) but having two-label intersection with each must be \(134\) or \(234\). This prevents introducing an outside label: any triple intersecting both \(123,124\) in two labels that contains a label outside \(\{1,2,3,4\}\) must contain the pair \(12\), and thus would have intersection at most one with \(134\) or \(234\). Since the clique covers all six, it has a common pair. The case of a one-member clique plainly cannot cover six.

Call the two common labels guards and the remaining four labels tails. Each column palette consists of the guards and one column tail, similarly each row palette. For each tail \(i\), its availability in the plane is precisely a product of coordinate sets \(X_i\times Y_i\), where the \(X_i\)'s partition the columns and the \(Y_i\)'s partition the rows. This statement concerns where a hue is available, not where it actually is chosen.

## 2. Ordinary product-mean obstruction without density assumptions

Use the [Dúcz–Varga theorem](https://arxiv.org/abs/2606.28157): there exists a finite unit-distance graph \(G\) in the plane with independence ratio \(\mu=\alpha(G)/|V(G)|<1/4\). Fix translation-invariant normalized positive means \(M_x,M_y\) on bounded functions on the two additive coordinate lines. The iterated mean \(M=M_yM_x\) exists for every bounded function on the plane (each fixed-y section has a well-defined scalar \(M_x\)). It is invariant under *every* Euclidean translation, since the translation corresponds to fixed shifts in the two independent linear coordinates. It evaluates an arbitrary product set \(X\times Y\) as \(M_x(X)M_y(Y)\). This needs no product measurability or countable additivity.

For any ordinary unit-free color class \(E\), each exact translate of \(G\) has at most \(\alpha(G)\) of its vertices in \(E\). Averaging the finite sum of translated indicators gives \(M(E)\le\mu\). Set \(p_i=M_x(X_i)\) and \(q_i=M_y(Y_i)\), so \(\sum_i p_i=\sum_i q_i=1\). For the tail hue \(i\) the mean is at most \(\min(\mu,p_iq_i)\). For the two guards it is at most \(2\mu\) in total. Hence any proposed coloring would satisfy
\[
 1\le 2\mu+\sum_i\min(\mu,p_iq_i)
    \le 2\mu+\sqrt{\mu}\sum_i\sqrt{p_iq_i}
    \le 2\mu+\sqrt{\mu}<1.
\]
The elementary middle inequality checks separately whether \(p_iq_i\le\mu\), and the last finite sum is bounded by Cauchy–Schwarz. This contradiction applies even to four disjoint nonmeasurable tail masks of wildly varying spacing. No boundedness, unboundedness, density, or shape of the guard components is used.

For only dense-open coordinate chart domains, choose \(M_x,M_y\) of mass one on their respective domains. Each dense open set contains a common translate of every finite set (finite intersection of its translates); therefore it contains translates of finite Følner boxes for any specified finitely many shifts. A compact limit of their finite averaging means gives the desired invariant mean with mass one. The Cartesian domain has product mean one. Each partial hue set is already unit-free in the plane, and the partial hue sets partition this domain, so the same mean bound and product obstruction apply directly without extending any palette prescription. If either family covers fewer than six labels, a generic common translate instead places every finite plane graph in the dense-open Cartesian domain, and compactness then gives an ordinary coloring with at most five hues without retaining the chart lists.

## 3. A quantitative ordinary necessary condition for arbitrary triple masks

Do not assume at least two slots now. For a full ordinary six-coloring, fix a finite unit-distance graph with no 5-coloring (obtainable by compactness from the ordinary lower bound of six). Every translate supported in the prescribed domain uses every hue at least once. In the dense-open case the finitely many vertex-membership events each have mean one, so this suffices as well. Hence all six color means are at least \(\nu>0\), where \(\nu\) is the reciprocal of that graph's order.

For row and column palette types record their \(M_y,M_x\) masses. Choose any
\[
    0<\delta<\min\{\nu/20,\ (1-2\mu-\sqrt\mu)/40\}.
\]
Call a type heavy if its mass is at least \(\delta\). The discarded rows and columns have total product mass less than \(40\delta\), since each of the two families has at most twenty types. Each heavy family still covers all six labels: a missing hue would be confined to its light coordinate types, of total mass less than \(20\delta<\nu\). If every heavy pair intersected in at least two labels, they would again have the common guard pair by §1. On the product of the heavy sets the same capacity bound \(2\mu+\sqrt\mu\) applies (tail marginals now have sums at most one). But that region has mass larger than \(1-40\delta>2\mu+\sqrt\mu\), contradiction. Therefore there is a heavy row/column pair with at most one common label, whose crossing has product mean at least \(\delta^2\). Since a proper coloring with the masks cannot have an empty prescribed crossing, this forces a positive amount of singleton use. The constant is existential from the finite graph inputs; this argument does not exclude architectures that do permit such singleton lists.

*AI-assisted research; not peer-reviewed.*
