# The low opposite neighbor is forced to use the missing letter

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the assumptions and conclusions of [the tangent restriction](three-shared-five-single-tangent.md), including ordinary terminality, (T3),(R4). Thus
\[
 Y=0,\ C=e_0,\ X=e_{60},\ E=e_{300},\ F=e_{120},\ B=-C
\]
in degrees have \(Y=icdhg,\ C=ijcd,\ X=ijhg,\ F=ijc\) in list notation. Only \(cd\) activates at \(C\), only \(ij\) at \(X\); at \(Y\) the pairs \(ic,hg\) activate but \(cd\) does not. We prove
\[
                              S(E)=jhg\quad\hbox{or}\quad ijhg .
\]
Here \(j\) is the sole label absent at \(Y\). The displaced-double lemma is not needed for this argument.

## 1. Activation restrictions

If \(E\) is low, neither \(dh\) nor \(dg\) activates at \(Y\). For instance if \(dh\) did, deleting the active pair \(ic\) from the robust graph leaves \(h\) isolated among \(d,h,g\), since \(hg\) is active too. By [active-pair deletion](active-pair-deletion.md), \(h\) has a genuine sector. Choose an interior \(dh\) radius not perpendicular to a true ray in this sector or to \(30\). The [one-arm test](three-shared-five-private-tip.md) forces the opposite strict projection sign on every limiting \(d\) direction, contradicting \(30,210\) in the tangent restriction. This works also for \(dg\).

Put \(T_k=e_{60k+s},\ A_k=C+T_k,\ Z_k=X+T_k\) for small nonzero \(s\). Generic parameters mean these lists are all locally constant on their respective rows, a dense open condition. Consecutive lists on each row are disjoint; lists in a column are pairwise disjoint by transversality away from the zero offset. At \(A_2,A_3,A_4\) near \(X,Y,E\) the letters \(h,g\) cover by the [single-tip reduction](three-shared-five-single-tips.md), so at generic parameters one of the two is present at each, alternating.

Suppose \(E=ihg\). At generic parameters with \(T_2=ic\), which occur arbitrarily near zero, the opposite \(T_5\) cannot have both \(h,g\) by [opposite bracketing](three-shared-five-single-boundary.md). Since its list is confined to \(ihg\) and a singleton would face \(Y\), it has \(i\) and one of \(h,g\). Thus \(Y\) also activates, say, \(ih\). Then \(ch\) cannot activate by the active degree bound two; \(cg\) would make the active four-cycle \(ic, cg, gh, hi\), forbidden by [reciprocal heights](five-cusp-projections.md).

## 2. Three slots

There are generic parameters with \(Z_3=ij\) arbitrarily near zero by the single-tip reduction at \(F\). Then \(T_3\) has at most \(cd\) and a single letter \(r\) of \(h,g\), by the choice at \(A_3\). It must have the whole triple \(cdr\), since every one of its pairs was ruled out as an activation and all three letters face \(Y\). Along a subsequence fix \(r\); thus \(B\) has \(cdr\) and no further letter of \(Y\) by (T3).

Take now a sufficiently close generic parameter with \(T_2=ic\). The adjacent \(T_3\) must have \(j\): else it would be confined to \(dr\), whose activation has been excluded. Consequently \(Z_3\) has \(c\), since it lies near \(F=ijc\), lacks \(j\), and cannot have just \(i\) against \(X\). At \(Z_4\) near \(Y\), \(c,d\) cover by (R4) and the central-only test at \(X\), so \(d\) holds. Hence \(T_4\) cannot have \(j,d\) or one of \(h,g\), by \(T_3,Z_4,A_4\) respectively. Without \(i\) this leaves \(c\) and at most one of \(h,g\), again impossible by §1. Therefore \(T_4\) has \(i\) against the adjacent \(T_5\) which also has \(i\). This excludes \(E=ihg\) as claimed.
