# At the high primary of a mixed double with a second nonsender

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the [omission lemma](five-spanning-double-omission.md) and all its fixed-sample, retained-component and active-path hypotheses. Recall

      Y=0:abcdh,  X=e₀:abcdk,  U=e₆₀:ahk,  V=e₃₀₀:bcdhk,
      L=e₁₂₀,     Z=e₁₈₀,      M=e₂₄₀,     N=X+U,   R=2X,   T=X+V.
      x₃(−)=ab,       x₃(+) nonsending = cd cofinally;
      y₀(+)=ad,       y₀(−) nonsending, if present, = bc;
      y₁(+) sends k,  y₁(−)=ha cofinally;
      x₂(−) sends h,  x₂(+)=ka cofinally.

We use the simultaneous generic offset convention with uⱼ=e_(60j+t), and y,x,g,v lists translated from Y,X,U,V respectively. A sender carries the missing letter of its center, extras allowed. A pair at nonsending generic slots of a spanning endpoint is an exact active pair. As in the [flank lemma](five-spanning-double-flank.md), Y is active on ha,ad,bc together with at least one of bd,ch, with no other edges; X is active at least on ka,ab,cd. Use the full direction arcs Iᵢ of [the projection proof](five-path-1-projection.md), at the indicated center, and distinguish true directions from full ones.

Call the situation **bilateral** if y₀(−)=bc cofinally too, so the assumptions apply with X,Y exchanged by reflection and letters h,k and b,d interchanged, a,c fixed. Otherwise call it **unilateral**, so y₀(−) sends k throughout a sufficiently short generic side.

## 1. The four arms

In both situations, on the whole indicated short generic sides,

               y₂(±)=bc,     v₂(+)=dh,     v₂(−)=a,
               x₁(−)=cd,    v₁(−)=bk,    v₁(+) carries a.

Indeed y₂(−)=bc by the omission lemma. In particular I_b at Y has positive projection on e_(120°+t) for sufficiently small negative t, by the activations and its true 90° direction. Hence 210° does not belong to I_b. At v₂(+) this rules out b; only d,h can occur by the horizontal signs of a,c. As V retains both we get exactly dh. This excludes ch on y₂(+), giving bc by the omission lemma. At v₂(−) the column excludes b,c and the signs toward X and U exclude d,h. At v₁(+) similarly the tangent 150° at X allows only a,c by the signs toward Y and U, forcing a since V retains c.

In the bilateral situation reflection proves the remaining assertions, and gives x₁(+)=cd as well. Otherwise the true k direction 270° at X points strictly away from U so y₁(−)=ha throughout, as in [the second-letter proof, §1](five-spanning-double-front.md). By the same proof ck is inactive at X: a true common b,c direction in a path b-a-k-c-d could only be vertical, but active disjointness from a at 90° and k at 270° bars it.

Now x₁(−) is nonsending since x₂ sends, and avoids a by y₁. The same column v₁ approaches X in direction 330° and can use only b,d,k: the horizontal signs exclude a,c. Since V retains b,d,k it needs at least two of them. Thus x₁ contains c and is bc or cd. But bc would require d at g₁, by [complementary coverage](equal-four-1-contacts.md) on Γ_U; g₂ already requires d by y₂. Thus x₁=cd, forcing v₁=bk as asserted.

The pairs dh,bk at v₂,v₁ make V matched. The edges YV and XV are in the same 𝒟, since each has a high primary, excluding private passages by the [repeated row](unequal-five-repeated-row.md). Hence V has a spanning active path.

## 2. A sign table at V

The full arcs at V satisfy the following inclusions, writing angles modulo 360°:

                  both situations:   I_c⊆[30°,150°],   I_d⊆[150°,210°],
                                     I_h⊆(210°,390°];
                  bilateral:         I_b⊆[330°,390°], I_k⊆[150°,330°);
                  unilateral:        I_b⊆[210°,330°], I_k⊆[330°,510°).

At X the true directions 210° for c from g₅(−) and 90° for d from y₀(+) give respectively positive and negative comparisons toward V, as in [the backward-edge test, §3](five-spanning-double-back.md). At Y the true b direction 90° gives a negative comparison toward V. The c comparison toward V is positive on some true direction: c is nonmiddle and its arc has weakly positive comparison by the bc activations at L and b at 90°. By [nonstraddling](equal-four-1-contacts.md) these give the respective weak full signs at V toward X,Y, of bearings 60°,120°.

At V the signs toward Y on d,h are respectively positive and negative, weak on the full arcs. Indeed at Y if ch is active then d has its true direction 270° strictly toward V by [the flank lemma, §1](five-spanning-double-flank.md). Otherwise Y has path h-a-d-b-c, and h has a true common direction with b by the 14 argument of [the second-side theorem, §3](five-spanning-double-second.md). It belongs to [150°,210°) by the h sign toward U, the b sign toward L and the exclusion of 210° proved above. Thus h has a strict true negative comparison toward V.

Either sign determines both strict signs on the nearby v₂(+) activations at V. Here we use the one-letter test of [the triple-arm proof, §1](five-spanning-triple-arm.md) with the actual dh arm at Y: the strict true sign at Y gives the corresponding strict full sign at V toward the approaching activating radii, since the wrong tangent would straddle against the arm including Y. The partner's sign is opposite by the path result. In particular 210° cannot belong to I_h at V because it projects positively on e_(120°+t) for positive t.

In the bilateral case reflect to get the signs toward X of b,k. In the unilateral case k has a true positive sign at X toward V from its 270° direction. Thus k,b have respectively positive and negative signs toward the v₁(−) activations by the actual bk arm at X and the same one-letter test. In this case 150° is excluded from I_k at V since it projects negatively on e_(60°+t) for negative t. Taking the indicated semicircle intersections gives the table.

## 3. Consequences for the returns

**Bilateral.** Here x₄(+) at V approaches in direction 330°, allowing only b,h by the table. It must send h, since b alone fails against X. Likewise y₅(−) sends k. Thus h has a true 330° direction at V strictly away from Y, confining I_h at Y to weakly negative projection toward V. In particular the 270° direction at Y excludes h. By exchange the analogous direction 270° at X excludes k. Hence x₃(+)=cd and y₀(−)=bc throughout their short generic sides.

**Unilateral.** Here y₅(−) cannot send next to y₀ and its limiting direction 210° at V allows only b,d by the table and the absence of k on that slot. Thus y₅(−)=bd. Similarly x₄(−) approaches in direction 150°, allowing only c,d, so x₄(−)=cd. And x₄(+) at 330° permits only b,h,k, so must send h since bk is inactive at X (it would give a triangle with ba,ak). Again this excludes h at 270° at Y, forcing x₃(+)=cd throughout.

In particular in both situations d at Y has a true direction 270°, and we have actual opposite ab and cd arms up to Y on Γ_X. The argument does not yet exclude either situation.