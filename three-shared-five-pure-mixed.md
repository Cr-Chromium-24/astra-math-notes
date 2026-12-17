# A five-site cannot flank a pure–mixed edge without four-site entry

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Lists record closed supports, high means at least four labels, and an edge joins unit neighbors. A pair of the center's labels is active if some open interval of its unit circle has exactly that pair as list. Assume

* (T3) each high edge shares at most three labels;
* (R4) no four-site on a three-shared high edge has exact active-pair intervals on its circle arbitrarily near the opposite end.

We use [the four-site rules](three-shared-active-entry.md) and the [opening triangle observation](three-shared-five-sign.md): there is no high triangle containing a three-shared four–four edge. No other sign-lemma conclusion is needed.

**Claim.** Let a five-site \(Y\) have adjacent four-site neighbors \(C,X\). It is impossible that \(X\) has a mixed activation (one label shared by \(C,X\) and one private) but \(C\) has none.

## 1. The pure end is dual

The triangle observation forces the shared pair to have size two. Up to isometry and naming, in degrees,
\[
 Y=0,\quad C=e_0,\quad X=e_{60},\quad D=C+X,\qquad
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=icdhg.
\]
Indeed the omitted letter of \(Y\) must be common to \(C,X\). By matching, \(X\) cannot activate either \(ij\) or \(hg\). By four-site activation, \(C\) activates at least one of \(ij,cd\).

If \(D\) is high, it has both \(cd,hg\) and lacks one or both of \(ij\) by the same counting. If low, it cannot have both \(h,g\). A bare \(hg\) would activate at \(X\); a third \(i\) or \(j\) forces the other through at \(X\) on \(\Gamma_D\) against \(C\) by [triple coverage](prepared-triple-rule.md); a third \(c\) or \(d\) must pass through \(D\) on \(\Gamma_X\) against \(C\) since \(hg\) cannot activate at \(X\). Consequently if low, \(D\) retains some active pair of \(C\): at most one exterior of \(C\) is possible, it cannot pass through \(D\) on \(\Gamma_C\) against \(X\), and central-only gaps force active pairs. This cannot be \(ij\): with no exterior the pair would pass through against \(X\), and a third \(h\) or \(g\) would force the other through at \(X\) on \(\Gamma_D\) against \(Y\). Thus a low \(D\) has \(cd\) and at most one exterior.

If \(C\) activated only \(ij\), then \(D\) would be high. On \(\Gamma_C\) near both \(Y,D\) we would have \(h,g\) coverage since neither point contains \(ij\). Projection to these two transverse crossings precludes robust \(hg\) at \(X\), contrary to its mixed activation. If \(C\) activated only \(cd\), use [the local single-private rule, §1](three-shared-five-single-end.md) (its proof is independent of any switch). Explicitly \(Y,D\) both have \(cd\), so both their circles near \(C\) are covered by \(i,j\) by local nonrobustness of \(cd\) at \(C\). Project exact \(ij\) continua approaching \(X\) to these two crossings near \(C\); the constant projections agree, necessarily \(C\), making \(ij\) active there. Thus \(C\) is dual.

By [dual sides, §§1–2](three-shared-dual-sides.md) we may name \(c,d\) so that \(ic\) holds on one actual arm of \(\Gamma_Y\) at \(C\), while near \(Y\) the full supports of \(i,d\) lie on one closed side of \(\Gamma_C\) and that of \(c\) on the other. The arm can have either orientation. In particular
\[
  \text{no punctured-near point at }Y\text{ retains }ic.
\]
Indeed such a point would lie on \(\Gamma_C\). The actual \(ic\) arm just obtained projects strictly toward or strictly away from this point, since only the two horizontal unit positions from \(C\) give a perpendicular. Thus near this point both hues are confined to the **same** closed side of \(\Gamma_C\). One would be locally supported only on the circle, impossible for the closure of an open hue.

## 2. Projecting the private contacts

There is no open interval carrying \(hg\) on \(\Gamma_Y\) sufficiently near \(X\), even with possible extra letters. For such radii \(u\), shrink to avoid the finitely many parallel directions in the following translations. At \(C+u\), transversality excludes \(hg\); near \(D\), the central-only test at \(C\) therefore gives exact \(cd\) subintervals, since \(D\) lacks at least one of \(i,j\). At \(X+u\), transversality against \(u,C+u\) excludes \(h,g,c,d\), forcing exact \(ij\) against \(X\), impossible.

But there are exact \(hg\) continua approaching \(X\), by [mixed pinning, §1](mixed-activation-pinning.md). On \(\Gamma_C\) near \(Y\), the letters \(h,g\) cover by (R4). For each sufficiently close continuum \(L\), project its points to the crossings of their unit circles with \(\Gamma_C\) near \(Y\). The projection is constant by the covering and strict transverse straddling, as in mixed pinning §2. Denote its value by \(Y'\). Then \(L\) gives an exact \(hg\) arc on \(\Gamma_{Y'}\), so \(Y'\ne Y\) by the preceding paragraph, and \(Y'\to Y\). Both \(h,g\) must hold at \(Y'\): a sole one would pass through on \(\Gamma_C\) against a transverse witness in \(L\). Thus \(hg\) activates there and \(Y'\) is high.

In fact \(Y'\) has \(c\). Choose an interior radius of the exact \(hg\) arc just obtained, near \(e_{60}\). Two bracketing points exclude both \(h,g\) along short segments from \(Y'\) perpendicular to this radius. The segments cross \(\Gamma_C\) transversely at \(Y'\); the one entering the side disallowing \(i,d\) leaves only \(c\), since \(j\) is absent near \(Y\). Closedness proves the assertion. By §1, \(i\) is absent at \(Y'\), whence
\[
                          S(Y')=cdhg .
\]

## 3. The shifted corner and the fixed-radius contradiction

Let \(X'\) be the common unit neighbor of \(C,Y'\) near \(X\). Then \(X'\) cannot retain both \(i,j\). Indeed take \(u\) on the open interval coming from \(Y'+u\in L\); here \(u\) is near \(e_{60}\). As before \(C+u\) has exact \(cd\) on subintervals since \(D\) lacks \(ij\). Thus \(X'+u\) excludes all of \(h,g,c,d\) after avoiding parallel directions. If \(X'\) retained \(ij\), these intervals would activate \(ij\) there, making \(X'\) high. Sufficiently near \(X\) that requires its very same list and its persisting mixed activation, contrary to matching.

Since \(S(X')\subseteq ijhg\), on \(\Gamma_{Y'}\) near \(X'\) there are now exact \(hg\) intervals **arbitrarily close to \(X'\)**. Indeed at most one of \(i,j\) is present and it cannot pass against \(C\). This step does not infer that \(L\) itself reaches \(X'\).

Fix an interior direction \(b\) of an \(ij\) activation at \(C\), chosen nonparallel to \(X'-C,X'-Y'\) and \(C-Y'\). Its short interval translates to exact \(cd\) subintervals on \(\Gamma_{Y'}\): it excludes \(i,j\) there, and \(hg\) on the translated interval is impossible by [the simultaneous private-pair test, §2](three-shared-five-single-switch.md) on the edge \(C,Y'\). That test uses only (T3),(R4) and the indicated private pairs, with all four-site emitters; alternatively the same local substitution in [private translation](two-shared-private-pairs.md) works. Choose \(b\) interior to both corresponding intervals. By transverse straddling, \(X'+b\) and an entire neighborhood lack \(i,j,c,d\), tested against the arcs at \(C+b,Y'+b\). Now take an interior \(hg\) point \(Q\) on \(\Gamma_{Y'}\) sufficiently near \(X'\). The point \(Q+b\) additionally lacks \(h,g\) by transversality at \(Q\), impossible.

This excludes the claimed triangle without using a global two-shared classification or the absence of entries from a five-site.