# Same-triple unit-neighborhood obstruction for the entire distance interval [1,2]
This extends the checked exact-distance-\(\sqrt3\) same-triple obstruction, and gives a cut-free witness version of the regular-map complementary-curve argument without a general path-monotonicity assumption. No full six-color contradiction is claimed.

## 1. Results and source

**Theorem.** If two unit circumferences have center distance \(d\in[1,2]\), no open neighborhood of their union is weak measurably three-colorable; equivalently, by the independently checked [local transfer theorem](local-masked-weak-transfer.md), none is ordinarily three-colorable.

The theorem follows from a stronger topological obstruction: there is no continuous map from the union of the two exact unit circles into a topological circle which assigns distinct values at every exact unit-distance pair. This is not a statement about ordinary discrete colorings of the exact one-dimensional circles alone. The open-neighborhood hypothesis is used to obtain the continuous map by the earlier independently checked [theorem on finite rectifiable families](three-hue-rectifiable-complementarity.md) inside a weak three-color open domain.

**Cut-free extension.** If two same-hue-triple common-exclusion witnesses (as previously defined using three nontrivial compact connected per-edge continua) have no true cuts, their centers cannot have distance strictly between one and two. In that case their one-sided strips can be used to draw two sufficiently close smooth curves in the same open complementary-three-color domain; the topological obstruction below is stable for such perturbations. The extension strictly assumes the witnesses and absence of cuts; it does not establish their occurrence in arbitrary weak six-colorings.

**Interior-support consequence.** In a hypothetical weak proper six-coloring, for any fixed hue triple \(A\), put \(U_A=\bigcap_{i\in A}\operatorname{int}H_i\). Then \(U_A\) avoids every distance in \([1,2]\). For each complementary pair of hue triples, \(V_A=U_A\cup U_{A^c}\) admits a locally finite decomposition into open blocks of diameter at most one, with distinct block closures separated by at least two. Their closed convex hulls have diameter at most one and separation at least \(\sqrt3\). The ten complementary-pair types are not asserted to cover all of the plane, or to give a six-color block cover.

Source and distinction. Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958 sections 6 and 6.2, particularly Lemma 3, https://arxiv.org/pdf/2502.01958, proves a same-trichromatic-multicolor exclusion in the regular-map setting for \(1<d<2\). Their preceding Proposition 12 and Corollary 4 use an index argument for complementary curves. Here we use the same lifted-index idea, but replace the particular three-path geometry by the connected cross-unit-pair relation for two circles and its smooth stability. This yields the unrestricted weak-open-domain theorem using the previously Cold-passed rectifiable approximation, and the explicitly conditional cut-free continuum version. We do not need or assert the general path-monotonicity step of the original map-type construction. The common-exclusion witness formalism is credited to OpenAI, *The Euclidean plane is not five-colorable*, angular and interface sections, https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections .

The continuous-circle-map result and all arguments below are proved separately; the prior exact three-arc result at \(\sqrt3\) is superseded as a special geometric obstruction. The local ordinary-to-weak transfer and interior-support/dense-open reduction used in the application were checked independently.

## 2. Exact cross-unit correspondence

Normalize the circles to
\[
A(t)=e^{it},\qquad B(s)=d+e^{is},\qquad t,s\in\mathbb R/(2\pi\mathbb Z).
\]
First suppose \(1<d\le2\). Let
\[
t_0=\arccos\frac{d^2-3}{2d}.
\]
This lies in \((0,\pi)\); the argument of arccos belongs strictly to \((-1,1)\) for these \(d\).

For fixed \(t\), a point \(B(s)\) with \(|A(t)-B(s)|=1\) is an intersection of the two unit circles centered at \(A(t)\) and \(d\). Their center distance
\[
|e^{it}-d|
\]
is strictly positive because \(d>1\). Thus no coincident-circle degeneracy. Intersections exist exactly when this distance is at most two, equivalent to \(\cos t\ge(d^2-3)/(2d)\). The allowed real representatives are \(t\in[-t_0,t_0]\), a proper arc. At an interior \(t\) there are exactly two intersections, and at either endpoint exactly one, with external tangency since both radii are one and center distance two.

Indeed, since \(\operatorname{Re}(e^{it}-d)<0\), choose a continuous argument of \(e^{it}-d\) in \((\pi/2,3\pi/2)\); the two intersection directions about \(d\) are
\[
s_\pm(t)=\arg(e^{it}-d)\ \pm\
\arccos(|e^{it}-d|/2)
\quad\bmod 2\pi.
\]
They are continuous, distinct in the interior, merging at each endpoint. Symmetrically all allowed \(s\) lie in the proper arc \([\pi-t_0,\pi+t_0]\) modulo \(2\pi\), by requiring the point \(B(s)\) to be within distance two of the first center. Choose the unique continuous representatives of \(s_\pm\) in that interval (the interval is contained strictly in \((0,2\pi)\)). Therefore the cross-edge set
\[
E_d=\{(t,s):|A(t)-B(s)|=1\}
\]
is connected, being the union of the two continuous branch graphs which meet at both endpoints. It is contained in the product of the two proper arcs just specified.

## 3. Lifted index contradiction

Suppose \(f:A(S^1)\cup B(S^1)\to\mathbb R/(3\mathbb Z)\) is continuous and assigns distinct values at every exact unit pair. Normalize the target circumference to three; no particular values of \(f\) at any vertices are required.

Lift \(f\circ A\) to a continuous real function \(F_A\) on \(\mathbb R\), and similarly \(f\circ B\) to \(F_B\). On the proper cross-edge parameter arcs choose the restrictions of these real lifts. The continuous function
\[
(t,s)\mapsto F_A(t)-F_B(s)
\]
on the connected cross-edge set \(E_d\) avoids every multiple of three. It lies in one of the complementary intervals of length three; by shifting \(F_B\) by a multiple of three normalize that interval to \((0,3)\).

Put \(\kappa=\pi/3\). The same-circle chord relation \(|A(t+\kappa)-A(t)|=1\) shows that the continuous real function
\[
\delta(t)=F_A(t+\kappa)-F_A(t)
\]
avoids every multiple of three for every real \(t\). Since the real parameter line is connected, some fixed integer \(j\) satisfies
\[
3j<\delta(t)<3(j+1)\qquad\text{for all }t.
\tag{1}
\]
This is a uniform interval statement, not just a bound at some angles; \(j\) may be negative and no assumption on winding is made.

There is a common point \(p=A(t_p)=B(s_p)\) with \(t_p=\theta=\arccos(d/2)\) and \(s_p=\pi-\theta\), where \(0\le\theta<\pi/3\) (single tangent intersection at \(d=2\)). The two angular parameters \(t_p\pm\kappa\) are in \((-2\pi/3,2\pi/3)\subset(-\pi,\pi)\). Because their points are at unit distance from \(p=B(s_p)\), both are allowed cross-edge \(t\)'s, so they lie in the same chosen real arc \([-t_0,t_0]\). There is no change of lift by going around the parameter circle.

Since \(p\) is the same physical point on both circles, \(m=(F_A(t_p)-F_B(s_p))/3\) is an integer. Applying the cross-edge interval to \((t_p+\kappa,s_p)\) and using (1) gives
\[
F_A(t_p+\kappa)-F_B(s_p)
=3m+\delta(t_p)\in(0,3)\cap(3(m+j),3(m+j+1)),
\]
hence \(m+j=0\). Similarly at the minus neighbor,
\[
F_A(t_p-\kappa)-F_B(s_p)
=3m-\delta(t_p-\kappa)
\in(0,3)\cap(3(m-j-1),3(m-j)),
\]
hence \(m-j-1=0\). Together they imply \(2j=-1\), impossible. This proves the continuous-map obstruction for \(1<d\le2\).

If \(d=1\), the second center \(d\) is itself on the first unit circle. Every point of the second circle is at unit distance from it; thus \(f\circ B\) avoids the value \(f(d)\). It has a continuous *periodic* real lift in an interval of length three, since the target circle minus one point is an interval. The increment at angular shift \(\kappa\) avoids multiples of three and lies in \((-3,3)\), so its sign is fixed and nonzero by continuity. Summing six such increments gives the zero period difference, contradiction. This completes the continuous-map obstruction for \([1,2]\).

For the weak measurable three-color open-neighborhood consequence, both unit circumferences are finite rectifiable closed paths in the open neighborhood. Each point has a unit neighbor along its own circle. Thus the previously established rectifiable-family approximation theorem applies and supplies precisely such a continuous map separating unit pairs. The obstruction then contradicts the weak coloring. The ordinary version follows by the local transfer on open domains.

## 4. Robustness for two smooth near-circumferences

Fix \(1<d<2\) (strictly, for transverse circle intersection). Let \(\widetilde A,\widetilde B\) be smooth parameterized loops of period \(2\pi\) sufficiently \(C^1\)-close to the normalized \(A,B\). Suppose they are contained in a weak proper three-color open domain and that both loops have the usual unit-neighbor matches near angular shift \(\kappa\), proved below. The same contradiction holds.

First the cross-edge relation of the original circles is a regular level set of
\[
g(t,s)=|A(t)-B(s)|^2-1.
\]
Indeed zero derivatives in both angular coordinates at a zero would imply that the nonzero unit vector \(A(t)-B(s)\) is perpendicular to both circle tangents, hence parallel to both unit radial vectors. The two radial vectors and the center displacement then lie on one line. Writing the radials as \(\pm1\) along that line, the four possible displacement lengths are \(|d|\), \(|d-2|\), \(|d+2|\). A unit length is possible only for \(d=1\) or \(d=3\) when \(d>0\). These are outside the present range. Thus the gradient is nonzero on the entire compact connected \(E_d\) from Section 2.

For completeness, its connectedness is stable under sufficiently small \(C^1\) perturbations of \(g\). The regular compact level set is a smooth embedded closed one-manifold in the angle torus. Choose a smooth normal from the gradient and a compact tubular collar, parametrized by \((\xi,\rho)\in E_d\times(-a,a)\) with \(\rho=0\) the zero set. In a sufficiently small closed collar the derivative of \(g\) in \(\rho\) is uniformly positive, and its two boundary signs are strict opposite. A sufficiently close \(C^1\) function retains these properties. For each \(\xi\) it has a unique zero \(\rho(\xi)\) by monotonicity and the intermediate value theorem, smoothly depending on \(\xi\) by the implicit function theorem. Outside the collar, the original \(g\) has absolute value bounded below on the compact complement, so no new zero occurs for the perturbed function. The perturbed zero set is exactly the connected normal graph. The collar can initially be chosen inside the product of slightly enlarged proper angle arcs \(|t|<t_0+\eta<\pi,\ |s-\pi|<t_0+\eta<\pi\), since the exact cross-edge set is compact in them. Therefore the connected cross-edge relation for \(\widetilde A,\widetilde B\) remains in such a product of lifted parameter arcs. Apply this to \(\widetilde g(t,s)=|\widetilde A(t)-\widetilde B(s)|^2-1\), which is \(C^1\)-close uniformly.

For the same-loop unit matching on \(\widetilde A\), use
\[
h(t,\tau)=|\widetilde A(t+\tau)-\widetilde A(t)|^2-1.
\]
For the original circle it is \(1-2\cos\tau\), with strictly positive derivative near \(\tau=\kappa\). On a sufficiently small fixed interval around \(\kappa\), the signs at endpoints oppose and the derivative stays uniformly positive. These properties persist under sufficiently small \(C^1\) perturbation for all \(t\). Hence a unique smooth periodic root \(\tau(t)\) near \(\kappa\) exists; put \(T(t)=t+\tau(t)\). Likewise the unique backward unit matching \(S(t)\) near \(t-\kappa\) is well-defined by the negative derivative there. By symmetry of the distance and uniqueness on these intervals they are inverses: \(T(S(t))=t,\ S(T(t))=t\). The same argument gives unit neighbors on the other loop, so every point on both loops has a unit neighbor in the open domain.

The two original circle intersections are transverse for \(1<d<2\). A sufficiently small smooth \(C^1\) perturbation of the pair of curves still has an intersection near the original upper one \((t_p,s_p)\): the map \(A(t)-B(s)\) has invertible derivative there, and on a small local coordinate patch the zero persists under \(C^1\)-small perturbation by the inverse function theorem/stable local degree. To be explicit, shrink a patch of local coordinates in which the original difference map itself is a diffeomorphism onto a disk centered at zero. The perturbed map postcomposed with its inverse is uniformly close to the identity there; if the perturbation has sup norm less than the disk radius, Brouwer's fixed point theorem applied to minus the error on the closed disk yields a zero. Thus an actual shared point \(\widetilde p=\widetilde A(\widetilde t)=\widetilde B(\widetilde s)\) exists with parameters near the originals.

By the rectifiable approximation theorem there is a continuous map \(f\) on both perturbed loops separating all unit pairs. Lift it along the real periodic parameters. The difference along the connected cross-edge relation still occupies one interval, normalized to \((0,3)\). The continuous function \(F_{\widetilde A}(T(t))-F_{\widetilde A}(t)\) avoids multiples of three, so lies uniformly in a fixed interval \((3j,3j+3)\). At the shared point \(\widetilde p\), the plus and minus neighbors have parameters \(T(\widetilde t),S(\widetilde t)\) inside the same lifted cross-edge \(t\)-arc, with no period jump: both are close to \(t_p\pm\kappa\in(-\pi,\pi)\) and are themselves cross edges. The integer \(m=(F_{\widetilde A}(\widetilde t)-F_{\widetilde B}(\widetilde s))/3\) then satisfies precisely the two incompatible interval identities of Section 3, with the backward increment equal to minus the forward increment from \(S(\widetilde t)\). Contradiction. This proves smooth near-circle robustness for each fixed \(d\in(1,2)\).

## 5. Cut-free common-exclusion witnesses

Recall the precise witness hypotheses. For each pair \(\{i,j\}\) in a triple of hues \(A\), there is a nontrivial compact connected continuum \(K_{ij}\) containing the center \(x\), such that both corresponding closed spatial supports avoid
\[
\Delta(K)=\{z:\min_{q\in K}|z-q|<1<\max_{q\in K}|z-q|\}.
\]
For a point \(z=x+e\) on the unit circle, let \(n_+(z)\) count continua containing a point strictly inside the unit disk centered at \(z\), and \(n_-(z)\) those containing a point strictly outside. If \(n_+\ge2\), the two witnesses by strict inequalities exclude all three \(A\) hues on an open polar strip outside the source unit circle near \(z\). Similarly \(n_-\ge2\) gives the inside strip. A true cut has both counts at most one. These are the elementary forced-side facts of the previous cut-incidence theorem. They follow because for a target with \(|z'-x|>1\), two continua with strict inside points each straddle distance one; the corresponding two distinct hue pairs cover \(A\).

Suppose the witness has no true cut, and let \(D=\mathbb R^2\setminus\bigcup_{i\in A}H_i\), its open complementary-three-hue domain. The forced-side angular open sets \(F_+,F_-\) cover the circle. For each angle take an angular neighborhood of it and a positive radial strip width valid on that patch for its chosen forced side, by the strict witnessing inequalities. If both sides are forced on an angular patch, the union of the two strips of a common minimum width contains the two-sided open polar strip minus its unit-circle arc. Since the \(A\)-hues are null on that union and the removed arc is planar-null, the entire open strip is \(A\)-null, hence belongs to \(D\) by definition of closed essential support. Thus the unit-radius points themselves are permitted on a patch with both forced signs.

Take finitely many such angular patches \(I_\ell\) covering the compact direction circle, with assigned signs \(\epsilon_\ell=\pm1\) and positive radial widths \(\eta_\ell\). A smooth nonnegative partition of unity \(\psi_\ell\) subordinate to the finite open cover gives \(g(\theta)=\sum_\ell\epsilon_\ell\psi_\ell(\theta)\). This smooth function has values in \([-1,1]\). For sufficiently small positive \(\varepsilon<\min_\ell\eta_\ell\), the smooth simple radial loop
\[
\gamma_\varepsilon(\theta)=x+(1+\varepsilon g(\theta))e(\theta)
\]
lies entirely in \(D\). Indeed if \(g>0\) (respectively \(g<0\)), an active patch of the positive (negative) sign is present, with appropriate radial width. If \(g=0\), both positive and negative active patches occur, so the two-sided strip argument permits the exact unit-radius point. The radius remains positive. The loops converge in \(C^1\) to the source unit circumference as \(\varepsilon\downarrow0\).

If there are two no-cut witnesses with the same hue triple \(A\), both loops can be chosen in the same \(D\) at their respective centers. If the center distance is strictly between one and two, choose the loops sufficiently close for Section 4. The restriction of the weak original six-coloring to \(D\) is a weak proper coloring by the three complementary hues, contrary to that section. This proves the cut-free same-triple assertion.

This extension is directed only at no-cut witnesses and strict distances \(1<d<2\), because a true cut may prevent a closed near-circle loop, and the transverse-intersection robustness at \(d=2\) is not established for arbitrary perturbations. It does not alter the independently checked earlier complementary-cut incidence bounds, where cuts were allowed.

## 6. Application to interior-support domains and block decomposition

Use the independently checked circle-richness/dense-open theorem: in a hypothetical weak six-coloring, let \(U_i=\operatorname{int}H_i\), \(T_i=\mathbb R^2\setminus(U_i+S^1)\), and \(D_i=U_i\cap\operatorname{int}T_i\). The six \(D_i\) are open independent sets with dense union. For a fixed triple \(A\), \(U_A=\bigcap_{i\in A}U_i\) and \(W=U_A+S^1\) are open. Each point of \(W\) has a unit neighbor in all \(U_i,\ i\in A\), so lies outside \(T_i\), hence outside \(D_i\), for those three hues. Thus \(W\) has a dense-open partial coloring by the complementary three \(D_i\)'s. As established by the independently checked local ordinary-to-weak transfer, \(W\) admits a weak proper measurable three-coloring.

If \(x,y\in U_A\) had distance in \([1,2]\), both full unit circumferences about them lie in \(W\); this open neighborhood contradicts Section 3. Thus \(U_A\) avoids that entire closed interval. Unlike the cut-free witness case, these circles are exact and need no near-circle or distance perturbation.

From the earlier availability theorem, for complementary triples \(A,A^c\), every cross distance between \(U_A,U_{A^c}\) is strictly greater than two: their unit neighborhoods cannot intersect, because any common point would have a unit neighbor in the interior support of every hue. (This is an earlier result, not newly proved by the lifted index.)

For \(V_A=U_A\cup U_{A^c}\), all distances in \([1,2]\) are absent, and any close pair belongs to the same triple type. Define \(x\sim y\) in \(V_A\) if \(|x-y|<1\). This is an equivalence relation: if \(|x-y|<1,\ |y-z|<1\), then \(|x-z|<2\); avoidance of \([1,2]\) forces \(|x-z|<1\). Its classes are open (each point has a small open ball in \(V_A\) at distances less than one from that point), of diameter at most one, and every pair of points from distinct classes has distance strictly greater than two. Choose one representative per class. Representatives are separated by more than two and every class lies in the closed unit ball about its representative; thus only finitely many class closures meet a given compact set. Each closure is compact of diameter at most one, and distinct class closures have separation at least two. A class cannot mix complementary types because no cross pair is at distance less than one.

If \(K,L\) are two distinct class closures, their closed convex hulls still have diameter at most one and gap at least \(\sqrt3\). Indeed write any \(p\in\operatorname{conv}K,q\in\operatorname{conv}L\) as means of independent finitely supported random variables \(X\in K,Y\in L\). Then
\[
4\le\mathbb E|X-Y|^2
=|p-q|^2+\operatorname{Var}(X)+\operatorname{Var}(Y).
\]
Each variance is at most \(1/2\) from \(\operatorname{Var}(X)=\tfrac12\mathbb E|X-X'|^2\) for an independent copy \(X'\) and diameter at most one. Hence \(|p-q|^2\ge3\); compactness of finite-dimensional convex hulls gives the claimed closed-hull gap. This geometric consequence is only for each fixed complementary-pair type, not a claim that these ten types give a full six-color convex cover or that convexifying preserves the original support identities across types.

The result supplies stronger exact-triple spacing and a controlled block structure. Interior triple regions need not cover large area (open two-hue patches occur), and triple witnesses may be boundary objects with cuts. The remaining bridge to a contradiction for unrestricted six-coloring has not been established.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
