# A projected switch excludes a missing arm at the five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the [one-dual sign test](three-shared-five-one-sign.md): one ordinary terminal sample, (T3),(R4), \(Y=0\) of order five, \(C=e_0,X=e_{60}\) mixed four-neighbors in degrees, \(C\) dual and \(X\) single. We have negative sign and
\[
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=zcdhg,\quad S(D)=ich,\quad
 D=C+X,\qquad \{z,q\}=\{i,j\}.
\]
On \(\Gamma_Y\) the exact pairs \(cd,hg\) occupy short arms from \(C,X\) toward 90,330 respectively. The \(c,d\) arms on \(\Gamma_X\) at \(Y\) point toward 150,330, and at \(C\) toward 30,210. The \(h,g\) coverage on \(\Gamma_C\) at \(Y\) has \(h\) toward 270 and so far only cofinal \(g\) toward 90. At \(X\) we have \(g\) toward 270 on \(\Gamma_D\).

**Claim.** There is an actual \(g\) arm at \(Y\) toward 90 on \(\Gamma_C\), and the reflections of all five entries of the negative row in the sign test are actual, by \(t\mapsto60-t\), \(c,d\leftrightarrow h,g\). We do **not** include the reflected \(q\) arm on \(\Gamma_Y\) at \(X\).

## 1. Two consequences of the sign test

Near \(Y\), \(c\) lies on the closed exterior of \(\Gamma_C\), and \(d\) in its closed disk. The third shared label \(z\) of \(Y,C\) has the side of \(d\) if \(z=i\), or that of \(c\) if \(z=j\), by [dual sides, §2](three-shared-dual-sides.md) for the activated pairs \(ic,jd\) at \(C\).

Near \(X\) we have \(c,d\) absent, \(h,g\) covering on \(\Gamma_C\), and \(h\) confined to the closed exterior of \(\Gamma_Y\) by the 270 arm at \(Y\). Thus \(g\) holds on \(\Gamma_C\) at \(X\) toward 210, and \(h\) occurs arbitrarily close on the 30 side since \(g\) cannot pass through against \(Y\).

For \(z=i\), choose a small \(\epsilon>0\) with \(e_\epsilon\) an interior \(cd\) activation radius at \(Y\). A short open sector about the perpendicular \(e_{90+\epsilon}\) at \(Y\) misses \(c,d\) by strict bracketing at two nearby radii and misses \(i\) by the exterior comparison. Only \(h,g\) remain, so the sector is monochromatic by local nonrobustness of the active \(hg\) and [robust connectedness](equal-four-1-contacts.md). It cannot be \(h\): that would give a true arm pointing toward \(X\), contrary to the \(h\) approaches at \(X\) on \(\Gamma_C\) toward 30, strictly exterior to \(Y\). Hence we have a genuine \(g\) sector pointing toward \(X\).

## 2. The projected switch for \(z=j\)

We show that on \(\Gamma_C\) sufficiently near \(Y\) toward 90 the pair \(hg\) cannot occur together.

Take interior activation radii \(n=e_\epsilon\) for \(cd\) and \(e_{60-\epsilon}\) for \(hg\) at \(Y\), for small \(\epsilon>0\). For any \(y\) sufficiently near \(Y\) on \(\Gamma_C\) carrying both \(h,g\), including \(Y\) itself, the segment
\[
                  y+t v,\qquad v=e_{330-\epsilon},\quad 0<t<\eta
\]
has singleton list \(d\), with uniform \(\eta>0\). Indeed \(v\) enters the disk of \(C\), barring \(c,j\) throughout for sufficiently small uniform bounds. And \(v\) is perpendicular to the \(hg\) radius. A fixed short closed interval around that radius translates from \(Y\) to \(y\) retaining exact \(hg\) by compactness, both labels compulsory against \(y\); the two endpoint radii give the uniform strict bracket excluding \(h,g\) on the segment.

If \(y\ne Y\), it cannot have \(c\). Otherwise \(y,Y\) both have \(c,d\). Their \(n\)-projections are different by [projection comparison, §2](five-cusp-projections.md). Since \(n\cdot v>0\), from the smaller projection step along \(v\) to the larger. This gives a singleton \(d\) point with the same projection as a \(c\) point, again impossible. The step tends to zero with \(y-Y\), so both comparisons are in their required neighborhoods.

Since \(hg\) stays active at \(y\), that point must be high: a bare pair is robust and a triple has complementary coverage by the [prepared triple rule](prepared-triple-rule.md). We have proved that any alleged such \(y\) has list \(jdhg\).

Now take \(x=X+y\) on \(\Gamma_D\) toward 90 from \(X\). There \(i\) is absent. Indeed translation of the exact \(cd\) arm at \(C\) by \(X\) gives exact \(ih\) on \(\Gamma_X\) at interior radii \(e_s\) for small \(s>0\), since \(c,d\) are barred by transversality and only \(i,h\) remain near \(D\). The true \(h\) arm at \(X\) toward 330 projects positively on such a radius, so by the one-arm test all full \(i\) directions have negative projection. The 90 tangent projects positively. Thus \(S(x)\subseteq jgh\).

The \(j,g\) cover of \(\Gamma_D\) forces both at \(x\): a sole one of them would pass through against the transverse witness \(y\). Exact \(jg\) would activate \(jg\) at \(y\), contrary to its \(hg\) activation and the matching rule. Exact \(jgh\) would require \(icd\) coverage of \(\Gamma_x\) near \(y\), forcing \(d\) through against \(C\). This proves the switch exclusion. The two closed traces covering the short 90 arm at \(Y\) are therefore disjoint there; the cofinal \(g\) gives \(g\) throughout.

## 3. Restoring actual arms

In either case a true \(g\) arm points from \(Y\) toward \(X\), confining \(g\) near \(X\) to the closed disk of \(Y\). Thus \(h\) is compulsory on \(\Gamma_C\) at \(X\) toward 30 and \(j\) on \(\Gamma_D\) at \(X\) toward 90. The 30 arm confines \(h\) near \(Y\) to the closed exterior of \(\Gamma_X\), hence the 90 arm there on \(\Gamma_C\) has \(g\) throughout also in the sector case. This proves the claim using ordinary terminality, not any rank-two prohibition.