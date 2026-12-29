# Actual planar unit counterexample to arbitrary hidden-half pinning under strict even-reserve cuts

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. This working manuscript or review is not a peer-reviewed publication. Review date: 30 December 2026 (Beijing).

30 December 2026 Beijing. A precise scoped obstruction to a generic strengthening of the strict reserve lifting lemma. This COUNTEREXAMPLE uses six genuine distinct unoriented planar unit directions, actual torsion-free additive subgroup and exact projected lattice; no numerical approximations, no saturation. It shows STRICT cuts do not imply arbitrary central extension while pinning an extra actual order-two class if it makes projected relation lattice odd. It does NOT contradict the already reviewed even-case strict lifting theorem: here the extra hidden element has nonzero residue supported in the reserve, precisely destroying its new β-independence. It is NOT claimed to realize full q3 terminal exchange, nor prove a plane coloring obstruction.

## 1. Six genuine unit directions and actual exact subgroup relations

Put b=1/(2sqrt2), u=sqrt(31/32), so b²=1/8, (b/2)²+u²=1, u/b=sqrt(31)/2 irrational. Define

    h₁=(2b,2b),      h₂=(2b,−2b),
    r₁=(b/2,u),     r₄=(b/2,−u),
    r₂=(u,b/2),     r₃=(−u,b/2).

All have norm one. Ratios of absolute coordinate magnitudes are respectively 1, u/(b/2)=sqrt31, and its inverse for the three pairs of axes. Within each pair neither direction equal nor antipodal (each has one common positive nonzero coordinate and opposite other coordinate). Thus six different unoriented axes. H=<h₁,h₂>_Z is an actual rank-two free subgroup, G=H+<r₁,r₂,r₃,r₄>_Z actual in R².

A true projected integer relation on R={r₁,r₂,r₃,r₄} into H is an identity

    Σ_{i=1}^4 n_i r_i = m h₁+n h₂,    n_i,m,n∈Z.

In its x-coordinate divide by b: (n₁+n₄)/2 + (n₂−n₃)u/b = 2(m+n), hence n₂=n₃ by irrationality. In y-coordinate similarly n₁=n₄. The remaining rational equalities give n₁=n₄=2(m+n), n₂=n₃=2(m−n). Conversely these choices solve the two coordinates exactly. Therefore the actual projected relation lattice is EXACTLY

    ℛ=2Z a + 2Z c,
    a=(1,1,1,1),        c=(1,−1,−1,1),

with ∑2a_i r_i=h₁ and ∑2c_i r_i=h₂. This is a true Z-basis presentation, not merely the rational row span; in particular projected lattice has rank2 and all coefficients even, so R residues independent in actual (G/H)/2(G/H). The rational quotient-direction matroid has rank2 with parallel pairs {r₁,r₄}, {r₂,r₃} (in each pair projected directions opposite), and no loop. To check every nonempty X has rank≥1, any individual r_i rationally over H? irrational coordinate ratio above rules this out.

Divided visible binary code M=(ℛ/2) mod2=span{1111} (two rows a,c have identical mod2 residue). Thus supported code dimension g_M(X)=0 for every proper subset X, g_M(R)=1. Since proper nonempty X has rational quotient rank≥1, full rank is2, strict cuts

    g_M(X) ≤ ρ(X)−1     for every nonempty X⊂R

are true exactly. No selected reserve violates needed old hypotheses before hidden anchor is added.

## 2. Actual hidden half and incompatible chosen root

Let

    g=r₁+r₂+r₃+r₄=(b,b)=h₁/2.

Then g∈G and 2g=h₁∈H, but g∉H because its H-basis expression h₁/2 has noninteger coefficient. Thus g has exact order2 over H and residue equal to sum of all four true independent reserve residues, nonzero. Higher row lattice into H+Zg contains the actual odd row a with anchor g, so the enlarged reserve no longer has independent mod2 residues. This is the sole condition required by prior even-cyclic-lift theorem that fails here.

Take actual character ψ_H with ψ_H(h₁)=0, ψ_H(h₂)=1/2. The core directions h₁,h₂ independent, so this gives independent-bad P (h₁ bad, h₂ central). By actual divisibility/cyclic order2, both g phases 0 and 1/2 are possible with this fixed ψ_H when no reserve centrality required. Claim pinning ψ(g)=1/2 makes all four R central impossible.

If R all central, write their phases x_i=(1+y_i)/2 mod1 with real y_i∈[−1/3,1/3], closed endpoints exact, because doubling C equals closed nearzero. The two actual defining relation equations are

    2a·x=0 mod1,  2c·x=1/2 mod1,

equivalently a·y≡0 and c·y≡1/2 mod1 (2a·x=4+a·y, 2c·x=c·y). The pinned g value is ∑ x_i=2+(1/2)a·y mod1, so ψ(g)=1/2 iff a·y≡1 mod2. Since |a·y|≤4/3, this forces a·y=±1. Put U=y₁+y₄ and V=y₂+y₃, each in closed [−2/3,2/3]. Their sum a·y=U+V and difference c·y=U−V. The latter ≡1/2 mod1 and lies in [−4/3,4/3], hence exactly ±1/2. Therefore U=(±1 ±1/2)/2 and V=(±1 ∓1/2)/2, one has magnitude3/4, larger than2/3. Contradiction. The strict margin 3/4−2/3=1/12 persists including endpoints.

The OTHER g phase0 really centralizes R with y₁=y₄=1/8 and y₂=y₃=−1/8. Then U=1/4,V=−1/4, a·y=0,c·y=1/2. All y within I; take x_i=(1+y_i)/2. Exact old row equations hold on the entire true projected lattice, so these phases define a genuine character on H+<R>_Z. Thus previous strict even arbitrary-target centralization is consistent and not invalidated.

## 3. Correct scope and connection to the new complete q3 Δ4 branch

This proves FALSE the proposed universal extension of strict even reserve lemma in which one pins arbitrary phase of a virtual rationally contained actual g with 2g∈H but g has nonzero residue in reserve span, allowing one new odd projected row. Genuine physical unit geometry plus independent-bad phase on H and all strict RS cuts do NOT alone repair that odd row. The crossed outer β circuit in ambient-independent singleton q3 would require additional special structure if one tried to preserve p−q arbitrarily via that strategy. The present six-direction example does not establish that g can be realized by a pair of actual omitted directions with the specific doubled strict central anchors, least terminal rank q3 or outer peel conditions. Do not treat this as a model of the entire remaining research residual.

The separate main theorem `delta-four-q3-ambient-independent-complete-two-double-anchors.md` avoids this obstruction by carrying ONLY doubled anchors 2p,2q whose original ambient residues zero; thus true added-anchor projected rows remain even and old strict cyclic carry sufficient. It needs neither terminal actual membership nor phase preservation of p−q. The example is included solely as independent negative clarification of the tempting general half-pin lemma. Exact hand proof; no computational evidence.
