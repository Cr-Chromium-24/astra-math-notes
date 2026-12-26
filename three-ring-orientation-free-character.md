# Orientation-free three-ring character coloring

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

**Frozen 26 December 2026; independently checked twice; self-contained group proof; scope: rooted three-ring path and square selectors, not an unrestricted six-color result.** Extends the character lemma in `square-nine-paths-character-divisibility.md`, which selected the two leaf steps. No restrictions on actual cross phases in the new lemma.

## 1. An equivariant phase coloring for every nonzero step

Let T=R/Z, γ∈T nonzero. There exists a (not necessarily measurable) map f:T→Z/3Z with

    f(u+1/3)=f(u)+1,
    f(u+γ)≠f(u)  for every u.

Proof. Work on each coset of the countable subgroup J=⟨γ,1/3⟩, choosing an origin.

If ⟨γ⟩∩⟨1/3⟩={0}, write each element of J uniquely as nγ+j/3, with n modulo the order of γ if finite and j modulo 3. Properly 3-color the γ-step graph on ⟨γ⟩ (an infinite path for infinite order, a finite cycle or matching for finite order≥2). Define f(nγ+j/3)=g(nγ)+j. This is well-defined and has both properties.

Otherwise ⟨1/3⟩⊂⟨γ⟩. Since γ here is an element of T, this requires γ finite order N=3m. Write mγ=s/3 with s=1 or 2. Choose m increments δ_i∈{1,−1} whose sum modulo 3 is s. For m=1 choose the required sign. For m≥2, sums m−2k for k=0,...,m include every residue modulo 3, so such a choice exists. Define g(0)=0 and extend the increment word periodically on integer positions n with period m. Then g(n+m)=g(n)+s, and g(n+3m)=g(n), so f(nγ)=g(n) is well-defined. Since mγ=s/3, one has f(u+1/3)=f(u)+1 (if s=2 then 1/3=2mγ in T and 2s=1 modulo 3). Every γ step changes the color. This proves the claim.

The same extension works in an arbitrary phase subgroup where 1/3 is present, or simply restrict from T. No angular geometry is needed.

## 2. Orientation-free path lemma

Let H be the finitely generated shifted angular group of a fully rooted three-ring path. Middle self step B, leaf self steps A and C, cross displacement pairs {0,d} to the first leaf and {0,e} to the second. Suppose a group character χ:H→T maps ANY TWO self steps to either 1/3 or 2/3, and maps the remaining step to a nonzero γ, without a band-size assumption. Then the path is 3-colorable independent of χ(d),χ(e).

If the remaining step is the middle B, first use §1 on middle phase u. For a leaf with cross phase δ, at each u∈[0,1/3) choose a color other than the middle f(u) and f(u+δ); at least one remains. Extend to u+j/3 by adding j modulo 3. The two forbidden central colors both rotate by j, so all cross edges proper; the leaf self phase ±1/3 also proper. Treat both leaves independently.

If the remaining step is one leaf, first use §1 for that leaf phase. A middle site u has two corresponding first-leaf neighbors u and u−δ in the shifted gauge, so choose its color against those two, equivariantly exactly as above. The middle self phase ±1/3 is proper. Then color the other leaf against the middle, using the same equivariant rule. This works regardless of which leaf was first. All phase colorings pull back via χ; choose separate coset origins for the actual angular group in R/Z. No relation between the cross phases is required.

The argument also works when all three phases are ±1/3. It is a general extension of the prior phase-band lemma, not a claim that arbitrary rank-one paths are colorable.

## 3. Character existence and square implications

For any selected pair of self steps X,Y put K=⟨X,Y⟩. If X,Y∉3K and the third Z∉3K, then the preceding lemma applies, regardless of positions of these three self steps.

If Z∈K, choose a functional K/3K→F3 nonzero on all three nonzero vectors (three proper linear hyperplanes cannot cover an F3 vector space, since they all contain zero). If Z∉K, choose a functional nonzero on X,Y; extend the associated character on K to K+⟨Z⟩ with χ(Z)≠0. When Z infinite order modulo K, its phase is free. Otherwise its relative order r≥2 gives one equation rχ(Z)=χ(rZ) with r possible roots, at least one nonzero. Extend further to H using circle divisibility (adjoin generators one by one and solve the analogous cyclic equations, or choose a free value for infinite relative order). Thus the self phase condition holds. The argument includes torsion of K, Z, and H.

For rational rank one with nonzero free coefficients a,b,c, in any fixed generator of the relevant free angle group, take absolute values of the coefficients (not of ordinary angle itself). If v_3(a)=v_3(b)=r and v_3(c)≤r, the pair and third satisfy this criterion: the free projections of K are gcd(a,b)Z, with valuation r, so every free projection of 3K is divisible by 3^{r+1}; none of the three considered steps can lie in 3K. This proof ignores torsion only for the sufficient nondivisibility tests.

Therefore in a residual rank-one square with all five non-torsion selfs, **no selectable triple can contain two equal 3-adic free-coefficient valuations whose third valuation is at most that repeated value, irrespective of middle/leaf orientation**. In particular, if a repeated value occurs with at least two other lower-or-equal values at distinct sites (outside the repeated pair), one of the two completed triples is among the nine selectable triples and colors. If three sites have equal valuations and their triple is selectable, it colors too. The only unavailable triple is the all-core triple. This restricts repeated nonminimal valuation patterns, but leaves e.g. five distinct valuations or a minimum attained exactly twice; no complete arithmetic exclusion.

**Credits.** Earlier root character/divisibility and noncollapsing angular-star lemmas. New feature is a proper γ-step coloring equivariant under thirds for an arbitrary nonzero phase, reversing the leaf-to-middle construction if necessary, and thereby eliminating the orientation/band restriction on the third step. No computational proof required.

## 4. One-cross quotient refinement

The same equivariant phase lemma colors a two-ring pair if one self phase is ±1/3 and the other merely nonzero, for arbitrary cross. Consequently a three-ring path with infinite-order leaf C colors if some character χ kills its doubled cross displacement e and sends one of A,B to ±1/3, the other nonzero. Color the A,B pair via the two-ring equivariant construction, lift to the angular group, then every C site sees one center color and its infinite self-step paths have arbitrary two-lists (hence extend). This arguments does not require that the quotient preserve the C self step.

In a rank-one free quotient with nonzero absolute self coefficients a,b,c and cross coefficients d,e in Z (torsion ignored), if v3(e)>max(v3(a),v3(b)), project to R/Z by χ(t)=1/3^(r+1), where r=max(v3(a),v3(b)), for a free generator t and trivial on torsion. Then e vanishes and the self step of valuation r has phase ±1/3 while the other is nonzero. Thus any rank-one path with infinite self leaves that fails coloring must satisfy both v3(e)≤max(v3(a),v3(b)) and v3(d)≤max(v3(b),v3(c)). Zero cross free coefficients are treated as v3=∞. This is a further sufficient condition rather than an all-path obstruction.
