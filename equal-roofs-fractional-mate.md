# Equal roof bits at measurable roots with a fractional mate phase

AI-assisted research note, not peer reviewed. No open guard, regularity of the root mark, or regularity of any other color is assumed. This does not remove all regularity.

## 1. Statement and pose conventions

Let \(c\) be a finite weak measurable proper plane coloring: the endpoints of a unit edge have different labels for product-a.e. root and angle. Let \(g\ne h\) be labels, and let \(M\subset\{c=g\}\) be a measurable mark. Let \(L\) be an allowed graph of peripheral label pairs at unit equilateral triangles rooted on \(M\), in product-a.e. pose. Put \(\kappa=\pi/3\) and \(u_t=(\cos t,\sin t)\). Suppose \(L\setminus\{h\}\) is bipartite and choose one of its bipartition bits \(\beta\). A \(gh\) hinge rooted at \(x\in M\) has mate \(x+u_t\) of label \(h\) and two roofs at \(x+u_{t\pm\kappa}\), which are residual labels (neither \(g\) nor \(h\)) almost everywhere. Its type is whether the two \(\beta\) bits agree. Write \(a=1_{\{c=h\}}\). Throughout the proof \(dt\) is unnormalized angular Lebesgue measure.

For any bounded measurable \(K\), fix a bounded open window \(W\) containing \(K+B(0,2)\), and put
\[
 \omega_{a,W}(s)
 = \int_W \frac{1}{|B(0,2|s|)|}
            \int_{|v|<2|s|}|a(y+v)-a(y)|\,dv\,dy
 \qquad(s\ne0).
\]
Suppose the equal-bit hinges have zero mass rooted on \(M\cap K\). Then for an absolute \(C<\infty\),
\[
 \liminf_{s\to0}\frac{\omega_{a,W}(s)}{|s|^{3/4}}
             \ \ge\ \left(\frac{2|M\cap K|}{C}\right)^{3/4}.
 \tag{1}
\]
In particular, if the mate indicator satisfies \(\omega_{a,W}(s)=o(|s|^{3/4})\) on every bounded window, then a.e. root in \(M\) has positive angular mass of equal-bit hinges. This applies to \(a\in BV_{\rm loc}\), to \(a\in H^{3/8}_{\rm loc}\), and more generally to the local little translation-modulus class with \(\sup_{|v|\le r}\|a(\cdot+v)-a\|_{L^1(W)}=o(r^{3/4})\) on every bounded \(W\). The weaker averaged condition stated above suffices. Together with the [separately proved opposite-bit theorem](density-guard-opposite-roofs.md), it gives both types at a.e. such root. This does not assert same physical mate site for the two types.

## 2. Compensating two angular switches

For almost every rooted hexad \((x,t)\in(M\cap K)\times S^1\), put \(a_j(x,t)=a(x+u_{t+j\kappa})\), \(j=0,\ldots,5\). The original weak propriety and allowed links apply simultaneously to its six triangles; changes of angle and reanchoring at a peripheral site preserve the relevant pose null sets. No peripheral label is \(g\), and adjacent slots cannot both be \(h\). Delete the \(h\) slots from the cyclic list. Every gap between successive residual slots has length one or two. A length-one gap flips the \(\beta\) bit by bipartiteness; a length-two gap crosses an \(h\) mate and flips the bit too, since every such hinge has opposite bits by hypothesis. The number of residual slots is even (return to the same bit after that many flips), so the number of \(h\) slots is even. In particular
\[
                         \sum_{j=0}^5 a_j(x,t)=0 \pmod 2
 \tag{2}
\]
for product-a.e. marked \((x,t)\). For each fixed nonzero \(s\), both poses \(t\) and \(t+s\) obey (2) almost everywhere. Whenever slot 0 changes, some other slot changes too.

Let \(b_s(y)=\fint_{B(0,2|s|)}|a(y+v)-a(y)|dv\) and \(D_s=\{y\in W:b_s(y)\ge1/4\}\). If two points \(p,q\in W\) at distance at most \(|s|\) have different \(a\) values, then \(p\in D_s\) or \(q\in D_s\). Indeed, their \(2|s|\)-balls have an intersection containing the midpoint ball of radius \(3|s|/2\); at every point of the intersection the two different binary values have total discrepancy 1, so \(b_s(p)+b_s(q)\ge9/16\). Also \(|D_s|\le4\omega_{a,W}(s)\).

For \(0<|s|<\kappa/4\), if both slots 0 and \(j\) change, some two endpoints
\[
    x+u_{t+\varepsilon s}, \qquad
    x+u_{t+j\kappa+\varepsilon' s},
        \qquad\varepsilon,\varepsilon'\in\{0,1\},
\]
belong to \(D_s\). All endpoints used here are in \(W\). With \(y=x+u_{t+\varepsilon s}\), the second point is \(y+R_t d\) for the fixed vector \(d=u_{j\kappa+\varepsilon's}-u_{\varepsilon s}\); \(|d|\ge1/2\) uniformly. Reanchor by translating \(x\) at each \(t\) and rotate the angular parameter by the fixed argument of \(d\). The mass of this event, even discarding the marked-root restriction, is bounded by
\[
   \int_{\mathbb R^2}\!\!\int_{S^1}1_{D_s}(y)1_{D_s}(y+|d| u_t)\,dt\,dy
                   \ \le\ (1024\pi)^{1/3}|D_s|^{4/3}.
 \tag{3}
\]
The elementary restricted incidence estimate is proved below. There are \(5\cdot4=20\) choices, hence
\[
 \int_{M\cap K}\!\!\int_{S^1}|a(x+u_{t+s})-a(x+u_t)|\,dt\,dx
       \ \le\ C\,\omega_{a,W}(s)^{4/3},
 \qquad C=20(1024\pi)^{1/3}4^{4/3}.
 \tag{4}
\]

For a.e. \(x\in M\cap K\), the binary function \(t\mapsto a(x+u_t)\) is not essentially constant. It cannot be 1 a.e. because of the unit chord at separation \(\kappa\). If a positive-area subset of these roots had the function 0 a.e., their actual peripheral link would be contained in the bipartite graph \(L\setminus\{h\}\). This is impossible by the marked density-root odd-link theorem (applied just to that subset), or by the [no-regularity opposite-bit theorem](density-guard-opposite-roofs.md). For each nonconstant Boolean circle slice \(f\),
\[
       \liminf_{s\to0}\frac{\|f(\cdot+s)-f\|_1}{|s|}\ \ge\ 2.
 \tag{5}
\]
Indeed the liminf dominates the total variation, by testing against derivatives of smooth periodic functions bounded by 1. That variation is at least 2: smoothing periodically gives max approaching 1 and min approaching 0 by density points for both values, and each smooth periodic function has integral variation at least twice its range. This argument includes infinite-variation slices and applies to any signed sequence \(s\to0\). Fatou along a sequence realizing the liminf of \(\omega_{a,W}(s)/|s|^{3/4}\), followed by (4), proves (1).

The \(BV\) implication follows from the local translation estimate on a larger window. For the \(H^{3/8}\) implication, take a smooth compact cutoff equal to 1 on a collar of \(\overline W\), and put \(f\) equal to \(a\) times that cutoff. Plancherel and dominated convergence give \(\|f(\cdot+v)-f\|_2^2=o(|v|^{3/4})\), uniformly in the direction of \(v\) as \(v\to0\): the integrand multiplier after division by \(|v|^{3/4}\) is bounded by \(C|\xi|^{3/4}\) and tends uniformly in direction to zero for each fixed \(\xi\). On \(W\) and its collar, the square of the indicator difference is the absolute difference. This gives the hypothesis even with a supremum over all small translation vectors.

## 3. Elementary restricted incidence for a circular displacement

For finite-area measurable \(E,F\) and \(d>0\), let
\[
 I=\int_{\mathbb R^2}\int_{S^1}1_E(x)1_F(x+d u_t)\,dt\,dx.
\]
If \(I=0\) there is nothing to prove. Otherwise let \(\alpha=I/(2|E|)\) and let \(E'\subset E\) be the sites whose outgoing angular mass in \(F\) is at least \(\alpha\). Its incidence is at least \(I/2\). Reanchoring by translation and angle reversal, choose \(y_0\in F\) such that the \(t\)'s with \(y_0+d u_t\in E'\) have measure at least \(I/(4|F|)\). For each such \(t\), at least \(\alpha\) angles \(v\) put \(y_0+d(u_t+u_v)\) in \(F\). Remove the two radius-\(\alpha/8\) neighborhoods of \(t,t+\pi\) from the \(v\)'s. At least \(\alpha/2\) remain and \(|\sin(v-t)|\ge\alpha/(4\pi)\); use \(\alpha\le\pi\) and the elementary lower bound for sine up to \(\pi/2\).

On this parameter subset the map to \(y_0+d(u_t+u_v)\) has Jacobian absolute value \(d^2|\sin(v-t)|\) and multiplicity at most two, since any nonzero sum of two unit vectors determines the vectors up to order. The zero sum is excluded by the pruning. By the area formula,
\[
       |F|\ \ge\ \frac{d^2}{16\pi}\frac{I}{4|F|}\alpha^2
             = \frac{d^2 I^3}{256\pi |F||E|^2}.
\]
This is \(I\le (256\pi/d^2)^{1/3}|E|^{2/3}|F|^{2/3}\), proving (3). This restricted incidence bound also follows from the classical circular-averaging inequality; see [Oberlin (1992), Theorem 1](https://matwbn.icm.edu.pl/ksiazki/cm/cm63/cm6326.pdf). The argument here supplies a direct elementary bound and constant.

## 4. Separate direct BV proof: no simultaneous jumps at distinct slots

There is also an exact geometric proof of the \(BV_{\rm loc}\) case, without a fractional threshold or a circle incidence estimate. Assume only that \(a\) is locally \(BV\); the other labels and mark remain arbitrary. Let \(J\) be the positive quarter-turn and write \(Da=\nu\,\mathcal H^1\lfloor\partial^*\{a=1\}\), with \(\nu\) the polar vector of the distributional derivative. The signed measure \(D_t[a(x+u_t)]\) on \((x,t)\) is the pushforward under \((y,t)\mapsto(y-u_t,t)\) of
\[
                       (Ju_t\cdot\nu(y))\,d|Da|(y)\,dt.
\tag{6}
\]
For a test function \(\phi(x,t)\), take \(\psi(y,t)=\phi(y-u_t,t)\). Then \(\phi_t(y-u_t,t)=\psi_t(y,t)+Ju_t\cdot\nabla_y\psi(y,t)\). The first term integrates to zero in \(t\) against \(a(y)\), and integration by parts in \(y\) gives (6). The map is a diffeomorphism, so total variation is the pushforward of \(|Ju_t\cdot\nu(y)|d|Da|(y)dt\).

On each bounded root window this measure is finite. Standard one-coordinate BV slicing gives the total variation disintegration \(dx\,|D f_x|(dt)\), where \(f_x(t)=a(x+u_t)\) is a one-dimensional periodic \(BV\) function for a.e. \(x\). Only the distributional derivative in \(t\) is needed. To see the slicing directly, take a countable dense test family of smooth periodic \(\phi(t)\), \(\|\phi\|_\infty\le1\). Measurably maximize the integrals \(-\int f_x\phi'\) over finite subfamilies and approximate the resulting bounded \(x\)-coefficients in \(L^1\) of both planar measure and the \(x\)-marginal of \(|D_t f|\) on each compact root window. The total variation of \(D_t f\) bounds the integrated finite maxima. Pass to the full family to get integrable slice variations; testing tensor products then identifies \(D_t f\) with the signed sliced measures. Their variations also disintegrate, by the same countable local test characterization of positive measure variation. Local windows exhaust the plane.

Fix \(j\in\{1,\ldots,5\}\), and write \(B^*=\partial^*\{a=1\}\), \(d_j=|u_{j\kappa}-u_0|>0\). Only countably many planar centers \(y\) have \(\mathcal H^1(B^*\cap S(y,d_j))>0\): these sets on circles have pairwise length-null intersections and live in the sigma-finite \(\mathcal H^1\lfloor B^*\). A countable exceptional set of \(y\)'s has \(|Da|\)-measure zero. For all other \(y\), the angles with \(y+u_{t+j\kappa}-u_t\in B^*\) have angular measure zero. Formula (6) thus gives \(|D_t f|\)-mass zero to
\[
 \{(x,t):x+u_t\in B^*,\ x+u_{t+j\kappa}\in B^*\},
\]
and full measure to the first incidence \(x+u_t\in B^*\). Via slicing, every jump atom of \(f_x\) is at the first incidence for a.e. \(x\), and none is at both incidences; apply the first assertion also after the \(j\kappa\) angular shift. All exceptional observations are null in \(x\). Consequently the six shifted Boolean slices have pairwise disjoint jump sets for a.e. root \(x\). If their parity is even almost everywhere, any one jump would switch the parity between its one-sided traces with no other switch, impossible. Thus the slices are constant, contradictory on a positive measured mark by §2. This argument uses measure representatives only, not assignments at individual boundary sites.

## 5. Extensions and exact scope

The estimate (4) uses only a binary phase flag and parity on the mark. In particular it extends to an omitted independent set \(H\) of \(L\) with bipartite residual link, if no single omitted name realizes both types on the mark. On a positive subset with one fixed classification, let \(a\) be the union indicator of omitted names designated opposite-only (designate absent names arbitrarily). Traversing the residual slots shows the number of opposite-only omitted slots is even: compared with parity of the usual steps of length one or two, each opposite-only gap contributes exactly one error and total error around the hexad is even. The flagged union cannot be 1 on a whole typical shell since \(H\) is independent in \(L\). It cannot be 0 a.e. on a positive submark by the general omitted-independent-set opposite-bit theorem. Hence the same variation lower bound (5) applies to this union whenever its local modulus satisfies the hypothesis; it suffices that each omitted hue satisfies it. Classification may even be made per root and then fixed by finitely many choices on a positive-area submark. No need to claim any control uniform in completely unregularized phases.

Likewise, lack of joint styles at each *physical mate* \(y\) defines the refined flag consisting of mate sites with positive opposite-type score on the given root mark. This flag satisfies (2) on the mark: reanchor the exact pose coordinates at the mate, and use Fubini to infer that any observed opposite pose has a site in that flag almost surely and any observed equal pose has a site outside it almost surely. Weak propriety rules out its being one on an entire typical marked shell, and the opposite-bit theorem rules out its being zero on the entire shell on a positive-area submark. If the refined flag, not merely the entire mate phase, satisfies the small translation modulus, the same proof forces positive-area jointly witnessing mate sites. Without this regularity one cannot invoke the argument just from regularity of the unrefined \(h\) phase. No unconditional regularity or same-site assertion is claimed.
