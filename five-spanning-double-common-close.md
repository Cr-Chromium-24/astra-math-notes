# Mixed double: the shared inward letter cannot be the common primary hue

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. The triangle

Use [the mixed-double setting](five-spanning-double-disjoint.md) throughout, including joint terminality, no four–five edge in the high component, and a spanning active path at every matched vertex of the retained component 𝒟. The two inward pairs share a letter. We prove that this letter cannot be the common primary hue a.

Suppose otherwise. Apply [the sign argument](five-spanning-double-common-signs.md) and [the fixed returns](five-spanning-double-common-returns.md), including all their conventions. We have

      Y=0:abcdh,    X=e₀:abcdk,    U=e₆₀:hka low,    V=e₃₀₀:bcdhk,
      L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀, N=X+U, T=X+V.

The generic lists at translates from Y,X,V by uⱼ=e_(60j+t) with t small in degrees are yⱼ,xⱼ,vⱼ respectively. Signs in parentheses mean the whole sufficiently short generic side. Recall

      y₁(−)=ha,  y₂=bd,  y₃(−) sends k,  y₅(−)=bh,
      x₃(−)=ab,  x₃(+) sends h,          x₄(+)=ck,
      v₂(+)=ch,  v₁(−)=bk.

The active graph at Y is d-b-h-a-c with or without cd, and at X it is d-c-k-a-b with or without bd. Exchange by reflection swaps b,c and h,k, reverses offsets, and exchanges M,T. As before use [the contact tools](equal-four-1-contacts.md), [path projections](five-path-1-projection.md) and [generic nonsender rule](five-path-2-triples.md).

The unequal edges YV and XV have a high primary and thus belong to this same 𝒟 by [the repeated-row theorem](unequal-five-repeated-row.md), which rules out private passage here. At V the two disjoint active edges ch,bk guarantee a spanning path. In particular d is active. By the [fixed returns, §3](five-spanning-double-common-returns.md), at both Y and X toward V the strict true signs of b,c,d are respectively negative, negative, positive. Therefore at V neither db nor dc can be robust: a limiting direction of common points would be perpendicular to two nonparallel radii. Since d needs two robust neighbors by the [degree rule](nonfull-edge-preparation.md), both dh and dk are robust, hence inactive at V.

## 2. Three letters at M

On small negative offsets x₄ is inside the disk of Y near V. Thus it avoids b,c by §1. It lacks a by V. As dk is not active at X, x₄ must send h. Hence y₄ avoids h and is a nonsender by y₃. Its pair must meet the opposite ha at y₁ by the [opposite union bound, §1](five-fork-4-repeated.md): opposite disjoint pairs would bar four central letters on both perpendiculars, leaving one short arc to cover antipodes. Consequently

                            y₄(−)=ac.

In particular M retains a and **must lack d**. Indeed on Γ_M at Y the tangent 330° can use only a,d. The full horizontal signs exclude b,c. For h the 330° direction is impossible since at y₁(−)=ha its projection is strictly positive rather than the required negative. If M also retained d then both a,d would be compulsory on that short arm. But it lies strictly exterior to the disk of U off Y by antipodality, and a has a true direction 90° at Y toward U from x₃(−). This would straddle the a witness U.

The slot v₃(−) lies strictly **inside** the unit disk of Y near M, since

                      |V+u₃|²=2+2 cos(t−120°)<1

for small negative t. It therefore excludes a,b by their true 90° directions at Y, both away from M. It avoids k by y₃ and lacks d, so v₃(−)=ch by the singleton test against V. This puts a,c,h at M.

## 3. The high possibility

If M is high then it has exactly abchk by §2 and adjacency to Y. The site Z lacks b,d by their passages at L on Γ_Y against any transverse witness Z. Thus Z is low. On positive offsets y₃ has cofinal nonsenders, since otherwise k passes there on Γ_Y by y₃(−), against its transverse witness M. These nonsenders avoid bd by y₂ and h by x₃, giving ac. Thus Z has list ack.

The edge YM is in this same 𝒟 by the high primary V. It is mixed single-private with owner M and low primary Z. Therefore S=2M−Z=M+V is low by [the opposite exterior primary result](five-spanning-single-pins.md). This is a statement for a mixed single in the present component; it does not suppose there are no mixed doubles.

On the positive samples with y₃=ac we have v₃=bk: it avoids ac by the column, ch by v₂, lacks d by M and cannot be a singleton. Then v₄ avoids bk by adjacency and ck by x₄. It must send a since the only remaining central pair dh is inactive at V. Thus S carries a.

The edge VM belongs to 𝒟 by the high primary Y and has the low primary S. Its private letters are d,a respectively. If S carries both, apply [the second-nonsender exclusion](five-spanning-double-second-close.md) to VM: on Γ_V at M, v₃(−)=ch and cofinal v₃(+)=bk are two nonsending sides, impossible. Otherwise S is single-private owned by M. The [mixed single flank data, §1](five-spanning-single-flanks.md) require one whole generic side of Γ_V at M to send a, also impossible. This proves M low and by reflection T low.

## 4. Two low singles

Now M has exactly ach by §2, so VY is a mixed single owned by Y with low primary M. By [the fixed complementary pair, §1](five-spanning-single-order.md), v₄ is a fixed nonsender pair on **both** short generic sides: rotate the standard frame by 120° from its horizontal edge to the directed edge from V to Y. At the owner Y both ac and ah are cofinal on Γ_Y near M by [the primary table](neither-five-1-primaries.md). Since y₄(−)=ac, we have y₄(+)=ah cofinally. On these samples v₄ avoids ah and ck by y₄,x₄; thus the fixed pair is bd. Reflection gives the fixed pair cd at v₅. The adjacent two slots both carry d, a contradiction. This proves the claim.

This argument uses the same negative-side comparison at M as in the cyclic double-primary analysis, but derives the return and rotation tests directly for spanning paths. It needs no cyclicity and makes no assertion about y₄(+) away from the specified samples.