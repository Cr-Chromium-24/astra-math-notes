# Prescribed open classes and closure-respecting weak measurable extension
This refines the earlier [local continuous-weight transfer](local-masked-weak-transfer.md) and [dense-open equivalence](circle-richness-dense-open-transfer.md). It supplies a map-like structural reduction without regular boundary assumptions. It does not solve six-colorability.

## 1. Main conclusions

**Relative local transfer.** Let \(D\subseteq\mathbb R^2\) be open and \(F_1,\ldots,F_k\subseteq D\) relatively open forbidden regions. If there is an ordinary proper \(k\)-coloring of the unit graph on \(D\) such that no point of \(F_i\) receives label \(i\), then there is a weak measurable proper \(k\)-coloring on \(D\) avoiding \(i\) almost everywhere on \(F_i\). The \(F_i\)'s may overlap and need not be bounded. In particular prescribed open colors can be retained by forbidding every other hue on each prescribed open region. No claim for arbitrary non-open restrictions is made.

**Closure-respecting extension.** Let \(V_1,\ldots,V_k\) be pairwise disjoint open unit-independent sets in the plane whose union is dense. They admit an ordinary proper global \(k\)-coloring extending their specified colors and assigning hue \(i\) only in \(\overline{V_i}\). They also admit a global weak proper measurable \(k\)-coloring with measurable classes \(A_i\) satisfying
\[
V_i\subseteq A_i\ \text{a.e.},\qquad A_i\subseteq\overline{V_i}\ \text{a.e.},
\qquad H_i=\overline{V_i},
\tag{1}
\]
where \(H_i\) denotes the closed spatial essential support of \(A_i\). In the a.e. inclusions, the first means \(|V_i\setminus A_i|=0\), the second \(|A_i\setminus\overline{V_i}|=0\). Every connected subset of \(H_i\) then has diameter at most one, including boundary-only connected subsets.

The classes can be taken regular open: replace \(V_i\) by \(U_i=\operatorname{int}\overline{V_i}\). These \(U_i\)'s are still pairwise disjoint open independent sets of dense union and have the same closures. The resulting weak coloring has \(H_i=\overline{U_i}\) and \(\operatorname{int}H_i=U_i\).

By the earlier dense-open theorem and OpenAI transfer, if an ordinary proper \(k\)-coloring of the plane exists, there is such a weak measurable \(k\)-coloring whose exact essential supports are the closures of mutually disjoint regular open independent sets of dense union, and all their connected components are compact of diameter at most one. This is a reduction, not a regular map coloring with locally finite boundaries. The omitted boundary of the dense open domain may have positive area. Same-hue short-distance relay chains between different components are not excluded.

### Source and priority

OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), continuous-factor transfer and rotational spectral rigidity:
https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections
Especially transfer.tex and spectral.tex. We use the previously independently cold-passed local continuous-periodic-weight transfer for ordinary coloring of open domains. Its proof preserves the positive mask defining an open domain; here we append continuous zero-observable constraints that encode arbitrary open forbidden-hue regions.

The ordinary closure-respecting extension uses elementary finite graph compactness and the density and openness of the prescribed colors. The measured closure support equality and component diameter follow from those exact retained constraints. The earlier dense-open equivalence by circle richness did not itself ensure the chosen weak extension retained the original open partial coloring. No independent search establishes a definitive priority claim. We distinguish these closed-support conclusions from classical closed-set chromatic number (each of our \(H_i\)'s may contain some boundary unit pairs) and from regular map-type geometry.

## 2. Relative local transfer retaining open prohibitions

Recall the checked weighted local transfer for a bounded open domain \(D_0\). Choose a large rational period \(L\) so copies \(D_0+Ln\) are separated by more than one. Let
\[
w_0(x)=\min(1,\operatorname{dist}(x,\mathbb R^2\setminus D_0)),
\qquad
w(x)=\sum_{n\in\mathbb Z^2}w_0(x-Ln).
\]
This is continuous periodic, with positive set exactly the union of copies. From an ordinary proper coloring on \(D_0\), form weighted functions \(f_i(x)=w(x)1_{\{\text{copy color}=i\}}\), zero off the copies. No measurability of the ordinary colors is assumed. They satisfy zero same-hue unit products and \(\sum_i f_i=w\).

For each forbidden open region \(F_i\subset D_0\), define another continuous periodic nonnegative mask
\[
\rho_i(x)=\sum_{n\in\mathbb Z^2}
\min(1,\operatorname{dist}(x-Ln,\mathbb R^2\setminus F_i)).
\]
If \(F_i\) is empty, set the mask identically zero (the displayed formula has distance 0 everywhere anyway). Relative openness in the open \(D_0\) implies it is open in the plane. The mask is well defined with locally finite disjoint supports, and is positive precisely on the copies of \(F_i\). The original ordinary coloring satisfies
\[
f_i(x)\rho_i(x)=0 \quad(x\in\mathbb R^2).\tag{2}
\]

To recall the orbit system, let \(E\) be the algebraic plane and \(K\) its algebraic unit rotations. The compact metrizable state space is \(([0,1]^k)^E\times S^1\times(\mathbb R^2/L\mathbb Z^2)\), whose state is \((F,u,t)\). Under the state translation by \(z\in E\), the array becomes \(F(x+z)\), \(t\) becomes \(t+u^{-1}z\), \(u\) unchanged. State rotation by \(v\in K\) replaces array by \(F(vx)\), \(u\) by \(v^{-1}u\), and keeps \(t\). Koopman operators obey the OpenAI covariance \(V_vT_zV_v^{-1}=T_{vz}\). Average the starting state (weighted array restricted to \(E\), \(u=1,t=0\)) by the amenable algebraic Euclidean group on its orbit closure. The resulting invariant Borel probability is \(\mu\).

The closed constraints on the orbit closure are, for every \(x,y\in E\) with unit relation as indicated,
\[
\sum_i F_i(x)=w(u^{-1}x+t),\qquad
F_i(x)F_i(y)=0\ (|x-y|=1),\qquad
F_i(x)\rho_i(u^{-1}x+t)=0 .\tag{3}
\]
All are coordinatewise closed identities, since the periodic masks are continuous; they hold at the initial state by properness and (2), and on its orbit by the parameter convention, hence on the orbit closure.

Let \(f_i=F_i(0)\), \(m=\sum_i f_i=w(t)\), and \(n_i=\rho_i(t)\) as observables in this system. Both \(m\) and each \(n_i\) belong to the continuous translation subspace \(\mathcal H_c=L^2(\mathcal F_c)\) of OpenAI's continuous-factor lemma: algebraic translating by \(z\) amounts exactly to shifting their torus argument by \(u^{-1}z\) and their uniform continuity makes the \(L^2\) translation difference vanish as \(z\to0\). Under the real extension of the translation action,
\[
T_xm=w(u^{-1}x+t),\qquad T_x n_i=\rho_i(u^{-1}x+t)
\tag{4}
\]
for each fixed real \(x\), as \(L^2\) equivalence classes; this follows by algebraic approximation and uniform continuity.

Project the origin labels as in the checked transfer, \(p_i=\mathbb E(f_i\mid\mathcal F_c)\). Then \(0\le p_i\le1\), \(\sum_i p_i=m\), and (3) at \(x=0\) gives
\[
p_i n_i=\mathbb E(f_i n_i\mid\mathcal F_c)=0.\tag{5}
\]
Here \(n_i\) is bounded and measurable in that factor, so pulling it outside conditional expectation is legitimate. For every algebraic translation \(z\), Koopman multiplicativity gives \((T_zp_i)(T_z n_i)=0\) a.e. For any real translation \(x\), approximate \(z\to x\) in \(E\). Both factors converge strongly in \(L^2\) and remain bounded between zero and one, so their products converge in \(L^1\) (Cauchy–Schwarz or telescoping). Thus
\[
(T_xp_i)\rho_i(u^{-1}x+t)=0\quad\text{a.e. }\mu\ \text{for each real }x.
\tag{6}
\]
No pointwise multiplicativity of the real action is required.

The earlier weighted local transfer applies unchanged to the same-hue unit products in (3): projected labels have zero pair correlations for real unit displacements, since the wild residuals of the rotation-fixed origin labels have Haar spectral law off the continuous factor. Write jointly measurable nonnegative representatives \(P_i(x,\omega)\) of \(T_xp_i\) as in that proof. For a.e. \((x,\omega)\), (4), (6) and the sum give
\[
\sum_i P_i(x,\omega)=w(u^{-1}x+t),
\qquad P_i(x,\omega)\rho_i(u^{-1}x+t)=0.
\]
For almost every state the chosen representatives also have zero products on a.e. angular unit pairs, by the same Tonelli argument as in the checked theorem. Select a state satisfying all these countably many a.e. requirements. At almost every point of the positive mask \(w\) choose the least positive coordinate as its hue. No such choice can be \(i\) at a point where \(\rho_i>0\), so the weak proper coloring respects all forbidden open regions on each moved copy. Pull one copy back to \(D_0\). This proves relative local transfer for bounded open domains. The use of zero products rather than lower bounds by prescription weights ensures exact a.e. prohibition, not merely a positive probability of the intended hue.

For arbitrary open \(D\), exhaust by the bounded open domains \(D_n=D\cap B(0,n)\). Apply the bounded theorem with forbidden regions \(F_i\cap D_n\). Extend the resulting indicators by zero outside \(D_n\); they now vanish a.e. on the entire \(F_i\) for every \(n\) (also where \(F_i\) is outside \(D_n\)). Take weak \(L^2_{\rm loc}\) limits as in the earlier checked proof. Then the limits \(a_i\) are nonnegative, sum to \(1_D\), have zero local angular products, and still vanish a.e. on \(F_i\) by closedness of that linear subspace on each bounded window. The zero angular products pass using local compactness of circle convolution (its Fourier multiplier \(O((1+|\xi|)^{-1/2})\) gives bounded local \(H^{1/2}\) images of truncated \(L^2\) inputs); pair weak convergence with this strong local convergence and a compact spatial cutoff, as in the previous transfer. Selecting a positive coordinate a.e. in \(D\) gives the relative weak coloring. This proves the theorem without assuming the weak limit is itself pure.

## 3. Ordinary extension with prescribed closures

Let the \(V_i\) be pairwise disjoint open independent sets of dense union \(V\). At each real point \(p\) impose the local restriction
\[
c(p)\in I_V(p):=\{i:p\in\overline{V_i}\}.
\tag{7}
\]
The set on the right is nonempty because the finite union of the closures equals the closure of the dense union. If \(p\in V_i\), no other \(V_j\) has \(p\) in its closure, since \(V_i\) is an open neighborhood disjoint from \(V_j\). Thus (7) already implies exact agreement with the prescribed hue on \(V_i\).

Apply finite-constraint compactness to the product of label choices over all real planar points, with every exact unit-edge properness constraint and every unary restriction (7). All are closed finite-coordinate constraints. To satisfy any finite family, collect its finitely many point coordinates \(p_1,\ldots,p_n\). The union \(V\) is dense open, so a common translation vector \(h\) placing every \(p_j+h\) in \(V\) can be chosen arbitrarily small: intersect the finitely many translated dense open sets \(V-p_j\). If a label \(i\) is excluded by (7) at one of these points, it has an open neighborhood outside \(\overline{V_i}\), hence that exclusion persists for sufficiently small translations. There are only finitely many exclusions and points here, so choose \(h\) within a shared positive tolerance preserving all of them. Color \(p_j\) by the unique hue of \(p_j+h\) in the prescribed disjoint open sets. This satisfies every unit edge (translation preserves distances) and every closure restriction. In particular it respects any prescribed hue points included in the finite list. Compactness gives an ordinary proper global extension satisfying (7) for all real \(p\).

Now invoke Section 2 with \(D=\mathbb R^2\) and the forbidden open regions \(F_i=\mathbb R^2\setminus\overline{V_i}\). The ordinary closure-respecting extension is the input. The resulting weak proper coloring has measurable classes \(A_i\) with \(|A_i\setminus\overline{V_i}|=0\). On \(V_i\) every other hue is forbidden (because \(V_i\) misses all other closures), so \(A_i=V_i\) a.e. relative to \(V_i\). Every point of \(\overline{V_i}\) therefore has positive \(A_i\)-measure in every neighborhood (each contains a nonempty open subset of \(V_i\)), and every point outside \(\overline{V_i}\) has a neighborhood of zero \(A_i\)-measure. Thus \(H_i=\overline{V_i}\) exactly, proving (1).

## 4. Regular open refinement and bounded support components

First observe that for an open unit-independent set \(V_i\), it has no unit pair with its own closure: if \(x\in V_i,\ y\in\overline{V_i}\) and \(|x-y|=1\), choose \(y_n\in V_i\) tending to \(y\). Then \(x_n=x+(y_n-y)\in V_i\) for all large \(n\), by openness at \(x\), and \(|x_n-y_n|=|x-y|=1\), contradiction. Thus
\[
x\in V_i,\ y\in H_i=\overline{V_i}\Longrightarrow |x-y|\ne1.
\tag{8}
\]
This does NOT assert the absence of unit pairs with both endpoints on the closure boundary.

The sets \(U_i=\operatorname{int}\overline{V_i}\) remain pairwise disjoint. If an open ball lay in \(U_i\cap U_j\), then both disjoint open \(V_i,V_j\) would be dense in that ball, impossible. Each \(U_i\) is itself unit-independent: if \(x,y\in U_i\) have unit distance, choose a small ball \(B\) about \(x\) within \(U_i\) whose translate by \(e=y-x\) lies inside \(U_i\). Both \(V_i\cap B\) and \((V_i-e)\cap B\) are open dense subsets of \(B\), because \(V_i\) is dense in \(U_i\). Their intersection gives a unit pair in \(V_i\), contradiction. Thus replacing by \(U_i\)'s preserves open proper partial coloring, disjointness, and density of the union. Also \(\overline{U_i}=\overline{V_i}\) because \(V_i\subset U_i\subset\overline{V_i}\); hence they are regular open, \(U_i=\operatorname{int}\overline{U_i}\). The same closure-respecting extension can be chosen with these prescribed sets, without changing the support closures.

Finally, let \(C\subset H_i\) be any connected subset, not assumed a curve or to meet \(V_i\). If \(x,y\in C\) have \(|x-y|>1\), choose \(x_n\in V_i\) approaching \(x\). For large \(n\), distances from \(x_n\) to \(x\) and \(y\) are respectively below and above one. The continuous scalar distance function on the connected set \(C\) has an interval image, so some \(z\in C\) has \(|x_n-z|=1\), contradicting (8). Therefore \(\operatorname{diam}C\le1\). In particular all connected components of the closed \(H_i\)'s are closed, bounded and hence compact, even boundary-only components.

The prior circle-richness/dense-open equivalence says any ordinary proper \(k\)-coloring yields pairwise disjoint open independent classes with dense union (using the OpenAI ordinary-to-weak transfer). Combining it with the present theorem proves the claimed existence of a weak proper coloring with support closures exactly the chosen open classes and bounded components. The now-regular open interiors are pairwise disjoint, while the high-support overlap may lie entirely in the boundary union.

## 5. Limitations and topological route

This is a stronger map-like reduction than merely an arbitrary measurable partition or a dense-open partial coloring without an extension. It rules out unbounded connected monochromatic support components and makes every support point approachable by actual open monochromatic patches. It also preserves the exact prescribed open geometry in the resulting weak coloring.

But distinct same-hue connected components may have gaps arbitrarily close to zero, and may form short-distance relay chains. For example three sufficiently small open disks centered at \((0,0),(0.6,0),(1.2,0)\) with radius \(0.04\) are jointly unit-independent, while consecutive disks have all cross distances below one and outer disks above one. The diameter theorem for connected components does not merge such chains into a single bounded block. Nor does it establish local finiteness of connected components or that all boundary points form curves rather than fractal sets of positive measure. Thus it does not establish the prerequisites of the known closed convex-block or regular map-type seven-color theorems, and no whole-plane six-color contradiction is claimed.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
