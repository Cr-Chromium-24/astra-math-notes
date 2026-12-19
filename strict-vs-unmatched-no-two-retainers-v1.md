# At least one primary fails to retain the strict five-list along an unmatched edge

*Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.*

Fix one ordinary/binary/witnessed-triple terminal dense-open proper six-hue sample and a high component without four–five edges. Let X be an independently strict point (exact chordless robust pentagon and active three-edge path plus isolate), Y an exact-five unit neighbor with different list and unmatched active graph. Write U,V for the two equilateral primaries. Then **U and V cannot both contain S(X)**. The result covers all four combinations of equal-five and full. It does not rule out a single such high primary alongside a low primary; if both primaries are high, at least one is an unequal five-site, hence itself unmatched by the earlier matched-neighbor exclusions. Nothing here needs the previous both-low calculation.

## All five actual contacts are charged

Put X=0, Y=e₀, U=e₆₀, V=e₃₀₀. Suppose U,V both retain S(X). [Automatic retention](strict-endpoint-automatic-retention-v1.md) and [one-ended disjoint cuts](strict-one-ended-retained-cuts-disjoint-v1.md) yield a unique shared cut at X toward Y: two would constitute a matching at Y. Reflect interchanging the names U,V if necessary so its tangent is 90°. At each of U,V the [one-ended retaining cut theorem](one-ended-strict-retaining-activations-v1.md) supplies two different actual cuts at X, using antipodal tangent branches. Those two pairs are disjoint at each retaining primary by [the repeated retaining cut theorem](strict-edge-retaining-primary-matching-v3.md): the equal-list case is immediate there, and in the full case Y supplies at the primary a unit witness of X's missing hue transverse to Γ_X. This argument needs strictness only at X.

For each robust edge of the pentagon choose a fixed nontrivial true common continuum through X. When that pair is a cut toward W, its two true components through X have opposite roles (one in the closed disk of W, the other in its exterior). Thus the whole common continuum lies in Γ_W; the same pair cannot be charged toward two different centers. The five charges to Y,U,V exhaust the pentagon. They supply in some order the five actual tangent directions 90° for Y, 150° and 330° for U, 30° and 210° for V. This counts actual attached arms, not just directions of detached supports.

## Exactly one assignment up to label reversal

Label X's robust cycle 0–1–2–3–4–0, with 0 the hue missing at Y, and call the sixth hue 5. For each center W in Y,U,V give each X hue retained at W its true component role: positive means inside the disk of W and negative means outside. These are the strict roles provided by the cited fan and cut lemmas (the whole local support at W then obeys the corresponding side of Γ_X). For a charged direction v at X and a hue h of its charged pair retained by W, nonzero dot product v·(W−X) fixes h's role: positive dot is inside. Among retained robust pairs, exactly the cuts toward W have opposite roles. A further opposed edge would force its fixed continuum to Γ_W, contrary to the other four or three already assigned charges. The two charge pairs at the same retaining neighbor have no common hue.

The first finite loop in [the standalone checker](strict-vs-unmatched-no-two-retainers-v1.js) tries all 5! assignments, with the unique reflected normalization at Y, and the at most 32 bitmasks for each role column (omit bit 0 toward Y). In ring order 01,12,23,34,40 the only two assignments are related by reversing the names 1↔4 and 2↔3. Representatives:
    
| Charged robust pair | 01 | 12 | 23 | 34 | 40 |
|---|---:|---:|---:|---:|---:|
| Tangent at X | 330° | 30° | 90° | 150° | 210° |
| Circle center | U | V | Y | U | V |

Positive role sets at X are {1,2} toward Y, {1,2,3} toward U, and {0,1} toward V. Thus the Y active graph contains 23. Pairwise intersection and maximum degree two make its possibilities exactly {23} or {23,2i}, {23,3i}, {23,2i,3i} for i∈{1,4,5}. This uses no Hamiltonian or true fan at Y.

## Four synchronized rims

At each C=X,Y,U,V take six slots C+e_(60j+t), j=0,…,5, with one sufficiently small common generic offset of each sign. The following are the entire necessary filters of the second loop.

1. Each generic list has one to three hues, within its limit list if the limit is a named center. Singleton central to its own circle is impossible against that center. An exact pair central to a five-center activates that pair there. At X this uses the three edges left after deleting the isolate from the cycle complementary to its robust ring. At Y use its indicated exact graph. We do not restrict central pairs by the active graph at U or V.
2. Adjacent same-row slots are transverse unit chords and disjoint. In the same column every pair of unit-separated centers gives disjoint lists (the U and V rows do not constrain one another). If a slot tends to X on one of the five actual charged tangent branches, include both hues of its assigned pair. No exactness or converse on the other branch is used.
3. Only on the X-row at the two limits U,V, apply the elementary tangent comparison of [the repeated retaining cut proof, §2](strict-edge-retaining-primary-matching-v3.md). For a true h-arm tangent v at X on Γ_W, where W is U or V, the full h-support at W obeys the side of Γ_X fixed by its strict role. On the inside role, −v is forbidden at W: a genuine sequence there in direction −v is inside Γ_X yet eventually at distance greater than one from a fixed nearby point of the arm. On the outside role, +v is forbidden by the reversed strict inequalities. Non-straddling against the attached arm gives the contradiction. This eliminates h from a slot approaching W in the forbidden direction; all full directions can be approximated by genuine sequences. No transverse full-support inference at X itself is used.

No cap, repeated phase transition, upper degree bound at a full site or global high placement is needed. At each rank choice the 5 isolates of X and 10 unmatched graphs at Y give 50 profiles. Backtrack independently with the same finite profile on the two signs:

| U,V (E=equal five, F=full) | total | negative feasible | positive feasible | both |
|---|---:|---:|---:|---:|
| E,E | 50 | 22 | 0 | 0 |
| E,F | 50 | 0 | 0 | 0 |
| F,E | 50 | 4 | 1 | 0 |
| F,F | 50 | 0 | 1 | 0 |

The reflected normalization is taken before fixing an ordered rank pair, so both mixed rank orders are included. No profile supplies both generic signs. This contradicts the necessary four-row geometry, proving the stated exclusion.