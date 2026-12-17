# The mixed primary at the middle of a path: aligning the signs

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the [setting of Part 4](five-path-4-mixed-hub.md) in one jointly terminal sample. In a high component without four–five edges take a unit edge of different five-lists with neither private passage. In this part suppose the active graph at Y is **exactly** the path 12,23,34,45 and that the active graph at X contains a spanning path, possibly closed to a five-cycle. A pair is active at a center when it is the exact list on some open arc of that center's unit circle. Take the middle case remaining in Part 4:
                   
              Y=0:12345,   X=e₀:1345k,
              U=e₆₀:k34,   V=e₃₀₀:k23.

Bearings are in degrees. Keep uᵣ=e_(60r+t), yᵣ=S(uᵣ), xᵣ=S(X+uᵣ) at simultaneous generic small nonzero offsets t. In particular we use the translates by U and V too. As in [the row conventions](five-fork-4-repeated.md) generic lists are low and locally constant on the arcs, adjacent slots and columns at unit translates have disjoint lists, and the union of central labels at opposite slots of one row has size at most three. The senders at Y carry k and those at X carry 2.

## 1. Forcing a side at X

Use [Part 1](five-path-1-projection.md) and [Part 2](five-path-2-triples.md) at each row center. Nonsenders are exact active pairs. All nearby punctured lists are independent in the respective specified spanning path, and also avoid any further active pair by the [active-pair corollary](prepared-triple-rule.md). Write Iᵢ(Y), Iᵢ(X) for the short closed arcs containing the full directions of the specified letters there. Each has length below 180°. At any interior activation radius the two arcs of that pair have strict opposite signs of projection toward it. A genuine sector supplies true directions in the component through the center.

By the [primary table](neither-five-1-primaries.md), X activates k3 and k4 cofinally at U, and k3 cofinally at V. At Y the pairs 34 and 23 are activated cofinally at U,V respectively. Also the two low primary lists are robust triples, so throughout Γ_V there is [complementary coverage](equal-four-1-contacts.md) by 1,4,5 and throughout Γ_U by 1,2,5.

Near X on Γ_Y the only generic nonsenders are 34 and 45. Both sender and nonsender occur cofinally: nonpassage gives the latter, and a 4 passage would contradict the transverse witnesses of 4 from k4 at X. Every point sufficiently near X on Γ_Y therefore carries k or 4 by density, but off X not both, since k4 is active at X. Thus the two short punctured sides have opposite fixed statuses. For a sign λ we have
                   
             sign(t)=λ: y₀ sends,     sign(t)=−λ: y₀ is 34 or 45.

This gives true directions λe₉₀ of k and −λe₉₀ of 4 at X. The signs of k at X toward U,V are λ,−λ, respectively. Thus on offsets of sign λ both y₁ and y₅ lack k by [radial comparison](equal-four-1-contacts.md): near U the moving position is exterior to Γ_X for t positive, interior for t negative, and at V the sides reverse. By the primary lists
                   
             sign(t)=λ: y₁=34,     y₅=23.

The slot x₂ is always k3 or k4: there are no 2 points there and 34 is not active at X since this would give a triangle with k. Thus y₂ is a nonsender, necessarily 12 when y₁=34.

## 2. Two signs at Y

Let ε be the sign of a fixed genuine 4 ray toward U and −β the sign of a fixed genuine 2 ray toward V, choosing nonperpendicular rays by Part 1. Thus the full arcs at Y have weak signs
                   
              U: 4 of sign ε, 3 of sign −ε;
              V: 2 of sign −β, 3 of sign β, 1 of sign β.

Indeed the first four are limits of the activation tests, and the last follows from y₂=12 cofinally on the lift opposite V. Similarly the full arcs at X have weak signs
                   
              U: k of sign λ, 3 and 4 of sign −λ;
              V: k of sign −λ, 3 of sign λ.

Here and below the directions toward U,V from X are e₁₂₀,e₂₄₀.

Each activation of 12 at y₂ gives at Y a genuine 4 direction on the perpendicular line of bearing 30°+t, by [active-pair deletion](active-pair-deletion.md) or Part 1. The weak sign toward U selects the lift εe_(30°+t). Thus the true sign of 4 at Y toward X is ε too, and the cofinal nonsenders y₀ show this weak sign on all of I₄(Y). By radial comparison, I₄(X) has weak sign ε toward Y as well.

For small generic offsets we have
                   
               x₂=k4 ⇒ sign(t)=ε,      sign(t)=−β ⇒ x₄=k3.

Indeed X+u₂ tends to U inside the disk of Y for t positive and outside for t negative; 4 has the side restriction from ε. At X+u₄ the sides reverse. When sign(t)=−β, the side restriction of 2 from its sign −β at Y excludes 2 there, leaving k3 compulsory.

For clarity the following localization uses the arcs at Y, multiplying all unit directions there by ε before writing angle ranges. The preceding weak signs give
                   
              I₄ ⊂ [−30°,90°];
              ε=β:  I₃ ⊂ [210°,330°], I₂ ⊂ [30°,210°], I₁ ⊂ [210°,390°];
              ε=−β: I₃ ⊂ [150°,210°], I₂ ⊂ [210°,390°], I₁ ⊂ [30°,210°].

The position X+u₃ tends to Y with actual direction −sign(t)e₉₀. Its list therefore satisfies
                   
             sign(t)=−β: x₃ sends;
             sign(t)= β: x₃ is 13,15 or 35 if ε=β, and 14 or 15 if ε=−β.

In the first row only 2,4,5 are possible when ε=β and only 2,5 otherwise. Without 2 one cannot use 45 together near Y or a singleton facing X. In the second row the direction ranges exclude 2 and give the indicated options after removing 45.

## 3. Alignment

**Claim.** λ=β.

Suppose λ=−β. Use offsets of sign λ, with y₀ sending, y₁=34 and y₅=23. The slot x₁ must send 2: otherwise it is an active pair avoiding 34 by its column and with the only k edges k3,k4, thus 15. But V+u₁ must have a letter of 145 and now excludes them all by its columns with y₁,x₁.

We have x₄=k3, while x₅ is a nonsender by y₅=23. The pair at x₅ avoids k3 and must meet x₂ by opposition. Thus x₂=k4 and ε=λ, and x₅ is 14 or 45. The slot x₀ is a nonsender by x₁, avoids k by y₀, and avoids x₅. It must be respectively 35 or 13.

The four edges x₀,k3,k4,x₅ form a spanning path at X in this order. Consequently at X there are genuine 4 directions perpendicular to u₀ and genuine 3 directions perpendicular to u₅ by Part 1 applied to that path, even with an extra edge. For the former the sign −λ toward U selects −λe_(90°+t). Its projection on Y−X is −λ sin t<0, requiring ε negative. For the latter the projection of e_(30°+t) toward U is sin t of sign λ, so the required sign −λ selects −e_(30°+t). Its projection toward V is positive, requiring λ positive. This contradicts ε=λ, proving alignment.
