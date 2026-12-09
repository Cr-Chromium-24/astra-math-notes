# Six-label central common-hull designs can occur only at locally finite quadratic metrics

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This extends local finiteness of scalar scales to the full three-dimensional cone of positive-definite plane metrics. The anchors are arbitrary and locally finite; the actual tile shapes and their common centrally symmetric hull may vary with the metric. No unrestricted plane-coloring claim is made.

**Theorem.** Fix a locally finite set \(A\subset\mathbb R^2\) of raw anchors. For each positive-definite symmetric matrix \(Q\), allow any locally finite Jordan tiling by tiles \(T_a=a+K_a\) with \(a\in A\), disjoint interiors and full coverage, whose relative hulls \(\operatorname{conv}K_a=P_Q\) agree and are centrally symmetric. One common center \(c_Q\) may vary with \(Q\), as may the hull or all the \(K_a\). The raw anchor references are fixed: arbitrary separate reanchoring of each tile is not allowed. A subset of \(A\) may be used at any metric. Distances for this tiling are \(\|x-y\|_Q=\sqrt{(x-y)^TQ(x-y)}\). The \(Q\) for which some such tiling has a proper six-labeling constant on interiors form a locally finite subset of the positive-definite cone. In particular they have no accumulation inside that cone.

**Explicit finite candidate list.** Let \(\mathcal K\) be a compact set of positive-definite matrices, let \(\eta=\min_{Q\in\mathcal K}\lambda_{\min}(Q)>0\), choose a fixed \(a_0\in A\), and choose \(R>3\). Set
\[
 A_0=\{a\in A:|a-a_0|\le (R+1/2)/\sqrt\eta\},\qquad
 V_0=\tfrac12((A_0-A_0)+(A_0-A_0))\setminus\{0\}.
\tag{1}
\]
Every allowable metric in \(\mathcal K\) is the unique solution \(Q\) of some three equations
\[
 v_i^TQv_i=1,\qquad v_i\in V_0,\quad i=1,2,3
\tag{2}
\]
with the three vectors in distinct projective directions. Only positive-definite solutions in \(\mathcal K\) matter. This is a necessary candidate list, not a construction at any listed metric.

**Proof.** For a hypothetical labeled tiling at \(Q\), an open tile cannot contain distances both below and above 1: its connected interior product would contain a distance 1. It contains arbitrarily small distances, hence its full closed diameter is at most 1. Convexification preserves this upper bound for any norm. Since \(P_Q\) is centrally symmetric about \(c_Q\), \(\|p-c_Q\|_Q\le1/2\) for every \(p\in P_Q\). Use the closed norm-radius-\(R\) disk about \(a_0+c_Q\) as the witness clip. Every tile meeting it has
\[
 \|a-a_0\|_Q\le R+1/2,
\]
so its raw anchor belongs to the finite uniform \(A_0\). This bound does not assume a bound on the varying center \(c_Q\), nor that a tile at \(a_0\) is used.

Apply the linear map \(L=Q^{1/2}\) to the entire geometry. Norm distances become Euclidean, while relative hulls remain common and centrally symmetric. The [topological central residual theorem](topological-central-hull-residual.md), based on [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3#Thmtheorem1.3), supplies a nonempty finite direction-balanced stress in that clip, all of whose far endpoints are actual trichromatic trivalent junctions. Fix a far endpoint. In the transformed plane each supported signed inward force \(f\) has a relative slot \(p\) (centered at the common hull center) satisfying
\[
 f\cdot(r-p)\ge \tfrac12|r-p|^2\quad(r\in P),
\]
by central exact matching. Thus a force direction uniquely determines its slot via the minimum of that functional. The opposite force direction determines the antipodal slot. Two such physical hulls through the same point meet only at that point, by the two opposite strict bounds. They cannot share a local seam, whereas at an actual trivalent site every pair of the three actual tiles shares one. If the supported forces there were on at most two projective lines, zero resultant would split into zero component on each independent line, requiring an opposite pair on any used line. This contradiction proves that at least three projective directions are supported. This part uses actual trivalence from the far residual, not just three colors at a higher-valence site.

Each supported direction has both signs by direction balance. Centering relative coordinates by \(c_Q\) shifts all anchors by the same amount and changes no differences. For the two oriented realizing comparisons in any such direction, the central matched-endpoint identity says \(t+t'=2v\), also in raw coordinates by applying \(L^{-1}\). Here both raw \(t,t'\in A_0-A_0\), and \(\|v\|_Q=1\). This gives the three vectors in (2). Distinct projective directions are preserved by \(L\).

Finally the three constraints in (2) are linearly independent on symmetric matrices: a homogeneous nonzero binary quadratic form has zeros on at most two projective lines, so evaluation on those three vectors has trivial kernel in that 3-dimensional space. Thus each triple of raw candidates supplies at most one metric. There are finitely many triples by (1), proving the theorem.

Scalar scaling corresponds to the subfamily \(Q=s^2I\). Here all three metric coordinates are determined, with no predetermined common hull or fixed shape design. Reflection, rotation, or translation of the whole physical picture corresponds to the same intrinsic metric calculation.

