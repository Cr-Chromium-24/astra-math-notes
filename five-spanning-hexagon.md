# A five-site with an active spanning path cannot have six large hexagon neighbors

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement and inputs

Work in a sample of six disjoint open sets in the plane with dense union, each avoiding unit distance, jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md) including [binary-component preparation](binary-component-preparation.md) and the [ordinary moves](nonfull-edge-preparation.md). The list at a site consists of its closed support labels; order means list size. At Y let a pair of its labels be active if the exact pair occurs on a nonempty open arc of its unit circle Γ_Y.

**Theorem.** Suppose Y has order five, with labels 1,2,3,4,5 and active pairs 12,23,34,45. In every regular hexagon of unit radius about Y, at least one vertex has order at most four. Thus in a component of the high unit graph (order at least four) containing no four–five edge, at least one vertex of every such hexagon about Y is low, of order at most three.

No list equality, attachment or active pattern is imposed on the six neighbors. The extra active pair 15, if present, is allowed. This is a local obstruction in the fixed sample, not an existence assertion about such centers.

Write e_t for the unit direction of angle t in degrees and J for positive quarter-turn. Translate Y to zero. For i in its list let Iᵢ be the shortest closed arc containing all limiting secant directions in its closed support. A true direction comes from the connected component through Y. We use these consequences of [path projections](five-path-1-projection.md) and [central triples](five-path-2-triples.md):

* Each Iᵢ has length strictly less than 180°. The arcs of active partners are disjoint and have strictly opposite projection signs on every interior activating radius. The arcs meet for each of 14,24,25,13,35.
* Every letter except possibly 3 has a genuine punctured sector through Y and therefore a true direction off any prescribed line.
* At generic angular positions on Γ_Y the list contains the sixth letter k (it sends), or is an exact active pair (a nonsender). Generic means the list is locally constant, simultaneously at any finitely many fixed angular offsets; these samples are dense open. Lists at two generic positions 60° apart are disjoint by transversality of the chord to both arcs.

Indeed [the ordinary degree rule, §3](nonfull-edge-preparation.md) allows no extra activation except 15. If 15 is active its strict signs and arc disjointness follow also from the genuine sectors at both ends by [the sign comparison, §1](equal-five-edges-1-rules.md). We use [the contact comparisons, §1](equal-four-1-contacts.md), especially nonstraddling against a closed support point on any connected set in that support. For example true directions with opposite strict projections on a radius exclude their label at that radius.

Suppose to the contrary that all six vertices have order at least five. Thus each retains all but at most one of the five labels of Y.

## 2. Ordinary and exceptional diameters

For each of the three diameters with endpoints W,−W, consider the two tangent directions v=±JW at Y on the circles about its endpoints. For each tangent put

                         A(v)={i : v belongs to Iᵢ}.

These are upper bounds: a short arm from Y on either circle in that direction uses only A(v), by compactness. They are nonempty and the two sets of a diameter are disjoint by shortness. The only possible set of size at least three is 135, by independence in the active path. Call such a direction exceptional, and a diameter ordinary if neither of its directions is exceptional.

For any tangent with at most two allowed labels, at least one endpoint of the diameter must omit one of them. For a singleton both must omit it by the singleton test against the center of each circle. For a pair retained by one endpoint, both labels are compulsory on a short arm on its circle. If both endpoints retained the pair, choose a nonmiddle member with a true direction strictly toward one endpoint. On the circle about the other endpoint its arm is strictly outside the disk of the first off Y, contradicting nonstraddling.

Consequently on an ordinary diameter each tangent allows exactly two labels. Each endpoint omits one label, from different pairs, and each retains one entire pair. In particular **each ordinary tangent is a true direction of both its labels**, on the actual arm just obtained. At an exceptional tangent the opposite set is contained in 24, so at least one endpoint retains all of 135.

There is at least one exceptional tangent. Otherwise six true pairs give twelve incidences. A label can occur in at most two: given three directions in its short arc, the outer directions have opposite strict projections on the normal at the middle one. At least one endpoint on that ordinary diameter retains it. This gives at most ten incidences.

The intersection of I₁,I₃,I₅ is a closed interval of length at most 60°. It is an interval since the three short arcs have a common point. If longer, generic tangents 60° apart could be taken in its interior. At either normal, no pair of the active path could occur, since it would require one of 1,3,5 to have a strict sign on its whole arc, including the perpendicular. Also 15 is not active since I₁ and I₅ intersect. Thus two adjacent positions would both send. This proves the bound, allowing equality. There are therefore just one or two exceptional tangents, consecutive in the latter case.

## 3. The order of the true contacts

Take an exceptional tangent at 0°. If there are two take the second at 60°. On the angle line (0°,360°), I₄ and I₂ are overlapping intervals, neither containing the other: I₁ meets I₄ but misses I₂, and I₅ meets I₂ but misses I₄. Reverse the path labels if needed so that I₄ starts and ends before I₂.

We can choose true directions

                    a for 14,      s for 24,      c for 25,
                    0°<a<s<c<360°,    a<180°<c.

In fact I₁, containing 0° and missing I₂, meets I₄ on its positive-angle side. Similarly I₅ meets I₂ on its negative-angle side, near the right end of the angle line. The three successive intersections I₁∩I₄, I₄∩I₂, I₂∩I₅ are compact, disjoint and ordered as displayed, with only the indicated two labels allowed in a small angular enlargement of each. Each intersection is flanked by genuine sectors of the corresponding two individual labels. These facts follow directly from the disjoint arcs of path neighbors and the strict order of the two middle intervals. Cross in the small enlarged sector between genuine bounding rays, first in a closed annular truncation and then letting the inner radius decrease to zero with outer radius fixed. [Binary crossing and compactness](equal-four-1-contacts.md) give a common continuum through Y for each pair, hence the desired directions.

Whenever one of these pairs occurs at an ordinary tangent, it must be at that chosen direction. For example if 14 occurs earlier than a, the true 1 direction in the flanking sector before the intersection and the direction a straddle its normal. If later, use 4 at a and the flanking sector after the intersection. The same argument applies to 24 and 25. The signs are strict since both directions used lie in the short arc of their shared letter, and at least one endpoint of the ordinary diameter retains it.

The other possible ordinary pairs use only 135. A tangent of this kind strictly between 0° and 180° cannot use 5, since its true direction and c would straddle the normal at 0°, whose diameter has an endpoint retaining 135. Thus it can only be 13, and it is before a because I₃ misses I₄. Similarly on the negative side it can only be 35, after c. Two positive 13 tangents are impossible: the earlier one and a would straddle the normal at the later one in 1. Likewise there cannot be two negative 35 tangents. Nor can one of each occur, by straddling at 0° in 3.

## 4. The four nonsenders

In both cases below write

              Wⱼ=e_(60°j−90°),    uⱼ=e_(60°j−90°+t),    0°<t<60°,

with indices modulo six. Thus W₂=e₃₀ and W₅=e₂₁₀. Use simultaneous generic t and write yⱼ for the list at uⱼ.

With **one** exceptional tangent, §3 accounts for all four ordinary tangents: there must be all three chosen pairs and a fourth using only 135. Reflect the angle line and reverse the path simultaneously if necessary, so this fourth pair is 13. Their order now forces

              60°:13,      a=120°:14,      s=240°:24,      c=300°:25.

Both y₀,y₃ must send throughout the open interval on generic samples. Indeed I₁,I₃ contain [0°,60°], ruling out activations using either letter. The remaining pair 45 fails because the true 4 directions 120°,240° have opposite signs on u₀. Thus y₁,y₂,y₄,y₅ are nonsenders. The two true 2 directions 240°,300° have opposite projections onto u₁. Hence y₁ and y₄ must use 4, leaving y₂ and y₅ to use 2 by adjacency, since every active pair uses 2 or 4.

In particular W₂,W₅ both retain 2 and 4, by taking the limits at zero of y₂,y₅ and at 60° of y₁,y₄. Yet W₂ must retain either 14 or 25 on its ordinary diameter. Its corresponding arm through Y contains 4 or 2 and lies strictly outside the disk of W₅ off Y. Both 4 and 2 have a true direction 240° strictly toward W₅. This is impossible.

## 5. Two exceptional tangents, including the width tie

Now all three arcs I₁,I₃,I₅ contain [0°,60°]. Thus y₀,y₃ send on the open interval by §2 and y₁,y₂,y₄,y₅ are nonsenders. Also 60°<a<180° and 240°<c<360°, by the short arcs I₁,I₅ and their respective disjointness from I₂,I₄.

For sufficiently small t>0, y₁ and y₄ must use 4. Indeed at u₁ the projection of c is strictly positive, as is that of 0° belonging to both I₁,I₃. Thus neither 12 nor 23 can have opposite full signs. This forces 2 at y₂,y₅. For t sufficiently close to 60° from below, y₂,y₅ must use 2: on u₂ the projection of a is strictly positive, as is that of 60° belonging to both I₃,I₅, ruling out 34,45. Thus y₁,y₄ use 4. Again W₂,W₅ retain both 2 and 4. No constancy between these two short intervals was assumed.

The ordinary diameter has tangents 120°,300°. Neither can be 24 since both endpoints retain both letters. Hence by §3 the pairs are respectively 14 or 13, and 25 or 35, with 13 and 35 not both possible. If 14 and 25 occur then a=120°, c=300° and s is strictly between them, pointing strictly toward W₅. The contradiction by the arm at W₂ is exactly as in §4.

Reflect across the direction of bearing 30° and reverse the path if needed to take the remaining case as 13 at 120° and 25 at 300°. This preserves the two exceptional directions as a set, the order convention for I₄,I₂ and the retention of 2 and 4 at the ordinary diameter. Here c=300° and 120°<a<s<300°. Thus W₂ cannot retain 25, since its 2 arm would straddle W₅ using s. So W₂ omits 5. For t approaching 60° from below, y₁ uses 4 and must therefore be 34. But the true 3 direction 120° has strictly negative projection on u₁ at these offsets, as does the true 4 direction s. This contradicts the activation of 34 and completes the proof.