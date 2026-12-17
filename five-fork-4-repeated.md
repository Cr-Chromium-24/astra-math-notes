# Repeated single-private primaries force a matching at each end

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the [primary table setting](neither-five-1-primaries.md) in one sample terminal for [ordinary preparation](nonfull-edge-preparation.md). In a high component without a four–five edge take two unit neighbors Y,X with different five-lists, neither private passage present. Write the lists as Y:abcdh and X:abcdk, where a,b,c,d are common. Suppose both common unit neighbors U,V have the same low list abk. A pair is active at a center if it occurs as the exact list on an open arc of that center's unit circle.

**Theorem.** At Y both ab and cd are active. At X both ka and kb are active; ab is not, and at least one pair with one letter of ab and one of cd is active. In particular each end is matched, meaning it has two disjoint active edges. The conclusion here does not need the binary or witnessed-triple supplement.

## 1. Rows

Set Y=0 and X=e₀, U=e₆₀, V=e₃₀₀ in degree notation. Use uⱼ=e_(60j+t), yⱼ=S(Y+uⱼ), xⱼ=S(X+uⱼ) for simultaneous generic small offsets t, as in [the primary table, §1](neither-five-1-primaries.md). A sender carries the missing letter of its center, k in the y row and h in the x row. An index is read modulo six. Lists at adjacent slots in each row and at corresponding slots of the two rows are disjoint by transverse unit translations. A nonsender has two or three labels. The central letters (those of the row center) in two opposite slots have union of size at most three: [opposite-row argument, §1](equal-five-triangle-1-fan.md), using an individual witness for each of the five center labels by ordinary terminality. Explicitly, four such letters would be excluded near the center in both opposite tangent sectors, giving genuine rays of the fifth with opposite strict signs toward its fixed witness, impossible. Take generic directions avoiding the finitely many required parallelisms.

By [the primary table, §2](neither-five-1-primaries.md), ab is active at Y and ka,kb at X. In particular x₂ and x₄, tending to U and V, are nonsenders within abk. And x₃ near Y cannot retain both a and b by [the active-pair corollary](prepared-triple-rule.md). We note a simple restriction:

                         k in x₂   ⇒   k absent from y₀.

Indeed y₂ cannot then send. If y₀ sends, the adjacent y₁ and y₅ are both nonsenders within abk, hence both ab. But y₂ is disjoint from the first, and must meet the second by the opposite union bound.

## 2. Excluding ab at X

Suppose ab were active at X. The triangle on a,b,k saturates all three active degrees since active degree is at most two by ordinary terminality. The pair cd cannot be active: [deleting that pair](active-pair-deletion.md) in the robust graph would leave three isolated vertices since active pairs are nonrobust. Therefore this triangle is the entire active graph of X.

Take a generic nonsender x₃ arbitrarily close to Y, available by nonpassage of h on Γ_X and closedness. It lies in abcd and cannot have a,b together, so is not an active pair. Its list must be cdq for q one of a,b. Write r for the other one. Both adjacent x₂,x₄ must then be exactly kr. Now x₁ must send: its central letters must miss kr by adjacency to x₂ and can add at most one letter to kr by opposition to x₄. The same holds for x₅. Hence x₀ is a nonsender and by opposition to x₃ its list is contained in cdq. No pair there can be active at X, so x₀=cdq as well.

But y₀ is near X, hence within abcdk, and misses cdq by the column comparison. It must send since only r remains otherwise. This contradicts the restriction in §1. Thus ab is not active at X.

## 3. Both matchings

Now both x₂ and x₄ always carry k, since omitting it would activate ab. Thus y₀ cannot send. At U on Γ_Y the nonsending pair ab occurs cofinally by the primary table. On such samples the neighboring nonsender y₀ near X has exactly cd, giving this activation at Y.

Finally return to the generic nonsenders x₃ available near Y. They are within abcd and can contain neither ab nor cd as a subset by the active-pair corollary at Y. Thus each is an exact pair with one letter from each. At X this pair is disjoint from one of ka,kb, proving the theorem.

**In particular** neither of the private letters can be the middle vertex of an exact three-edge fork (a two-edge path and a separate edge) at its endpoint. At Y the two active pairs avoid h altogether; at X the two edges from k lie in the same component as the extra mixed edge. If Y has exactly this fork then h must be an end of the two-edge path: deleting a vertex of the separate edge would leave no matching.
