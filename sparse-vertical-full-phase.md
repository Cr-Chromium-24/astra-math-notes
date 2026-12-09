# Exact sparse-selector obstruction on the full near-vertical phase circle

AI-assisted working note, not peer reviewed. For the [exact rational sparse six-stock](sparse-hole-reciprocal-port.md) with identical hue matching, **every phase \(|d|\le .0022\), all \(\tau\bmod1.5\)**, fails even for an arbitrary pointwise or weak measurable selector. In the upper half of the normalized phase window \(.5\le|\tau|\le .75\), the result holds for \(|d|\le .0055\). This treats an entire phase circle, including phases with no reciprocal chart edges. The result is not about larger residual \(|d|\) or the plane problem without this stock. Proof: open joint holes or exact two-unit paths.

## Notation and joint holes

Use \(W=1.8434,\ H=.5,\ r=.0057,\ l=.0138\) and \(f(y)=.8717+.4\operatorname{dist}(y,H\mathbb Z)\). Column \(i\) is \((iW,(i+1)W)\); its shift in height is \(.75i\). The \(A_{i,j}\) tile begins at \(.75i+jH\) at the left spine. The \(B_{i,j}\) tile begins at \(.75i+jH-.25\) at the right spine. Their common seam is at local \(x=f(y-.75i)\). The corner chops along each spine give open diamonds \(|x-iW|/r+|y-.75i-jH|/l<1\). Hues have row indices modulo \(3\).

Reflecting both stocks horizontally or vertically preserves tile and hue equalities, and independently changes the corresponding sign of the translation \((d,\tau)\); reduce the latter modulo the labelled period \(1.5\). Thus it suffices to take \(d\ge0,\ 0\le\tau\le.75\). With \(d\le D=.0022\), there is a joint open hole for \(\tau\in[0,.0222]\cup[.478,.5]\), since \(D/r+.0222/l<2\); take the midpoint of the two closest corresponding diamond centers. With \(d\le .0055\) there is likewise a joint open hole for \(\tau\in[.5,.514]\).

## Slanted bridges at both ends of the lower half

The same algebraic module applies to \([.0222,.1]\) and \([.45,.478]\). The improvement over the narrower near-axis argument is to translate the entire witness with \(d\), including moving the terminal site to the other side of its old hole center as \(d\) grows. Fix \(c=.0001\); use one row of the table for each phase.
\[
\begin{array}{c|rr}
\tau\text{ interval}&A&b\\\hline
[.0222,.0241]&.0043&.0012\\
[.0241,.0287]&.0041&.0015\\
[.0287,.0375]&.0027&.0002\\
[.0375,.0549]&.0027&.0025\\
[.0549,.0905]&.0024&.0063\\
[.0905,.1000]&.0023&.0078\\\hline
[.4500,.4725]&.0024&.0075\\
[.4725,.4780]&.0031&.0061
\end{array}
\]
Set \(w=.5-\tau/2+b,\ X=W-A-\sqrt{1-w^2},\ E=.25+\tau/2-\sqrt{1-(X+c)^2}\), and use
\[
 p=(d-A,\tau-b),\qquad m=(d+X-W,.5+\tau/2),\qquad q=(-W+d-c,.25+E).
\]
Both \(pm\) and \(mq\) are exactly unit by the two defining square roots. For every tabulated interval the following uniform inequalities hold:
\[
\begin{gathered}
 A>D,\quad A/r+b/l<1,\quad l<\tau-b<.5-l,\quad
 .87<X<.98,\quad X>.9717-.2\tau,\\
 (D-c)/r+|E|/l<1,\qquad l<.5+E-\tau<.5-l .
\end{gathered}
\]
Here \(|d-c|\le D-c\). To verify the inequalities over the full intervals, \(X'=-w/(2\sqrt{1-w^2})<0\). In the first six rows \(w>.45\), \(X>.95\); these give \(X'<-.25\) and \(E'<0\) from \(E'=1/2+(X+c)X'/\sqrt{1-(X+c)^2}\). Thus \(X-(.9717-.2\tau)\) also decreases. In the last two rows \(.26<w<.29,\ X+c<.891\), so \(-.16<X'<0\), \(E'>0\), and the seam slack increases. In all rows \(E'<.5\), so \(.5+E-\tau\) decreases. Each inequality accordingly needs only exact rational square-root enclosures at the two endpoints.

The actual statuses are
\[
\begin{array}{c|cc}
&\text{old}&\text{shifted}\\\hline
p&B_{-1,2}&\text{hole}\\
m&B_{-1,3}&B_{-1,2}\\
q&\text{hole}&B_{-2,3}.
\end{array}
\]
The source \(p_x<0\) is just left of the original spine, and its height is strictly inside the old row and away from chops. Its shifted hole inequality is exactly \(A/r+b/l<1\). At \(m\) the two column-\(-1\) seam arguments modulo \(H\) are \(.25+\tau/2\) and \(.25-\tau/2\), each with threshold \(.9717-.2\tau\), below both abscissae \(X+d,X\). The middle is far from either spine; its old and shifted heights are in the strict \(B_3,B_2\) bands. At \(q\) the old hole test uses center \((-W,.25)\). In the shifted frame \(q\) is at \(-W-c\) just to the left of the right spine of column \(-2\); its intrinsic \(B_{-2,3}\) ordinate is \(.5+E-\tau\), away from both chops. The source forces \(m\) to take its old \(B_0\) hue since both \(p\) and shifted \(m\) have hue \(B_2\). Then old \(m\) disallows the only possible shifted hue \(B_0\) at \(q\).

## Right-going bridge across the middle of the lower half

For \(d\le D\) and \(\tau\in[.1,.45]\), put \(A=.0023,\ b=.0081\) and use
\[
 p=(d-A,\tau-b),\qquad q=(d-A,-.5+b),\qquad
 m=\bigl(d-A+\sqrt{1-(\tau+.5-2b)^2/4},(\tau-.5)/2\bigr).
\]
Both distances are exactly one. The same \(p\) statuses hold as before; its shifted hole test and \(q\)'s old hole test are both implied by \(A/r+b/l<1\). The middle's seam thresholds in both frames are \(.9717-.2\tau\), and the seam slack in the worse frame (shifted) is
\[
 -A+\sqrt{1-(\tau+.5-2b)^2/4}-(.9717-.2\tau).
\]
This is concave and exceeds \(.00030\) at the endpoints, so it stays positive. Old \(m\) lies in \(B_{0,0}\), shifted \(m\) in \(B_{0,-1}\). The latter hue is \(B_2\). Finally \(q\) in the shifted frame is left of its spine, in \(B_{-1,0}\) with intrinsic ordinate \(.5+b-\tau\in[.0581,.4081]\), clear of chops. This is the same forced \(B_2\) to \(B_0\) contradiction.

## Upper half, with a wider strip

For \(d\le .0055\) and \(\tau\in[.514,.75]\) take
\[
 p=(-c,\tau),\qquad q=(-c,.5),\qquad
 m=\bigl(-c+\sqrt{1-(\tau-.5)^2/4},(\tau+.5)/2\bigr).
\]
Again the midpoint construction gives two true unit edges. The source is in its shifted hole because \((c+d)/r<1\); the endpoint is in its old hole. The original source lies in \(B_{-1,3}\) with intrinsic ordinate \(\tau-.5\in[.014,.25]\); the shifted endpoint lies in \(B_{-1,1}\) with ordinate \(1-\tau\in[.25,.486]\). Thus both available endpoint labels are in strict tiles, even at the spine chops. The middle's abscissae exceed \(.986\) in both frames, greater than the maximum seam \(.9717\); its old \(y\in[.507,.625]\) and shifted \(y\in[-.125,-.007]\). Therefore it is old \(B_{0,1}\), shifted \(B_{0,0}\), and the endpoint implications are \(B_0\) then \(B_1\).

All listed statuses use strict opens. Hence each two-edge witness persists under a small common translation of the sites. For a weak selector the local monochromatic defect is zero for each exact unit direction separately by local \(L^1\) displacement continuity, so some such common translation would have to realize both edges with no defect, which is impossible. No periodicity or shape assumption is made on the choices. All lower-half witnesses use only fixed matching hues \(B_2,B_0\), and the upper half uses \(B_0,B_1\). Translating the whole witness by a suitable multiple of \(H\) accommodates any matching fixing at least two \(B\) hues. Simultaneous x-reflection gives the same conclusion for any two fixed \(A\) hues, as in the earlier note; in particular at least \(110\) of \(720\) matchings are excluded on each certified phase. This is a sufficient matching class, not a characterization.

Run \(\texttt{python3 verify_sparse_vertical_full.py}\) from this directory for all scalar endpoint checks; no search or sampling appears in the verifier.

