# Quotient two-cycles bridge a continuous sparse-stock phase wedge

AI-assisted working note, not peer reviewed. In the [rational sparse six-stock](sparse-hole-reciprocal-port.md), with identical hue matching, no arbitrary pointwise or weak measurable selector exists in the closed phase wedge
\[
 .003\le d\le .87,\qquad .003\le\tau\le .46,\qquad d\ge .4\tau-.05 .
\]
We use a two-edge unit cycle with nonzero winding in the period quotient, with potential-hue endpoints at holes. The two active middle charts are connected by one affine waypoint. No mesh, angle search, or continuity assumption on the selector is needed. Uncovered parameters, including part of the near-vertical strip at larger \(\tau\), are not identified as feasible.

## Geometry and physical lifting

Write \(W=1.8434,\ T=(W,.75),\ H=.5\); both stock and hue are invariant under \(T\). Put \(f(y)=.8717+.4\operatorname{dist}(y,H\mathbb Z)\) for the A–B seam within a pair-column, and \(r=.0057,\ l=.0138\) for diamond half-widths. We use hue names \(A_j,B_j\) modulo \(3\). A strict point in the left rectangle \(L=(0,d)\times(0,\tau)\) has old hue \(A_0\) or is in an old hole, and its shifted hue is \(B_1\) or it is in a shifted hole. Indeed in the original \(A_{0,0}\) the coordinates are \(x,y\), and in the translated \(B_{-1,1}\) the reflected intrinsic coordinates are \(d-x,.5+y-\tau\). Both abscissae lie below \(.87<\min f\), and both ordinates are in \((0,.5)\). The only possible exceptions on the strict domain are the chopped corners, i.e. actual holes.

It is useful to regard these as *potential* hues \(A_0,B_1\) even where the corresponding layer is absent. A true unit edge between an old potential hue at \(p\) and an equal shifted potential hue at \(q\) still means “choose old at \(p\) implies choose old at \(q\)”: if \(p\) lacks old, the antecedent is false, and if \(q\) lacks shifted, the consequent is true. Where both named options exist, the logical implication is exactly the rejection of a same-hue edge. This extends the useful propagation across an entire open geometric strip without assigning any colors to holes.

There are two solutions \(v_1,v_2\) of \(|v_i|=|T-v_i|=1\), with \(v_1+v_2=T\). Choose \(v_1=(a,b)\) with the larger ordinate. Setting \(s^2=((W/2)^2+(.75/2)^2)\) and \(h=\sqrt{1/s^2-1}\) gives \(a=W/2-.375h,\ b=.375+(W/2)h\). The algebraic quantities satisfy
\[
 .8843089<a<.8843090,\qquad .4669022<b<.4669023.
\]
All bounds below follow from these rational enclosures, verifiable by squaring.

Let \(D_i\) be the open set of left positions \(z\in L\) for which the actual middle point \(z+v_i\) is strictly old \(B_{0,1}\) and strictly translated \(A_{0,0}\). They are convex because both specified tiles are convex open polygons. At each \(z\in D_i\) the unit walk \(z,z+v_i,z+T\) gives a genuine two-step directed rule. For \(z'\) near \(z\), replace the middle by
\[
 z+\frac{V}{2}+\epsilon_i\,\sqrt{1-|V|^2/4}\,\frac{JV}{|V|},\qquad V=T+z'-z ,
\]
where \(J\) rotates by \(90^\circ\) and \(\epsilon_i\in\{\pm1\}\) takes the branch giving \(v_i\) when \(V=T\). Then \(|V|<2\) locally, both distances are exactly one, and the middle retains its actual two strict hues by openness. As \(T\) is a labelled period, the result is a physical directed implication from \(z\) to \(z'+T\), never an assumption of a periodic selector. Repeating nearby moves along an active segment is valid by adding \(T\) after each pair of edges. In particular a curve across both convex regions, joined at a point of their intersection, transports a forced choice all the way to its end. Here the interior physical links are reciprocal when both left options exist. The quotient view gives an explicit convex two-chart transport, also handling one-way implications at the forced endpoints.

## One explicit waypoint

Write \(v_i=(a_i,b_i)\). In all the tests below, the abscissae of the middle \(z+v_i\) in both frames lie between \(.0143\) and \(W-.0143\), so no spine chop needs to be considered. The required seam and vertical inequalities are
\[
 .25<z_y+b_i<.75,\quad 0<z_y+b_i-\tau<.5,\quad
 f(z_y+b_i)<z_x+a_i<d+f(z_y+b_i-\tau).
\]
Choose
\[
 p=(d-.002,\tau-.001),\quad c=(d/2,\tau/2),\quad q=(.002,.001).
\]
Both \(p\) and \(q\) are in \(L\). The source \(p\) lies strictly in a shifted hole, and the sink \(q\) strictly in an old hole, since \(.002/r+.001/l<1\). If either lies in a joint open hole, we are already done.

* \(q\in D_1\): the old seam bound is \(f(b+.001)-a<.00024<.002\). If \(\tau\le .30\), the shifted height \(b+.001-\tau\) is in \((.1679,.4650)\), so the shifted seam exceeds \(.8857>a+.002-d\). If \(\tau>.30\), then \(d>.07\), and the lower bound \(\min f=.8717\) suffices for the shifted seam. In either case the shifted height and old height satisfy the required open row bounds.
* \(p\in D_2\): since \(b_2=.75-b\), the shifted height \(b_2-.001\) gives \(f(b_2-.001)> .95885>a_2-.002\). For \(\tau\le .30\) the old height lies in \((.28509,.58210)\), where \(f<.95767<a_2+d-.002\). For \(\tau>.30\), use \(d>.07\) so \(a_2+d-.002>.9717=\max f\). The old height remains below \(.743\) and above \(.25\) for all stipulated \(\tau\).
* \(c\in D_1\cap D_2\): write \(y=\tau/2\in[.0015,.23]\). The heights \(y+b_i\) and \(b_i-y\) are in the required open bands. The complementary sawtooth identity \(f(u)+f(.75-u)=W\), and \(a_1+a_2=W,\ b_1+b_2=.75\), reduce both x tests to \(d/2>\max_i(f(y+b_i)-a_i)\). For \(i=1\), the right-hand term is less than \(\max(.000631,.4y-.02584)\) by the two affine sides of the .5 minimum. The assumptions give \(d/2\ge.0015\) and \(d/2\ge.4y-.025\). For \(i=2\), the term is negative on this interval: \(y+b_2\in(.2845,.5131)\), whose largest seam is below \(.958\).

By convexity the segments \(p c\) and \(c q\) lie in \(D_2\) and \(D_1\) respectively. Thus the physical lifting gives a finite directed unit walk from \(p\) to \(q+nT\) for some \(n\), with every middle site in its actual two listed tiles. The left sites can use their potential-hue rules. To dispense with the exceptional original or translated seam points, make a sufficiently small common translation of the entire walk; almost every translation in a small open disk avoids all these finitely many seam tests. Middle charts, the left open strip condition at each reduced site, and the endpoint strict holes persist on that disk. For a weak proper measurable selector the local monochromatic defect vanishes on each of the finitely many exact unit directions by local \(L^1\) continuity in the displacement. Therefore almost all of the common translations would permit all the implications with forced endpoints, a contradiction.

If an explicit uniform length is desired, on each segment all used middle points at the exact \(V=T\) offsets have Euclidean distance \(>.0006\) from the boundaries of their named tiles: the least horizontal margin above is \(>.00084\), the sawtooth is .4-Lipschitz, and the other vertical, spine, and chop bounds are larger. For \(|z'-z|\le1/20000\), \(1.98<|V|<1.991\); on this interval the square-root height has Lipschitz constant \(<6\), and the unit normal changes by at most \(2|z'-z|/1.98\). The middle displacement from \(z+v_i\) is \(<8|z'-z|\le.0004\). Since the two segments sum to \(|p-q|<1\), the total count is at most \(20002\) two-step moves. At the exact offsets the two-edge turn has nonzero sine \(2\sqrt{s^2(1-s^2)}\); this construction uses one fixed such period stencil with small perturbations, unlike an abstract chart-level path.

The result also rules out all global matchings fixing \(A_0,B_1\), and by the common hue cycle \((0,H)\) any matching fixing \(A_j,B_{1+j}\) for one \(j\); this is at least \(67\) permutations as in the earlier [reciprocal atlas](sparse-phase-rectangles.md). Simultaneous stock reflections transfer the phase wedge by the same formulas as there. This rules out a fixed partial-layer template only and is not an obstruction to unrestricted plane six-colorings.


## General finite collapse in a common period quotient

The same mechanism can extend the reciprocal collapse without supposing that *all* one-way paths are uniformly short. Let two proper partial stocks have a common finite open polygonal atlas modulo a labelled full-rank period lattice \(\Lambda\), with all omitted seams null. For every reciprocal list pattern \(U=(a,b),M=(b,a)\) with two genuine choices and for each \(P\in\Lambda\) with \(0<|P|<2\), compute
\[
 U\cap(M-v_+(P)),\qquad U\cap(M-v_-(P)),
\quad
 v_\pm(P)=P/2\pm\sqrt{1-|P|^2/4}\,JP/|P|.
\]
In the universal plane representatives, use only the finitely many relative chart translates that meet either of these bounded intersections. Each such set is an open exact polygon (or a finite union if parent charts are not convex), and its connected components force all of their lifts to be mutually reachable **modulo periods**. The proof is the nearby-displacement construction above followed by a polygonal chain and independent period lifting at each step. Open intersections of these components merge them; one may additionally merge directed quotient cycles involving several of the resulting saturated components if every displayed connecting arc is attained by a true unit pair. The same construction works with a common geometric period that permutes both layers by the same permutation \(\pi\), using \(M=(\pi(b),a)\) for the chosen \(P\). This extension can use true one-way internal links: if \(\pi(a)\ne a\) and \(\pi(b)\ne b\), neither of the displayed two directed arcs is reversible.

For polygonal stocks with rational or real-algebraic defining data and such periods, this new saturation stage is finite and exactly algebraic. The twisted-period version in particular covers transport whose component arcs need not be physically reciprocal. It is sound also for arbitrary/nonperiodic pointwise selectors: any finite path found in the quotient between source and target hole classes lifts by accumulating the appropriate common period translations, retaining both unavailable-layer endpoint conditions. What remains after collapse can include unbounded cycles not controlled by this two-edge procedure. The presence of an uncollapsed chart-index cycle is not evidence of insufficiency or feasibility; it just leaves that residual reachability question open. In particular this criterion is not a decision procedure for general polygonal selector existence.


## An actual twisted-period example

The twisted version is realized by the same stock, rather than merely by an abstract chart graph. Take \(.008\le d\le .87\), \(0\le\tau\le .0105\), and \(P=(W,-.25)=T-2(0,H)\). This period applies the common nontrivial hue rotation \(j\mapsto j-2\). One of its exact unit offsets is \(v=(a_*,-b_*)\), with
\[
 .8723509<a_*<.8723510,\qquad .4888801<b_*<.4888802 .
\]
Indeed the two offsets at \(P/2\) use the perpendicular vector times \(\sqrt{1/|P/2|^2-1}\), giving these bounds by squaring.

Use the horizontal segment \(z=(s,.4995)\), \(.004\le s\le d-.001\). Its potential hues are old \(A_0\), shifted \(B_2\), with the only absences again the spine chops. The initial point \(s=d-.001\) is in the shifted hole at \((d,.5+\tau)\) by \(.001/r+.011/l<1\); the terminal \(s=.004\) is in the old hole at \((0,.5)\) by \(.004/r+.0005/l<1\). The middle \(z+v\) has y-arguments \(u=.4995-b_*\in(.0106198,.0106199)\) and \(u-\tau\in(.0001198,.0106199)\); its abscissae in both frames stay farther than \(r\) from spines. Thus \(z+v\) is actually old \(B_0\), shifted \(A_0\): the lower seam condition on \(s\) is \(s>.8717+.4u-a_*<.003598\), and the upper one is \(s<d+.8717+.4(u-\tau)-a_*\), where the right-hand side exceeds \(d-.000604>d-.001\). Both inequalities have positive uniform margin on the segment. Therefore each nearby change in \(s\) is achievable by a physical directed lift with period \(P\), including the forced endpoint contradiction. When both choices exist, the successive ordered chart hue pairs are \((A_0,B_2),(B_0,A_0),(A_1,B_0)\), so **neither** interior arc is reciprocal. Reflection in y handles negative \(\tau\). This is an alternative to scalar drift which slightly enlarges its certified box, not a claim about all horizontal-near phases or all hue matchings.

