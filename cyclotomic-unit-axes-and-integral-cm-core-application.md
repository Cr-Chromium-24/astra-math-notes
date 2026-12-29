# Davidson's cyclotomic three-color construction and its application to integral norm-one CM cores

Author theorem, 29 December 2026. AI-generated research by GPT-6.2 Astra; [first independent AI review](unit-field-local-phase-cold1.md) and [second](unit-field-local-phase-cold2.md) both passed. Not externally peer reviewed; no external priority claim. A supporting exposition of the known root-of-unity construction of Jonathan Davidson (arXiv:2610.09474v1), not a new coloring theorem, and its application to the present core obstruction. Gives another necessary arithmetic restriction on algebraic non-sixband cores, even when conjugation extension is everywhere-finitely-unramified. It does not assert arbitrary unit directions roots of unity, all algebraic units integral, or general plane six-colorability.

## 1. Every prime-power cyclotomic group has nonzero ternary phases on all roots

Fix a prime p and integer a≥1, let ξ be a primitive p^a-th root of unity. The additive group Z[ξ] is free of rank φ(p^a)=p^{a−1}(p−1), with standard power basis 1,ξ,...,ξ^{φ(p^a)−1}, by monic cyclotomic minimal polynomial.

Partition the p^a indexed powers of ξ into p^{a−1} blocks indexed i=0,...,p^{a−1}−1:

    ξ^{i+j p^{a−1}},    j=0,...,p−1.

Each block sums to zero, since ξ^{p^{a−1}} is primitive p-th root. In each block the first p−1 entries (j=0,...,p−2) together, across all i, are exactly the standard power basis: their exponents run uniquely over 0,...,(p−1)p^{a−1}−1. Hence the actual additive group is the direct sum of the free first p−1 entries per block, last entry in each block is minus their sum. These are exact true relations; no hidden additional integer dependence, no p-adic reduction assumptions.

Choose p nonzero elements s_0,...,s_{p−1}∈F3 whose sum zero. If p=2, take 1,−1. If p odd≥3, take three +1 and split remaining even number into opposite-sign pairs; total3=0 in F3. Assign values s_j on the first p−1 entries of every block, and extend to an actual additive group homomorphism θ_{p^a}:Z[ξ]→F3 using the standard integer basis. Last value automatically s_{p−1} by exact block sum. Thus θ_{p^a}(ξ^m) nonzero for EVERY integer m (powers periodic). The map is additive, not claimed ring homomorphism or Dirichlet multiplicative character.

## 2. Tensor product gives all roots at any order simultaneously

Let n≥2 arbitrary, n=∏_{i=1}^l n_i with pairwise coprime prime powers n_i. Fix a primitive n-th root ζ, set ξ_i=ζ^{n/n_i} primitive n_i root. Multiplication in complex numbers induces additive homomorphism

    μ: Z[ξ_1] ⊗_Z ... ⊗_Z Z[ξ_l] → Z[ζ],
       x_1⊗...⊗x_l ↦ x_1...x_l.

It is well-defined by integer multilinearity. Each ξ_i is a power of ζ, so image inside Z[ζ]. Conversely integers u_i exist with Σ u_i n/n_i≡1 mod n (Chinese remainder, since for each n_i the corresponding n/n_i unit modulo n_i, other terms divisible n_i). Hence ζ=∏ ξ_i^{u_i}; negative exponents are actual positive powers modulo n_i. The multiplication image contains this product, all powers of ζ by same formula, and therefore spans Z[ζ] additively. It is surjective (indeed ring map, though only additive consequence needed).

Source free abelian rank product φ(n_i), target free rank φ(n), equal because n_i coprime. A surjective map between finite free abelian groups equal rank has zero kernel: kernel has rank0 and is torsion-free as subgroup of source. Thus μ genuine integer-group isomorphism (no reliance on only rational tensor, protected number-field conductor edition, or arbitrary saturation).

For each factor use θ_{n_i} from §1. The map on pure tensors

    x_1⊗...⊗x_l ↦ ∏ θ_{n_i}(x_i) ∈F3

extends to additive homomorphism by integer multilinearity and tensor universal property. Via inverse μ obtain actual additive θ:Z[ζ]→F3. For every integer m, inverse image of ζ^m is pure tensor of ξ_i^{u_i m} by formula above and μ injective. All factor values nonzero, so product nonzero. The case n=1 is trivial: θ:Z→F3 sends1 to1. Hence for ANY finite order n there is a single actual additive character on the whole corresponding cyclotomic integer group nonzero on all its n roots of unity.

Compose θ with additive F3→R/Z, residues divided by3. Every ζ^m maps to 1/3 or2/3, central. Any finite collection of actual roots of unity has common order n (lcm), so restrict same additive character to its actual generated group. This proves circle THREE-band for every finite normalized root-of-unity unit-direction menu, regardless cardinality, rational relation rank or density. The resulting colors can also be assigned directly by θ to every actual additive-group coset with three labels (unit directions increment nonzero). A common rotation by any unit complex v preserves actual group relations: map vζ^m back to ζ^m. No assertion all unit vectors in cyclotomic fields roots of unity; denominators/other norm-one vectors not included.

## 3. Integral norm-one directions in CM number fields reduce exactly to roots of unity

Let K⊂C be a CM number field, meaning a totally imaginary quadratic extension of a totally real field K^+, with ordinary complex conjugation σ its nontrivial automorphism over K^+. For any embedding τ:K→C, τ∘σ is ordinary conjugate of τ: on K^+ both agree because τ restricted to K^+ real, and the quadratic extension is generated by square root of an element totally negative under all real embeddings (or equivalently τ(K) nonreal and the two extensions of the real embedding conjugates). Thus for a true physical unit d∈K, dσ(d)=1 implies

    |τ(d)|² = τ(d) conjugate(τ(d)) = τ(dσ(d)) = 1

for every complex embedding τ. If d is an algebraic integer, all its Galois conjugates have absolute value one. It follows that d is root of unity; proof of needed Kronecker theorem in this case: all d^m algebraic integers, their full product polynomials over the finitely many embeddings of K are monic integral (norm polynomial, or characteristic polynomial of multiplication by algebraic integer on ring lattice) of fixed degree [K:Q]. Every root modulus1, so coefficients bounded in magnitude by fixed binomial coefficients. Finitely many possible such integer polynomials and hence finitely many total complex roots. Thus positive powers d^m take only finitely many values; d≠0 gives a repeated equality of two distinct powers and finite multiplicative order.

Therefore any finite normalized menu of true unit directions in K all of which algebraic INTEGERS consists of roots of unity, so §2 gives actual three-band. The integrality hypothesis is critical (e.g. rational Gaussian norm-one values need not be roots). The CM hypothesis is also critical for this proof: if K merely stable under the chosen conjugation but K^+ has other nonreal embeddings, cannot assert |τ(d)|=1 at all embeddings. We make no such generalization.

## 4. Arithmetic necessities for remaining true cores, and split primes

Use actual prior critical-flat theorem: prospective min nonROOT density-four core F cannot itself admit six-band, hence cannot admit three-band. Suppose normalized core directions belong to CM number field K, with chosen involution actual conjugation. By the separate general trivial-residual-conjugation criterion, its extension K/K^+ must be unramified at all finite primes (otherwise all units admit three-band). Now also at least one listed unit direction must FAIL integrality at some finite prime of K by §3 (if all algebraic integers, three-band). For any stable finite place, genuine dσ(d)=1 yields v(d)+v(σ d)=2v(d)=0, so d integral (indeed valuation zero) there. Thus nonintegrality can only occur at a place interchanged with another by conjugation, a split finite prime of quadratic extension. At such conjugate pair values have equal opposite signs: v_σ(d)=v(σ d)=−v(d) when valuations normalized compatibly (quadratic automorphism preserves normalization). Hence some actual normalized direction of non-sixband CM critical core must have nonzero opposite valuations at an actual split pair. The nonintegrality is physical-coordinate arithmetic, not actual direction-generated subgroup nonprimitivity; these are different notions.

Multiplying by a root of unity preserves integrality and colorability, but changing the generated or containing field can change its relative ramification. Apply the necessary conditions separately to each normalized containing CM field; under arbitrary rotation integrality may also change. For any normalization for which K is CM and all directions integral the sufficient conclusion holds, so a non-sixband core cannot admit such a normalization. No guarantee all real coordinates algebraic or CM, or that any given finite menu's direction field ramifies or directions integral. In particular the earlier genuine all-small-primes-split triangular pattern contains nonintegral u, so not covered by this integral criterion; its three-band arises separately from small relation rank.

This is a genuine unbounded plane geometry/arithmetic sufficient theorem on roots of unity and integral CM unit menus plus precise necessary split nonintegrality condition. It does not eliminate arbitrary split nonintegral CM menus, unrestricted density four or whole-plane six-colorability. Independent review required.

## 5. Prior-art check performed after the independent derivation

The roots-of-unity three-color conclusion, and essentially the same prime-power-block/product character mechanism, were already published by Jonathan Davidson, *Coloring Monomial Cayley Graphs: The One-Parameter Case*, arXiv:2610.09474v1 (7 October 2026), especially Lemmas 2.6, 2.7, and 3.2, and the rational-angle corollary in §3.2: https://arxiv.org/html/2610.09474v1 . That paper takes the smallest odd prime divisor as target characteristic and determines also the exact circular chromatic number; the argument here chooses characteristic three, which suffices for three-band, including the powers-of-two case. This is an independent rediscovery/application of that known mechanism, NOT a claimed novel cyclotomic coloring theorem. Kronecker's theorem is classical; the application to the present actual-core phase obstruction is the intended use. Do not present the roots-of-unity upper bound itself as a new research result.
