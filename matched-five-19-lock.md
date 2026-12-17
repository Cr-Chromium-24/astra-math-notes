# Three columns before the first middle threshold

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the assumptions of [Part 15](matched-five-15-triangle.md), the three frames of [Part 17](matched-five-17-cycle.md), and [Part 18](matched-five-18-threshold.md). Write ξ* for the minimum of the three middle thresholds, so 0°<ξ*<60°. On 0°<t<ξ* every middle slot in its own frame lacks c. The three frames keep c,d,b and the parity of each index.

## 1. No entry of a sender at the two even nonmiddle slots

The initial record at Y is

                j     0    1    2    3    4    5
                      ab   k   cd    k   ah    k.

Here and in its two rotations the pairs are exact, while k means only compulsory membership of the missing letter at that center. All three records hold on sufficiently short positive generic offsets by Part 17.

If any record fails at a generic offset before ξ*, take the infimum τ of all such failures. Then 0°<τ<ξ*, all three records hold on the generic interval to its left, and failures occur arbitrarily near on the right by local constancy at generic offsets. Use cofinality only at this interior angle.

At Y, the outer y₂ cannot send cofinally: it is low at τ, so sending against cd would give the barred robust kcd of Part 18 §2.

Suppose the inner y₀ sends cofinally. On those samples the adjacent y₅ cannot send. Its site at τ is low and retains k from the initial interval, so these nonsenders are exact pairs. They must be bd since cd is again barred against sending. Thus the limiting list at index 5 is kbd.

At index 0 a low site would give two adjacent low switches with pairs ab and bd sharing b, impossible by the [adjacent-switch argument, §1](unequal-five-1-axial.md) (only the paragraph on two low switches, requiring no axial assumption). If instead high, W=e_τ lacks c by the inner rule, so has a different five-list from Y. The edge YW is in 𝒟 by [Part 2 §1](matched-five-2-two-cycles.md). It has a low primary of list kbd, containing k and not c. Both endpoints are cyclic by Part 2 §2. The [middle return](matched-five-5-middle.md) on this single-private edge requires the nonsending pair at W on Γ_Y to be bd, contrary to the initial ab on a whole generic side. This proves that y₀ cannot send cofinally either.

Consequently, on sufficiently close generic offsets to the right, both even nonmiddle positions are nonsenders at **each** center by the two rotations.

## 2. Column disjointness

Take index 2 in the original coordinates. By Part 18 §1 and the rotations, y₂ includes cd or bd and v₂ includes hb, bd or hk. All lists here use the same generic offset and the three translates are pairwise disjoint. Since y₂ already has d, v₂ has h. Therefore x₂ does not send. Its middle position lacks c, so it includes kb or ka. Thus v₂ must include hb, forcing ka at x₂ and cd at y₂. All six letters have been used, so the three pairs are exact.

Rotating gives the initial records at all even indices. At Y the odd slots y₁,y₃ are left within hk and bk respectively, by their neighbors ab,cd and cd,ah. They must send since a singleton in S(Y) is impossible. Finally y₅, between ah and ab, could fail to send only with cd. This is impossible cofinally at this low slot, by the barred switch with k. Apply the same argument at the other two centers. All three records therefore persist just beyond τ on generic offsets, contradicting the choice of τ.

## 3. The first threshold

Choose the frame attaining ξ* and use its Y names. Immediately before ξ* the outer y₂ has exact cd. Immediately after ξ* the middle y₁ has exact cd on all generic offsets by Part 18 §3. Then y₂ must send, since any nonsender there would need d. This is the forbidden low switch at y₂, including when several thresholds are equal.

The contradiction removes the need for outcome 3 in [the three alternatives](matched-five-alternatives.md): under exactly those assumptions, in the same 𝒟, **outcome 1 or outcome 2 holds**. It does not prohibit such triangles when one of these outcomes holds.
