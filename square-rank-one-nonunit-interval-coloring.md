# Rank-one angular arithmetic: a nonunit generator and four non-torsion roots cannot support the square residual

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This note applies to the exact five-root full-square residual and its nine selectable triple paths from square-nine-paths-character-divisibility.md. It is conditional on the relevant self and cross angular units belonging to a common rank-one multiplicative group modulo torsion. It does not treat algebraic-unit generators, mixed cases with at most three non-torsion roots, or the entire plane. It gives a new obstruction to a broad low-rank arithmetic family.

## 1. Exact chord relation and algebraicity

Let distinct rooted positive concentric radii r_i,r_j have nonzero self angles θ_i,θ_j (radians, chosen in (0,π]), and an actual unit cross type with unsigned angular step δ in [0,π]. Set x=exp(i θ_i/2), y=exp(i θ_j/2), z=exp(i δ), a=x−x⁻¹, b=y−y⁻¹. Unit self chord lengths imply r_i=1/(2 sin(θ_i/2)), r_j=1/(2 sin(θ_j/2)). Substituting into the cross chord law r_i²+r_j²−2r_i r_j cosδ=1 gives exactly

    a²+b²+a²b² = ab(z+z⁻¹).        (1)

a,b≠0. If we invert either x or y, its a or b changes sign; multiplying z by −1 when just one is inverted preserves (1). Inverting z preserves it as well. Therefore later free-exponent or valuation sign orientations are harmless.

Assume a finite set of relevant angular units, including the self half-step units and actual cross units, generates a multiplicative group of rank one modulo finite torsion. Adding finitely many half-angle units to a rank-one angular group preserves rank. Such a finitely generated subgroup of the complex circle has form roots-of-unity torsion times one infinite-order generator t. Thus x=λ t^m,y=μ t^n,z=ν t^p, roots of unity λ,μ,ν, integers m,n,p. A root is non-torsion iff the corresponding exponent is nonzero.

If at least one of x,y is non-torsion and both radii distinct, (1) is a nonzero Laurent polynomial equation in t with algebraic coefficients. Proof:

- If m,n≠0, apply the sign orientations above to make m,n>0 and p≥0. In the Laurent-polynomial ring on a formal variable T, the left side has unique top exponent 2m+2n with nonzero coefficient λ²μ². If (1) were an identity, comparing highest exponents forces p=m+n>0, and highest coefficients then force ν=λμ, hence formally z=xy. Substitution reduces the difference between the two sides to
  
      (x/y−y/x)².
  
  This vanishes identically only if x=±y, including the chosen inversion orientations. Evaluation then gives equal squared self chord sine and hence equal radii, contradiction.
- If exactly one self unit is torsion, call it x (so a is a nonzero constant); orient n>0, p≥0. The left side is a²+(1+a²)b². If 1+a²=0 it is nonzero constant; the right side cannot equal it identically, since b is nonconstant and either z+z⁻¹ is a constant (possibly zero), or their product has strictly positive top exponent. If 1+a²≠0, compare top exponents: an identity requires p=n>0. Thus z=ρ y for a root of unity ρ. Comparing coefficients of y² and y⁻² yields 1+a²=aρ=−aρ⁻¹. The constant term of the right side is then −2aρ=−2(1+a²), whereas the left side's constant term is a²−2(1+a²). Equality would require a²=0, contradiction.

It follows that an actual nonzero t satisfying (1) is algebraic, because multiplying the nonzero Laurent polynomial by a power of T gives an ordinary polynomial over algebraic numbers. This conclusion needs just one actual cross pairing with at least one non-torsion root. The five-root square's K5-minus-edge contains such a cross whenever some root is non-torsion and all relevant angles are in the common rank-one group.

## 2. Finite-place valuation gives exact interval-touch model

Suppose now t is not an algebraic unit, equivalently in some number field containing the finite root-of-unity coefficients and t there is a nonarchimedean additive valuation v with v(t)≠0. Use sign orientation on any pair of non-torsion self units x,y so v(x),v(y)<0, optionally changing z sign as in Section 1. Then v(a)=v(x)<0 and v(b)=v(y)<0 because for each difference the first term has strictly smaller valuation. On the left of (1), the product a²b² has unique smallest valuation, since both are strictly negative. Thus

    v(LHS)=2v(x)+2v(y).

If v(z)=0, the right side has valuation at least v(x)+v(y), strictly greater, impossible. Otherwise v(z+z⁻¹)=−|v(z)| by the ultrametric law. Comparing valuations in (1) gives

    |v(z)|=|v(x)|+|v(y)|.

As roots of unity have zero valuation and v(t)≠0, this is the exact exponent identity |p|=|m|+|n|, regardless of what torsion phase multiplies z. We do NOT need to identify the torsion factor or assume z=xy at the actual specialization.

Assign to any site on a non-torsion rooted ring i the integer free exponent k of its angular unit, after choosing an origin independently in each coset of the generated angle group. All self and relevant cross edges stay in one such coset. Its self unit difference is the full self angle unit x_i², so every self edge changes k by ±2m_i. Every cross edge between two non-torsion rings changes k by ±p, with |p|=|m_i|+|m_j| by the valuation identity. Associate the integer-endpoint interval

    [k−|m_i|, k+|m_i|]

to a vertex on ring i. Every selected self or cross edge therefore joins two intervals touching externally at an endpoint. Their left-endpoint difference is exactly the positive length of one of them, among the values 2|m_i|. Torsion phases disappear in the free exponent, but no genuine edge here is collapsed because all chosen roots are non-torsion.

Consequently if the integer distance graph with distance set consisting of the chosen non-torsion rings' positive lengths 2|m_i| has a 3-coloring, color each site by its interval's left endpoint. This pulls back a proper 3-coloring of any corresponding rooted path (indeed all cross edges between those same rings in this angular group). No continuity, rationality of ordinary angle itself, or assumptions on torsion coefficients are needed.

## 3. Four lengths always supply two suitable triples

Use X. Zhu's exact three-distance theorem, Journal of Graph Theory 41 (2002), 195–207, DOI 10.1002/jgt.10062; the author's earlier manuscript *Diophantine approximations and its applications to graph colouring problems*, Theorems 1.1 and 2.1, is available at https://www.math.nsysu.edu.tw/~zhu/papers/distance/diophantine.pdf . For a sorted positive integer triple, after dividing by the gcd, 4-chromatic exceptions are exactly normalized {1,2,3s} or largest equal to the sum of smaller two and their residues modulo 3 unequal. We need only the weaker necessary shapes for a triple not to be 3-colorable: sorted (a,b,c) must satisfy either c=a+b, or b=2a and c a multiple of 3a. A triple satisfying neither shape is 3-colorable. Repetitions among distances give at most two distinct distances, whose graph is 3-colorable by finite-subgraph left-to-right greedy coloring and compactness.

For any four positive lengths at distinct sites there are at least two different site triples with 3-colorable distance graph. If a pair of lengths coincides, use that pair and either of the other two sites. Otherwise write a<b<c<d. Call a triple exceptional if it satisfies either necessary shape above (ignoring the further residue condition), so a nonexceptional triple is good.

If both extreme triples (a,b,d),(a,c,d) are exceptional, they cannot both be of the sum shape or both of the doubling shape. One middle length is 2a and d=3sa, the other equals d−a. The order and distinctness force b=2a,c=(3s−1)a,s≥2 (the reversed assignment would give d<3a). Then (a,b,c) is not a sum triple and c is not a multiple of 3a; (b,c,d) is not a sum triple and c differs from 2b. Both are good.

If both extreme triples are good there is nothing to prove. If exactly one is good and both remaining triples (a,b,c),(b,c,d) were exceptional, then:
- If c=a+b, second exceptional must be d=b+c (since c=2b would imply a=b). Both extreme triples are then good: d differs from a+b and a+c, c≠2a, and if b=2a then d=5a is not a multiple of 3a.
- If (a,b,c) has doubling shape, then b=2a,c is a multiple of 3a. Again (b,c,d) cannot have doubling shape (c=2b=4a is impossible), hence d=b+c. This makes both extreme triples good: d not a multiple of 3a, d differs from a+b and a+c, and c≠2a.
Thus in this last situation at least one remaining triple is also good. In all cases at least two good site triples exist.

## 4. Application and limited scope

Assume the five-root full-square residual has at least four non-torsion self steps, and the angular units of those roots and all their relevant selectable pair cross types belong to a common rank-one group modulo torsion. (This rank hypothesis is established separately in some of the residual cases by geometric quotient arguments; it is an explicit assumption here.) Any cross type between two selected non-torsion roots gives algebraicity of the generator t by Section 1. If t is a nonunit, the exact interval-touch representation holds for each path with all three roots non-torsion.

Choose four non-torsion roots. There are at least two distinct site triples among them whose integer length-distance graph is 3-colorable. Only the all-core triple fails to be a selectable rooted path, by the exact nine-path checker; hence at least one good triple is available (with a direct selection or a single-radius cut). Any extra disjoint rooted pair colors by the two-circle theorem; unnamed pendants of a cut extend. This gives a valid six-color selector for the full graph, contradicting an obstruction.

Thus under the rank-one relevant-angle hypothesis, any remaining square obstruction with at least four non-torsion roots must have its rank-one generator an algebraic unit. This does not rule out that generator's archimedean conjugates varying in modulus, nor the mixed cases with at most three non-torsion self roots. It is not an argument for arbitrary nonunit angle groups of rank≥2 or for whole-plane coloring.
