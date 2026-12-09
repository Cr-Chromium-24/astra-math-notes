# A sparse-stock selector must switch within its columns

AI-assisted working note, not peer reviewed. In the [rational sparse six-stock](sparse-hole-reciprocal-port.md) with identical hue matching, **every phase** fails if the choice of source layer may vary with height and with the original pair-column, but not with the horizontal coordinate within that pair-column. The height functions can be arbitrary and need not agree between columns or repeat. In fact any putative weak proper selector, even an unrestricted one, has uniformly positive horizontal minority area in this sense. Neither statement excludes unrestricted selectors.

## 1. Normalization and four explicit sites

Use the stock notation \(W=1.8434,H=.5,r=.0057,l=.0138,T=(W,.75)\), and call \((iW,(i+1)W)\times\mathbb R\) the original pair-column \(i\). The reflections in the earlier atlas (simultaneous on the two layers) preserve the architecture and the identity hue match. Reduce by the labelled periods \(T,(0,1.5)\), then reflect independently to normalize the phase \(t=(d,\tau)\) to \(0\le d\le W/2,\ 0\le\tau\le.75\). A shift of both layers by \(T\) or \(H\) preserves the stock relation (the latter cycles hues equally on both layers).

Let \(e=.0001\), and take square translations \(|u_x|,|u_y|<e\) below. Hole centers of the old stock are at \((iW,.75i+jH)\), with diamond interior \(|X|/r+|Y|/l<1\). In column zero the old hole heights from its two spines include every multiple of \(.25\); the translated holes centered at \(x=d\) have heights \(\tau+jH\). At each such center height of either stock, a half-spine diamond has positive width inside column zero, including if \(d=0\).

If \(\operatorname{dist}(\tau,.25\mathbb Z)\le .025\), pick in column zero an old spine and a translated spine with center heights separated by at most \(.025\), and take their midpoint height. At that height, choose an abscissa \(.05r=.000285\) inward from the chosen old spine, and choose \(d+.05r\) at the translated spine. Both sites are strict holes for their respective stocks, and remain so under the square translations: their normalized coordinates are bounded by
\[
 .05+.0125/l+e/r+e/l<1 .
\]
Thus the choice within column zero must be both old and translated at that height. In an arbitrary proper selector they are instead a mandatory horizontal split. If the holes intersect with positive area, there is of course no whole-plane selector even before this test.

Otherwise write \(\tau=k/4+s\), \(k\in\{0,1,2\}\), \(.025\le s\le.225\). Use heights
\[
 \begin{array}{c|cc}
 k & y_p &y_q\\\hline
 0&s-.006&-.25+.006\\
 1&.25+s-.006&.006\\
 2&s-.006&.25+.006
 \end{array}
\]
and the two unit-edge sites
\[
 p=(d/2+.00025,y_p),\qquad
 q=(p_x-\sqrt{1-(y_p-y_q)^2},y_q).
\]
Also take a translated hole site \(p_h=(d+.05r,y_p)\) in original column zero and an old hole site \(q_h=(x_h,y_q)\) in original column \(-1\), where \(x_h=-W+.05r\) if \(k=0,2\), and \(x_h=-.05r\) if \(k=1\). The first is within \(.006\) vertically of the translated-spine center at \(y=\tau\) for \(k=0,1\), or \(y=\tau-.5\) for \(k=2\); the second is \(.006\) above an old-spine center. Both retain their strict hole and column memberships under the same square translations.

## 2. One true edge, both original-column bits

The position \(p\) is strictly in the old \(A_{0,0}\) tile: \(0<p_x\le .4611\), \(.019\le y_p\le .469\). These coordinates also guarantee the chopped corner inequalities. The position \(q\) lies in original column \(-1\), and \(q-t\) is in the reference column \(-1\), with intrinsic coordinates
\[
 X=W-d/2+.00025-\sqrt{1-(y_p-y_q)^2},\qquad Y=.506-s .
\]
Here \(X\ge .3828\), \(.281\le Y\le .481\), so the corner chops do not matter. We must check \(X<f(Y)=.8717+.4(s-.006)\). It suffices that
\[
 \sqrt{1-(y_p-y_q)^2}>g(s)=.97435-.4s
\]
(dropping the favorable term \(-d/2\) in \(X\)). In cases \(k=0,1\) the vertical distance is \(s+.238\). The strictly concave quadratic \(1-(s+.238)^2-g(s)^2\) is greater than \(.0008\) at both endpoints \(s=.025,.225\), and indeed greater than \(.00085\); the endpoint lower bound therefore holds throughout. In case \(k=2\), \(|y_p-y_q|=.262-s\le .237\), so the square root exceeds \(.971\), while \(g(s)\le .96435\). In particular the horizontal seam margin exceeds \(.0004\) in all three cases. The \(.4\)-Lipschitz seam and all other stated inequalities survive the square translations of side \(2e\).

Thus \(q-t\) is strictly in \(A_{-1,0}\), the same hue \(A_0\) as the old hue at \(p\). The source hole at height \(y_p\) forces the original layer at \(p_h\); the old hole at \(y_q\) forces the translated layer at \(q_h\). If the choices agree at each same-height pair \(p,p_h\) and \(q,q_h\) in their respective columns, the actual unit edge \(pq\) repeats \(A_0\). This proves the no-go for arbitrary separate height functions in the columns. It does not assume a period in the selector.

## 3. A quantitative split necessity for unrestricted selectors

For a measurable selector \(\sigma\), on almost every horizontal slice of original column \(i\), let \(m_i(y)\) be the smaller of the two lengths choosing its two layers. Choices may be recorded arbitrarily on a null set of undefined points. Each witness above persists simultaneously under all sufficiently small common translations, and those translations are made in an open square of side \(2e\). Weak propriety implies zero same-color defect at the *exact* unit displacement \(q-p\) by local \(L^1\) shift continuity applied to the a.e. direction condition. So \(p+u\) cannot choose old while \(q+u\) chooses translated for almost every \(u\) in this square.

For each scalar height shift \(u_y\in(-e,e)\), Fubini gives the following for almost every such \(u_y\). In the overlapping-projections case the two forced choice intervals in the \(u_x\) variable give both choices on intervals of length \(2e\) in column zero; if these intervals overlap there cannot be a selector. Hence \(m_0\ge2e\) at those heights. In the edge case both \(p_h\) and \(q_h\), under horizontal shifts of length \(2e\), force their respective constant bits. At almost every common horizontal shift, either \(p\) differs in choice from \(p_h\) or \(q\) differs from \(q_h\), at their respective heights. Each difference set of horizontal shifts, of measure at most \(2e\), contributes at least its measure to the minority length in that column: its opposite choice has an entire forced interval of length \(2e\). Therefore
\[
 m_0(y_p+u_y)+m_{-1}(y_q+u_y)\ \ge\ 2e
\]
for almost every \(u_y\), and integrating gives minority area at least \(4e^2\) on the two prescribed row intervals.

Translate this bound by \(jT+n(0,H)\) for each \(j,n\in\mathbb Z\). In the two-column test each physical column gets two families of rows, indexed by the motif translates in its own column and in the column to its right. Their centers differ modulo \(H\) by \(y_p-y_q-.75\equiv s-.012\in[.013,.213]\) in every case, so the intervals of length \(2e\) are all disjoint. The one-column test has only one row family per column. This disjointness and the shifts survive the reflections and phase normalization. Thus the lower density, uniformly in translates of large axis-aligned squares with partial boundary columns omitted, of the horizontal minority area is at least \(4e^2/(WH)>0\). Explicitly this area in a window is the sum, over its complete original pair-columns, of the integrals of \(m_i(y)\) over the window's \(y\)-interval. This does not assert any quantitative monochromatic-edge defect for selectors allowed to make those splits, nor does it treat other hue matches.

The scalar checks are replayable from this directory by \(\texttt{python3 verify_sparse_column_switches.py}\); no optimizer or grid is used.

