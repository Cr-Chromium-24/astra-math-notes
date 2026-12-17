# Eliminating the returns at an unmatched endpoint

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Claim and data

In the fixed sample and component 𝒟 of [the deficient frame](five-spanning-deficient-frame.md), assume every matched vertex of 𝒟 has a spanning active path. **Every edge in 𝒟 with a low double-private primary then has two matched ends.** We make no assumption on its other primary or on the number of high sites elsewhere on its rims.

Suppose not. Keep all notation and results of the deficient frame. Recall in degrees

        Y=0,   (X,D,T,Z,M,V)=(e_(60j)) for j=0,…,5,
        S(Y)=ad+R,  S(D)=adk,   S(X)=dk+R,   S(T)=ak+R,  R={r,b,c}.

The active edges at Y are exactly the triangle ad,ar,dr. Both X,T have spanning active paths, with dk active at X and ak at T. Use small generic offsets t and uⱼ=e_(60j+t); y,x,w,g are the respective rows translated from Y,X,T,D. Use true versus full directions as in the frame and the [path tests](five-path-1-projection.md). On positive offsets we have

                   P=x₃=bc,      Q=w₅ in {ab,ac,rb,rc,bc}.

At T, both b,c have full arcs with weakly negative projection toward Y, and a,r have 30° in their arcs. At X, both d,r have 270° in their arcs. The k directions include 90° at X, 210° at T. We consider only cofinal choices of Q, shortening away from all others.

## 2. Without the choice bc

First suppose Q is never bc on the short positive side. Then its member of {b,c} is fixed: the other member occurs on g₅ at X in limiting direction 30° by the [frame table, §3](five-spanning-deficient-frame.md), and the arcs of b,c at X are disjoint by P. Write the fixed member as b.

The choices ab and rb cannot alternate. In fact no point T+u₅ on this sufficiently short positive arm can carry both a,r. Such a point would be high by [the active-pair corollary](prepared-triple-rule.md) near Y. As it is unit from T its order is not four, and by local absence of k its list must then be exactly S(Y). Now T+u₀ near D is a low primary of this point and T. By [the primary table, §2](neither-five-1-primaries.md) its list must have three labels, hence exactly adk. But that requires a switch of the missing d on Γ_T, impossible at an interior position of the positive w₀ arm covered by d. This rules out the common change point required by connectedness of the interval and density of the generic samples. Thus Q is fixed.

If Q=rb, the r arm has true direction 30° at Y. On the negative-offset y₂=ar activations, available cofinally by the frame, this direction projects strictly positively. Thus every full a direction at Y has strictly negative projection on those activating radii by [the one-component comparison, §1](equal-five-edges-1-rules.md). But the full a directions lie in [30°,150°], all projecting strictly positively on u₂ for small negative offsets. This excludes rb.

If Q=ab, a now has true direction 30° at Y. The same ar activations confine all full r directions there to weakly negative projection toward T. By frame §4 this projection is also weakly positive. Only the tangent 210° is possible, as 30° projects positively on the indicated activations. At Y the activated r must be robust with b and c, since it is active with a and d. In particular **both r and b have full direction 210° at Y**. Neither can have a true direction at X projecting strictly positively toward Y: this would confine the corresponding full directions at Y to nonnegative projection toward X.

However the return g₅ gives c at X in direction 30°. Hence at the P=bc activations near Y the b arc at X projects strictly positively, and in the limit it lies in [90°,270°]. The endpoint 90° fails on those positive-offset activations. So b cannot be nonmiddle in a spanning path, since a genuine sector would give the forbidden strict true direction toward Y.

At X the path is therefore d-k-b-c-r or k-d-b-c-r: the edges dk,bc are present and b is the middle. Here is the missing true direction for r. Its arc I_r contains 270°. In the first order it meets I_k by robustness (k has the two active partners d,b), at a point strictly between 90° and 270°: I_k contains 90°, misses 270° and lies in [30°,210°] by the dk activations near D and the sign of 90°. Shortness of I_r excludes 90°; a point of [30°,90°) would be reachable on the shorter side from 270°, so we must also use that I_r misses I_c containing 30°. Thus a meeting before 90° is impossible. The interval in I_r from this meeting to 270° misses I_c and crosses from I_k to I_d. Since I_k is disjoint from both I_d and I_b, a nonempty open gap there allows just r.

In the second order I_r meets I_b by robustness, at a point strictly between 90° and 270° since I_b misses I_d containing 270°. Again take the interval in I_r from the meeting to 270°. It misses I_c, and I_d is disjoint from both I_b and I_k. There is again a gap allowing just r. In each order a compact subinterval of the gap supplies a genuine r sector pointing strictly toward Y, the contradiction. This finishes all cases without bc.

## 3. With bc cofinal

Both b,c at T have full arcs with weakly negative projection toward Y. If Q=bc cofinally, one fixed member on a subsequence must have strictly positive projection on the approaching u₅ radii. Its arc must be the singleton 30° (the opposite tangent 210° projects negatively on these radii). Name that member b. Then it is the middle of an exact spanning path at T; every nonmiddle position would have a genuine sector. It cannot be active with a or r since both arcs contain 30°. Hence its other active neighbor besides c must be k. Using ak as well and excluding ar by the cofinal y₂=ar near T, the path is a-k-b-c-r.

Thus Q is bc or rc. By the frame, Q=bc alone is impossible, so both choices occur cofinally. By its table y₅(+) is ad throughout, and g₅(+) supplies **both b,r in direction 30° at X**, not necessarily on whole arms.

On the opposite side g₅(−) approaches X in direction 210° and requires a member of R. Only c is possible by shortness. Thus I_c at X contains 210°. Also I_b lies in the closed right half-circle by its direction 30° and the P activations. At X the arc I_d lies in [210°,390°] by the dk activations near D and the direction 270° of d.

We claim x₁(+) is bc. It avoids ad by y₁, so is an exact nonsending active pair at X. It cannot use r, since 270° and 30° in I_r project oppositely on u₁. Of k,b,c the first two project positively via 90°,30°, excluding kb. Nor is kc active: together with dk,bc it would leave only the ends d,b to connect the fifth label r to the path, but r shares 270° with d and 30° with b. This proves the claim.

## 4. The site V

If V is high, it omits c. Indeed w₅(+) supplies a c arm on Γ_T through to Y, strictly outside the disk of V off Y by antipodality. Yet P gives c at Y in true direction 270°, strictly toward V. Thus V retains all other labels. Consider V+u₁ at positive offsets approaching X in direction 150°. At X this direction is unavailable for b,d by the arcs in §3, and for r by shortness and its 30°,270° directions. The list also misses c by the unit column with x₁=bc. This leaves just k against V, impossible.

Thus V is low. On negative offsets y₀ contains dr and y₂ contains ar. Indeed each contains the first displayed letter by the frame and another among R. An exact pair must use r by the active triangle at Y, while the only triple missing r would contain bc, barred in low lists near X and T by activation at both. Now y₅(−) must send k: otherwise it avoids dr by adjacency to y₀, contains a by the adk cover, and cannot be a pair at Y. The remaining triple abc violates the opposite union bound with y₂.

Therefore V is a deficient switch adk on Γ_Y, with the positive side ad. Apply [the deficient frame](five-spanning-deficient-frame.md) afresh with this D′=V. One flank is X, so the other, M, is matched of order five and omits d by the deficient switch argument. Both edges again lie in this same 𝒟 by the double-private primary. The rotation taking the old angular origin to 240° gives X′=M and T′=X, with a,d interchanged; r is unchanged as the third vertex of the active triangle. In particular the pair of remaining letters is still bc. But the new positive return Q′ at T′ is the old P at X, constantly bc, ruled out by frame §4. This completes the contradiction and proves the claim.

Together with [the single-private test, §3](five-spanning-triple-arm.md), this shows that **every edge of 𝒟 having at least one low primary has two spanning ends**, under the stated assumption on its matched vertices. Indeed a single-private low primary first gives one matched end by [deficiency, §4](neither-five-2-deficiency.md), and the test gives the other. The argument does not assert that a low primary exists, nor that either endpoint of an arbitrary two-high-primary edge is matched.