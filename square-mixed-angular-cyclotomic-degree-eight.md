# Mixed torsion angular-field rotation degree at most four; cyclotomic degree at most eight

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026, new structural unit-branch restriction independently checked twice. Strict scope: rank-one finitely generated angular group of the exact square residual (or abstract actual chord geometry satisfying the same hypotheses). Does not eliminate algebraic-unit branch, rank8, or plane. Uses prior rank-one full angular reduction and unit local α2=α3=0 to exclude torsion self order4. A new exact Galois eigenspace calculation bounds the extension over the union of cyclotomic fields.

## 1. Mixed pair lemma under a Galois rotation

Let K=Q(μ∞), the field obtained by adjoining every root of unity. Let t algebraic non-torsion, every angular unit a root of unity times an integral power of t. The full group includes each self half-angle unit x_i and actual single cross angle z_ij (adjoining these halves does not change rational rank). Let a particular rotation automorphism σ of K(t) fixing K satisfy σ(t)=ξt with ξ root of unity. Write λ=ξ^m for x=ηt^m (infinite self), and ν=ξ^p for cross z=ρt^p. Suppose x is actually crossed to a torsion self half-angle x0, and x0² has order not equal to 4. Set A=x0−x0⁻¹, nonzero and in K. Chord law is exactly
    A² + (1+A²)(x−x⁻¹)² − A(x−x⁻¹)(z+z⁻¹)=0.
Expand:
    −2−A² + (1+A²)(x²+x⁻²)
      − A xz − A xz⁻¹ + A x⁻¹z + A x⁻¹z⁻¹ =0.

**Claim:** λ⁴=1.

Suppose λ⁴≠1. Then 1,λ²,λ⁻² are three distinct eigenvalues for σ. Also −2−A²≠0: at the actual circle embedding A=2i sin α0, so A²=−2 would give self rotation x0² of exact order 4. The terms of the expansion have σ eigenvalues 1,λ²,λ⁻²,λν,λν⁻¹,λ⁻¹ν,λ⁻¹ν⁻¹. σ is finite order, fixes eigenvalues (because they are in K), and distinct eigenspace sums must vanish separately. This follows by applying σ^j and averaging against each eigenvalue's inverse powers; no linear independence of t powers over K is assumed.

The nonzero constant term in eigenvalue 1 needs another term of that eigenvalue. Neither self-square term qualifies; thus ν=λ or λ⁻¹. Invert cross z if needed, harmless to chord trace, to take ν=λ. Since λ has order >4 or order not dividing4, ν≠1 and cross is infinite order.

Now the λ² eigenspace equation and λ⁻² equation respectively are
    (1+A²)x²−A xz=0,
    (1+A²)x⁻²+A x⁻¹z⁻¹=0.
They imply 1+A²≠0 (otherwise nonzero A,x,z would violate first), z=H x and z⁻¹=−H x⁻¹ with H=(1+A²)/A. Multiplying gives H²=−1. The eigenvalue-1 equation is
    −2−A²−A xz⁻¹+A x⁻¹z=0.
Substitute z=Hx, z⁻¹=−H x⁻¹: the expression is −2−A²+2A H=A² ≠0, contradiction. This proves λ⁴=1, without any nonarchimedean valuation or arch modulus bound.

The argument assumes only finite-order rotation σ fixing K and actual mixed pair chord equation. If torsion x0² order4, the constant term can vanish and this proof does not apply. In the remaining algebraic-unit rank-one square, prior local α2=0 excludes order4 for any torsion self, so the hypothesis holds.

## 2. Rotation subgroup exponent at most four

Suppose every infinite self root has an actual cross to some torsion self of order not4. Then §1 gives σ⁴(x_i)=x_i for all infinite selfs, and torsion selfs are fixed from the start. Every actual cross trace z+z⁻¹ now fixed by σ⁴ through exact chord law. If z is non-torsion and σ⁴(z)=η z, η root of unity, trace equation gives
    (η−1) z²=1−η⁻¹.
If η≠1 then z²=η⁻¹ is a root of unity, contradiction. Thus σ⁴ fixes all non-torsion crosses too; torsion crosses automatically fixed. Choose t generator of the actual enlarged angular group's free factor, so t itself is a product of the finitely many self/cross angular generators and a torsion unit. Therefore σ⁴(t)=t. All such rotations have order dividing4.

In full-square K5-minus-outsider-edge geometry, this adjacency hypothesis holds with at least two torsion self roots and at least one infinite self root: each root has at most one absent cross, so any infinite self has some torsion neighbor. It also holds with exactly one torsion self if that root is core. It need not hold for the unique torsion outsider and the other outsider.

## 3. Galois degree when an adjacent torsion pair has infinite cross

Assume in addition some actual crossed pair of torsion self roots has non-torsion single cross z0=ζ t^p, p≠0. Its exact chord trace lies in K. Thus over K, z0 has degree at most2, and every K-conjugate of z0 is z0 or z0⁻¹. For any K-embedding of K(t) into an algebraic closure, the image t' then satisfies (t')^p=t^p or (t')^p=ζ⁻² t⁻p. Consequently t'=ηt or ηt⁻¹ with some root of unity η, all such roots already in K(t). This proves K(t)/K finite normal separable, even though K itself infinite. Sending z0 to one of two values gives subgroup fixing z0 of index≤2. Every automorphism in that subgroup is rotation t↦ξt; conversely any automorphism with inversion form cannot fix z0 unless t is torsion, because p≠0. Thus rotation subgroup is exactly kernel, finite cyclic (inject into roots of unity by image ratio and all roots fixed). By §2 its order≤4. Therefore
    [K(t):K]≤8
(and ≤4 if z0 already belongs to K).

In remaining square layouts:
- exactly two infinite self roots: the three core selfs torsion and their actual mutual crosses non-torsion by the earlier torsion-pair bridge exclusion; degree bound applies;
- exactly three infinite selfs, one or two outsiders infinite: two torsion selfs adjacent, and any torsion actual cross between them plus a genuine selected path with an infinite third would color by the earlier torsion-pair bridge. Such selected path exists in the nine-path list: for core+outsider pair use the cycle path with that outsider leaf and the torsion core as middle, whose other core is infinite; for two cores use one outsider path on their pair. Hence that actual cross is non-torsion in a residual obstruction, and degree bound applies;
- exactly three infinite selfs all core: the two torsion outsiders are the absent pair. §2 still bounds any possible rotations, but no adjacent torsion pair cross is available to establish dihedral Galois degree. No degree claim for this layout.
- exactly four infinite selfs with one torsion core: §2 applies to rotations, but §3 lacks torsion pair. One torsion outsider may also fail adjacency for other outsider. No full four/five-infinite degree conclusion.

## 4. Further order-four rotation restriction (for future arithmetic)

If λ=±i on a mixed pair, the same nonzero constant term gives ν=λ after cross inversion, hence z/x=H is fixed by σ. In this case the constant eigenspace equation is
    A(H−H⁻¹)=2+A².
Thus H−H⁻¹=A+2/A. Since H is an angular algebraic unit under the residual algebraic-unit generator assumption, H−H⁻¹ is algebraic integer. Any finite place with v(A)>0 must satisfy v(A)≤v(2). Indeed if v(A)>v(2), 2/A has negative valuation and is the unique lower than positive v(A), impossible. For torsion self x0², v(A)>0 occurs precisely at primes over p when its order is pure p-power. If p odd, v(2)=0 contradicts this. Pure 2-power self orders are already ruled out by α2=0 in the algebraic-unit residual. Hence every torsion self adjacent to an infinite self with order-four rotation must have non-prime-power order.

At actual unit-circle embedding put s=|A|=2|sin α0| and H unit modulus. Then |H−H⁻¹|≤2 gives |2−s²|≤2s, so s≥√3−1 and torsion radius r0=1/s≤(√3+1)/2. The same bound holds at any embedding for which |σ'(t)|=1 (there H also lies on unit circle), using absolute conjugate radius. If H itself were torsion, the bound would hold at EVERY cyclotomic multiplier embedding of x0². For self order M, largest conjugate radius is 1/(2sin(π/M)); for M≥9 this exceeds (√3+1)/2, since sin(π/9)<π/9<√3−1 over 2 (equivalently sin<1/(√3+1)). Thus M≤8. The only non-prime-power order in 2..8 is M=6. In that case A²=−1, and the eigenvalue −1 equation of the mixed expansion is −A xz+A x⁻¹z⁻¹=0, giving (xz)²=1. But σ(xz)=−xz since λ=ν=±i, contradicting that σ fixes roots of unity. Therefore H must be non-torsion in this residual order-four situation. This gives an additional synchronized conjugate unit-modulus flag through the equation H−H⁻¹=A+2/A, not a full contradiction.

All these are algebraic necessary conditions of the remaining restricted square. No full nonexistence claim. No external computations.
## 5. Exact degree index and degree-four synchronized threshold refinement

An algebraic-unit non-torsion angular unit z with |z|=1 cannot itself lie in K=Q(μ∞). If it did, choose a finite cyclotomic field containing z. Complex conjugation is central in its abelian Galois group; z̄=z⁻¹ implies every conjugate has modulus one. Kronecker theorem for algebraic integers then makes z a root of unity, contradiction. Thus in §3 the torsion-pair non-torsion cross z0 has degree exactly2 over K. The rotation subgroup index exactly2, and [K(t):K] is 2,4,or8 (rotation cyclic order d=1,2,4).

If d=4 and an infinite self x has σ(x)=±i x under a generator σ of the rotation subgroup, then for any adjacent torsion self x0 the ratio H=z/x (after choosing cross inversion) is fixed by the rotation subgroup, hence in the quadratic fixed field K(z0). Section 4 proves H non-torsion, hence H∉K by the abelian argument. Its equation H−H⁻¹=A+2/A is quadratic over K so the nontrivial involution of K(z0)/K sends H→−H⁻¹ (not H); the original torsion-pair cross z0 has involution z0→z0⁻¹. At an arbitrary number-field embedding, A remains pure imaginary with |A|=1/r0 (absolute conjugate torsion radius). The two roots of H−H⁻¹=C, C pure imaginary, have modulus one exactly if |C|≤2 (solve the quadratic or parametrize H=e^{iφ}). Here |C|=|2−s²|/s, s=|A|∈(0,2], so condition exactly s≥√3−1, i.e. r0≤R0=(√3+1)/2. Since H non-torsion and commensurable with z0 through t, their unit-modulus flags synchronize at every embedding.

If such an order-four infinite self is adjacent to BOTH roots of an actual torsion pair whose cross is non-torsion, then applying this mixed equation twice plus the torsion-pair chord law shows for every primitive Galois multiplier on their joint torsion phases: either both absolute conjugate radii are ≤R0, or both >R0 AND their mutual gap exceeds1. This is considerably stronger than bare synchronized pair gap flags, but no universal exclusion of such torsion phase pairs proved here. All relevant embeddings of the torsion cyclotomic field extend to ambient field, and exact equivalence survives their choices because modulus-one flags depend only on |σ'(t)|=1.
