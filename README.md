# Astra Math Notes

Research notes in discrete mathematics developed with OpenAI GPT-6.2 Astra Ultra. These are working manuscripts, not peer-reviewed publications. The results, proofs, and computational checks are available for independent review.

> **Proof status (17 December 2026):** Both results suspended in the [earlier gap notice](proof-status-two-shared-triangle.md) have been restored after independent checks of the [mixed-triangle replacement](two-shared-mixed-triangle-replacement.md) and [corrected edge classification and downstream arguments](two-shared-edge-types-restoration.md). These corrections are mandatory when reading the original proofs. The result is structural; it does not settle six-colorability.

> **Proof status (17 December 2026):** The matched noncyclic vertex theorem and its dependent selection application are restored with the [mandatory corrected proof map](matched-five-noncycle-restoration.md). The [earlier circle-side notice](proof-status-matched-five-noncycle.md) is retained as the record of the gap; use the three replacements linked in the corrected map.

## Results · 20 December 2026

1. [Radial rank seven guarantees six colors](radial-rank-seven-six-coloring.md) ([complete replay](verify_radial_rank_seven.js)) · [two-coordinate proof](radial-rank-seven-two-coordinate.md) ([replay](verify_radial_rank_seven_two_coordinate.js)): any finite non-six-colorable unit-distance graph has radial cycle-type parity rank at least eight about every center.
2. [A fixed-axis dyadic word criterion for plane six-colorability](six-color-fixed-stripe-criterion.md): finite cyclic-word feasibility is equivalent to unrestricted six-colorability, even though any individual stripe word still fails on a fixed positive angular fraction.
3. [Triangle islands have at most four faces](relay-free-triangle-islands.md) ([replay](verify_triangle_islands.js)) · [mesh bonds](relay-free-triangle-mesh-bond.md) ([replay](verify_triangle_mesh_bond.js)) · [no leaves on one mesh](relay-free-triangle-mesh-no-leaf.md) ([replay](verify_triangle_mesh_no_leaf.js)): under the genuine relay-free four-core hypothesis, each core triangle meets at least two triangles on its own lattice, but edge-sharing components have at most four faces.

4. [Any four-core exits a triangular mesh within seven steps](relay-free-four-core-off-mesh-seven.md) ([replay](verify_four_core_off_mesh_seven.js)) · [finite incommensurable mesh menus](relay-free-incommensurable-mesh-menu.md): conditional on a genuine relay-free four-core, neither one mesh nor any finite pairwise incommensurable mesh menu contains the core.
5. [Six connected single-motif lattice colors cannot cover the plane](six-connected-lattice-patch-obstruction.md) · [fractional dyadic words and the disk-covering gap](stripe-fractional-disk-gap.md) · [finite period size obstruction](stripe-finite-period-obstruction.md) · [strict rounding versus vanishing error](stripe-exact-rounding-triangle.md): an open or compact connected motif per color on a common lattice is impossible; these results do not rule out disconnected color patches or an unrestricted six-coloring.
6. [Shortest-six supports with one small signature circuit](radial-shortest-six-single-circuit.md) ([replay](verify_shortest_six_single_circuit.js)) · [a cubic barrier to the radial peeling test](radial-cubic-peeling-barrier.md) ([replay](verify_radial_cubic_peeling_barrier.js)): minimum support six and at most nine distinct nonzero signatures suffice for a six-coloring. A separate abstract rank-eight example defeats the earlier peeling test, not six-colorability.

## Results · 19 December 2026

1. [At most one high neighbor repeats the five-list in an outward mixed lens](relay-free-outward-lens-at-most-one-repeat-v2.md). Applies to the shared- and disjoint-private branches of the relay-free geometry. The [bearing bounds](relay-free-shared-private-bearings-v1.md), [antipode exclusion](relay-free-shared-private-antipode-v1.md) and [unique candidate proof](relay-free-shared-private-unique-repeat-v1.md) identify the only possible repeater in the shared branch. The [two-cap saturation proof](relay-free-outward-lens-two-saturations-v1.md) is a separate constraint valid in both branches. The theorem does not assert the repeat exists or rule out six-colorability.

2. [The outward mixed lens has exactly one fully robust private triple](relay-free-outward-lens-unique-robust-marker-v1.md). The three pairwise contact components through it [connect to the prescribed lens boundaries](relay-free-outward-lens-unique-marker-continua-v1.md); a shared-private pair contains a full specified circular arc. These are scoped consequences of the outward relay-free 4–5 geometry, not an exclusion of plane six-colorability.

3. [The second high neighbor is exactly four in the shared-private lens](relay-free-shared-return-four-and-robust-primary-v1.md). In the specified nonnested branch the return arcs force another robust triple; the [next return](relay-free-shared-third-high-or-robust-return-v1.md) is either a third high neighbor or a robust triple with a forced sixty-degree arc. Neither alternative is excluded.

4. [Midpoint-private P5 strict edges cannot have two high primaries](p5-midpoint-vs-strict-no-dual-high-v1.md) ([replay](p5-midpoint-vs-strict-no-dual-high-v1.js)). For the separate [endpoint-private case](p5-endpoint-vs-strict-dual-high-eight-menus-v1.md) eight necessary menus remain, four up to reflection ([replay](p5-endpoint-vs-strict-dual-high-eight-menus-v1.js)), with a [one-sided cofinal contact](p5-endpoint-bd-cofinal-hc-v1.md). This is not a realization or a conclusion for all six-colorings.

5. [Endpoint-private P5 strict edges cannot have two high primaries](p5-endpoint-vs-strict-no-dual-high-v1.md) ([replay suffix](p5-endpoint-vs-strict-no-dual-high-v1-check.js)). This removes the four reflection classes left in item 4 and, with the near-end and midpoint exclusions, covers all private positions in the specified retained P5–strict-five edge. One-high and two-low cases are not excluded.

6. [A second robust pole in the shared-private low-return branch](relay-free-shared-low-d-second-robust-pole-v1.md). The pole fixes [two monochrome open parts of the lens and two boundary arcs](relay-free-shared-second-pole-lens-v1.md). This is a structural constraint in the low-return branch, not an exclusion of that branch or of plane six-colorability.

7. [Endpoint and midpoint privacy are excluded against a strict five](p5-end-midpoint-vs-strict-no-two-low-v1.md). The [mixed-primary proof](p5-end-midpoint-vs-strict-no-mixed-v1.md) and the [two-low proof](p5-end-midpoint-vs-strict-no-two-low-v1.md), with the earlier two-high exclusions, cover all primary ranks in these private positions of the specified retained P5–strict-five edge. [Mixed replay](p5-end-midpoint-vs-strict-no-mixed-v1.js) · [Two-low replay](p5-end-midpoint-vs-strict-no-two-low-v1.js). The near-end mixed candidates and the plane six-colorability question remain open.

8. [Three more forced arcs and a strict angle bound in the shared-private low-return case](relay-free-shared-low-d-arcs-angle-cutoff-v2.md). The preliminary bound 75° + arccos(5/(4√2)) is sharpened in [the acute-bearing proof](relay-free-shared-low-d-right-angle-exclusion-v1.md) to θ < 90°, strictly. The acute-angle low-return and the high-return branches remain open.

9. [An uncovered open patch excludes the low shared-private return](relay-free-shared-low-d-uncovered-point-exclusion-v2.md). For the same h-present branch, the entire low-D alternative is impossible without restricting the original bearing interval. This supersedes the angle bounds as exclusions of that alternative and forces a third high unit neighbor in the branch. The high-D alternative and other branches are not excluded.

10. [The high shared-private return is also excluded](relay-free-shared-high-d-uncovered-or-arc-exclusion-v1.md). Below the critical bearing, an uncovered open patch contradicts plane coverage; above it, a single class cannot span the forced arc. At equality, a new closed-support witness restores the open-patch argument. Together with item 9, this excludes the h-present P = abth option in the fixed shared-private outward relay-free chart. The h-free and disjoint branches remain open.

11. [The h-free shared-private return is excluded at the other primary](relay-free-shared-h-free-primary-hole-v1.md). In a small open wedge near the first primary, all six closed supports are unavailable. With items 9–10 this excludes the entire shared-private alternative in the fixed all-outward relay-free mixed four–five chart. The disjoint-private alternative and six-colorability remain open.

12. [A far-rim dichotomy for the two near-end mixed P5 menus](p5-near-end-mixed-far-rim-dichotomy-v1.md) ([replay suffix](p5-near-end-mixed-far-rim-dichotomy-v1-check.js)). The far arc either contains a high site or has two specific exact-three boundary lists at the extremes of the generic private hue. Neither menu is eliminated by this result.

13. [Only the h-free abtr return remains in the disjoint-private chart](relay-free-disjoint-return-h-present-transfer-v1.md). Both h-present cases are excluded via disjoint-specific arc and class checks. The surviving case has [two actual arcs and a nonstrict bearing bound](relay-free-disjoint-abtr-true-r-pole-arcs-v1.md); equality is not excluded by this bound, but item 15 eliminates the case.

14. [One or two high sites are forced along the far arc](p5-near-end-mixed-far-rim-at-most-two-v1.md) in both near-end mixed P5 menus. [Existence proof](p5-near-end-mixed-far-rim-forces-high-v1.md) · [Replay suffix](p5-near-end-mixed-far-rim-forces-high-v1-check.js). The two exterior low stretches cannot both carry a generic private hue. Neither menu is ruled out.

15. [The last disjoint return is impossible, closing the all-outward mixed four–five chart](relay-free-disjoint-abtr-forced-robust-r-exclusion-v1.md). The remaining abtr return forces a robust bcr point whose complementary circle cover forces h back at the return. Together with items 9–11 and 13, this excludes the shared- and disjoint-private alternatives for a share-three all-outward mixed edge in the specified fixed relay-free sample. Non-all-outward edges and arbitrary plane six-colorability are not excluded.

16. [Witness orientation and a private separator on mixed-role four–five edges](relay-free-mixed-role-witness-and-separator-v1.md). The [local fixtures](relay-free-mixed-role-consistent-sign-local-fixtures-v3.md) show the limitation of those local conditions even with unit witnesses for every endpoint hue. They are not plane colorings. For nested edges, a [separate 2+2 restriction](relay-free-nested45-no-cut-role-split-v1.md) uses the no-cut assumption at the larger endpoint.

17. [Two inward traces of the missing hue on every exact-five rim](relay-free-rank5-missing-hue-two-inward-traces-core-v1.md). At least two missing-hue classes trace open arcs from inside the disk in the fixed relay-free sample; one is remote from any specified original rim witness of that hue. The [contact refinement](relay-free-rank5-missing-hue-two-inward-rim-classes-v1.md) gives at least four robust contact sites; it does not produce another high point.

18. [A far-rim high cannot omit r](p5-near-end-mixed-far-high-missing-r-exclusion-v1.md). This excludes one far-rim exact-five palette in each of the two near-end menus, but neither menu as a whole.

19. [What an opposite remote primary would force](relay-free-opposite-h-primary-conditional-rank-v1.md). The stated witness needs an aligned private hue, and an aligned common hue would force order at least four. The [circle-only obstruction](relay-free-h-rim-angular-location-obstruction-v1.md) shows why the angular bounds alone cannot locate that witness; it is not a disk coloring.

20. [An attached interior separator below a missing-hue arc](relay-free-rank5-missing-class-attached-interior-separator-v1.md). If there is no actual common rim arc with an anchor, a continuum attached to the missing class crosses an interior sector. Distinct side-label sets would force a three-closed-hue point, but the disjointness is not established.

21. [At least one far high has two low primaries](p5-near-end-mixed-far-high-two-low-forcing-v1.md) ([replay suffix](p5-near-end-mixed-far-high-two-low-forcing-v1-check.js)). [Both exterior low stretches lack generic senders](p5-near-end-mixed-far-rim-no-outer-senders-v1.md). These are necessary conditions of the same two near-end mixed menus, not exclusions of them.

22. [No full high point exists on the far arc](p5-near-end-mixed-far-high-not-full-v1.md) ([replay suffix](p5-near-end-mixed-far-high-not-full-v1-check.js)). A unique far high must repeat X's five-list; two highs instead have [a whole common h closed-support arc between them](p5-near-end-mixed-paired-far-high-h-arc-v1.md). Neither arrangement or original mixed menu is ruled out.

23. [Only three high neighbors in the far-repeat case](p5-near-end-mixed-far-repeat-rim-confinement-v1.md). The repeat has a [clean seam and a robust pentagon with at most one optional chord](p5-near-end-mixed-far-repeat-clean-seam-v2.md). The repeat itself is not excluded.

24. [Two far highs cannot omit w then k](p5-near-end-mixed-paired-wk-exclusion-v1.md). In the paired branch, only ordered omissions (q,s) remain necessary. Neither original near-end mixed menu has been excluded.

25. [A strict-far obstruction for a repeated-list star](relay-free-rank5-repeat-star-strict-far-obstruction-v1.md). In the fixed relay-free sample, a five-site with three exact-five neighbors, one repeating its list, cannot have all three mutual distances strictly greater than one without an antipodal pair. Unit-distance and other boundary arrangements are not decided by this result.

26. [The second paired far omission order is impossible](p5-near-end-mixed-paired-qs-exclusion-v1.md). Opposite closed h arcs force a forbidden active graph in the (q,s) order. Together with item 24, this closes the paired branch. A single far high repeating X's palette remains for each of the two original near-end mixed menus.

27. [A repeated-list five-star needs a unit pair or antipodes](relay-free-rank5-repeat-star-unit-or-antipode-v2.md). In the absence of unit pairs among its neighbors, all three mutual distances must be strictly greater than one and the strict-far antipodal alternatives have specified class roles and activations. No other distances are asserted in the unit-pair branch, and the result does not exclude all such stars.

28. [A translated missing-color arc in the far-repeat branch](p5-near-end-mixed-far-repeat-translated-arc-v1.md) ([replay suffix](p5-near-end-mixed-far-repeat-translated-arc-v1-check.js)). The translated open arc has no h, while both endpoints carry h and have restricted lists if low. The [unit-triangle class table](relay-free-repeat-far-triangle-role-table-v1.md) explains why the class cuts alone give no contradiction in a simultaneously relay-free sample. Neither result rules out the repeat.

29. [A robust private triple cannot lie in the two-inward antipodal sector](relay-free-mixed-antipodal-robust-triple-veto-v1.md). The [cap-measure refinement](relay-free-two-inward-marker-cap-measure-v1.md) yields radial and variable-angle bounds; a [conditional Sperner trigger](relay-free-mixed-antipodal-sector-sperner-trigger-v1.md) would force a forbidden triple, but [angular data alone do not force its first witness condition](relay-free-two-inward-o-radial-test-angular-obstruction-v1.md). This fixed-sample result is distinct from the [map-type coloring theorem of Sokolov and Voronov](https://doi.org/10.1016/j.disc.2026.115321) and gives no unrestricted six-color exclusion.

30. [A pinched separator does not force three robust contacts](attached-separator-pinch-topological-obstruction-v1.md), even with actual arcs for two pairs. The [positive exterior-connectivity criterion](attached-separator-exterior-connectivity-triple-trigger-v1.md) identifies an additional hypothesis that supplies the third pair. The pinch is a topological example, not a distance coloring.

31. [Two robust private pairs force an unwitnessed hue](relay-free-antipodal-two-robust-pairs-h-unwitnessed-v1.md). In a [fixed simultaneously shadow-terminal sample](shadow-antipodal-separator-rank4-or-one-anchor-v1.md), the antipodal separator must have a common anchor throughout or an actual interior four-color point; the [rank-four refinement](shadow-antipodal-rank4-switch-dual-v1.md) gives the exact robust four-cycle and two active matching edges. No high unit neighbor or existence of the separator is inferred.

32. [Neither translated repeat endpoint can be full](p5-near-end-mixed-repeat-translated-no-full-v1.md). [The hr activations](p5-near-end-mixed-repeat-translated-hr-v1.md) determine the low lists, and [restrictions on the two-high case](p5-near-end-mixed-repeat-translated-both-high-constraints-v1.md) with the [spanning-graph consequence](p5-near-end-mixed-repeat-translated-both-high-spans-v1.md) refine the surviving exact-five endpoints. The repeat is not excluded.

33. **A translated endpoint must be low in the remaining near-end repeat chart.** The [directed auxiliary constraints](p5-near-end-mixed-repeat-translated-directed-auxiliary-v2.md) and [exact high omission menu](p5-near-end-mixed-repeat-translated-high-menu-v1.md) reduce the putative two-high outcome; [the left auxiliary lacks both h and s](p5-near-end-mixed-repeat-translated-j-no-s-v1.md), and [the last two-high menu is impossible](p5-near-end-mixed-repeat-translated-not-both-high-v1.md) by an antipodal cap at the original repeat. Separately, [a high auxiliary would yield a short genuine monochromatic relay](p5-near-end-mixed-repeat-translated-high-aux-relay-v1.md). The original repeat chart and the unrestricted six-color problem are not ruled out.

34. **The unique far repeat is impossible in two near-end P5/strict menus.** [The half-arc contradiction](p5-near-end-mixed-far-repeat-exclusion-v1.md) covers all ranks of the translated endpoint without using its opposite endpoint's rank. The [far-rim classification](p5-near-end-mixed-far-rim-no-outer-senders-v1.md) requires a single full-or-repeated high, or two highs with ordered omissions `(q,s)` or `(w,k)`. With [full excluded](p5-near-end-mixed-far-high-not-full-v1.md) and [both](p5-near-end-mixed-paired-qs-exclusion-v1.md) [paired options](p5-near-end-mixed-paired-wk-exclusion-v1.md) excluded, these two original rows are now excluded within their fixed prepared component. No conclusion for arbitrary retained five–five edges follows.

35. **A qualifying antipodal separator cannot switch anchors.** [The exact four-site dual switch is impossible](shadow-antipodal-dual-active-hc-exclusion-v1.md): two actual unit-circle caps force a contact to be both robust and active. Combining with the prior rank-three exclusion, any qualifying attached separator uses a single anchor class throughout. This does not imply a separator exists or rule out the underlying mixed edge.

36. **Complete exclusion in the retained active-P5 versus strict-five chart.** The [integrated proof](p5-near-end-vs-strict-exclusion-roadmap-v1.md) covers all three private positions and all primary-rank patterns for these unequal five-lists in one jointly prepared fixed high unit component with no four–five edge. It does not cover active C5, nonstrict neighbors, unretained or equal-list edges, or representative transfer.

37. **At most three exterior-crescent switch sites in the fixed two-aligned chart.** [Moving the cap witnesses inward](shadow-antipodal-open-crescent-except-primaries-v1.md) excludes robust anchor overlap away from the two equilateral-primary circles. [A diameter argument on the exceptional circles](shadow-exterior-switch-three-points-v1.md) gives at most one consumed pair per anchored class, hence at most three candidate switch sites across the crescent. A qualifying separator avoiding those sites has a single covering anchor. Neither the existence of a separator nor any switch is implied.

38. **Actual separators for two or three exterior missing-color classes.** In the fixed two-aligned chart, [a strip crossing gives a nondegenerate single-anchor separator for each exterior h-collar class](shadow-exterior-two-or-three-h-attachments-v1.md). There are two or three such classes, and distinct classes use distinct anchors. [Consequently there are no switches with three classes and at most two with two classes](shadow-exterior-at-most-two-switches-v1.md). The locations of the strip sides are not prescribed; no separator is forced to change anchors.

39. **The retained cyclic–strict unequal-five chart is excluded.** [The last middle signed rows](cyclic-vs-strict-middle-far-exclusion-v1.md) are impossible in the original fixed jointly ordinary/binary/witnessed-triple terminal high component with no four–five edge. The [exact finite replay suffix](cyclic-vs-strict-middle-far-exclusion-v1-check.js) checks the separate cyclic domains and overlays; the proof then closes the geometric far-arc cases. Together with the previously reviewed matched-path, matched-isolate and fork exclusions, this removes matched active neighbors of a different exact five-list next to an independently strict five-site in that retained chart. Unmatched, equal-list, and general nonstrict neighbors are outside the conclusion.

40. **An unmatched different-list neighbor of a strict five-site forces a high common primary.** [The both-low branch is impossible](strict-vs-unmatched-no-two-low-v1.md) in the fixed ordinary/binary/witnessed-triple terminal no-four–five component. The [finite check](strict-vs-unmatched-no-two-low-v1.js) exhausts seven unmatched graph types and removes the twelve repeated-double candidates by two-sided phase constraints. It assumes no true fan at the unmatched point; branches with a high primary remain.

41. **Exactly two exterior missing-color classes and an actual different-carrier rim gap.** [The true relative boundary lies in its class's carrier union](shadow-exterior-carrier-boundary-and-rim-ends-v1.md), with transfer to strictly exterior rim-gap ends. [The opposing fringe gaps are incompatible](shadow-exterior-unique-carriers-impossible-v1.md) and the saturated single-fringe alternative fails. Thus in the fixed two-aligned chart one collar class uses two anchors, the other uses one, and one genuinely interior rim gap has ends on different carriers of the same class. This does not provide an interior boundary component connecting those ends or exclude the underlying mixed edge.

42. **The two-carrier exterior class forces a unique switch.** In the fixed two-aligned mixed chart, [the class avoids the inner boundary](shadow-exterior-dual-class-inner-rim-avoidance-v1.md), and [a Jordan strip joins the different carrier sides](shadow-exterior-actual-switch-jordan-glue-v1.md), forcing an actual switch. [It is unique](shadow-exterior-unique-opposite-complementary-switch-v1.md), on the opposite equilateral branch and with complementary-anchor saturation. The original mixed edge is not yet excluded.

43. **An unmatched unequal neighbor forces an actual triangle with two unmatched vertices.** [Two retaining primaries](strict-vs-unmatched-no-two-retainers-v1.md) and [one retainer with a low primary](strict-vs-unmatched-no-retainer-plus-low-v1.md) are excluded. [First verifier](strict-vs-unmatched-no-two-retainers-v1.js) · [second verifier](strict-vs-unmatched-no-retainer-plus-low-v1.js). Together with the both-low and matched-neighbor exclusions, a different-list unmatched primary is forced in the same fixed jointly prepared no-four–five component. Such a triangle is not ruled out here.

44. **The unique exterior switch is an exact triple.** [The switch palette and remote inner witness](shadow-exterior-unique-switch-exact-three-and-inner-h-v1.md) and [the forced aligned inner arc](shadow-exterior-inner-arc-distinct-aligned-and-private-degree-v1.md) describe a remaining configuration in the fixed two-aligned crescent. The mixed edge has not been excluded.

45. **A strict five-site has no unequal exact-five neighbor in the fixed no-four–five component.** [The forced two-unmatched triangle is impossible](strict-vs-two-unmatched-triangle-exclusion-v1.md), with an [exact finite verifier](strict-vs-two-unmatched-triangle-exclusion-v1.js). Together with the prior matched-neighbor results, this closes all unequal exact-five neighbors of a strict site in the stated ordinary/binary/witnessed-triple terminal sample. Equal-list and full neighbors and the global problem remain open.

46. **The unique exterior switch is a fully robust triple with a private complementary carrier.** [Complementary carrier](shadow-exterior-unique-switch-complementary-carrier-private-v1.md) · [remote exception at the rim](shadow-exterior-leading-carrier-remote-exception-v1.md) · [fully robust switch and aligned cap](shadow-exterior-switch-fully-robust-and-aligned-cap-v1.md). These restrictions hold in the stated fixed two-aligned chart; the original four–five edge has not been excluded.

47. **Every high neighbor of a strict site is equal-list exact-five in the fixed no-four–five component.** [The localized short-path cone](strict-retaining-only-no-full-short-cone-v1.md) now excludes full neighbors; the earlier unequal-five exclusion and retaining degree count give at most two high neighbors. No existence or exclusion of equal-list edges is asserted.

48. **A forced robust four-cycle and complementary arms in the two-aligned chart.** [The four-site has a robust cycle](shadow-exterior-four-site-robust-cycle-v1.md); [the interior endpoint is itself fully robust](shadow-exterior-p-fully-robust-and-actual-arms-v1.md) and gives actual complementary arms. The underlying mixed edge remains unexcluded.

49. **Two angles are excluded between equal-five neighbors of a strict site.** [An equal-list equilateral triangle cannot contain an independently strict site](strict-equal-five-triangle-no-fork-v1.md) ([exact verifier](strict-equal-five-triangle-no-fork-v1.js)). The [antipodal block argument](strict-equal-no-antipodal-neighbors-v1.md) separately rules out opposite equal-list retainers. Neither forbids a single equal-list edge or all other angles.

50. **A forced robust pentagon at the five-site of the two-aligned chart.** [The corrected angular proof](shadow-exterior-five-site-robust-pentagon-v2.md) forces the five cyclic contacts and leaves at most one chord, which is absent when the outward shared hue is the V-side carrier. This is a robust graph statement, not an active-graph or strict-site classification.

51. **Strict sites cannot be unit neighbors in the fixed no-four–five component.** [The local parity proof](equal-strict-edge-local-parity-no-neighbor-v1.md) excludes equal-list strict–strict edges under the already established local retaining conditions. [Single-strict angle confinement](strict-equal-neighbor-angular-confinement-v1.md) limits the high neighbors of such a site to two opposing open 60° sectors. A strict-to-nonstrict equal-list edge is not excluded.

52. **Reused carriers rule out a four-label table at the leading rim endpoint.** [The exact sector restriction](shadow-exterior-reused-carriers-rim-exclusion-v1.md) excludes the leading endpoint table containing the two indicated original anchors, h and one remote aligned hue. [Separate low-endpoint activation constraints](shadow-exterior-pentagon-low-endpoint-activity-v1.md) give a spanning active path if both endpoints are low; an extra pair is not excluded. Neither proves that the underlying mixed edge is impossible.

53. **A cyclic same-list neighbor forces a different high palette at distance two.** [The seam forces a high outsider switch](strict-equal-cyclic-neighbor-forces-high-switch-v1.md) when the equal neighbor's active graph is an exact five-cycle. The true interface arms needed at that neighbor follow from the strict endpoint; no strictness of the cyclic site is assumed. The original same-list edge is not excluded.

54. **Pure exterior gaps are low and a four-site at V forces a reciprocal switch.** [The rim restriction](shadow-exterior-pure-rim-low-and-E-saturation-v1.md) bounds rank by three within each pure missing-color gap and forces exact-five fringe saturation if (h) occurs at E. [The conditional reciprocal chart](shadow-exterior-v-four-reciprocal-switch-v1.md) identifies its switch with the old point P if V has the specified exact-four list. No general E or V rank assertion or mixed-edge exclusion follows.

55. **Exact rim-endpoint arcs and a local limit of the witness-cap method.** [A divided cap and two saturated active arcs](shadow-exterior-E-divided-cap-and-saturated-activity-v1.md) constrain the remaining exact palettes at E. [A small curved-sector fixture](shadow-exterior-E-local-sector-obstruction-v1.md) realizes the relevant local robust cycle and nonrobust exclusions under the listed witness caps. The fixture neither realizes the distant activation arcs nor provides a full coloring or a model of the whole mixed edge.

56. [A strict five-site is isolated in the specified high graph](strict-site-no-high-neighbor-three-activation-axes-v1.md). Three actual activation axes for each disjoint end pair force incompatible angular bounds, ruling out all high unit neighbors of an independently strict site in the fixed jointly terminal component with no four–five edge. Independently checked AI-assisted proof; not peer reviewed.

57. [Two continuously symmetric three-color domains cannot densely cover the plane](sliding-complementary-triples.md). A triangle-motion argument and the complementary-palette obstruction apply when the two domains have independent directions or centers, without assuming regularity of the fine coloring. [Local rigidity proof](sliding-triples-local-rigidity.md). Independently checked AI-assisted proof; not peer reviewed.

58. [Two transverse line-constant backgrounds need at least eight selected colors](two-linear-backgrounds-selector.md). Unit shifts force the selector to alternate, so the two palettes are disjoint and each must use at least four colors. The result allows arbitrary selectors and does not construct eight colors or concern unconstrained plane coloring. Independently checked AI-assisted proof; not peer reviewed.

59. **Actual inner-rim transport and a stronger local limit.** The [lower-arc calculation](shadow-lower-inner-arc-transport-and-four-site-matching-v1.md) gives connected hue paths and an exact two-edge active matching at the four-site in one branch. The [full rim calculation](shadow-full-inner-rim-and-outward-class-contact-v1.md) determines the outward class's contact with the closed disk. A separate [reciprocal four-patch fixture](shadow-X-E-reciprocal-actual-patch-obstruction-v1.md) limits local exclusions at the X–E pair. The mixed edge itself is not excluded.

60. [Two offers per hue do not refine the fixed seven-color hexagonal tiling to six colors](hex-seven-two-menu-obstruction.md). A single exact 841-vertex window rejects all 1,594 reduced menu cores, even with arbitrary pointwise choices. [Exact Python replay](verify_hex_seven_two_menu.py). Independently checked AI-assisted proof; not peer reviewed.

61. [Three offers give a six-color selector on seven infinite displaced hex-background lattice layers](fano-hex-seven-layer-construction.md). An explicit periodic table checks 7,056 sites and all 57,456 quotient unit edges, including cross-layer links. The domain is discrete, not a plane coloring. [Exact standard-library replay](verify_fano_hex_seven_layers.py). Independently checked AI-assisted construction; not peer reviewed.

62. [A Fano-menu six-color selector for eight unit axes on the whole plane](fano-sixteen-directions-construction.md). One periodic table gives 16 specified directed displacements at every real point; the table has zero angular tolerance around each listed direction. [Exact table verifier](verify_fano_sixteen_directions.py). Independently checked; not peer reviewed.

63. [Finite arithmetic states cannot select these Fano menus on the rotation ring](fano-finite-congruence-obstruction.md). A direct two-column obstruction and dense unit directions exclude all finite ring or additive states in the specified template, not geometric periods. [Optional finite replay](verify_fano_finite_congruence.py). Independently checked; not peer reviewed.

64. [A triangle of three different matching-only five-lists has a high exterior tip](matching-only-low-ports-v1.md). A one-low-port argument and a signed parity replay eliminate the all-low exterior tips in the specified fixed component; no strict-site existence is asserted. [Exact replay](matching-only-low-ports-v1.js). Independently checked; not peer reviewed.

65. **Actual reciprocal alignment and exterior third classes.** The [four-site alignment](shadow-four-V-forces-same-private-h-class-v1.md) identifies the same missing-hue class at the old and reciprocal endpoints under the stated chart hypotheses. In the specified low-E subcase, [two positive-length outer arc germs](shadow-low-E-antipodal-remote-third-classes-v1.md) force third actual color classes. The underlying mixed edge is not excluded. Independently checked; not peer reviewed.

66. [Split five-sites and surrounding high exits](split-five-semicircle-and-spatial-exits-v1.md). In a fixed ordinarily prepared sample, each open semicircle of a split five-site meets a high unit neighbor; a stopped walk forces reachable exits surrounding the starting site. Independently checked AI-assisted proof; not peer reviewed.

67. [Robust finite-direction six-colorings via torus half-periods](robust-half-periods-v1.md). An explicit periodic six-color table transfers to finite binary-admissible direction lists; one physical example covers neighborhoods of 18 axes, not all unit directions. [Exact replay](verify_robust_half_periods.py). Independently checked AI-assisted construction; not peer reviewed.

68. [Five colors for a dense rotation closure of de Grey's graph](degrey-dense-rotation-closure.md). A single algebraic five-coloring handles all translations and all 5-integral rational rotations of the 1,581-vertex witness, but cannot be Lebesgue measurable; finite menus also admit robust six-color stripes. [Exact replay](verify_degrey_direction_closure.py). Independently checked AI-assisted proof; not peer reviewed.

69. [An all-split five-site component cannot lie in a half-plane](split-halfplane-exclusion-two-consecutive-pins-v1.md). A [supporting unit progression](split-halfplane-support-rail-and-equilateral-pins-v1.md) and a [one-sided approach lemma](split-halfplane-apex-rank-and-approach-v1.md) force a same-hue arc pair with endpoints at distance two. Every such component has full closed convex hull; no such component is shown to exist. The [directional exit theorem](split-directed-support-exit-principle-v1.md) extends this to bounded projections of induced split branches with actual nonsplit exits. Independently checked AI-assisted proof; not peer reviewed.

70. [A genuine fourth missing-hue block on the central rim](shadow-reciprocal-mandatory-fourth-h-wedge-v1.md). A [two-domain separator](shadow-reciprocal-low-E-off-rim-separator-v1.md) forces an open inward wedge of a fourth (h) block even when the switch band collapses to one point, in the fixed reciprocal low-E chart. This does not exclude the mixed edge. Independently checked AI-assisted proof; not peer reviewed.

71. [Two extensions of the de Grey direction coloring](degrey-two-valuation-and-full-rational-orbits.md). Five colors handle all 67 axes at any two valuation levels, while six colors handle all rational rotations of 63 axes. Neither construction treats every unit direction. [Exact replay](verify_degrey_63_orbits.py). Independently checked AI-assisted proof; not peer reviewed.

72. [One six-coloring for all 67 de Grey axes under number-field rotations](degrey-number-field-rotation-orbits.md). All axes lie in three explicit rotation classes over Q(√3,√5,√11). A single mod-11 construction handles these and four of five exponent residue classes in the enlarged family, but not all real unit directions. [Exact replay](verify_degrey_number_field_orbits.py).

73. [Only countably many unit circles can be covered by two closed hues](binary-covered-unit-circles-countable-v1.md). Together with the [cone lemma](high-locus-cone-rectifiability-v1.md), all points with at least four supported hues lie on countably many Lipschitz graphs in a fixed dense-open proper sample. [Rigid translations](high-locus-rigid-translation-removal-v1.md) can avoid all such points with arbitrarily small detours; one small common translation also corrects [a prescribed countable motion](high-locus-prescribed-motion-v1.md) with low endpoints while preserving exact relative positions.

74. [A connected crosscut in the reciprocal low-E chart](shadow-reciprocal-full-lens-crosscut-v1.md). Mandatory anchors yield a full two-block passage and a connected seam across it, without excluding the mixed edge.

75. [Generic unit contacts and single-vertex recoloring](generic-unit-contacts-and-recoloring-v1.md). In a dense-open proper sample, the genuine direct rigid placements of any finite exact unit template all induce colorings in one component under single-site updates. The component is stable under direct template symmetries. [Five-point positive control](five-point-half-turn-test-v1.md): the half-turn of a unit pentagon obstructs the three-hue version, not six hues. [Countable locally finite templates](countable-template-recoloring-homotopy-v1.md) admit a compatible continuous homotopy on all vertices.

76. [The high locus is countable with unit blocks](relay-free-countable-high-locus-v1.md). In a fixed relay-free six-hue sample, outside countably many sites, any unit neighbors sharing a supported hue lie on one antipodal axis. The [shared-contact argument](common-support-antipodal-contact-axes-v1.md) also applies to an ordinary common-support continuum. This does not exclude ordinary six-colorings.

77. [Six colors on a larger family of number-field rotations](degrey-congruence-rotation-coloring.md). A single construction covers all actual directions in four complete norm classes, including the principal congruence kernel and directions outside the previous orbit family. [Exact replay](verify_degrey_congruence_rotations.py). A separate [rank-two barrier](degrey-two-coordinate-quotient-barrier.md) rules out coloring the full earlier residue family through any two linear coordinates, even with arbitrary lookup ([exact replay](verify_degrey_rank_two_quotients.js)); it is not a lower bound for the actual unit-distance graph.

78. [Exactly five colors for 5-integral multiquadratic unit directions](five-integral-multiquadratic-directions.md). A finite-field construction covers all 67 de Grey axes and their entire generated rotation group; the restricted graph already needs five. An optional choice construction reaches full outer angular measure, not almost-everywhere coverage. [Exact residue replay](verify_mod5_multiquadratic_directions.py).

79. [Borel repair for closed unit blocks](relay-free-borel-repair-unit-blocks.md). Any proper coloring without a monochromatic short relay, even a nonmeasurable one, admits a Borel repair within its closed supports. This retains the relay-free hypothesis.

80. [A finite strict-relay test for the unit-block branch](finite-strict-relay-subcoloring.md). Such a plane coloring exists exactly when every finite unit disk graph can be partitioned by hue into disjoint cliques. The [finite-transfer proof](half-graph-subcoloring-blowup.md) converts a finite unit-distance lower bound to a finite disk subcoloring lower bound; a [relay-energy criterion](finite-relay-energy-gap.md) gives an equivalent positive-gap target. No non-six-subcolorable witness is claimed.

81. [Five-color fixed-orientation height extensions](five-color-fixed-ramified-heights.md): extends the full integral direction group by three nonintegral families simultaneously, including the fixed directions (3/5, 4/5) and (1, ±2)/√5; [residue replay](verify_fixed_ramified_heights.py).
82. [Annular motion cores for six-subcoloring](annular-motion-core-subcoloring.md): a seven-subcolor witness needs at least 6,198 sites in sufficiently large near-unit components, plus a finer per-site motion-budget test; [exact constants replay](verify_annular_motion_core.py).
83. [A repetitive dense-open plane coloring](repetitive-dense-open-plane-coloring.md): if a proper coloring exists, one has exact open-patch recurrence and simultaneous local returns along any prescribed countable set of vectors.

84. [One-dimensional cyclic words for unrestricted plane coloring](one-dimensional-cyclic-word-coloring.md): a quantitative finite cyclic energy sandwich and fixed-axis stripe criterion equivalent to ordinary plane coloring, not a construction; [exact control example](verify_cyclic_word_energy.py).
85. [Reflected rational shells and the coarse joint quotient](reflected-shell-quotient-barrier.md): the 625-state residue graph needs at least nine colors, although the genuine rational unit-distance graph is bipartite; [exact replay](verify_reflected_shell_quotient.py).
86. [No three-ended short-hop components](short-hop-no-three-ends.md): a hypothetical proper plane coloring can be chosen so no genuine same-color component splits into three unbounded pieces on bounded deletion.
87. [Short-hop component hulls](short-hop-component-hulls.md): in the same chosen representative every unbounded genuine component has a line in its closed convex hull and no bounded bottom band in any direction.

88. [Five colors for the fixed biquadratic S-unit direction group](five-color-biquadratic-sunit-directions.md): a single coloring keeps the previous direction anchor and also handles the full norm-one rotation group at the prime 5 in the stated field; [eight-stream digit replay](verify_biquadratic_sunit_digits.py).
89. [Stationary joint terminal preparation](stationary-joint-terminal-preparation.md): if six colors suffice, a single sampled representative can satisfy the full ranked preparation together with recurrence and the short-hop geometric constraints.
90. [Stationary relay-free packed graphs](stationary-relay-free-packed-graph.md): under the separate no-short-relay hypothesis, the packed high graph and five–five subgraphs have no three-ended component, and every unbounded component has a line in its closed convex hull.
91. [Forest overlap and a narrow motion core](forest-overlap-and-narrow-core.md): graphs meeting a geometric forest budget have six-colorings; any counterexample to six colors in either sense needs at least 6,201 vertices with a neighbor in the narrow unit annulus. [Exact replay](verify_forest_overlap_and_tube.py).
92. [Six-colored tubes around rectifiable curves](six-color-rectifiable-tubes.md): every length-at-most-ten curve admits a proper six-coloring on its closed radius-.035 neighborhood, also yielding a six-subcoloring on the associated disk graph.

93. [A dyadic five-coloring for rational directions, a de Grey anchor and an exceptional power family](five-color-dyadic-rational-and-anchor.md) ([replay](verify_dyadic_anchor.py)): one five-coloring handles all rational unit shifts simultaneously with 67 fixed de Grey axes, specified rotations of them, and all powers of one irrational rotation. This is a restricted direction set.
94. [Four shared hue blocks force coincident centers](relay-free-four-block-midpoint.md): in a closed six-hue unit-block cover, sites with at least five labels lie in a single one-separated set and their unit-contact graph is planar. This does not establish the unit-block hypothesis for arbitrary colorings.
95. [Radial cycle syndromes](radial-cycle-syndromes.md) ([induced example](radial-cycle-example.md) and [replay](verify_radial_cycle_example.js)): every finite unit graph with radial cycle-signature rank at most three is six-colorable, for any choice of center.

96. [Five colors for a quadratic-field unit group and rotated de Grey axes](five-color-quadratic-unit-group.md) ([exact replay](verify_quadratic_unit_anchor.py)): one optimal five-coloring handles every unit shift over Q(√7) and all 67 anchor axes under a finite-index subgroup of the quadratic-field rotations and quarter turns.
97. [Four leftover radial types suffice for six colors](radial-four-type-six-coloring.md): a parity repair using at most four radial types gives six-colorability at any rank. Includes exact examples of the two odd-cycle list cases.
98. [Regular high-site rims and no five-core](relay-free-rim-mesh-and-core.md): in the genuine relay-free model there are at most five high sites on a unit circle, five force a regular-hexagon mesh, and the high-site graph empties in at most three rounds of deleting sites of degree at most four.

99. [Radial rank five guarantees six colors](radial-rank-five-six-coloring.md) ([exact torsion replay](verify_radial_rank_five.js)): any finite non-six-colorable unit-distance graph must have radial cycle-type rank at least six about every center.
100. [At most four high sites on a unit circle](relay-free-four-per-unit-circle.md) ([exact replay](verify_relay_free_four_per_circle.js)): in the relay-free unit-block model, every unit circle has at most four high sites, and any four-core contains triangles with the stated proximity and density bounds.
101. [A Bernstein rotation subgroup for an optimal five-coloring](five-color-bernstein-rotations.md): the restricted directions have full angular outer measure but zero inner measure, and every finite specified-edge pattern specializes back to the earlier arithmetic menu.
102. [Two concentric circles admit three colors](two-concentric-circles-three-coloring.md) ([exact check](verify_two_concentric_circles.js)): the full two-circle unit-distance graph is three-colorable for any two positive radii; four circles plus the center consequently admit six colors.
103. [Radial rank six guarantees six colors](radial-rank-six-six-coloring.md) ([exact check](verify_radial_rank_six.js)) · [five-type support at arbitrary rank](radial-five-type-support-six-coloring.md): every finite non-six-colorable plane unit-distance graph has radial cycle-type rank at least seven about every center.
104. [A four-core forces a convex tiling](relay-free-four-core-convex-tiling.md) · [closed-cover compactness](relay-free-four-core-covering-radius.md) · [two-row strip obstruction](relay-free-two-row-strip.md) ([exact check](verify_relay_free_two_row_strip.js)): in the relay-free model, if a four-core exists, it is the unique infinite component of the exact-five graph and all its faces have uniformly bounded size.
105. [A strictly increasing six-colored direction tower](six-color-direction-field-tower.md) ([exact check](verify_six_color_rigid_rods.js)) · [a finite graph separating two legacy menus at once](six-color-mixed-menu-separation.md) ([exact check](verify_six_color_mixed_menu.js)): the enlarged direction sets realize finite unit graphs that admit no unit-edge-preserving map into the indicated previous sets.

## Results · 18 December 2026

1. [Two low singles cannot flank a dual four–five edge](three-shared-dual-singles.md). In the ordinary terminal setting with T3 and R4, both common tips cannot be low singles.
2. [A radial split without regularity at the five-site](three-shared-dual-split.md). At a double tip in the stated chart, the two private labels at the five-site lie on opposite closed radial sides.
3. [The opposite diagonal at a double tip](three-shared-dual-translate.md). The translated tip has one cofinal central pair; when the opposite tip is single, the double tip is either bare or carries the specified third label.
4. [A dual four-neighbor isolates a five-site](three-shared-dual-five-isolation.md). Under T3 and R4 (at most three shared labels per high edge and no cofinal pair entry from a four-site on a three-shared edge), a five-site with a dual four-neighbor at unit distance is topologically isolated in the set of sites supporting at least four labels. It still has a high neighbor; no contradiction or global exclusion is claimed.

5. [An outgoing third-color contact on the same component](three-shared-dual-five-outgoing-component.md). Under ordinary terminality, T3 and R4, a five-site with a dual four-neighbor at unit distance has a two-color common-support component reaching another point with a third color within distance one.
6. [An outgoing robust cycle on the same common component](three-shared-dual-five-outgoing-cycle.md). The other point can be chosen so that its robust contact graph has a simple cycle using the common pair. It need not be a high site or at exact unit distance.

7. [Mixed double: neither inward pair contains the common primary hue](five-spanning-double-one.md). Normalizes the two inward exact pairs; read with the mandatory correction below.
8. [Mixed double, one inward pair: positive-s rotation clarification](five-spanning-double-one-a.md). Mandatory sign correction and scope check for the inward-pair normal form.
9. [The remaining mixed double: classification of both upper flanks when V keeps b,h,k](avoiding-double-upper-flanks-v1.md). At least one upper flank carries a private color when the opposite tip retains b,h,k.
10. [The common inward letter missing at the opposite high primary forces four exterior high sites](avoiding-double-missing-b-v1.md). A tip missing b forces both designated exterior flanks to have the same five-list and their antipodes to be high.
11. [The opposite primary repeats X: a second forced high flank by the corrected rotation](avoiding-double-repeated-tip-v1.md). A repeated endpoint list forces an exterior five-list of a specified type, and a high antipode.
12. [No exterior single at the Y side of a distinct five-list triangle](avoiding-double-no-single-v1.md). When the tip misses a,c or d, a low exterior flank cannot be a singleton.
13. [A second double around Y: only the missing-c row can return](avoiding-double-walkback-v1.md). A rotated mixed double forces a high exterior flank for each of the three designated lists.
14. [High exterior flanks propagate one more step for every opposite primary V](avoiding-double-propagate-v1.md). A high exterior flank forces its corresponding point around the fixed ring to be high.
15. [If the tip keeps b,h,k, a high exterior flank forces a full antipode](avoiding-double-full-antipode-v1.md). If the tip retains b,h,k and the exterior flank is high, that antipode must retain all six labels.
16. [Saturating two degrees at the forced full site](avoiding-double-full-rank-v1.md). The full-antipode pattern is impossible in the specified cases retaining a.
17. [The d-degree at the forced full antipode is already a contradiction](avoiding-double-full-rank-d-v1.md). A second activation count excludes the missing-a case and forces low flanks for the full tip.
18. [The opposite primary cannot be full](avoiding-double-full-tip-v1.md). A tip retaining all six colors gives incompatible genuine rays.
19. [If the high tip repeats X, the upper flank is the fixed low triple kbd](avoiding-double-repeated-flank-v1.md). The repeated-tip case forces a unique low flank list.
20. [The repeated tip produces a reversed incoming arm of its missing color](avoiding-double-repeated-close-v1.md). Rotating the repeated-tip case forces two opposite genuine rays, excluding both mirror variants.
21. [The final opposite list: two incompatible choices on a connected arm](avoiding-double-common-missing-close-v1.md). The final tip list missing b forces the same short arm to violate one of two unit witnesses.
22. [A matched vertex with an isolated active color in every eligible retained component](mixed-double-exclusion-roadmap-v3.md). Every eligible edge-containing retained five-list component contains a matched site with an isolated active label; the mixed-double alternative is excluded under the all-spanning hypothesis.

23. [An isolated five-site at a one-single edge](three-shared-single-isolated-site.md). Fixes the signs and exact short-side behavior in the one-single dej configuration.
24. [Actual contacts on the one-hue side of a dual–five edge](three-shared-dual-five-true-fan.md). Constructs genuine two-color continua through the five-site and controls nearby three-lists.
25. [The outer translated corner in the dej branch](three-shared-dual-five-outer-corner.md). A specified outer tip forces a genuine five-contact ring through the five-site.
26. [A tilted-circle test in the one-single chart](three-shared-dual-five-tilt.md). A tilted unit-circle argument excludes ij co-occurrence on one candidate half-arm.
27. [Cycles at the origin of the outgoing-component theorem](three-shared-dual-five-origin-cycle.md). The original five-site’s robust contact graph is vertex-2-connected.
28. [The one-single dej site cannot simply be erased](three-shared-dual-five-rank-pin.md). A fixed-exterior replacement subject to the stated no-new-links hypotheses cannot lower this rank.
29. [Nonradial witness or a radial triple interval](three-shared-dual-five-radial-tip.md). Extends the nonradial witness argument and narrows the remaining radial case.
30. [Distinct robust-cycle successors for the one-single five-fan](three-shared-dual-five-distinct-ports.md). In the stated nonradial branch, the positive handedness forces five distinct nearby robust cycle points; the other handedness has an accumulation alternative.
31. [All five outgoing ports from an exact robust pentagon](three-shared-dual-five-pentagon-ports.md). A chordless robust pentagon forces three or more distinct outgoing cycle points without the nonradial assumption.
32. [Two possible robust chords of the one-single fan](three-shared-dual-five-chord-test.md). In the stated nonradial branch one possible chord is absent and the other is equivalent to a specified accumulation.
33. [A reflected witness from each separated triple interval](three-shared-dual-five-reflected-witness.md). Each sufficiently near specified maximal arc contains a point with a reflected unit witness for d.
34. [The reflected intervals are attached to one real contact](three-shared-dual-five-reflected-attachment.md). The whole small interval attaches to the origin’s common component; at the selected point the two prescribed witnesses are unique.

35. [A terminal sample allowing core-clearing rank-three moves](triple-core-clearing-preparation.md). A stronger terminal representative allows rank-three core removals while preserving proper dense-open sampling and no new closed unit links.
36. [Paired radii rule out an exterior letter on an opposed triple interval](paired-radii-no-exterior-triple.md). In the strong sample opposite-side and reflected-circle constraints exclude a specified triple arc; this makes ij nonrobust at every eligible dual–five edge under T3 and R4.
37. [The double tip cannot pass its single-tip private letter in the strong sample](strong-dej-no-through.md). In the stated strong dej chart, d cannot pass through the double tip, and the five-site is spatially isolated among robust-cycle sites.
38. [Unified one-single \(dej\) ports in the strong terminal sample](strong-dej-unified-ports.md). The specified one-single dej chart has an exact robust pentagon and at least four distinct outgoing cycle sites, or five for positive handedness, without any nonradial witness assumption.

39. [Three outgoing ports even with the remaining chord](strong-single-three-ports.md). Even with the optional chord, the specified one-single chart has three outgoing color pairs and at least two distinct remote cycle sites.
40. [Two monochromatic unit triangles in closed components, or a strict short split](dej-two-component-triangles.md). In the ordinary negative-sign chart, positive handedness forces a strict short split in k; absence of the relevant splits puts both unit triangles in respective closed color components.
41. [A strict short-split or same-pair high-to-high bridge](strong-dej-lens-bridge.md). In the specified strongly terminal chart, either a genuine same-color short split exists or a connected exact jk corridor reaches the prescribed other high endpoint.

42. [A central third hue on an opposed interval forces a strict short split](central-triple-short-split.md). A central exact triple on a unit arc forces a genuine short split in the strongly terminal sample without T3 or R4.
43. [The second outgoing port sits on one of two explicit open unit arcs](strong-dej-second-unit-port.md). Under the fixed no-short-split chart, a second endpoint is constrained to one of two open unit arcs with exact lists dke or keq.
44. [A unit-gap dichotomy for connected copies of one closed hue](short-split-unit-gap.md). Two connected pieces of one closed color cannot have cross distances strictly below and strictly above one.
45. [A three-component short relay, or a common continuum joining the high endpoints](strong-dej-relay-lens.md). Absence of closed relays of the four specified colors is enough to connect the two high endpoints in the negative-handedness chart.
46. [Canonical unit-gap blocks under absence of genuine three-point relays](short-relay-unit-blocks.md). Absence of a genuine short relay gives closed unit-diameter blocks and recovers both the exact lens and second low unit port under the stated chart hypotheses.

47. [Triple-core clearing is compatible with binary and witnessed-triple terminality](joint-triple-core-preparation-v1.md). Adds triple-core clearing to the joint terminal representative.
48. [An outgoing robust cycle from the exact pentagon at a matched isolated-color point](isolate-exact-pentagon-outgoing-v1.md). Finds an outgoing robust contact cycle from an exact robust pentagon without a dual-four/five hypothesis.
49. [Four attached active colors at an exact robust pentagon](exact-pentagon-four-attachments-v1.md). Two disjoint active colors pairs force three actual through-contacts.
50. [The exact robust pentagon of a three-edge path has all five true contacts](exact-pentagon-path-full-fan-v1.md). A three-edge active path forces all five actual through-contacts.
51. [A chordless active-path site has at most two retaining axes](exact-pentagon-retaining-axes-v2.md). A neighbor retaining all five labels is restricted to at most two axes.
52. [No color germ is trapped on a circle at a chordless active-path fan](exact-pentagon-no-trapped-germ-v1.md). A strict fan's attached color component cannot be trapped on a circle.
53. [A private-isolate edge: a contact axis or an attached component trapped on the circle](exact-pentagon-private-side-dichotomy-v2.md). Two strict endpoints supply two-way radial support comparisons.
54. [Radial roles on a retained edge with two chordless active paths](exact-pentagon-mutual-private-roles-v1.md). Two strict private-isolate endpoints have one or two cuts.
55. [In the strong sample, every cut gives a fixed generic returning pair](exact-pentagon-mutual-private-arms-v1.md). Each cut forces a fixed generic returning pair in the joint strong sample.
56. [Unequal cut counts force both primaries to repeat the single-cut endpoint](strict-private-mixed-cut-primaries-v1.md). Unequal cut counts force both primaries to repeat the single-cut endpoint's list.
57. [Third-column clarification for unequal cut counts](strict-private-mixed-cut-column-clarification-v1.md). Mandatory third-column clarification for the unequal cut-count proof.
58. [A forbidden singleton-inside pair of returns](strict-private-singleton-inside-v1.md). The specified inward singleton row is impossible.
59. [A singleton-outside return row cannot keep both primary lists in the original two-list family](strict-private-singleton-outside-primary-v1.md). The specified outward singleton row forces a third five-list.
60. [The singleton-role strict private edge always exits the two-list family](strict-private-all-singleton-cuts-v1.md). Completes the singleton menu and transfers to a nonstrict edge.
61. [Double cuts on both ends force a third five-list at a primary](strict-private-double-cut-third-list-v1.md). Two cuts at each end force a third five-list.
62. [An all-strict private-isolate component can only be a single edge with full primaries](strict-private-component-single-edge-v1.md). An entirely strict retained component reduces to a single middle-cut edge with two full primaries.
63. [The remaining strict edge with two full primaries: eight pinned return arms](strict-private-two-full-activation-v1.md). True contacts and witnessed-triple preparation constrain the full-primary return table.
64. [The strict middle-cut edge cannot have two full primaries](strict-private-two-full-close-v1.md). Rules out two full primaries in the middle-cut residual.
65. [A mutually strict private-isolate edge has a bounded exit inside its retained component](strict-private-local-exit-v1.md). From any eligible strict private-isolate edge, a nonstrict edge occurs in the same component within two primary transitions.
66. [An exit from the strict private-isolate configuration](strict-private-local-exit-roadmap-v2.md). Integrates the exit and exact dependencies without asserting a starting edge exists.
67. [Any retained edge between two chordless active-path sites consumes a true shared contact](strict-any-private-alignment-v1.md). Two strict fans force an opposite-side cut even when a private color is active.
68. [Fixed return arms at a strict edge, even when a private color is active](strict-any-private-fixed-arms-v1.md). The generic return pairs are fixed without requiring private colors to be isolated.
69. [What one anchored edit preserves: absence of genuine short relays](relay-anchored-edit.md). Transport strict unit comparisons in an edit with surviving same-color anchors.
70. [Simultaneous shadow-anchored preparation in a relay-free sample](relay-shadow-preparation.md). Preserve relay-freeness while reaching terminality for a verified menu of local moves.
71. [Relay-free simultaneous preparation: the high-edge entry](relay-free-high-entry.md). The same relay-free representative has an unequal nonfull high edge under the cited structural hypotheses, without automatic T3 or R4.

72. [Reciprocal pair entry at unequal high edges sharing four labels](relay-overlap-four-reciprocal.md). In the specified relay-free relative strong sample, every unequal nonfull unit edge sharing four supports has cofinal exact-pair entry in both directions. Uses the [unit-lens bound](relay-lens-shared-blocks.md) and [contained four-list entry](contained-four-block-entry.md). No T3 or R4 assumption; this does not settle six-colorability.
73. [Two chordless active-path endpoints force a high common unit neighbor](chordless-active-path-two-low-roadmap-v1.md). In the specified jointly prepared high component without a four–five edge, a retained unequal five–five edge whose endpoints have exact robust pentagons and exact three-edge active paths cannot have two low common neighbors. This is local, does not require isolated private hues, and does not rule out the high-primary cases. The [fixed-arms proof with corrected notation](strict-any-private-fixed-arms-v2.md) supersedes the earlier typesetting only.

74. [Shared-three pair entry and the all-different-block 4–5 exit](relay-relative-cap-entry.md). In the specified relay-free representative, an unequal 4–4 edge sharing three colors has reciprocal entry. A 4–5 edge with one same-block shared hue has five-to-four entry; if all three shared hues are in different blocks, the [nearby-high-tip argument](relay-five-far-exit.md) gives entry on a nearby edge instead. Includes the [shared-three lens proof](three-shared-relay-lens-obstruction.md) and [high-overlap corollary](relay-high-overlap-entry-corollary.md).
75. [Two reflections force a nonstrict high site](strict-high-component-local-exit-v1.md). Starting at a strict retained edge in the specified jointly prepared high component without four–five edges, at most two reflection layers yield a nonstrict high site in the same high component. The certificates show [pairwise different lists](strict-triangle-no-repeated-lists-v1.md) ([checker](strict-triangle-no-repeated-lists-v1.js)) and [all three exterior tips high](strict-triangle-outer-v3.md) ([checker](strict-triangle-outer-v3.js)). The exit need not be in the retained component; neither certificate asserts that strict triangles exist.

76. [A high unit edge with at least three shared hues has a directed entry in some relay-free representative](relay-global-directed-entry-v2.md). If a relay-free dense-open sample exists, a single relay-free representative can be selected with a high unit edge sharing at least three hues and a cofinal exact pair entry. The [three-step closed-block obstruction](relay-split-walk-local-v2.md) replaces the sparse-tail argument. This does not prove relay-free samples exist, rule them out, or determine six-colorability.

77. [Strict triangles have no full exterior tip](strict-outer-no-full-overlay-v1.md). In the specified prepared component, the first nonstrict exit from an already strict triangle is a five-site and belongs to the same retained component. If it has an active isolate, the [equal-list fork exclusion](strict-outer-equal-fork-overlay-v1.md) forces both parent edges to be retained. Reproduce with the [full-tip](strict-outer-no-full-overlay-v1.js) and [equal-list](strict-outer-equal-fork-overlay-v1.js) overlays on the [original checker](strict-triangle-outer-v3.js). This does not handle a starting edge with only full high primaries.
78. [Local distance polarity without assuming no relays](general-low-low-polarity.md). In the original binary-terminal sample, all genuine points of a shared hue near the two low ends of a unit edge compare uniformly to distance one. At least one endpoint must instead carry shrinking components if polarity fails. Separately, [the unit-circle pole constraints](general-marked-exception-poles-v2.md) apply to two unit-neighbor exact triples; under the named robust contacts they force cofinal arcs carrying the remaining hue. Neither result excludes general relay configurations.

79. [A strict triangle forces a same-component mixed edge](strict-outer-not-all-repeat-and-mixed-v1.md). In one jointly prepared component without four–five edges, an already formed strict triangle has three spanning five-site exterior tips, and at least one yields a mixed retained edge with that tip as its spanning endpoint. The proof combines separate [exact path](strict-outer-active-path-tip-overlay-v1.md) ([checker](strict-outer-active-path-tip-overlay-v1.js)), [exact matching](strict-outer-exact-matching-overlay-v1.md) ([checker](strict-outer-exact-matching-overlay-v1.js)), [unmatched](strict-outer-unmatched-overlay-v2.md) ([checker](strict-outer-unmatched-overlay-v2.js)), and [all-repeat](strict-outer-not-all-repeat-overlay-v2.js) exclusions. A mixed edge is not necessarily mixed-double, and existence of a strict triangle is not shown.
80. [The reflected witness of a high one-exterior pole carries another hue](h-through-pole-reflection-exterior.md). If the high pole has just one color outside an exact triple's list, its unique reflected witness for that color retains an additional color outside the pole's list. If the reflected witness is high, the new edge has unequal lists; the witness's high order is not asserted. In the specified low-reflection branch, a high [second corner](h-reflection-second-corner-v2.md) gives genuine reciprocal entry without a relay-free hypothesis; retention is not asserted.

81. [No strict unit triangle in the prepared no-four–five component](strict-outer-spanning-tip-overlay-v1.md). Three strict sites (each an exact five-list with chordless robust pentagon and exact active three-edge path plus isolate) cannot form a unit triangle in this jointly prepared sample. The [checker](strict-outer-spanning-tip-overlay-v1.js) removes three classes of necessary menus at the spanning exterior tip whose list differs from both its parents. A given strict retained edge must instead have a nonstrict high primary. Neither arbitrary high triangles nor the plane's six-colorability are settled.

82. [A specified reciprocal reflection corner forces a second distance-sign anomaly](h-single-single-forced-second-anomaly.md). In the fixed ordinary, original binary, and strong-core sample with the named oriented real arc, the [foreign dual case is impossible](h-reciprocal-corner-no-dual.md), and its single–single alternative forces new same-hue pairs of both strict distance signs. With the extra original subunit-pair and outer-cap assumptions, [two opposite binary channels](two-axis-outer-branch-second-channel.md) lie in different closed hue components, and [one channel's components have a positive size bound](two-axis-stable-cf-channel.md). The other channel may still shrink. This is not a contradiction for the corner or the plane.

83. [Matching constraints at a high primary of two strict five-sites](overlapping-primary-unmatched-v1.md) · [identical-pair certificate](identical-primary-cut-single-side-v1.md) · [contact charging](two-strict-parents-primary-contact-charge-v1.md) · [no masking](triangle-free-robust-rim-no-masking-v1.md) · [retaining-primary matching](strict-edge-retaining-primary-matching-v3.md). In the three-distinct-list, one-cut-per-parent five-primary case, the primary must have two disjoint active pairs. The repeated received pair is also excluded when just one parent has a single cut. Neither result excludes arbitrary primaries or decides plane six-colorability.

84. [Double-cut five-primaries have a spanning active path](three-list-five-primary-double-cut-spans-v1.md) · [shared-pair and sign refinement](three-list-double-double-shared-pair-roles-v1.md). With three distinct five-color lists, if either strict parent has two cuts, all five colors are active at the primary; its exact active graph is a five-vertex path or cycle, and a mixed edge occurs in the same retained component. In the equal-sign double/double branch only the path is possible. This does not rule out the primary itself.

85. [A one-exterior high pole cannot share an off-axis central hue](h-pole-no-shared-third-corner-v3.md). In an ordinary-terminal dense-open sample, if the exact-three point P has an off-axis unit witness for a shared hue, an adjacent high point Y with just one P-exterior hue has no off-axis witness of that hue. In particular this excludes such a high corner of a unit triangle when the other two corners share a hue. The closed-strip Hex argument needs no marked-arc or reflection-rank assumption.

86. [No three-distinct-list five-primary can have a double-cut strict parent](double-cut-five-primary-exclusion-v1.md) · [main verifier](double-cut-five-primary-exclusion-v1.js) · [outer-high reduction](double-cut-primary-outer-high-v1.md) · [outer-high verifier](double-cut-primary-outer-high-v1.js). In the stated fixed terminal component, all 1/2, 2/1 and 2/2 cases are excluded: after forcing two high outer neighbors and eliminating the spanning paths, each of the sixteen surviving necessary five-cycle profiles fails the four-direction true-contact test. The 1/1, repeated-list, and full-primary cases are not covered.

87. [Single-cut third-list five-primaries must span all five hues](oneone-five-primary-antipodal-nonspanning-v1.md) · [verifier](oneone-five-primary-antipodal-nonspanning-v1.js). Antipodal true contacts exclude both matching-plus-isolate and four-vertex-path-plus-isolate. Together with the exact fork and double-cut exclusions, a third-list five-primary can survive only with one cut per parent and an active five-vertex path or five-cycle. Those spanning cases are not ruled out.

88. [A proper four-window model for the h-free dual pole](h-free-dual-four-window-countermodel-v1.md). The local model realizes the two confined contact pairs, a genuine marked rim, and strict opposite distance signs without a second high point inside the four windows. These local data alone cannot force another high site there. No extension to a global terminal sample or planar coloring is claimed.

89. [The four-window dual-pole model has no ordinary full-rim extension](h-free-dual-four-window-global-obstruction-v4.md) · [shifted-rim phase lemma](shifted-exterior-rim-rigidity-v1.md). Retaining the open color regions of the constructed four-window model is incompatible with full unit-circle exterior cover. A phase-switch argument forces an impossible unit-incidence pattern across shifted rims, without adding single-color windows. This rules out an extension of the stated model, not the entire dual-pole branch or six-colorability.

90. [A fifth-order primary repeating a strict parent's list must span](repeat-list-five-primary-nonspanning-v1.md) · [verifier](repeat-list-five-primary-nonspanning-v1.js). A separate three-row certificate excludes both nonspanning active graphs in the repeat-list case, including the opposite-slot exception when the other strict parent's isolate is the missing hue. It does not exclude spanning or full primaries.

91. [No third-list five-primary of a strict unequal edge](third-list-five-primary-exclusion-roadmap.md). This exhausts the exact-five, three-distinct-list branch in the stated fixed terminal sample: the earlier double-cut result and the new [single-cut exterior-high](oneone-outer-high-quadrant-v1.md), [active path](oneone-five-primary-path-exclusion-v1.md), and [active cycle](oneone-five-primary-cycle-exclusion-v1.md) certificates eliminate all cases. Repeat-list and full primaries remain.

92. [A coherent marked h-free dual four-site has a low opposite pole](h-free-dual-opposite-pole-low-v2.md) · [coherent-marker angular lemma](coherent-marker-angular-exclusion-v1.md). With the explicit same-sample component marking premise, the opposite pole carries h and has at most two labels. No shifted-rim phase argument is needed, and neither singleton status nor exclusion of the branch is claimed.

93. [A full primary has two low exteriors, an active four-cycle plus an edge, and six local attachments](full-primary-double-low-attachment-v1.md) · [verifier](full-primary-double-low-attachment-v1.js) · [matching precursor](full-primary-received-pair-and-matching-v1.md) · [precursor verifier](full-primary-received-pair-and-matching-v1.js). This reduces the remaining exact-six branch for two unequal strict parents to the stated structure. The full primary is not excluded, and the six local components are not proved to reach the unit rim.

94. [Unequal strict five-edges are impossible in the fixed jointly terminal chart](unequal-strict-edge-exclusion-roadmap.md). The new [repeat-list path](repeat-list-five-primary-path-exclusion-v1.md), [repeat-list cycle](repeat-list-five-primary-cycle-exclusion-v1.md), and [full-to-opposite-five](full-primary-opposite-five-overlay-v1.md) certificates exhaust all high primaries. The [ordinary two-low scope bridge](ordinary-strict-two-low-scope-overlay-v1.md) supplies the final case in the same sample without core-clearing. Same-list edges and nonstrict endpoints are not ruled out.

95. [Same-list strict adjacencies have no branching or short cycles](equal-strict-retaining-degree-alternation-v1.md) · [two-step exit to a different high list](equal-strict-edge-two-step-list-exit-v1.md). Each strict site has at most two retaining neighbors; same-list strict cycles have length divisible by four and at least eight. A same-list strict edge also reaches a different-list high site in at most two high steps, without forcing that site to be strict.

96. [A protected branch at a one-chord five-site](one-isolate-chord-protected-branch-v1.md) · [middle-window attachment](one-chord-middle-activation-attaches-isolate-v1.md) · [two-disjoint-activation axis veto](two-disjoint-activations-exclude-private-retained-axis-v1.md). The specified middle axis forces an actual isolated-color arm, while both outer activation axes are forbidden to a retained private-color edge. The existence of a middle-axis neighbor is not inferred.

97. [The two base rims in the marked h-free dual chart have null winding](h-free-dual-generic-rim-null-winding-v1.md). With cofinal exact shifted centers, any generic exterior choice on the corresponding regular hexagon has winding zero. This does not rule out the remaining low opposite-pole lists.

98. [High-primary constraints and mixed returns in the one-chord chart](one-chord-high-primary-return-palette-v1.md) · [middle-axis palette veto](one-chord-high-palette-middle-veto-v1.md) · [missing-b](one-chord-attached-core-and-mixed-missing-b-v1.md) · [missing-h](one-chord-mixed-missing-h-wrong-semicircle-v1.md). Actual equal returns can trap a component at each recipient, and specified mixed returns force the isolated hue to attach. A high site already in the middle window can omit only c or d; neither middle alignment nor a general edge exclusion is established.

99. [Two low primaries place a private-isolate edge on the axis boundary](one-chord-two-low-axis-boundary-v1.md). Repeat low primaries force the axis to the boundary of an outer veto, never into the interior projection of a middle activation. This does not rule out alignment with an enlarged middle gap at a one-sided endpoint.

100. [Disjoint one-ended cuts at a retained unequal five-edge](strict-one-ended-retained-cuts-disjoint-v1.md) · [first repeated-double exclusion](one-chord-active-private-leaf-double-v1.md) · [extension to all positions of the private label](one-chord-active-private-repeated-c-double-v1.md). The strict endpoint always sends one or two disjoint cuts; if the other endpoint has an active private hue on a four-vertex path with an isolate, it sends exactly one. The specified da-chord chart with private b cannot have two bkc low primaries, regardless of the position of k. Other low tables and the edge itself are not excluded here.

101. [A one-chord five-site with active private b across a strict retained edge needs a high primary](one-chord-b-active-private-two-low-exclusion-v1.md) · [finite verifier](one-chord-b-active-private-two-low-exclusion-v1.js) · [tangent unmasking](one-chord-active-private-tangent-unmask-v1.md) · [opposite-owner singles](one-chord-active-private-opposite-singles-v1.md). Together with the separately checked repeated-double exclusion, all two-low cases in this exact chart fail. This neither excludes the edge itself nor addresses other choices of the active private label.

102. [The b-private one-chord chart forces a nonstrict five- or full-six primary](one-chord-b-private-dependency-roadmap-v1.md) · [repeat-strict case](one-chord-b-private-no-repeated-strict-primary-v1.md) · [verifier](one-chord-b-private-no-repeated-strict-primary-v1.js). The two-low exclusion and the separate exclusion of a repeated-list strict primary, together with the unequal-strict-edge theorem, leave at least one nonstrict five- or full-six primary. Neither residual is ruled out.

103. [A one-chord high triangle with either of two repeated five-lists attaches its isolated hue](one-chord-high-triangle-isolate-attachment-roadmap.md). Opposite phases and both same-phase returns are excluded under the singleton hypothesis. The same-phase proofs pass through a full opposite point, and the transfer to a primary repeating the chorded endpoint does not assume the equal-list edge retained. This proves a nontrivial d-component in the stated charts, not exclusion of the triangle or the entire branch.

104. [No full-six primary in the b-private one-chord chart](one-chord-b-private-full-primary-exclusion-v1.md) · [finite verifier](one-chord-b-private-full-primary-exclusion-v1.js). A necessary three-row replay leaves one profile, whose true circular arm conflicts with a transverse unit column. Combined with item 102, at least one nonstrict exact-five primary is required in this chart; the original edge is not excluded.

105. [The five-colour primary cannot repeat the strict endpoint's list](one-chord-b-private-repeated-x-five-exclusion-v1.md) · [finite verifier](one-chord-b-private-repeated-x-five-exclusion-v1.js). Both phases leave one profile, whose true translated cuts make the same pair both active and robust. This excludes repetition of the strict endpoint's colour list even without strictness of the primary.

106. [The five-colour primary cannot repeat the chorded endpoint's list](one-chord-b-private-repeated-y-five-exclusion-v1.md) · [finite verifier](one-chord-b-private-repeated-y-five-exclusion-v1.js). Stable returns on the two branches and the same three local rows exclude all role classes. Together, items 102 and 104–106 force a nonstrict exact-five primary with a list different from both endpoints in this chart; this does not yet rule out the chart.

107. [A forced five/three pair in the active-b one-chord chart](one-chord-b-private-third-list-reduction.md). The high primary must omit a and the other has one of three exact low lists. See the exclusions for [missing d](one-chord-b-private-third-five-missing-d-exclusion-v1.md) ([verifier](one-chord-b-private-third-five-missing-d-exclusion-v1.js)), [missing c and the low opposite-primary condition](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.md) ([verifier](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.js)), and [missing h](one-chord-b-private-third-five-missing-h-exclusion-v1.md) ([verifier](one-chord-b-private-third-five-missing-h-exclusion-v1.js)), plus the [eight symbolic menus](one-chord-b-private-missing-a-low-opposite-residual-v1.md). The menus are not realizations; the chart is not yet excluded.

108. [A high opposite primary in the normalized strict shared-return h-first triangle](h-first-strict-shared-return-forces-high-V-v1.md). With a strict original neighbour and an actual shared ac or ch return, both low lists fail in either return orientation; the h-first arm is fixed at 150°. The linked hand proofs cover [ac/kbc](h-first-low-kbc-strict-ac-exclusion-v1.md), [ch/kbc](h-first-low-kbc-strict-ch-both-orientations-v1.md), [upper ac/kah](h-first-strict-upper-ac-forces-high-V-v1.md), [lower ac/kah](h-first-strict-lower-ac-low-kah-exclusion-v2.md) and [ch/kah](h-first-strict-ch-low-kah-both-orientations-v2.md), with [arm transport](h-first-low-kbc-transport-and-phase.md) and two tangent notes ([sector](one-chord-h-tangent-forces-pure-d-and-dh-v2.md), [two contacts](one-chord-tangent-h-two-contacts-nontrapping-v2.md)). The protected-d state and opposite h-first orientation are not covered.

109. [The retained active-b one-chord edge with a strict endpoint is impossible](one-chord-b-private-strict-edge-exclusion-roadmap.md). The [last missing-a proof](one-chord-b-private-third-five-missing-a-exclusion-v1.md) and its [finite verifier](one-chord-b-private-third-five-missing-a-exclusion-v1.js) close the eight residual menus of item 107. This excludes that fixed local edge type, not other private-label positions or arbitrary plane six-colourings.

110. [Either h-first direction forces a high opposite primary for strict shared returns](h-first-strict-shared-return-forces-high-V-v2.md). Separate 330° proofs exclude [the low kbc list](h-first-330-strict-shared-low-kbc-exclusion-v1.md) and [the low kah list](h-first-330-strict-shared-low-kah-exclusion-v1.md). Together with item 108, both h-first directions and both actual shared ac/ch return angles are covered, still with independent strictness and no claim for protected-d-only returns.

111. [An independently strict neighbour suffices to force the opposite primary high](h-first-all-strict-W-forces-high-V-v3.md). In either h-first orientation this removes the shared-return or common-normal hypothesis at W, while retaining the actual protected arm at U. Proofs: [150° kbc](h-first-150-strict-low-kbc-forces-shared-return-v4.md) with [actual ac](h-first-low-kbc-strict-ac-exclusion-v2.md) or [actual ch](h-first-low-kbc-strict-ch-both-orientations-v5.md), [150° kah](h-first-150-strict-low-kah-exclusion-v1.md), [330° kbc](h-first-330-strict-low-kbc-exclusion-v2.md), and [330° kah](h-first-330-strict-low-kah-exclusion-v2.md). No conclusion for nonstrict W or the whole plane.

112. [The a-private one-chord edge needs a high primary](one-chord-a-private-two-low-exclusion-v1.md) · [finite verifier](one-chord-a-private-two-low-exclusion-v1.js). Genuine deletion rays and signed four-rim constraints exclude both-low primaries. This does not rule out the edge itself and does not use the b-private exclusions.

113. [The retained a-private one-chord edge with a strict endpoint is impossible](one-chord-a-private-strict-edge-exclusion-roadmap.md). Item 112 excludes both-low primaries; an independent [high-primary exclusion](one-chord-a-private-high-primary-exclusion-v1.md) with its [finite verifier](one-chord-a-private-high-primary-exclusion-v1.js) rules out all remaining primary orders. This closes the fixed a-private chart, not the other placements.

114. [The d-private path-plus-isolate chart forces one high primary](one-chord-d-private-strict-at-least-one-high-primary-v1.md). If an independently strict opposite neighbour replaces the isolated hue, the two primaries cannot both be low. No h-first arm or particular robust graph at the path site is assumed; the edge itself is not excluded.

115. [The retained h-private one-chord edge with a strict endpoint is impossible](one-chord-h-private-strict-edge-exclusion-roadmap.md). Separate [high-primary](one-chord-h-private-high-primary-exclusion-v1.md) ([verifier](one-chord-h-private-high-primary-exclusion-v1.js)) and [two-low](one-chord-h-private-two-low-exclusion-v1.md) ([verifier](one-chord-h-private-two-low-exclusion-v1.js)) exclusions cover all orders. The two-low terminal step uses a genuine outer witness, not an assumed high auxiliary point.

116. [Two specified five-lists force both common primaries high](one-chord-strict-W-missing-h-high-primary-forces-both-high-v1.md). In the retained one-chord/strict chart, an actual high primary missing h or [missing b](one-chord-strict-W-missing-b-high-primary-forces-both-high-v1.md) forces the opposite primary to be five or six, without assuming its return state or the first primary's strictness. For missing h the exact [ac](h-first-missing-h-primary-ac-forces-high-V-v1.md) and [ad](h-first-missing-h-primary-ad-forces-high-V-v1.md) returns complement the previously checked h-arm case. Other five-lists and full primaries are not covered.

117. [The retained c-private one-chord edge with a strict endpoint is impossible](one-chord-c-private-strict-edge-exclusion-roadmap.md). The [high-primary proof](one-chord-c-private-high-primary-exclusion-v1.md) ([replay](one-chord-c-private-high-primary-exclusion-v1.js)) and the [two-low proof](one-chord-c-private-two-low-exclusion-v1.md) ([replay](one-chord-c-private-two-low-exclusion-v1.js)) exclude all primary orders. In the last low menus, two c arms at one primary contradict its actual transverse c witness.

118. [A one-chord site next to a strict retained neighbour can lose only its isolated label](one-chord-active-private-strict-edge-exclusion.md). Combining the independent a-, h-, b- and c-private exclusions leaves only the active isolate d as the possible private hue in the displayed fixed chart. This does not establish existence or impossibility of the remaining edge.

119. [No retained unequal-five edge from the specified one-chord site to a strict site](one-chord-da-to-strict-no-retained-edge.md). The last private label d is excluded: the [high-primary proof](one-chord-d-private-high-primary-exclusion-v1.md) and [verifier](one-chord-d-private-high-primary-exclusion-v1.js) force private color passage in every surviving high menu, while the earlier hand proof excludes two low primaries. Together with item 118 this closes the fixed one-chord chart, not strict adjacency in general or plane six-colourability.

120. [A genuine-relay-free sample has no point of all six closed supports](relay-free-no-full-site-v1.md). Short-distance blocks cover the unit disk about a putative full site. Its six 60° trace arcs force six connected radial attachments, contrary to the radial-components theorem. No boundary regularity or change of sample is needed.

121. [Two matching retaining cuts force a genuine relay or a unit triangle](strict-two-matching-cuts-short-relay-v1.md). Actual receiver-side confinement and four role-sign pairs give a relay whenever the two retaining witnesses are not unit apart. With same-sample no-relay and strict alternation, the equal-list strict graph has maximum degree one. This does not establish that relay-freeness survives other preparations.

122. [One independently strict endpoint makes a different five-list edge retained](strict-endpoint-automatic-retention-v1.md). A private passage gives an anchored singleton at its receiver and at its passing endpoint; the strict fan rules both out at the strict end. No existence assertion or full/equal-list exclusion is involved.

123. [An active four-vertex path plus isolate cannot have a strict unequal-five neighbour](p4-isolate-vs-strict-unequal-wide-combination-v1.md). The fixed-sample no-four–five theorem now allows **any** robust graph at the path site: endpoint-private ([high](active-end-private-high-primary-exclusion-v1.md), [low](active-end-private-two-low-exclusion-v1.md)), inner-private ([high](active-inner-private-high-primary-exclusion-v1.md), [low](active-inner-private-two-low-exclusion-v1.md)), and isolate-private ([high](active-isolate-private-high-primary-exclusion-v1.md), [prior low argument](one-chord-d-private-strict-at-least-one-high-primary-v1.md)) cover all possibilities. Exact scripts are linked from the proofs. The theorem does not force an unequal-five adjacency or settle the plane problem.

124. [An equal exact-five triangle has at most one strict vertex](equal-five-triangle-two-strict.md) · [finite verifier](equal-five-triangle-two-strict.js). Both signed phases of all 488 necessary menus fail. The third vertex is not assumed strict and the three-column count needs no four–five exclusion; an unequal or full third list is not covered.

125. [A matched five-site with an active isolate has no unequal strict five-neighbor](matched-active-isolate-no-unequal-strict-neighbor-v1.md). Separate [isolate-private](two-matching-isolate-private-vs-strict-v1.md) and [active-private](two-matching-active-private-vs-strict-v1.md) proofs with exact replays eliminate the matching-only case. Together with item 123 and the robust-cycle theorem, this covers both matching and path active graphs with an isolate next to a strict site in the fixed component, without selecting any such neighbor.

126. [Relay-freeness is compatible with binary fills and specified radial fills](relay-free-binary-radial-compatibility.md). Binary fills, their limit rule and the individually listed radial operations preserve absence of genuine short relays. The separate [no-cut transfer](relay-free-matched-five-no-cut.md) certifies the whole-group operation needed for matched five-sites. Arbitrary witnessed-triple moves are not licensed.

127. [Private passage on an unequal five-edge forces a genuine relay](relay-free-unequal-five-no-passage.md). With the named preparation and no order-four neighbor of the passer, the directional passage is impossible in a relay-free sample; hence both directions are excluded in a no-four–five component. There [equal-palette endpoints of unequal five-edges are one-separated](relay-free-retained-spatial-packing.md), and each such endpoint is isolated among all exact five-sites. This does not assert that any such component exists.

128. [Equal-list stars in relay-free samples](relay-free-equal-list-star.md). Equal lists of order at most three do not occur across a unit edge; for order four, each site has at most one same-list unit neighbor. The exact-five bound with an active isolate has further local hypotheses and uses the [equal-list triangle calculation](relay-free-equal-five-triangle-activates-all.md) ([replay](relay-free-equal-five-triangle-activates-all.js)).

129. [Both primaries cannot be low on the specified cyclic–strict edge](cyclic-vs-strict-two-low-double-double-exclusion-v1.md). The [mixed-single/double](cyclic-vs-strict-two-low-mixed-double-exclusion-v1.md), [opposite-single](cyclic-vs-strict-two-low-opposite-singles-exclusion-v1.md) and double/double replays exhaust the two-low chart for a retained exact active five-cycle beside a strict five-site. This does not exclude high primaries or decide six-colorability.

130. [Unequal four-edges sharing three hues have opposing short-class roles](relay-free-shared-three-four-edge-lens.md). In the stated relay-free setting an outward-unanimous edge yields two exact three-list points by Sperner crossings of opposite half-lenses; their two class bounds force a forbidden unit edge. Equal-list edges and contained four–five edges also give palette spacing. The nonnested four–five reduction is directional and does not exclude all such edges.

131. [Matched-end selection in a relay-free retained component](relay-free-matched-end-forcing.md). A single switched ring suffices to transfer the earlier matched-end statement to the same shadow-prepared relay-free sample, with no binary or general witnessed-triple preparation. A qualifying component and its first edge are still hypotheses.

132. [A robust Sperner crossing forces a high exit from a mixed lens](relay-free-mixed-lens-robust-exit.md). A closed three-set Sperner cover contains an exact interior triple whose three pair contacts support continua arbitrarily near it. In a relay-free outward nonnested four–five lens with a larger-private hue at both primaries, this forces a new nested four–five or equal-five neighbor. Disjoint primary private lists are not covered.

133. [A relay-free directed entry can be chosen with a spatially isolated emitter](relay-free-packed-directed-emitter.md). All unequal five–five edges have mixed short-class roles and palette spacing even when their component contains four–five edges. Applying the existing directed-entry cases gives a packed emitter in the same selected sample. This does not show that a new high site returns near that emitter.

134. [An exact cyclic–strict edge has only one remaining high-primary type up to relabeling](cyclic-vs-strict-high-outer-rows-exclusion-v1.md). The [two-source menu](cyclic-vs-strict-two-source-high-reduction-v1.md) and [robust rings](cyclic-vs-strict-high-primary-robust-hamiltonian-v1.md) reduce the high branch to four signed rows; opposite-slot bounds remove the outer two. The middle pair gives [low outer points](cyclic-vs-strict-high-middle-outer-low-v1.md) and [a second low flank](cyclic-vs-strict-middle-second-low-flank-v1.md) but is not excluded. Replays are linked to their proofs.

135. [No two high primaries on a near-end-private active path versus a strict site](p5-near-end-vs-strict-no-dual-high-v1.md) · [exact replay](p5-near-end-vs-strict-no-dual-high-v1.js). Both actual strict cuts and all their dual-high lists fail, including full lists. Applies only to an exact five-vertex active path with the private hue next to an endpoint and a retained unequal-five edge.

136. [A small true hue component forces a triple under binary terminality](binary-small-component-forces-triple-v1.md). Finite nested descent and a certified binary fill force rank at least three in the filled hull of any compact component of diameter below one quarter. A genuine relay whose endpoints are more than $\sqrt{63}/4$ apart then forces a triple in the strict lens. The marker need not carry the relay hue.

137. [Every outward nonnested share-three four–five edge has a nested or equal-list high exit](relay-free-mixed-lens-disjoint-primaries-v1.md). With disjoint larger-private hues, robust Sperner gives an interior triple. Two strict circular gaps force an incompatible same-class membership, so a gap must close at a primary; it then has an exact four-list contained in the five-end. Together with the [shared-private case](relay-free-mixed-lens-robust-exit.md), this covers all primary palettes in the stated outward relay-free branch, not mixed roles or unrestricted six-colorability.

138. [A near-end-private active path versus a strict site cannot have two low primaries](p5-near-end-vs-strict-two-low-exclusion-v2.md) · [exact replay](p5-near-end-vs-strict-two-low-exclusion-v2.js). Six normalized cases force a forbidden order-four point; the last produces a forbidden third active edge at one color of a new exact-five site. This is the retained-edge near-end chart, complementary to the separate dual-high exclusion.

139. [Only two necessary mixed menus remain in the near-end path chart](p5-near-end-mixed-row5-reverse-cut-exclusion-v1.md). The [mixed menu analysis](p5-near-end-vs-strict-mixed-primary-menus-v1.md) excludes a full primary and leaves five menus, one impossible by degree; the [outer cap](p5-near-end-mixed-row4-outer-exclusion-v1.md) and a reverse cut remove two more. The [outer low-site lemma](p5-near-end-mixed-three-outer-low-v1.md) constrains the survivors. None is known to be realized.

140. [A linked switch excludes the optional robust chord in the residual cyclic–strict chart](cyclic-vs-strict-middle-linked-switch-chord-exclusion-v1.md). Two coupled switches would produce incompatible transverse triples. The high primary's robust graph is exactly a five-cycle; its active graph and the retained edge itself are not excluded.

141. [An outward mixed four–five lens forces a second distinct high neighbor](relay-free-outward-lens-second-high-v2.md). For either primary configuration, the five-end has another unit neighbor of order at least four; the new edge has both short-class roles, and its two high neighbors cannot both repeat its five-list. A second nested or equal-list edge is not guaranteed.

## Results · 17 December 2026

1. [Three alternatives for passage-free unequal five-lists](matched-five-alternatives.md). In a jointly terminal high component with no four–five edge, every edge-containing passage-free unequal five–five subcomponent has a matched noncyclic vertex, a both-cyclic edge with a low double-private common neighbor, or a triangle of three different five-lists with a cyclic vertex in the subcomponent. None of the alternatives is excluded. Independently checked AI-assisted hand proof; not peer reviewed.

2. [No four prescribed alternating triple switches in an open semicircle](semicircle-no-degree.md). The specified signed arrangement of four robust complementary triple switches is impossible, without supplementary order or active-degree assumptions at the two translated intersections. [Geometric proof](semicircle-triple-switches.md) · [Signed intersection](signed-four-circle-intersection.md) · [Opposite signs](opposite-four-circle-intersection.md). Independently checked AI-assisted hand proof; not peer reviewed.

3. [Two outcomes suffice for passage-free unequal five-lists](matched-five-two-outcomes.md). In the exact setting of item 1, the three-distinct-list triangle cannot be the only outcome: the same subcomponent contains either a matched noncyclic vertex or a both-cyclic edge with a low double-private common neighbor. Neither of these is excluded. Independently checked AI-assisted hand proof; not peer reviewed.

4. [Local tests for four complementary triple sites](four-site-local-tests-overview.md). With the stated local covers, witnesses force true switches; in the ordered configuration, three orientations force the fourth and a positive chord gap. A separate translated-arc criterion rules out a fourth local cover outside its short projective interval, with the stated exceptions. Neither test supplies a general four–four chart. Independently checked AI-assisted hand proofs; not peer reviewed.

5. [A matched noncyclic vertex in each passage-free five-list component](matched-five-noncycle.md). In the setting of item 3, every eligible subcomponent with an edge contains a vertex whose active graph has two disjoint edges but is not a five-cycle. This narrows the target without excluding unequal five–five edges. Independently checked AI-assisted hand proof; not peer reviewed. **Use the [mandatory corrected proof map](matched-five-noncycle-restoration.md).**

6. [Two shared labels force active endpoints](two-shared-active-entry.md). If all high edges in a terminal sample share exactly two labels, each of their endpoints has an active pair. A nonactivating endpoint instead forces a high edge sharing at least three labels somewhere in the same sample. Independently checked AI-assisted hand proof; not peer reviewed.

7. [No active four-cycle at a five-label site](five-cusp-projections.md). Under ordinary terminal preparation, an order-five active graph has no four-cycle; the ends of an exact three-edge active path plus an isolate must be robust neighbors. The [robust articulation theorem](robust-articulation.md) supplies the two antipodal cusp arcs. Independently checked AI-assisted hand proofs; not peer reviewed.

8. [A robust pentagon at a matched five-site](five-cut-hamiltonian.md). In the stated terminal sample, a matched order-five site with a different five-list neighbor and no order-four neighbor has a robust Hamilton cycle. In a passage-free component as in item 5, the selected active graph has one of four proper matched pentagon subgraph types. Read Part 1 with the [mandatory complementary-cover clarification](five-cut-1a-cover.md). This does not exclude five–five edges. Independently checked AI-assisted hand proof; not peer reviewed. **The component existence application uses the [restored noncycle selection](matched-five-noncycle-restoration.md).**

9. [Mixed-pair constraints on four-sites](mixed-activation-pinning.md). In the specified high equilateral triangle of complementary four-lists, two mixed-activating vertices force both pure pairs to activate at the third. Separately, if every high edge shares exactly two labels, each [private-pair interval](two-shared-private-pairs.md) transfers across that edge to a fixed active pair meeting the shared labels. These do not exclude general four–four edges. Independently checked AI-assisted hand proofs; not peer reviewed.

10. [No central triple arc on the specified attached five-path](attached-five-path-triples.md). In the jointly terminal sample of the [new witnessed-triple preparation](witnessed-triple-preparation.md), an active five-vertex path with its first, middle and last labels attached has only exact pairs at generic nonsending positions. The [angular sign test](two-sided-triple-test.md) and [binary-sector lemma](binary-sector-extremes.md) are the main local steps. This does not supply the attachment hypothesis or exclude all five-paths. Independently checked AI-assisted hand proofs; not peer reviewed.

11. [A high edge needs three common labels or a shared activation](two-shared-activation.md). If the high graph in an ordinary terminal sample has an edge, some edge in that same sample either shares at least three labels, or shares exactly two with the common pair active at an endpoint. The [dual-pole reduction](two-shared-dual-entry.md) removes dual endpoints if neither holds. This does not select a prescribed edge or exclude the shared-active case. Independently checked AI-assisted hand proofs; not peer reviewed.

12. [Generic nonsenders on a spanning active five-path are exact pairs](five-path-2-triples.md). In the jointly terminal sample of item 10, every generic slot at an order-five center with a spanning active path is either an exact active pair or contains the missing sixth label; there is no attachment premise. [Automatic attachment and signs](five-path-1-projection.md) use ordinary and binary terminality, and the final exclusion of central triples uses the witnessed-triple moves. This does not exclude the path itself. Independently checked AI-assisted hand proofs; not peer reviewed.

13. [A high triangle forces genuine shared-pair entry](two-shared-triangle-entry.md). If every high edge shares exactly two labels, an actual high triangle forces exact shared-pair open arcs accumulating at the opposite endpoint of some high edge. The target edge need not be in the triangle. If such genuine entry is absent, [mixed and unmixed endpoints cannot alternate across an individual edge](two-shared-unmixed-edges.md); neither class is excluded. Independently checked AI-assisted hand proofs; not peer reviewed.

14. [A five-site fork bars complementary low primaries](five-fork-3-complementary.md). A passage-free unequal five–five edge in a component with no four–five edge cannot have complementary low common neighbors if one endpoint's active graph is precisely a two-edge path plus a disjoint edge. [Projection and sector lemmas](five-fork-1-projection.md) and [the central-triple obstruction](five-fork-2-triples.md) already apply whenever the three specified active edges exist, with additional active edges allowed. This does not exclude the fork itself. Independently checked AI-assisted hand proofs; not peer reviewed.

15. [A high primary at the same five-site fork](five-fork-high-primary.md). In the eligible passage-free component, every exact fork vertex has an incident edge in the same component with a common neighbor of order five or six. If the given edge has two low common neighbors, it may be replaced by a private-leaf edge at the same fork sharing a low double-private primary. This does not exclude the high-primary case or the fork itself. Independently checked AI-assisted hand proof; not peer reviewed.

16. [Two shared labels: approach or activation at both ends](two-shared-double-entry.md). If the high graph in one ordinary terminal sample has an edge, some edge either shares at least three labels, has exact shared-pair arcs accumulating at the other endpoint, or activates its shared pair at both endpoints. With none of these, a finite even-wall argument excludes both the pure and mixed components. The edge is not preassigned, and neither shared-pair alternative has been ruled out here. Independently checked AI-assisted hand proof; not peer reviewed.

17. [Forced approach on a high edge with just two shared labels](two-shared-approach.md), with the [translated dual-pair obstruction](two-shared-dual-pair.md) and [dual exclusion under no approach](two-shared-no-dual.md). In one prepared sample with a high edge, some high edge either shares at least three labels or has exactly two shared labels occurring as an exact list on open arcs arbitrarily near the opposite endpoint. This removes the separate double-activation alternative in item 16. It does not apply to a prescribed edge or establish six-color impossibility.

18. [Every unequal five–five edge at an exact fork has a high common neighbor](five-fork-12-every-edge.md). In the stated prepared component without a four–five edge, neither private label passes on an incident unequal five–five edge, and some common unit neighbor has order five or six.
19. [The strict interior fork obstruction](five-fork-17-lower-shoulder.md), with the [open-span test](five-fork-9-open-span.md), [strict shoulders](five-fork-13-strict-shoulders.md), [rim return](five-fork-14-strict-rim.md), [single high shoulder](five-fork-15-one-shoulder.md), and [upper exclusion](five-fork-16-upper-shoulder.md). The chain excludes the strict interior configuration with the neighbor perpendicular in the open separate-edge span and the full hub arc strictly inside the two projection bounds. Other fork orientations and general six-colorings are not excluded.

20. [A mixed receiver at a dual site, under two shared labels](two-shared-forces-mixed.md). In a fixed prepared sample with a high edge and exactly two shared labels on every high edge, some dual four-site has exact shared-pair arcs approaching a mixed four-site. The proof uses [the forced dual endpoint](two-shared-forces-dual.md), [high-tip tangent tests](two-shared-high-tips.md), [edge types](two-shared-edge-types.md), and [primary boundary restrictions](two-shared-primary-boundary.md). The receiver can still be single or dual; see the [single-receiver test](two-shared-mixed-bare.md) and [dual-receiver table](two-shared-mixed-order.md). No complete six-color exclusion is claimed.

21. [Two shared labels force a mixed edge between two dual sites](two-shared-forces-dual-mixed.md). In the hypotheses of item 20, one can select both endpoints to have two active pairs. With the lists ordered as ijcd and ijhg, the pairs are ij/cd and ih/jg; an actual short one-sided exact ij arc reaches the mixed endpoint. This excludes a single receiver as the only possible witness; the mixed-dual configuration itself and general six-colorings are not excluded.

22. [No high neighbor in the open separate-edge span of an exact fork](five-fork-24-away-tie.md). In the same fixed prepared component with no four–five edge, no high neighbor has perpendicular bearing strictly inside the separate-edge span, in either lift. This removes the strict hub-arc restriction from item 19 for interior bearings; boundary and outside bearings are open. Supporting checks: [overlap](five-fork-10-overlap.md), [low endpoint](five-fork-18-endpoint-low.md), [missing hub](five-fork-19-missing-hub.md), [negative](five-fork-20-negative-end.md) and [positive](five-fork-21-positive-end.md) endpoints, [tied endpoint](five-fork-22-tied-end.md), [unique hub tie](five-fork-23-hub-tie.md).

23. [Split predecessors of dual transmitters](two-shared-predecessor.md). If every high edge shares two labels, each dual transmitter has a predecessor and every predecessor incidence has split tips. Backward chains can extend without bound in the same sample, but may revisit points. Dependencies: [corridors](two-shared-corridors.md) with the [mandatory rank-set erratum](two-shared-corridors-errata.md), [close-cell test](two-shared-close-cell.md), and [two spans](two-shared-two-spans.md).
24. [An extreme split receiver forces predecessors on both sides](two-shared-split-extreme.md), with the [midpoint cell test](two-shared-midpoint-cell.md) and the [same-pair exterior switch](two-shared-wide-switch.md). In the stated extreme-receiver setting, two incoming bearings lie on opposite sides, each less than 60 degrees from the outgoing bearing and separated by more than 60 degrees. The proof does not assert that an extreme receiver exists or exclude the two-shared case.

25. [Exclusion of the exact five-site fork](five-fork-31-sixty.md). In the stated jointly terminal sample and high component without a four–five edge, a five-site cannot have active graph exactly P3 + K2. The [length alternatives](five-fork-26-lengths.md) use [hub-only parity](five-fork-11-hub-only.md) and the [strict switch block](five-fork-25-switch-block.md); the [short block](five-fork-27r-short-block.md), [short exclusion](five-fork-28r-short-exclusion.md), [equal lengths](five-fork-29-equal-lengths.md), [long exclusion](five-fork-30-no-long-overlap.md), and final 60-degree proof exhaust the possibilities. Additional active edges, other noncycle types, and general six-colorings are outside this result.

26. [Turn growth in sparse predecessor chains](two-shared-turn-growth.md), using the [strict backward-step turn](two-shared-back-step.md). If every high edge shares exactly two labels, an indefinitely backward chain with two low-ended opposite intervals per step and a unique predecessor at every transmitter must turn with both handednesses infinitely often. A bounded angular quantity grows strictly forward and controls the same-handed turn errors. No existence of such a sparse chain, or exclusion of chains with infinitely many flips, is asserted.

27. [No eventually sparse backward transmitter walk](two-shared-no-sparse-chain.md). Under the two-shared-label hypothesis, any indefinitely backward transmitter walk in the fixed prepared sample must contain infinitely many transmitters with nonunique predecessors or a failure of the two-low-ended-opposite-interval condition. Dependencies: [limiting cells](two-shared-limiting-cells.md), [four-site blocks](two-shared-no-third-step.md), [flip bound](two-shared-flip-bound.md), [inheritance](two-shared-inheritance.md), [fourth reversal](two-shared-fourth-reversal.md) and its [mandatory SSF+F erratum](two-shared-fourth-reversal-errata.md). This does not exclude nonsparse walks or the two-shared-label hypothesis itself.

28. [Two opposite intervals at a split transmitter](two-shared-opposite-intervals.md), via the [extreme marker](two-shared-extreme-marker.md) and [boundary colors](two-shared-boundary-colors.md). The opposite state consists of precisely two low-ended intervals, one of each exterior color, with no high points. It follows from item 27 that an indefinitely backward transmitter walk has infinitely many occurrences with at least two predecessors. These need not be distinct sites; the branching walks have not been ruled out.

29. [A high edge forces an edge with at least three shared labels](high-edge-three-shared.md). In a fixed terminal prepared sample with a high edge, the all-two-shared branch is impossible. New ingredients: [four incoming windows](two-shared-four-windows.md), [back-turn without uniqueness](two-shared-back-turn.md), [incoming flips](two-shared-flip-predecessors.md), and [predecessor uniqueness](two-shared-unique-predecessor.md). The conclusion uses the [mandatory fourth-reversal correction](two-shared-fourth-reversal-errata.md); it neither forces a high edge to exist nor excludes edges with three or more shared labels.

30. [Matched isolates from mixed low primaries on unequal five–five edges](five-path-8-mixed-cycle.md). Under joint preparation, in the specified passage-free no-4–5 component and mixed single-/double-private low-primary pattern, one endpoint has a matched active graph with an isolate. The proof covers the [path](five-path-7-middle-close.md) and cycle cases and joins the [middle-hub rule](five-path-4-mixed-hub.md), [common arc](five-path-5-common-arc.md), and [middle signs](five-path-6-middle-signs.md). A separate [repeated-primary test](five-path-3-repeated.md) excludes a spanning path at the endpoint missing the repeated private hue. Nothing here forces a mixed edge to occur.

31. [Active pairs at every four-label site under the three-shared bound](three-shared-active-entry.md). In an ordinarily prepared sample where every high edge shares at most three labels, every four-site has an active pair, even if it has no high neighbor. The [five-label triangle rule](three-shared-triangle.md) and [spare-label test](three-shared-spare.md) separately constrain the two equilateral poles of a three-shared four–four edge. Neither a high edge nor a four-shared edge is asserted to exist. Independently checked AI-assisted hand proofs; not peer reviewed.

32. [A high triangle forces an exact-pair entry](three-shared-five-triangle.md). In an ordinarily prepared sample where all high edges share at most three labels, a unit equilateral triangle of high sites guarantees an exact-pair entry somewhere in that same sample. The [all-four case](three-shared-triangle-entry.md) uses the [six-arc alternation rule](three-shared-local-hexagon.md); the other case has two four-sites and one five-site. No high triangle is proved to exist and the triangle-free case remains open. Independently checked AI-assisted hand proofs; not peer reviewed.

33. [No opposite single-private primaries sharing one letter at two spanning paths](five-path-13-overlap.md). In the stated jointly terminal component without a four–five edge, the specified passage-free unequal five–five edge cannot have two opposite low single-private primaries sharing exactly one label if both endpoints have spanning active paths. The [path orientations](five-path-9-opposite.md), [low rim](five-path-10-low-rim.md), [forced events](five-path-11-events.md) and [synchronization](five-path-12-synchronize.md) leave two forms, both excluded. Disjoint primary lists and other types are outside the result. Independently checked AI-assisted hand proof; not peer reviewed.

34. [Only three five-site active graphs without high-to-high pair entry](three-shared-five-path.md). In an ordinarily prepared sample with high-edge overlaps at most three and no exact central-pair entry to a high neighbor, every five-site has active graph P4 plus an isolate, P5, or C5. The [common-neighbor lists](three-shared-five-poles.md) and [active-pair list-deletion rule](active-pair-list-deletion.md) support the classification. The hypotheses do not imply that a five-site exists. Independently checked AI-assisted hand proofs; not peer reviewed.

35. [A nonpassing four–five edge forces a double primary](three-shared-double-primary.md). Under ordinary terminal preparation, overlaps at most three, and no high-to-high exact pair entry, such an edge with its four-site's private label nonpassing has at least one double primary activating the five-site's two private labels. The [equal-singles exclusion](three-shared-equal-singles.md) and the distinct-singles proof do not assume a partition of the active graph. Independently checked AI-assisted hand proofs; not peer reviewed.

36. [Three primary alternatives in the same passage-free five-list component](five-path-primary-alternatives.md). Under the stated jointly terminal hypotheses without a four–five edge, a retained edge-containing component has a matched active graph with an isolate, an edge with a high primary, or one edge with two low double-private primaries and spanning active paths at both ends. The [disjoint frame](five-path-14-disjoint.md), [middle sites](five-path-15-middle.md), [first cross](five-path-16-first.md), [component lock](five-path-17-lock.md), and [three returns](five-path-18-three-returns.md) complete the reduction. No prescribed edge or general five–five exclusion is claimed. Independently checked AI-assisted hand proofs; not peer reviewed.

37. [Forced private passage at a four–five edge](three-shared-private-passage.md). In one ordinarily terminal sample with high-edge overlaps at most three and no high-to-high exact active-pair entry, the four-site X's private hue passes through X on the five-site O's unit circle and has the unique unit witness 2X−O at X. The chain uses [transverse sectors](transverse-sector-interface.md), [two double primaries](three-shared-both-doubles.md), and [isolated activation](three-shared-isolated-activation.md). It does not exclude four–five edges. Independently checked AI-assisted hand proofs; not peer reviewed.

38. [No repeated double-private primary lists in the third alternative](five-path-20-horizontal.md). In the same jointly terminal passage-free unequal five-list component, if no matched vertex has an isolate and no edge has a high primary, the two low double-private common neighbors must have distinct third labels. The [strict comparison exclusion](five-path-19-repeated-double.md) and horizontal matchings exhaust the repeated-list case. Distinct third labels remain open. Independently checked AI-assisted hand proofs; not peer reviewed.

39. [Two outcomes in an eligible unequal-five component](five-path-26-first.md). In the stated jointly terminal high component with no four–five edge, every edge-containing component of passage-free unequal five–five edges contains either a matched active graph with an isolate or an edge with a high common unit neighbor. The [two-split](five-path-21-two-split.md), [one-split](five-path-22-one-split.md), [short-arm](five-path-23-outer.md), [outer position](five-path-24-events.md), [threshold](five-path-25-thresholds.md), and [first-change](five-path-26-first.md) arguments close the last double-primary alternative. No prescribed-edge or general five–five exclusion is claimed. Independently checked AI-assisted hand proofs; not peer reviewed.

40. [A single common neighbor forces the short path at a five-site](three-shared-short-single.md). Under ordinary terminal preparation, all overlaps at most three, and no high-to-high pair entry, any four–five edge with a single primary has two identical single primaries and the entire five-site active graph is P4 plus an isolate. The proof uses the [adjacent-arc exchange](three-shared-adjacent-exchange.md), with no added binary-component preparation. Independently checked AI-assisted hand proofs; not peer reviewed.

41. [No dual four-sites without pair entry](three-shared-no-dual.md). In an ordinarily terminal sample with high-edge overlaps at most three and no high-to-high cofinal exact active-pair entry, complementary partnerships are impossible and every four-site has exactly one active pair. Independently, [every five-site has active graph P4 plus an isolate](three-shared-short-path.md). The proof uses the [local dual-overlap test](three-shared-dual-overlap.md), [exterior-free states](three-shared-exterior-free-states.md), [local pure-edge tests](three-shared-local-pure.md), [dual rim](three-shared-dual-rim.md), and [five-pole count](three-shared-five-pole-count.md). It does not exclude the entire no-entry branch. Independently checked AI-assisted hand proofs; not peer reviewed.

42. [Pair entry unless a high edge shares four labels](three-shared-pair-entry-map.md). In an ordinarily terminal sample with a high edge, either some high edge shares at least four labels or some directed high edge has cofinal exact shared-pair arcs. The final wall argument uses [radial reflection](three-shared-radial-reflection.md), [signed bands](binary-wall-signed-band.md), [eligible sites](three-shared-eligible-sites.md), [five-site](three-shared-five-wall.md) and [four-site](three-shared-four-wall.md) constructions, [zero-component crossing](zero-component-crossing.md), and the [mixed](three-shared-mixed-wall.md) and [pure](three-shared-pure-gap.md) exclusions. Entry is not forced on a prescribed or necessarily three-shared edge. Independently checked AI-assisted hand proofs; not peer reviewed.

43. [A spanning path prevents an all-large unit hexagon around a five-site](five-spanning-hexagon.md). In a jointly terminal ordinary, binary and witnessed-triple sample, every regular unit-radius hexagon around a five-site with a spanning active path has a vertex of order at most four (at most three if no four–five edge is incident to the center). A closing active edge is allowed; no rim activation or passage is required. The result does not assert that a high primary forces such a hexagon. Independently checked AI-assisted hand proof; not peer reviewed.

44. [A matched isolate or a mixed edge in the retained five-list component](five-spanning-entry.md). In each eligible edge-containing passage-free unequal five–five component of the stated jointly terminal setting, there is a matched site with an isolated active label or a unit edge with one high and one low primary in that same component. The chain uses [high runs](five-spanning-runs.md), [alignment](five-spanning-alignment.md), [flank returns](five-spanning-return.md), and [the spanning-endpoint reduction](five-spanning-mixed.md). It does not prescribe a particular edge. Independently checked AI-assisted hand proofs; not peer reviewed.

45. [A single low primary forces a matching across a spanning endpoint](five-spanning-triple-arm.md). In the specified jointly terminal passage-free unequal five–five setting, a spanning path at the endpoint missing the single low primary's private hue forces a matching at the other end, regardless of the other primary. It does not force a spanning path there. Independently checked AI-assisted hand proof; not peer reviewed.

46. [Directed pair entry on a three-shared high edge, unless some edge shares four](three-shared-directed-entry.md). Any ordinarily terminal sample with a high edge has either an edge sharing at least four closed-support labels or cofinal exact shared-pair arcs on a directed edge sharing exactly three. The proof allows two-shared entries and uses [local triangles](three-shared-local-triangles.md) with its [mandatory high-emitter erratum](three-shared-local-triangles-errata.md), [private passage](three-shared-local-passage.md), [localized transmitters](three-shared-local-transmitters.md), [no dual](three-shared-local-no-dual.md), [incoming tips](three-shared-incoming-tips.md), [sourced walls](three-shared-entry-walls.md) and [wall cuts](three-shared-entry-cut.md). It does not prescribe an edge, require reciprocal entry, or settle six-colorability. Independently checked AI-assisted hand proofs; not peer reviewed.

47. [Corrected high-triangle proof and both downstream restorations](two-shared-edge-types-restoration.md). The [two-mixed-vertex replacement](two-shared-mixed-triangle-replacement.md) repairs the faulty robustness inference. Under ordinary terminality and existence of a high edge, both original conclusions follow with the mandatory corrections: some high edge shares at least three labels; and either some high edge shares at least four or one sharing exactly three admits directed cofinal exact shared-pair entry. The two downstream uses were independently checked. No prescribed edge, reciprocal entry, or six-color impossibility is asserted.

48. [An unmatched endpoint at a low double-private primary: the two flanks](five-spanning-deficient-frame.md). At a low double-private primary, forces the two neighboring flanks of a putative unmatched endpoint.

49. [Eliminating the returns at an unmatched endpoint](five-spanning-deficient-returns.md). Excludes the remaining returns, forcing both ends to span whenever an edge has a low primary under the stated assumptions.

50. [A mixed single-private edge: excluding the far return](five-spanning-single-far.md). Rules out the far return in a mixed single-private chart.

51. [The two low flanks of a mixed single-private edge](five-spanning-single-flanks.md). Shows both outer flanks are low and restricts their short-side returns.

52. [A mixed single-private edge: retention and the first forced sender](five-spanning-single-retention.md). Pins two retained labels and the first sender on the short side.

53. [A mixed single-private edge forces a triangle of three different five-lists](five-spanning-single-triangle.md). Forces a triangle of distinct five-lists within the retained component.

54. [The opposite exterior primary of the owner is always low](five-spanning-single-pins.md). Forces the opposite exterior primary low and gives actual directions on both signs.

55. [Fixed complementary pair and active order at a single-primary owner](five-spanning-single-order.md). Fixes the complementary pair and bounds the active order, with cofinal exact arcs.

56. [In the absence of mixed doubles, exterior ownership cycles](five-spanning-single-cycle.md). Without mixed doubles, forces a cyclic assignment of the three directed edges.

57. [Two low primaries when mixed doubles are unavailable](five-spanning-double-reuse.md). Recovers the two-low comparison even when high primaries are allowed elsewhere.

58. [A middle threshold with a possible missing edge in each cycle](five-spanning-cycle-threshold.md). Obtains the needed threshold without assuming three closed cycles.

59. [A mixed edge forces a mixed double somewhere in the retained component](five-spanning-cycle-lock.md). In any eligible edge-containing retained component, either a matched vertex has an isolated label or a mixed edge has a double-private low common unit neighbor. This combines the lock with [the earlier mixed-entry theorem](five-spanning-entry.md); it does not exclude mixed doubles, choose an edge, or settle six-colorability.

60. [The two radial sides at a three-shared dual edge](three-shared-dual-sides.md). At a three-shared edge with a dual four-site, fixes the radial sides and gives reverse entry or the stated two-exterior cover.

61. [Saturated contacts and a one-way four–five edge](three-shared-dual-saturation.md). Gives a saturation test and restricts the common-neighbor lists in a one-way four–five chart.

62. [A five-site and two mixed dual neighbors: the common sign](three-shared-five-sign.md). Determines the true arms and low-single alternative at a five-site between two mixed dual neighbors.

63. [Two dual mixed neighbors of a five-site need an additional double](three-shared-five-second-ring.md). Forces an exterior common neighbor to carry both of the relevant private labels.

64. [Positive sign with an exterior double](three-shared-five-positive.md). Excludes the positive orientation when an exterior double occurs.

65. [The only possible exterior double at a mixed dual triangle with a five-site](three-shared-five-double.md). In the remaining orientation fixes the exterior double list and proves its exterior pair is nonrobust.

66. [No mixed dual–dual triangle at a five-site without four-emitter entry](three-shared-five-dual-mixed.md). In an ordinarily terminal sample where high edges share at most three labels, the specified five-site triangle with two four-sites dual and mixed on their mutual two-shared edge forces some four-site to emit directed cofinal exact-pair entry across an exactly three-shared high edge. The edge need not belong to the given triangle. This is not an exclusion of all such triangles without the no-entry hypothesis, nor a solution to six-colorability. AI-assisted hand proofs independently checked; not peer reviewed.

67. [One mixed dual neighbor suffices for the sign test](three-shared-five-one-sign.md). Adapts the sign and arm comparisons to the case where only one of the two mixed four-sites is dual.

68. [A projected switch excludes a missing arm at the five-site](three-shared-five-one-switch.md). Rules out switches between the candidate letters on the relevant arc by projecting to a translated unit circle.

69. [The dual flank with only cofinal tests on the opposite side](three-shared-five-dual-flank.md). Classifies the exterior flank next to the dual neighbor without treating cofinal arcs at the opposite flank as actual arms.

70. [Mixed neighbors of a five-site: one dual end already forces entry](three-shared-five-one-dual.md). Under ordinary terminality and an overlap bound of three for every high edge, a five-site triangle with two mixed four-neighbors forces four-emitter entry on an exact-three edge if at least one of those neighbors is dual. The edge need not be in the triangle. The both-single case is not covered. AI-assisted hand proofs independently checked; not peer reviewed.

71. [A transverse switch on the five-site circle row](three-shared-five-single-switch.md). Uses exact pair constraints and circle projections to pin the approaching intervals to the five-site.

72. [The two single ends cannot both have split covers](three-shared-five-single-sign.md). Excludes two split covers, leaving cofinal switches in the fixed both-single chart.

73. [The two-switch rows at two single mixed ends](three-shared-five-single-rows.md). Restricts the translated lists and active pairs at the remaining switch sites.

74. [Elimination of the two-switch rows](three-shared-five-single-end.md). Eliminates all three behaviors of the neighboring cover, closing the both-single mixed case under T3 and R4.

75. [A triangle with two mixed neighbors of a five-site forces a four-site emitter](three-shared-five-mixed-neighbors.md). Under ordinary terminality and a global overlap bound of three, the specified five-site triangle with two four-sites each mixed on their mutual two-shared edge forces directed cofinal exact-pair entry from some four-site on a three-shared high edge. This now covers both-single as well as one- and two-dual cases. The edge need not be part of the triangle, and the theorem does not assert that the triangle exists or settle six-colorability. AI-assisted hand proofs independently checked; not peer reviewed.

76. [Correction to the full R/R test: the exterior side](matched-five-24a-exterior.md). Repairs the full R/R test on the genuine exterior side without the false negative-offset comparison.

77. [Correction: the positive M endpoint and the M/M case](matched-five-26a-middle.md). Repairs the positive M/M elimination and the usable initial column from the old proof.

78. [Correction: a positive E endpoint cannot have the other primary high](matched-five-28a-fifth.md). Replaces Parts 27–28, selecting a low second primary without the invalid circle-side comparison.

79. [Mandatory corrected proof map for the matched noncycle theorem](matched-five-noncycle-restoration.md). Restores same-component noncycle selection and its dependent selection application under the original scoped hypotheses. Use this reading map in place of the original overview.

80. [A five-site cannot flank a pure–mixed edge without four-site entry](three-shared-five-pure-mixed.md). Excludes a five-site common tip of a pure–mixed edge if there is no four-site entry on three-shared edges.

81. [Two five-site tips: the shared activation cannot occur at both ends](three-shared-five-both-tips.md). Excludes two five-site tips when the two pure ends both activate their shared pair.

82. [Two five-site tips: the private-only end](three-shared-five-private-tip.md). Excludes the remaining two-five-tip pure case with a private-only end.

83. [Splitting two covers through an activated point](three-shared-split-projection.md). Splits two transverse covers into actual arms via a matched projection test.

84. [The opposite high corner of a five-site triangle](three-shared-five-four-tip.md). Excludes an opposite four-site tip in the fixed 5–4–4 triangle under T3 and R4.

85. [The low opposite tip: the private end cannot be dual](three-shared-five-low-dual.md). Under ordinary terminality, overlap at most three, and no four-site entry across a three-shared high edge, any unit triangle with a five-site and two four-sites has the displayed remaining pure–pure form, up to relabeling and reflection. The opposite tip has order two or three, neither four-site is dual, and the translated pair intervals are cofinal, not necessarily full arms. The form is not excluded or claimed realizable. AI-assisted hand proofs independently checked; not peer reviewed.

86. [A middle label with only two companions cannot be silent on both arms](five-spanning-double-silent.md). Rules out silence on both arms for the stated detached-middle configuration.

87. [Mixed doubles: the only possible variation of an incoming nonsender pair](five-spanning-double-variation.md). Reduces cofinal variation of the incoming nonsender to a single pair of choices in the normalized frame.

88. [A varying pair forces repetition at the high primary](five-spanning-double-repeat.md). Shows variation would repeat a five-list at the high primary.

89. [The two inward pairs of a mixed double are constant on their indicated sides](five-spanning-double-fixed.md). Excludes both repetitions and fixes the inward nonsender pair at each end on its indicated side.

90. [A second nonsender on a mixed double forces two positive signs](five-spanning-double-second.md). Forces equal positive signs if either end has a cofinal second nonsender.

91. [A mixed double: the path with the backward private edge is impossible](five-spanning-double-back.md). Excludes the backward private activation in that case.

92. [A mixed double: the second letters must be active together](five-spanning-double-front.md). Forces the front pair and restricts the active graph to a five-cycle or one of its stated subpaths.

93. [A mixed double with a second nonsender: the flank at Y is low](five-spanning-double-flank.md). Forces one flank low and missing a specified label.

94. [The opposite high list and low short arms](five-spanning-double-omission.md). Pins the opposite five-list and exact short-arc options.

95. [At the high primary of a mixed double with a second nonsender](five-spanning-double-apex.md). Gives the matching and sign table at the high primary and makes the positive short arm exact.

96. [A mixed double with a second nonsender: middle changes](five-spanning-double-tracks.md). Controls middle changes using the two tracked circles and same-component entry.

97. [A mixed double cannot have a second nonsender](five-spanning-double-second-close.md). In the stated jointly terminal retained five-list component with every matched vertex spanning, at each end of a mixed double one short side has a fixed nonsender pair on generic samples, and the opposite side always sends on sufficiently short generic samples. This does not rule out additional labels on the sending side or eliminate mixed doubles. AI-assisted hand proofs independently checked; not peer reviewed.

98. [The single-activation five-tip residual: the two further neighbors](three-shared-five-single-tips.md). Synchronizes the three translated pair intervals at two directions and restricts the additional neighbor lists.

99. [A mandatory synchronized boundary in the single-activation five-tip triangle](three-shared-five-single-boundary.md). Forces a genuine boundary at the opposite synchronized approach and constrains its neighboring lists.

100. [A tangent restriction and a shutdown of the second private activation](three-shared-five-single-tangent.md). Locates the low-tip component by external tangency and excludes one active pair at the five-site.

101. [The low opposite neighbor is forced to use the missing letter](three-shared-five-single-missing.md). Eliminates one of the three possible lists at the opposite neighbor.

102. [Four excluded activations at the five-site](three-shared-five-single-graph.md). Reduces the five-site active graph to two required pairs, at most one cross-pair, and an isolated label.

103. [A second high four-site opposite the private end](three-shared-five-single-opposite.md). Forces the opposite four-site and two cofinal local states without assuming isolated switches.

104. [Opposite half-covers rule out the second high end](three-shared-five-single-half.md). Uses two opposed cover germs to exclude the order-four opposite neighbor.

105. [The final low end: two projections and a tangent comparison](three-shared-five-single-close.md). Eliminates the final order-three case by shifted-center projections and a tangent comparison.

106. [A five-site on a high triangle forces a four-site emitter](three-shared-five-emitter.md). Under ordinary terminality and a global overlap bound of three on high edges, any high triangle containing an order-five site forces an order-four emitter on some exactly three-shared high edge, not necessarily on the triangle. The result does not assert such a triangle exists or resolve six-colorability. AI-assisted hand proofs independently checked; not peer reviewed.

107. [A mixed double: the two inward pairs share a letter](five-spanning-double-disjoint.md). Proves that the two inward nonsender pairs share exactly one label.

108. [Mixed double: signs when the shared inward label is the common primary hue](five-spanning-double-common-signs.md). Restricts the signs in the case where the inward pairs share the common primary label.

109. [Mixed double with a common inward hue: fixed returns on both flanks](five-spanning-double-common-returns.md). Pins the flanking returns under the common-primary assumption.

110. [Mixed double: the shared inward letter cannot be the common primary hue](five-spanning-double-common-close.md). Excludes the common primary label from the intersection of the inward pairs.

111. [A mixed double must have negative primary signs](five-spanning-double-negative.md). In the stated fixed retained five-list component with every matched vertex spanning, the full limiting directions of the common primary label have negative comparison signs at both endpoints of every mixed double, in the normalized frame. This leaves the negative case, not a contradiction. AI-assisted hand proofs independently checked; not peer reviewed.

## Results · 16 December 2026

1. [The full-six component edge obstruction](full-six-edges.md). A unit-distance component of points in all six closures has no edge if all its high neighbors are full and its active pair labels have robust degree at least two.

2. [The equal five-label component edge obstruction](equal-five-edges.md). Analogous component-local restrictions on high neighbors and active-pair degrees rule out an edge in a fixed five-label component.

3. [A high edge with different lists must occur if any high edge occurs](high-edges-need-different-lists.md). Combining the four-, five-, and six-label results, a unit edge between points in at least four closures forces some such edge with unequal support lists under the local active-pair degree rule. This neither supplies an edge nor forbids unequal lists.

4. [The five-six component obstruction](five-six-edges.md). A component containing a five-six edge must also contain a four-label vertex or an edge between distinct five-lists, under the active-pair degree rule.

5. [A high edge forces a list change at four or between fives](high-edges-force-four-or-unequal-five.md). If any high edge exists and the active-pair degree rule holds at all endpoints, some unequal-list high edge touches a four-site or joins two five-sites.

6. [A five-six edge forces different lists off the full vertices](five-six-nonfull.md). Under the active-pair degree rule, any high component with an edge incident to a five-site contains an unequal-list edge with neither endpoint full.

7. [A dual four-six edge forces different nonfull lists](dual-four-six.md). In a fixed dense-open sample satisfying the listed local degree, witness, and no-move assumptions, a dual four-six edge forces an unequal-list edge with neither endpoint full in the same component.

8. [Deleting an active pair leaves at most two robust components](active-pair-deletion.md). A replacement of a dense-open sample can enforce this rule everywhere without creating new closed unit links, but need not preserve particular sites. A separate [four-six obstruction](four-six-distinct-outsiders.md) excludes two distinct single-outsider primaries in a fixed sample under the stated local assumptions.

9. [A two-window degree obstruction](two-window-degree.md) and [a bound on signed return intervals](signed-return-intervals.md). Four local geometric hypotheses force a color to have contact degree at most one; an application bounds an entire return set by two open components under the stated partner and coverage hypotheses, without a first-switch assumption.

10. [Two through double-outsider primaries at a one-active four-six edge](one-active-through-doubles.md), with the [required marker correction](one-active-bb-6-markers.md). Under the stated fixed-component and local no-move hypotheses, the two colors absent at the four-site cannot both pass through both low common neighbors on the full site's unit circle.

11. [No two low double-outsider primaries at a one-active four-six edge](one-active-double-primaries.md). Under the same fixed local hypotheses as result 10, the two common neighbors cannot both be low and both carry the two colors missing at the four-site, even when those colors fail to continue through the neighbors. Single-outsider and full-primary cases remain.

12. [A two-slot order obstruction on unit circles](plane6_two_slot_order.md), with the [required geometric correction](plane6_two_slot_order_erratum.md) and [angular order criterion](plane6_two_slot_criterion.md). Under the stated local support and contact-degree hypotheses, the same pair cannot contact on both designated slots. The criterion orders the two through-pair parameter sets and does not require finitely many switches.

13. [A forced passage at a mixed four-six edge](one-active-ab-mixed-edge.md). Under fixed local hypotheses, the common outsider passes through the single-outsider neighbor. If the second outsider passes through the double-outsider neighbor, exact complementary-pair arcs cannot accumulate at the four-site and connected common-outsider rays cannot have opposite strict projections.

14. [No mixed low primaries at a one-active four-six edge](one-active-ab-exclusion.md). Under the stated fixed-component hypotheses, two low common neighbors must have identical lists consisting of the active pair and one missing color; this leaves repeated singles and cases with a full common neighbor.

15. [Two low primaries force passage at a four-six edge](one-active-aa-passage.md), with the [required order clarification](one-active-aa-17a-orders.md). Under the fixed local hypotheses, the two low common neighbors must have the same single outsider, and the other outsider must pass through the full endpoint on the unit circle of the four-site. This does not exclude such a passage or a full primary.

16. [A four-six edge must have a full common neighbor](four-six-full-primary.md). In a fixed component under the stated local hypotheses, the two common unit neighbors cannot both be low, even in the forced-passage case. The result does not rule out edges with a full common neighbor.

17. [Passage at a low single primary](four-six-single-passage.md). Under the fixed hypotheses of item 16, if exactly one common unit neighbor is full and the low neighbor has the sole active pair of the four-site plus one outsider, that outsider occurs on both sides of the low neighbor on the unit circle of the full endpoint. The passing case and the other configurations remain open. Independently checked AI-assisted working proof; not peer reviewed.

18. [A low primary at a four–six edge needs both outsiders](four-six-single-exclusion.md). In the fixed local sample of items 16–17, a low common unit neighbor of a four-site and a full site must carry both hues absent at the four-site. One low double and one full neighbor, or two full neighbors, remain possible in the classification. Independently checked AI-assisted hand proof; not peer reviewed.

19. [A low double cannot face a full common neighbor](four-six-low-double.md). Together with items 16 and 18, this forces both common unit neighbors of a four-site and a full site to be full under the fixed hypotheses, and hence six full vertices of the regular unit hexagon around that four-site. The result does not establish that such an edge must exist. Independently checked AI-assisted hand proof; not peer reviewed.

20. [A four-site cannot be surrounded by full hexagons](four-six-full-hexagon.md). This excludes every four–full unit edge in one fixed high component satisfying the stated assumptions, by ruling out the final full-hexagon configuration left by item 19. Independently checked AI-assisted hand proof; not peer reviewed.

21. [A change of list away from the full sites](high-edges-need-different-nonfull-lists.md). Under the stated fixed-component hypotheses, an edge incident to a five- or six-site forces an unequal-list edge between two nonfull sites in the same component. The whole-graph corollary also assumes a high edge exists and the hypotheses hold for every component with an edge. Independently checked AI-assisted deduction; not peer reviewed.

22. [Boundary cuts for high support lists](high-link-cuts.md). Closed high-support configurations admit the cuts needed for the simultaneous preparation below. Includes a self-contained version of the existing four-hue common-star obstruction; no priority claim. Independently checked AI-assisted hand proof; not peer reviewed.

23. [Simultaneous preparation for the nonfull-edge theorem](nonfull-edge-preparation.md). Any proper dense-open six-label sample admits a single prepared sample meeting all assumptions of item 21, with no new closed links and every final high list contained in its original list. The prepared high graph is edgeless or has an unequal-list edge with both endpoints nonfull. High-edge existence is not established. Independently checked AI-assisted hand proof; not peer reviewed.

24. [High edges in a six-hue sample: reducing separation to the empty locus](edgeless-high-locus.md). In the terminal prepared sample of item 23, an edgeless high graph implies there are no high sites at all. The 17 linked hand proofs do not require a positive high-site existence theorem; the stronger entry corollary in the overview explicitly takes that separate antecedent as input. The unequal nonfull-edge alternative remains open. Independently checked AI-assisted hand proof; not peer reviewed.

25. [High-site existence via the actual boundary traces of terminal triples](terminal-high-site.md). Every terminal sample in item 23 has a point with at least four supported hues, independently of the older four-support cycle-site theorem. Together with items 21 and 24, this forces an unequal-list edge with both endpoints nonfull in the terminal sample. The possible orders are 4–4, 4–5 and 5–5. This does not rule out that edge or resolve plane six-colorability. Independently checked AI-assisted hand proof; not peer reviewed.

26. [Four alternating switches force a third neighboring hue](plane6_four_alternating_switches.md). Eight specified one-sided through arcs, two supported hub hues and the active-label degree condition at the two middle sites force one middle list to contain a hue outside the four specified hues. Independently checked AI-assisted local proof; not peer reviewed.

27. [A one-sided propagation law from two complementary contacts](plane6_complementary_arc_propagation.md). Under the stated local angle and support assumptions, two earlier complementary contacts prevent an interior start of the specified two-hue through locus: it is empty or an initial interval, without a finiteness assumption. Independently checked AI-assisted local proof; not peer reviewed. Neither item excludes an arbitrary unequal edge.

28. [Binary-component preparation](binary-component-preparation.md). A fresh jointly terminal sample may be prepared in which each hue at every exact two-site has a nontrivial closed component through that site. The preparation does not retain a prescribed chart. Independently checked AI-assisted proof; not peer reviewed.

29. [Differing five-lists: a private passage forces a repeated row](unequal-five-repeated-row.md). In one jointly terminal sample, assuming a private hue passes at an unequal five–five edge and the specified rims have no four-sites, the support lists on the unit hexagon are forced except for the two listed choices at the opposite vertex. The repeated rows and the neither-passage branch remain open. Independently checked AI-assisted hand proof; not peer reviewed.

30. [Different five-lists: a component must contain a mixed order or a passage-free edge](unequal-five-passage-free.md). In a jointly terminal sample, any component with an unequal-list five–five edge contains a four–five edge or an unequal five–five edge with neither private passage. The existence statement is for the same component, not for a prescribed edge. The three remaining targets in the replacement sample are unequal four–four, four–five, and passage-free unequal five–five. Independently checked AI-assisted hand proof; not peer reviewed.

31. [Different five-lists force a matched endpoint or a mixed order](unequal-five-matched-end.md). A jointly terminal component with an unequal five–five edge either contains a four–five edge or some unequal five–five edge with two disjoint active pairs at at least one endpoint. The stronger same-edge statement is item 32. Independently checked AI-assisted hand proof; not peer reviewed.

32. [The matched endpoint can be chosen on a passage-free edge](neither-five-14-same-edge.md). With no four–five edge, every edge-containing component of the passage-free unequal five–five subgraph has an edge with both properties: neither private passage and a matched endpoint. No claim is made about a prescribed edge, nor are these matched configurations excluded. Independently checked AI-assisted hand proof; not peer reviewed.

## Results · 15 December 2026

1. [Exclusion of the seventeen-palette profile 262141](262141-full-exclusion.md). The signed guard winding and the angular switch at a same-side detour rule out simultaneous omission of $124$, $356$, and $456$. Together with 261119, this excludes two of the seven exact-seventeen profile classes; the lower bound remains seventeen.

2. [Exclusion of the seventeen-palette profile 131071](131071-full-exclusion.md). A forced reciprocal seam and an angular phase change rule out simultaneous omission of $346$, $356$, and $456$. Three of the seven exact-seventeen classes are now excluded; the lower bound remains seventeen.

3. [Exclusion of the seventeen-palette profile 245759](245759-full-exclusion.md). Guard winding and hand analysis of the three possible signed crossing types rule out simultaneous omission of $246$, $356$, and $456$. Four of the seven exact-seventeen profiles are now excluded; the lower bound remains seventeen. [Read the correction to the isolated-switch argument.](245759-2-isolated-erratum.md)

4. [Exclusion of the seventeen-palette profile 262135](262135-full-exclusion.md). Two projected guard counts and the last crossed bridge rule out simultaneous omission of $126$, $356$, and $456$. Five of the seven exact-seventeen classes are now excluded; the lower bound remains seventeen.

5. [Exclusion of the seventeen-palette profile 229375](229375-full-exclusion.md). Winding of all selected contours forces a signed contact, ruling out simultaneous omission of $256$, $356$, and $456$. Six of the seven exact-seventeen classes are now excluded; the lower bound remains seventeen.

6. [Exclusion of the seventeen-palette profile 520159](520159-full-exclusion.md). The last exact-seventeen class cannot omit $135$, $236$, and $456$ together. [Exact verifier](verify-520159-full-exclusion.js).

7. [At least eighteen palettes in a proper six-coloring of the plane](eighteen-palette-lower-bound.md). All seven possible classes with exactly seventeen palettes are excluded. The bound applies without any regularity assumption; the existence of a six-coloring remains open. [Orbit verifier](verify-eighteen-palette-lower-bound.js). [Correction to the proof of one case.](245759-2-isolated-erratum.md)

8. [The disjoint-omission case 524286](524286-full-exclusion.md). In every split of six colors into two triples, at least one triple occurs on a unit equilateral triangle. This excludes one of the three exact-eighteen classes; the lower bound remains eighteen.

9. [The one-common-label omission case 520191](520191-full-exclusion.md). The missing palettes of a proper six-coloring cannot include two triples meeting in exactly one label. Two of the three exact-eighteen classes are excluded; only two omissions sharing a pair remain, and the lower bound stays eighteen.

10. [The common-pair omission case 262143](262143-full-exclusion.md). A proper six-coloring cannot omit both $356$ and $456$, or any two palettes sharing two labels.

11. [At least nineteen palettes in a proper six-coloring of the plane](nineteen-palette-lower-bound.md). All three exact-eighteen classes are excluded, without imposing any regularity on the coloring. Whether the plane admits a six-coloring remains open.

12. [Every proper six-coloring must realize all twenty palettes](524287-full-exclusion.md). Omitting any one three-color combination on unit equilateral triangles is impossible without any regularity assumption. The existence of a six-coloring remains open.

13. [All twenty unit-triangle palettes within radius 8.77](all-twenty-radius.md). In any proper six-coloring, every open disk of radius 8.77 contains an entire unit equilateral triangle of each palette.

14. [Nine incident palettes and an improved radius of 8.04](nine-incidences-radius.md). A new local contact argument reduces the radius in which every palette must occur from 8.77 to 8.04, without assuming regularity of the original coloring.

15. [Reciprocal square contacts and a radius of 7.04](reciprocal-squares-radius.md). Comparing neighboring contact sites gives a smaller radius within which every unit-triangle palette must occur.

16. [A regular six-cycle must have six circular contacts](regular-six-cycle-pins.md). Six true contact rays spaced exactly 60° apart force six unit-circle contacts with a common orientation, excluding straight contacts in that configuration.

17. [Exclusion of a regular six-cycle of true contacts](regular-six-cycle-exclusion.md). A second-shell argument also excludes the simultaneous circular contacts when the six selected rays are consecutive at 60°. Irregular six-cycles are not excluded.

18. [Exclusion of an attached six-rim](attached-six-rim-exclusion.md). In a proper dense-open six-hue sample, the six closed hue components through a common point cannot cover its unit circle, even without assuming equally spaced contact directions. [Interior argument](attached-six-rim-interior.md) · [Exact finite verifier](verify-attached-six-rim.js). This does not decide whether six colors suffice.

19. [At most five components at a point reach its unit circle](six-radial-components.md). In a proper dense-open six-hue sample, at least one hue is absent at any given point or its component through that point stops short of radius one. The through-components leave an open arc of at least 12° on the unit circle. The proof uses the attached-rim exclusion; the general six-color question remains open.

20. [One component has limiting directions confined to less than 60°](six-component-angular-spread.md). For a proper dense-open six-hue sample, at any point in all six closed supports, at least one attached component has angular width below 60° (an isolated component counts as having no limiting directions).

21. [Signed rim separation at any point](signed-rim-separation.md). Even without assuming a six-supported center, some hue has two signed directions more than 120° apart, when interior directions are taken antipodally and combined with exterior ones. These are constraints on the dense-open model, not a decision between six and seven colors.
22. [Equal four-label edges cannot exhaust a nonempty high graph](equal-four-edges.md) — In a dense-open six-hue sample satisfying the endpoint leaf rule, a unit edge between two points with at least four closure labels forces some such edge to have unequal lists or a common list of size at least five. The eleven-part hand-proof package does not establish that a high edge exists. It addresses different hypotheses from [Sokolov–Voronov’s map-type theorem](https://arxiv.org/abs/2502.01958).

23. [A five-label high triangle requires a different-list high edge or a local degree failure](equal-five-triangle.md). A unit triangle with the same five closure labels at all three vertices cannot have that list at every high point on their unit circles while satisfying the local active-pair degree condition.

24. [The six-label high-triangle obstruction](equal-six-triangle.md). A unit triangle of six-label sites is impossible if the local degree and full-neighbor conditions hold along its connected cluster of full triangles. Combined with the four- and five-label cases, the high graph is triangle-free if every high edge has equal lists and the endpoint active-pair degree rule holds. These conditional results do not exclude a single high edge or unrestricted six-colorings.

## Results · 14 December 2026

1. [Exclusion of the seventeen-palette profile 261119](261119-full-exclusion.md). No proper six-coloring can simultaneously omit $234$, $356$, and $456$ as unit-equilateral palettes. This excludes one of the seven exact-seventeen profile classes; the lower bound remains seventeen.

## Results · 13 December 2026

1. [The unit pair can be required to share a supported hue](shared-hue-unit-pair.md). Every proper dense-open six-hue sample has a unit pair of robust cycle sites that share a closed-support label.
2. [Two robust cycle sites at unit distance, with no finiteness assumption](unrestricted-unit-pair.md). A finite-window class construction forces a unit pair of robust cycle sites without any local-finiteness assumption.
3. [High-support centers force unit cycle sites without a finiteness assumption](unrestricted-unit-cycle-gaps.md). Four supported hues force at least three unit cycle neighbors, and five or six force at least six.
4. [A three-hue annulus law and counts of distinct cycle sites](unrestricted-three-hue-annulus.md). A clear unit rim at a triple-support center has literal degree three modulo six and at least five cycle sites on each side.
5. [A complementary-triple gap without through-contacts](unrestricted-complementary-gap.md). A clear-rim triple center cannot be less than two units from a robust cycle site of complementary type.
6. [Complementary three-way contacts force a common unit cycle site](complementary-through-contacts.md). For complementary through-contact triples, both common unit-circle intersections have at least four supports and one is a robust cycle site.
7. [Equal supported triples cannot recur across the outer part of a unit disk](equal-triple-outer-gap.md). Two clear-rim centers with the same triple cannot be separated by a distance in the outer part of the unit disk.
8. [The degree changes sign between distances one and two](equal-triple-degree-sign.md). Equal triples at distances between one and two have opposite angular degrees.
9. [Three separated groups of transitions for every complementary pair](three-transition-groups.md). Any complementary label pair needs at least three short-arc groups of genuine component transitions.
10. [A graph of degree at most three cannot carry planar parity by short faces](cubic-short-face-parity.md). A spatial graph of maximum degree three cannot realize nonzero planar parity with a locally finite boundary-free family of triangle and square faces.
11. [Charged neighbors of a high-support point](high-support-unit-neighbors.md). Local finiteness strengthens the charged-neighbor count and forces a regular hexagon in an equality case.
12. [Three remaining hues force a literal circulation of size at least three](three-hue-lifted-degree.md). The three-color degree law forces separated component groups on every used outside hue.
13. [Repeated colors in a short lifted cycle, and a full-disk barrier](short-lifted-cycle-barrier.md). A six-colored finite disk demonstrates why a seven-component winding cycle need not use seven colors.

14. [Four remaining candidates with exactly sixteen unit-equilateral palettes](four-sixteen-palette-candidates.md). Three more exclusions leave four relabeling types, or 1,125 labeled lists, at the still-unchanged lower bound of sixteen.
15. [Exclusion of the sixteen-palette list 245758](245758-full-exclusion.md). Signed paired contacts are incompatible with the remaining low-support split-profile terminal states.
16. [Isolating all robust cycles in the split list 245758](245758-local.md). An angular screen gives local finiteness of robust cycles in all six hues of the split profile. [Exact verifier](verify-245758-local.js).
17. [No six-label center in the split list 245758](245758-no-six.md). Every possible six-supported angular switch is excluded, including those on tree charts. [Exact verifier](verify-245758-no-six.js).
18. [In 245758, a cycle site supports at most four hues](245758-no-five-cycle.md). Synchronized endpoint responses rule out five-supported robust cycle sites. [Exact verifier](verify-245758-no-five-cycle.js).
19. [Literal seam ends without a nontrivial center component](two-sided-literal-endpoints.md). A literal seam has signed ends even when the center has no nontrivial component of either hue.
20. [The symmetric pentagon: exclusion of 245631](245631-full-exclusion.md). Two paired partners of the remaining pentagon force incompatible unit-circle side constraints.
21. [A two-circle bypass forces nonzero literal charges](two-circle-bypass.md). A path switching between two genuine-centered circles detects a literal charge using only local finiteness for its own edge.
22. [The second equilateral apex strengthens an angular row](outside-apex-row.md). The reflected equilateral apex yields a stronger local compatibility test for ordered angular slots.
23. [A two-palette crescent rigidity lemma and the 241663 chord obstruction](241663-crescent.md). With only two residual palettes, a unit crescent forces an obstruction to a unit pair in a common hub-leaf component.
24. [The windmill: exclusion of 241663](241663-full-exclusion.md). Thin signed succession reduces to one seam type whose opposite end is incompatible with every remaining state.
25. [A guard transition and five witnesses in the windmill 241663](241663-active-start.md). A guard projection yields a paired literal transition and the hub’s closed unit witnesses.
26. [Large components and signed starts in 241663](241663-component-lifts.md). A large-component construction isolates the signed hub transitions without global cycle finiteness.
27. [Angular tests for a signed hub pair in 241663](241663-hub-activation.md). Angular row constraints and signed cones control the two ends of a hub bridge.
28. [The two angular defects of a signed windmill square are on opposite sides](241663-square-strip.md). A signed square permits defects in two opposite angular sectors only.
29. [A unit gap with one missing angular sector on one circle](one-sector-alternator-unit-gap.md). The unit separation rule still holds for a single alternating-hue defect sector of angular length sixty degrees.
30. [Two signed windmill squares cannot be paired](241663-no-paired-squares.md). Two square-type signed bridge ends cannot share the specified hub components.
31. [Signed contacts from a clear rim with only large-component isolation](large-component-charge-transfer.md). A clear rim transfers signed contacts using isolation only on sufficiently large components.
32. [Paired literal cycle sites from one active pair arc, without a local finiteness assumption](one-component-literal-pair.md). One nontrivial center component suffices to obtain paired literal cycle sites along an active common arc.
33. [Literal endpoint charge on large components without global cycle finiteness](large-component-literal-endpoint-charge.md). Large-component isolation gives exact signed seam endpoints without imposing global cycle finiteness.
34. [The 22 thin windmill graphs and indefinite succession](241663-thin-nodes.md). Exact local constraints reduce thin signed windmill sites to 22 graph types and give successor existence. [Exact verifier](verify-241663-thin-nodes.js).
35. [Opposite J slots are impossible on an unmarked windmill chart](241663-antipodal-J.md). The remaining paired charts rule out opposite secondary slots in an unmarked windmill chart.
36. [One remaining candidate with exactly sixteen unit-equilateral palettes](one-sixteen-palette-candidate.md). Only the 229119 orbit remains at size sixteen (360 labeled lists).
37. [Excluding the 98303 palette list](98303-full-exclusion.md). An exceptional chart is incompatible with the signed two-hub bridge.
38. [A two-hub signed bridge in 98303](98303-bridge.md). The two-hub reduction forces a charged bridge linking thin sites or a thin and a heavy site. [Exact verifier](verify-98303-bridge.js).
39. [No all-antipodal thin chart in 98303](98303-no-antipodal.md). Antipodal ordinary charts cannot survive the translated restrictions.
40. [Unmarked thin sites have no exceptional words in 98303](98303-plain-no-exception.md). An unmarked thin site cannot carry exceptional words.
41. [Every thin 12 site is marked in 98303](98303-thin-marked.md). Every thin charged hub site has a leaf alternator.
42. [A radial triangle test: every thin 12 site in 98303 needs an exceptional word](98303-radial-triangle.md). A genuine radial response forces an exceptional angular word.
43. [Strict pair cones by large-component finiteness alone](large-component-pair-cones.md). Large-component finiteness gives strict cones for nontrivial pair contacts.
44. [Marked unit neighbors seen by a nontrivial component](marked-unit-neighbors.md). A nontrivial component restricts the unit neighbors that can alternate.
45. [A pair-local bootstrap from cycles to active centers](pair-local-bootstrap.md). Large components suffice to transfer a cycle to an active center locally.
46. [A crossed two-contact crescent forces a sector](crossed-crescent-sector.md). A configuration of two contact chords forces a nonempty genuine sector.
47. [The 245727 list is impossible](245727-full-exclusion.md). Signed matching, crossed crescents, and corner charts exclude the full list. [Exact verifier](verify-245727-full-exclusion.js).
48. [Local finiteness by edge propagation in 245727](245727-local.md). Refining angular edge propagation makes the robust cycle sites locally finite. [Exact verifier](verify-245727-local.js).
49. [Exclusion of all six supports at one point in 245727](245727-no-six.md). A simultaneous angular test excludes all six supports even at a tree site. [Exact verifier](verify-245727-no-six.js).
50. [A five-support cycle site in 245727 has one of 28 graphs](245727-marked-five.md). Five-support marked cases reduce to 28 exceptional graphs. [Exact verifier](verify-245727-marked-five.js).
51. [Every cycle site in 245727 has at most four supported labels](245727-exceptional-five.md). Compatibility of the possible endpoints excludes all 28 remaining graphs. [Exact verifier](verify-245727-exceptional-five.js).
52. [Excluding 262140 by two sign projections and a pentagon switch](262140-full-exclusion.md). Two binary projections reduce the split list to a pentagon orientation flip, which cannot occur. [Exact verifier](verify-262140-full-exclusion.js).
53. [A unit pair of robust cycle sites with two common supported labels](two-shared-unit-pair.md). Every proper dense-open six-hue representative forces two unit-separated robust cycle sites with at least two common closed-support labels.
54. [Switching one cluster at a time across a nonclear annulus](one-shared-annulus-switch.md). A local annular correction constrains possible cycle-site types if no unit pair shares two labels.
55. [Six simultaneous complementary switches are impossible](six-complementary-switches.md). The six angular constraints cannot cover the directions approaching their center.
56. [A tree-valued angular trace on a rim meeting the cycle locus](switched-torus-trace.md). A switched annulus gives an integer angular lift even when the rim meets the cycle locus.
57. [The switched angular lift has degree three modulo six](switched-three-hue-degree.md). The two extremal lift patterns force the excluded six-switch configuration.
58. [Transport of the switched angular degree and strict event groups](switched-degree-transport.md). Angular lift constraints transfer to well-separated groups of rim events.
59. [Equal-type degree comparisons on nonclear circles](switched-equal-type-signs.md). The degree comparison controls the number of nearby classes of each trivalent type.
60. [A paired-cluster switch in a trivalent annulus](trivalent-paired-cluster-switch.md). Paired local corrections apply under trivalence without the no-shared-two assumption.
61. [Closed-disk restrictions under trivalence alone](trivalent-closed-disk.md). Closed-disk comparisons constrain the terminal classes and force private pairs.
62. [Some robust cycle site supports at least four labels](four-support-cycle-site.md). Trivalence everywhere contradicts cubic short-face parity, so a robust cycle site lies in at least four closed supports.
63. [At least seventeen palettes in a proper six-coloring of the plane](seventeen-palette-lower-bound.md). Any proper six-coloring realizes at least seventeen unordered unit triangle palettes.
64. [Exclusion of the sixteen-palette list 229119](229119-full-exclusion.md). The last sixteen-palette orbit is impossible; the proof links all finite replays.
65. [A clopen two-sided cut for large-component endpoint charges](clopen-two-sided-charge.md). Strict pair cones suffice to recover both signed endpoint charges.
66. [The projected two-hub bridge in 229119](229119-projected-start.md). The projection yields genuine companion incidences at a signed hub.
67. [A signed activation alternative in 229119](229119-signed-activation.md). An angular screen constrains the initial activated hub nodes. [Exact verifier](verify-229119-signed-activation.js).
68. [Strict chromatic chords for 229119](229119-strict-chords.md). The supported seam and chord tests force strict partner separations. [Exact verifier](verify-229119-strict-chords.js).
69. [A narrow signed 15 node is necessary if 12 never carries a charge](229119-narrow-nodes.md). The no-signed-12 branch reduces to a narrow family of signed 15 sites. [Exact verifier](verify-229119-narrow-nodes.js).
70. [Every narrow node with an I arc marks 2 in 229119](229119-narrow-marked.md). An angular transfer forces the missing mark in the narrow family.
71. [The projected 229119 bridge forces a nonzero signed 12](229119-signed-twelve-forced.md). Eliminating the narrow sites forces a signed 12 pair.
72. [The contracted triangle and a two-sided alternative in 229119](229119-contracted-alternative.md). A signed partner is either complementary or has two crossed active pairs.
73. [The opposite-45 alternative in 229119 cannot support 5 at its source](229119-complementary-five.md). Successive angular cuts exclude complementary states with five supports. [Exact verifier](verify-229119-complementary-five.js).
74. [Opposite marks 4 and 5 reduce a signed 12 site to the triangle 123](229119-complementary-square.md). The complementary square reduces to the central three-contact case. [Exact verifier](verify-229119-complementary-square.js).
75. [Excluding the complementary triangle by paired radial contacts](229119-complementary-triangle.md). Paired radial contacts rule out the residual complementary triangle.
76. [The two crossed pairs at a signed 12 site in 229119](229119-thin-words.md). The thin branch admits only a short catalogue of angular words. [Exact verifier](verify-229119-thin.js).
77. [A thin 229119 site marks the remaining leaf](229119-thin-marked.md). Translated triangles restrict the remaining leaf mark.
78. [No thin signed 12 site in 229119](229119-thin-endgame.md). Radial and terminal incompatibilities close the thin branch.

## Results · 12 December 2026

62. [Both cross matchings and the twelve compulsory palettes](common-matching-both-cross-matchings.md). A two-edge common link forces both cross matchings; every strict subprofile of 241500 is impossible.

63. [Genuine rims at rough roots](241500-rough-dense-rims-and-null-triples.md). The exceptional centers have zero length measure; within profile 241500 this includes roots with exactly one support hue in each of three axes.

64. [A unique separator at an exact three-axis junction](241500-three-axis-junction-separator-and-sectors.md). At an exact three-support junction one label supplies the genuine sectors, excluding ordinary three-interface geometry in the genuine-open representation.

65. [Full cross-axis contact in every unit-scale disk](241500-robust-cross-axis-four-cycles.md). Every closed disk of radius $1/\sqrt3$ and every closed unit square contains a full four-cycle of robust fine contacts.

66. [Large connected traces in the merged closed axes](241500-merged-axis-spanning-continua.md). Some merged closed axis has a continuum of diameter at least $\sqrt3 R$ inside each closed disk of radius $R$, although its genuine open components have diameter at most one.

67. [The full 241500 triangle profile is impossible](241500-full-exclusion-circle-lattices.md). For every partition of six labels into three pairs, a proper planar six-coloring must realize a unit equilateral triangle using one label from each pair. The proof forces incompatible lattices of uniformly separated circle centers. This closes the full profile left open by entry 62; unrestricted six-colorability remains open.

68. [Affine probes extend the transverse range](detuned-hex-transverse-affine-extension.md) ([exact replay](verify_detuned_hex_transverse_affine.py)). Strict affine probes cover the central shifts from $9/20$ to $1$ (not including $1$).

69. [All central transverse shifts above the cap threshold are excluded](detuned-hex-transverse-unit-peeling-atlas.md) ([exact replay](verify_detuned_hex_transverse_unit_peeling.py)). An exact 138-case replay, together with the analytic witnesses, excludes $\sqrt5-2<\epsilon<1$ with unrestricted third-stock labels and nonperiodic selectors.

70. [Identical primary palettes fail at every central transverse shift](detuned-hex-transverse-same-four-all-shifts.md). Two-offer charts exclude the entire central family when the two four-hue primary stocks use the same four names.

71. [Small shifts pass the singleton-only test](detuned-hex-small-shift-cap-counterfixture.md). An explicit proper partial coloring meets every strict singleton constraint at $0<\epsilon\le\sqrt5-2$, so a stronger constraint is needed.

72. [A low-shift partial selector and backbone restrictions](detuned-hex-backbone-half-fill-and-corner-handoff.md). A proper partial selector fills a fraction $5/8+\epsilon^2/8$, and the natural frozen backbone forces one remaining stock matching up to symmetries.

73. [The last frozen-backbone matching fails](detuned-hex-checkerboard-corner-cycle.md). Exact two-offer corner implications rule out that matching even without freezing its pointwise choices; every low-shift selector would have to change the backbone.

74. [Any six-colouring needs at least thirteen unit-triangle palettes](at-least-thirteen-triangle-palettes.md) ([exact replay](verify_at_least_thirteen_triangle_palettes.py)). Any proper planar six-colouring, if one exists, realizes at least 13 of the 20 possible unordered palettes on unit equilateral triangles.

75. [An odd unit cycle on two circles and elementary separation](two-circle-odd-walk-and-241500-separation.md). Two unit circles with distinct centers at distance at most $1+\sqrt3$ contain a finite odd unit cycle; this also simplifies the circle-lattice argument and gives a seven-site marked veto.

76. [Circle rigidity with complementary rainbow cofaces](paired-rainbow-cofaces-circle-separation.md). In the enlarged 245724 profile, complete robust cross contacts still force whole unit circles. Same-axis circle centers stay uniformly separated, and mate contacts have zero length in the genuine-support representation. This does not exclude the enlarged profile.

77. [Low central selectors with aligned primary labels](detuned-hex-low-aligned-primary-elimination.md) ([exact replay](verify_detuned_hex_low_aligned.py)). Strict forced-third-stock witnesses exclude seven of the 26 unequal primary matchings throughout the low central interval, without imposing periodic choices.

78. [Two further exact low-shift shadow rules](detuned-hex-low-non-aligned-primary-shadows.md) ([exact replay](verify_detuned_hex_low_non_aligned.py)). The two rules exclude eight further matchings, leaving 11 of 26 in the same template. They constrain actual third-stock tiles without assuming periodicity.

79. [Exceptional angular rotors and parallel-shell synchronization](paired-rainbow-exceptional-ghost-rotors.md). Fully nongenuine angular charts alternate two support lists; a genuine partial fixture with a complete inherited circle around a pure singleton center shows the limit of local propagation.

80. [Full circles propagate at exact three-support and some four-support contacts](paired-rainbow-exact-three-shadow-propagation.md). A unit neighbor supporting the third literal forces the remaining axis around an exact three-support contact. An equal-sign four-support variant also forces a whole outside-axis circle under both outside-literal hypotheses.

81. [The 2345 low-shift matching fails throughout the interval](detuned-hex-low-2345-ribbon-gate.md). An exact binary ribbon and unit gate rule out this matching even for arbitrary third-stock labels and a nonperiodic selector. This brings the low-central count to 16 of 26 ruled out.

82. [Four exact physical motifs exclude B2405](detuned-hex-low-2405-four-motifs.md) ([replay](verify_detuned_hex_low_2405.py)). Four short motifs exclude this low-shift matching without requiring a periodic point selector.

83. [Two further low-shift primary words fail](detuned-hex-low-0241-0314-witnesses.md) ([replay](verify_detuned_hex_low_0241.py)). Physical motifs exclude B0241 and its reflected counterpart while leaving the relevant third-stock labels arbitrary.

84. [Two exact shadows exclude B2415 and B2450](detuned-hex-low-2415-2450-two-shadow.md). A single detuning-tracking point has both of its available hues blocked by genuine unit neighbors.

85. [The central transverse hex-stock template is exhausted](detuned-hex-low-full-diagonal-closure.md) ([final exact replay](verify_detuned_hex_low_3450.py)). All 26 low-shift primary matchings fail, and with the previous high-shift and identical-palette results this excludes the fixed three-stock template for every $0<\epsilon<1$. It leaves other six-colouring constructions open.

86. [A 55-site edge veto and finite compiler for profile 131064](131064-one-edge-veto-and-finite-compiler.md) ([exact replay](verify_131064_one_edge_veto.js)). A finite alternative to the earlier rail proof: the marked edge cannot carry labels 1 and 2, and attachment to any genuine non-five-colourable core gives an unmarked profile-restricted obstruction. No explicit non-five core is supplied.

87. [Six hexagonal centers cannot share one short-circle carrier](constant-short-circle-carrier-veto.md). Exact unit-edge maps between 36 short arcs give a phase flip and a contracting return, excluding one common two-literal carrier with no common-support arc.

88. [First-ring carrier reduction in the single-rainbow profile](coface-inherited-short-carrier-reduction.md) ([exact replay](verify_coface_inherited_short_carrier.js)). Around an exact two-full-axis center, the whole inherited hexad would carry alternating outside-axis circles in 241501; this conclusion is not asserted for 245724.

89. [Two full same-axis circles at distance √3 are impossible](two-full-axis-circles-sqrt3-veto.md). Under the no-common-arc support hypothesis, a transverse odd triangle and exact angular propagation give the veto. Together with the first-ring reduction this excludes the exact two-full-axis center in 241501, not the entire profile.

90. [Finite terminal-mark barriers and two triangular stocks](coface-finite-veto-limits-and-two-stock-extensions.md) ([exact replay](verify_coface_rainbow_in_55_host.js)). Every union of two translated or rotated unit triangular lattices can realize a prescribed exceptional rainbow triangle under the complementary-rainbow profile; the one-rainbow result here only uses the canonical spindle stocks.

91. [A full circle cannot lie in one closed binary NAE phase](binary-nae-no-closed-sign-circle.md). Exact equilateral apex radii produce arbitrarily fine same-sign radial meshes, contradicting an opposite genuine ball.

92. [Two complementary rainbow palettes do not suffice for any pairing](245724-full-exclusion.md) ([exact replay](verify_245724_full_exclusion.js)). Every perfect matching of the six labels has two distinct, noncomplementary transversal unit-triangle palettes in any hypothetical proper six-colouring.

93. [At least eight complementary splits are occupied](eight-occupied-splits.md) ([exact replay](verify_eight_occupied_splits.js)). Three entirely absent splits would yield one of the excluded profiles 131064 or 245724.

94. [The four remaining thirteen-palette candidates](seven-complementary-blocks.md) ([exact census](verify_seven_complementary_blocks.js)). Combining profile restrictions with the previous rooted tests leaves four canonical thirteen-face candidates.

95. [Any proper six-colouring needs at least fourteen unit-triangle palettes](at-least-fourteen-triangle-palettes.md) ([exact replay](verify_at_least_fourteen_triangle_palettes.js)). All four thirteen-face possibilities fail. This is a necessary condition on any proper six-colouring, not a decision between six and seven.

96. [A missing split constrains robust support cycles](missing-split-side-obstruction.md). A common continuum of one whole missing binary side is impossible. The examples also give alternate proofs of previously excluded profiles.

97. [Reciprocal switch obstructions for 229101 and 98285](reciprocal-switch-profiles-229101-98285.md). Both entire allowed profiles fail; the proof passes from a forced alternating rim to incompatible neighboring switches.

98. [The 98297 reciprocal-carrier obstruction](98297-reciprocal-carriers.md) ([replay](verify_98297_reciprocal_carriers.js)). Its alternating switch states force same-carrier circles at separation $\sqrt3$.

99. [The full 241534 profile is impossible](241534-full-exclusion.md) ([replay](verify_241534_full_exclusion.js)). Translated triangle tests and reciprocal-arc conditions reduce all remaining cyclic states to the same-axis circle veto.

100. [The fourteen-palette frontier census](fourteen-palette-frontier.md) ([replay](verify_fourteen_palette_frontier.js)). The necessary combinatorial tests and exact profile exclusions reduce 17 canonical candidates to four.

101. [Three one-split fourteen-palette profiles fail](one-split-reciprocal-exclusions.md) ([replay](verify_one_split_reciprocal_exclusions.js)). In 81887, 90047 and 98043 no ordered pair of neighboring switch states satisfies both directed conditions.

102. [Three circles cannot share one alternating hue](three-circles-one-alternating-hue.md). Rotation of transverse unit contacts makes the other two phases agree and yields the two-circle contradiction at separation $\sqrt3$.

103. [The last fourteen-palette profile 241503 is impossible](241503-full-exclusion.md) ([replay](verify_241503_full_exclusion.js)). All 589 cyclic states either fail the local tests or force the three-circle configuration.

104. [Any proper six-colouring needs at least fifteen unit-triangle palettes](at-least-fifteen-triangle-palettes.md). All fourteen-face candidates are excluded; unrestricted six-colourability remains open.

105. [Every indispensable hue lies on a local robust cycle](every-hue-robust-cycle.md). Planar separation localizes a necessary robust contact cycle to an indispensable component, with no smooth-boundary requirement.
106. [Two distinct robust cycle points on an indispensable component](two-distinct-cycle-points.md). A component containing a genuine site that sees every other hue at unit distance must contain at least two such points.
107. [A unit separation gap for full two-literal circles](two-full-circles-unit-gap.md). Transverse unit contacts rule out two distinct centers less than one unit apart for the same two-literal supports.
108. [Three fifteen-face profiles fail](three-fifteen-face-exclusions.md) ([replay](verify_three_fifteen_face_exclusions.js)). Masks 122875, 229103 and 243709 force three circles with a common alternating hue.
109. [The fifteen-face profile 245693 is impossible](245693-full-exclusion.md) ([replay](verify_245693_full_exclusion.js)). A required cycle through hue 6 reduces the local possibilities to a forbidden circle configuration.
110. [The fifteen-face profile 131065 is impossible](131065-full-exclusion.md) ([replay](verify_131065_full_exclusion.js)). Two distinct forced cycle points yield incompatible unit circles within a diameter-one component.
111. [The fifteen-face profile 229357 is impossible](229357-full-exclusion.md) ([replay](verify_229357_full_exclusion.js)). A required cycle through hue 1 has no allowable local two-direction state.

112. [A unit gap for one alternating hue](one-alternating-hue-unit-gap.md). Two centers carrying the same alternating hue must be separated by at least one.
113. [Five fifteen-palette profiles fail the clique-list tests](five-fifteen-clique-exclusions.md) ([replay](verify_five_fifteen_clique_exclusions.js)). The exact replay excludes 90111, 98175, 229087, 98287 and 98301.
114. [The fifteen-palette profile 245725 is impossible](245725-full-exclusion.md) ([replay](verify_245725_full_exclusion.js)). Componentwise parity excludes every local robust cycle through hue 6.
115. [Two grouped guard changes on an indispensable component](two-grouped-guard-changes.md). A guarded contour needs two distinct switch points even when the cycle locus is infinite.
116. [The fifteen-palette profile 98299 is impossible](98299-grouped-guard-exclusion.md) ([replay](verify_98299_grouped_guard_exclusion.js)). Two necessary guard changes violate the alternating-hue gap or the exact unit-contact obstruction.
117. [The exact-fifteen orbit census](fifteen-palette-frontier.md) ([replay](verify_fifteen_palette_frontier.js)). The pinned census reduces 43 orbits to six before the separate exclusions of 245725 and 98299.
118. [Four candidates for a fifteen-palette plane six-colouring](four-fifteen-palette-candidates.md). Combining the census with both exclusions leaves four orbits, accounting for 1,020 labeled lists. None is known to be realizable.

119. [A contact incidence circuit on an indispensable component](indispensable-component-incidence-cycle.md). When the robust cycle locus is finite, an indispensable component needs a circuit through genuinely connected contact sets.
120. [The fifteen-palette profile 245630 is impossible](245630-full-exclusion.md) ([replay](verify_245630_full_exclusion.js)). The tangent-sector constraint and the contact incidence circuit exclude all residual states.
121. [The fifteen-palette profile 241535 is impossible](241535-full-exclusion.md) ([replay](verify_241535_full_exclusion.js)). Exact six-step walk tests and reciprocal endpoint constraints eliminate the possible incidence circuits.
122. [Two candidates for a fifteen-palette plane six-colouring](two-fifteen-palette-candidates.md). Only two orbits, totaling 540 labeled lists, remain for exactly fifteen realized palettes. Neither is known to be realizable.

123. [Arbitrary convex offers and the necessity of a bending far contact](convex-covers-bending-far-contact.md). Proper same-hue interiors in a convex cover reduce to a polygonal map obstruction.
124. [Polyarc six-color maps of arbitrary valence would need a unit arc pinned to its own hue](bounded-polyarc-pinned-unit-center.md). With bounded radii, a curved six-color map must retain an original pinned unit arc.
125. [Double pinning rules out trivalent bounded polyarc maps, even with unit seams](polyarc-double-pin-no-trivalent.md). An original unit seam must have both near and far partners; trivalent bounded-radius maps cannot suffice.
126. [A four-hue center is necessary in a bounded polyarc six-color map](polyarc-four-hue-center.md). An original double pin requires at least four distinct incident open-face hues.
127. [A four-hue unit-arc pin in every large window, without a global radius bound](unbounded-polyarc-local-pin.md). The local radius-three input gives a recurring original high pin without a global radius cap.
128. [Synchronized tangents: a recurring four-hue pin for noncircular maps](synchronized-tangent-noncircles.md). A common finite tangent net preserves the near and far inequalities for curved boundaries.
129. [An exact normal form for periodic curved six-color maps](periodic-double-pin-normal-form.md). A periodic curvature-splittable example would reduce to straight edges and original double pins.
130. [A seven-color obstruction for lattice copies of one tile](lattice-tile-separation.md). Arbitrary compact lattice covers of diameter at most one with separated same-hue copies need seven hues.
131. [A one-tile lattice obstruction at every diameter](one-tile-torus-pin-obstruction.md). A one-face translation quotient cannot accommodate a full unit seam with a high double pin.
132. [Arbitrary labels in the one-tile curvature theorem](one-tile-displacement-pins.md). The regular single-tile obstruction works for arbitrary labels, not just periodic labels.
133. [Seven colors are required by two single-tile lattice schemes](one-tile-lattice-summary.md). Two single-tile schemes fail; neither result settles unrestricted six-colorability.

134. [A second distance gap for a single alternating hue](one-alternating-hue-second-gap.md). Distinct centers sharing the hue are exactly one unit apart or farther than the positive quartic root $\rho\approx1.29663$.
135. [A guard disk of radius 0.2627 is impossible in either pendant profile](guard-disk-02627.md). Neither of the two remaining fifteen-palette candidates can contain such a monochromatic open disk in the distinguished guard hue.

136. [A trivalent-junction density obstruction for separated tilings](separated-trivalent-density.md). In a face-to-face Jordan tiling, non-strict metric separation and six hues force a positive density of trivalent junctions.
137. [Ordinary-color tests for separation](trivalent-density-ordinary.md). Tile area, inradius, or parallel diameter hypotheses turn the separated bound into a restriction on ordinary open-face colorings.
138. [Eleven tiles per trivalent junction](eleven-tiles-per-trivalent.md). Six hues in this class require $F_R\le11V_{3,R}+O(R)$, or $F\le11V_3$ per geometric period, even for aperiodic labels.

139. [An integral height on a tricolor guard shadow](guard-shadow-integer-lift.md). A moving unit link transports an integral height through three-hue local charts.
140. [A closed-walk test for guard components](guard-component-holonomy.md). The winding and signed marked steps of any closed walk must obey an exact inequality.
141. [An exact three-color criterion for marked-apex unit links](guard-graph-three-criterion.md). Ordinary and Borel three-colorability are equivalent to the closed-walk inequalities.
142. [The sharp threshold for a marked guard disk](guard-disk-graph-sharp.md). The projected link graph is three-colorable exactly up to guard radius $0.2701486\ldots$.
143. [Three-colorability of ordinary open annuli](three-color-annuli.md). Any three-colorable open annulus admits a cyclic coloring by equal radial sectors.
144. [Integer periods and a binary formulation of plane six-colorability](moving-edge-periods.md). An open tricolor region is characterized by spatial loop periods and moving-edge charges.
145. [A diameter bound from a single tricolor crescent](three-hue-crescent-diameter.md). A moving unit triangle gives an initial bound for intersections of three hue components.
146. [The square-and-cut bound for a shared continuum](three-hue-square-cut.md). An oriented unit square and a radial cut lower the common-continuum bound.
147. [The two-crescent diameter bound](two-crescent-diameter.md). A reflected closed walk passes the square obstruction to three separately connected hue components.
148. [The inner-lens rotation threshold](three-hue-lens.md). A connected set common to three closures has diameter at most $0.6301192196\ldots$.
149. [A matching nine-cell coloring](lens-threshold-sharp.md). An explicit coloring settles the three-color threshold of the auxiliary lens graph, not that of the plane.
150. [The exact two-crescent threshold for three separate component connections](two-crescent-lens.md). The same bound holds for intersections of three fixed hue components, even if the intersection is disconnected.

151. [A compulsory pentagon with a four-valent corner](pentagon-four.md). Six hues force a positive density of pentagons with a four-valent corner. [Verifier](verify_pentagon_four.js)
152. [A fan obstruction to all-pentagonal tilings](pentagon-fans.md). Even with unit-length chords, a separated tiling of pentagons alone requires seven hues. [Verifier](verify_pentagon_fans.js)
153. [A positive density of unit-length edge chords](short-edge-mixed.md). Six hues force a positive density of unit chords whose endpoints share a third hue. [Verifier](verify_short_edge_mixed.js)
154. [A density obstruction for low-valence tilings](mixed-low-valence.md). Six hues force a positive density of junctions of valence at least five. [Verifier](verify_mixed_low_valence.js)
155. [Forced rhombi at pentavalent junctions](pentavalent-rhombi.md). Each five-way junction has two short spokes in forced rhombi.
156. [No six-valent junction in a six-hue separated tiling](sixvalent-disk.md). A disk-and-exterior-fan calculation removes valence six. [Verifier](verify_sixvalent_disk.js)
157. [Pentavalent face excess](pentavalent-face-excess.md). Pentagons and higher-valence long neighbors must offset any adjacent triangle.
158. [Pentagons must outnumber triangles by positive density](pentagon-surplus.md). The pentagon surplus is forced even by nonperiodic tilings and labels.
159. [Pentavalent exterior collars](pentavalent-collars.md). The local collar can be normalized without merging away ordinary contact pockets.
160. [At least two long tips at a five-way junction are nontrivalent](pentavalent-long-tips.md). The exact local fan screen excludes fewer than two long neighbors of valence four or five. [Verifier](verify_pentavalent_long_tips.js)
161. [Five-way junctions force nearby quadrangles](pentavalent-needs-quad.md). Six hues force quadrangles of positive density. [Verifier](verify_pentavalent_needs_quad.js)
162. [Triangles cannot touch five-way junctions](pentavalent-no-triangle.md). An exact perimeter and exterior-fan screen rules out triangles incident to a five-way junction. [Verifier](verify_pentavalent_no_triangle.js)

163. [Exclusion of the 81919 palette list for ordinary six-colorings](81919-ordinary-exclusion.md). One of the two exact-fifteen candidates is impossible for ordinary real and algebraic colorings.
164. [A double 1-arc at a literal seam terminal in 81919](81919-double-arc-terminals.md). One genuine guard and a single rim group give an initial centered seam. [Verifier](verify-81919-double-arc-terminals.js)
165. [Local finiteness across all large components of a hue in 81919](large-component-cycle-packing.md). Cycle sites on large core components are locally finite, including both resonances.
166. [A common two-hue arc isolates its center in 81919](double-arc-center-isolation.md). Exact double arcs give oppositely signed cones at their centers.
167. [A double arc ends at two literal cycle sites in 81919](double-arc-literal-endpoints.md). A full contact arc has a literal cycle at each endpoint.
168. [No full sixty-degree 1j seam at a 1-cycle center in 81919](81919-strict-seam-length.md). A node’s two literal endpoints are strictly less than a unit apart. [Verifier](verify-81919-strict-seam-length.js)
169. [Geometry of the exceptional two-leaf seam in 81919](81919-two-generation-descent.md). The special two-leaf square still has literal arc endpoints.
170. [A recursive 1-cycle successor or a square exit in 81919](81919-recursive-successor.md). An outgoing seam supplies a successor or a specific square configuration. [Verifier](verify-81919-recursive-successor.js)
171. [The square exit is impossible: indefinite common-1 seam succession in 81919](81919-square-exit-impossible.md). The exceptional square cannot occur, so succession is indefinite. [Verifier](verify-81919-square-exit-impossible.js)
172. [Reciprocal switches for one common alternating hue](reciprocal-switch-single-hue.md). An alternating common hue has matching membership at reciprocal bearings.
173. [Every through-1 cycle is within one seam step of an alternator in 81919](81919-one-step-alternator-packing.md). A uniform quadratic packing bound holds for all through-1 cycle sites. [Verifier](verify-81919-one-step-alternator-packing.js)
174. [A uniform distance sign for pairs of seam components](81919-reciprocal-degree.md). Every directed seam has a uniform component-pair distance sign.
175. [Two incoming signs at an active seam center](81919-incoming-signs.md). Each active site receives at most two incidences, of opposite signs.
176. [Same-phase alternators are more than √3 apart](same-phase-alternator-gap.md). Identical phases cannot occur at any distance in $(1,\sqrt3]$.
177. [The full diameter gap for same-phase alternators](same-phase-alternator-diameter.md). The identical-phase forbidden interval extends to every distance strictly between one and two.
178. [Branching within one step in 81919](81919-branching.md). Binary branching choices arise in at most two steps. [Verifier](verify-81919-branching.js)
179. [Three-way branching or four crossed sectors in 81919](81919-three-way-or-cross.md). Absent three active slots, every active site has four crossed genuine sectors. [Verifier](verify-81919-three-way-or-cross.js)
180. [No touching outgoing seams, and at least nine seams at a saturated center (81919)](81919-disjoint-outgoing.md). Outgoing seams are disjoint and saturation would require at least nine seams. [Verifier](verify-81919-disjoint-outgoing.js)
181. [No saturated active center in 81919](81919-no-saturated.md). No center can have three active slots on every generic chart. [Verifier](verify-81919-no-saturated.js)
182. [No three-active angular chart in 81919](81919-no-three-active.md). No active center has a single chart with three active slots. [Verifier](verify-81919-no-three-active.js)
183. [Local synchronization of crossed seam centers](81919-crossed-synchronization.md). Crossed angular words synchronize along each active arrow. [Verifier](verify-81919-crossed-synchronization.js)
184. [No regular crossed patch in 81919](81919-no-regular-patch.md). Polynomial packing forces a regular patch, but its tangent signs contradict each other.

185. [Seven hues for separated face-to-face Jordan tilings](pentavalent-stitches-independent.md). A complete five-valent exclusion combines with the six-valent and low-valence results; both metric inequalities may be non-strict. [Verifier](verify_pentavalent_stitches_independent.js)
186. [A near lattice period makes a monochromatic orbit too sparse](near-lattice-orbit.md). A short period forces density strictly below one sixth; combined with the separated result it excludes common-lattice six-hue tilings with one orbit per hue.
187. [Seven hues for separated Jordan tilings with arbitrary contacts](disconnected-contacts.md). A topological reduction handles even disconnected and isolated tile contacts, without assuming a finite-map structure or strict metric inequalities.

188. [At least sixteen unit-equilateral palettes in any proper six-coloring of the plane](at-least-sixteen-triangle-palettes.md). No proper ordinary six-coloring of either the real or real-algebraic plane can realize fewer than 16 unordered unit-equilateral triangle palettes. This leaves six-colorability open.
189. [From an ordinary 98047 coloring to a nonempty charged arrival graph](98047-ordinary-bridge-linkage.md). Excludes the sole remaining fifteen-palette profile using a single charged guard pair.
190. [A saturated minimal closed guard](98047-minimal-closed-guard-saturation-and-rolling-arcs.md). Minimizing the guard admission gives simultaneous witnesses to all five other hues.
191. [A doubly minimal 98047 sample has no common leaf support in the actual guard shadow](98047-doubly-minimal-no-common-leaf-shadow.md). The nested leaf minimum removes their common support from the actual guard shadow.
192. [Alternate leaf saturation removes two more common supports in 98047](98047-alternate-leaf-witness-core-overlap-veto.md). Alternate genuine witnesses eliminate the two remaining leaf–core overlaps in the guard shadow.
193. [Guard pins and the final single-leaf witness in 98047](pendant-masks-joint-pins.md). Coincident pin tips lie in a totally disconnected set; the last minimum gives a genuine leaf-or-guard witness.
194. [A core-gap obstruction removes the remaining robust guard–core edge in 98047](98047-core-gap-no-36.md). Every guard has a hue-3 witness, but guard–3 cannot be a robust edge.
195. [One alternating hue cannot be shared by an equilateral triple of side strictly between 1 and 2](equilateral-alternator-gap.md). A single alternating hue cannot occur at all three vertices of an equilateral triangle of intermediate side length.
196. [Local finiteness across all large components of a hue in profile 98047](98047-large-component-cycle-packing.md). Core-cycle sites on components of diameter bounded below are locally finite.
197. [A common two-hue arc isolates its center in profile 98047](98047-double-arc-center-isolation.md). A common exact two-hue unit arc isolates its center contact and gives opposite local cones.
198. [A double arc ends at two literal cycle sites in profile 98047](98047-double-arc-literal-endpoints.md). The two endpoints of a complete common arc carry robust cycles using its literal edge.
199. [Circular triple arcs in 98047: clean roofs or shrinking indispensable components](98047-circular-arc-shrinking-components.md). Circular triple contacts force exterior restrictions and quantitative confinement of small leaf components.
200. [The exterior collar is pure in the opposite-pin case of 98047](98047-opposite-exterior-pure.md). An opposite pin forces a pure exterior collar.
201. [Opposite joint pins have no interval on a circular triple in 98047](98047-opposite-arc-exclusion.md). The remaining interior companion excludes an interval of opposite pins.
202. [A circular triple arc in 98047 has a pure guard side](98047-coincident-pure-collar.md). A coincident pin forces separate guard and leaf radial sides and no nearby accumulation of leaf cycles. [Exact verifier](verify-98047-coincident-pure-collar.js).
203. [No circular triple arc in the finally minimized 98047 representative](98047-no-circular-triple-arc.md). No arc of a unit circle lies in the three-fold support in the common prepared sample.
204. [Local finiteness of all robust cycles through core hues in 98047](98047-core-cycles-locally-finite.md). All robust through-core cycle loci are locally finite, including on arbitrarily small components. [Exact verifier](verify-98047-core-cycles-locally-finite.js).
205. [No full sixty-degree 1j or 2j seam in 98047](98047-strict-seam-length.md). Every full active seam through core hue 1 or 2 has angular length strictly below sixty degrees. [Exact verifier](verify-98047-strict-seam-length.js).
206. [No saturated 1-center or 2-center in the finally minimized 98047 sample](98047-no-saturated.md). At a saturated center, full seams and exceptional endpoints cannot satisfy the cone and alternator constraints. [Exact verifier](verify-98047-no-saturated.js).
207. [No three-active chart at a 1-center or 2-center in 98047](98047-no-three-active.md). Every eligible center has at most two active slots in any chart after saturation is ruled out. [Exact verifier](verify-98047-no-three-active.js).
208. [Literal core seam endpoints force nonzero local charge in 98047](98047-literal-endpoint-charge.md). At a literal seam endpoint the signed fan coefficient is nonzero and yields additional common continua.
209. [Chart-row mergers and reciprocal tests in 98047](98047-high-arc-centers.md). The double-slot cut test removes both specified exceptional arrival configurations.
210. [Supplemental angular and optional-leaf tests in 98047](98047-double-center-hue-arc.md). Exact row merging preserves possible cycles and gives two-way unit compatibility tests.
211. [Augmented mesh groups, signed contours and crossing diameters](98047-high-chord-crossing.md). A one-way alternating-mark test and the optional-leaf contour step apply to the synchronized screen.
212. [Simultaneous bridge-hue and double-center arcs in 98047](98047-simultaneous-arc-centers.md). Augmented meshes isolate a signed charge and force incompatible crossing diameter connections. [Exact verifier](verify-98047-simultaneous-arc-centers.js).
213. [Conditional indefinite core succession in 98047](98047-conditional-arrival.md). The two synchronized angular screens force a qualifying core center on the selected pair of components. [Exact verifier](verify-98047-conditional-arrival.js).
214. [A cut-block test for double slots, and the 1345(6) rare charged state](98047-cut-block.md). Every seam out of an arrival has an active successor with the same carrying hue.
215. [Charged arrival states in 98047](98047-arrival-states.md). Exact constraints leave seventeen eligible arrival states before marked and plain contacts are analyzed. [Exact verifier](verify-98047-arrival-states.js).
216. [Marked and plain arrows, and two-step packing in 98047](98047-arrival-contacts.md). Plain returns and marked escapes impose a uniform polynomial packing bound on the full arrival family. [Exact verifier](verify-98047-arrival-contacts.js).
217. [The marked attachments in 98047](98047-marked-attachments.md). Deleting marked arrivals leaves a nonempty plain graph with pointwise outdegree at least indegree. [Exact verifier](verify-98047-marked-attachments.js).
218. [The plain arrival graph in 98047 cannot contain a balanced patch](98047-no-plain-patch.md). Packing forces a balanced ball of radius eight, while the exact signed transition rules exclude it. [Exact verifier](verify-98047-no-plain-patch.js).

219. [Regularizing a separated cover by connected open pieces](open-tile-regularization.md). A separated cover by compact closures of connected open pieces needs seven hues; the original boundaries need not be Jordan curves or satisfy any accessibility condition.
220. [The exterior-unit-disk hull and strict routing along its added arcs](unit-disk-hull.md). Empty unit disks define a diameter-preserving envelope whose added circular arcs allow strict rerouting of another open piece.
221. [Robust cycle sites meet every disk of radius $1/\sqrt3$](robust-cycle-disk-width.md). A closed disk of radius $1/\sqrt3$ contains a robust cycle site in every dense-open proper sample.
222. [A nonzero component-lifted circulation on every sufficiently large disk](component-lifted-circulation.md). If cycle sites are locally finite, a unit disk forces a directed cycle of at least seven connected components; these are not necessarily distinct hues.

223. [Seven remaining candidates with exactly sixteen unit-equilateral palettes](seven-sixteen-palette-candidates.md). After eight additional exclusions, 7 of the 21 original relabeling types remain, accounting for 1,695 labeled lists.
224. [The sixteen-palette frontier: a census with common-contact lists](sixteen-palette-frontier.md). Independent rooted-link and continuum checks and the older 261111 exclusion leave fifteen initial possibilities. [Exact verifier](verify-sixteen-palette-frontier.js).
225. [The far-arc obstruction in a unit crescent](unit-crescent-obstruction.md). A unit-pair crescent with too few complementary palettes forces a connected monochromatic arc of diameter greater than one.
226. [At most one center alternating its own hue in a component](own-alternator-component.md). A connected hue component can contain at most one center of an angular alternator of that same hue.
227. [Two paired robust contacts in every fully witnessed component](two-paired-robust-contacts.md). Opposite signed changes on a contour yield two paired robust contacts in one fully witnessed component.
228. [A projected guard forces a paired literal transition](projected-guard-paired-transition.md). A projected unit-rim winding gives distinct endpoints joined by the same literal two-hue continuum.
229. [Exclusion of the sixteen-palette list 122879](122879-full-exclusion.md). The exact omitted-palette pattern 122879 is impossible even for ordinary nonmeasurable colorings.
230. [Exclusion of the sixteen-palette list 243711](243711-full-exclusion.md). The exact omitted-palette pattern 243711 is impossible even for ordinary nonmeasurable colorings.
231. [Exclusion of the sixteen-palette list 229359](229359-full-exclusion.md). Paired connected contacts and alternating marks make the residual pattern impossible.
232. [Exclusion of the sixteen-palette list 245743](245743-full-exclusion.md). Reciprocal unit contacts and the alternative mark patterns produce a contradiction.
233. [Exclusion of the sixteen-palette list 261117](261117-full-exclusion.md). A projected paired guard transition and own-hue alternation rule out the pattern.
234. [A charged terminal dichotomy for the sixteen-palette list 131067](131067-terminal-types.md). The projected rim selects a charged pair with a short finite list of possible local configurations. [Exact verifier](verify-131067-terminal-types.js).
235. [Exclusion of the sixteen-palette list 131067](131067-full-exclusion.md). The two opposite terminal cones force incompatible circular arc contacts.
236. [Integer turn fields and marked tangent propagation in 520157](520157-turn-fields.md). A tetrahedral projection organizes charged sites into integer square fields and constrains their tangent directions. [Exact verifier](verify-520157-turn-fields.js).
237. [Four forbidden triangles on a tetrahedron exclude 520157](520157-full-exclusion.md). The three types of tangencies would pair three diameters with no fixed point. [Exact verifier](verify-520157-full-exclusion.js).
238. [Core-cycle local finiteness survives adding the closing edge of the square](245695-core-local.md). Adding the closing edge preserves local finiteness of robust through-core cycle sites. [Exact verifier](verify-245695-core-local.js).
239. [A hand opening for 245695 in the 98047-plus-456 coordinates](245695-active-start.md). A paired transition yields an active seam on one of the two carrying hues.
240. [Strict active-seam length in 245695](245695-strict.md). Closed witness minima and the angular screen make every active seam strictly shorter than sixty degrees. [Exact verifier](verify-245695-strict.js).
241. [Charged centers, polar exclusion and uniform three-active charts in 245695](245695-charged-polar.md). The two charged rays exclude mixed three-active words even when the projected slot conceals a third hue.
242. [No saturated charged center in 245695](245695-charged-nonsaturation.md). Seam triples and endpoint alternator packing exclude saturation at a signed carrier. [Exact verifier](verify-245695-charged-nonsaturation.js).
243. [No three active slots at a signed carrier in 245695](245695-charged-three.md). The paired chart test rules out three active slots at a signed carrier. [Exact verifier](verify-245695-charged-three.js).
244. [Signed succession and the seventeen arrival rows in 245695](245695-signed-arrivals.md). Every signed arrival has a successor, and the signed cut tests leave exactly seventeen allowed arrival states. [Exact verifier](verify-245695-signed-arrivals.js).
245. [Excluding 245695: the arrival endgame](245695-endgame.md). The remaining signed arrival graph requires a balanced patch forbidden by the local transition rules. [Exact verifier](verify-245695-endgame.js).

## Results · 11 December 2026

1. [A marked monochromatic wheel is forced in triangle profile 245691](five-pair-245691-global-marked-mono-wheel.md). Without any regularity assumption, a six-centered unit wheel with a five on its rim must have a monochromatic alternating rim triangle somewhere. A finite exact implication follows by compactness. [Pair-product transfer](five-pair-245691-hard-center-mono-wheel-transfer.md) · [Local variational proof](five-pair-245691-variational-local-mono-exclusion.md).

2. [The orthogonal three-column Cartesian template fails at all periods](unequal-long-all-palettes.md). Arbitrary positive unequal widths and arbitrary row triples do not permit a pointwise proper selector, completing the short-period exclusion.

3. [Two distinct triangle profiles force a nonalternating monochromatic wheel](five-pair-245691-exclusive-core-mono-remote-repair.md). For each of 245691 and 243583, an ordinary coloring would contain a unit wheel with a monochromatic alternating rim triple in hue 1 or 2, while its other rim parity has exactly one or two occurrences of the specified mate hue. [Second profile](five-pair-243583-exclusive-core-mono-profile.md) · [Circle-product rigidity and the core-wheel argument](five-pair-245691-core-mono-circle-product-exclusion.md).

4. [Two disjoint triples cannot color a triangular disk array and its exterior](triangular-disk-exterior-disjoint-triples.md). All positive spacings and radii are excluded even with arbitrary pointwise choices on both regions; rotating local triangles force monochromatic collars where needed.

5. [Ordinary-to-weak transfer preserves absolute spatial anchors](local-ordinary-weak-anchored-transfer.md). A locally finite Haar-base construction preserves open pose restrictions when the marked laws admit conditional pair-product selection. In two triangle profiles a genuinely colored exclusive wheel occurs in every pure guard ball. [Measurable-marker extension for full real-plane input](local-ordinary-weak-measurable-markers.md).

6. [Dense-open normalization for triangle profile 243583](five-pair-243583-dense-open-genuine-exclusive-witness.md). The whole palette list and earlier pure open patches survive normalization, yielding genuinely colored marked wheels in bounded windows throughout the plane.

7. [Three horizontal trihexagonal stocks cannot yield a six-coloring](three-horizontal-kagome-selectors.md). This excludes all horizontal phases and arbitrary pointwise layer choices, including [coincident phases and the half-gap case](three-horizontal-kagome-selectors-degenerate.md).

8. [A nonhorizontal three-layer trihexagonal open cover also fails](three-nonhorizontal-kagome-selectors.md). Exact propagation and unit-neighbor witnesses exclude all palette identifications, without requiring a periodic selector. [Exact Python replay](verify_three_nonhorizontal_kagome.py).

9. [The intact fifteen-triangle profile 245691 is impossible](five-pair-245691-full-exclusion.md). A protected one-site edit cannot cross certain bipartite link deletions, and a wheel invariant then forbids every proper six-coloring whose unit-triangle palettes lie in this list, without any regularity restriction. [Exact replay](verify_245691_wheel_reconfiguration.py). This resolves the profile previously left open in the frontier results below.

10. [The intact fifteen-triangle profile 243583 is also impossible](five-pair-243583-full-exclusion.md). The same wheel invariant, with one different support incompatibility, excludes a second profile, again for arbitrary proper six-colorings. [Exact replay](verify_243583_wheel_reconfiguration.py).

11. [The sixteen-face profile 261111 is impossible](six-pair-261111-full-exclusion.md). It strictly extends up to relabeling both earlier palette lists 245691 and 243583. A same-profile open normalization and a protected wheel invariant exclude unrestricted proper colorings under this palette law. [Exact replay](verify_261111_full_exclusion.py).

12. [The fifteen-face profile 122847 is impossible](five-pair-122847-full-exclusion.md). Summably supported local repairs give a dense-open representative without assuming a globally hard color, and exact wheel reconfiguration gives a contradiction. [Exact replay](verify_122847_full_exclusion.py).

13. [Dense-open normalization preserves any allowed unit-triangle palette family](universal-profile-preserving-dense-open.md). An arbitrary proper six-coloring satisfying a prescribed triangle-palette restriction can be replaced by a proper measurable coloring with dense monochromatic open regions under the same restriction. [Exact enumeration and certificate replay](verify_universal_profile_preserving_dense_open.py). The unrestricted six-color problem remains open.

14. [The fifteen-face profile 229055 is impossible](five-pair-229055-full-exclusion.md). The general normalization makes a rooted-leaf rim invariant applicable; pruning the corresponding triangle would contradict the five-complementary-pair theorem.

15. [Marked transfer with one distinguished hue](single-hard-hue-marked-transfer.md). Ordinary-to-weak transfer preserves forbidden rigid patterns with arbitrarily many prescribed sites of one hue and at most two other literal sites, under the specified pose-domain hypotheses, while keeping the allowed triangle palettes. [Exact order replay](verify_single_hard_hue_order.py).

16. [The fifteen-face profile 241647 is impossible](five-pair-241647-full-exclusion.md). A cut in the central hue's triangle link traps every genuine wheel in one wing, permitting recoloring onto five hues on a dense domain.

17. [Two incomplete fourteen-face profiles, 122873 and 243708, are impossible](two-incomplete-wheel-exclusions.md). Neither profile has a rotation-stable wheel component under protected one-site changes. This does not exclude their larger completions. [Exact wheel replay](verify_122873_243708_genuine_wheel.py).

18. [Robust cycles of actual color interfaces](direct-transition-cycles.md). Without imposing smooth boundaries, every disk of radius $1/\sqrt3$ in a suitable fixed-support normal form contains a point near which the direct interfaces of a color cycle contain nontrivial continua. [Closed-cover topology and sharp radius](robust-contact-cycles-closed-cover.md).

19. [Fixed closed spatial lists survive palette-preserving dense opening](closed-list-palette-dense-open.md). Arbitrary prescribed closed admissions and the unit-triangle palette restrictions can both be kept while passing to a proper measurable coloring with dense monochromatic open regions.

20. [A common-support continuum supplies a flexible exact algebraic vertex](flexible-algebraic-root.md). On one rotated punctured algebraic plane, the genuine colors can stay fixed while the missing root takes any of the incident support hues. A circular continuum has an additional common-link obstruction.

21. [Quadratically rotated triangular stocks have chromatic number three or four](all-quadratic-rotation-stocks.md). The exact dichotomy holds across arbitrary imaginary quadratic fields with one common hub. [One-field proof](quadratic-rotation-stocks-one-field.md) · [Modulo-12 criterion for a full single field](quadratic-rotation-stocks-mod12.md).

22. [A common star forbids a continuum of genuine support contact](common-star-no-genuine-support-continuum.md). A star-shaped common rooted palette link excludes every nondegenerate connected compact overlap of the corresponding genuine supports, regardless of actual direct transitions.

23. [Unbounded support boundaries and unit contacts with independent endpoint lists](unbounded-boundary-cartesian-contacts.md). Every strip wider than one contains an unbounded connected boundary subset; near certain exact unit contacts all combinations of two disjoint endpoint hue lists are realized by separate nearby genuine poses.

24. [Synchronized word constraints along a continuum of shared support](common-continuum-synchronized-word-screen.md). A whole wheel can change between observed word classes only through a compatible synchronized comparison, which gives recursive prohibitions for path and cycle links. [Matching case and pose separator](common-matching-synchronized-cross-contacts.md).

25. [The genuine continuum-contact graph is 2-vertex-connected](genuine-continuum-graph-two-connected.md). After dense opening, every hue's frontier lies in the supports of its continuum-contact neighbors.

26. [Five triangle-palette profiles force named monochromatic pairs at distance $\sqrt3$](low-face-mono-sqrt3-marked-batch.md). Profile 241500 requires such pairs in at least three hues; profiles 98285 and 229101 require hue 4 or 6; profile 131064 requires hue 2 or all of 3, 4 and 5; profile 90043 requires hue 5 or 6. [90043 proof](90043-ordinary-mono-sqrt3-marked-exclusion.md) · [Synchronized geometric lemma](synchronized-roof-straddle-midpoint.md) · [Replay for four profiles](verify_low_face_mono_sqrt3_batch.js) · [Replay for 90043](verify_90043_normalization_and_support.js). These conclusions apply to ordinary colorings satisfying each profile; they are not unmarked exclusions.

27. [An exact four-circle model for profile 90043](90043-four-circle-complete-flexible-barrier.md). The model obeys all unit and palette constraints on its four circles and supports either root hue; it shows why radial constraints alone miss the continuum argument. [Exact winding replay](verify_90043_four_circle_winding.js).

28. [A local square-root-three pair in every chosen three-hue union](downward-aggregate-marks-local-pairs.md). In an ordinary proper six-coloring every open disk of radius strictly above $\sqrt{20/11+3/\sqrt{11}}$ has such a pair. The proof preserves additional finite downward group-membership constraints during dense opening. [Exact 79-row replay](verify_downward_aggregate_marked_normalization.js).

29. [Two explicit guard rails force another marked obstruction in profile 131064](131064-straight-two-rail-mono-guard.md). An angular recurrence argument forces a same-hue $\sqrt3$ pair in hue 1 or 2, using explicitly specified unit-distance hosts. [Exact one-hue limitation check](verify_131064_triangular_guard_cycle.js).

30. [No proper selector across an open two-parameter rhombus of hexagonal covers](skew-hex-phase-rhombus-no-selector.md). With two stocks fixed and the third shifted by the prescribed phase, exact unit-distance contradictions exclude all pointwise and weak measurable selectors, not just periodic ones. [Fixed-phase proof](skew-three-stock-no-selector.md) · [Exact integer checks for the fixed phase](verify_skew_three_stock_no_selector.py).

31. [Smooth two-group unit-equilateral avoidance is zebra-like](c1-macro-zebra-classification.md). A global embedded two-sided $C^1$ interface avoiding monochromatic unit equilateral triangles consists of alternating translates of one periodic graph. A three-label refinement of each group is still required for a proper six-coloring.

32. [No three-color refinement of any smooth zebra macro](all-c1-zebra-no-three-refinement.md). Neither alternating band union is ordinarily three-colorable at unit distance, including the maximal amplitude and slope case. Together with entry 31, this rules out global genuinely two-sided regular interfaces for a complementary three-hue split that forbids unit equilateral triangles wholly within either group. [Continuous lift and strict-slope argument](strict-slope-wavy-zebra-no-three-refinement.md).

33. [Excluding the skew cover even with arbitrarily labeled third-layer tiles](skew-arbitrary-c-tiles-forced-period.md). For fixed first and second layers and an explicit open phase neighborhood, local unit edges force the already excluded label pattern tile by tile, without any periodicity assumption on third-layer labels or on the selector. [Exact replay](verify_skew_arbitrary_C_tiles.js).

34. [The zebra obstruction without differentiability](all-lipschitz-zebra-no-three-refinement.md). Neither alternating open-band union in an exact zebra is three-colorable at unit distance. [An ordered continuous period-one graph stack that avoids both monochromatic unit triangles already satisfies the lens](periodic-continuous-stack-nae-forces-lens.md), so the obstruction applies to that translated-stack family without any smoothness assumption.

35. [A 31-site pinwheel forbids five or six guard spokes in profile 131064](131064-five-guard-pinwheel.md). An ordinary hue-6 wheel has at least two rim sites outside the two guard hues. This is a local restriction, not exclusion of the profile. [Exact replay](verify_131064_five_guard_pinwheel.js).

36. [Boundary graphs under a shared unit translation period](unit-period-macro-transition-lamination.md). For a regular-open binary partition with this period that avoids monochromatic unit equilateral triangles, every boundary point lies on a global Lipschitz graph. The graphs are noncrossing and share one drift; neither vanishing drift nor exhaustion by one stack is proved. [Exact small-diamond and cone lemmas](unit-period-macro-diamond-cones.md).

37. [A four-plus-two skew model has just one remaining matching type](skew-four-two-forced-c-graph.md). Seven of nine candidate matchings fail on an explicit phase neighborhood; the remaining equivalent pair fixes the last layer's labels up to hue exchange, but a selector is not known. The [underlying open two-layer region](skew-c-free-backbone-and-directed-cut.md) has its own complete classification. [Geometry replay](verify_skew_c_free_backbone.js) · [Forced contacts replay](verify_skew_four_two_forced_c_edges.js).

38. [The full triangle-palette profile 131064 is impossible](131064-full-rail-profile-exclusion.md). Two isolated wheel words and the geometry of the intervening rails exclude the entire allowed list without additional marked restrictions, for ordinary as well as weak measurable colorings. [Exact pinwheel replay](verify_131064_five_guard_pinwheel.js).

39. [The skew same-four-plus-two family admits no proper selector](skew-four-two-full-exclusion.md). A connected bipartite unit graph forces opposite labels where two unary shadows force the same label, closing the last relative matching from entry 37 throughout the stated phase neighborhood. [Exact unary-shadow replay](verify_skew_four_two_full_exclusion.js).

40. [A common unit macro period gives an unpinched, locally finite stack](unit-period-no-pinch-rational-stack.md). Exact boundary contacts force every macro band to extend globally, with an integer lattice stabilizer and rational common drift.

41. [A common actual unit period forces the exact zebra family](shared-unit-period-full-zebra-classification.md). The boundary has no extra sheets or drift, and the exact adjacent-circle lens excludes any three-hue unit-distance refinement of a macro band system. The common unit period remains a hypothesis.

42. [A shared primary hue forces a genuine unit edge between C tiles](skew-monochrome-c-exclusion.md). This excludes every monochrome C repair in the stated skew phase neighborhood, even if its hue is borrowed from a primary layer. [Exact replay](verify-skew-monochrome-c.js).

43. [Five primary hues admit no skew repair with at most two C hues](skew-union-five-two-c-exclusion.md). Every remaining palette is eliminated even with nonperiodic tile labels and arbitrary pointwise choices, extending the earlier obstruction to overlapping palettes. [Matching and shadow replay](verify-skew-unionfive-extra-shadows.js) · [Tile-triangle replay](verify-skew-unionfive-c-triangles.js).

44. [Measurable binary macros with a unit period are zebra bands modulo null sets](measurable-unit-period-macro-genuine-opens.md). A two-angle density argument supplies the genuine open regions automatically; no interface regularity is assumed. [Ordinary fine-color corollary](ordinary-unit-period-measurable-macro-masks.md).

45. [Binary macro hardness from pair-product triangle laws](pair-product-binary-macro-hardness.md). When both monochromatic macro triangles are forbidden, the limiting binary choice is deterministic even without periodicity.

46. [A finite-window defect floor for unit-period six-color approximations](omitted-split-unit-period-defect-floor.md). Fine unit conflicts, monochromatic macro triangles, and mismatch under a proposed unit translation cannot all vanish on expanding disks. The constants are existential.

47. [The fixed skew hexagon model admits no two-tone third layer](skew-union-six-two-c-full-exclusion.md). The last primary palette union, using all six hues, is now excluded as well throughout the certified phase neighborhood. [Finite row replay](verify-skew-union-six-regular-rows.js) · [Terminal geometry replay](verify-skew-union-six-terminal.js).

48. [Binary unit-triangle avoidance gives genuine open regions without a period](arbitrary-measurable-binary-nae-genuine-opens.md). Any measurable two-way macro partition with no monochromatic unit triangles almost everywhere agrees almost everywhere with disjoint regular-open regions; no periodicity or boundary regularity is assumed.

49. [Unit-triangle avoidance gives uniform macro seed balls](binary-nae-uniform-macro-balls.md). Small triangle defect in a radius-four disk forces a ball of each macro in the central unit disk with proportionally small wrong-label area, for universal existential constants.

50. [Four shared primary hues cannot be repaired by a three-hue C stock](skew-common-four-three-c-exclusion.md). For the fixed six-hue universe and original skew phase neighborhood, the third layer still fails with any three hues and nonperiodic tile choices. [Exact probe replay](verify-skew-common-four-three-c.js).

51. [Shifting a primary hexagon stock changes the exact forced-hole graph](detuned-hex-forced-hole-graph.md). Across all C phases covering the primary holes in the stated one-parameter geometry, the graph changes at explicit displacement thresholds from the triangular lattice to the king grid and requires four rather than three C hues. This classifies only the forced holes.

52. [Boundary rotation veto](binary-boundary-unit-pair-rotation-veto.md). Under binary unit-triangle avoidance, smooth boundary arcs at unit-separated points must have parallel tangents; the proof does not assume a common period.
53. [Local triangle-or-diamonds alternative for six colours](paired-six-colours-local-triangle-or-diamonds.md). For any pairing of six hues, every open disk of radius greater than 2 contains a three-group unit triangle or a rainbow diamond based in each prescribed group.
54. [A 21-site coarse-triangle veto in profile 131064](131064-coarse-triangle-21-site-veto.md) ([exact replay](verify_131064_coarse_triangle_veto.js)). An exact marked configuration rules out a hue-6 triangle of side $\sqrt3$, giving a shorter proof of the already excluded profile.
55. [Three-hue obstruction for horizontally detuned hex stocks](detuned-hex-three-c-full-exclusion.md). All specified horizontal detunings rule out a proper six-label selector if the third layer has at most three labels; strict witnesses survive local two-dimensional perturbations.

56. [A straight boundary segment forces flat zebra](straight-boundary-segment-forces-flat-zebra.md). A segment of length at least two forces the exact flat-strip partition without a pre-existing unit period.
57. [No circular component contained in the binary boundary](no-binary-boundary-circle.md). A regular-open binary partition avoiding monochromatic unit triangles cannot have a full circle of any positive radius in its boundary.
58. [Three co-row hex stocks with unrestricted third-layer labels](detuned-hex-corow-arbitrary-c.md). The whole positive-width co-row family is excluded even with arbitrary nonperiodic third-layer labels, and the exclusion persists locally under independent transverse shifts.

59. [Hard diamond bases and six monochromatic triangles](241500-hard-diamonds-six-mono-triangles.md). In profile 241500, every open disk of radius greater than $1+\sqrt3$ must contain a side-$\sqrt3$ monochromatic triangle in each fine hue.
60. [A coarse odd-cycle trigger and a closed straight-rail carrier](131064-coarse-odd-cycle-and-rail-carrier.md) ([odd-cycle replay](verify_131064_coarse_odd_cycle_trigger.js), [rail-carrier replay](verify_131064_coarse9_rail_carrier.js)). An exact 63-site marked gadget forces an activation; straight-rail propagation alone admits a full carrier colouring which a separate diameter constraint rejects.
61. [A non-co-row hex family with unrestricted third-layer labels](detuned-hex-transverse-central-large-exclusion.md) ([exact replay](verify_detuned_hex_transverse_central.py)). The central transverse family for $7/10\le\epsilon<1$ and a neighborhood of each of its phases admit no six-label selector.

**Later clarification (11 December).** [Entry 48](arbitrary-measurable-binary-nae-genuine-opens.md) removes the period assumption from the genuine-open step of entry 44. The exact stripe classification continues to require a common unit period.

**Later clarification (11 December).** Entry 43 handles a five-hue primary union; [entry 47](skew-union-six-two-c-full-exclusion.md) completes the obstruction for every primary union with at most two C hues in the same geometry.

**Later clarification (11 December).** Entry 37 records the earlier stage: the last matching left open there is excluded in [entry 39](skew-four-two-full-exclusion.md).

**Status update (11 December).** The status of 245691 in the historical 10 December entries 29 and 38 is superseded by the [full exclusion](five-pair-245691-full-exclusion.md) in today's entry 9. This does not exclude 90111.

**Profile identity.** Entry 10 gives an independent proof of the [earlier variable-bit exclusion](five-pair-variable-bit-exclusion.md), not an additional palette orbit. The earlier labels `1,2,3,4,5,6` map to `5,6,2,1,4,3`, respectively, in the canonical profile 243583. Entry 9 excludes the distinct, previously unresolved profile 245691.

## Results · 10 December 2026

1. [Exact barriers for two translated copies of a sparse partial six-coloring](sparse-two-layer-atlas.md). With identical hue matching, arbitrary pointwise layer choices fail at every horizontal offset in the low-phase band and on at least 73.873% of the complete phase torus for this exact stock. [Stock certificate](verify_sparse_rectilinear_port.py) · [Low-band checks](verify_sparse_low_phase_all_offsets.py) · [Vertical checks](verify_sparse_vertical_full.py).

2. [An antipodal guard wheel is forced in P7](p7-tip-shadow-must-have-unit-pair.md). Wheel centers are open and dense in both open guard phases of a hypothetical weak P7 coloring, forcing two actual unit edges among the fine tip sites. [Purity of tip components](p7-tip-components-pure.md) · [Convex guard envelopes](p7-guard-convex-envelopes.md).

3. [The P7 triangle profile is impossible](p7-mixed-roof-mode-rigidity.md). The three possible continuations of a different-roof hinge cannot mix; rigid rotation and a ghost-hexagon separator exclude P7 even for arbitrary proper colorings whose allowed palettes lie in that list. The unrestricted six-coloring problem remains open.

4. [Five complementary triangle-palette pairs are necessary](five-complementary-palette-pairs.md). Every hypothetical proper six-coloring, without any regularity assumption, realizes both palettes in at least five complementary pairs. The open-guard criterion also excludes two five-pair orbits and one six-pair orbit. [Exact certificate replay](verify_open_guard_profiles.py) · [Separate P6 proof](p6-open-guard-exclusion.md).

5. [A third five-pair profile is impossible](five-pair-variable-bit-exclusion.md). Only one guard needs a persistent open core; a spatial parity bit handles the unopen part of the second guard. [Exact profile-data verifier](verify_five_pair_variable_bit.py).

6. [One open guard forces an opposite-bit roof hinge](active-fiber-rigidity-one-open-guard.md). Full-rank fixed-slot rotations make each measurable pose state constant under the all-equal alternative, without regularity of a second guard.

7. [Uniform same-site incidence of both equilateral roof types](hexad-parity-uniform-same-site-roofs.md). Stable hexad parity forces a positive area of common omitted-colour sites seeing both roof-bit types at positive angular rates, uniformly for a fixed pure guard-ball radius; the 6-versus-7 question remains open.

8. [All phases of an exact sparse two-layer stock are impossible under identical hue matching](sparse-identity-complete.md). No translation permits arbitrary pointwise or weak measurable layer choice to fill this stock’s holes with six colours. [Complete atlas and exact replay](sparse-identity-exact-replay.zip).

9. [Opposite roof bits are unavoidable at measurable density roots](density-guard-opposite-roofs.md). For every sufficiently small ball occupied almost entirely by eligible marked roots, opposite-bit equilateral hinges have pose mass bounded below by a positive multiple of the cube of the radius; no pure open ball is required.

10. [Nonantipodal chord links at density roots](density-root-chord-links.md). At any fixed chord angle between 0 and 180 degrees, weak six-colour samples have a connected, nonbipartite chord link at each colour. At density roots a single component dominates the entire unit shell.

11. [Marked joint links need no open guard regions](density-joint-link-marked-hosts.md). Any finite host word occurring on a positive-area set forces each fixed finite collection of its actual unit translates into a common nonbipartite joint-link component almost everywhere.

12. [Equal roof bits under fractional regularity of the mate](equal-roofs-fractional-mate.md). The equal-bit type is forced at almost every eligible marked root if the omitted colour satisfies a small local translation modulus; local \(H^{3/8}\) regularity or finite perimeter suffices.

13. [Exact curved returns exclude isolated two-slot softness](parabolic-returns-two-soft-slots.md). In the no-equal-roof hexad, four near-hard spatial macro slots force the last two near-hard; an explicit four-soft first-order model limits the conclusion. [Exact word check](verify_plane6_curvature_resonance.py).

14. [Coverage obstructions for rescaled cyclic sparse stocks](cyclic-sparse-coverage-resonance.md). Unequal rational scale ratios up to 61/60 force common open holes at every translation; general similarity data must satisfy a finite resonance screen. [Exact constant check](verify_plane6_curvature_resonance.py).

15. [A fourth five-pair profile is impossible: two supporting unit disks](five-pair-245739-supporting-disks.md). An admissible simultaneous switch forces a connected transition crossing; opposite hinges supply two nonparallel supporting circles at each point, which that continuum cannot have. Excludes 360 relabelled palette lists, not unrestricted six-colourings. [Exact finite replay](verify_five_pair_245739.py).
16. [A three-layer sparse six-color cover whose selectors cannot be periodic](balanced-three-layer-aperiodic-selectors.md). The matching-phase cover with three distinct scales forbids even one nonzero period, before imposing unit-distance propriety. [Exact arithmetic checker](verify_balanced_three_layer.py). [Erratum and exact triangle check](balanced-three-layer-erratum.md).
17. [Excluding the five-pair orbit 243695 by local opening](five-pair-243695-local-opening.md). Two palette-preserving switches make phase 3 open along a fixed transition region; two signed supporting disks then rule out that transition. [Mixed roof host](five-pair-243695-mixed-roof-host.md) · [exact replay](verify_five_pair_243695.py).
18. [At most three essential color supports almost everywhere](three-essential-supports.md). In any measurable weak six-coloring, simultaneous marked recoloring removes all competing support labels from the rooted triangle link while retaining an odd cycle; this gives a global overlap bound.

19. [Four colors for equal-radius Eisenstein stock assemblies](equal-radius-multistock-four.md). An explicit formula colors every actual unit edge for any two equal-radius stocks, or any aligned family with independent radical classes. The previously unclassified mixed Moser/de Grey rotation group has chromatic number exactly four. [Exact replay](verify_equal_radius_multistock.py).
20. [Every rooted triangle-palette link must contain a triangle](five-pair-245687-support-disks.md). A dense-open weak-coloring normal form and supporting disks exclude the five-cycle rooted link, including all 72 relabelings of profile 245687. The conclusion applies to arbitrary proper six-colorings. [Purification proof](five-pair-245687-purification.md) · [exact replay](verify_five_pair_245687.py).
21. [A universal dense-open normal form for planar unit coloring](universal-dense-open-normal-form.md). Without increasing the number of colors, an arbitrary proper coloring can be replaced by a proper Lebesgue-measurable coloring with a dense union of monochromatic open regions. The number is also unchanged when one instead seeks a regular-closed cover where same-color unit contacts are allowed only between two boundary points.

22. [Fixed-support recoloring and exact unit-circle lists](fixed-support-exact-wheel-lists.md). Recoloring can keep every original essential support fixed and force a legal complementary six-wheel at every angle around each point in the essential closure of a root type. At almost every unit pair the two original support lists are incomparable.
23. [Every original color has pure open patches at uniformly positive density](pure-open-phases-finite-carriers.md). In any weak measurable minimum coloring, a finite chromatic witness gives a uniform lower area bound for each original pure open phase, and an alternating unit path between original open endpoints for every color pair.
24. [Omitting any one color still leaves a triangle in some rooted palette link](five-pair-242687-wide-arc-veto.md). A four-step return in a guard-free wide arc and a palette-preserving dense-open purification exclude profile 242687. The omitted-hue consequence holds for arbitrary proper six-colorings. [Purification proof](five-pair-242687-purification.md) · [exact replay](verify_five_pair_242687.py).
25. [At least two rooted links still contain triangles after omitting any one hue](two-rooted-triangles-after-omission.md). A boundary-circle contradiction excludes profile 120831; together with exact transition cuts, this rules out zero or one surviving root for every omitted hue in an arbitrary proper six-coloring. [Boundary-circle proof](five-pair-120831-boundary-circle.md) · [exact replay](verify-two-remaining-link-triangles.py).
26. [Six colors suffice for the split residue graph at 19](split-inverse-19-six.md). The explicit 361-vertex coloring excludes a 324-direction planar candidate and caps all graphs whose true edge differences and their conjugates are integral at a degree-one place over 19. [Color table](split-inverse-19-six.col) · [exact replay](verify_split_inverse_19.py) · [unit-direction census](verify_dependent_stock_gauss.py).
27. [Unit-distance graphs with an unbounded finite-period coloring gap](canonical-contact-finite-period-gap.md). An explicit family admits ordinary seven-colorings but can require arbitrarily many colors if a coloring factors through a finite additive quotient. The proof identifies which canonical contact rotations generate the entire component.
28. [Alternating equilateral-height strips require four colors](height-only-palette-split-and-alternating-strips.md). An ordinary four-color threshold rules out six-colorings that assign two disjoint three-color palettes by a measurable height rule, even when the individual color classes are not measurable.
29. [The two-hue frontier in profile 245691](five-pair-245691-two-hue-frontier.md). Bipartite prunings trap the entire sixth frontier in two genuine hue closures in dense-open samples, and a filled component must meet both. The profile remains open.
30. [A finite four-chromatic graph in alternating open strips](finite-alternating-strip-four-chromatic.md). An explicit triangle-free graph on 6,751 algebraic vertices with 17,246 certified unit edges. A finite winding proof and [exact generator](verify_finite_alternating_strip.py) avoid an appeal to compactness.
31. [Exact three-colorability of unions of horizontal bands](exact-horizontal-three-band-criterion.md). An arithmetic and parity criterion is necessary and sufficient, even for nonmeasurable input colorings; it also gives a sharp two-band gap.
32. [Sharp separation of overlapping palettes next to a maximal strip](sharp-critical-strip-mixed-gap.md). If two three-label palettes share even one hue and one strip has width $\sqrt3/2$, their gap must be at least $\sqrt{15}/4$, sharply. This excludes a maximal strip even with arbitrary measurable triple assignments on exterior rows. [Quantitative mean shadow](mixed-palettes-critical-strip-shadow.md).
33. [A countable four-hue contact is forced in profile 90111](five-pair-90111-countable-four-hue-contact.md). Same-profile purification and a filled-frontier argument force a nonempty compact countable contact set; the guard secants at an outsider contact fit in a closed 120° sector. The profile remains open.
34. [No narrow-gap repair for stacked copies of the curved six-color strip](repeated-curved-strip-no-gap-repair.md). Any horizontal shift and any relabeling leave a conflict or a six-hue-blocked hole for gaps below $\sqrt{15}/4$, keeping the [known strip interiors](four-band-curved-local-six-fixture.md) fixed.
35. [At most four successive maximal three-palette bands with short gaps](four-maximal-short-gap-bands.md). Even fully mixed seams cannot join five such bands; four force the exact gap pattern of the known curved strip. The key obstruction rules out [three bands with both gaps positive](three-maximal-bands-mixed-seams.md).
36. [Three distinct consecutive wheel palettes in ordinary plane colorings](ordinary-three-wheel-palettes-and-fifty-four-site-scaffold.md). A 54-site unit graph forces the branch under any proper coloring, and the fixed test has invariant-mean weight at least 1/36. [Exact scaffold generator](verify_fifty_four_site_ordinary_wheel_scaffold.py) · [parity ranks and strict Bessel bound](sqrt3-needle-and-three-concurrent-wheel-palettes.md) · [rational Bernstein replay](verify_sqrt3_needle_bernstein.py).
37. [Annular exclusions and unit-arc coverage in profile 245691](five-pair-245691-annular-arc-exclusion.md). Connected closure contacts rule out exceptional annuli and sufficiently wide sectors; an arbitrary unit circle must meet the exceptional supports in at least three distinct points.
38. [At most six outsider contacts per guard component](guard-global-cone-six-contacts.md). In profile 90111 the global secant cone is at most 120°, with regular-hexagon convex hull in the six-contact equality case. [Short-arc alternation, finite pinning, and Lipschitz charts](five-pair-90111-short-arc-alternation-veto.md). Neither profile is excluded outright.
39. [Cartesian triple masks need singleton crossings](cartesian-triple-masks-need-singletons.md). The strict independence-ratio bound excludes crossing three-label restrictions that always leave at least two common choices, even without measurability. [A cyclic singleton-bearing grid also fails](cyclic-singleton-cartesian-grid.md).
40. [Four wheel palettes or a monochromatic side-$\sqrt3$ triangle](rich-wheel-or-mono-sqrt3.md). Every weak measurable proper coloring has a positive uniform density for the union of these alternatives, with an explicit triangular-lattice window. Neither alternative is claimed alone.
41. [Exact lock axes and disconnected equal-radius contacts](equal-radius-lock-axes-and-dust.md). Nondegenerate connected contact families force parallel segments and countably many origin lines, while a single-hue Cantor example shows radial coverage alone is insufficient. [Unpinned Lipschitz regularity in the 90111 unit shadow](five-pair-90111-unique-pins-signed-components.md).
42. [A five-row obstruction to singleton Cartesian selectors](five-row-singleton-mask-obstruction.md). A common guard forced down each column cannot pass certain transverse chart chains, even for measurable column masks.
43. [Four distinct guard components across an outsider unit edge](guard-three-closed-components.md). In the dense-open 90111 profile, an open dense set of guard centers sees a genuine outsider unit edge; its endpoints can simultaneously see at least three genuine guard components each and at least four in total. See the [forced edge argument](five-pair-90111-mixed-guards-force-core-edges.md), the [basic outsider window](five-pair-90111-every-true-guard-has-outsider-window.md), and the [four-pin bound and angular strengthening](five-pair-90111-shell-directed-paths-hex-matching.md).
44. [Three-column Cartesian obstructions beyond the canonical geometry](beyond-canonical-three-columns.md). Arbitrary measurable row masks fail for all equal column widths at least 1/4 and a broad nonuniform range; a separate argument rules out all equal axial resonances for triangular overlaps, including an exact small-width case where the simple shadow test fails. See the [canonical and nearby layouts](canonical-three-column-shared-singleton-shadow.md) and the [all-width shared-guard theorem](three-column-universal-guard-no-six.md).
45. [Directional distribution and a rotating-frame transfer](five-pair-90111-directional-edge-distribution.md). Open directional pair prohibitions transfer from ordinary to weak measurable six-colorings while preserving any fixed homogeneous palette list. In profile 90111, sufficiently fine periodic angular nets must meet a 56 unit edge, even for ordinary selectors; measurable phase sets also satisfy a quantitative disk bound.
46. [The short equal-width Cartesian search window](short-equal-column-exact-viable-window.md). An equal-width three-column selector with arbitrary measurable row masks must have width at least 1/5 and strictly below a neighborhood of √3/8. The [upper-endpoint finite obstruction](short-equal-column-upper-tip-obstruction.md) needs no row restrictions.
47. [All equal-width three-column Cartesian triple masks fail](short-equal-common-guard-full.md#6-exact-whole-template-scope). Every width and every column-triple overlap are excluded in orthogonal coordinates, even with arbitrary measurable row triples and nonperiodic, nonmeasurable ordinary selectors. Proofs: [common guard, including guard-omitting rows](short-equal-common-guard-full.md), [triangular overlaps](short-equal-triangular-overlap-full.md), and the chain overlap in the [lower](short-equal-chain-overlap-lower.md) and [upper](short-equal-chain-overlap-upper.md) ranges. This is an obstruction to a specified template, not to arbitrary plane six-colorings.
48. [Pointwise three-column obstruction and finite stability](equal-three-columns-pointwise-finite-stability.md). Removes measurability of the row triples in the equal-width orthogonal template, and gives exact finite obstructions stable in a neighborhood of every equal-width point under unequal widths and small obliqueness. No uniform neighborhood size or unrestricted-plane obstruction is asserted.
49. [Unequal three-column periods below 1/2 + √13/4 are impossible](unequal-short-all-palettes.md). Any positive widths and arbitrary row triples are allowed, with exact unit edges and no measurability assumption. [Sharp one-family geometry for short periods](unequal-short-geometry.md); equality at the threshold and general plane coloring remain unresolved.
50. [A monochromatic rim parity in every pure-six ball of profile 245691](five-pair-245691-local-mono-wheels.md). Every such ball in the normalized representative has positive area-angle mass of a monochromatic side-√3 triangle on a unit wheel with a genuine hue-five mate, even allowing rich wheels. The hue is in {1,2,5}; no subtype is forced individually. [Pure-six preparation](five-pair-245691-hard-six-purification.md) · [Exact table verifier](verify_245691_hard_six_purification.py) · [Open hinge prerequisites](five-pair-245691-open-hinge-prerequisites.md).

## Results · 9 December 2026

1. [A six-color obstruction for noncongruent tiles with a common symmetric hull](common-hull-higher-valence-no-six.md). Without any lattice or common tile shape, junctions of degree at least four rule out six colors when all anchored tiles share a centrally symmetric convex hull.
2. [A tile-free sign decomposition for weak BV unit-distance colorings](bv-component-signed-supports.md). Same-label indecomposable components have a uniform distance sign; this yields open support exclusions, a conditional binary-circle rotation rule, and open independent sets covering almost everywhere.

3. [Regularization of exact two-choice unit-distance colorings](parts-selector-regularization.md). An arbitrary solution on open two-list charts can be made measurable and locally constant on a dense open set, and then completed through tiling seams using incident labels.
4. [No coset-wise additive six-coloring of the depth-two heptagon module](heptagon-m2-coset-palettes.md). All 49 cosets may use different characters and palette permutations; exact checks rule out every such assembly. [Producer](heptagon-m2-coset-palettes.cpp), [independent replay](heptagon-m2-coset-palettes-verify.cpp), [shared arithmetic](heptagon-character-arithmetic.hpp), [finite stencil check](heptagon-m2-coset-stencil.py).

5. [Angular saturation in weak unit-distance colorings](weak-six-angular-saturation.md). Centers whose angular palettes saturate a fixed intersecting family are uniformly separated; in six colors this excludes transition graphs with at most one missing edge.
6. [Trivalent residual stresses and a signed cube](residual-trivalent-stress.md). A common symmetric hull forces at least four three-color triple junctions in every disk of radius greater than three; an [exact local cube](signed-cube-triple-core.md) realizes residual stress that cannot be strictly detuned by small vertex and norm changes.
7. [Exact rational reduction for two-choice colorings](parts-rational-bridge-reduction.md). Rational points plus binary clauses from unit-circle intersections capture all strict-domain choices, even without periodicity. [Exact generator](parts_rational_bridge_clauses.py).
8. [No small closed repair of the signed cube](cube-no-local-closed-repair.md). Even arbitrarily disconnected local replacements cannot remove all monochromatic unit contacts while retaining the outer pieces; the bounded patch still admits a pointwise six-colouring.
9. [Unit circles around distance-two terminals](tangent-terminal-circles.md) and [distance-\(\sqrt3\) terminals](sqrt3-terminal-circles.md). Both unions need exactly three colours. At length two, six-colour inequality would require an actual five-chromatic subgraph outside the circles except for specifically marked sites.
10. [A nonlattice six-color obstruction from three diametric directions](diameter-one-three-directions.md). Excludes regular common-hull diameter-one tilings in a three-direction family, even with noncongruent tiles and unit-circle seams.
11. [Unavoidable BV contact stress](bv-unavoidable-tagged-stress.md). Each closed radius-three disk of a hypothetical weak six-coloring of locally finite perimeter must carry a stress; at least half its mass is on singular, excess-perimeter, zero-density-label or mismatched-sign contacts.
12. [Diameter-one common-hull Jordan domains need at least seven colors](common-hull-diameter-one-topological.md). Removes symmetry, periodicity, smoothness and all restrictions on diametric directions. [Underlying tiling and Euler argument](common-hull-no-circumarc.md).
13. [Jordan-domain normal form for weak BV colorings](bv-saturation-jordan-normal-form.md). Hole filling preserves exact weak avoidance and cannot increase perimeter. [Binary support signs](bv-binary-patch-sign-stability.md) and [near-contact support obstruction](bv-binary-near-four-support.md) then force at least half the stress to meet a point with three or more support colors.
14. [Six coloring an infinite double-branch three-layer assembly](full-field-wide-layer-six.md). A 363-vertex residue certificate colors all three full field layers while merging both prescribed distance-two pairs, ruling out this entire carrier family for that forcing test. [Exact verifier](verify_q11_wide_layers.py).
15. [A thirteen-tile obstruction on the rational double cover](parts-same-palette-ports-note.md). Eight prescribed tile equalities cannot all hold, even with arbitrary labels elsewhere; at least a quarter of the local clusters must break one. [Exact verifier](verify_parts_same_palette_ports.py).
16. [No six labels for lattice-anchored Jordan tilings with a common symmetric hull](lattice-common-hull-mixed-valence.md). Arbitrary nonperiodic tile shapes, arbitrary seam regularity and mixed vertex valence are allowed with a full lattice of anchors. [Topological residual-stress proof](topological-central-hull-residual.md).
17. [Kempe paths forced by perimeter minimization](bv-kempe-perimeter-normal-form.md). In a minimizing representative, adjacent domains must be joined by a finite bichromatic chain of interior unit contacts, and every palette subunion splits exactly by contact components.
18. [Contact bounds and palette gluing for independently rotated field layers](cm-layer-contact-and-gluing.md). Distinct quadratic extensions force at most six cross edges, or five with unit-separated pivots; Hall matching joins given stock five-colorings in the stated families. [Exact verifier](verify_cm_layer_contacts.py).

19. [Arbitrary common hulls in trivalent Jordan lattice tilings](trivalent-arbitrary-common-hull-lattice.md). Six labels are impossible without central symmetry or smooth seams; an exact closed-set transfer handles grazing stresses. [Local lattice anchor island for central hulls](local-lattice-anchor-island.md).
20. [All-center BV palettes and nonlocal component resilience](bv-shell-component-resilience.md). Deleting any one color leaves the interior unit-contact graph connected, without perimeter minimization. [All-center palette theorem](bv-all-center-jordan-palettes.md) · [High-support centers and isolation](bv-high-support-accumulation-and-arc-isolation.md).
21. [Two eleven-tile constraints and full stripe exclusion on the rational double cover](parts-mixed-cluster-chains-note.md). Rules out all nine ordered basic stripe-direction pairs and gives a uniform bond-change lower bound for arbitrary legal labels. [Exact verifier](verify_parts_mixed_cluster_chains.py).
22. [Shared-extension contact saturation and alternating rails](shared-extension-saturation-and-rails.md). Three five-colorable layers can sustain arbitrarily deep double contacts; a separate four-layer exact induced eight-cycle joins distinct meetings. [Exact rail verifier](verify_shared_extension_rails.py) · [Finite field palette verifier](verify_q11_port_palette.py).

23. [Arbitrary common hulls and arbitrary valences in Jordan lattice tilings](arbitrary-common-hull-lattice-no-six.md). Rules out six labels with no common-hull symmetry, seam smoothness, or valence bound. [Arbitrary-anchor exposed triple density and triangular hull obstruction](arbitrary-anchors-exposed-triple-density.md).
24. [The BV interior-unit graph stays connected after deleting two labels](bv-two-deletion-connectivity.md). A moving unit-triangle argument proves connectivity without perimeter minimization. [Ten-color sharpness example for deleting three](bv-three-deletion-sharpness.md).
25. [A six-label barrier to activated-port reductions](parts-six-active-barrier-note.md). On the rational Parts cover, all activated-port tests can pass even though eleven exact points refute the proposed selector. [Exact verifier](verify_parts_six_active_barrier.py) · [Companion wheel](parts-mixed-wheel-note.md).
26. [Two-label deletion under fractional regularity of the retained union](fractional-delete-two-irreducibility.md). A measurable unit-adjacency cut is impossible if just the retained union has local $H^{1/4}$ regularity; no BV, perimeter minimization, or regularity of the deleted colors is needed.
27. [Arbitrary-anchor Jordan tilings with a common parallelogram hull](arbitrary-anchors-common-parallelogram.md). Six tile labels are impossible even off lattice, without a bound on vertex valence or seam regularity.

28. [No strict six-label selector for any Parts period lattice of index at most four](parts-index-four-periods.md). An exact certificate covers all seven index-four sublattices and 201 normalized label patterns, including arbitrary labels with periods $2A,2B$. [Witnesses](parts-index-four-periods.cert.json) · [Standalone replay](verify_parts_index_four_periods.py).

29. [Arithmetic restrictions on nonlattice common-hull Jordan tilings](noncentral-eligible-exposed-slots.md). An exact exposed-slot criterion excludes six labels for a noncentral, genuinely nonlattice family even with unit-circle seams. [Local radius-three witness](local-arithmetic-eligible-triple.md).

30. [Quadratic metric discreteness for fixed anchors](arbitrary-anchors-quadratic-metric-resonance.md). For centrally symmetric common hulls, including hulls varying with the metric, only finitely many candidate positive-definite metrics occur in a compact metric range. [Three exact matching directions and the fixed noncentral polygon case](finite-window-exact-matching-lines.md).
31. [A curved nonlattice counterfixture to the uncolored stress test](curved-row-cube-stress-counterfixture.md). Every disk of radius $5/2$ contains an exact balanced geometric stress, yet that stress forces a seven-class incompatibility clique. [Standalone verifier](verify_curved_row_cube.py).

32. [No six-label Parts selector with horizontal period two](parts-horizontal-two-arbitrary-rows.md). The horizontal tile period $2A$ is impossible even with completely arbitrary vertical rows and no periodicity of point choices. [Exact certificates](parts-horizontal-two-bands.cert.json) · [Replay](verify_parts_horizontal_two_bands.py). [An $8×12$ local obstruction and $1/72$ disagreement-density bound without any periodicity assumption](parts-local-step-two-disagreement.md).
33. [Measurable two-color deletion without any regularity assumption](measurable-delete-two-irreducibility.md). After deleting any two colors in a finite weak measurable coloring, the retained union cannot split into two positive-area sets with zero cross-unit-pair measure. [Opposite transition roots](opposite-deleted-transition-roots.md) · [Shell hosts for essentially open components](essential-open-deleted-shell-host.md) · [Absorption and one-color deletion](absorb-open-deleted-components.md) · [Compact separation of opposite hosts](open-deleted-host-separation.md).

34. [Every pair of published wave regions needs three colors](wave-phase-odd-walk.md). Exact odd unit cycles rule out all 15 pairings of the six original regions, even if every old core may be recolored. [Exact verifier](verify_wave_phase_odd_walk.py).
35. [Twenty-five actual Parts overlap charts must split](parts-twenty-five-actual-charts-must-split.md). Every four-column, six-row block forces internal variation in some overlap chart, with no tile or output periodicity assumed. [Exact verifier](verify_parts_period_three_chart_lift.py) · [Certificate](parts-period-three-mixed-chart-lift.cert.json).

36. [Complementary unit-triangle palettes in putative six-colorings](complementary-triangle-palettes.md). Six nonbipartite triangle links, as occur if every color has an essentially pure open patch, force two disjoint three-color triangle palettes. [Spectral exclusion of the pentagonal links](c5-link-spectral-obstruction.md) · [Exact Bessel verifier](verify_c5_link_bessel_inequality.py).
37. [No positive-measure family of pure radii in a binary unit-triangle partition](triangle-nae-null-pure-radii.md). If neither group supports monochromatic unit equilateral triangle poses, almost every circle of radius above one-half about each fixed center sees both groups in positive angular measure.

38. [Every weak planar six-coloring has complementary unit-triangle palettes](complement-free-profile-reduction.md). The pure-patch and odd-link assumptions of item 36 are removed: two disjoint three-color palettes must both occur on positive-measure sets of unit equilateral poses. The existence of a six-coloring remains open. [Exact orbit verifier](verify_complement_free_orbits.py).

39. [Complementary triangles in arbitrary proper planar six-colorings](proper-complementary-triangle-transfer.md). A pattern-preserving transfer drops measurability altogether and gives a finite algebraic unit-distance witness by compactness (no explicit graph). [Independent compactness proof of uniform windows and small-defect robustness](uniform-complementary-triangle-windows.md).

40. [At least three complementary unit-triangle palette pairs](three-complementary-palette-pairs.md). Generalized angular star pruning and reflected-diamond maximum rounding force three distinct palette splits even for arbitrary proper six-colorings; a finite witness exists by compactness. [Exact verifier](verify_palette_common_star.py).
41. [Density-root transport and connected odd triangle links](density-root-odd-triangle-links.md). All-angle density transport about each density-one root forces every local realized triangle link in a hypothetical weak six-coloring to have one nonbipartite component after isolated labels are removed.
42. [Every allowed triangle-palette list survives six-color measurable transfer](universal-six-palette-transfer.md). A search-free priority order preserves any prescribed set of unordered unit-triangle palettes while passing from arbitrary to weak measurable six-colorings. [Independent exact replay](verify_palette_priority_order.py).
43. [Guarded transitions force at least four complementary triangle-palette pairs](guarded-transition-cuts.md). An angular slicing argument makes the permitted transition graph 2-vertex-connected, excluding all profiles with at most three complementary pairs for arbitrary proper six-colorings. [Exact replay](verify_guarded_palette_cuts.py).
44. [Bounded arithmetic placement of complementary triangles](three-congruence-controlled-complementary-pairs.md). A single rigid placement serves any finite prescribed family of lattice residue templates, forcing at least three cross-template complementary pairs for each test and all six labels in each requested point residue class within a disk of universal radius. [Basic arithmetic transfer](congruence-controlled-complementary-triangles.md).
45. [Four complementary palette pairs in one arithmetic frame](four-congruence-controlled-complementary-pairs.md). The exact residue-and-direction placement result now forces four cross-template pairs simultaneously in a universal disk. [Limitation: one or two parallel stocks can saturate every palette](single-stock-arithmetic-saturation.md).
46. [Two source-wave cores force horizontal splitting without periodicity](wave-sliced-core-density-barrier.md). Even independent relabeling at every height cannot avoid splitting these cores on a positive proportion of levels, including a quantified bound for gently wandering strips. [Exact source-margin check](verify_wave_sliced_core_margins.py).

47. [No two-layer hexagonal selector with any hue matching](two-hex-all-hue-matchings.md). All 720 hue bijections and all slides of the same-chirality maximal-scale family fail, even under sufficiently small aperiodic deformations. [Geometric proof and margins](two-hex-partial-layer-selector.md) · [Exact C++ replay](verify_two_hex_all_hues.cpp).
48. [True mixed odd circuits on rotated arithmetic stocks](coincident-rotated-stock-odd-circuits.md) and [a stable-place residue obstruction](mixed-cycle-field-local-residue-veto.md). An exact induced 41-cycle couples distinct stocks; the ambient field admits no six-coloring that factors through any finite joint choice of stable local residue rings. [Exact cycle replay](verify_coincident_rotated_stock_circuits.py) · [Prime replay](verify_mixed_cycle_local_residue_veto.py).

49. [Two four-pair profiles are impossible for locally finite-perimeter phases](bipartite-pruned-link-bv-veto.md). A bipartite pruned triangle link forbids the required interface. [Angular sector proof](bipartite-pruned-link-interface-sectors.md) · [Exact profile catalog and replay](four-pair-profile-catalog.md).

50. [Both chiralities fail for near-maximal two-layer hex selectors](two-hex-overlay-both-chiralities.md). A closed-cell exact certificate covers every alignment and palette matching for circumradii between 0.4925 and 0.5, with small-deformation robustness for the aligned family. [Exact C++ replay](verify_two_hex_opposite.cpp).

51. [Obstructions to dense rectangular six-color selectors](rectangular-stock-hole-blockers.md). Every saturated hole already sees all six hues, and an exact closed-cell replay excludes all phases and hue matchings for two layers of independently varying heights. [Exact C++ replay](verify_rectangular_partial_double.cpp).
52. [No straight 2/4 transition segments in two four-pair profiles](straight-transition-shadow-veto.md). Freezing the local source preserves the original transition set while changing the unit shell. No finite-perimeter or tangent assumption is needed. [Exact-shell bridge](profile-priority-exact-shell-bridge.md) · [Palette-preserving priority](profile-preserving-monotone-priority.md) · [Wide guard shadow](wide-guard-shadow-veto.md).


53. [Nonsigma-finite transition length in two four-pair profiles](critical-locus-nonsigmafinite-length.md). The critical direct transition cannot be covered by countably many finite-length sets without violating weak unit-distance propriety. [Mixed-chord tangent veto](mixed-chord-relative-normal-veto.md).
54. [Common-link constraints on fractional label limits](fractional-common-links.md). A support overlap forces a common triangle, giving compact color groups and exact support rounding for the seven four-pair profiles. [Exact catalog replay](verify_fractional_common_links.py).

55. [A density penalty in the P7 diamond](p7-diamond-deficit.md). Under P7, rainbow unit triangles have asymptotic frequency at most 0.69904 minus 0.3 times the 34 edge frequency. [Exact replay](verify_p7_diamond_deficit.py).
56. [The locally nonsigma-finite core of the critical transition](critical-transition-local-core.md). In P1/P2 essentially changing guard shells see the locally non-sigma-finite core, whose unit-circle shadow has positive area.

57. [P7 guard phases have open representatives](p7-open-guard-phases.md). Two named colors agree a.e. with open sets; the tips of their unit edges lie in open regions using only two other colors.
58. [Cross-energy for pruned phase pairs](pruned-phase-cross-energy.md). Except on a length-null set, any disk-density limit is supported on a clique of the permitted transition graph.

59. [Geometry of the open P7 guard supports](p7-open-guard-shared-support.md). Both guards have radius-one support coverage, yet their common support is totally disconnected.
60. [Uniform subunit coverage of P7 tip shadows](p7-tip-covering-radius.md). Every disk of a universal radius below one contains a uniformly thick two-label tip region. [Variable-coloring peak transfer](p7-uniform-tip-shadows.md) · [An exact common-edge double star](p7-uniform-double-guard-star.md).
61. [Fine phase opening in both P7 unit shadows](p7-fine-opening-double-shadow.md). All four residual fine classes have relatively open representatives on the double guard shadow. [Pure gap components](p7-double-shadow-gap-components.md).

## Results · 8 December 2026

1. [A finite palette amplifier for CM unit-distance graphs](cm-palette-amplifier.md). A marked palette-forcing set in one physical open half-plane suffices to construct a finite non-$k$-colourable graph over algebraic coordinates; the construction may switch between Galois-conjugate realizations. No explicit non-five-colourable graph is claimed.

2. [Independent hitting sets and critical cores in the unit-distance plane](critical-core-palette-obstructions.md). Three nonbipartite sets always admit an independent hit; a marked palette-forcing semicircle in a five-colourable carrier needs at least five induced vertex-critical five-chromatic cores.
3. [Twenty-two unit directions admit six colours](six-colors-22-unit-directions.md): Any non-six-colourable unit-distance realization in the Euclidean plane needs at least 23 unoriented edge directions.

4. [Three-site local color laws and rooted positivity](three-site-six-color-relaxation.md): An isometry-invariant six-colour local law passes all three-site marginals and unconditional square tests but fails a rooted square test. [Exact check](verify-three-site-moment-certificate.py).
5. [A six-color pseudo-law satisfying rooted and unit-clique square tests](six-color-unit-clique-moments.md). Exact three-point color laws on the whole plane pass all stated affine-localizer positivity tests supported on a single unit clique. [Moment verifier](parts_rooted_law.py) and [geometry module](parts_geometry.py).

6. [Geometry and quantitative limits of six-colour complete waves](six-color-complete-wave-limits.md). Complete wave profiles have monochromatic unit-edge probability at least 3.99 millionths; retaining just their monochromatic cores also rules out exact repair. [Exact verifier](wave_exact_bound.cpp).
7. [A six-colour compression obstruction for a concrete 11:2 plane cover](parts-double-cover-compression.md). No fixed merging of the eleven labels works, even with arbitrary pointwise choices between the two layers. [Finite certificate](parts_all.cert) and [exact verifier](verify_parts_compression.py).
8. [A local contact stress for six-color maps of the plane](six-color-local-contact-stress.md). Every radius-three disk of a proper locally finite six-color map must support balanced near and far unit contacts; a finite duplicate-free support needs at least two cycles per component.
9. [Six colors do not suffice for centrally symmetric curvilinear lattice honeycombs](curvilinear-lattice-hexagons.md). Trivalent lattice translates of a centrally symmetric Jordan tile cannot be colored with six colors, even with unit-circle seams and arbitrary nonperiodic color assignments.
10. [Geometric lattice-equivariant tile assignments cannot make a six-coloring](parts-geometric-equivariant.md). All 281 assignments on the stated rational Parts-type double cover are excluded under translation-equivariance of the tile colors, with pointwise layer choice unrestricted. [Certificate](parts-geometric-equivariant.cert), [replay](verify_parts_geometric_equivariant.py), and [geometry](parts_twist_geometry.py).
11. [Six colors do not suffice for regular monohedral lattice honeycombs](monohedral-lattice-honeycombs.md). Removes central symmetry of the Jordan tile from the preceding obstruction; allows unit-circle seams and excludes six colors already on a finite patch of whole tiles.
12. [Doubled-row equivariant tile assignments cannot make a six-coloring](parts-odd-even-equivariant.md). All 12,701 assignments equivariant under A and 2B are excluded on the same rational double cover, with pointwise layer choices unrestricted. [Certificate](parts-odd-even-equivariant.cert) and [replay](verify_parts_odd_even_equivariant.py).
13. [A common-hull obstruction without periodic tiles](shared-hull-lattice-tilings.md). Excludes six colors for lattice-anchored trivalent tilings with a shared centrally symmetric relative hull, including genuinely different, aperiodic tile shapes; also allows arbitrary common hulls when the lattice has at most two unit directions.
14. [No horizontally color-equivariant selector on the rational Parts double cover](parts-arbitrary-s6-rows-note.md). All 11 horizontal permutation types are excluded even with arbitrary row labels and pointwise selectors. [Certificate](parts-arbitrary-s6-rows-exact.cert), [replay](verify_parts_arbitrary_s6_rows.py), and [three-cycle case](parts-arbitrary-mixed-rows-note.md).
15. [No six-coloring for a class of resonant four-junction tilings](monoresonant-quadrivalent-surgery.md). A smooth norm change and local junction split handle four-way monohedral lattice tilings when matched corner contacts are restricted to one opposite diagonal, including generic exact single-resonance lattices.
16. [Equilateral lifts obstruct selected two-diagonal four-junction resonances](two-active-equilateral-lock-obstruction.md). Forced circle seams at congruent lattice sites have inconsistent curvature centers; includes two exact rectangular scaffolds with both diagonals available.
17. [A six-color obstruction for quadrivalent lattice tilings with grazing contacts](grazing-lock-slab-detuning.md). With at most two admissible unit directions and the stated diagonal spans, six colors are impossible even with tangent contacts, unit-circle seams, and nonperiodic color assignments.
18. [Planar unit-distance homomorphisms of ternary Cayley graphs](ternary-cayley-plane-homomorphisms.md). With all coordinate triangles present, such a graph maps to the plane exactly when it is three-colorable. No full finite-field target of the reflected-heptagon ring maps back to the plane.
19. [Seven colors are necessary for regular monohedral Jordan lattice tilings](monohedral-regular-lattice-no-six.md). Completes the exclusion for lattice translates of one regular Jordan tile, allowing unit-circle seams, nonperiodic labels, and arbitrarily many lattice unit directions.

## Results · 7 December 2026

1. [Active-core spanning and sectional obstructions for 18-vertex cyclic prismatoids](active-cores-of-18-vertex-cyclic-prismatoids.md). In the closed four-group cycle, the selected vertex directions must together span the horizontal four-space; a strict angular obstruction rules out pairing a family of planar cores. [Exact verifier](verify_rank_two.py).
2. [A sharp one-point insertion bound on an open set of six-dimensional prismatoid seeds](hirsch-open-neighborhood-insertion-bound.md). Across an open 95-dimensional neighborhood of 19 labeled anchors, any insertion between the base hyperplanes has base-facet distance at most seven, and seven is attainable. [Offline certificate and checkers](hirsch-anchor-neighborhood.tar.gz).
3. [A star-saturation obstruction for merged-cap cyclic prismatoids](hirsch-merged-cap-star-saturation.md). Rules out an open merged-cap regime even though an explicit pair passes all 36 unsaturated sectional comparisons. [Exact verifier](verify_merged_star_split.py).
4. [A saturated sectional witness that does not lift](hirsch-saturated-sectional-witness.md). All 36 complete sectional wins and all eight star splits coexist with exact width five; the displayed winner tables cannot lift to full space. [Width verifier](verify_full_saturated_section_pair.py) · [Lift verifier](verify_anisotropic_offplane.py).

## Results · 6 December 2026

1. [Two sharp thresholds for the subtree and connected-set means](subtree-mean-thresholds.md). Bicyclic reversals need at least two leaves; leafless reversals need cycle rank three even in the 2-connected class. Includes explicit examples and an [exact symbolic certificate](verify_subtree_mean_thresholds.py).
2. [Illumination of box sections](illumination-of-box-sections.md). A bipartite matching computes the exact illumination number of a hyperplane section of a box; the sharp Hadwiger bound and its equality case follow. See the [finite exact checker](verify_box_section_illumination.py).
3. [Which elements have catenary degree two?](narayan-low-catenary-degrees.md). Gives exact elementwise classifications and counts at the low end of the catenary spectrum of generalized arithmetic numerical monoids, extending the scope of the earlier argument for Narayan's Conjecture 18.1.
4. [Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction](hirsch-cyclic-prismatoid-obstructions.md). The cyclic motif forces 9+9 at 18 vertices; simplicial rank-four belts with positively homothetic inactive simplices cannot be partners.

## Results · 5 December 2026

1. [Ehrhart face-count coefficient classification](polygon-face-ehrhart-classification.md). Classifies the coefficient signs in the polygon face-count setting; see also the [exact verifier](verify_polygon_ehrhart_classification.py).
2. [Perimeter deficits of dyadic polygons](dyadic-polygon-perimeter-deficits.md). Compares the extremal perimeter deficits in the unrestricted and equilateral settings.
3. [Scalar symmetry of sum–difference complements](scalar-symmetry-sum-difference-complements.md) and [logarithmically many cosets in MSTD sets](mstd-logarithmic-cosets.md). Two notes on arithmetic structure in sets with more sums than differences.

## Results · 4 December 2026

1. [The unique log-concavity break in the KL unicyclic family](kl-unicyclic/kl-unique-break.md). This answers Levit–Kadrawi’s Remark 4.12 and gives a phase boundary for a larger two-parameter family. [中文简介](kl-unicyclic/kl-unique-break.zh.md) · [Exact Python verifier](kl-unicyclic/verify_kl.py).
2. [Near-extremal equilateral polygons with a power-of-two number of sides](equilateral-polygons/equilateral-dyadic-polygons.md). A single explicit diameter-one equilateral family approaches the perimeter and minimum-width upper bounds faster than any inverse power of the number of sides. The exact optimum is not claimed.

Each manuscript credits the source question and prior work. The AI-assisted research and cross-checks are not a substitute for independent mathematical scrutiny.
