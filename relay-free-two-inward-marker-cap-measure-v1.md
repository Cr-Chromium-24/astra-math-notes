# Variable angular and metric vetoes for a robust private triple

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Work in the fixed no-short-relay dense-open proper six-hue sample of the antipodal marker veto. Let \(X,Y\) be unit neighbors with exact lists \(C+t+r,C+h\), where exactly two of \(C\) have the same closed short-distance class at \(X,Y\), and \(o\) is the third. Measure \(X\)-bearings from \(Y-X\). If \(Q\) is any exact fully robust \(htr\) triple with \(0<u=|Q-X|<1\), put \(v=|Q-Y|\) and
\[
\alpha=\arccos(u/2),\qquad \beta=\arccos(v/2)
\]
in degrees. Then both
\[
v\le\frac{\sqrt3}{2}u+\sqrt{1-u^2/4},\qquad
\operatorname{dist}_{\rm ang}(\arg_X Q,180^\circ)\ge120^\circ-\alpha
\]
are necessary conditions. The result neither supplies a marker nor asserts feasibility at equality.

Indeed \(1-u\le v\le1+u<2\), so \(v>0\), both cap half-widths are well-defined, and \(\alpha\in(60^\circ,90^\circ)\). Complementary coverage of \(\Gamma_Q\) by \(C\) holds because \(Q\) is exact fully robust \(htr\). On the portion of the open \(X\)-cap strictly exterior to the closed \(Y\) disk, every \(C\) hue belongs to its X class, and the two aligned classes are excluded by strict superunit distance to \(Y\). Hence that whole portion is in the one class \(o_X\).

For the metric inequality, the X-cap has angular measure \(2\alpha\) on \(\Gamma_Q\), while its part lost to the closed Y disk is bounded above by the entire closed Y-cap measure \(2\beta\). The remaining portion therefore has measure at least \(2\alpha-2\beta\), but a single short-distance class has angular hull of length at most \(60^\circ\) on any unit circle. This last bound uses two trace points' chord length at most one; lift their compact trace into the \(120^\circ\) window about one point and the attained extremes then differ by at most \(60^\circ\). Thus \(\alpha-\beta\le30^\circ\). Since \(\alpha-30^\circ\in(30^\circ,60^\circ)\), cosine on this range and on \((0^\circ,90^\circ)\) is decreasing, giving
\[
v=2\cos\beta\le2\cos(\alpha-30^\circ)
 =\sqrt3\cos\alpha+\sin\alpha
 =(\sqrt3/2)u+\sqrt{1-u^2/4}.
\]

For the angular inequality, let \(\phi\) be the bearing of \(Q-X\) expressed near \(180^\circ\). If its distance to \(180^\circ\) is *strictly* less than \(120^\circ-\alpha\), then \(60^\circ<\phi-\alpha<\phi+\alpha<300^\circ\). The two intersections \(\Gamma_Q\cap\Gamma_X\) have these bearings around \(X\), by the cosine formula for \(|X+e_s-Q|=1\). Both are therefore strictly exterior to the closed Y disk. On the two short endpoint germs of the X-cap on \(\Gamma_Q\), the strict subunit X comparison and strict superunit Y comparison persist. The earlier class argument forces the actual membership \(o_X\) on both germs. Measured from \(Q\), their endpoint separation is \(2\alpha\in(120^\circ,180^\circ)\), so points in the two germs sufficiently close to their respective endpoints are strictly more than one apart. That contradicts the diameter of \(o_X\). This veto used the strict angular hypothesis: an endpoint at an equilateral primary at equality does not furnish the needed strict exterior germ by this argument.

For instance, if the marker is in a missing-hue class avoiding \(B(X,1/2)\), then \(u\ge1/2\) and the last veto applies throughout the strict angular window of radius \(120^\circ-\arccos(1/4)\) about the antipode (about \(44.48^\circ\)). This is a conditional enhancement of the forbidden region only; no missing-hue trace or marker is placed there by the argument.
