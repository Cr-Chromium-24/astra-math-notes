# The opposite singles sharing a letter: low remaining slots and two side patterns

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use exactly [Part 9](five-path-9-opposite.md), including its spanning active path hypotheses. Recall
                   
                Y=0:abcdh,   X=e₀:abcdk,   U=e₆₀:kab,   V=e₃₀₀:hac.

Put L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀. Our conclusions concern only this fixed edge.

## 1. The three low slots

**Claim.** L,Z,M are low, and so are their images by the half-turn about the midpoint of YX.

First L misses k by the k passage at U on Γ_X. If high it must therefore have the list of Y since order four is excluded here. At U the direction 270° points strictly into the disk of X, so the corresponding arm of Γ_L at U misses k by the true k direction 270° at X and its negative role toward U. The arm therefore carries both a and b by the singleton obstruction against L. This a arm points toward Y, whereas the actual ka arm on Γ_X at U from negative offsets has tangent 30° pointing away from Y. This violates nonstraddling against Y. Similarly M misses h by passage at V on Γ_Y. If high it must have the list of X; on Γ_M near V the arm with tangent 90° points into the disk of Y, excluding h, so both a,c are compulsory. But this points toward X, whereas the ha arm on Γ_Y at V on negative offsets has tangent 210° pointing away from X. This again contradicts nonstraddling.

For small positive offsets t, y₂ must be ha or hc. Indeed V+u₂ near Y carries d by the crossing cover of Part 9 §1 (its tangent at Y is 210°). This excludes d at y₂; x₂ is ka or kb, excluding both sending and the pair ab at y₂. Together with y₂=hc for negative t this shows that h passes at L on Γ_Y. Thus Z lacks h.

We record the pole restriction
                   
            No robust triple kbd on Γ_Y at R off the
            V axis and distinct from U is possible.             (1)

Otherwise the [complementary pole comparison, §2](equal-four-1-contacts.md) for R,V applies at their other common unit neighbor R+V. That point lacks h by transversality to the h passage at V. Thus Γ_R near R+V has a cover by a,c. The common ac arm through V on Γ_X (negative offsets at x₄) forces its center X to equal R+V, whence R=U. Indeed, projecting any sufficiently small common subarc near V to the nearby intersection of its points' unit circles with Γ_R gives a constant point: a strictly intermediate value would see both a and c straddling. Taking successively smaller arcs forces equality by uniqueness of their center. This proves (1).

If Z is high it now has the list of X. Apply [the primary table, §§2–3](neither-five-1-primaries.md) to YZ (the low-list conclusions apply even without proving nonpassage first). Its low primary L lacks k, and must be hac since the two active mates of h at Y are a,c. Its low primary M lacks h. It is approached **cofinally** by the pair of its low switch on Γ_Y. The active pairs avoiding h are ab,bd and possibly cd. The last is impossible at M because M cannot be approached by cd on either side: on negative offsets y₄ is bd or sends, and on positive offsets U+u₄ has c. Indeed x₄ must send on positive offsets since x₃ carries c. Thus U+u₄ must have a letter of cd; near Y its tangent 330° puts it strictly inside the disk of X, so it cannot carry d. This supplies a second true c direction 330° at Y in addition to 270° (the positive x₃ arm). Now bd at the low switch would violate (1), leaving kab.

Consequently at Z the pairs ac,ka,kb are active by the primary table. But on Γ_Z approaching Y with tangent 270° only a,d are possible. The direction excludes h and b by Part 9, while c is confined near Y to the closed disk of X, strictly missing this circle off Y. Since Z has both a,d, the arm must carry both. This activates ad too at Z, contradicting the degree bound at a. This proves the claim.

## 2. Two alternatives

Write K for a slot sending k in the Y row. The following two alternatives exhaust the slots y₃,y₄ on sufficiently small simultaneous generic samples:

| Pattern | negative t: y₃,y₄ | positive t: y₃,y₄ |
|---|---|---|
| I | K, bd | K, ab or bd |
| II | bd, K | bd, K |

The symmetry of Part 9 gives its own alternatives at x₀,x₁, exchanging b,c and h,k.

For negative t the choices follow from Part 9 §4. For positive t, a nonsender at y₄ must be ab or bd: h is precluded by the neighboring y₅, and c by U+u₄ as proved in §1 independently of the order of Z. Likewise a nonsender at y₃ is ab or bd since its neighbor y₂ carries h and its column x₃ contains c. Thus exactly one of the two slots sends. If the position of the sender is not fixed, both Z and M are low switches with pairs containing b. This contradicts the [adjacent low switch test, §1](unequal-five-1-axial.md), using only the local comparison of two low switches there.

In pattern II the activation bd at y₃ for negative offsets implies 270° is absent from I_d at Y, as that direction projects negatively onto the corresponding radii just as the b direction 30° does. Hence x₃ on positive offsets must be ac, so the adjacent-column tests give bd at y₃ then as well.

One extra pin in pattern I: h has a true direction 150° at Y. Indeed on negative offsets y₄=bd and x₄=ac, forcing h at U+u₄ through Y on that side. Together with the h direction 90° from Part 9 and the two c directions 270°,330° this implies every Y slot of bearing t or 180°+t for 0°<t<60° lacks both h and c, so is low throughout those open ranges. This last inference is not asserted for pattern II.