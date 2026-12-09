# Higher support multiplicity and propagation limits at circular seam centers

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed.

Consequence of the [all-center BV Jordan palette theorem](bv-all-center-jordan-palettes.md), [saturated normal form](bv-saturation-jordan-normal-form.md), and [binary near arc theorem](bv-binary-near-four-support.md). Work in a hypothetical saturated weak BV six-coloring. These are structural restrictions, not a full-plane contradiction or a regularity theorem for stresses.

## 1. Five-support centers and four-support accumulation

Let \(H_i\) be the label supports, \(M_{\ge m}=\{z:\#\{i:z\in H_i\}\ge m\}\), and \(\Pi=\sum_{i=1}^6 |D\mathbf1_{A_i}|\) the total perimeter measure. Let \(\lambda(z)\) be the normalized angular measure of the subset of \(S(z,1)\) in the union of actual Jordan boundaries. At arclength-a.e. point of that union there are exactly two actual reduced carriers of different labels; both perimeter contributions count. Thus \(\Pi(S(z,1))=4\pi\lambda(z)\). Distinct unit circles have perimeter-null intersections because they meet in at most two points and perimeter is atomless.

A point in an actual interior of label \(i\) cannot be a unit neighbor of a point in \(H_i\): a positive-volume portion of label \(i\) near the support counterpart would translate into the interior by that fixed displacement, contradicting fixed-displacement exclusion. Thus at \(z\in M_{\ge5}\) actual interior shell points can use at most one label absent from \(H(z)=\{i:z\in H_i\}\). Its angular occurrence has mass at most \(1/2\) by \(60^\circ\) exclusion. Hence \(\lambda(z)\ge1/2\) for \(M_{\ge5}\), and \(\lambda(z)=1\) for \(M_{\ge6}\). In particular
\[
  \#(M_{\ge5}\cap\overline B_R)\le \Pi(\overline B_{R+1})/(2\pi).
\]
Centers of \(M_{\ge6}\) can be counted twice on the left of this bound. This applies also to exceptional circle centers.

Now suppose distinct \(z_n\in M_{\ge4}\) tend to \(z\). Pass to a subsequence with four common support labels \(T\subseteq H(z_n)\). Their circles have pairwise perimeter-null intersections inside one bounded region, so \(\lambda(z_n)\to0\). Choose any primary angular trace \(b^n\in\mathcal W_{z_n}\). Its \(T\)-mass is at most \(\lambda(z_n)\): an actual interior shell point excludes \(T\), its palette is the actual singleton, and boundary incidence is the only remaining angular measure up to a null set. Pass to a weak-* subsequence converging to \(b\). This is a trace at \(z\): for each \(b^n\) take one circle from a realizing sequence with its typical sampling center/radius within \(1/n\) of \(z_n,1\) and weak-* metric distance at most \(1/n\) from \(b^n\), using metrizability on the bounded ball. The diagonal realizes \(b\) at \(z\). It is supported in \(S=[6]\setminus T\) and sums to one. Thus \(P_z(e)\cap S\ne\varnothing\) a.e., making \(z\) binary for \(S\).

By the primary [binary-center separation theorem](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex), every such pair has a uniformly separated binary-center set. Consequently the derived set \((M_{\ge4})'\) is locally finite, being contained in the finite union of these sets. There may still be infinitely many isolated four-support points in a compact, accumulating at the finitely many allowed sites; no uniform separation of all four-support points is asserted.

## 2. A literal binary seam isolates its two-label support intersection

Suppose a nontrivial arc of \(S(y,1)\) is a literal seam between open \(i\) interior on the disk side and open \(j\) interior on the other side, with no other color interiors in a neighborhood of the arc. Assume \(y\in H_i\cap H_j\), as follows from the binary near theorem for the opposing point. Pick any three distinct arc directions \(e_1,e_2,e_3\) and take \(|d|\) small enough that \(y+e_m+d\) stays in the respective binary neighborhood. If \(y+d\in H_i\cap H_j\), each shifted unit point is excluded from both interiors by fixed-displacement exclusion; it lies on the original \(S(y,1)\). Therefore \(2e_m\cdot d+|d|^2=0\) for all three. Three distinct unit directions are noncollinear, so subtracting these equalities gives \(d=0\). Thus \(y\) is isolated in \(H_i\cap H_j\).

More generally \(y+d\in H_i\) gives \(2e\cdot d+|d|^2\ge0\) for each fixed arc direction and small shift, and \(y+d\in H_j\) gives \(\le0\), since otherwise the shifted point enters the corresponding prohibited interior. The inequalities combine for any finite selection of available arc points to constrain support approach directions.

Consequently a binary-near opponent \(y\) is isolated in the **top** support multiplicity \(M_{\ge |H(y)|}\) (labels absent at \(y\) stay absent nearby by finite closed supports). If exactly four supports \(\{i,j,k,l\}\) are present, any sufficiently nearby point with at least three supports other than \(y\) has both \(k,l\) and exactly one of \(i,j\). In particular no triple-support branch containing both binary seam labels propagates to \(y\). The two remaining triple types and any stress supported on isolated centers are not excluded.

