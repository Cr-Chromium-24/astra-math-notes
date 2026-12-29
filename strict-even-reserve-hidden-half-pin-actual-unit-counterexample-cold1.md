# Independent Cold1: exact planar-unit hidden-half pin obstruction under strict reserve cuts

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. This working manuscript or review is not a peer-reviewed publication. Review date: 30 December 2026 (Beijing).

**Verdict: PASS.** Source `strict-even-reserve-hidden-half-pin-actual-unit-counterexample.md`. Independently recomputed the genuine six-unit example and actual lattice, exact parity/strict-cut and phase contradictions. No numerical approximation needed. This is a negative counterexample to an extra proposed pinning lemma with a new ODD projected row, not failure of the established EVEN cyclic carry, not a counterexample to the actual q3 theorem, and not a whole-plane coloring obstruction.

## 1. Genuine distinct planar unit axes and exact subgroup

Let b=1/(2√2)>0, u=√(31/32)>0. Then b²=1/8, u²=31/32, (b/2)²=1/32, u/b=√31/2 irrational. h₁=(2b,2b), h₂=(2b,−2b); norm²=8b²=1. r₁=(b/2,u), r₄=(b/2,−u), r₂=(u,b/2), r₃=(−u,b/2); all norm²=b²/4+u²=1. Within each pair of axes neither vector equal nor negative: same positive nonzero coordinate, opposite sign of other coordinate. Between pairs, absolute slope values 1, (u)/(b/2)=√31 and its reciprocal distinct. Hence all six genuine distinct unoriented unit directions. h₁,h₂ linearly independent even over reals, so actual H=<h₁,h₂>_Z free rank2 with these as true Z-basis. G=H+<R>_Z⊂R² torsion-free, R={r₁,r₂,r₃,r₄}.

For any genuine projected row n=(n₁,...,n₄) into H write actual anchor m h₁+n' h₂, m,n'∈Z. Divide physical coordinates by b:
  (n₁+n₄)/2 +(n₂−n₃)u/b=2(m+n'),
  (n₂+n₃)/2 +(n₁−n₄)u/b=2(m−n').
Since u/b irrational, n₂=n₃ and n₁=n₄. Rational parts give n₁=n₄=2(m+n'), n₂=n₃=2(m−n'). Conversely for every m,n'∈Z those actual coefficients solve both coordinate equations exactly. So genuine projected lattice exactly
  ℛ=2Z a ⊕ 2Z c, a=(1,1,1,1), c=(1,−1,−1,1),
with 2a·r=h₁ and 2c·r=h₂. These are actual generator relations with integer anchors, not merely full rational span. No other row, all even. Equivalence between even projected lattice and actual residue independence: any binary relation of R in G/(H+2G) lifts to an integer sum of R equal modulo 2G to H. Write 2G using generators H+R, subtract even R coefficients, obtain same nonzero parity row into actual H, impossible. Thus R genuinely β-independent modulo H+2G.

Relative rational direction quotient rank2, exact rational parallel pairs {r₁,r₄},{r₂,r₃} with opposite quotient images (r₁+r₄=(b,0), r₂+r₃=(0,b) belong rational H span). Nonloops because H rational span=bQ² and each r_i has coordinate ±u whose ratio to b irrational. The two quotient lines independent (irrational coordinate axes; or rank=4−rankℛ=2 with above two within-pair dependences). Even divided code M=(ℛ/2) mod2=span{1111} exactly, since a,c reduce equal. For each proper nonempty X⊂R, g_M(X)=0 and ρ(X)≥1. Whole R g=1, ρ=2. Hence all strict reserve cuts g_M(X)≤ρ(X)−1 for nonempty X. Does NOT incorrectly treat true lattice divided by2 as itself projected actual group. This is genuine strict old even-reserve hypothesis.

## 2. Actual hidden half with pinned incompatible root

Compute g=Σr_i=(b,b)=h₁/2 actual in G. Thus 2g=h₁∈H, g∉H (unique real H-basis coordinates 1/2,0 noninteger), exact cyclic order2 modulo H. β(g)=Σβ(r_i)≠0 because actual independent residue set. Enlarged H+Zg makes true projected row a anchored at g, all coefficients odd. Therefore augmented row lattice NOT even and reserve residues no longer independent there. This is the precise failure excluded by old even cyclic enlargement theorem; strict old RS holds as established. (Rational ranks unchanged by adding g since g∈V_H.) 

Choose genuine ψ_H(h₁)=0, ψ_H(h₂)=1/2 on free H; core noncentral only h₁, independent-bad P. Cyclic order2 gives both g phases 0 and1/2 extending this fixed ψ_H (exact relation 2ψ(g)=ψ_H(h₁)=0), and each extends consistently to G by divisibility without central constraints.

Suppose ψ(g)=1/2 pinned and all R central C_arc=[1/3,2/3] mod1. Choose real reps x_i∈C_arc and y_i=2x_i−1∈[−1/3,1/3], exact including endpoints, x_i=(1+y_i)/2. Actual undivided row equations:
  2a·x ≡ ψ_H(h₁)=0,
  2c·x ≡ ψ_H(h₂)=1/2 (mod1).
Since sum a_i=4,sum c_i=0, equivalent a·y≡0,c·y≡1/2 (mod1). Pin g=Σr_i gives g phase Σx_i =2+(a·y)/2 mod1. Equals1/2 iff a·y odd integer. Since |a·y|≤4/3, necessarily a·y=±1. Set U=y₁+y₄,V=y₂+y₃, U,V∈[−2/3,2/3]; a·y=U+V, c·y=U−V. Congruence c·y≡1/2 and |c·y|≤4/3 imply c·y=±1/2 (next representatives ±3/2 excluded). Thus U,V=(±1 ±1/2)/2,(±1 ∓1/2)/2, same chosen sign of first term; one magnitude3/4, other1/4. 3/4−2/3=1/12>0 contradicts exact CLOSED interval. No issue central endpoints or arbitrary sign reps. Since genuine row presentation includes g, no missing relation can rescue it.

Other phase0 does allow central reserve: y₁=y₄=1/8, y₂=y₃=−1/8, all in I; U=1/4,V=−1/4, a·y=0, c·y=1/2. x₁=x₄=9/16, x₂=x₃=7/16, central. Then actual row equations satisfied: 2a·x=4≡0, 2c·x=1/2. Σx_i=2≡0 pins g=0. Exact actual projected lattice generated by 2a,2c, so this gives genuine character on H+<R> with stated core values; not just formal equations missing actual lattice index. Thus imposed core character itself is consistent and centralization works for alternate g. Prior even theorem unchallenged.

## 3. Scope and relation to separate main theorem

The proposition refuted is arbitrary pinning of EXTRA actual g rationally contained already over H, finite cyclic order2, nonzero β in reserve span, whose augmentation introduces odd relations, under old strict RS cuts and independent-bad P. It remains true that *if augmented true projected rows stay even and appropriate actual residues independent*, one extra cyclic row increases visible code support rank at most1, strict RS absorbs it. Here that crucial hypothesis fails; cannot salvage by ignoring added odd row or pretending β(g)=0. Genuine physical planar unit geometry, strict cuts and actual core character alone do not guarantee arbitrary hidden-half pin success. 

The example does not exhibit the complete q3 Δ4 terminal, actual single-deletion index1, a compatible p−q of genuinely swapped unit directions or any larger peeling chain. No failure of P or W for its whole finite menu (in fact centralization of R over chosen core at g=0 works). No whole-plane contradiction.

The separate new ambient-independent q3 proof carries ONLY actual double vectors 2s,2t whose ambient residue β=0, so projected rows into augmented stage bases remain even and strict RS works. This example is a useful independent reason not to replace that proven doubled-anchor carry by a universal odd half-pin argument. Main theorem neither needs terminal g=s−t actual membership nor preserving its phase. Fully independent arithmetic PASS.
