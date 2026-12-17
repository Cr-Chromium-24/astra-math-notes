# One mixed dual neighbor suffices for the sign test

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the ordinary terminal sample, (T3),(R4) and notation of [the five-site sign lemma](three-shared-five-sign.md), except that only \(C\) is dual. The four-site \(X\) activates **one** pair, mixed on the shared labels of \(C,X\). Both neighbors of the five-site \(Y\) are mixed. Thus in degrees
\[
 Y=0,\ C=e_0,\ X=e_{60},\ D=C+X,\ E=C-X,\ F=X-C.
\]
Here (T3) bounds every high edge's common list by three; (R4) prohibits entry from an order-four end of any three-shared high edge. Entry means intervals of exact central pairs on the emitter's unit circle arbitrarily near the receiver. We use neither a prohibition on five-site emission nor one on the two-shared edges.

## 1. Normalization

The sign lemma's opening exclusion of a high triangle containing a three-shared four–four edge uses neither duality nor mixing. Hence once again
\[
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=zcdhg,\quad \{q,z\}=\{i,j\}.
\]
On \(\Gamma_Y\), exact \(cd\) intervals approach \(C\) and exact \(hg\) intervals approach \(X\) by [mixed pinning, §2](mixed-activation-pinning.md). The first give an actual \(cd\) arm, opposite to an arm carrying \(q\), by [dual sides, §1](three-shared-dual-sides.md) at \(C\). For the second set of intervals do not yet infer an arm. Translate by \(X,C\) respectively. As in the sign lemma §1, mixed pairs approach \(D\) as exact intervals on \(\Gamma_X,\Gamma_C\). High order there is impossible, since it would require only two shared with each of \(C,X\), missing both \(i,j\). Thus name the common tip and activations
\[
                   S(D)=ich,\quad C:ic,jd,\quad X:ih.
\]
In particular the label \(i\) is named before \(q\) is decided.

Use [the central-only test, §1](three-shared-active-entry.md) and [triple coverage](prepared-triple-rule.md). On \(\Gamma_X\) near \(Y,C\) we have \(c,d\) coverage, respectively by (R4) and because \(ih\) cannot occur at \(C\). On \(\Gamma_C\) near \(Y,X\) we have \(h,g\) coverage in the same manner. On \(\Gamma_D\) near \(C,X\) we have \(j,d\) and \(j,g\) coverage, respectively.

## 2. Actual arms and initially weaker statements

At \(Y\), \(c,d\) are on opposite closed sides of \(\Gamma_C\) by dual sides §2, hence on opposite actual arms on \(\Gamma_X\). Testing back against \(C\) yields the same split of \(c,d\) on \(\Gamma_X\) near \(C\), since they are confined near \(C\) to opposite closed radial sides relative to \(Y\). Write \(\tau=+\) for \(c\) inner near \(C\), \(-\) for outer. At \(C\) on \(\Gamma_D\), the direction disallowing \(d\) forces \(j\). These are precisely the original rows:
\[
\begin{array}{c|cc|cc|c}
 &Y:c\ (\Gamma_X)&Y:d\ (\Gamma_X)&C:c\ (\Gamma_X)&C:d\ (\Gamma_X)&C:j\ (\Gamma_D)\\\hline
 +&330&150&210&30&150\\
 -&150&330&30&210&330
\end{array}
\]

Near \(X\), both \(i,j\) lie on the same closed side relative to \(C\): inside for positive, outside for negative. Indeed \(j\) has the given actual comparison from \(C\); take a genuine \(i\) sector at the dual \(C\), where each strict comparison to \(X\) must agree with \(j\) by [mixed pinning, §3(2)](mixed-activation-pinning.md). Consequently the arm of \(\Gamma_Y\) at \(X\) toward 150 for positive or 330 for negative excludes both, leaving exact \(hg\) against \(Y\). Its \(h\) arm and the \(c\) arm on \(\Gamma_X\) at \(C\) point away from \(D\) for positive sign, toward it for negative. Thus on the same sector as in the sign lemma §2, strictly inside both disks about \(C,X\) at \(D\) for positive or outside both for negative, we have genuine \(i\). Near \(C,X\) this confines \(i\) inside \(D\) for positive, outside for negative. Side restrictions here include the circle.

At \(X\), the \(j\) restriction from \(C\) forces \(g\) on \(\Gamma_D\) toward 90 for positive, 270 for negative. On the opposite arm \(j\) occurs arbitrarily near \(X\), since \(g\) cannot pass against \(Y\). These \(j\) approaches alone exclude a true \(j\) arm at \(C\) pointing away from \(X\) for positive, toward it for negative, by nonstraddling. Hence the \(q\) arm on \(\Gamma_Y\) at \(C\) must be toward 90 for positive or 270 for negative: use that \(j\) test if \(q=j\), and the restriction from \(D\) if \(q=i\). Thus \(cd\) occurs exactly on the opposite arm, toward 270 for positive or 90 for negative.

At \(Y\), the true \(g\) arm at \(X\) confines \(g\) outside \(X\) for positive, inside for negative. Therefore \(h\) holds on \(\Gamma_C\) at \(Y\) toward 90 for positive, 270 for negative. On the opposite arm \(g\) occurs arbitrarily near \(Y\), since \(h\) cannot pass against \(X\). No claim about a true \(g\) arm there yet.

## 3. Positive sign is excluded

First, \(d\) is absent at \(E\) by the opposite strict comparisons of its two actual arms at \(C\) on \(\Gamma_X,\Gamma_Y\). Also \(E\) has at least one of \(h,g\) by [one-way saturation, §3](three-shared-dual-saturation.md) applied to the dual \(C\). If only one, it is low by the triangle test and has list \(icr,\ r\in\{h,g\}\), with \(q=i\) by that same lemma and the absence of \(d\). The arm calculation of the sign lemma §3 still forces \(r=h\). Indeed an exact \(cg\) interval near \(E\) on \(\Gamma_Y\) is impossible even with only cofinal \(g\) in the indicated direction. The true \(c\) arm at \(Y\) forces every \(g\) direction to have strict opposite sign on an interior radius of such an activation, contrary to these approaches (both projections have the same strict sign). For the one-arm test: at the arc the \(c\) comparison excludes \(c\) on one radial side, leaving genuine \(g\); translating genuine \(g\) points approaching the center by that radius forbids the wrong sign, and perturbing the radius makes the sign strict.

Suppose the sign were positive. The argument of [second ring, §1](three-shared-five-second-ring.md) excludes the low single \(E=ich\) without change except to use the actual \(h\) arm at \(X\) toward 150 instead of 210 for its strict comparison away from \(D\) (toward 210 is not required). For explicit scope: \(c,d\) absent at \(P=C+E\), \(d\) absent at \(Z=2C\), and the \(i,c,j\) exterior restrictions used there come from the \(C\) arms of §2. The \(g,j\) arms at \(P,Z\) use the complementary covers at \(D,E\); the \(h\) tests there use \(ij\) inactive at \(C\) and \(ic\) at \(D\) by the stated \(h\)-away comparison. The low \(jhg\) contradiction uses only those restrictions.

If \(E\) instead carries both \(h,g\), use [positive sign with an exterior double](three-shared-five-positive.md) with exactly two substitutions. The same \(h\) comparison from the 150 arm at \(X\) suffices for its \(ic\) test. For the \(cg\) veto use the one-arm test above instead of a true \(g\) arm at \(Y\). The \(i\) sector and saturation used there belong to the dual \(C\), not \(X\); all other inputs were just recovered. This again contradicts positive sign.

This establishes negative sign with the precise actual versus cofinal comparisons in §2. No reflected duality of \(X\) has been used.