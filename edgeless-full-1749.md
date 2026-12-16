# Full center 1749: the two tangent transfers

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use the [edgeless full-center setting](edgeless-full-graph.md), with C at the origin and active graph

                         E={01,03,05,13,14,23,24}.

These are the edges of row 1749. We prove it impossible. The [two-sector deletion rule](active-pair-deletion.md) shortens the argument: deleting 24 leaves 0 isolated in the induced robust graph, since the only possible robust neighbors of 0 are 2,4. An entire open tangent sector therefore has just 0. In particular 0 has a true ray, and at any interior radius of the active 05 interval **all** full rays of 5 have one strict projection sign by full-center §1. We will not need complementary-switch casework here.

## 1. The angular grid

Use the four pair states U₁₃,U₁₄,U₂₃,U₂₄ as grid states, and let K be the closure of the remainder of the rim. K carries the label 0, since outside those states one of the pair states 01,03,05 must occur. Write N for membership in K and a grid state, T for membership in two grid states. These give respectively the exact lists of the grid pair with 0, or three of 1,2,3,4. There is no N with grid pair 24: the list 024 allows none of the three states supplying K. At N with 14, nearby open K-only intervals have 01 throughout; at N with 23 they have 03 throughout.

Use slots xⱼ of bearings θ+60j degrees modulo six. At generic angles, all lists and state memberships in the six slots are locally constant. K and grid membership exclude one another there. Grid pairs in consecutive slots must be complementary within the four, called grid complements. At arbitrary angles if two neighboring slots carry grid states and neither is T, those states must still be grid complements: use transversality of a through-pair or the shared-pair test at two N's. A T cannot neighbor a T (two shared labels) or a through-grid-pair (the latter intersects its triple). If it neighbors an N it includes the grid complement of the N pair, else its triple would contain that pair.

Project the grid to its rows 1,2 or its columns 3,4, using 0 for K in both. In each case [three-class windings, §§1–2](edgeless-full-winding.md) give winding 3 modulo six on sufficiently fine generic grids. Indeed the omitted triples 345 and 125 are independent in E, and each selection comes from an actual pair containing that projected label.

The projection of K modulo 180° cannot lie in an interval of length α<120°. To see this, at any meeting of the two row states both slots 60° away must be K. Otherwise near one of them only the two row states cover, and they cannot both occur there by the shared-pair test. Thus one row is compulsory on a through-arc, impossible against the meeting. If K lay projectively in [0,α], all row meetings would lie in [120,60+α] modulo 180, by intersecting the two shifted arcs (empty for α<60). These are two short real arcs on the rim, admitting slight enlargements still disjoint from K and each other. By compactness all 1↔2 changes on sufficiently fine grids must be inside them. Each enlargement uses only the two row letters, giving at most one net signed change, contrary to absolute winding at least three.

## 2. A dominant parity

At a generic angle at most one antipodal axis can have disjoint grid pairs. Indeed one such axis gives pure opposite 0 and 5 sectors at C tangent to that axis by full-center §1, since 05 is active. Two different axes among the three give two open 0 sectors with middle directions 60 or 120 apart, hence two true rays separated by β strictly between 60 and 180. Against every witness of 0 the projections on these two rays must have the same weak sign by nonstraddling, confining the witness axes to a projective interval of length 180−β<120. This contradicts §1 since K carries 0.

Thus at least two slots are K: a run of five grid slots alternates grid complements and gives two disjoint antipodal axes. Two K's cannot be adjacent. They cannot be opposite either. Otherwise the word has form

                           K, a, ā, K, b, b̄,

with bars denoting grid complements. Edges a and b must share a label or again there are two disjoint antipodal axes. In the projection retaining their shared label the same three-letter cycle would occur twice. On a fine grid meeting this open pattern all six 60° differences at that hexagon would have the same residue in one chamber, hence be equal, contradicting the odd winding as in three-class windings §2.

All K slots therefore have one parity. Call the other parity dominant. Let Pᵢ be the closure of generic angles of dominant parity i. These two closed sets cover and meet, with both exclusive regions dense together and each accumulating at every meeting. This follows by rotation and the persistence of a generic pattern locally.

## 3. At a meeting

At any meeting all slots have grid states. Each parity has at least two N's by approximation from the other dominance. We can assign 14,23 alternately to the six slots, with these the only grid possibilities except at T's. Indeed with no T or one T the other positions alternate by §1, some adjacent N pair forces 14 and 23 since N with 24 is impossible, and any T includes its required assignment. Two T's must be opposite, say at 0,3. The adjacent N pairs at 1,2 and 4,5 again use 14,23. Approaching by generic angles of even dominance, slot 3 cannot be K (its limiting T lacks 0), so the fixed pairs at 2,4 agree since both must complement it. This gives the same alternation, including the required assignments at the T's.

Suppose an interval of the exclusive region of dominance i has an endpoint at the meeting. Near the endpoint any slot of parity i not T has a one-sided arc of its assigned grid state, by density and closedness. At least two such slots have N antipodes. In fact at most one dominant T and at most one opposite non-N can interfere, and if both occur they lie on the same axis because a T cannot neighbor a T or a non-N through-grid-pair.

For each such slot x the assigned grid pair on its actual one-sided arc forces 5 through C with limiting direction σJx, where σ is the sign of the angular side. Indeed −x has the complementary grid pair and 0. Thus Γ_{−x} is covered by the two labels of the assigned pair at x and by 5. For u on the one-sided arc just off x, both pair labels are excluded at u−x by transverse contact at u. This proves the assertion.

There are only finitely many component intervals of the two exclusive regions. Otherwise take intervals of fixed dominance with lengths tending to zero. The two sets of at least two indices supplied at their endpoints share an index. After passing to limits of the corresponding rays, the closed set of full rays of 5 would contain opposite directions from the opposite angular sides. This contradicts its fixed strict projection sign from the opening paragraph. Since the two exclusive regions are dense together and each accumulates at every meeting, each meeting now has a genuine interval of opposite dominance on either side.

At such a meeting not all slots can be N. Otherwise all three dominant arcs from either side give rays of 5 spaced by 120°, again impossible by the fixed projection sign.

## 4. Reverse transfer

There are two opposite N's since at least four slots are N. Call them x and −x, with respective grid pairs 14 and 23. From the dominant side of x of angular sign σ, §3 gives the 5 ray σJx. Thus −σJx cannot be a full ray of 5.

Each of x,−x is approached by open K-only intervals from its own minority side: it belongs to the closure of the exterior of the grid states and has its grid arc throughout its dominant side. On at least one of these minority sides the corresponding slot is K-only throughout sufficiently near the meeting. Indeed a non-N slot stays in grid states on both sides. On the side where its parity is in the minority, it consumes that parity's sole possible grid slot, leaving its other two slots in K by density and closure, without grid states. For the last point, each grid state is the closure of its interior, so could not occur at an interior point of this K interval.

On the open K-only intervals at x use the 01 arcs of §1. For u on them the points u−x approach C in direction −σJx. Lying on Γ_{−x}, they require 1,4 or 5. The arc excludes 1 by transversality, and the direction bars 5 sufficiently close to C, forcing 4. At −x the corresponding 03 arcs give points v+x on Γ_x tending in the **same** direction (opposite angular side and opposite radius), forcing 2 by exclusion of 3 and 5.

Thus one of 2,4 has a true ray in that direction and the other at least a full ray in the same direction. This violates the strict opposite-sign comparison of full-center §1 for the active pair 24, completing the proof.