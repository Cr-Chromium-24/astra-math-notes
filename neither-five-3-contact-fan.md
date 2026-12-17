# Any five-cycle facing a different five-list: a five-ray fan

Working mathematical manuscript. Hand proof; not peer reviewed. Use the fixed sample and the component assumption of [Part 1 §1](neither-five-1-primaries.md). Assume for now only that at a five-site Y of this component the active graph is a five-cycle. In §3 assume also that Y has a unit neighbor X with a different five-list and that **every** such edge incident with Y has both common unit neighbors high.

## 1. Five true contacts

The robust graph is exactly the complementary five-cycle, by the robust degree requirement. Write the robust order cyclically. Each hue i has a genuine punctured sector at Y: delete the active pair consisting of its two robust neighbors. In the remaining robust graph i is isolated and the other two form an edge. The [two-sector rule](active-pair-deletion.md) puts i alone in one of the sectors. In particular there is an actual arm in each hue through Y.

For each active pair, take an interior radius n of its activation arc. The full limiting secants of the two labels at Y lie strictly on opposite sides of the diameter perpendicular to n. Indeed the through-arcs forbid tangent directions; a true arm of one label confines that label to one closed radial side near the arc point by nonstraddling. The other open side is genuine in the other label. Translating genuine points in this second label approaching Y by n must avoid that genuine side, giving the opposite weak sign, hence the strict one. Use both arms to obtain both full signs; see also [the sign rule, §1](equal-five-edges-1-rules.md).

Thus, for each hue i, the smallest closed arc Iᵢ containing all its limiting directions has length strictly below 180°. Two arcs of nonconsecutive robust labels are disjoint by the sign separation. Arcs of consecutive labels intersect by robustness. The five arcs cover the circle. They are ordered cyclically in the robust order or its reverse. Explicitly, each arc meets just the preceding and following ones, these latter arcs being disjoint. Neither of those two can contain it or be contained in it since both arcs have to reach their respective other neighbors. Hence their intersections with it occupy two disjoint end intervals, leaving an open middle covered by that arc alone. Traversing these middles and overlaps gives the cyclic order. Choose a genuine ray in each middle: on a small closed angular neighborhood of any interior direction only the corresponding hue occurs sufficiently near Y, by compactness of the sets of limiting directions.

Between two consecutive chosen middle rays only those two hues occur sufficiently near Y, again by the closed arc description. Crossing a closed annular sector, then taking an inner-radius limit while fixing the outer radius, gives a nondegenerate compact connected common set through Y by [binary crossing, §1](equal-four-1-contacts.md). For each consecutive pair fix one limiting direction of such a true contact. These five directions are distinct; the intervening gaps are strictly shorter than 180° since each lies in the arc of the common hue. At a chosen contact direction only the indicated two hues can approach. In a sufficiently small punctured neighborhood of Y at most two labels occur at any point, by strict separation of every nonconsecutive robust pair.

## 2. High radii

Let W be high on Γ_Y, so W retains all but at most one of the five labels. In the two tangent directions at Y on Γ_W, at least one is a chosen contact direction. For any tangent strictly inside a gap the two contacts bounding the gap have strictly opposite projections toward W. Their shared label is therefore absent at W by nonstraddling. The two tangent directions cannot be in the same gap, giving the assertion.

If a tangent is a chosen direction and W retains both its labels, Γ_W has a one-sided exact arc of this pair at Y in the given direction. Indeed only these two labels approach Y in that direction, and neither can be a singleton against W.

If W and its antipode are both high, both tangents must be chosen directions and each of the two sites must omit one label. Indeed at **each** chosen tangent at least one of the two sites must omit a label of that contact. Otherwise both circles give the preceding exact pair arms. Of the two labels one has its other contact pointing strictly toward W. But off Y the arm on the circle of the antipode is strictly farther than one from W. The two connected arms in that label through Y then straddle W. This is impossible. If one tangent lies in a gap, both sites would have to omit that gap label, not incident with the opposite chosen contact since the gaps are shorter than 180°. If both tangents are chosen, their incidence pairs are disjoint for the same length reason, so each site must omit one label as claimed.

## 3. The high triple of consecutive positions

Now suppose X as in the introduction, set Y=0, X=e₀, and use the positions
                   
                         X,U,L,Z,M,V = e_(60j),  j=0,…,5.

All of X,U,V are high. The three corresponding tangent axes each consume at least one chosen contact direction. We will use the following additional hypothesis for the alignment conclusion:
                   
       Every edge of different five-lists incident with Y has both primaries high.   (*)

For example (*) holds if the component has no such edge with a low primary. There can be no antipodal high pair on this hexagon. Such a pair would consist of two five-sites with lists different from Y by §2. Their flanks would all be high by (*), making six high sites. This requires six chosen directions by §2, impossible. Thus L,Z,M are low, and neither U nor V can have a five-list different from Y by (*). So each retains the whole list of Y, consuming both tangent directions on its axis. This uses all five directions. It also proves there are no other high points on Γ_Y, since every high point consumes at least one of the directions.

Reflect if necessary so that the chosen direction perpendicular to X is 270°. Name the five labels in their cyclic robust order as h,a,b,c,d. The fan, by §2, has exactly the following arms:
                   
| bearing through Y | labels | on the circle about |
|---|---|---|
| 30° | hd | V |
| 150° | ha | U |
| 210° | ab | V |
| 270° | bc | X |
| 330° | cd | U |

Indeed X misses the gap label h by the unchosen tangent 90°. In particular it retains b,c. Denote by k the missing label of Y. This proves the asserted alignment only under (*); it does not exclude this fan by itself.