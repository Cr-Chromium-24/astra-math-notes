# A guard continuum has at most six bipartite outsider contacts

Research note. In a weak measurable proper unit-distance coloring with dense union of genuinely monochromatic open regions, write \(O_i\) for the largest open region pure in hue \(i\) modulo null sets, and \(F_i=\overline{O_i}\). Fix a guard hue \(G\) and a nontrivial compact connected set \(C\subset F_G\). For every hue \(h\ne G\) whose allowed rooted triangle link \(L_h\setminus\{G\}\) is bipartite, call a point of \(C\cap F_h\) an outsider contact (count each spatial point only once, even if several such hues approach it).

**Theorem.** There are at most six outsider contacts on \(C\). At each such \(x\), the *entire* \(C\), not only a germ, lies in a closed cone of aperture at most \(120^\circ\) with vertex \(x\). It also lies in a closed unit disk having \(x\) on its circle. The inward directions of all these supporting unit disks form a nonempty closed interval of aperture at least \(2(\arccos(1/(2\sqrt3))-\pi/3)>0\). If there are exactly six contacts, they are the vertices of a regular hexagon, and this hexagon is the convex hull of \(C\).

For the [wide-arc veto](five-pair-242687-wide-arc-veto.md#1-wide-arc-veto), a pure-open root of an outsider hue cannot have a whole unit arc of width \(>120^\circ\) in an open guard-free region. An arc of width between \(120^\circ\) and \(180^\circ\) suffices, by restriction to a subarc. We use this theorem for the actual open regions, not a claim of zero area for an original measurable hue in the forbidden region.

## 1. One supporting unit disk and two short straddling tails

There is no exact unit pair between \(O_G\) and \(F_G\). Indeed, a small ball at an \(O_G\) endpoint can be translated by each direction in a short open unit-angle interval to cover one fixed ball at the opposite \(F_G\) endpoint. That ball has positive \(G\) area, so a unit pair would contradict weak properness. Consequently the open strict-straddle region
\[
  \Delta(C)=\{z:\ \min_{p\in C}|z-p|<1<\max_{p\in C}|z-p|\}
\]
misses \(O_G\): for every such \(z\), connectedness supplies an exact unit neighbor in \(C\). Also \(\operatorname{diam} C\le1\). If \(p,q\in C\) have \(|p-q|>1\), then every point sufficiently close to \(p\) strictly straddles \(C\) using \(p,q\), contrary to \(p\in F_G\). These conclusions use no local finiteness or rectifiability.

Fix an outsider contact \(x\in C\cap F_h\). Put
\[
  D_x=\{u\in S^1:\ |x+u-p|\le1\text{ for all }p\in C\}.
\]
If \(D_x=\varnothing\), choose \(p\ne x\) in \(C\) arbitrarily close to \(x\), possible because a nontrivial connected set has no isolated point. On \(S(x,1)\), the angular arc on which \(|x+u-p|<1\) has width \(2\arccos(|p-x|/2)\), tending to \(180^\circ\). Choose a compact subarc with width \(>120^\circ\). Its points have a strict near witness \(p\) and strict far witnesses from the definition \(D_x=\varnothing\). The near margin is uniform by compactness; the far margin is uniform since the continuous function \(\max_{p\in C}|x+u-p|\) has minimum \(>1\) on the subarc. Thus the same arc at every sufficiently close center is still in \(\Delta(C)\), in particular at an actual \(O_h\) center approaching \(x\). The veto is a contradiction. This proves \(D_x\ne\varnothing\).

Choose one direction in \(D_x\) as angular zero and unwrap in \((-\pi,\pi)\). For \(p\in C\setminus\{x\}\) write \(r_p=|p-x|\), \(v_p=\arg(p-x)\) and \(\alpha_p=\arccos(r_p/2)\in[\pi/3,\pi/2)\). Since the zero direction is admissible, \(|v_p|\le\alpha_p<\pi/2\); so the angular constraint \(|x+u-p|\le1\) unwraps as the single interval
\[
                    I_p=[v_p-\alpha_p,\ v_p+\alpha_p]\subset(-\pi,\pi),
\]
by expanding the squared distance. Every \(I_p\) contains zero (possibly an endpoint). Their intersection \(D_x\) is a closed angular interval \([A,B]\) with
\[
 A=\sup_p(v_p-\alpha_p),\qquad B=\inf_p(v_p+\alpha_p).
\]
Let \(a=\inf_p(v_p-\alpha_p)\) and \(b=\sup_p(v_p+\alpha_p)\). The strict-straddle directions at the circle centered at \(x\) contain both \((a,A)\) and \((B,b)\). For example if \(a<t<A\le0\), some \(I_p\) starts before \(t\) and extends to at least zero, so \(p\) is strictly near; \(t\) is outside \(D_x\), so some other point is strictly far. The right tail is identical. If a tail had width \(>120^\circ\), a compact subarc of width \(>120^\circ\) would stay strictly straddling after moving its center to any sufficiently close actual \(O_h\) point. As before, both witnesses have uniform margins on a compact subarc by continuity of the minimum and maximum distances to \(C\). The veto rules this out. Therefore
\[
 A-2\pi/3\le v_p-\alpha_p\le A,\qquad
 B\le v_p+\alpha_p\le B+2\pi/3
 \quad\text{for every }p\in C\setminus\{x\}.                       \tag{1}
\]

## 2. At most six contacts and the equality shape

Put \(d=B-A\). Given \(p,q\ne x\) in \(C\), apply both inner bounds and both outer bounds of (1). They give
\[
\begin{split}
 v_p-v_q&\le \alpha_p+\alpha_q-d,\\
 v_p-v_q&\le 4\pi/3+d-(\alpha_p+\alpha_q).
\end{split}
\]
A number bounded by both right sides is bounded by their average \(2\pi/3\). This proves the stated global \(120^\circ\) cone. Its inward linear supporting normals include an open interval of width at least \(\pi/3\): if the secant angular range is \([v_-,v_+]\), use \((v_+-\pi/2,v_-+\pi/2)\). For any direction \(u\) in this open interval, \(u\cdot(p-x)>0\) for every \(p\in C\setminus\{x\}\), so \(x\) is the unique global minimum of the linear functional on \(C\). Two distinct contacts therefore have disjoint open intervals on \(S^1\). Comparing their total angular length to \(2\pi\) gives the upper bound six.

If there are six, every such normal interval has width exactly \(\pi/3\) and together they cover all but their endpoints. For directions inside an interval the minimizing point of \(C\) is the corresponding contact. By continuity of minimum projections over a compact set, the minimum over the six points is the minimum over \(C\) for every direction, including the endpoints. The convex hull of \(C\) is therefore exactly the convex hexagon of the six points, all vertices because each has a nonempty sector of unique minimization. Every inward corner sector has width \(60^\circ\), hence each interior angle is \(120^\circ\).

At one such vertex \(x\), let \(p,q\) be the adjacent vertices ordered by \(v_p>v_q\). Then \(v_p-v_q=2\pi/3\). Equality holds in both bounds above, so it holds in all four constituent endpoint bounds of (1):
\[
  v_p=A+\alpha_p=B+2\pi/3-\alpha_p,\qquad
  v_q=B-\alpha_q=A-2\pi/3+\alpha_q.
\]
Consequently \(\alpha_p=\alpha_q=(2\pi/3+d)/2\), and \(r_p=r_q\). Thus the two edges at each vertex are equal; the equiangular hexagon is regular. Its side length is at most \(1/2\), by \(\operatorname{diam} C\le1\).

## 3. Uniform aperture of the metric supporting normals

The interval \(D_x\) concerns enclosing unit disks, unlike the generally larger interval of linear supporting normals used for counting. We verify its quantitative aperture separately. If \(d\ge\pi/6\), the stated lower bound holds, since \(2(\arccos(1/(2\sqrt3))-\pi/3)<\pi/6\). Assume \(d<\pi/6\). Take sequences of \(p\)'s approaching the extremal endpoint \(v_p-\alpha_p=A\) and of \(q\)'s approaching \(v_q+\alpha_q=B\). By the opposite tail bound in (1), on both sequences the limiting full arc length \(2\alpha\) is at most \(2\pi/3+d\). In particular their spatial limits, after passing to subsequences, are not \(x\). They are actual \(p,q\in C\setminus\{x\}\) with \(v_p=A+\alpha\), \(v_q=B-\beta\) and
\[
 \pi/3\le\alpha,\beta\le\pi/3+d/2,\qquad
 \delta=v_p-v_q=\alpha+\beta-d\in[\pi/2,2\pi/3].
\]
The two radii are \(r=2\cos\alpha\), \(s=2\cos\beta\). Their squared separation is \(f=r^2+s^2-2rs\cos\delta\). For \(\beta\) fixed,
\[
 \tfrac12\partial_\alpha f
    =-4\sin\alpha\cos\alpha+4\cos\beta\sin(2\alpha+\beta-d)\ \le0.
\]
Indeed \(\alpha\in[\pi/3,5\pi/12]\) gives \(\sin\alpha\cos\alpha\ge1/4\); \(\cos\beta\le1/2\); and \(2\alpha+\beta-d\in[5\pi/6,13\pi/12]\) gives sine at most \(1/2\). The same holds with \(\alpha,\beta\) exchanged. Thus the minimum is at \(\alpha=\beta=\pi/3+d/2\), where the separation is \(2\sqrt3\cos(\pi/3+d/2)\). It cannot exceed 1 by \(\operatorname{diam}C\le1\), so
\[
 d\ \ge\ 2\bigl(\arccos(1/(2\sqrt3))-\pi/3\bigr).
\]
Every inward direction in \(D_x\) strictly minimizes the corresponding projection at \(x\), by \(u\cdot(p-x)\ge |p-x|^2/2\). In particular even these closed disk-normal intervals for distinct contacts on \(C\) are pairwise disjoint.

There is also a directional constraint for each actual outsider approach. If \(q_n\in O_h\) tends to \(x\) and \((q_n-x)/|q_n-x|\to w\), then \(D_x\) contains a direction \(u\) with \(u\cdot w\le0\). Otherwise compactness gives a positive projection margin on a neighborhood of \(D_x\) in \(S^1\). At angles in that neighborhood the point \(x\in C\) is a strict far witness at center \(q_n\), by expansion of \(|q_n+u-x|^2\). On the complementary closed angular set, the far witnesses at center \(x\) have uniform positive margin by compactness, and remain far at center \(q_n\). A small secant \(p\in C\) from \(x\) still supplies a compact arc of width \(>120^\circ\) with uniform near margin at \(q_n\). This violates the same veto.

## 4. Application to profile 90111 and limitation

In 90111 hue 1 is a wildcard, and the allowed residual triples are \(234,235,236,246,345\). The pruned links at \(4,5,6\) are bipartite. The same-profile purification and four-way frontier theorem give a compact connected \(C\subset F_1\) whose filled outer frontier contains a point in \(F_1\cap F_2\cap F_3\cap(F_4\cup F_5\cup F_6)\). The theorem above bounds **all** of \(C\cap(F_4\cup F_5\cup F_6)\) by six, not only contacts on that frontier that also meet both exceptions. If there are six, their regular hexagon is the convex hull of the guard component, not necessarily the guard component or its filled domain. In particular the argument does not replace the true frontier by a polygonal seam. It does not exclude the possibility of fewer contacts, and does not exclude 90111.

*AI-assisted research; not peer-reviewed.*
