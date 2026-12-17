# Displaced returns exclude the middle mixed row of two spanning paths

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use precisely the setting and notation of [Part 6](five-path-6-middle-signs.md). Thus Y=0:12345, X=e₀:1345k, U=e₆₀:k34 and V=e₃₀₀:k23. At Y the active graph is exactly the indicated path in numerical order. At X it contains a spanning path. The signs of Part 6 satisfy λ=β.

**Theorem.** This configuration is impossible.

By Part 6 on offsets of sign β we have y₀ sending, y₁=34, y₂=12 and y₅=23. On offsets of sign −β we have y₀ equal to 34 or 45. On both sides use simultaneous generic samples, in particular disjoint columns with the translates by U,V. The [complementary covers](equal-four-1-contacts.md) on Γ_U and Γ_V use 125 and 145 respectively. The arcs of full directions at Y below use the normalization of Part 6, namely multiplication by ε. Direction statements in the physical plane will display any needed sign explicitly.

## 1. The case ε=−β

On offsets of sign β we have x₃=14 or 15. Also y₄ must be 45. Indeed it is disjoint from y₅=23, so its only other option is to send. Then y₃ is a nonsender disjoint from y₂=12, thus contains 4. This is impossible if x₃=14 by the column, or if x₃=15 by the complementary cover at V+u₃, which must avoid the letters of both slots.

Consequently at Y the normalized arc I₅ has weakly negative projections toward U. This follows by the activating 45 slots y₄ opposite U and the normalized positive 4 sign there toward U. In particular I₅ misses the normalized direction 90°. Since X+u₃ on these offsets tends to Y along that normalized direction, we must have x₃=14. Thus both I₁ and I₄ contain 90°. We also have 270° in I₂, by the other side of x₃, which sends 2.

We now obtain true directions of 1 and 5 at Y both strictly in the normalized **left** half-plane. Recall the ranges
                   
        I₁ ⊂ [30°,210°],    I₂ ⊂ [210°,390°],    I₃ ⊂ [150°,210°],
        I₄ ⊂ [−30°,90°],    I₅ ⊂ [150°,330°].

Use [Part 1 §3](five-path-1-projection.md), in particular the intersections from the robust pairs 13,35,25. Between 90° and a meeting of I₁ with I₃ there is an open subinterval within I₁ missing the other four arcs: I₂ is disjoint from I₁, and I₄ containing 90° is disjoint from I₃∪I₅. Thus there is a genuine 1 sector in (90°,210°).

Take a meeting of I₅ with I₃ in [150°,210°] and one with I₂ in [210°,330°]. The interval between them is in I₅, of length below 180°, and misses I₄. Its first meeting with I₂ occurs no later than 270°, since 270° is in I₂. Before this first meeting there is a nonempty open gap between I₃∪I₁ and I₂ since these two closed sets are disjoint. This gives a genuine 5 sector in (150°,270°).

Thus 1 and 5 at Y have the same strict true sign toward X. By [radial comparison](equal-four-1-contacts.md) near X both are confined to the same closed side of Γ_Y. But Γ_U near X is covered by 1,5 since its other covering letter 2 is absent there. It crosses Γ_Y transversely at X, a contradiction.

## 2. The case ε=β

Use offsets of sign −β. We have x₂=x₄=k3 by Part 6 §2. Thus x₁ and x₅ send 2, since a nonsender would have to be disjoint from k3 by adjacency and meet it by opposition. Consequently x₀ is a nonsender. We must have
                   
                   y₀=45,    x₀=k3,    1 at V+u₀.

Indeed y₀=34 would leave just 15 for x₀ since the only k edges there are k3,k4, violating the complementary cover at V+u₀. With y₀=45, the alternative 13 at x₀ is forbidden in the same way, and the indicated 1 is compulsory. Put B=X+V. In particular B retains 1.

The true sign of 5 at Y toward X is −β: by Part 1 there is a genuine 5 sector, and at the approaching y₀=45 radii the sign of 5 is opposite that of 4, which is β. Thus near X the closed 5 support is confined to the side of Γ_Y corresponding to sign −β toward Y from X.

Suppose first β positive. At X use actual directions. The full k arc lies in [30°,150°] by its signs toward U,V, and includes 90° by the y₀ sending arm. On the approaching x₀=k3 activations at negative offsets, that direction has strictly negative projection. Hence the full k arc is in [90°,150°] by the limit. The full 5 arc lies in the closed right half-plane by its radial restriction, and contains 270° by y₀=45 on negative offsets. But k is robust with 5 at X: it needs two robust neighbors by [ordinary preparation §3](nonfull-edge-preparation.md) and k3,k4 are active. Thus these two direction arcs must meet. Their only possible meeting is at 90°, impossible in the short 5 arc already containing its antipode.

Finally suppose β negative. For offsets of sign −β, the return U+u₅ to X has limiting direction −βe₃₀. It must contain 1. Indeed 2 is barred by the column with x₅ sending, and 5 is barred by its radial restriction, since the tangent projects toward Y from X with sign β. For offsets of sign β, the return V+u₁ to X has limiting direction βe₁₅₀, likewise projecting toward Y with sign β. It too must contain 1: the letter 4 is barred by the column with y₁=34, and 5 again by its radial restriction. Both arms belong to 1 through X by closure.

The first arm is on Γ_U and strictly farther than one from B off X since U and B are antipodal about X. The second arm has tangent −e₁₅₀ strictly toward B from X, hence has points strictly nearer than one to B. This violates nonstraddling against B in 1, completing the proof.

## 3. A component consequence, conditional on this mixed pattern

In the [passage-free graph setting](matched-five-noncycle.md) with the stronger [joint preparation](witnessed-triple-preparation.md), suppose an edge has Y exactly an active five-vertex path and primary lists kab and kha as in [Part 4](five-path-4-mixed-hub.md), where k is absent from Y. Part 4 forces the middle case, and [Part 5](five-path-5-common-arc.md) forces X matched. The exclusion just proved rules out a spanning active path at X. The [robust pentagon classification](five-cut-hamiltonian.md) and the exact-fork exclusion (ending in [Part 31](five-fork-31-sixty.md)) leave X with either two disjoint edges and an isolate or a three-edge path and an isolate. In particular the matching with an isolate is at the other end of this same edge. This does not force such primary lists to occur, nor treat a single-private primary containing Y's private letter instead.
