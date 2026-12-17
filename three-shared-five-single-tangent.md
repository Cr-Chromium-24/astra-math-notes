# A tangent restriction and a shutdown of the second private activation

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one ordinary terminal sample and the hypotheses and conclusions of [the single-tip boundary](three-shared-five-single-boundary.md), including (T3),(R4). In degrees,
\[
 Y=0,\quad C=e_0,\quad X=e_{60},\quad E=e_{300},\quad F=e_{120},\quad
 D=C+X,\quad P=C+E,\quad G=-X.
\]
Here \(Y=icdhg,\ C=ijcd,\ X=ijhg,\ F=ijc\) in list notation. The four-sites \(C,X\) activate only \(cd,ij\), respectively. Both \(D,P\) carry \(cd\); \(E\) has exactly \(ihg,jhg\) or \(ijhg\). The [single-tip reduction](three-shared-five-single-tips.md) gives \(ic\) active at \(Y\), with exact intervals approaching \(F\), and \(hg\) active there with exact intervals approaching \(X,E\).

## 1. Tangency at the shared end

Neither \(i\) nor \(j\) has an actual arm at \(E\) entering the disk of \(C\), and if \(E=ijhg\), neither has such an arm at \(X\). For example if \(i\) did at \(E\), then near \(C\) the closed \(i\) support would lie in the closed disk of \(E\). On \(\Gamma_D\) near \(C\), at least one of \(i,j\) must occur: an open gap leaves just \(c,d\), both compulsory against \(D\), contradicting local nonrobustness at \(C\) by the [contact tools](three-shared-active-entry.md). But \(\Gamma_D\) is strictly exterior to the disk of \(E\) off \(C\) by external tangency. This forces \(j\) through against the transverse witness \(X\). For the stated assertion at \(X\) interchange \(X,E\), using \(\Gamma_P\) and that both letters are then witnessed by \(E\).

In particular for low \(E\), exact \(hg\) intervals approach \(E\) on \(\Gamma_Y\) from the increasing side. Otherwise the single extra label of \(E\) holds throughout that side, entering the disk of \(C\). The synchronized translations on these intervals give \(d\) on \(\Gamma_F\) approaching \(Y\) toward \(30\). Combined with the approach toward \(210\) in the boundary lemma, these put \(d\) approaches at \(Y\) on both strict sides relative to \(C\). Hence all of the \(d\) component through \(C\) must lie on \(\Gamma_Y\), by strict straddling.

## 2. Assuming \(cd\) active at \(Y\) when \(E\) retains \(i\)

We claim that this is impossible. The circles \(\Gamma_X,\Gamma_E\) are covered near \(Y\) by \(c,d\), by (R4) and the central-only test when their centers are high, or by [triple coverage](prepared-triple-rule.md) when \(E=ihg\). The [two-cover split](three-shared-split-projection.md) gives a single fixed letter on each short punctured side. On either circle opposite sides have different letters, by the transverse witness \(C\). The arms pointing toward \(C\) have the same letter by nonstraddling against \(C\).

This letter is \(c\): otherwise \(c\) has the arms toward \(150\) on \(\Gamma_X\) and \(210\) on \(\Gamma_E\). The former enters the disk of \(F\); the latter is strictly exterior by tangency, contradicting \(c\) at \(F\). Thus \(c\) has actual directions \(330,30\), and \(d\) has \(150,210\).

It follows that \(d\) is absent on the short arm of \(\Gamma_F\) at \(Y\) toward \(30\). Indeed, take an interior \(cd\) radius at \(Y\) not perpendicular to \(30\). The true \(c\) direction \(30\) forces the opposite strict projection sign for every limiting \(d\) direction, by the [one-arm test, §2](three-shared-five-private-tip.md). This already contradicts §1 for low \(E\).

## 3. The reflected high case

Suppose \(E=ijhg\). Reflect in the horizontal axis to apply the single-tip reduction with \(E\) replacing \(X\). Thus \(G=ijr\) for \(r=c\) or \(d\), with exact \(ir\) intervals on \(\Gamma_Y\) approaching \(G\). The letter cannot be \(d\): the \(d\) arm \(210\) points toward \(G\) while the \(150\) arm is strictly exterior to its disk by tangency. Hence \(r=c\).

By §2 and reflection, \(h,g\) cover on \(\Gamma_F\) toward \(30\) and \(\Gamma_G\) toward \(330\) at \(Y\), by triple coverage. They also cover on \(\Gamma_C\) near \(Y\) by (R4). Match the first half-arc to the \(90\) one of \(\Gamma_C\) via projection on an interior \(hg\) radius near \(X\); both projections point strictly forward. Match the second to the \(270\) one of \(\Gamma_C\) via an interior \(hg\) radius near \(E\). The two-cover proof on these half-arcs gives, after naming,
\[
                      h:30,90,\qquad g:330,270
\]
as actual arms at \(Y\), different letters by the transverse witness \(X\) on the \(\Gamma_C\) arms.

Thus on \(\Gamma_Y\) immediately above \(300\), \(h\) is absent, since its two arms have opposite strict projections. Immediately below \(60\), \(g\) is absent for the same reason. On neither of these short sides can \(j\) hold throughout, by §1. On the first side this forces exact \(ig\) intervals arbitrarily near \(E\); on the second it forces exact \(ih\) intervals arbitrarily near \(X\), since the remaining two letters in each gap of \(j\) both face \(Y\). Together with \(ic\) this gives three activations incident with \(i\) at an order-five site, impossible by the activated degree bound. This proves the claim.

## 4. The remaining low case

Finally let \(E=jhg\) and assume \(cd\) active at \(Y\). The pair \(ic\) is also active, so after deleting the active pair \(hg\) from the robust graph at \(Y\), the letter \(c\) is isolated among \(i,c,d\). By [active-pair deletion](active-pair-deletion.md), available in the ordinary terminal sample, \(c\) has a genuine open sector through \(Y\). Pick one true ray in it. Choose an interior \(cd\) activation radius not perpendicular to this ray or to \(30\). The one-arm test gives the opposite strict projection sign on every limiting \(d\) direction. This contradicts the two approaches in §1, with antipodal directions \(30,210\).

Thus **\(cd\) cannot activate at \(Y\)** in any of the single-tip cases. We have not concluded that \(cd\) is robust at \(Y\), nor excluded the triangle.
