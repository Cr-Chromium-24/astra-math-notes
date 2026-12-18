# A cyclic/strict unequal edge: the two low primaries cannot be opposite-owner singles

## Scope

In the same fixed ordinary/binary/witnessed-triple terminal proper sample, suppose a high unit component has no four–five edge. Let YX be a retained unequal-five edge, with Y exact active C5 and X independently strict (exact robust pentagon, exact active P4 plus an isolate, true fan and nontrapping). Assume both primaries are low and one carries just Y's private hue d, the other just X's private hue k. We exclude this whole opposite-owner singles case. No high-primary result is used. The two doubles are not excluded.

## 1. Four necessary profiles, one normalization

Use the signed geometry of [the compatible two-low replay](cyclic-vs-strict-two-low-mixed-double-exclusion-v1.md). Precisely its finite necessary-filter derivation and code are reused, **not** its mixed-double exclusion as a mathematical premise. The [standalone recheck](cyclic-vs-strict-two-low-opposite-singles-exclusion-v1.js) adds assertions on every remaining opposite-owner pair. By reflecting about YX to put the Y-owned low U above, and if needed reversing the active cycle a–h–d–b–c–a by a↔c, h↔b, we get one normalization:

* Y=0, X=e₀, U=e₆₀ and V=e₃₀₀; U=hbd, V=bck.
* X's exact robust pentagon is a–b–c–h–k–a and its exact active graph is hb,bk,ck.
* For all sufficiently small generic offsets of the indicated sign, the following inclusions hold. Write y,x,u,v for the six-slot rims about Y,X,U,V, with j-th displacement e_(60j+t). A displayed entry means that every observed list at that slot contains these labels; it is not a guessed conjunction of independently cofinal events.

| Slots | Compulsory labels in their respective order |
|---|---|
| y₀⁻, y₀⁺ | bc, k |
| y₁⁻, y₁⁺ | d, d |
| y₅⁺, x₄⁻, x₄⁺ | bc, ck, bk |
| v₁⁻, v₁⁺ | a, h |
| x₀⁻, x₀⁺ | d, ahb |
| v₀⁻, v₀⁺ | h, d |
| x₁⁺ | ck |

The code checks these inclusions rather than assuming equality when a slot still has several admissible lists. Simultaneous generic offsets are dense in each short branch, so each compulsory label gives a genuine closed arm through the limiting point. No label from one merely allowed word is used below.

## 2. Three exterior limits and the new five endpoint

Set T₀=2X, T=X+U, F=X+V. Thus T and F are the two equilateral primaries of XT₀. At the v₀ limits F carries h,d; at the x₀ limits T₀ carries a,b,h,d. Both F and T₀ are unit from X, and F is also unit from T₀; F−T₀=e₂₄₀ and X−T₀=e₁₈₀ are not parallel.

At X, the real a arm from v₁⁻ has tangent e₃₃₀ and points strictly toward T₀−X=e₀. The real b arm from y₀⁻ and real k arm from y₀⁺ lie on Γ_Y. Since Y and T₀ are antipodes about X, those points are strictly outside Γ_T₀ off X. Thus the actual a component has positive role toward T₀, and the b and k components have negative role whenever their hues are retained there. These signs are strict even though the b,k arms have tangent perpendicular to the X–T₀ radius. Pinned true contacts give the active ab at T₀: the ab continuum through X lies locally on Γ_T₀ by opposite roles, and the strict X triangle-free graph gives an exact branch (no masking). The same argument gives ak at T₀ if T₀ carries k.

We claim T₀ does not carry k. If it carries k and is exact five, its list differs from X's, so XT₀ is retained by [one strict end gives automatic retention](strict-endpoint-automatic-retention-v1.md). The [strict one-ended disjoint-cut lemma](strict-one-ended-retained-cuts-disjoint-v1.md) forbids overlaps ab and ak. If T₀ is full it retains all of X; the [retaining-cut theorem](strict-edge-retaining-primary-matching-v3.md) forbids the same overlap except when X's missing hue d passes through T₀ on Γ_X. The actual fixed d witness F from the v₀⁺ branch is transverse there, forbidding that passage. These exhaust k-present possibilities, since T₀ already carries the other four labels a,b,h,d. Without k, T₀ is adjacent to exact five X, so it cannot be four. Consequently it is exact five with list abhcd, the list of Y. The unequal edge XT₀ is retained, again by automatic retention. It remains in the original high component. In particular the ordinary low-primary table now applies to this new edge **once its primaries are shown low**.

## 3. Both new primaries are low, and the active degree contradiction

At V the arm y₅⁺ gives c with bearing 30°, and x₄⁻ gives c,k with bearing 150°. The arm x₄⁺ gives k with bearing 330°. Therefore c has real directions 30°,150° and k has 150°,330°, strictly straddling the radius F−V=e₀. In each color the two arms contain V and are in a single connected closed component there. Thus F lacks both c and k by nonstraddling. It has at most four labels and cannot have order four because it is unit to X. So F is low.

At U the two y₁ arms with d have bearings 330° and 150°, giving a real d through-arc on Γ_Y. They straddle T−U=e₀. Thus T lacks d. If T is high then, as it is unit to X and can use only the other five hues, its list equals X's. We rule this out by real source arms at X: the a and h arms on Γ_V from v₁⁻ and v₁⁺ are strictly outside Γ_T, since V and T are antipodes about X. The k arm from y₀⁺ has bearing 90°, strictly toward T−X=e₆₀. Hence the distinct true robust contacts ak,hk of X, if T retained all its hues, give two exact cuts. They cannot share a branch, by the triangle-free robust graph of X; on opposite branches they give k antipodal directions, impossible because k is active at strict X. Therefore T also is low.

For the new retained edge XT₀, the private hues are again k and d. The [ordinary table](neither-five-1-primaries.md) therefore gives:

* T contains c,k from x₁⁺ and lacks d. It is X-owned. Since the only active neighbors of k at X are b and c, it is bck, forcing activation bc at T₀.
* F contains h,d and lacks c,k. It is T₀-owned. The only shared active pair at X containing h is hb. Thus F=hbd, forcing activations dh and db at T₀.

We already obtained activation ab there. The three distinct active neighbors a,c,d of b contradict the maximum active degree two at an order-five site. This proves the exclusion in this normalization and hence in all four profiles. Together with the separate mixed-one-double exclusion and the replay's independent elimination of two singles of the same owner, the cyclic/strict edge with two low primaries would have to have **two doubles**, not just a double somewhere. No mixed high-primary conclusion follows.
