# Disjoint primary lists: the component is not closed under this form

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** Condition (D) of [Part 15](five-path-15-middle.md) is impossible. In a component 𝒟 there containing an edge, some edge fails to have disjoint low primary lists or some endpoint fails to have a spanning active path.

Use [Part 14](five-path-14-disjoint.md) and [Part 16](five-path-16-first.md). This finishes the moving-column argument as in the earlier [two-sign](matched-five-13-D-signs.md) and [full-site](matched-five-14-D-end.md) tests, here without requiring all matched vertices cyclic or a triangle-free assumption.

## 1. The opposite-sign case

Suppose (D). By exchange we can take s positive and r negative in this case. At the first upper cross phase ξ there is a high middle site by Part 16: both left-sender options at two low sites violate its sign test. Any high site retains.

If T is high, A′=B′=ξ by Part 15. The opposite X middle site lacks k, since the exchanged sign −sη is negative. Thus the lower column is ordinary near ξ and at every earlier phase by the threshold B′. Its x₄ starts nonsending with cd and cannot change since the opposite of this high T has no high phase. It would have to be a common nonsender past A′, impossible since that requires P′.

Therefore W retains and T is low. As there is no earlier high W, its initial sending status lasts to the left of ξ; hence W is full. And T sends on the left by Part 16. Thus R is a nonsender on the left with P; P cannot pass there against W. Since R is low and any nonsender there contains P, this makes R a switch and by [Part 14 §6](five-path-14-disjoint.md) gives the left pair PC. Here PC=bd. But R′ also is a nonsender on the left, requiring P′=d, impossible by column disjointness.

This proof did not use the signs of any further edge. Thus this case is excluded on every edge of the same 𝒟.

## 2. Both signs negative

Now the upper W starts with ab. If there is an ordinary change here before the first upper cross it requires high W. If nonretaining, [Part 15 §4](five-path-15-middle.md) would give a new edge of the same 𝒟 with opposite signs. Thus this W retains. If no earlier change, W is nonsending on the left at the first cross. It cannot be low: high T would require it to send, and low T would require T to send with η≠−r, impossible by Part 16. Hence again W has a retaining phase.

Exchange gives a retaining phase for the lower X slot. We have A=B and A′=B′. At the first center's retaining phase the opposite Y middle site lacks h; at the second center's retaining phase the opposite X middle site lacks k. Call the later of the two phases ξ, allowing a tie. No cross column occurs before ξ, and at least one column stays ordinary on a neighborhood of ξ by the omission opposite a retaining site at that phase. Its first cross therefore comes later than ξ. But at any such first cross both middle sites are low and must send on the left, since the common nonsender thresholds A,A′ have passed. This violates Part 16.

## 3. The positive signs

The upper W starts sending. It cannot change before the first upper cross. A change at nonretaining high W would give opposite signs by Part 15 §4, and one at retaining W would require a common nonsender past A. The lower X slot likewise sends on the left at the first lower cross.

At each of these first phases a high retaining site is necessary by Part 16: in the upper column W sends with η=s and in the lower the exchanged rule applies. Each center can supply only one such site by Part 15. Thus each supplies one, and both first phases, being at least B and B′ and one or the other of these values, are equal:

                        A=B=A′=B′=ξ,      0°<ξ<60°.

The retaining Y site cannot be lower, or its opposite would lack h contrary to the simultaneous cross limits. The retaining X site likewise cannot be upper. Thus the upper Y and lower X sites retain and both are full by their left senders. Their opposites are low and send on the left by Part 16.

At generic phases later than ξ both columns are cross. Indeed an ordinary column then requires both senders. A common limit of such samples and cross samples in that open interval would have two low sites, contrary to the both-sending comparison in Part 16 §1, which requires only cofinal samples. Use connectedness and the known terminal cross status.

## 4. The locked core

Write Rⱼ=Y+uⱼ(ξ), Tⱼ=X+uⱼ(ξ) and W=R₁. The full W bars b,d at R₄ by Part 15. Hence R₄ has khc: k on the left and hc on the right. Likewise T₁ has hkb.

The core R₀ has a on the left by y₁ sending. As before the full W forces a switch there, so R₀=kac and the left y₀ pair is ac. Exchange gives x₃=bd on the left. Since y₃ is nonsending on the left by y₄ sending, it must be ac by disjointness from bd. It cannot send cofinally on the right: this would give adjacent low switches R₃,R₄ whose pairs ac,hc share c, contrary to [the switch comparison, §1](unequal-five-1-axial.md). Thus on the right y₃ is ab since y₄ is hc. In particular a passes through R₃ on Γ_Y, excluding a at R₂.

If R₂ is high, it is a different five-list from Y. The edge YR₂ belongs to 𝒟 because both private passages are barred by the transverse full primary W. But (D) requires low primaries on every such edge. So R₂ is low.

On the left y₂ avoids k by y₁ and a,c by y₃. Its active pair is bd or hd. On the right it avoids a,b by y₃ and h by y₁; cd is not active at Y. Hence it sends k. Thus R₂ has k with bd or hd.

## 5. Four active neighbors

At each of R₀,R₂, on Γ_W, each member of the indicated central pair other than k must be omitted arbitrarily close by its transverse witness Y. No singleton is possible against the full W. Thus W activates k with each member of those pairs, giving a,c,d as active neighbors. Similarly T₁=hkb with k,b witnessed transversely by X gives the further activation hk on Γ_W. This violates the [ordinary robust-degree bound, §3](nonfull-edge-preparation.md): k needs two robust neighbors among the other five letters besides its active neighbors.

This proves the theorem about the component. A single edge with two spanning paths and disjoint low primary lists has not been excluded in isolation.