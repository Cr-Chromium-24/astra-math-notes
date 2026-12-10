# Directional distribution of the 90111 singleton-co-degree edge

Research note. Let \(M\) be profile 90111: all ten palettes containing 1 and the five residual palettes \(234,235,236,246,345\). In particular the co-degree of \(56\) is \(\{1\}\). Let \(d\sigma=d\theta/(2\pi)\), \(u_\theta=(\cos\theta,\sin\theta)\), and for a positive integer \(m\) define a periodic test of angular fraction \(0<\eta<1\) by
\[
 J_{m,\eta,\phi}=\{\theta:\operatorname{dist}(m(\theta-\phi),2\pi\mathbb Z)<\pi\eta\}.
\]

**Weak distribution theorem.** There are a finite \(N\ge1\), \(R_0\), and an absolute \(C\) such that for every weak proper full-plane measurable \(M\)-coloring, every disk \(B=B(q,R)\), \(R\ge R_0\), and every \(\phi\), the \(\{5,6\}\) unit-edge pose measure with anchor in \(B\) and direction in \(J_{m,\eta,\phi}\) is at least \(\eta |B|/(8N)\) if \(m\ge C N^3\eta^{-2}\). At such a weak edge, both equilateral apices are hue 1 at almost every pose (also almost every translation at every fixed edge direction). The lower bound concerns measurable phase sets, not just the interiors of the phases in a dense-open sample.

**Ordinary consequence (using §3).** For fixed \(\eta,m\) above this threshold, in every ordinary proper \(M\)-coloring each rotated periodic angular test contains an exact \(56\) edge. Indeed there is a finite translated test, contained in a disk of radius \(R_{m,\eta}\) independent of coloring, location, and \(\phi\), forcing this. In a same-profile dense-open sample the finite test can be placed wholly in genuine pure opens by a common tiny translation, forcing a genuine \(56\) edge and both genuine pure-1 apices. This last assertion gives no uniform lower area of the *pure-open* edges and does not identify \(R_{m,\eta}\) with \(R_0\). Both statements allow a single specified small angular window to be empty, if other windows in the periodic test are occupied.

## 1. The finite omission witness gives a uniform mean

By the [ordinary five-complementary-pair theorem](five-complementary-palette-pairs.md), there is no ordinary proper coloring with all triangle palettes in \(M\setminus\{156\}\): its number of doubled complementary pairs is at most four. The product compactness argument for this ordinary statement uses both exact unit-edge constraints and the exact three-vertex palette constraints. Fix a finite unsatisfiable set of them with all vertices in \(B(0,L)\), \(L\ge1\). Enumerate the directed sides of its tested unit triangles (one orientation per side suffices, with repetitions allowed), and denote their angles by \(\beta_1,\dots,\beta_N\). One may enlarge the vertex set or test without harm. In any proper labeling of these positions obeying the original \(M\) on its tested triangles there is a \(156\) triangle and hence a \(56\) among the listed sides.

Let \(f_i=1_{A_i}\) be the measurable hue indicators of a weak sample. Set
\[
 q_B(\theta)=|B|^{-1}\int_B
 \big(f_5(x)f_6(x+u_\theta)+f_6(x)f_5(x+u_\theta)\big)\,dx .
\]
It is nonnegative, at most 1, and continuous in \(\theta\) by local \(L^1\) translation continuity. More generally each forbidden weak edge or triangle indicator integrated over a bounded anchor window is continuous in the common orientation: use the telescoping product bound and local \(L^1\) translation continuity for each moved vertex. A zero at almost every orientation is thus a zero at every orientation. This applies to any fixed rigid motif whose constituent tested pair/triangle laws are among the given weak laws, taking a finite union of spatial null sets for any fixed orientation. It also proves the assertion about both apices for 56, by applying the law to each of the two exact triangles.

Take \(R\ge 2L\). For each fixed rotation \(\alpha\) of the finite witness, almost every common translation with translation vector in \(B(q,R-L)\) realizes a legal \(M\)-labeling of the witness, and some listed edge is \(56\). Bounding the integral of each tested edge indicator by the coincidence integral in the larger disk (its chosen first site is in that disk) gives
\[
 \sum_{j=1}^N q_B(\alpha+\beta_j)
 \ \ge\ \frac{|B(q,R-L)|}{|B(q,R)|}\ \ge\ \frac14 .
\]
Thus \(\overline q_B=\int q_B\,d\sigma\ge 1/(4N)\), uniformly over center, radius as above, and weak sample. A finite list of offsets only gives a finite-translate angular covering constraint. For example a continuous nonnegative angular function vanishing on a very small interval yet positive outside its closure can still satisfy such a lower bound after rescaling if the offset list has at least two distinct angles; take the closed gap narrower than their circular separation.

## 2. Localized angular Fourier bound and periodic test

For either ordered term in the score put \(a=f_i1_{B(q,R)}\), \(b=f_j1_{B(q,R+1)}\). The unit-translated integral is \(\int a(x)b(x+u_\theta)\,dx\), with the full score obtained by summing the \((5,6)\) and \((6,5)\) terms. By Plancherel the integral, as a function of the displacement \(u_\theta\), is the Fourier integral of a function with \(L^1\) norm at most \(\|a\|_2\|b\|_2\) under the unitary convention (sign immaterial). In particular angular and frequency integration may be interchanged. The angular Fourier coefficient of \(\exp(i\xi\cdot u_\theta)\) at \(n\) is, up to a phase of modulus 1, \(J_n(|\xi|)\), as also follows directly from its oscillatory integral. Uniformly for \(n\ne0\),
\[
 \sup_{s\ge0}|J_n(s)|\le C_1|n|^{-1/3}.
\]
For a short proof assume \(n\ge1\) (negative orders follow by conjugation or reversal) and use the phase \(s\cos t-nt\). If \(s<n/2\), its first derivative has absolute value at least \(n/2\) and is monotone on a bounded number of intervals, giving \(O(n^{-1})\). For \(s\ge n/2\) with \(s\ge1\), discard \(\{|\cos t|<s^{-1/3}\}\), of length \(O(s^{-1/3})\). On the bounded number of remaining intervals the second derivative has a fixed sign and absolute value \(\ge s^{2/3}\), giving \(O(s^{-1/3})\). Indeed the first-derivative estimate on a monotonicity interval follows by integration by parts with reciprocal derivative; the second-derivative estimate with bound \(\lambda\) follows by discarding the interval where the first derivative has magnitude \(\le\sqrt\lambda\) (length at most \(2/\sqrt\lambda\)) and applying the first bound on the two remaining pieces. The case \(s<1\) and \(s\ge n/2\) has bounded \(n\).

Here \(\|a\|_2\|b\|_2/|B|\le (R+1)/R\le2\) for \(R\ge1\). Summing the two ordered terms therefore gives the uniform estimate
\[
 |\widehat{q_B}(n)|\le C_2\, |n|^{-1/3}\qquad(n\ne0).
\]
The indicator of \(J_{m,\eta,\phi}\) has mean \(\eta\); its other coefficients vanish unless \(n=km\), \(k\ne0\), and their moduli are \(|\sin(\pi k\eta)|/(\pi |k|)\le\min(\eta,1/(\pi |k|))\). Using Fejér sums in the pairing with bounded \(q_B\), then absolute convergence of the resulting weighted series, gives
\[
 \left|\int_{J_{m,\eta,\phi}}q_B\,d\sigma-\eta\,\overline q_B\right|
 \ \le\ C_3 m^{-1/3}\sum_{k\ge1} k^{-1/3}\min(\eta,k^{-1})
 \ \le\ C_4 m^{-1/3}\eta^{1/3}.
\]
Indeed the part \(k\le\eta^{-1}\) is bounded by \(C\eta(\eta^{-1})^{2/3}\), and the tail by \(C(\eta^{-1})^{-1/3}\), with rounding affecting only an absolute constant. Require the error to be \(\le\eta/(8N)\), i.e. \(m\ge C N^3\eta^{-2}\). This proves the weak distribution theorem. The gain over the finite-offset bound is that *every sufficiently fine regular angular net* works, uniformly in its orientation, not only a subsequence of grids selected to approximate a particular finite list of offsets.

## 3. Ordinary transfer with a rotating frame

Here is a profile-preserving transfer also applicable to data besides 90111. It adapts the invariant-law method of [OpenAI, *The Euclidean plane is not five-colorable*, transfer section](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transfer.tex). Fix a homogeneous allowed family \(M\subseteq\binom{[6]}3\). For each ordered pair \(i,j\) specify an open subset \(J_{ij}\subset S^1\) of forbidden unit directions. They may be empty, and symmetry \(J_{ji}=-J_{ij}\) is not necessary to state the rule. If there is an ordinary proper coloring with these data, there is a weak proper measurable coloring obeying the same homogeneous triangle family and the same directional pair laws. There is no analogous claim here for arbitrary orientation-dependent triangle restrictions not reducible to pair laws.

Use the algebraic plane \(E=\overline{\mathbb Q}\cap\mathbb C\), with its unit group \(K=E\cap S^1\). Augment the compact configuration space to pairs \((c,\beta)\in[6]^E\times S^1\) with the ordinary exact properness and triangle laws, and require absence of \((c(x),c(x+z))=(i,j)\) whenever \(z\in K\), \(\beta^{-1}z\in J_{ij}\). These are closed constraints: a violation of the last rule is the intersection of a clopen finite-label cylinder and an open condition on \(\beta\). Nonemptiness follows by restricting the hypothesized input coloring to \(E\) with \(\beta=1\).

Translate labels by \(\tau_v(c,\beta)=(x\mapsto c(x+v),\beta)\). Rotate by \(\rho_u(c,\beta)=(x\mapsto c(ux),u^{-1}\beta)\). The relative angular tests are invariant under this combined action: an old displacement \(uz\) in frame \(\beta\) has the same relative angle as the new displacement \(z\) in frame \(u^{-1}\beta\). The countable amenable group of these operations has an invariant Borel probability on this nonempty compact space, by the same invariant-law construction as the [primary conditional transfer](proper-complementary-triangle-transfer.md#1-invariant-law-and-the-continuous-labeling-factor). It is important not to require that the absolute forbidden set for the label coordinate alone be invariant under rotations.

For clarity check the factor step. Retain the notation \(T_v,V_u,f_i,p_i,b_i,\mathcal F_c\) of that transfer proof: \(f_i\) is the indicator of hue \(i\) at zero, \(p_i=\mathbb E(f_i\mid\mathcal F_c)\) on the translation-continuous factor, and \(b_i=f_i-p_i\). Both \(f_i\) and \(p_i\) are rotation-fixed, since rotations fix site zero and preserve \(\mathcal F_c\). Thus the same primary spectral rigidity gives the Haar residual and \(\langle b_i,T_zb_i\rangle=0\) for all nonzero algebraic \(z\). Use the slightly enlarged completed factor
\[
 \mathcal G=\sigma\!\big(\beta,\ T_zp_i:z\in E,\ i\in[6]\big)\subseteq\mathcal F_c .
\]
The inclusion holds because the translations fix the frame. Rotations are strongly continuous on \(L^2(\mathcal G)\): this is immediate on each generator \(T_zp_i\) by translation continuity and on continuous functions of \(\beta\) by compact uniform continuity. Their finite products and linear combinations are dense, using finite-coordinate approximation and polynomials in the bounded label coordinates and trigonometric polynomials in the frame. Uniform operator norm then extends continuity to all vectors.

Consequently the conditional pair-product proof in [§2 of the transfer](proper-complementary-triangle-transfer.md#2-conditional-independence-of-any-two-distinct-algebraic-sites) is unchanged with \(\mathcal G\) in place of \(\mathcal F_p\). Specifically for bounded \(g\in L^\infty(\mathcal G)\), the scalar \(\mathbb E[g b_iT_zb_j]\) differs by \(o(1)\) from \(\mathbb E[g b_iT_{u_nz}b_j]\) when distinct \(u_n\in K\) tend to 1. The latter tend to zero by Bessel using the distinct \(u_nz\); mixed residual/continuous terms are zero by orthogonality to \(\mathcal F_c\). Translating the two sites yields conditional pair independence, with marginals \(T_xp_i\) and \(T_yp_j\), simultaneously at all distinct algebraic sites.

If \(\beta^{-1}z\in J_{ij}\), the product \(T_xp_i\,T_{x+z}p_j\) vanishes almost surely on that event: the event is \(\mathcal G\)-measurable and the original ordered pair is prohibited there. Thus every support selection respects this relative-angle pair rule, as well as exact algebraic unit propriety. For the triangle law use the fixed maximum-probability tie order of the [universal six-palette transfer](universal-six-palette-transfer.md). Its finite reflected-diamond and priority argument still applies: the full algebraic finite-pose conditional law on \(\mathcal G\) is supported in the original homogeneous \(M\) and has the verified pair-product marginals. No equality of triple marginals with a product is assumed. Denote the chosen selector indicators at zero by \(g_i\in L^2(\mathcal G)\).

Extend \(x\mapsto T_xg_i\) strongly continuously to real \(x\), and take jointly measurable versions as in [the primary selector passage](proper-complementary-triangle-transfer.md#4-pass-the-selector-not-the-support-to-real-poses). The usual real properness and homogeneous triangle conditions follow by strong translation continuity and dense algebraic unit directions. For the new rule fix real \(x\) and \(u\in S^1\), and approximate by \(x_n\in E,z_n\in K\). Put \(L=1_{J_{ij}}(\beta^{-1}u)\) and \(L_n=1_{J_{ij}}(\beta^{-1}z_n)\). Openness implies \(L(1-L_n)\to0\) pointwise, so by dominated convergence and the algebraic constraint,
\[
 \mathbb E[L(T_xg_i)(T_{x+u}g_j)]
 =\lim_n\mathbb E[L(T_{x_n}g_i)(T_{x_n+z_n}g_j)]=0.
\]
The first equality uses boundedness and strong continuity; the integrals on the right are at most \(\mathbb E[L(1-L_n)]\). This argument makes no assertion for isolated forbidden directions without an open neighborhood. After taking jointly measurable versions, Tonelli over real poses and sample points produces a weak planar realization obeying the relative direction law with its own fixed frame \(\beta\), because the frame is unchanged along the translation action. Rotate that realization once to put the frame at 1. This yields the claimed transfer.

For the ordinary consequence of the distribution theorem, use this transfer with \(J_{56}=J_{65}=J_{m,\eta,\phi}\). (The ordered tests together rule out the unordered edge with either ordering on the prescribed oriented displacements.) The transferred weak sample contradicts §2. For a fixed net test, finite exact constraint compactness gives a witness: impose normal unit-edge and triangle constraints and also the relevant ordered exclusion on exact unit edges in those directions. Rotate the resulting finite witness to handle any \(\phi\), preserving its spatial radius. Arbitrarily small common translations of that witness into the dense true open union preserve the exact finite direction and geometry and enforce the original profile (an illegal all-open pose would yield positive weak forbidden pose measure). The forced true \(56\) ends lie in open regions, and both equilateral apices lie in genuine open hue 1 by the singleton co-degree and common small-translation pose test. This provides the ordinary and genuine-open occurrence assertions, not a uniform lower area for all original genuine poses, and not directional density in every separate small cone.

---

AI-assisted research note developed with GPT-6.2 Astra; independently cross-checked, not peer reviewed. Neither the ordinary nor the measurable statement resolves six-colorability of the whole plane.
