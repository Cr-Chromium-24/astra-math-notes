# Two five-site tips: the shared activation cannot occur at both ends

Working mathematical manuscript. Hand proof, not peer reviewed.

Work in one [ordinary terminal sample](nonfull-edge-preparation.md), with closed-support lists. High means at least four labels. The unit circle centered at \(V\) is \(\Gamma_V\); a pair at \(V\) is active if it occurs as exact list throughout some relatively open interval of \(\Gamma_V\). Assume

* (T3) every unit edge between high sites shares at most three labels;
* (R4) no four-site has exact active-pair intervals on its circle arbitrarily near a three-shared high neighbor.

**Claim.** Suppose a unit edge of four-sites \(C,X\) has both common unit neighbors of order five. Then the shared pair cannot activate at both \(C,X\).

Use the [local rules and activation theorem](three-shared-active-entry.md), in particular the incompatibility of activation and robustness. A robust pair at a point has nondegenerate compact common continua arbitrarily close. The opening of [the sign lemma](three-shared-five-sign.md) excludes a high triangle containing a three-shared four–four edge.

## 1. Four actual splits, without assuming duality

Suppose the pair activates at both ends. In degrees take
\[
 Y=0,\quad C=e_0,\quad X=e_{60},\quad D=C+X,\quad E=C-X,\quad F=X-C.
\]
The tips \(Y,D\) have order five. By the triangle exclusion and (T3), after naming
\[
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=icdhg,\quad S(D)=zcdhg,\quad z\in\{i,j\}.
\]
At \(C\) only \(ij\) and possibly \(cd\) activate, at \(X\) only \(ij\) and possibly \(hg\).

On \(\Gamma_X\) near \(Y,D\) we have \(c,d\) coverage by (R4) and the central-only test. Likewise on \(\Gamma_C\) there is \(h,g\) coverage there. Projecting to the two transverse crossings near \(Y,D\) shows \(cd\) nonrobust at \(C\) and \(hg\) nonrobust at \(X\).

At \(C\) take an interior \(ij\) radius nonparallel to \(Y-C,D-C\). The two short open sectors perpendicular to this radius miss \(i,j\) by bracketing. Each has just \(c\) or just \(d\) throughout, since their coexistence here would require robustness by connectedness of the robust graph. The sectors have different letters by nonstraddling against \(Y\). Thus near each of \(Y,D\) the full supports of \(c,d\) are confined to opposite closed radial sides relative to \(C\). Their covering arcs on \(\Gamma_X\) split into actual opposite arms at both points. Testing those arms back at \(C\) confines \(c,d\) near \(C\) to opposite closed sides of **each** of \(\Gamma_Y,\Gamma_D\). Their two intersections are isolated, so no punctured-near point at \(C\) carries both. Nor can such a point retain both \(i,j\), since it would need at least four letters by activation at \(C\).

Consequently on each of \(\Gamma_Y,\Gamma_D\) at \(C\) the two sides use opposite letters of \(i,j\), one on each side: one is compulsory by the singleton test on \(c,d\), they cannot coexist off \(C\), and a through-letter would contradict \(X\). Also on \(\Gamma_X\) near \(C\) the letters \(c,d\) cover: a gap would force an exact \(ij\) interval there, impossible by local nonrobustness. Thus these too split into opposite actual arms against \(Y\). All these conclusions hold also upon reflection in the angle bisector, interchanging \(C,X\) and \(cd,hg\).

## 2. The two signs

Call the sign positive if \(i\) at \(C\) on \(\Gamma_Y\) has tangent 90, negative if 270. By the adjacent chord (or nonstraddling) one gets exactly this table at \(C\), after naming \(c\) as the companion of \(i\) on \(\Gamma_Y\). A companion is required against \(Y\), and only one is possible.
\[
\begin{array}{c|cc|cc|cc}
 &\Gamma_Y:i&\Gamma_Y:j&\Gamma_D:i&\Gamma_D:j&\Gamma_X:c&\Gamma_X:d\\ \hline
 +&90&270&150&330&30&210\\
 -&270&90&330&150&210&30
\end{array}
\]
Indeed the \(i\) directions at \(C\) must agree in strict sign toward \(X\), likewise the \(j\)'s. The \(c\) direction on \(\Gamma_X\) must agree with the \(ic\) arm in its strict sign toward \(D\). The table at \(X\) is the reflection \(t\mapsto60-t,\ c\leftrightarrow h,\ d\leftrightarrow g\) with **the same sign**: neighboring arms of \(\Gamma_Y\) force this by disjointness. Thus \(ic,ih\) are active at \(Y\). The induced arms at \(Y\) are
\[
\begin{array}{c|cc|cc}
 &\Gamma_X:c&\Gamma_X:d&\Gamma_C:h&\Gamma_C:g\\ \hline
 +&150&330&270&90\\
 -&330&150&90&270 .
\end{array}
\]
These follow from the \(\Gamma_X\) arms at \(C\) and their reflections.

## 3. Two further covered slots

We claim \(h,g\) cover on \(\Gamma_C\) near \(E\), and \(E\) retains both. Here \(E\) is the antipode of \(D\) about \(C\). Hence **\(j\) is absent at \(E\) for positive sign and \(i\) for negative**: the respective arm at \(C\) from \(\Gamma_Y\) toward 270 points into the disk of \(E\), whereas the actual arm of the same hue on \(\Gamma_D\) is strictly outside that disk off \(C\), even in the tangent direction.

If \(ij\) is the sole activation at \(C\), the claim follows by the central-only test and the transverse witness \(Y\) of \(h,g\). If \(C\) is dual, apply [one-way saturation, §3](three-shared-dual-saturation.md) on \(C,Y\). Its \(k,q\) are our \(i,j\) since \(cd\) is the other activation. At least one of \(h,g\) occurs at \(E\), and if just one occurred, both \(i,j\) would have to be present, impossible. Now \(E\) cannot have \(cd\) as well by (T3) against \(Y\); so neither activation can approach \(E\). This proves the claim. We have also its reflected form, \(c,d\) coverage on \(\Gamma_X\) near \(F\) with both present at \(F\).

## 4. Positive sign

The two \(h,g\) covers on \(\Gamma_C\) at \(X,E\) preclude robust \(hg\) at \(Y\); likewise \(cd\) is nonrobust at \(Y\). Since \(ih\) activates at \(Y\), the two required robust neighbors of \(h\) must therefore be \(c,d\). In particular \(ch\) is robust.

But the \(h,g\) cover at \(E\) forces \(h\) on the decreasing side of \(\Gamma_C\) there: the adjacent position at \(Y\) has \(g\) throughout the decreasing side. Its tangent 150 at \(E\) points toward \(Y\), so \(h\) near \(Y\) lies in the closed disk of \(E\). By reflection \(c\) near \(Y\) lies in the closed disk of \(F\). These disks have only \(Y\) in common, a contradiction.

## 5. Negative sign

Near \(Y\) the supports \(i,d\) lie outside the open disk of \(C\), by their actual 330 and 30 arms at \(C\). **\(E\) cannot carry \(c\).** Otherwise it retains \(chg\), lacks \(i\), and by (T3) against \(Y\) cannot have \(d\). With exact \(chg\), [triple coverage](prepared-triple-rule.md) forces \(i,d\) coverage on \(\Gamma_E\) at \(Y\). With \(jchg\), (R4) forces the same. This is impossible in direction 30 entering the disk of \(C\).

On \(\Gamma_Y\) at \(E\) toward 30 the letters \(j,d\) are also absent: the actual 90 and 30 arms at \(C\) point strictly away from \(E\), whereas the tested arm enters the disk of \(C\). Thus on this increasing arm \(hg\) holds exactly against \(Y\). By reflection \(cd\) holds exactly on the decreasing arm at \(F\).

Take interior radii \(m=e_{300+\epsilon}\) of the \(hg\) arm and \(n=e_{120-\delta}\) of the \(cd\) arm, for small positive \(\epsilon,\delta\). A short segment at \(Y\) toward \(30-\delta\), perpendicular to \(n\), misses \(c,d\) by straddling against bracketing points of the arm. It enters the disk of \(C\), barring \(i\); it enters the disk of \(X\), barring \(g\) by the reflected \(d\) restriction. Hence \(h\) is compulsory throughout the segment. This segment points strictly toward \(m\), since its projection is \(\cos(270+\epsilon+\delta)>0\) in degrees. But the actual \(h\) arm at \(Y\) toward 90 points strictly away from \(m\), contradicting nonstraddling. This excludes the second sign and proves the claim.