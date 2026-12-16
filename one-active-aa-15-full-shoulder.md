# Repeated low singles: a full shoulder and three K sites

Under [Part 1](one-active-aa-1-partners.md) suppose m does not pass through X on Γ_Y. We extend [Part 14](one-active-aa-14-equal-omissions.md) to show that **S(C)=K is impossible even with a full shoulder**.

## 1. Punctured windows

Assume C=K and reflect so A is full. Work with the three odd sites Dᵢ among A,Y,B and the antipodal even sites Eᵢ among V,C,U as in Part 14. Use the same rotated sites Dᵢ(t),Eᵢ(t) on Γ_X and omissions aᵢ in the even slots, allowing 0 for a triple. In particular U and C are low unit neighbors of both X,A, so all three exact K pairs occur cofinally at each on Γ_X and each is a robust K.

Use the two punctured sides at zero separately, in a window so small that each even list is contained in K. A pure gate at Dᵢ(t) means a pair R⊂L, no longer required to be the same pair at all pure occurrences of this gate. Indeed a generic odd slot without a K member must be such a pair: an L triple arc is impossible by [Part 1 §2](one-active-aa-1-partners.md) at the shoulders, or by the list near Y. If a K member h occurs, the two other omissions must be h.

For every choice of gate i and missing L letter ν, there is a fixed witness at X in ν that is transverse to the rotated axis Dᵢ(s),Eᵢ(s) at every sufficiently small **nonzero** s. If the witness lies on the original axis, it is still transverse on either punctured side, and on each such side the tangent sign stays fixed. We use [the translated gates of Part 10 §1](one-active-aa-10-fixed-shoulder.md) there. In particular:

* A fixed pure pair R over an interval forces the opposite aᵢ fixed and nonzero. Otherwise the low shift or a triple interval gives a robust K and makes the omitted ν pass through X against the transverse witness.
* If an even slot has a fixed nonzero omission h over an interval, both neighboring odd sites are low throughout that interval. Indeed the two through letters K∖{h} are absent there. A high site would have to be four with list hL. But its two low primaries with X, both within K, would have to be identical single-outsider triples by the classification of Part 1 §1. This requires retaining two K members at that four-site, not one.
* Consequently, on intervals where such a neighboring even pair stays fixed, a pure gate cannot change to a different pure pair at a common phase: the low shift would give a robust L. And if aᵢ=aⱼ=h for i≠j, each of Dᵢ,Dⱼ is fixed on this interval. Indeed for Dᵢ a change or triple interval at this low slot gives a robust triple, necessarily hR for some L pair R, as only h among K can occur. Its opposite K∖{h} gate gives the remaining L letter through X, impossible. Likewise for Dⱼ.

## 2. Two fixed omissions per side

We prove that on each sufficiently short punctured side at least two omissions are fixed. We also record the pure gates when exactly two are fixed.

If all three omissions differ at some sample, the three gates are pure and all three omissions nonzero. Take a maximal interval of this omission word on the side. The pure pairs are individually fixed throughout by §1. At an interior end at least two omissions must vary. Otherwise if only aᵢ varies, Dᵢ stays low with only pure choices since the two distinct neighboring omissions persist. Thus the pure pair stays fixed and aᵢ could not vary. An interval with two interior ends would therefore have some aᵢ varying at both ends. This gives robust K at both even endpoints by the low shift, so the same pure gate inside supplies two true arms of its omitted L letter at X, with opposite strict comparisons to its fixed witness. This is impossible. Hence if such words are cofinal a whole shortened side has one fixed word.

Suppose aᵢ=aⱼ=h with the remaining omission different. Here h≠0 since a triple cannot face a pure pair from L. On a maximal interval of this equal pair of omissions, gates i,j stay fixed and pure by §1. At an interior end both omissions must vary. If only aᵢ varies, the persisting aⱼ keeps Dᵢ low. It must vary too since a pure gate cannot persist through such an end. Thus the odd position becomes a robust hR by the low shift, with R the interval's pure pair there, while the opposite even position becomes robust K. The two gates on the initial interval supply opposite true rays at X in the same omitted L letter, impossible. This proves simultaneous variation. Two interior ends are now impossible by the same comparison as for three distinct omissions. Thus a cofinal occurrence on this side gives a shortened whole side with the same two fixed equal omissions and their fixed pure gates, by passing to a fixed pair of indices and value.

It remains to consider a side where the three omissions always agree, say on h. Again h≠0. On any interval with h fixed the odd choices are fixed by §1. If one is pure, no two ends can be interior to the side since that omission changes at both ends. So cofinal occurrences with a pure choice again give a fixed shortened side.

Otherwise shorten so every odd slot carries h. Then h∈P because Y is four. At an interior change of h all three even sites have actual list K; the rotated Y has both P letters and an L letter. It cannot be low by the adjacent low triple rule, hence it has Y's four-list. At this parameter the rotated argument of [Part 14 §1](one-active-aa-14-equal-omissions.md) forces the opposite omission k cofinally: near X its circle requires an outsider, and m cannot pass through against the transverse witness. This contradicts h∈P throughout. This completes the proof of the two fixed omissions. In particular, if just two are fixed they agree and both their opposite gates are fixed pure pairs.

## 3. The forced two sides

Return to α,β,γ for the omissions at U,V,C respectively. Since α and γ each have all three K letters cofinal by the transverse full witnesses, each must vary on at least one side. Therefore one varies on each, and β is fixed on each side. Its two values are precisely the two members of P by cofinality of the two k pairs at V. On both sides x₁, its opposite, is a fixed pure pair in L. The pairs differ by [Part 10](one-active-aa-10-fixed-shoulder.md).

The positive choice must be Q. Otherwise write it mq with Q=qg. Opposite x₄ omitting a member p of P, it leaves only pg in the tangent sectors. By the [mixed binary test, §1](one-active-bb-1-shoulders.md) one of the true p rays at X has direction 150+t or 330+t. For positive t sufficiently small both have equal strict signs on e₁₂₀ and e₂₄₀, contrary to Part 1 §3 since k is cofinal in y₀.

Write the negative choice x₁=mq with Q=qg and the corresponding omission β=h, P=hi. The same mixed binary test gives exact hg cofinally in x₃, and true h,g rays at X on opposite tangents. At zero the gate x₁=mq on the negative side supplies a true g ray at X of bearing 330 via V. Hence the true h ray for negative t has direction 150+t: g cannot point left as well against Y.

The cofinal x₃=hg requires α=β=h. It occurs on the negative side, since β=i on the positive. Thus α=h is fixed on the negative side: if instead α varied, §2 would make x₃ opposite the fixed γ a pure gate there. Therefore γ varies on the negative side; on the positive side it is fixed and x₃=Q. This pure gate supplies a true m ray through X of bearing 270 via C.

## 4. The missing robust neighbors

Write D(l) for all limiting support directions in letter l at X. At the Q activations near Y the true g ray 330 forces D(q) into the closed left semicircle. At the mq activations near A the true m ray 270 forces D(q) to have nonnegative projection on e₆₀. Thus

                        D(q)⊆[90,150].

But a true h ray 150+t for small negative t has positive projection toward U and negative toward C. All K pairs activate cofinally at both positions. Hence both D(i),D(k) have nonpositive projection on e₁₂₀ and nonnegative on e₀, giving

                        D(i),D(k)⊆[270,390]

with angles taken cyclically. Thus q shares no direction with i or k, so neither link is robust at X. Since qg,qm are active, q has at most the one robust neighbor h, contrary to its required degree.

This excludes the full-shoulder case with C=K.