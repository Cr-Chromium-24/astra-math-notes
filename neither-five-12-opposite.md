# Opposing sites cannot be 120 degrees apart

Working mathematical manuscript. Hand proof; not peer reviewed. Keep [Part 6 §1](neither-five-6-three-axes.md), [isolation and opposition](neither-five-10-isolation.md) and [the mixed triangle exclusion](neither-five-11-mixed-triangle.md).

**Claim.** At a switch ring of Y with a five-spoke, exactly two positions have five-sites opposing Y, and these positions are antipodal.

## 1. A pair on each nonsending side

By Part 10 there are at least two O positions; by Part 11 each O position is flanked by two full sites. If the claim fails, some two O sites are separated by 120°. Take Y=0, Wⱼ=e_(60j), and let X=W₀, B=W₂ be these two O sites. Reflect in the line of bearing 60° and exchange X,B if needed to have Y sending on the even positions at positive offsets. Write k,a,b for the labels missing at Y,X,B respectively; they are distinct by Part 10. Write T for the remaining three letters. As before uⱼ=e_(60j+t), and yⱼ is the list at uⱼ.

On either sufficiently short generic side all Y nonsenders are **exact pairs in T**. They need at least two labels, and omit a,b by opposition as well as k. If W₄ is O the omission there is different again by Part 10, leaving only two. Otherwise W₃,W₄ are R, so in a nonsending column the two other slots W₃+uⱼ, W₄+uⱼ each need at least two, giving the same conclusion.

## 2. The B return

The X row sends a on negative offsets at X+u₄, tending to W₅. This gives a true a ray at W₅ of bearing 150°, strictly toward Y, whose bearing there is 120°. Hence F_a near Y lies in the closed unit disk of W₅. In particular on Γ_B near Y except at Y itself a is absent, since B=−W₅.

On negative offsets the B row nonsends at B+u₅, tending to Y. The generic list there misses a, omits b by parity and k near Y. It needs two letters of T. Fix any one of the pairs P activated at Y in §1. This return cannot have a triple T on arbitrarily close generic samples since that would make P robust at Y; indeed no nearby **low** point can contain P by [the prepared triple rule](prepared-triple-rule.md).

All points on the short punctured return arc are low. Otherwise such a high point would have order at least five, being a neighbor of B in the component. Near Y it would have exactly Y's list. Being different from B's list, it would give another B switch by [Part 8](neither-five-8-alternation.md), contrary to isolation. Thus the generic pair on this return is fixed. Otherwise on this connected interval the relative closures of the loci of two different generic pairs would meet (they cover it together, since P itself was barred); the union at a meeting contains T and hence P, impossible.

Write Q for this fixed pair, giving by closure two true rays at Y of bearing 210° via Γ_B. These are the directions of the negative offsets at radius 300°. In particular Q is robust at Y. Put p=T∖Q. Every activated Y pair of §1 must contain p and a member of Q.

## 3. The common full flank

All limiting directions v of F_p at Y have nonnegative x projection. Indeed at y₀ on small generic negative offsets the activated pair contains p and a member of Q. That member has the true ray of bearing 210°, with negative projection on e_t, so by [the sign rule, §1](five-six-edges-1-rules.md) all p directions have positive projection there. Take the limit.

The B row sends b at B+u₄ on negative offsets, tending to W₃. This gives a true b ray there of bearing 150°, strictly away from Y. So near Y the b support lies outside the open unit disk of W₃.

Consider now Γ_(W₁) near Y on the side with tangent bearing 150°. The center W₁ is full. At punctured points sufficiently close to Y:

* a is impossible by the W₅ disk constraint (150° points strictly away from W₅ at Y);
* b is impossible by the W₃ constraint (150° points strictly toward W₃);
* p is impossible by the nonnegative x projection, and k is absent near Y.

This leaves just Q, so both its letters occur throughout the short arc: a singleton cannot face W₁. Both thus have true rays of bearing 150° through Y. Together with their 210° rays these strictly straddle a unit witness of either hue at any radius just above 60°. Yet y₁ on positive generic offsets contains a member of Q by §1 and §2. This contradiction proves the claim.