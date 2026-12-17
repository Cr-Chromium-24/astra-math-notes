# Two dual mixed neighbors of a five-site need an additional double

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the five-site sign lemma](three-shared-five-sign.md) in one ordinary terminal sample with (T3),(R4): high edges share at most three labels, and there is no entry from a four-site on a three-shared high edge. Thus \(Y=0\) is a five-site and \(C=e_0,\ X=e_{60}\) are dual four-sites each mixed on their mutual edge, in degrees. In the sign lemma's naming, \(S(C)=ijcd,\ S(X)=ijhg,\ D=C+X\) has \(ich\), and \(E=C-X,\ F=X-C\). We use subscripts \(s\) for increasing angular offsets: e.g. \(E_s=e_{300+s}\) on \(\Gamma_Y\). An arm in a direction refers to an actual one-sided arc, not just a projected approach.

**Theorem.** At least one of \(E,F\) carries the complete exterior pair for its adjacent four-site: \(hg\) at \(E\) or \(cd\) at \(F\).

If \(E\) does not carry \(hg\), it is a low single. Indeed by [one-way saturation, §3](three-shared-dual-saturation.md) at least one occurs. If high, \(E\) has order four by (T3) on its edge to \(Y\), and would share at least three with \(C\), a forbidden three-shared four–four triangle edge by the sign lemma. Likewise at \(F\).

We analyze a low single \(E\), so \(S(E)=ich,\ S(Y)=jcdhg\). Set
\[
              Z=2C,\qquad P=C+E,\qquad G=-X,\qquad B=-C .
\]
Thus \(Z,P\) are adjacent slots on \(\Gamma_C\) at 0 and 300 degrees, and \(G,B\) are adjacent on \(\Gamma_Y\). Also \(D,Z\) are adjacent, as are \(E,P\). The arcs on \(\Gamma_D,\Gamma_E\) are covered by \(j,d,g\) by [complementary coverage](prepared-triple-rule.md). Use the sign table and actual arms of the sign lemma throughout.

## 1. Positive sign is impossible at a low single

Let \(\tau=+\). At \(C\) the \(cd\) arm on \(\Gamma_Y\) has direction 270 and \(i\) holds in direction 90. Its \(c,d\) arms on \(\Gamma_X\) are respectively 210,30, and \(j\) holds at 150. Both \(c,d\) are absent at \(P\): the 270 arm enters its disk but the two \(\Gamma_X\) arms are strictly exterior off \(C\), since \(X,P\) are antipodes about \(C\). Also \(d\) is absent at \(Z\) by its 30 arm versus the \(\Gamma_Y\) arm exterior to \(Z\). Near \(Z\), \(i,c\) are both on the closed exterior of \(\Gamma_C\) by their \(\Gamma_Y\) arms. Near both \(P,Z\), \(j\) is on the closed exterior of \(\Gamma_C\) by the 150 arm.

On \(\Gamma_D\) at \(Z\), tangent 210 enters the disk of \(C\), forcing \(g\); on \(\Gamma_E\) at \(P\) tangent 90 likewise forces \(g\). These arms point toward each other’s base, so at the opposite tangents 30 at \(Z\) and 270 at \(P\), which point away from the other base, \(g\) is barred and \(j\) forced.

On \(\Gamma_C\) at \(P\) the decreasing side (210) exits the disk of \(Z\), so loses \(g\), and hence requires \(h\): otherwise the available \(ij\) would activate at \(C\) on a gap, contrary to its matching. Similarly at \(Z\) the increasing side (90) loses \(g\) by exiting the disk of \(P\). The adjacent increasing side of \(\Gamma_C\) at \(D\) has exact \(ic\): it enters the disk of \(X\) where \(h\) is barred by the 210 arm of \(h\) at \(X\), pointing away from \(D\). The corresponding side at \(Z\) therefore lacks \(i,c\) by transverse comparison and forces \(h\) against \(C\). Both \(P,Z\) retain \(jhg\).

They cannot both be high. Both lists lie in \(ijchg\), so that would require two four-sites sharing three on a triangle. If \(Z\) is low it has exactly \(jhg\), forcing an \(icd\) cover on \(\Gamma_Z\) near \(P\), impossible since there only \(i\) among these can occur and it cannot pass against \(C\). If \(P\) is low the same cover is needed on \(\Gamma_P\) near \(Z\), impossible since \(d\) is absent and \(i,c\) are both excluded on the side entering the disk of \(C\). This proves the assertion.

## 2. Negative sign forces a new five-site

Take \(\tau=-\). At \(C\) the \(cd\) arm on \(\Gamma_Y\) has direction 90, and \(i\) holds there in direction 270. The \(c,d\) arms on \(\Gamma_X\) at \(C\) are 30,210, and \(j\) holds at 330. At \(Y\) the \(c,d\) arms on \(\Gamma_X\) are 150,330 and the \(h,g\) arms on \(\Gamma_C\) are 270,90. At \(E\) on \(\Gamma_Y\) we have \(ch\) in direction 210.

First \(c\) is absent at both \(Z,P\). For \(Z\) use \(c\) at \(C\) in direction 30 versus its actual arm on \(\Gamma_Y\) strictly exterior to \(Z\). For \(P\) use \(\Gamma_P\) at \(E\) toward 270. Near \(E\), \(i\) lies in the closed disk of \(C\) by its 270 arm at \(C\), and \(h\) in the closed disk of \(Y\) by its 270 arm at \(Y\). This test exits both, leaving singleton \(c\), so \(P\) cannot have \(c\).

We next obtain \(g\) on \(\Gamma_C\) at \(Z\) toward 90 and at \(P\) toward 210.

* For \(s>0\) small, \(C+e_s\) lacks \(c,d\) by the arc at \(C_s\) on \(\Gamma_Y\). It lacks \(h\) by the neighboring arc at \(C+e_{60+s}\): at \(D\) on \(\Gamma_C\) this side enters the disk of \(X\), so \(i\) is absent by its 150 arm at \(X\) pointing away from \(D\), and \(h\) is compulsory against \(C\). The remaining \(ijg\) require \(g\) throughout, since \(ij\) cannot activate.
* For \(s<0\) small, \(C+e_{300+s}\) lacks \(c,h\) by the \(ch\) arc at \(E_s\). It lacks \(d\) since the \(d\) arms at \(C\) in directions 210 and 90 strictly straddle against this bearing. Again \(g\) is compulsory.

These two \(g\) arms point away from each other’s base. On \(\Gamma_D\) at \(Z\) toward 210, and on \(\Gamma_E\) at \(P\) toward 90, this excludes \(g\) (each enters the opposite disk). Also \(d\) is excluded: both arms enter the disk of \(C\), whereas \(d\) is confined near both sites to the closed exterior of \(\Gamma_C\) by the true \(d\) arms at \(C\) on \(\Gamma_Y,\Gamma_X\), strictly exterior to \(Z,P\) respectively. Therefore both sites retain \(j,g\).

Neither site can lack \(h\). If it did, on \(\Gamma_C\) there toward the other site, \(g\) is absent as well by the preceding signs. Since \(c\) is absent, the central-only test forces approaching exact \(jd\) intervals. A high limit would share at least \(jd\) with \(C\), hence exactly these two by (R4). With \(h\) absent this is impossible, so the site's exact list is \(jdg\).

Here is the direct contradiction to this last list. Use either of the rows
\[
\begin{array}{c|ccc}
\text{alleged }jdg\text{ site }L & T & V & W=2T-V\\\hline
 Z&D& X&D+C\\
 P&E& Y&2E
\end{array}
\]
In both rows \(T\) has \(ich\), and \(W\) is unit from \(T,L\), with the two circles crossing transversely. Near \(T\), \(h\) is confined to the closed disk of \(V\), by its 30 arm at \(X\) toward \(D\) or its 270 arm at \(Y\) toward \(E\). Near \(T\), \(i,c\) are on opposite closed sides of \(\Gamma_C\), by the strict opposite comparisons of their arms at \(C\) to \(T\) (270 for \(i\), 30 for \(c\)). Thus \(\Gamma_W\) at \(T\), strictly exterior to the disk of \(V\) off \(T\) and transverse to \(\Gamma_C\), carries singleton \(i\) on one side and singleton \(c\) on the other. Hence \(W\) has neither. But \(\Gamma_L\) needs \(ich\) coverage at \(W\), forcing \(h\) through against \(T\). This proves the contradiction without a pole count.

Both sites therefore retain \(jhg\) and lie in \(ijdhg\). They cannot both be high by the same four–four triangle test. A low site has exactly \(jhg\); on its circle the other must retain both \(i,d\), since complementary \(icd\) coverage requires at least two against \(C\). The low site cannot be \(P\): near \(Z\) both \(i,d\) are exterior to the disk of \(C\), by their actual arms on \(\Gamma_Y\) at \(C\) (closed exterior suffices). We have proved
\[
                         S(Z)=jhg,\qquad S(P)=ijdhg .
\]

## 3. Two low singles are impossible

At \(E\) on \(\Gamma_P\) toward 90, \(c\) is absent since this enters the disk of \(Y\), whereas the 150 arm of \(c\) at \(Y\) points away from \(E\). Thus \(i,h\) both hold, against \(P\). On \(\Gamma_C\) at \(E\) toward 330, \(h\) is absent by the 270 arm at \(Y\) pointing toward \(E\), so \(i,c\) both hold. Recall the \(ch\) arm at \(E\) toward 210 on \(\Gamma_Y\).

At \(G=E-C=-X\), the 330 and 210 arms of \(c\) at \(E\) strictly straddle. The \(h\) arm in direction 210 enters the disk of \(G\), while the \(h\) arm on \(\Gamma_P\) is strictly exterior to it, since \(G,P\) are antipodes about \(E\). Finally \(d\) is absent at \(G\): its arm at \(Y\) on \(\Gamma_X\) is strictly exterior to the disk of \(G\), but \(d\) has genuine rays at \(Y\) toward \(330-\epsilon\) for small \(\epsilon>0\), pointing into that disk. Indeed the activation \(hg\) at radius \(e_{60-\epsilon}\) excludes \(h,g\) from a short tangent sector there at \(Y\) by bracketing, and \(c,j\) are barred toward \(330-\epsilon\) by their arms at \(C\) (30,330) pointing away from \(Y\). Consequently
\[
                              S(G)\subseteq ijg.
\]

If \(F\) too is a low single, reflect the whole argument by \(t\mapsto60-t\), interchanging \(C,X\), \(c,h\) and \(d,g\). The common sign is still negative; thus \(S(B)\subseteq ijd\). At \(G\), complementary coverage of \(\Gamma_E\) forces both \(j,g\) against \(Y\): with only one it would pass through. Similarly at \(B\) both \(j,d\) are present using \(\Gamma_F\). A bare \(jg\) or \(jd\) would hold through on \(\Gamma_Y\) against the neighbor's \(j\). So \(G=ijg,\ B=ijd\) in list notation. But then \(\Gamma_G\) has \(cdh\) coverage near \(B\), forcing \(d\) through against \(Y\). This proves the theorem.

Only the indicated dual mixed triangle is tested here. Neither a general five-site passage rule nor absence of five-site triangles is assumed.