# Profile-preserving priority turns avoiding traces into actual shell exclusions

AI-assisted working proof, not peer reviewed. We consider arbitrary weak
measurable proper finite colorings, not just BV or regular tilings.
The result applies to a suitably **priority-normalized** coloring
with the same allowed triangle-palette list \(M\). It forces
actual two-guard shell omission on generic direct transition
roots. It does not yet eliminate a profile or prove
that the relevant connected or rectifiable root configurations
occur.

All unit-pair and unit-triangle tests use planar translation
measure times normalized angular measure. Unit triangle palettes
are unordered **sets of three distinct labels**. A repeated
label counts as forbidden even if a notation for the tuple is
used. Write \(A_i^{(1)}\) for the spatial density-one set of the
phase \(A_i\).

## 1. Exact-pose and priority conventions

A forbidden triangle at any fixed orientation occurs on a
planar null set of translations. This follows from a.e. weak
pose legality by continuity of the forbidden tuple integral
in orientation on a bounded translation window. Expand the
finite sum of phase-indicator products and use local \(L^1\)
translation continuity on each factor. The same fact holds
for forbidden unit pairs. In particular if the sites of any
fixed exact unit triangle are all density-one points of their
actual labels, its palette is allowed: a common small translation
keeps each label on probability \(1-o(1)\) by density, and
the union bound contradicts the fixed-orientation null assertion
if the tuple is forbidden.

Fix a total order on labels and renumber for the purpose of the
priority objective. For any at-most-a.e. profile constraint \(M\)
we can replace a hypothetical weak \(M\)-coloring by another
with
\[
 c(z)=\min\{i:G_i(z)=0\}\quad\text{for a.e. }z,\qquad
 G_i(z)=\int\mathbf1_{\{\{i,c(z+v),c(z+Rv)\}\notin M\}}\,d\sigma(v),
 \quad R=R_{\pi/3}.
\tag{1}
\]
This is the
[monotone priority normalization](profile-preserving-monotone-priority.md);
for clarity recall its proof. Fix an integrable positive weight.
Approximate the infimum of the integrated rank over weak
\(M\)-colorings pointwise no larger than the current coloring,
then repeat with errors tending to zero. The successive
colorings descend a.e.; since the range is finite they stabilize
pointwise a.e. Almost every weak pair or triangle pose avoids
the spatial null set on all its sites, by Fubini, so its finite
tuple stabilizes and preserves legality. Integrated ranks
converge by domination. Any strictly lower feasible coloring
would belong to every earlier downward cone and is thus
excluded by the approximate infima.

If (1) fails on positive area, fix one lower feasible label
\(i\) on a positive-measure set, and restrict to a positive-area
part of it in a ball of diameter less than one. Recolor this
whole part by \(i\). No unit edge or unit triangle contains two
recolored sites, even though the recolored set need not be
finite or open. Pair legality follows because \(G_i=0\)
forbids repeats of \(i\) at unit neighbors. Triangle legality
follows by re-anchoring each affected pose at its unique
changed site (and if necessary exchanging its peripheral sites,
which does not change the unordered palette). That positional
and angular change preserves the pose measure; the three
possible affected sites are a finite union of tests. The
result is strictly lower, a contradiction. Almost every actual
label at a root is a candidate because the original coloring
already obeys \(M\). This proves the **weak-a.e.** priority rule,
not a selection condition at every exceptional fixed point.

## 2. Each maximal-palette label passes the triangle test at its shell site

Fix any center \(x\) and any typical trace sequence
\(x_n+r_ne^{it}\to x+e^{it}\), and let \(p_i(t)\) be its weak-\(*\)
angular color coordinates. For a forbidden tuple \(i,j,k\)
consider
\[
 B_n(t,v)=1_{A_j}(x_n+r_ne^{it}+v),\qquad
 C_n(t,v)=1_{A_k}(x_n+r_ne^{it}+Rv).
\]
For almost every \((t,v)\) all three sites of the exact
unit triangle with root \(x_n+r_ne^{it}\) are density-one sites.
For the root this is sampling typicality. For the others the
sum maps have nonzero Jacobians away from the parallel angular
pairs, so they pull plane-null exceptions back to product-null
sets there. Thus, **even though the root distribution is on a
circle rather than planar**, the exact-pose observation in §1
gives
\[
           1_{A_i}(x_n+r_ne^{it})\, B_n(t,v) C_n(t,v)=0
                                      \quad\text{a.e. }(t,v).
\tag{2}
\]
The two target factors \(B_n,C_n\) converge strongly in angular
product \(L^1\) to the corresponding factors \(B,C\) at \(x\)
and radius one. This is precisely the change of variables of
the primary [two-sum transfer proof](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex):
away from almost-parallel angles the Jacobian is bounded
below and multiplicity at most two, so planar continuous
approximants converge under the pullbacks; the omitted angular
area tends to zero. For the \(C_n\) factor simply rotate
the direction variable by \(R\). Since the factors are bounded,
their product also converges strongly. Then weak-\(*\)
convergence of the first factor against \(\int BC\,d\sigma(v)\)
in (2) proves
\[
                     p_i(t)B(t,v)C(t,v)=0
                              \quad\text{a.e. }(t,v).
\tag{3}
\]

Let \(t_0\) be an angular density-one point of
\(D_i=\{t:p_i(t)>0\}\), and \(z=x+e^{it_0}\).
If \(z+v_0,z+Rv_0\) are density-one of labels \(j,k\), and
\(e^{it_0}\) is parallel to neither \(v_0\) nor \(Rv_0\),
then \(i,j,k\) is legal. Indeed the local maps
\((t,v)\mapsto x+e^{it}+v\) and
\((t,v)\mapsto x+e^{it}+Rv\) near \((t_0,v_0)\)
are each nonsingular. On a parameter box of side \(O(r)\)
the failures of each density-one peripheral label cost
\(o(r^2)\) by local change of variables, and \(t\notin D_i\)
also costs \(o(r^2)\). If the tuple were forbidden, this
would contradict (3) on the remaining positive-area box.

In particular, whenever \(z\)'s own unit shell is typical
angular-a.e., label \(i\) passes \(G_i(z)=0\); the finitely
many parallel directions do not matter. This is a triangle
profile constraint, **not merely** the usual palette claim
that a chosen label has no same-color unit neighbor. The
latter also follows, either by including repetitions in
(2) or by the original two-sum transfer.

Use countable trace families generating each maximal label
occurrence set \(P_x(t)\) modulo angular null sets, and apply
(3) and its density-point inference to each trace. Thus for
every fixed \(x\) and angular-a.e. \(t\), all maximal palette
labels at that angle pass the triangle admissibility test
at \(z=x+e^{it}\) whenever \(z\)'s own shell is typical.

## 3. Actual shells of generic direct transition roots

Let \(Z\) be a Borel conull set of density-one sites whose
own radius-one shells are typical angular-a.e. and where
(1) holds. Spatial Fubini gives conullness of the new shell
condition in \(Z\). Call \(x\) shell-generic below if
\(x+e^{it}\in Z\) for angular-a.e. \(t\). Then
\[
                    c(x+e^{it})=\min P_x(t)
                                  \quad\text{for a.e. }t.
\tag{4}
\]
Indeed the exact circle at \(x\) contributes its actual
labels to \(P_x\) by the constant typical sampling. By
§2 each available palette label passes (1) at a.e. target
site, so the actual label is no larger than their minimum.
These two directions give (4).

Almost every planar root is shell-generic, and so is
\(\mathcal H^1\)-almost every root in a given countably
rectifiable track. In the latter assertion take bounded
Lipschitz charts \(\gamma(s)\). The map
\((s,t)\mapsto\gamma(s)+e^{it}\) has determinant in absolute
value \(|\gamma'(s)\cdot e^{it}|\), nonzero at each
nonzero-speed differentiability parameter except two angular
directions. The area formula pulls the null set \(Z^c\)
back to a product-null set off the zero determinant; then
Fubini and the one-dimensional area formula on the
nonzero-speed parameters give the result. Zero-speed and
nondifferentiability parameters contribute length-null
images. No universal statement on purely unrectifiable one-dimensional root sets is intended.

Fix a pair \(a,b\) and use an order with both of these names
last. At every shell-generic \(x\in\Lambda_{ab}\), the common
avoiding trace on its circle has some positive residual
coordinate at almost every angle, so \(P_x(t)\) contains an
earlier label at each such angle. Equation (4) gives:
\[
 \textbf{The actual circle at \(x\) omits both guards \(a,b\)
 angular-a.e.}
\tag{5}
\]
In fact a single trace avoiding both guards suffices for (5).
We use the published [common direct-transition trace](complement-free-profile-reduction.md#5-common-angular-marginals-from-the-two-endpoints).

In P1/P2 take \(a,b=4,2\). A.e. fourth-phase root must see
actual label 2 on positive angular measure, since otherwise
mark those roots as a refined phase and apply the
[density-root odd-link theorem](density-root-odd-triangle-links.md)
with the bipartite pruned \(L_4\). Refining the phase in this
way adds no monochromatic unit conflicts, and its rooted
link is really pruned by Fubini at the marked roots.
Therefore in this priority-normalized profile
\(\Lambda_{24}\cap A_4\) is planar null. The cutoff
(5) nevertheless applies also on arbitrary rectifiable
\(\Lambda_{24}\) tracks up to length-null points, without
halfplane tangents. It does not supply the earlier
tangent-sector alternating law at these tracks.
