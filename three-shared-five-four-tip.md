# The opposite high corner of a five-site triangle

Working mathematical manuscript. Hand proof, not peer reviewed.

Work in one [ordinary terminal sample](nonfull-edge-preparation.md). Lists record closed supports. High means at least four labels; edges have length one. Activation of a pair means an open interval on the center's unit circle with exact list that pair from its central labels. Assume

* (T3) no high edge shares more than three letters;
* (R4) on any three-shared high edge no four-site emitter has exact active-pair intervals on its circle arbitrarily close to the receiver.

The opening of [the sign lemma](three-shared-five-sign.md) bars a high triangle containing a three-shared four–four edge. Use [four-site activation and the central-only test](three-shared-active-entry.md). On a two-shared edge call an end pure if it activates only group pairs (the shared pair or its private pair), mixed otherwise. By matching, a mixed end has only mixed activations. A dual end has two activations.

## 1. What we use on two-shared edges

On any two-shared edge, an interval of a private activation translates to an interval on the opposite row excluding its two exterior letters, off parallel radii. On a dense open subset there are exact central pairs, not the opposite private pair by [the local private-pair test, §2](three-shared-five-single-switch.md). In particular on a pure opposite row these translated pairs are the shared pair. This uses only (T3),(R4), not a full two-shared classification.

On any pure–mixed edge the pure end is dual. Here is the local check allowing five-site tips. Write the lists at the pure and mixed ends as \(ijcd,ijhg\) respectively. The sole private activation \(cd\) is impossible by [the local single-private rule, §1](three-shared-five-single-end.md). Suppose only \(ij\) activates at the pure end. A low common unit neighbor cannot carry both \(h,g\): a bare pair would activate at the mixed end, a third \(i\) or \(j\) forces the other through at the mixed end against the pure by complementary coverage, and a third \(c\) or \(d\) must pass against the pure on the mixed circle since \(hg\) cannot activate. Thus any low tip has \(ij\) by the central-only test at the pure end, and one of \(h,g\) besides, since otherwise the pair would pass through against the mixed end. Name a mixed activation \(ih\); \(ijg\) would force \(h\) through at the mixed end against its activation witnesses. Therefore a low tip has \(ijh\), forcing \(g\) through at the mixed end. Two low tips would leave no possible witness of \(g\), and if the other tip is high it witnesses \(g\) transversely. Indeed every high tip has \(cdhg\) and at most one shared letter by (T3) and the triangle exclusion. But two high tips require \(h,g\) coverage on the pure circle near both, precluding robustness of \(hg\) at the mixed end by projection. This contradicts activated degree. The pure end is dual as claimed.

Moreover exact shared-pair intervals on the pure circle approach the mixed end. Use the genuine opposite \(i,j\) sectors perpendicular to an interior \(cd\) radius not parallel to the edge at the dual center, by [the local dual tools, §1](two-shared-dual-entry.md). They confine \(i,j\) near the mixed end to opposite closed radial sides. Exact \(ij\) continua arbitrarily near this end by [mixed pinning, §1](mixed-activation-pinning.md) must lie on the pure circle.

## 2. If the opposite tip is a four-site

Suppose \(Y=0,\ C=e_0,\ X=e_{60}\) in degrees form a high triangle with \(Y\) of order five. By the overlap and triangle tests and the [mixed–mixed](three-shared-five-mixed-neighbors.md) and [pure–mixed](three-shared-five-pure-mixed.md) exclusions, we have
\[
 S(Y)=icdhg,\quad S(C)=ijcd,\quad S(X)=ijhg,
\]
with \(C,X\) pure on their common edge. Let \(D=C+X\). Suppose it has order four, whence \(S(D)=cdhg\). Use only the three actual two-shared edges on \(C,X,D\).

If \(D\) is mixed then both other ends are pure dual by §1, with exact \(cd\) intervals on \(\Gamma_C\) approaching \(D\). Take an interior radius \(b\) of an \(hg\) interval at \(X\) translating to an interior \(ij\) interval at \(C\), nonparallel to \(D-C,D-X\). Thus \(D+b\) and its neighborhood lack \(h,g,i,j\) by transversality. For interior \(cd\) points \(D'\) on \(\Gamma_C\) sufficiently near \(D\), the points \(D'+b\) lack \(c,d\) as well, impossible.

All three ends are therefore pure, for either incident edge at each. Private translation propagates activations in the two cycles
\[
                  (C:cd,\ X:ij,\ D:hg),\qquad
                  (C:ij,\ D:cd,\ X:hg).
\]
Within each occurring cycle the closures of the direction sets of exact intervals are equal, by the dense translations around the cycle. If either vertex were dual all would be dual. None of the six oriented side directions could then lie in either closure: at one vertex it reaches another vertex, where the indicated pair is absent or itself active, so cannot be retained on arbitrarily close continua. Hence on all six short slot neighborhoods of \(\Gamma_C\) the letters \(h,g\) would cover by the central-only test. Both \(X,D\) retain \(hg\), contrary to [the local hexagon test](three-shared-local-hexagon.md), which requires only (T3).

Thus up to reflection interchanging \(C,X\) and the two private pairs, just the first activation cycle occurs.

## 3. The missing fourth slot

The common direction closure for this cycle misses 120 because \(C+e_{120}=X\) lacks \(cd\), and misses 180 by (R4) since \(C+e_{180}=Y\). Therefore on \(\Gamma_X\) near \(F=X-C=X+e_{180}\) we have \(c,d\) coverage. Both occur at \(F\), by the transverse witness \(Y\).

If \(F\) is low, its only possible extra letter belongs to \(X\)'s list and cannot pass through \(F\) on \(\Gamma_Y\) against \(X\). Thus there are exact \(cd\) intervals on \(\Gamma_Y\) arbitrarily near \(F\), since \(Y\) retains both. Translating these by \(X\) excludes \(c,d\) on the new row, forcing exact \(ij\) intervals on \(\Gamma_X\) approaching radius 120, impossible.

If \(F\) is high, it has order four since it is adjacent to \(Y\). The edge \(X,F\) shares just two letters, one of them \(j\); \(X\) must be pure on it by the same two mixed exclusions applied with \(Y\). Since \(ij\) activates at \(X\), the shared pair is \(ij\). Hence \(S(F)=ijcd\).

Here is a contradiction **also valid whenever \(C\) activates only \(cd\), \(X\) only \(ij\), and \(S(F)=ijcd\)**, without assumptions on \(D\). An interior \(cd\) interval at \(C\) translates to \(ij\) at \(X\) on subintervals by §1, forcing exact \(hg\) at \(Y\) on that direction interval by transversality against both rows and the singleton test at \(Y\). Near \(Y\) on \(\Gamma_C,\Gamma_F\) we have \(h,g\) coverage by (R4). The [two-cover splitting test, §2](three-shared-split-projection.md) says that \(E=C-X\) cannot retain both \(h,g\). Yet on \(\Gamma_C\) near \(E\) they cover: the only activation \(cd\) approaching \(E\) would translate to \(ij\) at \(X\) approaching direction 240, i.e. \(Y\), contrary to (R4). A sole one of \(h,g\) at \(E\) would pass against \(Y\).

Thus \(D\) cannot be a four-site.