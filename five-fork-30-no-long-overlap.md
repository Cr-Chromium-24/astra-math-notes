# A displaced column excludes all spans strictly above 60°

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [Part 29](five-fork-29-equal-lengths.md) in its longer alternative, with all the same assumptions. In particular I=(90°,90°+w) is the open separate-edge span at Y=0 and its closure is the full p arc P. Write δ=w−60°. Use the same cyclic order R,U,L,Z,M,V of the six positions uᵣ(t)=e_(60r+t), and the statuses K,H,D. Thus D means the exact pair de and K means the presence of k, not necessarily a singleton.

**Theorem.** The longer alternative requires w=60°.

## 1. The column

Here is the local test we will use. At one fixed phase let A be a position retaining d,e, and B an adjacent position of list kde, with a perpendicular to B in I. Write B=A+uⱼ at that phase. Then the slot uⱼ cannot have K at simultaneous generic offsets arbitrarily near the phase.

Indeed near B the closed d and e supports are on opposite closed radial sides of Γ_Y. This follows from [Part 9 §1](five-fork-9-open-span.md), using their true directions at Y projecting with strictly opposite signs on B and [nonstraddling](equal-four-1-contacts.md). The displaced position A+uⱼ(t), with A fixed, approaches B transversely to Γ_Y and so cannot retain both d and e. It cannot be a singleton in either letter against A. Thus it needs k, excluding k from uⱼ(t) by [column disjointness](five-fork-4-repeated.md). The comparison is generic and transverse; only the limiting list of A, not its nearby slots, is assumed.

## 2. A proper overlap

Suppose 0<δ<60°. On 0<t<δ the positions R,U and also Z,M each form adjacent pairs with perpendiculars in I. Each pair has opposite constant generic statuses D,K by [Part 10](five-fork-10-overlap.md). In the orientation of Part 29 we have
                   
                  δ<t<60° : * H K D K H,
                 δ−60°<t<0 : H * H K D K,

the second by shifting indices.

If Z has D on the overlap, then at t=0 the site M is a switch with list kde: it is low by [Part 24](five-fork-24-away-tie.md) since its perpendicular 150° is interior. But M=Z+u₅ at 0 and u₅ has K on negative offsets, contradicting §1.

Thus Z has K and M has D on the overlap. At t=δ the site Z is now a switch with list kde, again low and interior. But Z=M+u₂ at that phase and u₂ has K just above δ. This is the same contradiction.

## 3. The endpoint 120°

If δ=60°, the R,U pair has opposite constant generic statuses throughout 0<t<60°, again by Part 10. At t=0 the site U is interior and low. For small negative offsets the statuses at U,L are precisely those of R,U just below 60°. Thus U has list kde.

If R has D on the positive interval, then U=R+u₂ at phase zero while u₂ sends on negative offsets. Otherwise R sends there, and L retains d,e by its negative side, with U=L+u₀ at zero. Both alternatives violate §1. This proves the theorem.
