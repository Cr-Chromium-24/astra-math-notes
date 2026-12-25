# Local ordinary-to-weak measurable transfer via a continuous periodic weight
This is a local-domain extension of the OpenAI planar transfer theorem. It is not a new proof of spectral rigidity, and does not resolve six-colorability.

## 1. Theorem and consequence

For any open set \(D\subseteq\mathbb R^2\), ordinary proper \(k\)-colorability of its induced unit-distance graph is equivalent to weak measurable proper \(k\)-colorability on \(D\). The weak condition concerns the pair measure \(dx\,d\sigma(u)\) on \(x,x+u\in D,\ |u|=1\). No assertion is made for arbitrary non-open domains.

In particular a proper coloring of a dense open subset of \(D\) implies a weak measurable proper coloring on \(D\): every finite configuration in \(D\) can be translated by an arbitrarily small common vector into the dense open subset, then finite graph compactness gives ordinary coloring, and the local transfer below applies.

The main device is a continuous periodic weight positive exactly on isolated copies of a bounded open domain. It is retained by the ordinary-to-continuous spectral factor without a mask-boundary ambiguity or assumptions about the distribution of orientations and phases. We use weighted coordinates in place of discrete labels.

As a consequence for the [circle-richness/dense-open reduction](circle-richness-dense-open-transfer.md), if \(A\) is any fixed hue triple in a hypothetical weak six-coloring, the simultaneous interior-support domain \(U_A\) contains no pair of points at distance \(\sqrt3\), in addition to the unit-distance and complementary-triple restrictions. Details in Section 5.

### Sources and scope

OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026):
https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026
The precise imported facts are the continuous-factor lemma and transfer argument:
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transfer.tex
and Haar rigidity for rotation-invariant wild character laws:
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/spectral.tex .

The original theorem transfers a proper labeling of the whole plane. This adaptation preserves a positive spatial weight on an arbitrary bounded open domain and then uses exhaustion. The weight-preservation construction and local exhaustion are the new parts; spectral rigidity, positivity of the continuous projection, and joint measurable sampling are imported. Initial searches did not find an identical local-domain statement; this is not a conclusive priority claim. Prior independent-density and probabilistic transfer arguments use related spectral projections but do not assert preservation of arbitrary open-domain geometry.

## 2. Bounded domain: weighted periodic system

Assume a nonempty bounded open \(D_0\) has an ordinary proper coloring \(c:D_0\to\{1,\ldots,k\}\), not assumed measurable. Take a period \(L>0\) so large that the closed containing balls of copies \(D_0+Ln,\ n\in\mathbb Z^2\), are pairwise separated by more than one. For example if \(D_0\subset B(0,R)\), choose \(L>2R+1\). Put
\[
w_0(x)=\min(1,\operatorname{dist}(x,\mathbb R^2\setminus D_0)),
\qquad
w(x)=\sum_{n\in\mathbb Z^2}w_0(x-Ln).
\]
The first function is continuous, zero off \(D_0\), and strictly positive at each point of \(D_0\). The sum is locally finite with disjoint supports, so \(w\) is continuous \(L\mathbb Z^2\)-periodic, valued in \([0,1]\), uniformly continuous on the torus; its positive set is exactly the union of the copies. No boundary-measure assumption on \(D_0\) is imposed.

Repeat the given coloring on each copy, and define weighted coordinates \(f_i(x)\) on the full real plane equal to \(w(x)\) where the translated color is \(i\), zero otherwise (zero outside all copies). These possibly nonmeasurable functions satisfy exactly
\[
\sum_i f_i(x)=w(x),\qquad f_i(x)f_i(y)=0\quad\text{if }|x-y|=1. \tag{1}
\]
The second condition follows from properness inside each copy, separation between copies, and zero weights outside.

Use OpenAI's groups \(E\), the countable algebraic plane, and \(K=\{v\in E:|v|=1\}\), the multiplicative algebraic unit rotations. The semidirect group is amenable as an extension of two abelian groups. Consider the compact metrizable state space
\[
X=([0,1]^k)^E\times Y,\qquad Y=S^1\times(\mathbb R^2/L\mathbb Z^2).
\]
A state is \((F,u,t)\), an array on algebraic points plus orientation and torus phase. Intended weight at \(x\) is \(w(u^{-1}x+t)\), using complex multiplication and torus reduction. Start with the array restricted from (1), and \(u=1,t=0\).

State translations \(A_z,\ z\in E\), replace \(F(x)\) by \(F(x+z)\), keep \(u\), and send \(t\) to \(t+u^{-1}z\). State rotations \(B_v,\ v\in K\), replace \(F(x)\) by \(F(vx)\), send \(u\) to \(v^{-1}u\), and keep \(t\). These are continuous homeomorphisms. For Koopman operators use \(T_z g=g\circ A_z,\ V_vg=g\circ B_v\); substitution gives \(V_vT_zV_v^{-1}=T_{vz}\), the OpenAI covariance convention. These state transformations generate the amenable algebraic Euclidean action with the chosen pullback conventions.

Let \(\Omega\) be the compact orbit closure of the starting state and \(\mu\) an invariant Borel probability on it, obtained by amenable Følner averages of the initial point mass and weak compactness, as in OpenAI. At EVERY state in \(\Omega\),
\[
\sum_i F_i(x)=w(u^{-1}x+t)\ (x\in E),\qquad
F_i(x)F_i(y)=0\ (x,y\in E,\ |x-y|=1). \tag{2}
\]
These hold on the orbit by (1) and the stated parameter action, and are closed coordinate constraints. Thus they hold on the orbit closure, with no boundary ambiguity because the weight is continuous. No Haar phase or orientation law is needed.

Now write \(f_i(F,u,t)=F_i(0)\) for the coordinate observable on the probability space, and \(m=\sum_i f_i\). These origin observables are rotation-fixed. Equation (2) gives
\[
m(F,u,t)=w(t),\quad T_zm(F,u,t)=w(u^{-1}z+t).
\]
Uniform continuity of \(w\) on its torus gives
\[
\|T_zm-m\|_2\le\sup_{t,|h|\le |z|}|w(t+h)-w(t)|\longrightarrow0
\quad(z\to0,\ z\in E).
\]
Hence \(m\) is a continuous vector in the exact sense of the OpenAI continuous-factor lemma. Its extended real translations are
\[
T_xm(F,u,t)=w(u^{-1}x+t)\quad(x\in\mathbb R^2) \tag{3}
\]
as \(L^2(\mu)\) classes, by algebraic approximation and the same uniform continuity.

## 3. Continuous-factor transfer preserving the weight

The OpenAI continuous-factor lemma identifies the usual-topology continuous translation-orbit subspace with \(L^2(\mathcal F_c)\) for a factor. Its orthogonal projection is conditional expectation, commutes with translations and rotations, and translations there extend to a strongly continuous unitary real-plane action preserving positivity and the constant one.

Write
\[
p_i=\mathbb E(f_i\mid\mathcal F_c),\quad b_i=f_i-p_i .
\]
Then \(0\le p_i\le1\) and critically \(\sum_i p_i=\mathbb E(m\mid\mathcal F_c)=m\), because the weight \(m\) is in the factor. Each \(b_i\) is rotation-fixed and its spectral measure gives zero mass to ordinary continuous characters (orthogonal complement of the continuous subspace). The measure is rotation invariant by covariance and rotation-fixedness. OpenAI's Haar rigidity theorem implies it is a multiple of Haar on the discrete algebraic dual (including the zero multiple). Consequently \(\langle b_i,T_zb_i\rangle=0\) for nonzero algebraic \(z\). Cross terms between \(p_i,b_i\) vanish by translation invariance of the orthogonal subspaces. From (2), \(\langle f_i,T_vf_i\rangle=0\) for algebraic unit \(v\). Hence \(\langle p_i,T_vp_i\rangle=0\). Algebraic unit directions are dense in the real circle, so real strong continuity yields
\[
\langle T_xp_i,T_{x+e}p_i\rangle=0
\quad(x\in\mathbb R^2,\ e\in S^1). \tag{4}
\]
These are identities of nonnegative \(L^2\) classes; no pointwise real action or multiplicativity is assumed.

As in the OpenAI measurable-sample step, choose jointly measurable representatives \(P_i(x,\omega)\in[0,1]\) of \(T_xp_i\) for a.e. \(x\). Explicitly on bounded spatial domains approximate the strongly continuous \(L^2(\mu)\)-valued functions by simple maps with finitely many values and summable integrated squared errors. Choosing scalar representatives of those values and taking a product \(L^2\) limit and subsequence gives a jointly measurable field correct a.e. in \(x\). Use a countable exhaustion and clamp to \([0,1]\). The spatial null exception is also hit at either endpoint only on a \(dx\,d\sigma(e)\)-null set.

By (3) and the equality \(\sum_i p_i=m\), for a.e. \((x,\omega)\),
\[
\sum_iP_i(x,\omega)=w(u(\omega)^{-1}x+t(\omega)). \tag{5}
\]
By (4), nonnegativity and Tonelli on countably many bounded windows, for almost every state \(\omega\),
\[
P_i(x,\omega)P_i(x+e,\omega)=0
\quad\text{for } dx\,d\sigma(e)\text{-a.e. }(x,e). \tag{6}
\]
Choose a single state satisfying (5) for a.e. \(x\) and all the energy conditions (6). Inside the open marked region where \(w(u^{-1}x+t)>0\), choose the least index with positive \(P_i(x,\omega)\); such an index exists a.e. by (5). Assign arbitrary hue on the spatial null exceptional set inside the mask. Do not choose any color where the mask weight is zero. Any unit pair within the mask of equal chosen colors, outside the spatial null exceptions, gives a positive product in (6); these pairs have zero product measure. Thus the selected coloring is weakly proper on the marked region. This region is a union of rigidly moved copies \(u(D_0-t+Ln)\). Restrict to one copy, pull it back by the rigid motion, and obtain a weak proper measurable \(k\)-coloring on \(D_0\).

The continuous identity (3) keeps the mask exactly as chosen for whatever orientation and phase are realized. The entire proof used (1), positivity and closedness of the weighted product constraints, and the imported spectral transfer. It did not need any regularity of the domain boundary.

## 4. Exhaustion and converse

For arbitrary open \(D\), ordinary proper \(k\)-colorability restricts to bounded increasing open \(D_n=D\cap B(0,n)\). By the preceding theorem, choose weak proper measurable \(k\)-colorings on \(D_n\). Extend their color indicators \(a_{i,n}\) by zero outside \(D_n\). They lie between zero and one, sum to \(1_{D_n}\) a.e., and
\[
a_{i,n}(x)a_{i,n}(x+e)=0\quad\text{for a.e. }(x,e)
\tag{7}
\]
in the full plane pair measure, since pairs with an endpoint outside the domain have zero factor.

Weak sequential compactness on bounded \(L^2\) windows and diagonal extraction give \(a_{i,n}\rightharpoonup a_i\) weakly in \(L^2_{\rm loc}\). Weak closure gives \(0\le a_i\le1\), and \(\sum_i a_i=1_D\) since the sums converge strongly in local \(L^2\).

Write \(\mathcal Sg(x)=\int_{S^1} g(x+e)d\sigma(e)\). For any bounded observation window, \(\mathcal S a_{i,n}\to\mathcal S a_i\) strongly on the window in \(L^2\). Indeed cut off outside a larger bounded window including all unit neighbors of the observation window, leaving its circle averages unchanged. The cutoff functions are weakly convergent and bounded in global \(L^2\); the circle multiplier has \(O((1+|\xi|)^{-1/2})\) decay, so their convolutions have bounded \(H^{1/2}\) norms. Rellich compactness on bounded windows gives local strong compactness, with weak limit identified as the convolution of the cutoff limit. Every subsequence has a further strongly converging subsequence with this same limit, hence the sequence converges strongly locally.

For any nonnegative smooth compactly supported cutoff \(\psi\), (7) implies \(\int\psi a_{i,n}\mathcal S a_{i,n}=0\). Weak convergence of the first factor and strong convergence of the second give \(\int\psi a_i\mathcal S a_i=0\). Use cutoffs covering all bounded disks and nonnegativity to obtain \(a_i(x)a_i(x+e)=0\) for a.e. \((x,e)\). Choose least positive hue at each point of \(D\) where \(\sum_i a_i=1\), with arbitrary label at the exceptional spatial null set, to get weak proper measurable coloring of \(D\).

Conversely, the OpenAI density-point properness argument applies locally on \(D\): two density-one points of the same hue at unit distance in \(D\) would admit a small random unit-edge perturbation sampling both in that hue with positive probability, contrary to zero product-measure energy. The needed small balls lie inside \(D\). Thus a conull subset of \(D\) is partitioned into strictly independent density-point sets. Every finite configuration in \(D\) translates by a sufficiently small common vector into that conull subset (within a small translation ball preserving inclusion in \(D\)). Finite graph compactness gives an ordinary proper \(k\)-coloring of \(D\).

Similarly a dense open partial proper coloring in \(D\) gives an ordinary proper coloring by finite Baire intersections of translated dense open sets within each small allowable translation ball, then compactness. Our forward theorem supplies a weak measurable coloring throughout \(D\). The new weak coloring need not agree with the given partial coloring.

## 5. Same-triple interior-support separation at \(\sqrt3\)

Use the [circle-richness/dense-open transfer theorem](circle-richness-dense-open-transfer.md). In a hypothetical weak six-coloring, let \(U_i=\operatorname{int}H_i\) of the original hues and define regularized open independent sets \(D_i=U_i\cap\operatorname{int}T_i\), where \(T_i\) is the closed complement of \(U_i+S^1\). Their union is dense open. For a fixed hue triple \(A\), put \(U_A=\bigcap_{i\in A}U_i\), \(W=U_A+S^1\). Every \(v\in W\) has a unit neighbor in every \(U_i\) for \(i\in A\), hence lies outside every \(T_i,D_i\) for those hues. Therefore on the open set \(W\), the dense-open partial coloring uses only the complementary three hues. By the local transfer theorem, \(W\) admits a weak proper measurable three-coloring.

The earlier independently checked [rectifiable complementary-path theorem](three-hue-rectifiable-complementarity.md) for three-hue open domains prohibits any open neighborhood of two unit circumferences with center separation \(\sqrt3\). Recall the exact configuration: \(c=\sqrt3/2\), centers \(o=(0,0)\) and \(o'=(2c,0)\), intersection \(p=(c,1/2)\), and for \(0\le t\le\pi/3\)
\[
\begin{aligned}
\gamma_1(t)&=(\cos(\pi/6+t),\sin(\pi/6+t)),\\
\gamma_2(t)&=(\cos(\pi/6-t),\sin(\pi/6-t)),\\
\gamma_3(t)&=(2c-\cos(\pi/6+t),\sin(\pi/6+t)).
\end{aligned}
\]
Each runs from \(p\) to an endpoint at unit distance. Any two arcs admit continuous bijective unit-distance matching reversing endpoints. The earlier manuscript constructs on finite rectifiable paths within a weak proper three-color open domain a continuous triangular-boundary map separating every exact unit pair and assigning designated endpoints to vertices. Its complementary-path index argument (credited to Sokolov–Voronov, arXiv:2502.01958 §6.1) forces the indices through the chain \(\gamma_1^{-1}\sim\gamma_2\sim\gamma_3^{-1}\sim\gamma_1\) to have the same nonzero sign, impossible for a path and its reverse. The exact arc geometry and its proof were independently checked in the three-hue rectifiable complementarity manuscript.

If \(x,y\in U_A\) with \(|x-y|=\sqrt3\), both full unit circumferences centered at them are contained in \(W\) by definition. Since \(W\) is open it contains a neighborhood of their union, including a rigidly moved copy of the explicit arcs. The weak proper three-coloring of \(W\) contradicts the earlier theorem. Thus \(U_A\) avoids distance \(\sqrt3\).

This concerns interior spatial support triples, not the earlier common exclusion continuum witnesses which may lie at boundaries. It treats the precise center gap \(\sqrt3\) and does not rely on a general near-circle construction at other gaps. From circle richness, \(L_4\) is nowhere dense for six hues, so \(U_A\) is unit-independent too: a supposed unit pair in the open \(U_A\) can be translated slightly into the dense open \(O_3\) while staying in \(U_A\), putting both vertices in the exact same triple stratum \(\Omega_A\), contrary to exact-stratum independence. Complementary interior-support triples already have cross distances strictly greater than two from the availability theorem.

These new constraints do not force the relevant triple regions to occur in a way that resolves six-colorability. No whole-plane six-vs-seven or arbitrary non-open-domain transfer claim is made.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
