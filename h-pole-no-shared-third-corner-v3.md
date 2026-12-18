# A high pole with one exterior hue cannot share a central hue with its third corner

Work in one fixed ordinary-terminal proper dense-open six-hue sample. Write \(F_i\) for the closed support of hue \(i\), \(S(x)=\{i:x\in F_i\}\), and \(\Gamma_x\) for the unit circle about \(x\). Let \(P,Y\) be unit neighbors, with \(S(P)=\{c,d,e\}\) exact and \(Y\) high with exactly one hue outside \(S(P)\), so \(S(Y)=\{c,d,e,h\}\). If \(P\) has any closed \(c\) unit witness off the line \(PY\), then **every closed \(c\) unit witness of \(Y\) lies on \(PY\)**.

In particular, if \(P,R,Y\) form a unit equilateral triangle and \(S(P)\) is exact triple while \(P,R\) share any hue, \(Y\) cannot be high with exactly one exterior hue relative to \(P\). A shared hue at \(R\) would give the forbidden transverse witness at both \(P\) and \(Y\). There is no rank restriction on \(R\) or on the reflected point \(2Y-P\), no actual-arc or mark hypothesis at \(R\), and no binary, strong, enclosure or no-relay assumption.

## 1. An axial \(h\)-witness and a true \(de\) through-arc

Use [closed-hue nonstraddling](equal-four-1-contacts.md): a connected subset of \(F_i\) cannot contain points strictly closer and strictly farther than one from a fixed point of \(F_i\). Consequently a same-hue through-arc prohibits any transverse closed unit witness, and a singleton list at a unit neighbor cannot be a hue held by the center (its singleton neighborhood would straddle). Use the [ordinary-terminal high-witness and four-site matching rules](nonfull-edge-preparation.md): every hue at a high site has a closed unit witness, and pairs of center hues occurring as exact lists on nondegenerate open intervals of the unit circle of a four-site form a matching. Call those pairs active. Finally, [ordinary exact-triple exterior coverage](general-marked-exception-poles-v2.md) says that the unit circle of an exact triple is covered by its three exterior hues.

Write \(f,g\) for the remaining two hues. The exterior cover \(f,g,h\) on \(\Gamma_P\), and the absence of \(f,g\) throughout a neighborhood of \(Y\), give a true \(h\) through-arc at \(Y\) on \(\Gamma_P\). By transversality every closed \(h\) unit witness of \(Y\) is axial. The high-witness rule supplies one, and \(P\) lacks \(h\), so the unique such point on all of \(\Gamma_Y\) is \(T=2Y-P\). The punctured through-arc lies strictly outside the \(T\)-disk (with \(P=0\), \(|w-2Y|^2=5-4w\cdot Y>1\) for \(w\in\Gamma_P\setminus\{Y\}\)). In particular no connected subset of \(F_h\) meeting this through-arc can have a point strictly inside that disk: adjoining the whole through-arc would straddle the closed \(h\) point \(T\).

A fixed closed \(c\) unit witness of \(P\) off \(PY\) is transverse to \(\Gamma_Y\) at \(P\), so there are points missing \(c\) arbitrarily near \(P\) on \(\Gamma_Y\). These supply open subarcs missing \(c\); only \(c,d,e\) occur near \(P\), and a singleton \(d\) or \(e\) is impossible against \(Y\), which holds both. The subarcs are therefore exact \(de\). Matching at \(Y\) excludes every other active pair except possibly \(ch\), which in turn is excluded by the unique \(h\)-witness \(T\).

On the whole short \(\Gamma_Y\) arc near \(P\), the exact \(de\) intervals are dense. Indeed, deleting relative boundaries of the finitely many closed hue memberships gives a dense relatively open set of locally constant lists. No singleton occurs against \(Y\). An exact \(cde\) interval is impossible: choose an interior point \(a\) off \(YT\). Its exact-triple exterior cover on \(\Gamma_a\) near \(Y\) would force \(h\) through \(Y\) there, since \(f,g\) are absent near \(Y\). This is transverse to \(T\), impossible. Thus all available constant intervals are exact pairs, necessarily \(de\). By closedness the entire short through-arc at \(P\) on \(\Gamma_Y\) belongs to \(F_d\cap F_e\) (not necessarily exactly).

## 2. Two strips admitting only \(c,h\)

Normalize \(Y=(0,0)\), \(T=(1,0)\), \(P=(-1,0)\). Choose two fixed bracketing points \(a,b\) on the common \(de\) through-arc of \(\Gamma_Y\), with angles \(\pi-\theta,\pi+\theta\), \(\theta>0\) small. Choose \(\kappa>0\) with \(\kappa\cos\theta<\sin\theta/2\). Any \(z=(x,y)\) with \(0<|y|\le\eta\) and \(|x|\le\kappa |y|\) has opposite strict dot product signs with \(a,b\), bounded away from zero in absolute value by \((\sin\theta/2)|y|\). By decreasing \(\eta>0\), the formula \(|z-a|^2-1=|z|^2-2z\cdot a\) and its analogue for \(b\) give opposite strict distance signs. Against the common connected \(de\) interval between \(a,b\), this excludes both \(d,e\) in the two narrow cones. The absence of \(f,g\) near \(Y\) leaves only \(c,h\) there.

At height \(y\) the through-arc of \(\Gamma_P\) has first coordinate \(\ell(y)=-1+\sqrt{1-y^2}\) near \(Y\). The left boundary of either strip will be \(x=\ell(y)\), and the right boundary \(x=\kappa|y|\). For \(0<|y|\le\eta\) the left boundary lies within the cones and belongs to the actual \(h\) through-arc, while the right boundary lies strictly inside the open unit disk of \(T\), since
\[
 |(\kappa |y|,y)-T|^2-1=-2\kappa |y|+(1+\kappa^2)y^2<0
\]
for sufficiently small \(\eta\). There can be no connected \(h\)-subset joining those two boundaries, by §1.

## 3. The closed-cover crossing argument

This is the classical Hex crossing method; see [David Gale, *The Game of Hex and the Brouwer Fixed-Point Theorem* (1979)](https://doi.org/10.1080/00029890.1979.11994922). The closed-cover form needed here is proved below.

Here is the elementary crossing fact used for the strips. If a closed rectangle is covered by two relatively closed sets \(A,B\), it has a compact connected \(A\)-subset joining left to right or a compact connected \(B\)-subset joining bottom to top. The fact also holds in a closed topological rectangle with its four specified sides.

For completeness, triangulate a rectangle with mesh tending to zero and color vertices by a set containing them. Add four ghost vertices just outside its sides, one for each side, and triangulate the intervening strip by joining each ghost to every vertex on its side, and filling the corner triangle at each corner. This is a triangulated disk whose exterior boundary consists of the four ghost vertices cyclically. The left and right ghosts are colored \(A\); the bottom and top ghosts \(B\). A mixed triangle has two bichromatic edges; join their midpoints inside that triangle. The resulting finite interface segments give degree two at each interior bichromatic midpoint and degree one at each of the four exterior midpoints. Follow the path from the midpoint of the left–bottom ghost edge until it reaches a different boundary midpoint. Along this path the \(A\) endpoints of successive crossed edges are equal or adjacent, and likewise for \(B\). If the exit is bottom–right there is an \(A\)-path between the left and right ghosts; if top–left there is a \(B\)-path between the bottom and top ghosts; if right–top there are both. In either case remove the two ghosts from a simple path of the relevant color to retain an actual rectangle path between the corresponding sides. Along a subsequence the path color is fixed. The polygonal paths lie within one mesh size of their closed color set, so a Hausdorff subsequential limit is compact, connected, lies in that set, and meets both required closed sides. This proves the claimed crossing fact, and a homeomorphism proves the topological-rectangle version.

For \(0<t<\eta\) apply it to the upper curved strip
\[
 t\le y\le\eta,\qquad \ell(y)\le x\le\kappa|y|.
\]
It is homeomorphic to a closed rectangle by rescaling each horizontal interval. Its color sets \(A=F_h\) and \(B=F_c\), intersected with the strip, are relatively closed and cover it. No \(A\) crossing can join left to right as above, so there is a compact connected \(c\)-subset meeting both levels \(t,\eta\). As \(t\downarrow0\) pass to a Hausdorff limit in the closed upper strip. It is a compact connected \(c\)-set through \(Y\) meeting the level \(\eta\): the bottom side collapses to \(Y\), while the top side is fixed compact. The lower strip \(-\eta\le y\le-t\) gives a compact connected \(c\)-set through \(Y\) meeting level \(-\eta\).

## 4. Excluding any transverse \(c\)-witness of \(Y\)

Suppose a fixed \(Q\in F_c\cap\Gamma_Y\) is off \(PY\). Its vertical coordinate is nonzero. In the construction above shrink \(\kappa\) so that \(\kappa|Q_x|<|Q_y|/2\), and \(\eta\) so that the sign of \(|z-Q|^2-1=|z|^2-2z\cdot Q\) for either cone is the opposite of the sign of \(yQ_y\). This follows since \(|xQ_x|\le\kappa|Q_x|\,|y|\) while \(|z|^2\le(1+\kappa^2)y^2\). The two compact connected \(c\)-sets constructed above meet opposite strict distance sides of \(Q\). Their union is connected through \(Y\), contrary to nonstraddling for \(Q\). Therefore no such \(Q\) exists.

---

AI-assisted research note, independently checked and not peer reviewed. This is a local structural result for [the planar unit-distance six-color problem](https://www.erdosproblems.com/508), not a proof of six-colorability or its impossibility.
