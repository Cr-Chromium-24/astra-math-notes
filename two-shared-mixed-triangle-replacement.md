# A triangle with two mixed vertices: replacement argument

Working mathematical manuscript. Hand proof, not peer reviewed.

**Correction.** In §2 of [the edge-type proof](two-shared-edge-types.md), the sentence excluding two mixed vertices by an \(ij\) cover near \(X\) is not justified when the third vertex is pure. Robustness of \(hg\) at \(X\) does not preclude \(hg\) arcs on \(\Gamma_Y\) approaching \(X\). Replace that exclusion by the proof below. This correction also supplies the two-mixed-vertex test when localizing the proof.

## 1. Assumptions and prerequisites

Use one [ordinary terminal sample](nonfull-edge-preparation.md) with closed lists \(S\), circles \(\Gamma\), and high sites of order at least four. An edge of the high graph has length one. For a two-shared edge of four-sites, call an end mixed if it activates a pair with one private and one shared letter, and pure otherwise. An activation means an exact pair from the center's list on an open interval of its circle. Use the following assumptions:

* No high edge shares four or more labels. Every high triangle has four-site vertices and just two shared letters per edge.
* On the circle of a high four-site any high point approached by exact intervals of a central pair shares just two labels with this center.
* Four-sites on high edges have at least one activation. On any two-shared high edge the [private-pair translation rule](two-shared-private-pairs.md) holds: an open interval with the private pair at one end translates to a fixed active pair meeting the shared pair on the other row, exact on dense open subintervals.

These are available under the two-shared hypothesis of the edge-type proof by [four-site activation](two-shared-active-entry.md) and private translation. They are also available with (T3),(R3) by [local triangles](three-shared-local-triangles.md) ([high-emitter qualification](three-shared-local-triangles-errata.md)), **only** the opening observation and §§1–2 before the edge classification, together with [four-site activation under (T3)](three-shared-active-entry.md).

Use the [local dual-sector and central-only tests, §1](two-shared-dual-entry.md) before any global restrictions there, and [mixed pinning](mixed-activation-pinning.md). We use only the pure–mixed argument of §1 of the edge-type proof, not its §2 or any subsequent triangle result: on a pure–mixed edge the pure end must be dual. Indeed its high-tip list check follows from our first assumption. The single-private exclusion there uses the two common-tip projections, and the single-shared exclusion uses the low-tip lists, the remaining letter's witness and the two-crossing projection; none uses classification of triangles. At a dual site the opposite tangent sectors to an interior activation radius give genuine sectors in the other pair, one letter in each, and limiting directions of the activated letters have opposite strict projection signs on the radius.

**Claim.** No high triangle has two mixed vertices. The partition into group pairs is the same for both incident edges at a given vertex by the first assumption.

## 2. The two corners

Suppose \(C,X\) are mixed on a high triangle with third vertex \(Y\). Normalize
\[
    Y=0,\qquad C=e_0,\qquad X=e_{60},
    \qquad S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=cdhg,
\]
where \(e_t\) is the unit vector of bearing \(t\) degrees and \(J\) rotates positively by 90 degrees. By [mixed pinning, §3 item 3](mixed-activation-pinning.md), \(Y\) is dual and has exact \(cd\) intervals on \(\Gamma_Y\) arbitrarily near \(C\), and \(hg\) intervals arbitrarily near \(X\). Indeed the alternative \(ij\) cover on \(\Gamma_Y\) near either would be a forbidden transverse cover for the two mixed ends.

Write
\[
       D=C+X,\qquad E=C-X=e_{300},\quad F=X-C=e_{120},
       \quad P=C+E=2C-X.
\]
The \(cd\) intervals at \(C\) translate to mixed intervals on \(\Gamma_X\) approaching \(D\); the \(hg\) intervals at \(X\) similarly translate to mixed intervals on \(\Gamma_C\) approaching \(D\). Each row has a unique such limiting pair: two different ones would retain its whole center list at \(D\), by matching. The shared letter used must be the same on both rows, since otherwise \(D\) retains both \(i,j\) and another letter of each center, impossible by the high-limit assumption. After naming the pairs are \(ih\) on \(\Gamma_X\), \(ic\) on \(\Gamma_C\), and
\[
                              S(D)=ich .
\]
Any further letter would give at least three shared letters with one of the two emitters.

We will also need exact \(hg\) intervals on \(\Gamma_Y\) approaching \(E\), and exact \(cd\) intervals approaching \(F\). Here is the check at \(E\), the other common neighbor of \(Y,C\); interchange \(C,X\) and \(cd,hg\) for \(F\).

* If \(E\) is low, it cannot retain \(ij\), the private pair of the mixed site \(C\), by the [direct low-tip test, §1](two-shared-unmixed-edges.md). In detail, a bare \(ij\) would activate at \(C\); a third letter from \(cd\) forces the other through at \(C\) on \(\Gamma_E\) against \(Y\); a third from \(hg\) would be compulsory near \(E\) on \(\Gamma_C\) since \(ij\) cannot activate there, again against \(Y\). At most one exterior of \(Y\) is therefore present at \(E\); it cannot pass through on \(\Gamma_Y\) against \(C\). Thus some active pair of \(Y\) approaches. It cannot be \(cd\): a bare \(cd\) would pass through against \(C\); a third \(i\) or \(j\) forces the other through at \(C\) on \(\Gamma_E\) against \(X\); a third \(h\) or \(g\) forces the other through at \(Y\) against its nonparallel activation witnesses. Consequently \(hg\) approaches. An extra \(c\) or \(d\) at \(E\) would force its mate through at \(Y\) likewise. Thus a low \(E\) has \(hg\) with at most one of \(i,j\) besides.
* If \(E\) is high it has \(ijhg\). It must be mixed. Otherwise, on the edge to mixed \(C\), it is pure dual by the §1 prerequisite, so activates \(ij,hg\). On the edge \(E,Y\), translate an open \(ij\) interval of \(E\) to \(hg\) on the row of \(Y\) by private translation. Take an interior radius \(b\) nonparallel to \(C-E,C-Y\). Then \(C+b\) lacks \(ij,hg\) by transversality against the arcs at \(E+b,Y+b\), as does a neighborhood. For an interior \(cd\) point \(C'\) of \(\Gamma_Y\) sufficiently close to \(C\), the point \(C'+b\) also lacks \(c,d\) by transversality, impossible. This is the fixed-radius argument of [the dual-pair test](two-shared-dual-pair.md), independent of classification. Hence \(C,E\) are mixed and the mixed-pinning test at \(Y\) gives the required approach.

## 3. A common sign

On \(\Gamma_X\) near both \(Y,C\) the letters \(c,d\) cover: a gap would require an exact central pair of \(X\), but the only locally possible ones in the respective lists would be \(hg,ij\), neither active because \(X\) is mixed. Similarly \(h,g\) cover on \(\Gamma_C\) near \(Y,X\).

By duality at \(Y\), \(c,d\) near \(C\) are confined to opposite closed radial sides relative to \(Y\), using opposite genuine sectors perpendicular to any interior \(hg\) radius not parallel to \(YC\). Likewise \(h,g\) near \(X\) are on opposite sides. Consequently on \(\Gamma_X\) at \(C\) the two short punctured sides have actual arms of \(c,d\), one each, and on \(\Gamma_C\) at \(X\) of \(h,g\). These circles are transverse to \(\Gamma_Y\).

Call the sign at \(C\) positive if \(c\) is inner relative to \(Y\) and negative if outer. Name the sign at \(X\) using \(h\) in the same way. On \(\Gamma_D\) at \(C\), the complementary cover of the triple \(ich\) gives \(j,d\); at \(X\) it gives \(j,g\). The respective signs force true \(j\) arms with tangents
\[
   C:\ 150\text{ if positive},\quad330\text{ if negative};
   \qquad X:\ 270\text{ if positive},\quad90\text{ if negative}.
\]
For example the 150 direction at \(C\) enters the disk about \(Y\), excluding \(d\) in the positive case. The projections toward the opposite vertex \(X,C\), respectively, have precisely the indicated signs. They must agree by nonstraddling: a true inward arm at one confines that hue near the other to the closed inner side, and likewise for an outward arm. Denote the common sign by \(\tau\).

At \(C,X\) the \(c,h\) arms on \(\Gamma_X,\Gamma_C\) have tangent 210 in the positive case and 30 in the negative case. These point strictly away from \(D\) in the positive case, toward it in the negative case. Thus near \(D\) the letters \(c,h\) are confined to the respective closed exteriors of \(\Gamma_C,\Gamma_X\) for \(\tau=+\), to the interiors with boundary for \(\tau=-\). The sector at \(D\) strictly inside both disks in the former case, outside both in the latter case, is therefore genuine \(i\). In particular near both \(C,X\), the closed support of \(i\) is confined to the closed disk about \(D\) in the positive case, and the closed exterior in the negative case.

## 4. Positive sign

If \(\tau=+\), near \(C\) the letter \(j\) lies inside or on \(\Gamma_X\) and \(i\) inside or on \(\Gamma_D\). The decreasing side of \(\Gamma_Y\) at \(C\), tangent 270, is strictly outside both. Hence the exact pair \(cd\) holds on this whole short side, by the singleton test against \(Y\).

This arm points strictly toward \(P\) from \(C\) (bearing 300). But the actual \(c,d\) arms on \(\Gamma_X\) through \(C\) are both strictly farther than one from \(P\) off \(C\), since \(P,X\) are antipodes about \(C\). Thus neither \(c\) nor \(d\) can occur at \(P\). This contradicts translation of the \(hg\) intervals approaching \(E\) to mixed intervals on \(\Gamma_C\) approaching \(P\). This rules out the positive sign.

## 5. Negative sign and strict projective order

Suppose \(\tau=-\). Now near \(C\), \(j\) is confined to the closed exterior of \(\Gamma_X\) and \(i\) to the closed exterior of \(\Gamma_D\). On the increasing side of \(\Gamma_Y\) at \(C\), tangent 90, both are absent, so \(cd\) holds exactly.

In fact \(E\) is low. Otherwise \(E\) is mixed as shown in §2. Apply §§2–4 to \(Y,C,E\), reflecting in \(YC\) and allowing the names within the three pairs to be chosen afresh. The positive sign of **that** test is impossible by §4. Its negative sign would give \(cd\) on the decreasing side of \(\Gamma_Y\) at \(C\) in the original coordinates, just as in the preceding paragraph. Together these make \(c\) through against \(D\), impossible. Only the pair \(cd\), not the new choice of its individual letters or sign, was identified across the reflection.

At \(Y\) on \(\Gamma_X\) the \(c,d\) cover splits into single arms from these two labels, since the active pair cannot coexist punctured-near a dual center. A single through-letter would contradict \(C\). The \(c\) arm is at 150: the other tangent, 330, would force \(c\) inner near \(C\), contrary to its actual outer arm. Similarly the \(h\) arm on \(\Gamma_C\) at \(Y\) is at 270.

Take interior \(cd\) radii \(e_m\) near \(F\), \(m\) near 120, and interior \(hg\) radii \(e_{180+n}\) near \(E\), \(n\) near 120, all on \(\Gamma_Y\). The genuine tangent sector at \(Y\) in direction \(Je_m\), near 210, has \(h\): it points strictly away from \(X\), as does the actual 270 arm of \(h\), while the \(g\) arm at 90 points toward \(X\). On the lifted vector \(e_n\) every \(h\) direction has strictly negative projection by the 270 arm and the activation signs. Thus
\[
                         \sin(n-m)=Je_m\cdot e_n<0 .
\]
Since the two sets of interior radii independently accumulate at 120 in this chart, all these \(n\) are below 120 and \(m\) above 120, using openness for strictness. In particular \(hg\) approaches \(E\) only from the decreasing side.

## 6. The low tip

Take such a radius \(e=e_{180+n}\) approaching \(E\) from below, interior to \(hg\) on \(\Gamma_Y\), with \(C+e\) on an exact translated mixed interval of \(C\). The point \(X+e\) approaches \(C\) in direction 210, strictly inside the disk of \(Y\), so lacks \(c\). It lacks \(h,g\) by transversality at \(e\). If the translated pair were \(jd\) it would also lack \(j,d\) by transversality against \(C+e\), leaving only \(i\), impossible against \(X\). Thus \(P\) retains \(ic\).

If \(E\) has \(i\), it has exactly \(ihg\) by §2. Its complementary cover requires \(j,c,d\) on \(\Gamma_E\) near \(P\). The two actual \(c,d\) arms on \(\Gamma_X\) through \(C\) are strictly exterior to the disk of \(P\) off \(C\). Hence both labels near \(P\) are confined to the closed exterior of \(\Gamma_C\). Since \(\Gamma_E\) is transverse there to \(\Gamma_C\), its inner side forces \(j\) at \(P\). Then \(P\) has exactly \(icj\) by the high-limit test on the approaching \(ic\) intervals from \(C\). Its complementary cover forces \(d\) through at \(C\) on \(\Gamma_P\) against the transverse witness \(Y\), impossible.

Thus \(E\) has at most \(j\) besides \(hg\). The actual \(j\) arm on \(\Gamma_D\) through \(C\) is strictly farther than one from \(E\) off \(C\), since \(D,E\) are antipodes about \(C\). Therefore near \(E\) the letter \(j\) is confined to the closed exterior of \(\Gamma_C\). The increasing side of \(\Gamma_Y\) at \(E\), tangent 30, enters the disk of \(C\). It must have exact \(hg\) there against \(Y\), contrary to §5. This finishes the negative sign and proves the claim.