# No mixed dual–dual triangle at a five-site without four-emitter entry

Working mathematical manuscript. Hand proof, not peer reviewed.

In one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md), high sites have at least four closed-support labels, and high edges join such sites at distance one. A four-site is dual if two pairs from its own list occur as exact lists on open intervals of its unit circle. Say two adjacent four-sites sharing just two letters are mixed at both ends if at each end every activated pair uses one shared letter and one private letter.

**Theorem.** Suppose all high edges share at most three letters. If a five-site and two adjacent dual four-sites mixed at both ends form a unit triangle, there is a high edge sharing three letters with entry **from an order-four end**. That is, exact intervals of a pair of its own labels on the four-site's circle approach the other endpoint. This assertion need not select an edge of the original triangle.

Assume the contrary, i.e. (T3),(R4) of [the sign lemma](three-shared-five-sign.md). We work in its coordinates \(Y=0,\ C=e_0,\ X=e_{60}\) and labels \(ijcd,ijhg\) at \(C,X\), in degrees, with \(D=C+X\) of list \(ich\). By [the second-ring test](three-shared-five-second-ring.md) and [the positive-sign exclusion](three-shared-five-positive.md), the sign is negative and, reflecting about the bisector if needed, \(E=C-X\) carries \(hg\). Set \(Z=2C,\ P=C+E,\ G=-X\) as there.

Apply [the exterior-double test](three-shared-five-double.md). We have
\[
                 S(Y)=jcdhg,\qquad S(E)=ichg,\qquad
                 jhg\subseteq S(Z).
\]
On \(\Gamma_Y\) at \(E\) both \(c,h\) hold in direction 210. On \(\Gamma_C\) at \(Z,P\) respectively there are \(g\) arms toward 90,210; \(P\) does not have exact list \(jdg\). These are the two list checks and the preceding arm calculation in §3 of that test. Also \(hg\) is nonrobust at \(E\), so **no activation at \(E\) can be mixed between \(ic\) and \(hg\)**: an activated \(h\) or \(g\) in such a pair would have robust degree at most one instead of the required two.

## 1. Both outer slots have \(jhg\)

On \(\Gamma_E\) at \(P\) toward 90, \(c,d\) are absent since this arm enters the disk of \(C\), whereas \(c,d\) are confined to its closed exterior near \(P\) by their arms at \(C\) on \(\Gamma_X\), opposite \(P\). The arm enters the disk of \(Z\) too, excluding \(g\) by the 90 arm at \(Z\). Of \(i,h,j\), the first two are central to \(E\) and cannot activate together there. Thus \(j\) is compulsory.

On \(\Gamma_C\) increasing at \(P\), \(g\) is absent for the same reason, and \(c\) is absent by the strict straddling in §1 of the exterior-double test. If \(P\) lacked \(h\), the central-only test would give approaching exact \(jd\). Hence \(P\) would have \(jdg\) and no other label by (R4) and the absence of \(h\), impossible. Thus \(P\) too has \(jhg\).

## 2. A second five-site

Here \(c\) is absent at \(Z\). Moreover \(Z\) cannot be \(ijhg\): on \(\Gamma_Z\) near \(D\) the sole possible exterior \(c\) cannot pass against \(C\), so \(ih\) activates at \(Z\). On \(\Gamma_Z\) at \(C\) this requires \(c,d\) coverage, since the only available central pair \(ij\) cannot activate. But \(d\) there is confined to the closed disk of \(Y\) by its 330 arm at \(Y\), and this circle is strictly exterior off \(C\). Thus \(c\) passes through against \(D\).

If \(P,Z\) are both high, two four-sites are forbidden by the three-shared triangle test of the sign lemma. If \(Z\) has five letters it is \(ijdhg\), so \(P\) must be \(jghc\), giving the same forbidden triangle at \(C,P,E\). If \(P\) has five letters, \(Z\) must be \(jdgh\) by the preceding exclusions. Hence \(P\) would be \(ijghc\), sharing all four labels of \(E\). These cases exhaust the high possibilities by (T3).

If \(P\) is low, it is \(jhg\) and \(\Gamma_P\) requires \(icd\) coverage near \(Z\). But \(c\) is absent, and \(i,d\) are confined to the closed exterior of \(\Gamma_C\) by their arms at \(C\) on \(\Gamma_Y\), opposite \(Z\). This is impossible. So \(Z=jhg\) and \(\Gamma_Z\) requires \(icd\) coverage near \(P\). At least two of these must occur at \(P\) by the transverse witness \(C\). One must be \(i\) since \(c,d\) are both barred on the side entering the disk of \(C\). The other cannot be \(c\), which would give all four labels of \(E\). Thus
\[
                              S(P)=ijdhg .
\]

## 3. The opposite slot

At \(E\) on \(\Gamma_P\) toward 90, the side entering the disk of \(Y\), \(c,g\) are absent by the actual 150,90 arms at \(Y\) pointing away from \(E\). Thus \(i,h\) both occur against \(P\). On the opposite arm toward 270, \(i,h\) are absent by the true 270 arms of \(i\) at \(C\) and of \(h\) at \(Y\) pointing toward \(E\). Thus \(c\) is compulsory since \(g\) alone is forbidden against \(P\).

Both \(c,h\) therefore have actual arms on \(\Gamma_P\) at \(E\), strictly exterior to the disk of \(G\) off \(E\) by antipodality. Yet both have the 210 arm at \(E\) pointing toward \(G\). Neither is present at \(G\). Also \(d\) is absent at \(G\) by [the second-ring test, §3](three-shared-five-second-ring.md): the 330 arm at \(Y\) on \(\Gamma_X\) versus the genuine rays at \(330-\epsilon\) uses only the sign table and the original \(hg\) activation near \(X\).

Thus \(S(G)\subseteq ijg\). On \(\Gamma_E\) near \(G\), the only possible central pair \(ig\) cannot activate at \(E\), as proved at the start. Therefore \(j\) passes through on this circle against \(Y\), the final contradiction.

The theorem assumes the two mixed dual neighbors; it does not assume that every triangle with a five-site is of this type or that such triangles exist.