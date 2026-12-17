# Four excluded activations at the five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the hypotheses and conclusions of [the missing-letter test](three-shared-five-single-missing.md), in the same ordinary terminal sample with (T3),(R4). In degrees write
\[
   Y=0,\ C=e_0,\ X=e_{60},\ E=e_{300},\ F=e_{120},\ G=e_{240}.
\]
In list notation \(Y=icdhg,\ C=ijcd,\ X=ijhg,\ E=jhg\) or \(ijhg,\ F=ijc\). At \(C,X\) the only activations are \(cd,ij\) respectively. At \(Y\) we have \(ic,hg\) active, but not \(cd\). All letters record closed supports.

**Claim.** The pairs \(id,dh,dg\) cannot activate at \(Y\) either. If \(E\) is high then \(G=ijc\). Exact \(ic\) intervals on \(\Gamma_Y\) approach \(C\), as well as \(F\) and, for high \(E\), also \(G\).

## 1. Ruling out \(id\)

For low \(E\) we already have both \(30,210\) as limiting \(d\) directions at \(Y\) by [the tangent restriction, §1](three-shared-five-single-tangent.md). For high \(E\), if \(id\) activates at \(Y\), the activations \(ic,id\) use up its active degree at \(i\), bounded by two by ordinary terminality. So there are exact \(hg\) intervals on \(\Gamma_Y\) approaching \(E\) from above \(300\). Indeed \(j\) cannot occupy this entire short side by that same tangent restriction; in any open gap of \(j\) only \(i,h,g\) are admitted, and a singleton is impossible against \(Y\). Without \(h\) or without \(g\) there would be an exact pair with \(i\), impossible. With both \(h,g\) through an interval, translation to \(C\) by \(C-Y\) off parallel directions excludes \(h,g\). Thus exact \(cd\) subintervals occur on \(\Gamma_C\) by its sole activation, giving exact \(hg\) on subintervals of the original arc by [synchronization](three-shared-five-single-tips.md).

Therefore \(30,210\) are again both limiting \(d\) directions, using \(F+u\) on the synchronized intervals approaching from above \(300\) and [the compulsory exterior approach](three-shared-five-single-boundary.md). But \(ic,id\) leave \(i\) isolated in the robust graph after deleting the active pair \(hg\). Thus \(i\) has a genuine sector by [active-pair deletion](active-pair-deletion.md), and on an interior \(id\) radius not perpendicular to \(30\) all limiting \(d\) directions have the same strict sign by [the one-arm test](three-shared-five-private-tip.md). This contradicts the antipodal directions.

On \(\Gamma_Y\) near \(C\), \(j\) cannot pass against \(X\). In any gap a singleton is impossible, and retaining both \(cd\) would require at least four labels by persistence of the activation at \(C\). Only \(ic\) or \(id\) can then occur, giving the claimed \(ic\) intervals. In the high \(E\) case the reflected single-tip reduction gives \(G=ijr\) with \(ir\) active at \(Y\), \(r=c\) or \(d\). Thus \(G=ijc\), with exact \(ic\) intervals approaching it too.

## 2. Ruling out \(dh,dg\)

For low \(E\) use the missing-letter test §1. Suppose \(E\) high and \(dh\) active, exchanging \(h,g\) if necessary. The letter \(h\) is isolated after deletion of \(ic\), since \(dh,hg\) activate. It has a genuine sector; hence \(d\) cannot have antipodal limiting directions by the one-arm test on \(dh\).

So exact \(hg\) intervals cannot approach \(E\) from above \(300\), else \(d\) has the two directions of §1. Nor can they approach \(X\) from below \(60\), by reflection using \(G=ijc\); the reflected antipodal directions are \(330,150\). In each of the two indicated short sides \(j\) cannot hold throughout by the tangent restriction. In arbitrarily close gaps the argument of §1 now gives exact \(ig\) intervals: the \(hg\) possibility is barred and \(ih\) would exceed the active degree bound at \(h\).

The letter \(i\) is therefore isolated after deletion of \(dh\), by \(ic,ig\), so \(i\) has a genuine open sector as well. Fix a true ray \(v\) in it not perpendicular to any multiple of 60 degrees. By §1 and the one-arm test on \(ic\), all limiting \(c\) directions have weak sign opposite to \(v\) on each of
\[
                             e_0,\ e_{120},\ e_{240};
\]
the comparisons at interior activation radii are strict and we take limits. On each of \(\Gamma_X,\Gamma_E\) near \(Y\), \(c,d\) cover by (R4) and the [central-only test](three-shared-active-entry.md). At least one of \(150,330\), and at least one of \(30,210\), are limiting \(c\) directions, since \(d\) cannot pass against \(C\) on either arc. The sign at \(e_0\) leaves just two combinations: \(330,30\) or \(150,210\).

For \(330,30\) the ray \(v\) projects strictly positively on both \(e_{120},e_{240}\), using respectively the strict negative projections of \(330,30\). For \(150,210\) it projects strictly negatively on both, using respectively \(150,210\). Hence \(v\) has the same strict sign on both \(e_{60},e_{300}\). The one-arm test on the \(ig\) intervals approaching these two directions now gives the opposite common weak sign for every limiting \(g\) direction. Yet on \(\Gamma_C\) near \(Y\) the \(h,g\) cover requires at least one of \(90,270\) as a limiting \(g\) direction, since \(h\) cannot pass against \(X\). Both options give strictly opposite signs on \(e_{60},e_{300}\). This contradiction proves the claim.

Consequently the active graph at \(Y\) consists of \(ic,hg\) and **at most one** additional edge joining \(i\) or \(c\) to \(h\) or \(g\). Two would have to be a matching by active degree, giving a four-cycle forbidden by [reciprocal heights](five-cusp-projections.md). This statement allows either the absence or presence of the extra edge.
