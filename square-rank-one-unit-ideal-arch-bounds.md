# Rank-one square: equal self-chord ideals, a 3-adic obstruction, and an archimedean valuation bound

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. A further restricted arithmetic reduction of the full-square five-root residual, using the nine-path theorem and the rank-one interval coloring. This does not eliminate all algebraic-unit generators or all mixed torsion cases.

## Setup

Assume the five full-square rooted radii and their nine cross types have angular group of rank one modulo torsion; this rank condition is established separately in the Global lane by geometry/quotient arguments. As in square-rank-one-nonunit-interval-coloring.md, adjoin all self HALF-angle units x_i=exp(i θ_i/2) and actual cross angle units z_ij=exp(iδ_ij); the enlarged group has rank one. Choose a free generator t and write x_i=λ_i t^{m_i}, z_ij=ν_ij t^{p_ij} with roots of unity λ_i,ν_ij. Put a_i=x_i−x_i⁻¹≠0. The exact chord relation for each actual cross is

    a_i²+a_j²+a_i²a_j² = a_i a_j (z_ij+z_ij⁻¹).     (1)

Section 1 of the nonunit companion proves t algebraic, using a cross with at least one non-torsion root. Such a cross exists if any self is non-torsion in the connected K5-minus-edge. All-torsion self roots are already ruled out by the prior all-torsion rooted-path theorem. Work in a number field containing t and all torsion coefficients, and identify self full-angle units u_i=x_i² (corresponding to self steps in R/Z).

## 1. Equal local self-chord valuations

Take any nonarchimedean additive valuation v at which t is a unit (v(t)=0). Then every x_i,z_ij is a local unit, so α_i=v(a_i)≥0 and v(z_ij+z_ij⁻¹)≥0 (if the sum is zero it causes no problem). If α_i<α_j for any cross pair, the left side of (1) has unique strictly least valuation 2α_i, because 2α_j and 2α_i+2α_j are strictly greater. Its right side has valuation at least α_i+α_j>2α_i, contradiction. Interchange i,j for the opposite inequality. Therefore
   
    v(a_i)=v(a_j) for every cross pair.

The selected cross menu K5 minus one edge is connected, hence all five values are equal. This argument holds at every local-unit place of t. If t is an algebraic unit, it holds at all finite places, and all a_i are algebraic integers with exactly the same principal ideal in the chosen number field (equivalently every ratio a_i/a_j is an algebraic unit).

For a torsion full self unit u_i of order p^k>1 (p prime), at any place above p,

    v(a_i)=v(u_i−1)=v(p)/(p^{k−1}(p−1))>0

because x_i is a root of unity, and cyclotomic Φ_{p^k}(1)=p is the product of the differences 1−ζ^a over a coprime to p; each differs from 1−ζ by a local unit factor since the geometric-series ratio reduces to a not divisible by p. If the order of u_i is not a power of the residue prime p, then v(u_i−1)=0: the prime-to-p part of a root of unity reduces injectively (the geometric series quotient of its order is a unit if that root reduces to one), while every p-power root reduces to one. In particular a non-prime-power torsion self order has no positive finite valuations in this ideal.

Consequences for algebraic-unit t: if there are at least two torsion self roots, their orders either are all non-prime-powers, or are powers of the SAME prime p with the SAME exponent k. A mixture of these forms or different p,k would violate equal local valuations. This does not assert that equal-order torsion roots must have equal radii.

## 2. A common positive 3-adic valuation implies a path coloring

Assume at some finite place v above 3 the generator is a local unit and the common α=v(a_i)>0. Then all five full self units satisfy v(u_i−1)=α since u_i−1=x_i a_i. Choose one of the nine selectable rooted paths. Let K be the subgroup of its three full self units. Each is a principal unit of depth at least α, and the set of local units w with v(w−1)≥α is a subgroup (multiplication and inversion preserve the inequality). Thus every w∈K lies there. If w³ is any such cube, then

    w³−1 = 3(w−1)+3(w−1)²+(w−1)³

has valuation strictly greater than α, because v(3)>0 and α>0 imply all three terms have valuation strictly greater than α. Therefore none of the three distinct self generators can belong to the subgroup of cubes 3K. In additive angular notation they are all nonzero in K/3K. This is a finite vector space over F3; the union of their three proper annihilator hyperplanes does not cover the dual vector space (all contain zero, so the union of three hyperplanes of equal size at most one third is strictly smaller than the full space). Choose a character to Z/3Z taking nonzero values on all three self steps, interpret as circle phases ±1/3, and extend from K to the full finitely generated angular group by divisibility of the circle group.

The character lemma in square-nine-paths-character-divisibility.md colors the middle by the three phase intervals, and each leaf by an allowed-color choice equivariant under phase translation by 1/3. This handles arbitrary cross phases; self phases ±1/3 are proper. Thus any selected rooted path colors, contradiction.

Consequently every local-unit place above 3 must have common v(a_i)=0 in a residual obstruction. In particular, if one torsion self step has order 3^k>1, then t cannot be a local unit at any place above 3. This excludes that torsion case for algebraic-unit t, and also for a globally nonunit t that is a local unit at even one such place. A mixed case where t is nonunit at all places over 3 is not excluded by this argument. No analogous general p=5 character assertion is claimed.

## 3. Archimedean conjugate bound forcing interval touch

The interval-touch exponent identity from a nonunit finite valuation can instead follow from a sufficiently large archimedean conjugate, even for an algebraic unit t. Suppose some complex embedding has R=|t|≥14/5. Take a cross pair between non-torsion self roots. Invert x,y individually (and multiply z by −1 when one inversion is made) to orient X=|x|=R^m, Y=|y|=R^n with positive integers m,n; this preserves (1). Invert z if needed to write its conjugate magnitude as Z=R^p, p≥0. Roots of unity have archimedean magnitude one, so these are the absolute free exponents. Define η=R^−2.

From X,Y≥R and triangle bounds, |a_i| lies between X(1−η) and X(1+η), and similarly for |a_j|. Dividing (1) by a_i a_j gives
   
    z+z⁻¹ = a_i a_j + a_i/a_j + a_j/a_i.

Hence the absolute value divided by XY lies in the interval with lower and upper estimates

    L(η) = (1−η)² − 2η(1+η)/(1−η),
    U(η) = (1+η)² + 2η(1+η)/(1−η).

If p≥m+n+1, then by the reverse triangle inequality

    |z+z⁻¹|/(XY) ≥ R − (R X²Y²)⁻¹ ≥ R−R⁻⁵.

If p≤m+n−1, the monotonicity of Z+Z⁻¹ for Z≥1 instead gives

    |z+z⁻¹|/(XY) ≤ R⁻¹ + R/(X²Y²) ≤ R⁻¹+R⁻³.

For R≥14/5, η≤25/196. The lower estimate increases with R and upper decreases. At the boundary, exact rational inequalities give
   
    L(25/196)>43/100>41/100>5/14+(5/14)^3,
    U(25/196)<2<14/5−(5/14)^5.

For the first these may be verified directly with (1−η)=171/196, (1+η)=221/196, ratio term 11050/33516, and rightmost sum 1105/2744. Both comparison sides grow farther apart as R grows. Thus both possibilities p≥m+n+1 and p≤m+n−1 are impossible. As p is an integer, p=m+n. In original signs this means exactly
   
    |p_ij|=|m_i|+|m_j|

for every non-torsion pair cross at such an embedding, the same interval-touch identity as in the nonunit companion. If at least four self roots are non-torsion, choose a good triple among them by that companion's elementary four-length argument using Zhu's three-distance theorem; at most one triple is unavailable, and the interval-left-endpoint map gives a 3-coloring of the selected rooted path. Thus an obstruction with at least four non-torsion roots and algebraic-unit t can have no conjugate of modulus ≥14/5, also no conjugate ≤5/14 by replacing the free generator with its inverse (which leaves all absolute exponents unchanged).

More generally, for any fixed conjugate modulus R>1, the same inequality proof works for pairs with min(m,n) sufficiently large, using η=R^(−2 min(m,n)), and the same R and R⁻¹ comparisons with X²Y² tending large. This does not give a uniform exponent bound as R→1. For an algebraic-unit nonroot t at least one conjugate has modulus>1 by Kronecker's theorem, but it can be small; no unproved lower house bound is assumed.

## Limitations

The two arithmetic mechanisms are exact necessary restrictions on the square residual. They exclude the rank-one local-unit case with a common positive 3-adic self valuation and extend interval coloring to certain archimedean conjugates of algebraic-unit generators. They do not rule out a unit generator whose self differences have no common prime over3 and whose conjugate moduli lie in (5/14,14/5), nor all mixed torsion cases. The square residual remains open here. These conclusions require the separately established rank-one angular group and exact nine-path pattern.
