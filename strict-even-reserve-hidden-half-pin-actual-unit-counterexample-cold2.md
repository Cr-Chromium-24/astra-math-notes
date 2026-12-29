# Independent Cold2: actual unit-direction counterexample to arbitrary hidden-half pinning

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. This working manuscript or review is not a peer-reviewed publication. Review date: 30 December 2026 (Beijing).

30 December 2026 Beijing. Audited `strict-even-reserve-hidden-half-pin-actual-unit-counterexample.md` independently of its companion main theorem and any Cold1 verdict. **PASS.** Genuine six distinct unoriented physical unit directions, exact projected lattice, old strict RS all hold, actual hidden half order2 with nonzero residue, particular permitted pinned phase prevents full centralization. Precisely falsifies the proposed odd-row virtual-anchor augmentation; NOT a counterexample to existing all-even lifting, full terminal q3, or ordinary plane coloring.

## 1. Physical units and exact integer subgroup

Let b=1/(2√2)>0, u=√(31/32)>0. Then b²=1/8, (b/2)²=1/32, u²=31/32, u/b=√31/2 irrational. Actual
  h₁=(2b,2b), h₂=(2b,−2b),
  r₁=(b/2,u), r₄=(b/2,−u),
  r₂=(u,b/2), r₃=(−u,b/2).
Each h norm²=8b²=1, each r norm²=(b/2)²+u²=1. Three pairs of absolute slope ratios 1, √31, 1/√31 distinct, and within each neither equal nor antipodal (common strictly positive nonzero coordinate, opposite other nonzero); six distinct unoriented axes. H=<h₁,h₂>_Z free rank2 since they are real independent. G=H+<r₁,r₂,r₃,r₄>_Z actual subgroup of additive R², torsion-free. Q=G/H may contain torsion.

For actual projected row n=(n₁,n₂,n₃,n₄) into H with sum n_i r_i=m h₁+k h₂, division by b gives
  (n₁+n₄)/2 + (n₂−n₃)(u/b)=2(m+k),
  (n₂+n₃)/2 + (n₁−n₄)(u/b)=2(m−k).
Since coefficients integer and u/b irrational, n₁=n₄, n₂=n₃. Remaining rational equalities n₁=n₄=2(m+k), n₂=n₃=2(m−k). Conversely every such pair m,k∈Z exactly yields physical identity. Therefore exact true projected lattice (not rational saturation)
  ℛ=2Za+2Zc, a=(1,1,1,1), c=(1,−1,−1,1).
These are independent generators: 2a anchor h₁, 2c anchor h₂. Actual residue independence of R in Q/2Q follows: any relation mod H+2G subtracts actual 2R combination into H; true projected coefficients all even. All four classes rational nonloop over V_H (irrational coordinate modulo rational multiples of b), rational quotient rank2 with two opposite-parallel pairs {r₁,r₄} and {r₂,r₃}; e.g. their sums (b,0),(0,b) in V_H, the two free irrational coordinate directions independent. Exact rank2 also follows from four reserve size minus true projected rank2.

Visible divided code M=(ℛ/2) mod2=span{1111}, since a,c reduce same. Every proper subset supported code dimension0; full g=1. Every nonempty proper subset quotient rank≥1 and full rank2. Thus strict g(X)≤ρ(X)−1 for EVERY nonempty X⊂R, with no exception. β-independence and strict cuts before augmentation genuinely met.

## 2. Actual hidden half and attempted pinned character

g=r₁+r₂+r₃+r₄=(b,b)=h₁/2. Thus actual g∈G and 2g=h₁∈H, but g∉H (unique h₁,h₂ coordinates (1/2,0) noninteger). Order exactly2 in Q. Its residue in Q/2Q = sum of four independent reserve residues, nonzero. Enlarging base to H+Zg introduces actual odd row a, destroying actual residue independence / all-even condition, despite rational base span unchanged. This is precisely the algebraic obstruction to preserving arbitrary pinned g through strict even cuts; old strict lemma not applicable to resulting odd lattice. No rational-to-integral inference.

Choose actual character ψ_H(h₁)=0, ψ_H(h₂)=1/2. H free, so valid. h₁ bad, h₂ central; bad core independent, gives P. Exact cyclic extension to H+Zg allows both roots ψ(g)=0 or 1/2 of ψ(h₁)=0 (and each freely extends to G by circle divisibility without reserve centrality). Pin ψ(g)=1/2 and suppose all four reserve central. Represent each x_i=ψ(r_i) in closed [1/3,2/3] by x_i=(1+y_i)/2 with y_i∈I=[−1/3,1/3]. This is exact, includes closed endpoints. True relation equations:
  2 a·x=0 mod1, 2 c·x=1/2 mod1.
Since sum a_i=4, sum c_i=0, equivalent a·y≡0, c·y≡1/2 mod1. g=sum r_i, so ψ(g)=a·x=2+a·y/2 mod1; pin1/2 iff a·y is odd integer. Bound |a·y|≤4/3 thus exactly ±1. Let U=y₁+y₄, V=y₂+y₃, |U|,|V|≤2/3. U+V=±1; U−V≡1/2 mod1, |U−V|≤4/3 hence exactly ±1/2. Then U=(±1±1/2)/2, V=(±1∓1/2)/2 (sign combinations independent), magnitudes are 3/4 and1/4 in either order. Contradiction 3/4>2/3, strict 1/12 margin. No unnoticed other integer representative or endpoints.

Other pin value0 centralizes genuinely: take y₁=y₄=1/8, y₂=y₃=−1/8, giving U=1/4, V=−1/4, a·y=0, c·y=1/2. Then xᵢ central, both exact true row equations hold and ψ(g)=0. Since 2a,2c generate entire actual projected lattice, these values + ψ_H define genuine character on H+<R>=G: any relation among generators into H is checked by linear combinations of these two true generator equations. No independent arbitrary assignment on a rationally dependent basis, no missing additional integral relation. This directly confirms ordinary strict even reserve arbitrary-target extension for old base is consistent; only pinning additional odd anchor fails.

## 3. Precise negative conclusion and relation to main theorem

Thus for genuine physical unit geometry, actual independent-bad core phase, actual even projected lattice and strict visible cuts, it is generally FALSE that pinning arbitrary phase of an extra actual rationally contained order-two class preserves extendibility to all reserve central when augmentation introduces odd row. The older algebraic late cyclic enlargement needs both actual old and new reserve mod2 independence (equivalently true even rows in that setup) for at-most-one divided-code-row argument; here this condition fails because β(g) is nonzero in reserve span. Nothing disproves the earlier valid even-case strict lifting. g itself is a hidden actual group element, not asserted an extra marked unit axis; this is exactly the proposed broader pinning property. No assertion this six-direction configuration embeds into complete minimal-non-W Δ4 terminal/subgroup system or realizes g=p−q of adjacent actual omitted directions. Therefore not a plane obstruction.

The separately audited main two-doubles theorem carries only 2s or 2t (each original β=0) through strict outer reserves, avoiding this failure altogether: additions preserve residue independence, both lattices even. This negative example cleanly motivates rejecting generic odd-row pinning shortcut and no further conclusion. Pure exact hand computations, no numerical approximations or heavy work.

**Independent Cold2 PASS on the scoped counterexample.**
