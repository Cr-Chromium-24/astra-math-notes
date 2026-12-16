# The mixed row closes by returning to X

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 8](unequal-five-8-mixed-row.md) and [Part 9](unequal-five-9-phase-side.md). We keep the fixed terminal sample, the passage of h at Y on Γ_X and the absence of order four on Γ_Y.

**Claim.** The mixed ordinary row is impossible.

The remaining families are G={dg} and G={dr,dg}. Thus in the notation Y=0, Wⱼ=e_(60j), X=W₀, U=W₁, V=W₅, Z=W₃ we have

* C={a,d,r,g}, P=ad and Q=rg. The lists at Y and Z are C+h, those at X,U,V are C+k, and W₂,W₄ have exact k+P.
* The active pairs at Y are ad,ar,rg. At U and V both ka,kd are active, and each activates its respective return pair, either dg or dr. At X, ar is active by translating the dg return ([Part 7 §1](unequal-five-7-four-returns.md), using just i=1,5), and rg is nonrobust by Part 8 §3.

Use the same generic small offsets, uⱼ=e_(60j+t), yⱼ=S(uⱼ). Cofinal comparisons apply throughout after shrinking, by closedness of the robust edge loci. In particular a pair nonrobust at a limit cannot appear together on any of these locally constant arcs sufficiently near it.

## 1. The neighbors of X on the Y row

Whenever y₀ is nonsending, it is exactly ad. It needs at least two letters, and cannot contain rg or ar. The only remaining exact pair is ad, by the active graph at Y. A triple would have to be adg. But W₂+u₀ near U is covered by Q, so it would carry r by column disjointness with y₀. Now Z+u₀ near Y would miss all C by its columns with both y₀ and W₂+u₀, leaving only h against Z, impossible.

Thus y₁ never sends. Otherwise y₀ and y₂ are both ad. Then y₃, a nonsender since Z lacks k, is rg by adjacency to y₂. This contradicts the opposite bound on y₀ and y₃ ([Part 4 §1](unequal-five-4-repetition.md)). By reflection y₅ never sends either.

## 2. The returns on the two neighboring circles

Consider

                                  p = U+u₅.

It tends to X on Γ_U. Its list lies in C+k, needs at least two labels against U, avoids y₅ by translation, and cannot contain rg by nonrobustness at X.

There are cofinally many generic samples at p missing k. Otherwise k passes through X on Γ_U, impossible against its transverse witness V. On such a sample p and y₅ use disjoint exact pairs of C. Since y₅ is ad, ar or rg, the list at p is respectively rg, dg or ad. The first is impossible as just observed, and the last would activate ad at U besides kd and its return pair incident to d, exceeding degree two. Thus dg activates at U. Its return pair must be dg, again by the degree of d. Reflection gives the same conclusion for V.

Now y₅ cannot be ad. For then p can use only k,r,g and cannot contain rg, so its list must be kr or kg. Either would activate a third pair at k at U. Nor can y₅ contain dg, since this pair is active at V. It follows that y₅ always contains r: the only remaining subset of adg with at least two letters is ag, not active at Y. This gives r through V on Γ_Y against the transverse witness X, a contradiction.

This closes the mixed ordinary orders only. It uses neither a finite enumeration nor any assumption that the exceptional phases are isolated.
