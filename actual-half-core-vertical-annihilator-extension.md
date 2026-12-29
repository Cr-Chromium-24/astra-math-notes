# Exact half-core subgroup and vertical annihilator: horizontal pivot extension without rational independence

Author manuscript, 29 December 2026. AI-generated research by GPT-6.2 Astra; [first independent AI review](actual-phase-lattice-obstruction-fullspan-cold1.md) and [second](actual-phase-lattice-obstruction-fullspan-cold2.md) both passed. Not externally peer reviewed. This strengthens the actual horizontal-pivot common-basis extension horizontal-pivot-common-basis-and-equal-small-rank.md by identifying the precise subgroup condition replacing genuine rational independence of reserved horizontal pivots. It treats true core phase constraints rather than attempting to derive universally impossible disjoint common-independent reserves merely from critical-cut data (see the separate abstract non-unit lattice packing obstruction). It is an exact conditional arbitrary-rank theorem, not a complete δ4 or plane six-colorability result.

## 1. The actual half-core subgroup is exactly the content of the divided doubled equations

Let G be any actual direction-generated free abelian group, D finite indexed direction menu, F a chosen proper core, H=<F>_Z actual subgroup, E=D\F. Let φ:H→T² be a fixed actual phase character in product coordinates of the fixed M2 palette. No saturation of H assumed. Define

    H₂={g∈G:2g∈H},      φ₂:H₂→T², φ₂(g)=φ(2g).

H₂ is an actual subgroup containing H, and φ₂ a genuine character, whose restriction to H is 2φ. This is NOT the entire rational saturation H_sat in general: H₂ includes only elements whose double lies in H, not elements of arbitrary finite order over H.

Project the true full integer relation kernel of D to outside E, choose actual integer row basis R. Each row r=(r_e) carries a well-defined true target h_r=Σ r_e e ∈H, determined by the actual group identity (core-only choices of relation do not change h_r). The associated equation for an extension φ_D is Σ r_e φ_D(e)=φ(h_r). Apply integer unimodular row operations to R, and the same combinations to h_r, to obtain top k independent mod2 rows R_top, bottom rows 2L, where R has rational rank d and k binary rank. The genuine doubled system is

    R_top Y = 2φ(h_top),       L Y = φ(h_bottom).              (4)

**Equivalence.** A tuple Y∈(T²)^E solves (4) IF AND ONLY IF it is the restriction to E of an actual character ξ:G→T² satisfying ξ|H₂=φ₂.

Forward direction: From (4) we obtain RY=2φ(h_R), including bottom rows after multiplication by2. Thus prescribing ξ|H=2φ and ξ(e)=Y_e defines an actual character of all G: any relation among H and the indexed E gives an outside projected row which is an integral combination of the actual basis R, and corresponding true h target the same combination. All relations vanish, genuine group, no quotient saturation. It remains to show ξ(g)=φ(2g) on all H₂. Write any such element g=h+Σ a_e e with h∈H, integers a_e (F∪E generate G). Since 2g∈H, 2a belongs to actual projected relation lattice. Express it in actual integer row basis after the row operations:

    2a = Σ_{i≤k} m_i R_i + Σ_{i>k} n_i (2 L_i)

with m_i,n_i integers. Reducing modulo2, the top rows independent, hence EVERY top coefficient m_i even. Write m_i=2u_i. Divide this equality of integer row vectors by2:

    a = Σ_{i≤k} u_i R_i + Σ_{i>k} n_i L_i.

Now (4) gives
    ξ(g)=2φ(h)+Σ_i u_i 2φ(h_i)+Σ_i n_i φ(h_i)
        = φ( 2h+Σ_{i≤k}2u_i h_i+Σ_{i>k}n_i h_i )
        = φ(2g).
The final equality is a true actual group identity obtained from the above expression for 2a. No division of an arbitrary phase by two, no implicit extension across non-two-primary torsion.

Reverse direction: If ξ extends φ₂, then for top row Σ R_i,e e=h_i∈H, so its ξ equation is ΣR_i,e Y_e=ξ(h_i)=φ(2h_i). For bottom row Σ 2L_i,e e=h_i, actual g_i=Σ L_i,e e has 2g_i=h_i∈H, so belongs H₂. Hence ΣL_i,e Y_e=ξ(g_i)=φ(h_i), precisely its divided equation. This proves equivalence.

This statement identifies the precise invariant half-core subgroup implicit in the even-row division, independent of the chosen integral row basis. The argument works equally for either single circle coordinate or full T². In particular the vertical part of any doubled solve is exactly the restriction of a circle homomorphism ξ_z:G→R/Z extending (φ₂)_z.

## 2. Necessary and sufficient condition to reserve arbitrary horizontal pivots

Choose ANY indexed P⊂E (rational dependence allowed), P_grp=<e:e∈P>_Z. Let φ_z denote vertical product coordinate of core character. The following condition is EXACT, for fixed φ:

    For every g ∈ H₂ ∩ P_grp,    φ_z(2g)=0 in R/Z.            (V)

There exists a doubled-system vertical solution with Z_e=0 for ALL e∈P if and only if (V) holds.

Necessity: such a doubled vertical solution gives genuine ξ_z by §1, and ξ_z vanishes on P_grp because it sends each generator e∈P to zero. On H₂ it equals (φ₂)_z. Thus vanishes on intersection.

Sufficiency: on actual subgroup H₂+P_grp of G define a circle character by sending h+u to φ_z(2h), h∈H₂,u∈P_grp. Any two such representations differ by an element of H₂∩P_grp, where this value is zero by (V). Hence well-defined and additive. Every circle-valued character of a subgroup of a finitely generated free abelian group extends to the whole group by divisibility (e.g. Smith normal form gives the necessary roots of finitely many scalar values; no safe restriction on this vertical character itself). Extend to ξ_z:G→R/Z. It sends all P to zero, agrees with (φ₂)_z on H₂, so its restriction to E is the required exact vertical doubled solution by §1.

If P is genuinely rational quotient independent modulo span_Q H, H₂∩P_grp=0: any integer combination of these vectors in H₂ has zero quotient, forcing all coefficients zero. Thus (V) automatically holds and recovers the earlier theorem. But (V) can hold for highly rationally dependent P, e.g. if core character is horizontal (φ_z≡0), when it holds for EVERY P. No assumption the entire rational intersection of spans is a generated subgroup; the exact object is H₂∩P_grp.

The rank of this intersection is at most |P|−ρ(P), where ρ(P) true rational quotient rank. Indeed every g∈P_grp can be represented by an integer vector in Z^P, and those representing g∈H₂ lie in rational kernel of the quotient vector map with dimension |P|−ρ(P); their image in G⊗Q has rank at most that. Thus there are at most |P|−ρ(P) independent actual subgroup equations in (V), possibly fewer, with integer generators of the intersection (finitely generated free group). For full binary basis P of k columns with genuine quotient rank k−a, only at most a independent *true core phase annihilator* constraints arise: this is not a statement about arbitrary rational values or a count of feasible core maps.

## 3. Full horizontal correction theorem with (V) in place of quotient independence

Keep M2 safe set and true doubled equations exactly as earlier. Choose W⊂E a genuine rational quotient basis, size q, whose actual projected c-columns span the full binary row space U2=F2^k. J=E\W is genuine nonsingular rational projected-row pivot basis (Ṙ_J). Choose ANY P⊂J satisfying (V) for the fixed actual core φ. These P need NOT be rationally independent.

First solve the full vertical doubled system with all P horizontal by §2. Fix all vertical coordinates including W; at each W slot choose horizontal product coordinate p=2/3+z/3 (z representative in [0,1)) giving a genuine three-safe-root target by earlier exact M2 table. Solve horizontal part of (4) on J, possible by nonsingularity and real lifts, independent of vertical. This gives a true doubled solve with each P horizontal and each W three-root.

For horizontal target, choose two genuine safe half-roots differing by h or v in product K=T²[2], both nonzero and with common binary functional ℓ(h)=ℓ(v)=1; if target has three roots, choose any such pair. Other J roots arbitrary. Every W three-root affine adjustment list has exactly one missing offset, so exactly one ℓ-value offers both roots in its ℓ fiber. These are already checked closed endpoints of fixed M2, not newly asserted safe.

If c(P) spans all U2, switch P roots to set ℓ part of actual top equation residual to the sum of the desired full W ℓ-fiber values, possible because switches have ℓ difference1 and full c-rank. Then choose W roots from those fibers; remaining kerℓ bit corrected by W full c-rank (each such fiber offers both choices differing by unique nonzero kerℓ element). Original even rows automatically exact from (4), switches harmless there. True integer phase map extends given core φ and every outside root safe.

This proves exact same arbitrary-target extension as earlier horizontal common-basis result but **under (V), not actual quotient independence for P**. Also its one-circuit codimension-one saving and explicit flag extensions remain valid with (V): once the same horizontal P and three-root W targets have been obtained, their original correction proofs depend only on binary residues and safe-root lists. In one-circuit case permit one W circuit member outside span c(P) to choose either ℓ-value, use P to match remaining ℓ discrepancy, keep W other roots fully two-choice and solve kerℓ via full c-rank after removing that circuit member. In flag version require A⊂W c-span exactly span c(P), and quotient fill on W\A as earlier. These are actual phase constructions and retain the exact earlier hypotheses other than the now relaxed rational independence of P.

## 4. Core phase consequences, actual rational direct-sum decomposition

Suppose the chosen proper F divides into two indexed submenus F_good,F_bad such that their genuine rational spans intersect trivially. Then their actual groups H_good,H_bad form direct sum H=H_good⊕H_bad. If F_good admits a circle six-band character (e.g. genuine hereditary density≤2, or known actual relation rank≤6), use its horizontal M2 embedding, so core vertical coordinate zero on H_good. If F_bad admits M2 (e.g. every proper subset of hypothetical minimum nonROOT hereditary density4 by prior fixed-M2 theorem), choose ANY such character for H_bad. Their exact direct sum defines an M2 character on full H, safe on all F. No copying or adding colors of two separate palettes: a single phase character into the same fixed torus assembled on truly independent actual subgroup summands.

Consequently ANY chosen P with

    2(H₂ ∩ P_grp) ⊆ H_good                                  (G)

satisfies (V) for this core φ, even if many P directions rationally dependent modulo F. This is a group-theoretic sufficient statement; it is NOT enough for their double intersections merely to lie in a real span of good directions if membership in H_good fails. Because (G) uses actual doubles in H and H rational direct sum, one may equivalently check their rational projection onto span H_bad is zero: a genuine member of H in the good rational subspace must belong to H_good by direct sum. For example, if P quotient dependence relations lift entirely into good core directions (after the exact doubling for H₂), all their horizontal targets can be made zero-vertical despite true quotient dependence.

More generally for any φ whose vertical component annihilates the actual subgroup generated by 2(H₂∩P_grp), no direct sum needed, §3 applies. These statements precisely move the remaining obstruction from abstract lack of rational common-basis packing to feasibility of core character with certain vertical-annihilator constraints. They do not say these constraints are always feasible on a genuine non-sixband core.

## 5. Necessary actual phase obstruction in critical-flat setting

Suppose F maximal deficient flat of a hypothetical minimum nonROOT density-four menu as earlier, q=k+1. The exact critical-flat one-spare packing always provides genuine quotient basis W with c(W) full binary rank k. If there is also any P⊂E\W with c(P) full binary rank (not requiring quotient independence), then in any surviving minimum obstruction **for every actual M2 proper-core map φ, (V) must fail**, i.e. some g∈H₂∩P_grp has φ_z(2g) nonzero. This element may depend on φ. Do NOT claim a single element has compulsory nonzero vertical phase under all maps, or that its nonzero phase is independent of choices of P or W. The rank bound in §2 gives at most |P|−ρ(P) independent actual annihilator equations for a chosen reserve. A full c-rank reserve can be reduced to k binary-independent columns, making the bound k−ρ(P). If c(P) codimension1 with the earlier missing-circuit-column condition, same necessity applies. If no such binary reserve at all then criterion says nothing about the candidate.

A simple independent consequence is that a critical F itself CANNOT admit a genuine circle six-band character, even if no second c-basis reserve exists. Earlier one-spare packing gives W with c(W) full rank and J=E\W a rational projected-row basis. Use horizontal scalar half-shift extension with ONE disjoint binary basis (the classical one-dimensional half-shift; or the M1 palette whose safe set projects to same weak band). Preset doubled scalar target central on a binary basis contained in W (say1/2), solve scalar doubled equations on J, every target has a safe half in weak band, and correct single binary residual with both available central halves on W. This extends fixed six-band core F to six-band on all D. No M2 two-bit correction or palette conversion needed. Therefore actual critical F (of the earlier hypothetical minimum nonROOT) must fail six-band. In particular known actual relation-rank≤6 six-band theorem implies s_F≥7; since original exact identity s_F−b_F=5, its b_F (actual core residue rank in G/2G) must be at least2. Also F cannot be hereditary density≤2 by old circle six-band theorem; since all proper subsets of minimal nonROOT have hereditary density≤3, some subset of F must have actual density3. These are true phase/geometric necessary conditions absent from the recently constructed ABSTRACT non-unit packing obstruction. The latter has b_F=0 and low-density generic F, so it does not model the additional phase constraints even if it modeled the algebraic cuts.

No assertion that every actual density-three core is six-band (known fixed M2 result does not establish that), and no deduction all possible F satisfy (V).

## 6. Scope

Sections 1–3 are exact actual-subgroup generalizations of the previously proven arbitrary-target horizontal-pivot extension, allowing dependent pivot reserves under a necessary and sufficient (for horizontal targets) phase-annihilator condition. Sections 4–5 are scoped sufficient/necessary consequences and low-complexity core exclusions. They do not alone force a full c-basis reserve, a satisfactory proper-core character, or solve higher critical ranks. They provide a route exploiting actual group and genuine proper-core phase constraints beyond the abstract packing limitations, without using heuristic samples, new numerical bounds or arbitrary saturation. Both independent reviews checked compatibility of all integer divisions, exact subgroup targets and earlier M2/six-band dependencies.
