# Two-edge transport at density roots forces every triangle link to be odd

AI-assisted research note, independently checked, 2026-12-09; not peer reviewed. This upgrades the pure-open-ball sufficient condition in the [earlier odd-link note](complementary-triangle-palettes.md). No BV, openness, or continuity of color classes is assumed. The conclusion does not exclude six colors.

## 1. Statement

Let \(c\) be a measurable finite weak proper coloring of the plane. Write \(A_a\) for a fixed phase with positive area. For an open set \(U\), let \(L_a(U)\) be the graph on labels other than \(a\): \(bc\) is an edge if there is positive pose measure of exact equilateral unit triangles with \(a\)-vertex in \(U\) and other labels \(b,c\). The pose parameters are the distinguished root and one unit direction, with planar measure times angular probability. There is no distinction in this definition between the two orientations and between reversing the other two sites, because the coordinate changes preserve null sets. Set \(L_a=L_a(\mathbb R^2)\).

**Root statement.** At every \(x\in U\) which is a spatial density-one point of \(A_a\), there is a nonbipartite connected component \(K\) of \(L_a(U)\) such that at **every** \(z\in S(x,1)\), the union of phases with labels in \(K\) has density one at \(z\). The convergence of densities is uniform over \(z\) on that circle. No angular typicality at this fixed root is required.

Consequences:
* \(L_a(U)\) contains an odd cycle whenever \(A_a\cap U\) has positive area. Any component of \(L_a(U)\) having an edge is nonbipartite.
* If \(\operatorname{diam}U\le2\), there is only one edge-containing component, for any finite number of colors. In fact any two density roots in \(U\) assigned different components must be strictly more than two apart.
* When there are at most six labels, at most one nonbipartite component can fit on the other five vertices. Thus for **every** open \(U\) with positive \(A_a\)-area, the local link after removing isolated labels is connected and nonbipartite. For a hypothetical weak six-coloring, each phase has positive area and every pair of labels has positive unit-pair measure (otherwise merge to a weak five-coloring, ruled out by the [OpenAI theorem](https://openai.com/index/the-euclidean-plane-is-not-five-colorable/)). Completing pairs to unit triangles gives full pair shadow. Therefore each **global** link is connected and nonbipartite on all five vertices.

The argument only uses the permitted labels and the unit-triangle pose constraint; a graph whose edges are merely allowed rather than attained may replace \(L_a(U)\) in the root statement.

## 2. Transport across two nonparallel hexagon edges

Let \(R\) denote rotation by \(\pi/3\). Fix \(x\in U\) a density-one point of \(A_a\). Partition the vertex labels of \(L_a(U)\) into **even-walk classes**: two labels are equivalent if they can be joined by an even-length walk, including length zero. Give \(a\) a separate dummy class. Write \(g(y)\) for the class of \(c(y)\).

For any fixed \(u\in S^1\), put \(z_j=x+R^j u\) for \(j=0,1,2\). Write \(e_j=z_{j+1}-z_j\) for \(j=0,1\). These are unit vectors whose angles differ by \(\pi/3\), and \(z_j+R e_j=x\). For \(X\in B(0,1)\), \(\theta_0,\theta_1\in[-1,1]\), set
\[
 p_0=z_0+rX,\qquad p_{j+1}=p_j+e^{ir\theta_j}e_j,
 \qquad w_j=p_j+R e^{ir\theta_j}e_j\quad(j=0,1).
\]
The third vertices \(w_j\) of the two exact unit triangles both lie in \(B(x,3r)\), since \(|e^{ir\theta}-1|\le r|\theta|\). Take \(3r<\operatorname{dist}(x,U^c)\) when \(U\ne \mathbb R^2\). Define
\[
                         \varepsilon(r)=r^{-2}|B(x,3r)\setminus A_a|\longrightarrow0.
\]
For **each fixed** pair of angles, the map \(X\mapsto w_j\) is a translation of \(rX\). The normalized measure of parameters with at least one \(w_j\notin A_a\) is therefore at most \(8\varepsilon(r)\) on \(B(0,1)\times[-1,1]^2\). This estimate is uniform in the base direction \(u\), including every exceptional fixed angle.

For almost every other parameter vector, each rooted pose has its peripheral edge in \(L_a(U)\). Indeed the weak-properness and allowed-link failures are product-null in triangle pose space. For the \(j\)-th triangle, fixing the other angle makes the map from \((X,\theta_j)\) to (third vertex \(w_j\), direction \(p_j-w_j\)) nonsingular: the direction is a fixed rotation of the angle \(r\theta_j\), and the position is a translation of \(rX\). Fubini applies for each fixed base \(u\). With both triangles valid, the peripheral labels \(c(p_0),c(p_1),c(p_2)\) form a walk of length two in \(L_a(U)\); consequently \(g(p_0)=g(p_2)\).

We now compare *independently prescribed* endpoints, not a fixed exceptional pair. Set \(c_0=1/8\) and let
\[
 F_{r,u}(\theta_0,\theta_1)
   =\frac{(e^{ir\theta_0}-1)e_0+(e^{ir\theta_1}-1)e_1}{r},\qquad
 Y=(p_2-z_2)/r=X+F_{r,u}(\theta_0,\theta_1).
\]
The leading linear map is \(L\theta=\theta_0Je_0+\theta_1Je_1\), whose least singular value is \(1/\sqrt2\). On the radius-\(1/2\) parameter disk the derivative error is at most \(r/2\) in operator norm (use its two column norms), hence \(|F_{r,u}-L|\le r/4\) there. If \(|v|\le 2c_0=1/4\) and \(r\le1/8\), the map \(\theta\mapsto L^{-1}(v-(F_{r,u}(\theta)-L\theta))\) sends that closed disk into itself. Brouwer gives \(F_{r,u}(\theta)=v\). Thus the map
\[
                          (X,\theta)\mapsto(X,Y)
\]
covers \(B(0,c_0)\times B(0,c_0)\). Its Jacobian determinant has magnitude at most one, as the two angle derivative columns of \(F_{r,u}\) are unit vectors. Each mismatching endpoint pair has all its preimages in the bad-parameter set just bounded, so by the area formula (or a Lipschitz image bound) it occupies normalized proportion at most
\[
      \delta(r)=\frac{8\varepsilon(r)}{|B(0,c_0)|^2}\longrightarrow0
\]
of the endpoint product. Null-set tests for representatives are included in the same area bound. This estimate is uniform in \(u\).

Consequently a single even-walk class occupies at least \(1-\delta(r)\) of **every** ball \(B(x+u,c_0r)\). In fact if \(p_i,q_i\) are the even-class masses of the independent endpoint distributions, their equality probability is \(\sum_i p_iq_i\le\max_i p_i\). For \(\delta(r)<1/8\), neighboring shell balls with centers within \(c_0r\) have overlap area at least one quarter of either ball; different dominant classes would require that overlap to be covered by the two minority portions with total area at most \(2\delta(r)\) times a ball area. A finite chain of such overlaps along the circle shows the dominant class \(\lambda(r)\) is the same **all around** the circle.

## 3. An odd component and all-angle density

For small \(r\), this common class must contain an edge of \(L_a(U)\). Repeat the first unit edge with \(|X|<c_0/2\), \(|\theta_0|<c_0/2\), so both its peripheral endpoints stay in \(B(z_0,c_0r)\), \(B(z_1,c_0r)\). At each fixed angle the endpoints again translate \(rX\), and each normalized exceptional area for the dominant class is at most \(\delta(r)|B(0,c_0)|\). The bad root area in \(X\) is at most \(\varepsilon(r)\). These three exceptions sum to less than \(|B(0,c_0/2)|\) for all sufficiently small \(r\). Modulo the product-null bad poses there is a positive measure of exact rooted triangles with both peripheral names in \(\lambda(r)\). Hence \(\lambda(r)\) contains an edge.

In a bipartite component every even-walk class is contained in one side, with no internal edge. In a nonbipartite component a path to an odd cycle and back permits changing the parity of any connecting walk, so the whole component is one even-walk class. Therefore \(\lambda(r)\) is a nonbipartite component of \(L_a(U)\).

This index cannot vary at sufficiently small scales. For \(r_2\in[r_1/2,r_1]\), compare the nested balls \(B(z,c_0r_2)\subseteq B(z,c_0r_1)\) with the same \(z\) on the circle. Their area ratio is at least \(1/4\). If the dominant classes differed, the two minority portions would cover the smaller ball, impossible for \(\delta(r_i)<1/8\). A finite chain of factor-two changes compares any two sufficiently small radii. Thus a single component \(K\) occurs, and the uniform area bound from Section 2 proves the root statement.

If two density roots \(x,y\) of \(A_a\) in \(U\) are assigned different components and \(0<|x-y|\le2\), a common point on their unit circles would have density one in two disjoint label unions, impossible. Equality at distance two gives a common point just as well. For graph consequences, a positive-pose link edge has a pose whose root is density one in \(A_a\) and whose two peripheral sites are density one in their own phases: the bad spatial sets are null and each site is a translation of the root for fixed direction. The root statement puts both names in its assigned odd component. Thus every edge is in an odd component, and if \(U\) has diameter at most two there is only one. This concludes all statements in Section 1.

