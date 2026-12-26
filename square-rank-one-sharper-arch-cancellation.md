# Rank-one square: sharper archimedean cancellation bounds

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

**Frozen 26 December 2026; author proof and exact rational check, independently checked twice.** This strengthens the earlier algebraic-unit archimedean bound 14/5 in `square-rank-one-unit-ideal-arch-bounds.md`, without altering that note. It relies on the exact nine selectable rooted paths in the five-root square residual, a common rank-one angular group (after adjoining half-angle units), and the interval-left-endpoint coloring of `square-rank-one-nonunit-interval-coloring.md`. It does not eliminate small-house algebraic units in general, mixed cases with at most three infinite self steps, or whole-plane six-colorability.

## 1. Exact cancellation, sharper magnitude bound

For a rooted pair of distinct radii with an actual cross type, write the self half-angle units x,y and the actual cross-angle unit z, and a=x−x⁻¹,b=y−y⁻¹. The exact chord law is

    a²+b²+a²b² = ab(z+z⁻¹).

As in the earlier companion, inverting x or y (and multiplying z by −1 for an odd number of inversions) preserves the chord law; z may also be inverted. Set Z=z+z⁻¹. Dividing by ab and expanding gives the **exact cancellation identity**

    Z = xy+(xy)⁻¹ + (x/y−y/x)²/(ab).                  (1)

Indeed a²+b²−ab(x/y+y/x)=(x/y−y/x)². This is substantially sharper than bounding ab+a/b+b/a separately.

Write x=λ t^m,y=μ t^n,z=ν t^p in the common rank-one multiplicative group with roots of unity λ,μ,ν, after orienting exponents m,n>0 and p≥0. The self steps are non-torsion. At an embedding with R=|t|>1 put X=R^m,Y=R^n, u=X⁻²,v=Y⁻². Since |a|≥X−X⁻¹ and |b|≥Y−Y⁻¹, (1) gives

    |Z/(xy)−1| ≤ ε = uv+(u+v)²/[(1−u)(1−v)].           (2)

In particular 1−ε≤|Z|/(XY)≤1+ε. For p≤m+n−1, monotonicity of R^p+R^−p for p≥0 gives |Z|/(XY)≤R⁻¹+Ruv. For p≥m+n+1, the reverse triangle inequality gives |Z|/(XY)≥R−uv/R. Thus the exact integer sum law p=m+n follows from the strict rational tests

    1−ε > R⁻¹+Ruv,       1+ε < R−uv/R.               (3)

For fixed R the error increases with u,v, so use the smallest allowed exponents (and if they differ, the smallest ordered distinct pair). As R increases, ε and the first forbidden bound decrease, while the second forbidden bound increases. The following rational thresholds are therefore sufficient. A small standalone rational checker verifies both strict inequalities at all four listed boundary points.

    restrictions on (m,n)       minimum (m,n)   R≥
    any positive                   (1,1)       21/10
    distinct positive              (1,2)        7/4
    both ≥2                        (2,2)        8/5
    both ≥2 and distinct           (2,3)       17/12

Consequently every applicable cross has |p_ij|=|m_i|+|m_j| (absolute free exponents before sign orientations), irrespective of torsion phases.

## 2. Coloring consequences

Whenever a selected triple consists of three non-torsion roots and its two cross pairs satisfy the sum law, the interval coloring of the nonunit companion applies unchanged. Explicitly, take the free additive exponent k of a site's actual angle in its angular coset; its self displacement exponent is ±2m_i and a cross displacement exponent is ±p_ij. Associate the interval [k−|m_i|,k+|m_i|]. Each selected edge is external endpoint contact, so coloring by the interval's left endpoint using a proper 3-coloring of the integer distance graph with the selected positive lengths 2|m_i| works. Ignore torsion only in making this projection; no selected self or cross edge collapses.

Use Zhu's exact three-distance classification (JGT 41 (2002), 195–207, DOI 10.1002/jgt.10062; author manuscript https://www.math.nsysu.edu.tw/~zhu/papers/distance/diophantine.pdf). A sorted positive length triple (a,b,c) is certainly 3-colorable unless c=a+b, or b=2a and c is a positive multiple of 3a. Repeated lengths yield at most two distinct distances, also 3-colorable. The nonunit companion proves that among four positive lengths at distinct sites there are at least two good site triples. Only the all-core triple is omitted by the nine selectable paths.

The following conclusions are therefore immediate:

* At least four non-torsion self roots: a conjugate R≥21/10 excludes the residual for arbitrary multiplicities of the positive absolute free exponents.
* At least four non-torsion self roots with pairwise distinct absolute free exponents: R≥7/4 excludes it.
* Five non-torsion roots with pairwise distinct absolute free exponents: choose the four largest; all are ≥2 and distinct. Hence R≥17/12 excludes it.
* If at least four non-torsion roots have absolute free exponents ≥2, regardless of repetition, R≥8/5 excludes it.

In fact five non-torsion roots with arbitrary repetitions are excluded uniformly already at R≥7/4. The only remaining cases after the last bullet have at least two unit exponents (absolute value 1). Write 'low' for these sites and 'high' for the others.

**Exactly two low sites.** The other three exponent values b≤c≤d are ≥2. Select one low and two high. If any two highs have equal values, their triple with either low has at most two distinct distances. Otherwise b<c<d. If b≥3, the pair b,d has difference at least two, so {1,b,d} is good. If b=2 and one of (2,c),(2,d) yields a good triple with 1, use it. If both are exceptional, c,d are multiples of 3 (the sum exception 3 also is), so {1,c,d} is good since c≥3 and d−c≠1. In all cases there are two good site triples by choosing either low site; at most one is unavailable. Their cross pairs either join a low and high (distinct, R≥7/4), or two highs (both ≥2, R≥8/5), so the sum law holds.

**At least three low sites.** Any selectable triple of lows colors by the earlier character lemma: use phase 1/3 on the free generator t for full self angle exponent ±2, ignore torsion. If there is no such triple, there are exactly three low sites and they are the three core roots. The outsider exponents b,c exceed 1. If either is not divisible by 3, a core-pair plus that outsider is a selectable triple whose full self angle phases are all ±1/3, so the same character lemma colors it without any cross constraint. Otherwise b,c are both divisible by 3. A triple made of both outsiders and any one core is selectable and has lengths proportional to {1,b,c}; if b=c it has duplicates, otherwise neither doubling nor sum exception applies (b,c multiples of 3, b≥3 and c−b≠1). Both cross pairs join a low middle core to a high outsider, hence satisfy the distinct-exponent sum law. The interval coloring finishes.

This proves the uniform five-root bound. The stronger threshold 17/12 requires pairwise distinct positive absolute free exponents (which in particular follows if enlarged angular torsion has at most two elements, because identical absolute exponents then give the same squared self units, up to inversion, and equal radii).

## 3. A separate sharper real-conjugate obstruction

Suppose an embedding takes t to a real number of modulus R>1, and takes the angular units x,y,z to real numbers. This holds for every pair when the Fourier/multiplicative angular subgroup after adjoining half angles has torsion at most {1,−1}. Apply the harmless sign orientations and take x,y>1, z with positive absolute exponent; changing a sign of x or y and compensating the sign of z also preserves (1).

If m≠n, then the correction term in (1) is strictly positive. Taking absolute values, sign orientations leave

    |Z|/(XY) = 1+uv+(u−v)²/[(1−u)(1−v)] > 1+uv.

Since |Z|=R^p+R^−p, which is strictly increasing in p≥0, the integer p must exceed m+n. For u≥v, however, exact algebra gives

    uv+(u−v)²/[(1−u)(1−v)] ≤ u²/(1−u).

To check the inequality, after multiplying by (1−u)(1−v), the left minus the right is v[−u+v(1−u+u²)]≤0. Thus if

    1+u²/(1−u) < R,

then |Z|/(XY)<R, impossible for p≥m+n+1. This excludes a distinct-exponent pair in the following rational domains (the checker verifies each):

    min(m,n)≥1 and R≥3/2;
    min(m,n)≥2 and R≥9/7;
    min(m,n)≥3 and R≥6/5.

For a real-conjugate generator with enlarged angular torsion at most two, all distinct non-torsion radii have distinct positive absolute exponents. With five non-torsion roots, take the three largest exponents, all ≥3. At least one pair in that triple is an actual cross in K5-minus-one-edge. Hence any real conjugate of modulus ≥6/5 rules out the residual outright, no interval coloring needed. With at least four non-torsion roots the top three have exponents at least two, giving threshold 9/7. With at least three non-torsion roots take any three and use threshold 3/2. This is an additional restricted obstruction; it requires reality of the units at that embedding and does not apply indiscriminately to algebraic units or arbitrary roots-of-unity extensions.

## 4. Scope and credits

Credit the earlier nonunit interval-coloring and unit-ideal/archimedean notes, and Zhu's integer distance classification. The new component is algebraic cancellation in the chord identity, exact sharper rational thresholds, the duplicate-exponent five-root selection, and the real-conjugate direct contradiction. Remaining small-house algebraic-unit cases are not settled. No general claim about full rank-eight, finite plane graphs beyond the square residual, or a six-coloring of the full plane. 
