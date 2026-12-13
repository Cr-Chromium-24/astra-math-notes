# Opposite marks 4 and 5 reduce a signed 12 site to the triangle 123

Use the relabeling, finite preparation and site assumptions of [the exclusion of support 5](229119-complementary-five.md). Specifically \(q\) has signed \(12\), does not mark 3, and every generic slot contains exactly one of \(4,5\). Then
\[
                  S(q)=123,\qquad G_q=\{12,13,23\}.
\]
In particular the signed partners chosen at the two hubs give \(13,23\) respectively. We do **not** exclude this last triangle here.

## 1. An angular count with an isolated witness allowed

Fix a closed genuine hue \(F\) with a nontrivial component \(C\) through \(q\), and suppose there is at least **one** point of \(F\) unit from \(q\). For unit neighbors of \(q\) marking this hue:

* two such neighbors cannot subtend a central angle strictly between \(60^\circ\) and \(120^\circ\);
* three such neighbors cannot be spaced at \(120^\circ\).

These are the strict comparison and three-spoke parts of [marked unit neighbors, §§1–2](marked-unit-neighbors.md); the witness need not belong to an open arc here. To check this refinement, at each neighbor the reciprocal one-sided arc there is available, since zeros accumulating on both sides force \(C\) into two different unit circles by the two shifted-apex comparisons. At any neighbor whose direction is not parallel to the chosen witness, there is also a sequence of reciprocal zeros; otherwise a through-arc of \(F\) at \(q\) would rule out that witness. Thus of the corresponding two limiting apices one has distance at least one to all of \(C\), the other at most one. For a pair in the stated angle range, choose the second neighbor nonparallel to the witness. Along the first neighbor's one-sided arc through \(q\), points sufficiently near \(q\) have distances strictly on the same side of one to the second neighbor's two apices, since their directions project with the same strict sign on the limiting ray. This contradicts the comparisons.

For three equally spaced neighbors at least two are nonparallel to the witness. Put the remaining one at \(e_0=(1,0)\), take \(q=0\) and use degrees. The one-sided arc \(x(t)=e_0-e_t\) is in \(C\). For \(t>0\) small, it is farther than one from both \(e_{60}\) and \(e_{180}\), the two apices for the neighbor at \(120^\circ\); the second squared distance is \(5-4\cos t\). For \(t<0\), reflect and use the other neighbor. This proves both assertions.

Consequently suppose hues 2 and 3 each meet these hypotheses at \(q\). Two triples of spokes spaced at \(120^\circ\) each, with the second rotated from the first by \(0<\delta<60^\circ\), cannot all mark one or both of \(2,3\). Choose one such mark on each. At the positions \(120i\) and \(120i+\delta\) the choices must differ by the [one-mark gap](one-alternating-hue-unit-gap.md); likewise at \(120i\) and \(120(i-1)+\delta\) they must differ by the first assertion. Hence all three choices at \(120i\) agree, violating the second assertion.

## 2. The surviving graphs

Here are the finite tests of [the verifier](verify-229119-complementary-square.js), using the same families and angular comparisons as [the preceding reduction](229119-complementary-five.md). From the signed \(12\) family, require 5 absent from the support by that reduction, precisely one of \(4,5\) in every slot and 3 not forced. There are 51 records on 16 graphs. Eliminate a graph whenever 4 is a leaf joined only to some \(h\in123\): the cut of the preceding reduction supplies a through-arc of 4, contrary to the mark 4.

Also eliminate any graph where the same holds for 6. Indeed in this case there is a through-arc of 6. A slot \(15\) or \(25\) adjacent to any slot missing 3 is impossible by the rank-two sum in §2 of that reduction, applied just to genuine 6 and its closure. After excluding these rows the family either fails edge avoidance or forces 3.

This leaves 16 records on five graphs. One is the asserted triangle. Up to swapping the hubs, the other graphs have
\[
        S=1234,\qquad G=\{12,13,24,34\}\ \text{with or without }23.
\]
Here 1 is marked, and the words, up to rotation, have just two forms:
\[
           14,\ A,\ 14,\ B,\ 14,\ C \quad (A,B,C\in\{5,56\}),
           \qquad (15,46)^3 .
\]
Indeed the verifier uses graph masks 163 and 179, and 149 and 151 after swapping the hubs. In the displayed orientation \(12,13\) are the only possible edges at 1, so the signed site has nondegenerate common continua \(12,13\) through it. Thus the components of 2 and 3 through \(q\) are nontrivial; each has a unit witness by [the projected start, §1](229119-projected-start.md). We may use §1 above.

## 3. A 14 seam is impossible

If the first word form occurs, take a full seam containing a generic \(14\) slot. Its width is strictly between zero and \(60^\circ\) by [strict chords](229119-strict-chords.md), and the ends carry a signed \(14\) with another port at 1 by [the clopen endpoint theorem](clopen-two-sided-charge.md). Rotating the seam by \(120^\circ\) and \(240^\circ\) gives full \(14\) seams as well. Indeed the generic \(14\) positions have that invariance, the exact positions are dense in any such seam, and a larger common arc after rotation would rotate back to a larger one before it. There is no triple arc through \(14\).

At each end repeat the simultaneous test of [the preceding reduction, §§3–4](229119-complementary-five.md), replacing the source lists by \(14,5,56,15,46\), using terminal records with port 4 at 1, and testing \(14\) and some other source list approaching that end. As there, exclude \(45\) throughout the terminal graph and slots. Trim both families by possible absolute-bearing comparisons in all rotations, check coverage, marks, and at the two cofinal choices use the reciprocal indexing with a half-turn shift. There are six source records on two graphs in the displayed orientation, 18 possible oriented source words and 759 terminal records on 251 graphs. Every one of the 233 passing pairs of source keys and terminal records forces the terminal to mark 2 or 3.

This is impossible for the six ends of the three seams by the last assertion of §1.

## 4. The pure 15 and 46 case

Only the second form remains. Take a transition on the circle, meaning a point approached both by generic \(15\) and by generic \(46\); such a point exists by connectedness and density. Its two rotations by \(120^\circ\) are also transitions.

At a transition \(r\), the robust graph contains \(15,46\) by closedness. We need not assume a cycle there. Nevertheless each of \(1234\) has a unit witness about \(r\), by the [common-star test](common-star-no-genuine-support-continuum.md). If 1 is missing as witness, the edge \(46\) has incomplete common link on \(235\) since \(256\) is forbidden; for missing 2 use \(15\) on \(346\), since \(456\) is forbidden. For missing 3 or 4 use \(15\) on \(246\) or \(236\), respectively, since \(256\) is forbidden. Thus the unsigned angular tests of [signed activation, §1](229119-signed-activation.md) apply, with no port or secant restrictions.

For clarity, enumerate connected graphs containing \(15,46\) and omitting \(45\), check edge avoidance, then retain only words with no \(45\) in a slot and compatible with the two alternating source lists on equal absolute bearings. The marks 5 and 6 are forbidden at \(r\), by [reciprocity](reciprocal-switch-single-hue.md): each is marked and absent at \(q\) but supported at \(r\). For each of the two source lists \(X=15,46\) require some terminal word containing a reciprocal slot using only the support and edges of \(q\). Compare its successive absolute slots against the alternating source lists, starting opposite the list **other than** \(X\), because the reciprocal bearing is three steps away. This is necessary by simultaneous dense charts approaching the transition separately with each \(X\). The initial 217 terminal graphs leave 142 source–terminal pairs on 71 terminal graphs. Every remaining transition marks **both** 2 and 3. This contradicts the equally spaced triple in §1, completing the reduction.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
