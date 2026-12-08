# Unavoidable signed BV stress and the near-contact perimeter obstruction

*AI-assisted research note, independently cross-checked with GPT‑6.2 Astra; not peer reviewed.*

Assume a full-plane weak six-coloring with locally finite perimeter in each color class. In every closed radius-three disk, we derive a normalized signed contact stress. At least half of its mass must involve a nongenuine or excess-perimeter endpoint, a zero-density support label, or an opposite limiting sign witnessed by vanishing-size components at both endpoints. This is a necessary condition, not an exclusion of a weak BV six-coloring or a transfer from arbitrary weak measurable colorings to BV.

## 1. A protected closed cover and its signed stress

Write \(A_i\) for the color classes and \(H_i\) for their closed essential supports. We use the [signed component decomposition](bv-component-signed-supports.md), §§2–4: each label is a countable union up to null sets of indecomposable carriers \(U\), with compact supports \(H_U\) of diameter at most one and locally additive perimeter measures. The union of its carrier supports is dense in \(H_i\). Two actual carriers of the same label have a uniform sign on their support product: **near** means all distances are \(\le1\); **far** means all distances are \(\ge1\). For fixed \(U\) these give the disjoint closed sets
\[
 {\cal N}_U=\{z:\max_{p\in H_U}|z-p|\le1\},\qquad
 {\cal F}_U=\{z:\min_{p\in H_U}|z-p|\ge1\}
\]
covering \(H_i\) of its label, including limit points of the carrier supports. Disjointness follows from positive planar area of \(H_U\).

For each nonempty \(H_i\) let \(g_i(z)=\inf_{p\in H_i}||z-p|-1|\), a 1-Lipschitz function. For fixed \(0<a<b<1/2\) put \(G_i^d=\bigcup_{c\in H_i,\ g_i(c)>0}B(c,d\,g_i(c))\) for \(d=a,b\); empty supports have empty expansions. Set \(D=\bigcup_iG_i^a\) and \(N=\mathbb R^2\setminus D\). The open set \(D\) is conull: almost every point is density-one in an actual carrier, and at such a point §4 of the signed-component note excludes its full label support on the compact unit circle, so its gap is positive.

Take the continuous scores \(s_i(z)=\operatorname{dist}(z,(G_i^a)^c)\), with zero for an empty expansion. Put \(C_i\) equal to the closure of the points of \(D\) at which \(s_i\) is a maximal score. Their union is the whole plane: it is a finite closed union covering the dense set \(D\). By continuity \(C_i\cap D\subset G_i^a\), since the maximum is positive on \(D\); also \(C_i=\overline{C_i\cap D}\). The larger expansions give
\[
 \overline{G_i^a}\subset H_i\cup G_i^b.
\]
To see this, take a convergent sequence of expanded points, and pass to a convergent subsequence of their centers, which are bounded since \(g_i(c)\le1\) for \(c\in H_i\). If the limiting center has zero gap the limit point equals it. Otherwise the limiting displacement is at most \(a g_i(c)<b g_i(c)\). Finally, no unit pair in \(H_i\cup G_i^b\) can have an endpoint in \(G_i^b\). If two original centers have distance gap \(\delta=||c-c'|-1|\), each of their own gaps is at most \(\delta\); expanding one or both displaces their distance by at most \(2b\delta<\delta\), where \(\delta>0\) because at least one center has positive gap. A point of \(H_i\) can be used with no displacement. It follows that every same-label unit pair in \(C_i^2\) lies in \((N\cap H_i)^2\).

For each label \(i\) and sign \(\sigma\in\{-1,+1\}\), let \(K_{i,\sigma}\) be the **plane-product closure of the strict comparisons**
\[
 \left\{(x,y)\in C_i^2:\sigma(|y-x|-1)>0\right\}.
\]
Only then clip both coordinates to a closed Euclidean \(B_R\), initially \(R>3\) and centered at the origin by translation. This avoids a boundary approximation convention inside the clipping disk. Every clipped pair belongs to at least one such tagged sign product: for nonunit pairs this is immediate; for unit pairs approximate the two endpoints by \(D\cap C_i\) (a unit pair involving those points is forbidden), and take a constant-sign subsequence. Conversely all pairs in the tagged product have the prescribed weak sign. Keep labels and signs as discrete tags, not identifying two sign limits of the same spatial pair. The tagged unit subset \(E_R\) is compact. By the preceding cover facts every point of \(E_R\) has \(x,y\in N\cap H_i\).

There is a probability measure \(\mu_R\) on \(E_R\) such that, for all compactly supported smooth vector fields \(U\) and all smooth even angular functions \(h\),
\[
 \int \sigma\left[(y-x)\cdot (U(y)-U(x))-h(y-x)\right]\,d\mu_R=0. \tag{1}
\]
This extends the [regular-cover perturbation argument](six-color-local-contact-stress.md). If \(E_R\) is empty, the original closed sets clipped to the radius-three disk already contradict [Voronov, Theorem 1.3](https://arxiv.org/html/2304.10163v3). If the integrand in (1) were strictly positive on \(E_R\), use \(F_t(z)=z+tU(z)\) and the norm whose unit radius in direction \(v\) is \(1+t h(v)\). It is a genuine centrally symmetric strictly convex norm for small \(t\), since the smooth radial unit curve retains positive curvature. The map \(F_t\) is a diffeomorphism for small \(t\), for example use convergence of the contraction \(z\mapsto w-tU(z)\) for each inverse image \(w\), and invert its derivative locally. The displayed integrand is the signed derivative of the norm distance at an exact unit tagged pair. By compactness it has a positive minimum there, and continuity of signed derivatives gives a uniform positive lower bound on a neighborhood of \(E_R\) inside all clipped tagged products, also for sufficiently small positive \(t\). Restrict this step to old distance greater than \(1/2\). The remaining pairs stay uniformly off unit distance by compactness and the old strict sign gap there. Thus all transformed clipped comparisons have strict signed gap after a common small perturbation. For a point \(z\) in the new norm disk of radius 3,
\[
 |F_t^{-1}(z)|\le 3(1+t\|h\|_\infty)+t\|U\|_\infty<R,
\]
so the six transformed clipped closed sets still cover that disk. Voronov forbids them to avoid its unit distance. Accordingly the linear image in (1) is disjoint from the open cone of strictly positive functions on \(E_R\). Geometric Hahn--Banach separation gives a nonzero annihilator that is nonnegative on positive functions and, by adding an arbitrarily small constant, on nonnegative ones. Normalize at the constant 1 and use Riesz representation. This proves (1) and probability normalization.

The same result holds on **closed \(B_3\)** by taking \(R_n\downarrow3\) and weakly limiting the probabilities on one fixed compact tagged contact space \(E_{R_1}\). Their limit is carried by the nested closed intersection \(E_3\) and satisfies (1) by continuity. In particular the subsequent measurable test is applied *after* taking the weak limit; no closedness of the bad-contact event is needed.

## 2. Half the stress necessarily involves the obstruction set

An endpoint is *genuine* if it is a point of \(N\) with two actual distinct-label carriers having complementary reduced half-plane blowups. Define its normalized lower perimeter density (also defined at nongenuine points) by
\[
 \Lambda(x)=\liminf_{r\downarrow0}\frac{\sum_\ell |D\mathbf1_{A_\ell}|(B(x,r))}{2r}.
\]
The condition \(\Lambda(x)\ge4\) is Borel: the measure of a ball is Borel in its center for fixed radius, and the lower limit can be taken over rational radii, by approximating each radius from below. Genuine carrier tags and reduced-normal tests are Borel, so all the contact events below are measurable.

**Perimeter lemma.** An exact near contact between two genuine endpoints, using the actual reduced carrier of its label at each endpoint, satisfies \(\Lambda\ge4\) at **both** endpoints. This is twice the ordinary two-phase value 2. No lock in two distinct labels is required.

At an actual reduced half-plane point \(x\) of a carrier \(U\) with inward unit normal \(n\), a same-label support partner at unit distance is \(x+n\) if near and \(x-n\) if far. In fact test the sign to \(H_U\) on strictly inward directions \(w\), which the strong half-plane blowup realizes to arbitrarily small error at sufficiently small scales. For an exact partner \(x+v\) one has
\[
 |x+v-(x+rw)|^2=1-2r(v\cdot w)+r^2|w|^2.
\]
A nonnormal \(v\) gives both signs of the scalar product among inward directions, so it contradicts either fixed comparison sign. Of the two normals, the sign forces the stated choice.

Now at one genuine endpoint \(x\) write \(U,V\) for its two carriers, with \(U\) in the contacted label; let \(W\) be the actual carrier of that label at the opposing endpoint \(y\). The other carrier \(V\) has at least one support partner because \(x\in N\): its gap is zero (or \(x\) itself would center an expansion), and the infimum is attained by closedness and a compact shell. If \(V\) has a near partner then the two supports \(H_U,H_V\) lie in opposite externally tangent closed unit disks, intersecting only at \(x\). Otherwise its far partner is \(y\), and the two supports can meet only on \(S(y,1)\). Every point of \(H_U\) on that sphere is near to \(W\) by the actual product sign, so it must be the unique inward normal near partner of \(W\) at \(y\), again just \(x\). In all cases \(H_U\cap H_V=\{x\}\).

The variation measures \(|D\mathbf1_U|\) and \(|D\mathbf1_V|\) are supported on their respective closed essential supports and are atomless by the planar reduced-boundary structure. Thus they are mutually singular. With \(R_0=\mathbb R^2\setminus(U\cup V)\), disjointness up to null sets and mutual singularity give, as local measures,
\[
 |D\mathbf1_{R_0}|=|D\mathbf1_{U\cup V}|
                  =|D\mathbf1_U|+|D\mathbf1_V|.
\]
The aggregate remainder \(R_0\) is a.e. the union of **all other actual carriers**, including components of the same labels as \(U,V\). Summing exact component perimeters within each label and using BV lower semicontinuity on finite partial unions of the remainder shows, for every ball \(B\),
\[
 \sum_\ell P(A_\ell;B)\ \ge\
 P(U;B)+P(V;B)+P(R_0;B)
 =2\big(P(U;B)+P(V;B)\big).
\]
The two scale-one half-plane blowups of \(U,V\), by perimeter lower semicontinuity in the unit disk, each give \(\liminf_{r\downarrow0}P(U;B(x,r))/r\ge2\) and similarly for \(V\). Hence \(\Lambda(x)\ge4\); the other endpoint is symmetric. The extra perimeter of the remainder is real even if the *labels* outside the two selected labels have zero perimeter there. An independent tangential BV slicing proof gives the same bound; the proof above uses mutual singularity directly.

Call a signed contact *good* if both endpoints are genuine with \(\Lambda<4\), the contacted label is an actual reduced carrier at each endpoint, and the sign tag equals the sign of their actual carrier product. The perimeter lemma shows that no good tag is near. Taking \(U=0,h=1\) in (1) gives \(\int\sigma\,d\mu_R=0\), so the near and far tags each have mass exactly \(1/2\). In particular, in every closed radius-three disk,
\[
 \mu_3(\mathrm{not\ good})\ \ge\ \mu_3(\sigma=-1)=\tfrac12. \tag{2}
\]
Thus at least half the normalized stress involves a nongenuine or excess-perimeter endpoint, a zero-density support label used at a genuine endpoint, or a limiting sign tag opposite to its true endpoint-carrier sign. The latter is characterized in Section 3. No positive lower bound on only the first two alternatives is asserted.

## 3. Exact geometric content of an opposite-sign limit tag

Suppose both endpoint carriers \(U,W\) are genuine for the contacted label, but the limiting tag differs from their actual product sign. Any realization of that tag lifted to actual carrier supports as below must use **two simultaneously escaping sequences of carriers**. In particular each of their diameters tends to zero.

Choose strict \(C_i\)-pairs realizing the tag as a limit. By \(C_i=\overline{D\cap C_i}\), perturb these to pairs \(p_n,q_n\in D\cap C_i\) still of the same strict sign and with the same limit. They are in \(G_i^a\), so choose centers \(c_n,d_n\in H_i\) with \(|p_n-c_n|<a g_i(c_n)\), \(|q_n-d_n|<a g_i(d_n)\). If \(\delta_n=||c_n-d_n|-1|\), then both gaps \(g_i(c_n),g_i(d_n)\) are at most \(\delta_n\). Therefore
\[
 \big||p_n-q_n|-|c_n-d_n|\big|\le2a\,\delta_n.
\]
The center gap is strictly positive and has the same sign as the sampled comparison, with \(||p_n-q_n|-1|\ge(1-2a)\delta_n\). As the sampled comparison tends to unit, \(\delta_n\to0\); the centers converge to the exact endpoints. The actual carrier supports have dense union in \(H_i\). Approximate both centers by points in that union with total error less than \(\delta_n/2\), retaining the same strict sign and the endpoint limits. Assign their actual carrier tags \(U_n,W_n\).

Suppose one fixed carrier \(U'\) occurs along infinitely many of the lifted source tags. Then \(x\in H_{U'}\). Since both \(H_U\) and \(H_{U'}\) contain \(x\), their signs to fixed \(W\) coincide: the point \(x\) cannot belong to both of the disjoint sets \({\cal N}_W,{\cal F}_W\). Now \(y\) is in that very sign set for \(U'\). The two such sign sets for fixed \(U'\) are disjoint closed and cover \(H_i\), so all the lifted partners sufficiently near \(y\) lie on the same side. Their product sign on the \(U'\) subsequence is therefore the actual endpoint-product sign, a contradiction. Interchanging endpoints gives the assertion for \(W_n\). The neighborhoods are bounded, and
\(\sum_{V:H_V\cap K\ne\varnothing}\operatorname{diam}(H_V)<\infty\)
on a fixed bounded neighborhood \(K\) of the endpoints, by perimeter additivity and the indecomposable width/slicing bound \(P(V)\ge2\,\operatorname{diam}(H_V)\) in the [signed-support note](bv-component-signed-supports.md#3-global-decomposition-and-genuine-circle-carriers). Thus diameter of the escaping tags tends to zero on each end. This does not force a positive lower perimeter-density contribution at either limit point.

In particular, replacing the two fixed-carrier sign splits by a uniform sign on a product of two full support neighborhoods would be an additional step: what separates the sign sets at one point concerns a **fixed actual opposing carrier**. The compact protected cover allows strict products based on two independently changing centers, and (1) is a stress on limiting comparison tags. Neither BV perimeter summability nor the near-contact perimeter lemma justifies ignoring the double-escaping alternatives. Nor has near-proper approximation by finite-perimeter partitions been shown to supply a single exactly proper BV partition with perimeter control.


## 4. Relation to weak approximation by finite-perimeter maps

For a bounded base window \(B\), let \(\operatorname{def}_B(c)\) be the integral of the same-color indicator at \((z,z+u)\) over \(z\in B\) and normalized unit angular measure \(du\). With \(B^{+1}\) a bounded neighborhood containing \(B\) and all its translates by unit vectors,
\[
 |\operatorname{def}_B(c)-\operatorname{def}_B(d)|
 \le 2\,|\{z\in B^{+1}:c(z)\ne d(z)\}|.
\]
Indeed the same-color indicator can change only if at least one endpoint label changes; integrate the two endpoint indicators, translating in the second term. Approximating any measurable finite partition locally in measure by grid partitions therefore gives locally finite-perimeter partitions with arbitrarily small weak unit defect on each fixed window. One can for example label dyadic squares by their largest-volume phase, so local approximation follows from Lebesgue differentiation. These approximants need not be exactly weak proper and there is no uniform bound on their local perimeters.

If there were such approximate partitions with defect tending to zero in every bounded base window **and with a uniform local perimeter bound on this same sequence**, BV compactness and a diagonal subsequence would give a locally finite-perimeter label partition converging in \(L^1_{\rm loc}\). Its label indicators form a partition by taking a further a.e.-convergent subsequence and using the finite label set. The defect bound above then makes the limit exactly weak proper. No such uniform-budget approximation follows from ordinary grid approximation or from the unrestricted-to-weak transfer theorem. In particular the exact sign cuts and stresses here cannot be applied to the finite-perimeter approximants solely because their unit defect is small.

