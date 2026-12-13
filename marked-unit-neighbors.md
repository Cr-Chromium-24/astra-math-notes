# Marked unit neighbors seen by a nontrivial component

Let \(F=\overline O\), where \(O\) is an open subset of the plane avoiding distance one. Use \(e_t=(\cos t,\sin t)\), the shift \(\kappa=\pi/3\), and \(J\) for the counterclockwise quarter-turn. A point \(q\) alternates \(F\) if a locally constant bit on a dense open angular domain invariant under the shift flips under that shift and its ones put \(q+e_t\) in \(F\). A zero need not mean absence.

**Theorem.** Suppose \(p\) belongs to a nontrivial connected component \(C\) of \(F\), and **one** nonempty open arc of the unit circle at \(p\) belongs to \(F\). Among the unit neighbors of \(p\), at most two alternate \(F\); any two are separated by a central angle of at least \(120^\circ\).

The center need not alternate, and there is no requirement that an arbitrary six-slot chart at \(p\) contain a witness. The conclusion for an alternating center itself is stronger by [the same-phase diameter gap](same-phase-alternator-diameter.md).

## 1. A one-sided arc through the center

Set \(p=0\). If \(q=e_\alpha\) alternates, write \(f_q(t)\) for its bit at the reciprocal bearing \(\alpha+\pi+t\). For small \(t\) on at least one side of zero, all generic values of \(f_q(t)\) are one. In particular the arc
\[
                      x_q(t)=q-e_{\alpha+t}
\]
on that side belongs to \(C\), by closedness and connectedness.

Here is the argument, including the restriction when there is a zero sequence. At a generic zero both points
\[
                  y_q^\pm(t)=q-e_{\alpha+t\pm\kappa}
\]
belong to \(F\); at \(t=0\) the corresponding limits are \(e_{\alpha\mp\kappa}\). Their distances from zero lie strictly on opposite sides of one, since the squares are \(2-2\cos(t\pm\kappa)\). By genuine approximation, distances from a point of \(F\) to a connected subset of \(F\) cannot strictly straddle one. Consequently for a sequence of zeros tending to zero on a fixed side, one of the limiting apices \(e_{\alpha\pm\kappa}\) is at distance at most one from **every** point of \(C\), and the other is at distance at least one from every point of \(C\). Zeros on both sides would put \(C\) in the intersection of two distinct unit circles, impossible. This is the one-ended part of [the own-component proof](own-alternator-component.md).

If \(q\) has no sequence of reciprocal zeros tending to zero, \(C\) contains a through-arc at \(p\). Every unit witness in \(F\) at \(p\) would then have direction parallel to \(q\), by nonstraddling against that arc, contrary to the given open arc. Thus exactly one side has a zero sequence, and only the other side can have an uninterrupted arc of **ones**.

## 2. Comparing two neighbors

Let \(q=e_0,r=e_\theta\) be distinct alternating unit neighbors, choosing axes or reflecting so \(0<\theta\le\pi\). We have \(\theta\ge\kappa\) by the [one-alternator gap](one-alternating-hue-unit-gap.md). If \(\theta=\kappa\), the two neighbors are themselves unit apart and their generic absolute-bearing bits are opposite: two ones give a transverse unit contact between translated arcs except at the two parallel directions, and two zeros reduce to two ones by shifting by \(\kappa\). Take a generic interior bearing of the given arc at \(p\), avoiding those and the finitely many parallel bearings to \(q,r\). The one at either neighbor gives a transverse same-hue contact with this arc. Hence \(\theta>\kappa\).

If \(\kappa<\theta<2\kappa\), the two limiting apices for \(r\), namely \(e_{\theta-\kappa},e_{\theta+\kappa}\), have strictly positive vertical coordinate. The one-sided arc \(x_q(t)=(1-\cos t,-\sin t)\) has limiting ray either \(Je_0\) or \(-Je_0\). Thus points of this arc sufficiently near zero are at distances strictly below one from both apices, or strictly above one from both. This contradicts §1 applied to \(r\).

At \(\theta=2\kappa\) the apices for \(r\) are \(e_\kappa,e_\pi\). The one-sided arc from \(q\) cannot use \(t>0\): it would be farther than one from \(e_\kappa\) for small \(t>0\), and
\[
                     |x_q(t)-e_\pi|^2=5-4\cos t>1
\]
as well. Thus if there is a neighbor at angle \(+2\kappa\) relative to \(q\), \(q\)'s reciprocal one-sided arc must use \(t<0\). By reflection, one at angle \(-2\kappa\) forces \(t>0\). Three neighbors would have to be equally spaced by the proved angle bound and would force both requirements on the same neighbor, a contradiction. This proves the theorem.

The comparisons for \(\kappa<\theta\le2\kappa\) only require that **some** unit witness is not parallel to the second neighbor. The open arc was used to ensure this at every neighbor and to exclude \(\theta=\kappa\).

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
