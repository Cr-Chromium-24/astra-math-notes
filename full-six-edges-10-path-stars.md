# 10. Two paths: the synchronized central pair

Part of [Full-six edges](full-six-edges.md). By [Part 7](full-six-edges-7-singleton-stars.md) and [Parts 8–9](full-six-edges-9-parity.md), the exterior graphs are paths with different middle letters. Suppose there is a high shoulder. Take a source X with at least two high arms among the three radii e₀,e₁₂₀,e₂₄₀. All these high points are full. All three odd positions at zero have the same T and all three pair choices occur cofinally near each, since the two high arms share one primary and each gives the other primary too. Denote E_X={de,ef}.

## 1. The three menus

Every even position m∈{0,2,4} has a fixed **type** d or f. For a high position take as its pure pair the unique member of E_X not active there, namely de if the target has middle f, ef if the target has middle d. For a low position use its pure pair given by the low-shoulder lemma (it is a shoulder to a high arm). The type is the noncentral member of this pair. Every small generic list on such a position is either

* its specified pure pair, possibly with one extra core, or
* an exact mixed pair iλ, with i∈T and λ an exterior active with i at X.

Indeed a high target forbids a triple with either other exterior pair by robustness; the low shoulder has the fixed three-letter list. Whenever a gate contains i, its two neighboring primaries are T∖i. Two gates containing cores necessarily have the same i and all odd positions T∖i. Hence both are exact mixed pairs by the opposite-union bound and have the same partner by the free active degree of i. A gate containing its pure pair has an exact opposite T pair, also by the opposite bound.

Here are two restrictions from tangent sectors. For each of the three axes at a sufficiently close nonzero generic t, the two opposite sectors at X omit the labels in both corresponding slots. When just an active pair remains these two sectors are pure in different labels (robust connectedness near X, then a full witness at a nonperpendicular bearing).

* Two simultaneous exact mixed pairs iλ with λ≠e cannot occur. Otherwise both corresponding axes leave only the active pair of e and the other exterior, so e has true rays along two of the tangent axes. But all three even positions at zero support e, including a possible low shoulder. The six signed tangent bearings at t have six distinct triples of strict signs on these three witnesses, impossible by nonstraddling.
* After one exact iλ with λ≠e the two other positions are therefore pure pairs with no extra core. They cannot both omit λ: both axes would then leave only i,λ in the opposite sectors. The true i rays are now impossible against the three T witnesses at the odd positions, by the same sign comparison.

These sign tests only use the six rays spaced by 60° with a small nonzero offset: neither a ray nor its antipode has zero projection, and each component of the triple changes as one passes its corresponding perpendicular.

## 2. The majority type

Exchange d,f so at least two positions have type d. If there is a single type-f position, it must be low. Otherwise at that high target e cannot pass through, since e has a transverse active witness there. Thus an exact i d or i f is cofinal. The latter violates the second restriction in §1, as both other gates have type d. The former is an isolated choice as in Part 5 §5: the target has df,de active, and the only pure return pair uses d. Therefore i d occupies a whole punctured side. On that side both other gates are pure de. This gives translated f arms at X from both, impossible by the double-pure sign test in Part 5 §1 at zero. That test uses just two fixed full arms, as we have here. When the single type-f gate is low, its compulsory letter is e since an exact i f was just seen to be impossible even there.

There must be a cofinal mixed i d at some high type-d position. If all three gates have type d, i f is everywhere impossible by §1 and e cannot pass through any high target. Otherwise both type-d gates are high. If neither uses an i d, each needs an isolated mixed with f and therefore uses that fixed mixed pair on one whole punctured side by the cap. These sides must differ by §1, and on each the type-f low gate is pure ef. This contradicts its required cofinal exact mixed choice.

There is also an active a e at X, necessarily unique since e already has neighbors d,f. For three gates of type d, a high target cannot have through d and the isolated i f choices are impossible; hence a e is required. With the low type-f gate use its compulsory e and cofinal mixed pair. In either case a e occurs as an exact gate choice arbitrarily near zero. In particular a≠i.

## 3. A binary sector forbids the wrong opposite omission

At an exact i d choice of §2, another type-d gate is pure de and its opposite is T∖i. Thus two punctured tangent sectors at X admit only i,f. Fix any high type-d position Q. No arc i f exists on Γ_X sufficiently near Q: f there can occur only as an exact mixed pair, and i d is active at X. By the projection rule of Part 1 §4, i f is not robust at Q. Both d f and e f are active at Q so the other two cores must be robust there with f. In particular a f is robust at Q. But a f cannot occur on an arc of Γ_X near Q either, by a e active at X.

It follows that **no type-d position can carry de opposite omission a**, whether or not the de list has an additional core. Indeed such a chart would yield two sectors admitting only a,f and contradict that robust edge at Q by the same projection rule. This also excludes a whole T opposite de by the union bound, as already noted.

At any exact a e occurrence in any gate, every other type-d gate consequently has to be exact a e: its opposite omission is a, and if it has a core it must use that same pair. Thus all type-d gates carry a e simultaneously, and the three odd positions all have omission a. This happens cofinally at zero. Call these synchronized generic charts.

## 4. No endpoint of synchronization

Work on the maximal open intervals where all generic charts are synchronized. There is an actual endpoint s near zero at which departures are cofinal. Indeed synchronized charts occur arbitrarily near zero and cannot continue across a neighborhood of zero by the three cofinal primary choices. Equivalently use a component of the interior of the relative closure of the synchronized charts approaching a nonsynchronized open interval, within a sufficiently short phase window. An interval ending at zero can also be used.

In this neighborhood all high points in a type-d position still have the same exterior graph there, by persistence at the original high target and absence of three-edge sets. A low position stays low after shrinking about zero. If all type-d points at s are low, in a short neighborhood each such position can use only a as a mixed core: it has a e cofinally, and a different core would make a shared-two low contradiction with an adjacent primary now carrying all T (or directly a high union). So every nonsynchronized generic chart in this neighborhood has all type-d positions carrying de: an exact mixed choice with core a could only be a e. Their opposite omissions differ from a by §3. Take a component of the interior of the relative closure of the nonsynchronized charts with an end inside this neighborhood meeting the synchronized closure. At that end both of any two type-d gates carry de on one side with their opposite primary whole T. The two f arms are impossible by the double-pure test, valid also at nonzero s against the original fixed full witnesses.

If at least two type-d points at s are high, both are full with a one-sided a arm in the same parameter direction. At their common T position the two forced arcs of T∖a from the two full circles straddle X, exactly as in Part 4 §2.

Finally let exactly one type-d position be high. The two other positions are then low shoulders for that high arm (a type-f position, if present, stays low in the original neighborhood by closedness). Both have core a. A type-d low position has cofinal a e from the interval; any low type-f position is confined to its original a e f list and must still use a by the low-shoulder result. Normalize the high position to slot 0. Its adjacent omissions A,C are fixed at a on the synchronized side, so they must both vary on the other side to supply all three exact choices. On that other side the same-row lock of Part 5 §3 gives A=a or C=a. This lock requires only that these two shoulders are low, not any low hypothesis at the other center. The high position must omit e cofinally on that other side since e is present on the synchronized side and has a transverse active witness at the high position. But any omission requires an exact mixed not using e, whose two neighboring omissions must be the same core different from a. Contradiction.

All three endpoint cases fail. This excludes stars with at least two high arms in the remaining path form. The remaining four-low-shoulder case is treated in [Part 11](full-six-edges-11-four-shoulders.md).