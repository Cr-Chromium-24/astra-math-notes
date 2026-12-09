# Two-unit hole bridges in a rational sparse six-stock

AI-assisted working note, not peer reviewed. For the exact sparse Pritikin-type stock of [sparse-hole-reciprocal-port.md](sparse-hole-reciprocal-port.md), the two phase rectangles
\[
 {\cal B}_1=[.27,.89]\times[.55,.75],\qquad
 {\cal B}_2=[.90,.9217]\times[0,.06]
\]
and their simultaneous stock reflections admit no strict selector with identical hue matching. Each exclusion has a physical two-unit walk between two holes, uniformly separated from all used seams. These boxes lie outside the previous reciprocal-rectangle work, not just inside a region already certified. Adaptation to unknown matchings is limited to the fixed pairs in §3.

## 1. First bridge: towards the next spine

Write \(W=1.8434,\ H=.5,\ T=(W,.75)\). The open tiles of the reference stock are \(A_{i,j}=P+(iW,.75i+jH)\) and \(B_{i,j}\), the horizontal mirror of \(P\) in its pair-column at the same height minus \(.25\). The \(A\)-chart's right abscissa within the pair-column is \(f(s)=.8717+.4\min(s,H-s)\) for \(s=y-.75i\bmod H\); the \(B\)-chart is to the right of it. Only the two chopped corners at the spine modify this test: in either tile's intrinsic coordinates \(X,Y\), require \(0<Y<H\), \(X>0\), \(X/r+Y/l>1\) and \(X/r+(H-Y)/l>1\), where \(r=.0057,\ l=.0138\). A hole diamond is centered at each \((iW,.75i+jH)\) and has half-widths \(r,l\). Let \(t=(d,\tau)\) be the physical second-layer translation.

For \({\cal B}_1\) start at the translated-hole center \(p=t\) and end at the old-hole center \(q=T\). Define
\[
 a=(W-d)/2,\quad b=(.75-\tau)/2,\qquad
 D=\sqrt{\frac{a^2}{a^2+b^2}-a^2},\qquad
 m=(W-a+bD/a,\ .75-b-D).
\]
The vector from the midpoint of \(p,q\) to \(m\) is \((bD/a,-D)\), perpendicular to \((a,b)\). Its squared length is \(1-a^2-b^2\), so both edges \(pm,mq\) are exactly unit. In particular these are not chart adjacency or discretized edges.

Here \(a\in[.4767,.7867], b\in[0,.1]\). We have
\[
 .603<D<.88,\qquad
 .4767 \le a+bD/a <.866 .
\]
For the lower bound on \(D\), use \(D^2\ge 1-.01/a^2-a^2\), decreasing for \(a\ge .4767\), and test \(a=.7867\); the upper bound follows by dropping the \(b\) term. For the abscissa upper bound, \(D\le\sqrt{1-a^2}\); \(a+.1\sqrt{1-a^2}/a\) is increasing since \(a^2\sqrt{1-a^2}>.1\) throughout. At the upper endpoint use \(\sqrt{1-.7867^2}<.618\).

The following statuses follow on the entire closed rectangle:
\[
 \begin{array}{c|cc}
 &\text{original layer}&\text{translated layer}\\\hline
 p&A_{0,1}&\text{hole}\\
 m&B_{0,0}&A_{0,-2}\\
 q&\text{hole}&B_{0,0}
 \end{array}
\]
Indeed the old \(p\) has \(y\bmod H\in[.05,.25]\), so \(f\ge .8917>d\). The second-layer point \(q-t=(W-d,2b)\) has abscissa at least \(.9534\), while \(f(2b)\le.9517\), and \(2b\in[0,.2]\) is strictly inside the \(B_0\) vertical band. The middle \(m\) has \(1.0567\le m_x<1.552\), and \(-.23<m_y<.147\), in the old \(B_0\) band. The translated middle \(m-t\) has abscissa in \([.4767,.866)\) and height \(b-D\in(-.88,-.503)\), in the second \(A_{-2}\) band. The listed \(B\) points are a positive distance from the right spine and the \(A\) points from the left spine, so the chopped corner inequalities hold. \(A_{-2}\) and \(A_1\) denote the same hue. Thus \(p\) is forced old, forcing \(m\) old, forcing \(q\) old in its own hole.

## 2. Second bridge: around the inner sawtooth

For \({\cal B}_2\) use \(p=t,q=(0,0)\). Set
\[
 D=\sqrt{\frac{d^2}{d^2+\tau^2}-d^2/4},\qquad
 m=(d/2-\tau D/d,\ \tau/2+D).
\]
The perpendicular offset from the midpoint is now \((-\tau D/d,D)\), again producing two actual unit edges. The bounds \(.88<D<.90\) follow from
\[
 1-(.06/.90)^2-.9217^2/4\le D^2\le 1-.90^2/4 .
\]
Consequently \(.39<m_x\le.46085\) (the lower inequality is strict from \(D<.90\)), and \(.88<m_y<.93\). The statuses are
\[
 \begin{array}{c|cc}
 &\text{original layer}&\text{translated layer}\\\hline
 p&B_{0,0}&\text{hole}\\
 m&A_{0,1}&B_{-1,3}\\
 q&\text{hole}&A_{-1,1}.
 \end{array}
\]
For \(p\), \(f(\tau)\le .8957<d\) and \(0\le\tau\le.06\) is in the open \(B_0\) vertical band. For \(q-t\) the relative abscissa in column \(-1\) is \(W-d\le .9434\), relative height in \(A_{-1,1}\) is \(.25-\tau\in[.19,.25]\), and \(f\) there is at least \(.9477\). The absolute coordinates just bounded place \(m\) strictly in old \(A_{0,1}\). For \(m-t\) in the reflected \(B_{-1,3}\) tile, intrinsic abscissa \(d-m_x\) is strictly between \(.439\) and \(.532\); intrinsic height is \(m_y-\tau-.5=D-\tau/2-.5\in(.35,.40)\). None approaches a chopped corner. \(B_3=B_0\), so these statuses give the reverse-hue pair of implications (old \(B_0\), old \(A_1\), old unavailable).

In both cases every named position has more than \(1/1000\) Euclidean clearance to all its stated interfaces: the smallest horizontal margins are \(.0017\) across graphs of Lipschitz constant \(.4\), vertical margins exceed \(.003\), and the spine and chopped corners have larger margins; the center of each diamond has distance \(rl/\sqrt{r^2+l^2}>.005\) to its boundary. Each two-step turn has determinant \(2\sqrt{S(1-S)}>.5\) in absolute value, where \(S=|p-q|^2/4\) (the displayed intervals give \(.20\le S\le.64\)). Both finite strict witnesses therefore apply to arbitrary pointwise selectors and to weak measurable selectors. For the latter use continuity of the local directionwise defect in angle: it vanishes for each of the particular two fixed directions at that phase, yet common translations into the open chart margins would force a positive local defect for at least one edge.

## 3. Phase and matching scope

For identical matching, simultaneous \(x\)- and \(y\)-reflections give the other three copies of each rectangle as in [sparse-phase-rectangles.md](sparse-phase-rectangles.md). In labelled phase coordinates \(0\le t_x<W,0\le t_y<1.5\), \(y\)-reflection negates \(\tau\bmod1.5\); \(x\)-reflection replaces \((d,\tau)\) by \((W-d,\tau+.75\bmod1.5)\). Intersections within each reflection orbit are confined to boundary segments, and the two orbits have disjoint abscissa intervals. Neither orbit meets the older reciprocal phase boxes in positive area (for \({\cal B}_1\) the ordinate bands are disjoint on respective left and right halves, and for \({\cal B}_2\) the abscissa bands are disjoint). Their new fractions, counting neither the earlier drift nor any joint-hole failure, sum to
\[
 \frac{4[.62(.20)+.0217(.06)]}{1.8434(1.5)}
   =\frac{125302}{691275}>.1812 .
\]
Adding the prior reciprocal fraction \(3840/9217\), a full \(413302/691275>.5978\) of the labelled phase torus is excluded under the identical matching. This is a certified lower bound on excluded phases, not an upper bound or a characterization of the rest.

The two module witnesses actually use just the fixed matches \(A_1,B_0\). Simultaneous shift of both layers by \(jH\) gives the three pairs \(A_{1+j},B_j\). Their sufficient matching subfamilies exclude at least \(3(4!)-3(2!)+1=67\) of the 720 global matches over each rectangle, with reflected matching classes given by conjugation. Conditions on the other matches, other phases, altered stock, or ordinary six-colorability do not follow.

An independent exact replay of the scalar bounds is available: \(\texttt{python3 verify_sparse_hole_bridges.py}\) in this directory. The constructive formulas and monotonicity prove membership for all phases in the boxes. The checker is not a grid or solver.

