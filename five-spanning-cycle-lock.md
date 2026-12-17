# A mixed edge forces a mixed double somewhere in the retained component

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Claim and first change

In the [joint terminal sample](witnessed-triple-preparation.md), with the [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) assumptions, take a high unit component with no four–five edges. Fix any component 𝒟 of the retained edges joining different five-lists with neither private passage. Suppose every matched vertex of 𝒟 has a spanning active path, possibly closed to a cycle. Call an edge mixed if one common unit neighbor is low and one high.

**Claim.** If 𝒟 has a mixed edge, it has a mixed edge whose low primary carries **both** private letters. These edges need not be the same.

Assume otherwise. Use [cyclic ownership](five-spanning-single-cycle.md) and [the middle threshold](five-spanning-cycle-threshold.md), including all their frame conventions. The three directed edges Y→X→V→Y of the resulting triangle lie in this same 𝒟. We adapt [the three-column argument](matched-five-19-lock.md), without assuming the active graphs are cycles. Let ξ* be the least of the three middle thresholds. It lies strictly between 0° and 60°. On 0°<t<ξ* every middle position in its own frame lacks D.

The required initial record at Y is

                 j     0    1    2    3    4    5
                       ef   k   CD    k   eh    k.

The pairs are exact, k means just compulsory membership of the missing letter, and we require the rotated records in the other two frames too. They hold at simultaneous generic samples on a sufficiently short positive interval. If any of these records fails at a generic offset before ξ*, let τ be the infimum of all such failures. Then 0°<τ<ξ*, with all three records on the generic interval to its left and failures cofinal from the right by local constancy at generic samples.

At Y, y₂ cannot send cofinally from the right: the site is low and this would give the forbidden switch between CD and sending by [the threshold proof, §2](five-spanning-cycle-threshold.md).

Suppose y₀ sends cofinally from the right. On those samples y₅ is a nonsender. Its site at τ is low and retains k from the left. The outer menu and the same forbidden switch give y₅=fC on these samples sufficiently near τ, so the limiting list there is kfC. At index 0 a low W=e_τ would now give adjacent low switches sharing f in their pairs ef,fC. This violates the [adjacent switch test, §1](unequal-five-1-axial.md), using only the comparison of two low switches.

If instead high, W lacks D by the inner rule so has list efChk. The edge YW belongs to 𝒟, since D is active at Y and k cannot pass at W against the exact ef side. The primary of list kfC is single-private, owned by W. The other primary carries k by the initial sending at y₁. It cannot be low by [the two-low comparison, §1](five-spanning-double-reuse.md), as it would have to be disjoint from kfC. Thus YW itself is mixed. Apply [cyclic ownership, §2](five-spanning-single-cycle.md) to this edge in its own frame, reflecting to make the kfC primary the upper one. On Γ_Y at W the two short generic sides then have exact lists fC and k. Neither permits the original ef side. The comparison uses the intersection of finitely many dense open generic sets; it does not require genericity at W itself.

Thus y₀ cannot send cofinally either. The same applies at each rotated center. On sufficiently close generic offsets to the right of τ both even nonmiddle slots at each center are nonsenders.

## 2. The three columns

Consider index 2 in the original coordinates, writing y₂,x₂,v₂ for the three lists at translates by u₂ from Y,X,V. These are pairwise disjoint by transversality on generic samples. This is an outer slot at Y, a middle slot at X, and an inner slot at V. By the threshold table and the successive letter substitutions,

                   y₂ : CD or fC,       v₂ : hf, fC or hk.

Since C is already used at y₂, v₂ contains h. Thus x₂ is a nonsender. It lacks D and therefore must be kf or ke by the middle menu in its own frame. The former would leave neither option for the mate of h at v₂. Hence x₂=ke, v₂=hf, y₂=CD.

Rotating proves the initial records at all even indices. The odd y₁ between ef and CD and y₃ between CD and eh must send, since each has only one central label left. Between eh and ef the only possible nonsender at y₅ is CD, again impossible cofinally with sending at the low outer position. Apply this in the other two frames as well. Thus the three records persist just beyond τ on generic samples, contradicting the choice of τ.

## 3. At the least threshold

Choose any frame attaining ξ* and use its Y notation. Immediately before ξ* the outer y₂ is exactly CD generically. Immediately after ξ* the middle y₁ is exactly CD generically, forcing y₂ to send since every nonsender there requires C. This gives the forbidden low switch at y₂, even when several thresholds coincide. The contradiction proves the claim.

This is a same-component implication. It does not ban mixed single-private edges in the presence of a mixed double, or rule out double-private primaries.