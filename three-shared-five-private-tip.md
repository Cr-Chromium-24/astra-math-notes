# Two five-site tips: the private-only end

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the two-tip notation](three-shared-five-both-tips.md), including one ordinary terminal sample, (T3) and (R4). Thus no high edge shares four letters, and in every three-shared high edge no order-four end has exact active-pair intervals on its circle approaching the other end. The coordinates and lists are
\[
 Y=0,\ C=e_0,\ X=e_{60},\ D=C+X,\qquad
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=icdhg,\quad S(D)=zcdhg,
 \qquad z\in\{i,j\}
\]
in degrees.

**Claim.** It is impossible that \(C\) activates its private pair \(cd\) and \(X\) activates the shared pair \(ij\). In particular this excludes the pure case not already treated by the two-tip argument.

## 1. The arms at both ends

By (R4) and the [local rules](three-shared-active-entry.md), \(c,d\) cover near \(Y,D\) on \(\Gamma_X\), and \(h,g\) cover there on \(\Gamma_C\). The latter gives nonrobustness of \(hg\) at \(X\) by projection to the two transverse crossings. Apply the sector argument of the two-tip proof §1 only **at \(X\)**. For clarity, perpendicular to an interior \(ij\) activation radius at \(X\) nonparallel to the two tip directions, the two sectors have genuine opposite \(h,g\) by local nonrobustness and nonstraddling. Near each tip \(h,g\) are therefore on opposite closed sides relative to \(X\), giving opposite actual arms on \(\Gamma_C\) there. Those arms confine \(h,g\) near \(X\) to the opposite closed sides of both \(\Gamma_Y,\Gamma_D\). No sufficiently near punctured point at \(X\) has both, so none can retain the active \(ij\) either. Hence on \(\Gamma_Y,\Gamma_D\) at \(X\), the letters \(i,j\) split into actual opposite arms by the singleton test on \(h,g\) and the transverse witness \(C\).

Near \(C\) on each of those same circles at least one of \(i,j\) occurs: a gap would force both \(c,d\) throughout against the center, impossible by local nonrobustness of \(cd\) at \(C\). By the adjacent chord comparison with \(X\), the two letters thus split into actual opposite arms at \(C\) as well. We have not assumed the absence of punctured \(ij\) points near \(C\) in the plane.

Write \(\sigma=+\) if the actual \(i\) arms at \(C\) point toward \(X\), negative otherwise. The two arms must agree, and their counterparts at \(X\) have the same sign toward \(C\). Thus for positive sign they have respective bearings
\[
                 C:\ 90,150,\qquad X:\ 330,270
\]
on \(\Gamma_Y,\Gamma_D\), and for negative sign add 180 to all four. The \(j\) arms are antipodal. If the two tips omit different shared letters, we can assume positive sign: interchange the tips by reflection across \(CX\) and interchange \(i,j\) if needed. The sign is defined by the direction toward the opposite four-site, so this combined change reverses it.

On \(\Gamma_Y\) the \(i\) arm at \(C\) has an actual companion \(c\) after naming. Indeed \(i\) cannot be a singleton against \(Y\), \(j\) is absent, and retaining both \(c,d\) would require high order by persistence of the activation. Likewise the \(z\) arm at \(C\) on \(\Gamma_D\) has a fixed companion in \(c,d\).

## 2. The two projective intervals

Take a nonparallel interior radius of an exact \(cd\) interval of \(C\), chosen so its translated interval at \(X\) is exactly \(ij\). This is possible: \(c,d\) are excluded there by transversality; on the resulting central-only interval, any other active pair at \(X\) must be \(hg\) by matching and is barred by the [simultaneous private-pair test, §2](three-shared-five-single-switch.md). Only the local test for two-shared edges using (T3),(R4) is needed.

Lift the radius up to antipodes to \(n=e_\theta,\ 0<\theta<180\), avoiding the finitely many tangent directions in the arm table. The two actual \(i\) arms at \(X\) must have the same sign of projection on \(n\), so
\[
                                  60<\theta<180.
\]
At \(C\), all full directions of \(d\) have sign strictly opposite to the actual \(c\) arm on \(n\) by the one-arm test: the \(c\) component through \(C\) supplies a strict comparison, leaving genuine \(d\) on the other open side of a shorter exact arc. Translating genuine \(d\) points from near \(C\) excludes that sign in their projections; perturb the interior radius to get strictness for limiting directions. For the full sign of \(c\), use also the full sign of \(d\) **if \(d\) is attached**. In the applications below only the opposite strict sign for \(d\) and signs of actual \(c\) arms are needed until attachment of \(d\) is given.

If \(z=i\), the companion on \(\Gamma_D\) must therefore be \(c\) again: its tangent has the same strict sign as the \(c\) arm on \(\Gamma_Y\) on every such \(n\). If \(z=j\) the companion must be \(d\), by the opposite sign to that actual \(c\) arm.

## 3. Excluding the two possibilities

Use the following return comparison at either tip. If an actual \(c\) arm at \(C\) points toward that tip, \(c\) near it is confined inside the closed disk of \(C\). The exterior side of \(\Gamma_X\) there forces \(d\) by the covering in §1, hence \(d\) near \(C\) lies outside the open disk of the tip. If the arm points away, reverse the restrictions. The comparison works also with \(c,d\) interchanged.

For \(z=i\), the two \(c\) arms at \(C\) point toward the opposite tips for positive sign, away for negative. Thus the full \(d\) support near \(C\) is exterior to both tips for positive sign, interior to both for negative, allowing boundaries. Meanwhile the full \(i\) support near \(C\) is on the opposite type of side relative to \(X\), by the actual \(i\) arm at \(X\). No unit limiting direction can satisfy all three weak signs, since
\[
                     X-C=(Y-C)+(D-C)
\]
and the two summands are independent. But \(id\) is robust at \(C\): \(d\) has activated degree at least two in the robust graph and \(cd\) is missing. This gives a common limiting direction, impossible.

For \(z=j\) take positive sign as in §1. The \(c\) arm toward 90 points toward \(D\), the \(d\) arm toward 330 points away from \(Y\). Now both are attached, so their full signs on \(n\) are strictly positive and negative respectively. The return comparisons put \(d\) exterior to \(D\), \(c\) interior to \(Y\), allowing boundaries. And \(i,j\) lie on opposite sides relative to \(X\), respectively interior and exterior, by their arms at \(X\).

The robust \(id\) edge at \(C\) gives a unit limiting direction in the intersection of the closed inner semicircle toward \(X\) (bearing 120) and outer semicircle away from \(D\) (bearing 60), namely \([150,210]\). To project strictly negatively on \(n\) requires \(\theta<120\). The robust \(jc\) edge likewise gives a unit direction in \([210,270]\), exterior to \(X\) and interior to \(Y\). To project strictly positively on \(n\) requires \(\theta>120\). This is the other contradiction.

Thus the indicated activations are impossible. In particular two five-site tips are impossible for a pure–pure edge: if one end activates its private pair, translation gives the shared activation at the opposite pure end by §2's local argument; otherwise both activate the shared pair by four-site activation, the case of the preceding two-tip proof.