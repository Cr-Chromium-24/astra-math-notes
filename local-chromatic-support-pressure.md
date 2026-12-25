# Local chromatic pressure forces open two-hue patches
This is a consequence of the [circle-richness and dense-open regularization theorem](circle-richness-dense-open-transfer.md), together with finite fractional chromatic lower bounds. It does not establish chromatic number seven.

## 1. Statement

In any hypothetical weak proper measurable six-coloring of the plane, let \(H_i\) be the spatial essential supports, \(U_i=\operatorname{int}H_i\), and
\[
s(p)=|\{i:p\in H_i\}|,\qquad s_{\rm int}(p)=|\{i:p\in U_i\}|.
\]
Then \(O_2=\{p:s(p)\le2\}\) is an open, relatively dense set. In particular there is a nonempty open patch using at most two hues a.e. More precisely there is a fixed finite algebraic-or-real unit-distance graph vertex configuration and a fixed finite subset \(A_0\) of its vertices such that every translate of \(A_0\) meets \(\overline{O_2}\).

For the interior-support multiplicity, we further have
\[
\boxed{\limsup_{R\to\infty}\sup_{z\in\mathbb R^2}
\frac{1}{\pi R^2}\int_{B(z,R)}s_{\rm int}(x)\,dx
\ \le\ 7-\frac1{0.2470}=\frac{729}{247}\approx2.951416.}
\tag{1}
\]
In particular the lower Banach mean of \(3-s_{\rm int}\) is at least \(12/247\). Since the preceding circle-richness theorem says \(s_{\rm int}\le3\) everywhere for six hues, the set \(\{s_{\rm int}\le2\}\) has lower Banach density at least \(4/247\approx0.01619\).

The latter is a statement about membership in interiors of supports, not membership in closed supports. It does NOT give an area lower bound on \(O_2\), because the boundaries may have positive area. The preceding dense-open \(O_3=\{s\le3\}\), relatively dense \(O_2\), and previous area lower density of \(O_4=\{s\le4\}\) are different assertions.

Sources for the finite fractional lower bounds:

* Á. Dúcz and D. Varga, *A unit-distance graph in the plane with independence ratio below 1/4*, arXiv:2606.28157, https://arxiv.org/abs/2606.28157, gives existence of a finite graph with \(\alpha(G)/|V|<1/4\), hence \(\chi_f(G)>4\). This suffices for the relatively dense \(O_2\) theorem.
* S. Li and Y. Su, arXiv:2610.15424, https://arxiv.org/abs/2610.15424, prove \(f(n)/n\to m_1\), where \(f(n)\) is the least independence number of an \(n\)-point planar unit-distance graph. G. Ambrus et al., arXiv:2207.14179, https://arxiv.org/abs/2207.14179, prove \(m_1\le0.2470\). This gives the numerical bound (1) using finite graphs with \(\chi_f(G)\ge1/(0.2470+\varepsilon)\).
* The fractional local chromatic number equals the usual fractional chromatic number for undirected graphs, so \(\chi_f(G)\le\psi(G)\) for local chromatic number \(\psi\). See G. Simonyi, G. Tardos, A. Zsbán, *Relations between the local chromatic number and its directed version*, arXiv:1305.7473, https://arxiv.org/pdf/1305.7473, Sections 3.1–3.2 (in particular Theorem 2 and its proof). We give the short independent-set weight proof of precisely the inequality we need, rather than assume the general equality.

The fractional bounds and local-chromatic comparison are imported results. The new contribution is deriving a local color restriction from the spatial-support availability/open regularization, and transferring the weighted local pressure back to spatial interior support multiplicity.

## 2. Available labels on dense open partial coloring

The preceding richness theorem defines
\[
T_i=\mathbb R^2\setminus(U_i+S^1),\qquad D_i=U_i\cap\operatorname{int}T_i.
\]
These six \(D_i\) are open unit-independent sets whose union \(D\) is dense open. At every vertex in \(D\), select any covering hue \(c(v)\) with \(v\in D_{c(v)}\); this is a proper coloring of any finite unit graph there.

For neighboring vertices \(v,w\) both in \(D\), \(c(w)\) cannot belong to \(\{i:v\in U_i\}\): if \(v\in U_{c(w)}\) and \(|v-w|=1\), then \(w\notin T_{c(w)}\) contrary to \(w\in D_{c(w)}\). Consequently the number of neighbor colors at \(v\) is at most \(6-s_{\rm int}(v)\). In particular the local closed-neighborhood number is at most
\[
1+6-s_{\rm int}(v)=7-s_{\rm int}(v). \tag{2}
\]
This is a genuine vertex coloring, not an angular palette/fuzzy coloring.

The set \(\Omega=\mathbb R^2\setminus\bigcup_i\partial H_i\) is dense open because there are finitely many closed supports, each of whose boundary is nowhere dense. At every point \(v\in\Omega\), membership in each support is locally constant and \(s_{\rm int}(v)=s(v)\). Thus any finite graph can be translated by arbitrarily small common vectors into \(\Omega\cap D\), a dense open set (finite intersection of translates dense open).

If \(O_2\) were empty, then \(s(v)\ge3\) everywhere. Every finite unit-distance graph would have a placement in \(\Omega\cap D\), so (2) would give a proper coloring of that graph with at most four distinct colors in each closed neighborhood. This is a local 4-coloring (using at most the six original hues, but the local bound alone is enough). It contradicts a fixed finite graph of fractional chromatic number greater than four, by the independent-set weight proof below.

## 3. A fixed weighted independent set sees the required number of colors

For a finite graph \(G\) let \(t_v\ge0\) be an optimal fractional clique: its total weight is \(\lambda=\chi_f(G)\), and each independent set has weight at most one. This is the standard dual LP to fractional coloring. Choose one fixed maximum-weight independent set \(A_0\) of weight one. Such a maximum equals one: if all independent weights were strictly less than one and total weight positive, scaling the weights would improve the optimum.

Under any proper vertex coloring \(c\) of \(G\), let \(C_j\) denote the independent classes. For each \(j\),
\[
(C_j\setminus A_0)\ \cup\
\{v\in A_0:N(v)\cap C_j=\varnothing\}
\]
is independent (the cross adjacencies are excluded, and both pieces individually independent). Therefore
\[
t(C_j\setminus A_0)+t(\{v\in A_0:N(v)\cap C_j=\varnothing\})\le1=t(A_0).
\]
Subtracting the second term and summing all classes yields
\[
\lambda-1
=t(V\setminus A_0)
\le\sum_{v\in A_0}t_v\,|\{c(w):w\in N(v)\}|. \tag{3}
\]
This is the needed local-chromatic comparison in weighted form: in particular some vertex sees at least \(\lambda-1\) distinct colors among its neighbors, so closed-neighborhood maximum is at least \(\lambda\). The elementary proof is the integral-coloring specialization of the cited Simonyi–Tardos–Zsbán argument.

## 4. Relative denseness of O2

Choose one fixed finite planar unit-distance graph \(G\) with \(\lambda>4\) by Dúcz–Varga, and \(A_0,t_v\) as in Section 3. Fix any translate of its placement. For every prescribed positive translation tolerance \(\varepsilon\), translate by less than \(\varepsilon\) into \(\Omega\cap D\). The graph retains exact unit adjacencies. If all translated vertices of \(A_0\) had spatial support count \(s(v)\ge3\), their interior-support counts would be at least three as the vertices lie in \(\Omega\), and (2) would bound each of their neighbor color counts by three. Then the right side of (3) would be at most \(3\sum_{A_0}t_v=3\), contradicting \(\lambda-1>3\).

Thus after every such arbitrarily small translation at least one \(A_0\) vertex lies in \(O_2\). By finiteness of \(A_0\), for any starting placement at least one of its vertices is in \(\overline{O_2}\) (take translations tending to zero and a repeated vertex). Equivalently, the finitely many translates of \(\overline{O_2}\) by the negatives of fixed \(A_0\) vertex offsets cover the plane. Taking any fixed positive tolerance, \(O_2\) itself meets every sufficiently large disk, uniformly in its center: place the graph with its \(A_0\) offsets bounded by a radius \(r\) around the disk center and use translation smaller than (say) one. This is relative denseness, not denseness.

Since the closed support locus \(L_3=\{p:s(p)\ge3\}\) is a finite union of finite closed intersections, \(O_2=\mathbb R^2\setminus L_3\) is open. At a point of \(O_2\), all absent supports stay absent on one common open neighborhood, which hence uses at most two hues a.e.; conversely any such open patch lies in \(O_2\).

## 5. Quantitative interior-support multiplicity

Use any fixed finite graph \(G\) with \(\lambda=\chi_f(G)\), optimal weights and \(A_0\) as above; the following assertion holds for EVERY placement by translation. For placements inside \(D\), combine (2) in its neighbor-count form with (3):
\[
\lambda-1 \le \sum_{v\in A_0}t_v \bigl(6-s_{\rm int}(v)\bigr)
\quad\Longrightarrow\quad
\sum_{v\in A_0}t_v s_{\rm int}(v)\le 7-\lambda.
\tag{4}
\]
For an arbitrary starting placement, take a sufficiently small common translation into \(D\) which preserves all the memberships of the finitely many \(A_0\) vertices in the open regions \(U_i\). Such a translation exists: all existing memberships persist on some common translation ball by openness; membership in dense open \(D\) for finitely many vertices is dense open among translations. The translated support-interior counts are at least the original ones, while the translated configuration satisfies (4). Nonnegative weights thus give (4) on the original placement as well. This perturbation avoids assuming that the regularized dense open domain is conull.

For a fixed graph, write its \(A_0\) offsets \(v\) with \(|v|\le r\). Apply (4) at every translate \(z\), then integrate \(z\) over \(B(x,R+r)\). Since each shifted disk \(B(x,R+r)+v\) contains \(B(x,R)\), and \(s_{\rm int}\) is Borel and nonnegative, we obtain
\[
\left(\sum_{v\in A_0}t_v\right)\int_{B(x,R)}s_{\rm int}
\le (7-\lambda)\pi(R+r)^2.
\]
The prefactor is one. Therefore for this fixed graph
\[
\frac{1}{\pi R^2}\int_{B(x,R)}s_{\rm int}\le (7-\lambda)(1+r/R)^2
\tag{5}
\]
uniformly in \(x\). Li–Su's asymptotic and Ambrus et al.'s bound furnish, for each \(\varepsilon>0\), a finite graph with \(\alpha(G)/|V|\le0.2470+\varepsilon\). By choosing uniform fractional clique weights \(1/\alpha(G)\), its fractional chromatic number is at least \(1/(0.2470+\varepsilon)\). Fix that graph first, take uniform large-window limsup in (5), then let \(\varepsilon\downarrow0\). This gives (1).

The preceding richness theorem gives \(s_{\rm int}\le3\) everywhere in a weak six-coloring. Thus the uniform lower mean of the nonnegative deficit \(3-s_{\rm int}\) is at least \(3-729/247=12/247\). This deficit vanishes on \(\{s_{\rm int}=3\}\) and is at most three everywhere. It follows that \(\{s_{\rm int}\le2\}\) has uniform large-window lower density at least \(4/247\). The set includes boundary points with more closed supports than interior supports, so this does not imply the same density of \(O_2\).

These are further global restrictions on low-support patches and the regularized open independent coloring. They do not force all points to have support multiplicity at most two, a uniform positive radius of an \(O_2\) patch, or a global contradiction for six-colorability. In particular we do not assume the dense open regularization preserves area or pointwise original colors.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
