# The F27 residue exception at an unramified place over 3

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

**Frozen 26 December 2026, exact local arithmetic proof and positive certificate replay; independently checked twice.** The finite-residue sieve through 81 left F27 as an exception (bare residue paths do not have available positive certificates). This note closes that exception under an explicit unramified local-place hypothesis using the principal logarithm. It is restricted to the rank-one five-root square residual, not a statement about arbitrary fields with residue F27 or unrestricted plane six-colorability.

## 1. Setup and finite residue classification

Assume the exact full-square residual, with its five distinct rooted radii, all cross types except the outsider pair, and nine available rooted path selectors (all triples except the core triple). The core triple has the verified triangle selector. Assume the full angle units generate a common rank-one multiplicative group modulo torsion, after adjoining the half-self units x_i and actual cross units z_ij. Write x_i=λ_i t^{m_i}, z_ij=ν_ij t^{p_ij}, torsion factors λ_i,ν_ij and nonroot generator t. Assume a local-unit place of the full number field over 3 whose residue field is F27 and whose ramification index is one, i.e. normalized discrete additive valuation with v(3)=1 and value group Z. Assume the common self-chord depth α=0. Positive common depth at 3 is excluded by the earlier character lemma; here only α=0 is considered.

Let u_i=x_i², a_i=x_i−x_i⁻¹. All these as well as all actual cross units have integral reduction; a_i are units, and every reduced u_i is a nonidentity square. The exact chord law is

    z+z⁻¹=a_i/a_j+a_j/a_i+a_i a_j.

Take the explicit field F27=F3[g]/(g³+2g+1), with g represented by integer base-3 vector 3 and primitive of order 26. The checker verifies all nonzero powers. As in the sieve through81, enumerate the six nonidentity square inverse classes, with multiplicity at most two (three repeated inverse classes are excluded by the earlier residue collision theorem). Retain only assignments compatible with all nine actual cross types, testing z+z⁻¹ via field arithmetic.

Exactly 90 ordered class assignments remain. Every one uses the three inverse square classes with canonical base-3 integer representatives 8,7,6 in sizes 2,2,1 (which class is singleton is arbitrary). Choose respective half-angle representatives 9,10,13, with discrete logs 2,21,6 in g. The integer here denotes a polynomial coefficient vector, not its ordinary real value.

For a root in a given inverse class we may take its half-angle unit to have the canonical half-angle reduction by sign and inversion. Inverting a self unit changes the self direction to its negative; changing a sign leaves its full squared rotation unchanged. Either operation changes a_i's sign and can be compensated by multiplying the corresponding z by −1 to maintain the chord law. The **doubled** cross displacement z² is unaffected by that sign, and the actual pair of angular cross directions is invariant under z inversion up to the leaf gauge. Hence these algebraic choices do not alter the shifted rooted-path graph or the free exponents except the indicated inversion signs.

For each unordered class pair choose a root of its reduced quadratic z+z⁻¹. The exact field tests show the following properties (all indicated signs unique modulo ± sign and inversion because the relevant reduced self units have order 13):

* For an equal-class pair the chosen z reduces to ±(x_i x_j)^σ, σ∈{±1}.
* For every distinct-class pair it reduces to ±x_l^σ for one endpoint l and sign σ∈{±1}.

In class order (8,7,6), taking the first nonzero solution in the field's integer enumeration, the actual cross logs in g and target signs are:
    
    equal (8,8): log22, σ=-1
    equal (7,7): log16, σ=+1
    equal (6,6): log14, σ=-1
    (8,7): log21, target class7 σ=+1
    (8,6): log11, target class8 σ=-1
    (7,6): log7,  target class6 σ=-1.

The checker reconstructs these tests and does not assume the listed class classification without replay.

## 2. Unramified discriminant forces a new mod-3 constraint

Let L=log t be the extended 3-adic unit logarithm. At this unramified place it is defined on units by taking the (prime-to-3) residue-order power into the principal subgroup and dividing by that order. On principal units, v(log w)=v(w−1) (all positive place valuations are ≥1>1/(3−1)); log is a homomorphism vanishing on torsion; log t≠0 since t nonroot and log injective on deep principal units. In particular β=v(L)≥1. The free exponents give log x_i=m_i L and log z=pL.

Consider a distinct-class actual cross. Its reduction is ±x_l^σ as above. Suppose the ratio z/(±x_l^σ) had depth at least two. Write a=x_l−x_l⁻¹, b the other chord, both units, and Z=z+z⁻¹. The exact chord equation as a polynomial in b is

    (1+a²)b²−a Z b+a²=0.

Its discriminant

    Δ=a²[ Z²−4(1+a²)]

must be a square in the local field, since Δ=(2(1+a²)b−a Z)² at an actual root (also valid if the leading coefficient happens to vanish). But comparison of z with ±x_l^σ of depth at least two gives Z² differing from (x_l+x_l⁻¹)²=a²+4 by terms of valuation at least two. Thus

    Δ = a² [−3a² + (terms of valuation at least two)].

Since a is a unit and v(3)=1, this has valuation exactly one, impossible for a square in the unramified discrete value group Z. Therefore the principal ratio has depth exactly one (its residue is 1). Applying log yields

    v((p−σ m_l)L)=1.

Every such distinct-class actual cross thus forces β=1 and

    p ≠ σ m_l (mod 3).                                    (1)

There is at least one distinct-class actual cross (five sites, three classes, only the outsider pair missing), so β=1 holds for the common generator. This is independent of torsion twists: their logarithms vanish; the sign of the ratio has log zero, and the comparison uses the actual reduction. The argument deliberately requires the full local field to be unramified; at an even-ramified place the odd-square-valuation contradiction may fail.

## 3. Equal-class cancellation forces the other mod-3 relation

Now take an equal-class pair with the two x units chosen to have the same canonical reduction. Use the exact cancellation identity already established in the sharper archimedean note:

    z+z⁻¹ − (xy+(xy)⁻¹) = (x/y−y/x)² / [(x−x⁻¹)(y−y⁻¹)].

Here x/y is a principal unit of depth at least one, and both denominator factors units. Thus the right side has valuation at least two. Orient z by the harmless sign/inversion choices to get residue equal to xy. Then left side factors as

    (z−xy)(1−1/(zxy)).

The second factor is a unit: its residue is 1−1/U² with U the common reduced full self unit of order 13. It follows that the principal ratio z/(xy) has depth at least two, hence its log has valuation at least two. With β=1 from §2, undoing the z inversion sign gives precisely

    p ≡ σ(m_i+m_j) (mod 3)                                (2)

for the sign σ read from the reduced pair as in §1. This proof uses equality of residue classes, not equality of actual angles; x,y can be any distinct algebraic units with that residue.

## 4. Finite combined quotient and exact certificate

For every actual angular rotation w in the generated rank-one multiplicative group, let n(w) be its free exponent and let log_g(residue(w)) be its discrete residue log in F27^*. Define the homomorphism

    w -> (log_g(residue(w)) mod 13, n(w) mod 3)
         in Z/13 x Z/3, identified with Z/39 by CRT.

Torsion disappears only from the second coordinate; its actual residue is retained in the first. This is well-defined even if the rank-one generator's residue order is smaller or torsion order large. For full self u=x², the two coordinates are (2 log_g(residue(x)) mod13, 2m mod3); for the doubled cross z² they are (2 log_g(residue(z)) mod13, 2p mod3). The shifted-angle graph of a selected rooted path thus pulls back from a finite three-layer cyclic graph of order 39, with its self steps and the two pairs of shifted cross displacements {0,d},{0,e}. Choose origins in cosets of the actual angular group as usual.

The allowed class patterns and cross congruences (1),(2) give a small exact combinatorial problem. For each of the 90 ordered residue assignments, enumerate all 3^5 possibilities for m_i mod3 (we impose no additional dependency; this over-approximates actual possibilities). For an equal-class edge its p residue is fixed by (2). For a distinct-class edge there are exactly two allowed p residues by (1). Check all resulting edge coefficient assignments and each of the nine exact selectable path orientations.

The companion standalone `verify-square-rank-one-F27-unramified.js` includes **105 positive finite cyclic path coloring certificates** (period dividing 39), checked at every finite self and cross edge. The verifier independently reconstructs the residue field, identifies all compatible 90 class assignments, derives the target signs, and exhausts all lift choices. It uses only positive color certificates, never UNSAT or failed search. Canonical model reuse is via unit multiplication in the cyclic quotient, independent sign reversal of undirected self steps, gauge reversal of each doubled cross step, and swapping the two leaves. During enumeration a partially assigned edge branch may be counted covered if a positive path certificate already depends entirely on its assigned two cross exponents; all remaining choices preserve that certificate. Otherwise all cross options are explicitly branched.

Exact replay counts:

    residue assignments                 90
    self coefficient mod3 assignments  21,870
    allowed complete cross assignments  3,359,232
    covered complete cross assignments  3,359,232
    positive cyclic path certificates  105
    distinct path parameter queries    1,944

Thus every actual lifted residue pattern has at least one proper 3-colorable selected path. Other components extend by the preceding exact selector theorem, contradicting a six-color obstruction. No numerical approximations or unchecked negative solver claims enter this proof.

## 5. Scope and implications

The rank-one full-square residual cannot have a local-unit unramified place over 3 with residue F27 and common α=0. Together with the prior positive-depth 3-adic restriction this eliminates every such **unramified** F27 place. Combined with the finite-residue sieve, every residue field size q≤81 is now excluded at α=0 except the remaining **ramified F27** possibilities. The rank-one unit-generator case still permits high residue degrees at small primes, and this does not resolve the general rank-eight residual or the whole-plane problem.

Credit the earlier exact full-square selector geometry, rank-one unit-ideal and sharper arch cancellation identities, residue sieve and positive cyclic path verifier. New elements: finite-field triangle degeneracy of distinct residue classes, unramified discriminant parity, equal-class cancellation congruence, and complete CRT-lifted positive-certificate coverage.
