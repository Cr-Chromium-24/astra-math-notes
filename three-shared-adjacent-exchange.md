# An exchange on two adjacent arcs of a five-centered circle

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the terminal dense-open sample of [ordinary preparation, §2](nonfull-edge-preparation.md), with at most three shared labels on every high edge (both orders at least four). Assume **no entry**: no high site has intervals of an exact pair of its own labels on its unit circle arbitrarily near a high neighbor. Write \(F_a\) for a closed hue and \(S(p)\) for the list of closed hues at \(p\); \(\Gamma_p\) is the unit circle about \(p\), and \(e_t\) the unit vector of bearing \(t\) in degrees. A pair of labels of \(p\) is active there if it occurs as the exact list on an open arc of \(\Gamma_p\).

## 1. Inward arms at the other center

We first record a local cap argument independent of the overlap and no-entry hypotheses. Suppose \(X\) is high, \(O\) is a unit neighbor missing \(q\in S(X)\), and a relative neighborhood of \(X\) on \(\Gamma_O\) carries \(q\) throughout. Suppose \(q\) is cuttable at \(X\) in the sense of [boundary cuts](high-link-cuts.md), for example because an active pair at \(X\) omits it.

Then for every \(h\in S(X)\cap S(O)\), no connected set of \(F_h\) through \(O\) reaches inside the open unit disk of \(X\). In particular no true limiting arm in \(h\) through \(O\) points strictly toward \(X\).

Indeed all unit witnesses of \(q\) at \(X\) other than \(2X-O\) are barred by the through-arc and absence at \(O\). For \(z\) sufficiently close to \(X\) in the closed disk about \(O\) a closed \(q\) witness \(w\) of \(z\), if any, must be near \(2X-O\) by compactness. Then \(|w-O|\le2\), and if strictly less than two the two crossings of \(\Gamma_w\) with \(\Gamma_O\) are transverse on the given arc. This is impossible by nonstraddling. In the equality case \(z\) itself is on the given \(q\) arc.

If the indicated connected set reached inside the disk, nonstraddling against it would confine \(F_h\) near \(X\) to the closed disk about \(O\). Transfer the old open \(h\) in a small patch about \(X\) to \(q\), removing the old open \(h\) on its closed patch and keeping the other opens. As in [ordinary preparation, §4](nonfull-edge-preparation.md), choose the cut to miss the common locus of the other center labels than \(q\). Every actual closed \(q\) gain is on the old \(F_h\) and has no old closed \(q\) witness by the preceding paragraph; two gains are not unit apart. Thus no closed link is created. The opens remain disjoint, dense in union and proper; the entire patch including its boundary loses the rank of \(X\) by choice of cut and removal of \(h\) inside. This is a forbidden ordinary move, proving the assertion.

## 2. Exchange

For the rest use the two standing restrictions on high edges. Suppose \(O=0\) has order five, missing \(q\). Let \(E\) denote its active graph. We use the following ingredients, all under these restrictions.

* On generic rotations of the six evenly spaced slots of \(\Gamma_O\) all lists are locally constant, low, with adjacent slots disjoint, by [the five-site path proof, §1](three-shared-five-path.md). The generic parameters are dense and open. A central-only list (one missing \(q\)) at a generic slot has two or three members, and in the pair case it is active.
* Every high slot has \(q\) throughout a relative neighborhood by [private passage](three-shared-private-passage.md). If an exact central triple occurs throughout an open interval, its complementary triple cannot occur anywhere on \(\Gamma_O\), by §1 there. Adjacent low slots cannot both carry \(q\) and the same central letter, by the low adjacent comparison in the path proof.

Assume that \(q\) passes through \(X=e_0\) on \(\Gamma_O\) whereas \(q\) is absent at \(Y=e_{60}\). Fix any central letter \(d\). **Some open subinterval with bearings in \((0,120)\) has an exact active pair not containing \(d\).**

Suppose not. Write \(X_t=e_t,\ Y_t=e_{60+t}\) for \(0<t<60\). At generic parameters near 0 the first slot carries \(q\) and the second does not; near 60 the first does not. There is a parameter \(r\) strictly between them approached by open intervals of adjacent slots with the first carrying \(q\) and the second central-only, but also with the first central-only cofinally. More explicitly take the right end of the initial interval of \(t\)'s on which \(q\) is present at \(X_t\) throughout. The second slot lacks \(q\) on that open interval by transversality; the first slot has open gaps of \(q\) cofinal above \(r\).

At \(X_r\) there is \(q\) and a limiting central list; the slot is low by passage. Hence this list is an active pair, containing \(d\), and \(S(X_r)\) is the pair plus \(q\). At \(Y_r\), if \(q\) occurs, the same argument from below makes this slot low with \(q,d\), impossible by adjacent comparison. Thus \(q\) is absent there and in a neighborhood. Take a generic parameter on one of the first-slot central-only gaps approaching \(r\), close enough to use only the labels of \(X_r\). The first slot has exactly its central pair by absence of central singletons. The second slot is disjoint and cannot give another pair, as both would have to contain \(d\). It gives a constant central triple on an open interval instead, complementary to \(S(X_r)\). This is the remaining impossibility.

Reflection gives the same exchange on \((-120,0)\) when \(q\) is absent at \(e_{300}\).
