# Repeated low doubles cannot occur between chordless active paths

Candidate for independent audit. Use the jointly ordinary/binary/witnessed-triple/core-clearing sample and fixed-arm/clean-primary results of strict-any-private-fixed-arms-v2.md and strict-any-private-low-primary-signs-v1.md. Take a retained unequal-five-list edge YX in a high component without four–five edges, with both endpoints having the exact robust pentagon and active three-edge path. Suppose its two low primaries have the same double-private list. Normalize Y=0:abcdh, X=e₀:abcdk, U=e₆₀:hka, V=e₃₀₀:hka. Write L=e₁₂₀ and M=e₂₄₀. We will exclude this row. The generic y,x,g,v rows below have centers Y,X,U,V respectively.

## 1. The two primary signs must alternate

Take the strict radial roles of a,h at Y toward U,V, and of a,k at X. They exist by the no-trapped-germ result at these centers; the clean-double lemma makes the two colors' roles opposite at each primary. On a cofinal activation of ha at U or V these limiting roles also give opposite weak signs of the two **full direction arcs** at Y on the limiting radius. To justify that step even if a true component has only tangent first-order directions at the limit, take a point on it making the strict distance comparison to the primary. That point keeps its comparison to nearby activation radii. On an interior activating radius, bracketing excludes tangent full directions, and a true direction of the component cannot make the opposite comparison (nonstraddling). Thus the usual opposite full signs hold there with their specified assignments, and pass to the limiting weak comparisons. The same applies at X.

The two signs of a at Y toward U,V cannot be equal. Otherwise the a and h full arcs lie in the opposite narrow horizontal cones [330°,390°] and [150°,210°], one in each. Neither appears on either vertical approach to Y along Γ_X. Thus both short generic sides of x₃ are nonsending pairs among b,c,d. Every one is a shared cut by the fixed-arm theorem, and the two sides must have different pairs. Two pairs among b,c,d must share a label; by the short full arcs of active labels, this shared label would have to be the active isolate. But the isolate's two robust neighbors in the exact pentagon are precisely the two internal vertices of the active path. At least one of these is in {h,a}, since ha is an active edge of a three-edge path. Therefore it cannot have two robust neighbors among b,c,d. This contradiction proves the opposite signs. Exchange endpoints for X.

Write ε (at Y) and η (at X) for the role of a toward U, positive for inside. It has the opposite role toward V. The exact geometry of the clean-primary sides gives
     
     y₁=y₅=ha on sign(t)=−η,      x₂=x₄=ka on sign(t)=ε.
     
For example x₂ near U lies inside Γ_Y on positive offsets while y₁ lies outside Γ_X there; near V both derivatives reverse. On the y₁=y₅=ha side, y₂,y₄ send k by adjacency to one ha slot and opposition to the other (a nonsender cannot both avoid and meet the same pair). Then x₂,x₄ cannot use k, so ε=η. Let A be this y₁=y₅=ha side; let B be the opposite side. At Y the h arc lies in ε[210°,330°] from the two signs, so x₃ on side A, with normalized tangent 90°, is nonsending. At X the k arc is similarly in η[210°,330°], so y₀ on side B is nonsending. Use the exact fixed-arm theorem to call these pairs P=x₃(A) and Q=y₀(B).

## 2. A private leaf or a middle switched edge is impossible

We prove this at Y; exchanging endpoints gives the same assertion at X.

If h is a leaf, the path can be named h–a–c–b with d isolated. The only shared robust pair contained in b,c,d is cd, since the robust shared path is b–a–d–c. Moreover P cannot contain a: otherwise y₃ is a nonsender by its neighbors y₂,y₄ and must avoid that a and the other letter of P; the complementary coverage by b,c,d from g₃ requires leaving one of the other two shared letters out, so the only candidate is an exact pair with h and a different letter than a. There is no such active edge when h is a leaf. Thus P=cd.

If ha is the middle edge, name the path b–a–h–c, isolate d. The shared robust path is d–a–c–b. When P contains a, the same g₃ and y₃ argument would force y₃=hc, hence P=ad (ac intersects hc). But then at X both ka and ad are active, with a internal, and its shared robust path is either d–b–a–c or d–c–a–b, by checking which end of k–a–d is extended and naming c,d as already fixed (the unused vertex is the isolate). The only allowed cut at X is ab, since it is the only common active pair at Y. In the first shared robust path this forces a,c one role and b,d the other, and at Y both da and cb are cuts, requiring both active at X. The extra path edge at X in this first case is either kb or dc, not bc, so that is impossible. In the second shared robust path the roles put d,c,a together, so ad cannot be a cut at Y. Thus P does not contain a here either; its only robust possibility among b,c,d is bc.

In both cases y₃=ha on A: P uses two of b,c,d and g₃ must use the third, leaving just ha. The complementary covers at g₃ and v₃ force that last letter, denoted j, at both L,M. In the leaf case j=b (P=cd) and in the middle case j=d (P=bc). Deleting ha in Y's robust graph leaves j isolated among b,c,d in both cases. Thus each of y₁=y₃=y₅=ha on the same generic phase A gives a genuine j sector on one perpendicular: the three choices are 150°+t or 330°+t, 90°+t or 270°+t, and 30°+t or 210°+t. The true directions must all have the same strict horizontal sign against X, a j witness. For positive sign the first and third point strictly away from L and M, respectively, forcing the entire true j direction set into [330°,390°]; for negative sign they point strictly toward L,M, forcing [150°,210°]. In either case neither middle choice fits for sufficiently small t. This excludes the leaf and middle cases at Y.

## 3. Both private colors internal with the common color at an end

The only pattern not yet excluded has h,k internal and a terminal at each end. Name Y's path a–h–c–b, isolate d. Its shared robust path is b–a–c–d. At X the active path is a–k–r–s, with its only shared active edge rs. Since this edge has to supply a cut at Y, and r,s are both from b,c,d, it is cd. If X takes a–k–d–c, its shared robust path is c–a–d–b and has no bc edge, but bc is Y's only shared active pair and must supply the nonempty cut at X. Therefore X takes a–k–c–d, with shared robust path d–a–c–b. Its unique cut bc makes a,c,d the same role and b opposite. Then Y's only cut is ab, not cd, which is not active at X. This is impossible.

All cases have failed. This excludes repeated low doubles between chordless active-path ends, without any component-wide assumption on other sites. It neither supplies such endpoints from the general isolated-active-color theorem nor treats high primaries.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
