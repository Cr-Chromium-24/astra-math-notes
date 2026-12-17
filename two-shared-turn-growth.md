# Growth under successive back turns

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the two-interval step notation](two-shared-back-step.md), with the same (T) and prepared-sample assumptions. Consider a chain of transmitters with two opposite intervals at each step and a unique predecessor at each transmitting site, continuing indefinitely backwards. At any site whose incoming and outgoing incidences have the back-turn conclusion, take the origin O, put the next site at \(X=e_0\), and choose the handedness so that the predecessor of O has bearing
\[
                              -60+t,\qquad 0<t<60 .
\]
Such a step is in §5 of the back-turn argument. Degrees are used throughout. Write
\[
\begin{array}{c|c}
\text{state}&\text{span or interval at O}\\\hline
 A^+& [u,v]\quad\text{(span)}\\
 A^-&[180+u',180+v']\\
 B_h& [r,60+a]\\
 B_g&[240+b,300+c].
\end{array}
\]
The span need not be filled. The other three rows are actual intervals, and the low end colors are respectively \(h,g;\ g,h;\ h,h;\ g,g\). The two B intervals translate to J and I at X, where J contains g and one of A, I contains h and the other one of A.

**Claim.** The quantity \(m=\min(a,v')\) strictly increases in the forward direction between consecutive such charts. At a turn preserving the coordinate handedness it increases by at least the next value of t. An infinite backwards chain as specified would have infinitely many changes of handedness.

## 1. Narrow end windows

The back-turn proof gives
\[
 0\le c<t\le a<b\le60,\quad a<r\le60,\quad
 t-60<u<0<v<a,\quad u'\le t\le v'.
\]
Here \(u>t-60\) because the predecessor is exterior-double and its projected direction precedes the entire A sector, by the true-cross test. More explicitly the projected cut at \(t-60\) cannot lie strictly between any two A points, and the actual point is not A. The same argument gives \(u'\ge t-60\).

In fact
\[
                 0<v<c<t<60+u\le a .
\]
The low tip at t carries both exteriors, not A. All high A points have projected bearing at most c, so if \(v\ge t\), A would hold at t by absence of any other low boundaries in this lift.

Just before the predecessor direction the exterior is g, and just after it h, by the comparison in [the back-turn proof §5](two-shared-back-step.md) on \(240+z,300+z\), \(c<z<t\), and the incoming switch. Thus at t the exteriors switch from h to g. The exterior gap \((v,r)\) starts with g and ends with h. It must therefore contain a further exterior double in each of \((v,t)\) and \((t,r)\). Each has both 60-neighbors primary, by uniqueness of the predecessor. For the first, its backward shift must be B since it lies before \(t-60<u\), giving \(v<c\). For the second, its backward shift must be A since it lies beyond the B end \(300+c\), and its forward shift must be B. This gives \(60+u\le a\).

We will also use that the exterior gap \((60+a,180+u')\) has g throughout its part above \(120+a\). Indeed a point in that part has a backward shift in the same gap, there is no repeated comparison in this gap, and the exterior at the terminal end is g.

## 2. Transfer of intervals

Let the next two chart centers be X and Y. Subscript 1 denotes the chart based at X with outgoing direction toward Y. The interval J at X translated from \(B_h\) has physical bearings \([r,60+a]\), I translated from \(B_g\) has \([240+b,300+c]\), in the old coordinates. Here and below these inclusions use the translation test on full intervals, not identity of maximal components.

By [the angle restriction](two-shared-back-step.md) there are two cases.

**Same handedness.** The physical bearing of \(Y-X\) is \(180+\alpha\), \(0<\alpha<60\), so \(t_1=60-\alpha\), and J is the outgoing primary type at X. The old \(B_h\) interval maps into the opposite A lift of this chart with projected range \([r-\alpha,60+a-\alpha]\). Hence \(v'_1\ge t_1+a\). Indeed the old physical bearings in \((0,120)\) cannot belong to the first J lift centered about \(180+\alpha\), whose projections relative to that bearing are strictly between \(-60,60\).

The position at physical bearing \(180+\alpha+u_1\) is J. Write \(z=\alpha+u_1\); then \(0<z<60\) since \(u_1>t_1-60\). We must have \(z\ge v'\). For \(0<z<u'\) a through g at \(180+z\) on the circle of O conflicts with J at X by transverse translation, using §1. For \(u'<z<v'\) the A interval through that bearing gives the same conflict using the common member of J and A. If \(z=u'<v'\), use J positions just above z in the first J lift; they exist because the low left extreme is the limit of primary intervals and is not an isolated point. This proves
\[
                 a_1\ge60+u_1\ge t_1+v',\qquad v'_1\ge t_1+a .
\]

**Changed handedness.** Now \(Y-X\) has bearing \(120+t_1\) in the old coordinates, \(0<t_1<60\). A new bearing s corresponds to the old bearing \(120+t_1-s\), and I is the outgoing primary type. The old \(B_h\) interval translates to a J interval at new bearings \([60+t_1-a,120+t_1-r]\), in the first B interval. The old \(B_g\) interval translates into the opposite A lift, at new bearings \(180+[t_1-c,60+t_1-b]\). These lift assignments follow immediately from the displayed ranges (or from the original sector bounds). Thus
\[
                  a_1\ge t_1+60-r,\qquad v'_1\ge t_1+60-b .
\]
In the latter inclusion the second upper offset is \(60+t_1-b\); the containment itself forces it below 60.

The shift at physical bearing \(180+t_1\) is J. For \(0<t_1<u'\) it is excluded by the through g in §1. For \(u'<t_1<v'\) it is excluded by the through A. At equality \(t_1=u'\) the low triple there is A+g. On one side the A pair goes through and on the other the exterior g goes through; this uses partnership with a B+h end. Neither side therefore allows J at X arbitrarily close, impossible for a primary shift. Hence \(t_1\ge v'\). In fact the J interval of the new chart extending from new bearing 300 to \(300+c_1\) gives
\[
                             t_1-c_1\ge v'
\]
by the same through-A obstruction at all physical bearings in \(180+(u',v')\). Since \(c_1>0\), it follows that \(m_1\ge t_1\ge v'+c_1>m\).

## 3. Summable turning errors are impossible

If from some point backwards the handedness were fixed, the error t in each turn from 120 degrees would be summable in that direction by the first case of §2 and \(0<m<60\). Indeed the successive unit forward directions turn by the same signed 120 degrees plus their signed individual errors. Group the unit steps in threes. The norm of each sum of three is bounded by a constant times the sum of the two intervening errors, by comparison with three unit vectors at exact successive 120 degree rotations. Thus all the sites stay bounded. Along a subsequence, three successive sites would converge to an equilateral triangle of unit side: the two steps have limiting angle 120 degrees. The high locus is closed since the six supports are closed, so all three limiting vertices are high. The initial vertices in each such triple are dual with opposite activations on two labels each; we need not assume a dual property is closed. Instead note that consecutive lists are four-lists by (T), which persist at the limits after passing to a subsequence; (T) forces equality of the limiting and initial lists, since each limiting vertex has a high neighbor. The closing-edge obstruction is purely by lists: the first and third sites in a two-step mixed chain share **three** letters. Indeed write the first two lists as ijcd, ijhg with shared diagonal ij at the first and mixed diagonals ih,jg at the second. The third list is either ihcd or jgcd. Both have three letters of the first list. This contradicts (T) for the limiting closing edge.

*Independently checked AI-assisted working proof; not peer reviewed.*
