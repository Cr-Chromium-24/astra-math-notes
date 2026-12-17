# A double-primary triple arm forces an isolated active-graph vertex

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one terminal sample of [ordinary preparation, §2](nonfull-edge-preparation.md), with closed supports \(F_a\), lists \(S\), unit circles \(\Gamma\), and unit vectors \(e_t\) in degrees. A pair is active at a site if its letters belong to the list there and are exactly the list on some open interval of the site's unit circle. A robust edge at the site means there are common nondegenerate compact continua of the two closed hues arbitrarily near it.

Assume these local data:
\[
       O=0,\quad S(O)=ijd\ell e,\qquad
       X=e_0,\quad S(X)=qij\ell,\qquad qi\ \text{active at }X.
\]

* There are no exact pair intervals from \(ij\ell\) on \(\Gamma_O\) arbitrarily near \(X\), and \(\Gamma_X\) near \(O\) is covered by \(d,e\).
* The active graph of \(O\) contains a path on four distinct vertices. This is supplied by [the five-site path conclusion](three-shared-five-path.md) under the global hypotheses used in the application.
* There are open intervals of angles arbitrarily close to 0 on which the slots \(e_t,e_{60+t},e_{300+t}\) have exact lists \(ij\ell,de,de\), respectively.

These hypotheses hold at any nonpassing four–five edge under the hypotheses of [both primaries double](three-shared-both-doubles.md). We do not assume that a site without such an arm has the same properties.

**Theorem.** The label \(i\) is isolated in the active graph of \(O\).

## 1. Geometry at the five-site

Use the [contact tools](equal-four-1-contacts.md), [list deletion](active-pair-list-deletion.md), and [transverse two-sector test](transverse-sector-interface.md). In particular:

1. There are not two punctured open sectors at \(O\) covered by \(j,\ell\), one pointing strictly toward \(X\), one away. We will call the two strict horizontal signs east and west.
2. At an interior radius \(n\) of an exact active pair, opposite small tangent sectors at the center miss both letters by bracketing. An actual arm (connected through the center) of either letter with strictly positive projection on \(n\) forces **all** limiting directions of the other to have negative projection, and conversely for negative. This is the [sign comparison](three-shared-double-primary.md). We may use a limiting direction of a component if the projection is strict; it gives a strict comparison on that component.
3. A strict projection of an arm in a letter toward a unit witness confines that letter near the witness to the closed disk about the arm's base, and a projection away confines it to the closed exterior.

The \(ij\ell\) intervals give tangent sectors at \(O\) with only \(d,e\) allowed. They are opposite singleton sectors, because of the \(de\) activation and nonstraddling against a \(de\) witness. Taking intervals tending to bearing 0 we obtain actual limiting directions 90 and 270 in different letters. Name them \(d,e\), respectively, passing to a subsequence. Applying comparison 2 to \(de\) near bearings 60 and 300 gives the following bounds on **full** limiting directions at \(O\), i.e. arbitrary same-label points approaching it:
\[
                      d:[30,150],\qquad e:[210,330].
\]
Indeed the \(d\) directions have nonnegative projection onto \(e_{60}\) and nonpositive onto \(e_{300}\), with opposite bounds for \(e\). As usual an angular direction not in a full closed direction set admits a short punctured sector missing the letter.

No \(id\) activation is possible at \(O\). Take a normal of an exact arc of that pair, orienting the normal upward by a sign change if needed, with bearing \(\gamma\in(0,180)\) different from 90. All sign comparisons may be written with this chosen normal, since negation reverses both signs. Then \(i\) has full negative projection, by \(d:90\). Along the horizontal ray of positive projection, \(i,d,e\) are all excluded. On the perpendicular with positive vertical component, \(i,d\) are excluded by activation and \(e\) by the displayed bound. These two directions have opposite horizontal signs. They give the forbidden two sectors of 1. Reflecting across the horizontal axis and exchanging \(d,e\) gives the same contradiction for \(ie\).

## 2. Assuming \(ij\) active

By symmetry of \(j,\ell\), it suffices to treat this possibility.

First every sufficiently nearby robust \(j\ell\) site at \(O\) lies on \(\Gamma_X\). Indeed an interior \(qi\) activation radius at \(X\) chosen nonhorizontal supplies a pair of opposite sectors there permitting only \(j,\ell\), with nonzero horizontal projections. Apply just the broken-segment projection of [the transverse test, §1](transverse-sector-interface.md) with the roles of the locations reversed: each sufficiently close common \(j\ell\) continuum near \(O\) must lie on \(\Gamma_X\). Hence the site of any such robust edge also lies there. By hypothesis it must retain \(d\) or \(e\).

Thus every sufficiently near list at \(O\) missing \(d,e\) lies in one of \(\{j\},\{i,\ell\}\). Indeed an \(ij\) occurrence in such a list is impossible by the [prepared triple rule](prepared-triple-rule.md), since activated pairs persist and require order at least four. An exact \(j\ell\) list is impossible by the preceding pin. List deletion for \(de\) now requires a genuine \(j\) sector on one of the two perpendiculars to each exact interior radius. Also \(i\ell\) cannot be active: in that case these same lists would be singletons and three classes would be required.

All the \(j\) sectors point to the same horizontal side whenever their horizontal projections are nonzero, by nonstraddling against \(X\). If necessary reflect the coordinate frame in the vertical axis, so that these projections are positive. **In this frame \(X\) can be either horizontal unit vector**, and east and west refer simply to positive and negative horizontal projections. The displayed bounds for \(d,e\) are invariant. From the two families of \(de\) intervals \(j\) has true limiting directions \(-30,30\).

Two consequences will be used:

* All full \(\ell\) directions at \(O\) are in the western closed half-plane. In this comparison, a strictly eastward displacement means a fixed such direction with a sufficiently narrow sector and sufficiently small length. Indeed the \(j\) arms at \(O\) confine \(j\) near \(X\) to the side of \(\Gamma_O\) that excludes small strictly eastward displacements from \(X\), whether \(X\) lies to the right or left. A strictly eastward \(qi\)-tangent sector there must therefore carry \(\ell\) throughout. This arm at \(X\) confines \(\ell\) near \(O\) to the side of \(\Gamma_X\) excluding strictly eastward displacements.
* No small strictly westward sector at \(O\) can permit only \(i,j\). By activation this would be a singleton sector. A \(j\) sector contradicts its other arms against \(X\); an \(i\) sector puts \(i,j\) on opposite closed sides of \(\Gamma_O\) near \(X\). But by [exact contact continua, §1](mixed-activation-pinning.md), activation of \(qi\) at \(X\) gives continua with exact list \(ij\) arbitrarily near \(X\). These would have to lie on \(\Gamma_O\), contrary to the local exclusion of exact pairs there. The cited argument uses only ordinary terminality: the activated source \(i\) cannot have the one target \(\ell\) on all sufficiently close nonsingletons; with \(qi\) locally nonrobust, a nonsingleton retaining \(i\) but not \(\ell\) supplies a robust \(ij\) edge by connectedness. A smaller common continuum avoids \(q\) since \(qi\) is nonrobust.

## 3. No remaining connections to \(d,e\)

Suppose \(\ell d\) active. Orient an interior normal at bearing \(\gamma\in(0,180)\), not 90, as in §1. Then \(\ell\) has full negative projection. If \(\gamma>90\), the west horizontal ray has positive projection and excludes \(\ell,d,e\). If \(\gamma<90\), the tangent \(90+\gamma\) points west and up, excluding \(\ell,d\) by activation and \(e\) by the cone bound. Either gives a prohibited westward sector permitting only \(i,j\). This excludes \(\ell d\), and vertical-sign reversal with \(d,e\) interchanged excludes \(\ell e\).

Suppose instead \(jd\) active. Choose an interior normal oriented eastward with bearing \(\alpha\in(-90,90)\), avoiding \(0,\pm60\). Because \(j\) has true directions \(-30,30\), their projections must agree in sign by nonstraddling. Thus \(-60<\alpha<60\) with both positive. Since \(d:90\) must project negatively, \(\alpha<0\). The tangent \(90+\alpha\) is strictly northeast, missing \(j,d\) by activation, \(e\) by the cone bound and \(\ell\) by §2. It gives a genuine \(i\) arm.

For an exact \(ij\) arc similarly take an interior eastward-oriented normal \(-60<\beta<60\), again with positive \(j\) projection. The \(i\) direction \(90+\alpha\) must have negative projection, so \(\beta<\alpha\). At the northeast tangent \(90+\beta\) only \(d\) remains. But this direction has strictly positive projection onto the normal at \(\alpha\), contrary to \(d\)'s negative sign there. This excludes \(jd\), and likewise \(je\) by reflection.

Thus neither \(i\) nor the two other members of \(ij\ell\) can have any active edge to \(d,e\) under the assumption of §2. This is impossible for a graph containing a path on four distinct vertices. Hence there is no possible \(ij\) or \(i\ell\) activation, proving isolation.
