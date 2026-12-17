# Every different-five edge at an exact fork has a high primary

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample, jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md) including the [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) rules. The list is the set of closed labels at a point, the order its size. High means order at least four. Fix a component of the unit graph of high sites with **no four–five edge**. Let Y have order five in it, with active graph consisting exactly of pi,pj,de. Here active means the pair is the exact list on an open arc of the unit circle about Y. Call p the hub.

**Theorem.** For **every** unit neighbor X of Y with a different five-list, neither private passage occurs, and at least one of the two common unit neighbors of Y,X has order five or six. A private passage means support in the letter exclusive to one end on a whole open arc through that end on the circle centered at the other.

This strengthens [high-primary selection at the same fork](five-fork-high-primary.md), using just its Parts 1–8 and the passage results below. It does not exclude the fork or assert that a different five-list must be adjacent to an arbitrary fork. Statements are within this sample; preparation need not retain a prescribed edge.

## 1. Private passages

The private letter at Y is active, so has transverse witnesses excluding its passage. A private passage at X would imply the [repeated row at X](unequal-five-repeated-row.md), whose two low primaries have the same list consisting of two common letters and the private letter of Y. Thus by the [primary table, §2](neither-five-1-primaries.md) the latter is active at Y with both those common letters. It must be p. But [the paired projections, §2](unequal-five-13-paired-projections.md), with the passing center there taken to be our X, make the closed component of that private letter through our Y a singleton. This contradicts the genuine sector of p at Y from [Part 1](five-fork-1-projection.md).

## 2. The lifted leaf edge

Suppose both primaries are low. By the [high-primary selection theorem](five-fork-high-primary.md) Y's private letter must be p. Write k for X's private letter. We use [Part 6](five-fork-6-hub.md) with its hub h renamed p. Put Y=0 and
                   
                   X=e₀,     U=e₆₀,     L=e₁₂₀,
                   Z=e₁₈₀,               V=e₃₀₀,

with e indexed by bearing in degrees. For simultaneous small generic offsets t write yᵣ for the list at e_(60r+t) on Γ_Y; sending means carrying k. Use exactly the orientation of Part 6. We recall the data used from its proof:

* U=pki is double-private. Write τ=±1 for the sign of comparison of the true p directions at Y supplied near a vertical toward U. Their sign toward V is −τ. If V is also double-private the orientation has τ positive.
* The sending samples at y₀ occur cofinally and have offset sign τ. On those samples y₁=pi, y₅ is a hub edge, and y₂ sends. On the opposite whole generic side of sign −τ we have y₂=pj. On this latter side y₀=de by absence of p at X and [Part 2](five-fork-2-triples.md).
* L is high with list pjkde and the edge YL has neither private passage. Thus Z is high too: the private letter i at Y on this edge is a leaf, so [Part 8](five-fork-8-leaf.md) applies, and its primary U is low.

We use full directions at Y (limits of normalized secants in the whole closed support) and true ones (in the component through Y). In particular the vertical τ e₉₀ is a full p direction. Indeed the de activations approaching X give genuine p sectors at one perpendicular, with the limiting vertical fixed by the sign toward U. On an interior radius of a hub activation all full p directions project with the same strict sign; all full directions of the activated leaf have the strictly opposite sign, by Part 1.

## 3. Two compulsory directions on the leaf circle

All p directions have a **strict** common sign toward L. Indeed on the y₂=pj side the strict tests use radii approaching L from offsets of sign −τ. On the sending samples at y₀, the hub edges at y₅ provide tests on the opposite lift, which after reversal approach L from offsets of sign τ. The signs after this reversal agree, fixed by the vertical p direction. Neither perpendicular to L can meet both sets of tests, giving the assertion.

On Γ_L approaching Y along the tangent e₃₀, p is therefore absent. The letter j is absent too: its full projections on e_(120°+t) for the y₂=pj offsets of sign −τ have sign −τ, while e₃₀ projects there with sign τ. At most one of d,e can occur sufficiently close along this tangent, since their full directions project strictly oppositely on a fixed interior de radius. A singleton in d or e cannot face L. Hence i is compulsory on this short arm and has true direction 30° at Y.

Since that direction projects positively toward U, the activations pi at y₁ force τ negative. Thus V is single-private and its list is pij by Part 6. The true direction of i and the same activations exclude e₂₁₀ as a full i direction. On the other Γ_L arm at Y, tangent e₂₁₀, p,i are absent and again at most one of d,e is possible. Therefore **j is compulsory**, giving a true direction of 210° at Y.

## 4. The antipodal witness

We claim that Z retains j. On the cofinal samples with y₀ sending, t is negative and y₂ sends, so y₃ is a nonsender by adjacency. If it is a hub edge cofinally, it must be pj. Indeed the full p direction e₂₇₀ projects negatively toward e_(180°+t) for such t, and so does the i direction e₃₀. Otherwise y₃=de cofinally. The corresponding genuine p sectors at Y use perpendiculars e_(270°+t), not their opposites, since the short full p arc contains 270° and has length below 180°. These, together with the analogous sectors from y₀=de at positive offsets, give true p directions projecting with opposite strict signs toward Z. Hence Z misses p by [nonstraddling](equal-four-1-contacts.md). Being high and of order at least five it then retains j, proving the claim in either case.

At X the [primary table](neither-five-1-primaries.md) gives the active pairs ik from U and ij from V. Consider Γ_X near Y along the tangent e₉₀. The letter p is absent since its short direction arc contains 270°. Only i,j and at most one of d,e are available. Omitting j even at one sufficiently near point on this open arm would leave a short interval with the exact pair of i and one of d,e, since X has all available letters. This would be a third activation at i in the five-list of X, impossible by [ordinary terminality, §3](nonfull-edge-preparation.md). So j occupies this arm through Y.

The arm is strictly farther than one from Z off Y by external tangency. But the true j direction 210° from §3 points strictly toward Z. The union of these j arms through Y contradicts nonstraddling against Z. This rules out the supposed two-low edge, completing the theorem.
