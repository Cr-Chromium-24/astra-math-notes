# Nonunit rank-one square residual with three infinite core selfs is impossible

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen proof, 26 December 2026. Strict scope: exact h8,d7 full-square K5-minus-outsider edge residual; self and cross angular group rank one, nonunit free generator; all three core self steps infinite, both outsiders torsion. This gives a new unbounded nonarchimedean rigidity of angular exponent ratios and completes this specific mixed layout. Other layouts (infinite outsider(s)), algebraic-unit generators, and unrestricted plane remain separate. Use pipe of prior exact full-square/nine-path classification, rank-one full angular reduction, interval endpoint coloring with Zhu three-distance theorem, core triangle selector, the newly proved cyclic even-torsion outsider criterion (square-mixed-even-torsion-circulants.md), and the constructive lane's orientation-free character lemma (two self phases ±1/3, third nonzero, arbitrary cross phases) and its consequence all torsion self orders prime to3. We explicitly state use of that last lemma below. No finite numerical search necessary beyond previously frozen cyclic subpanels.

## 1. An exact valuation identity for distinct non-torsion pair lengths

Let the actual angular subgroup include self half-angle units x,y and cross units z. All are root-of-unity times an integer power of rank-one non-torsion generator t. At a nonunit place v(t)≠0, put v₀=|v(t)|; orient x,y (reversing self signs where needed) and z so v(x)=−a v₀,v(y)=−b v₀ with 0<a<b and v(z)<0. Reversing a self orientation changes the sign of its sine denominator and may be accompanied by z→−z, retaining the chord identity; cross inversion harmless. Prior finite-place leading-term lemma gives v(z)=−(a+b)v₀, so z=ζxy for a root of unity ζ.

Exact chord law with sine differences gives the elementary cancellation identity

    z+z⁻¹ = xy+(xy)⁻¹ + (x/y−y/x)² / ((x−x⁻¹)(y−y⁻¹)).

(Set a'=x−x⁻¹,b'=y−y⁻¹, rewrite a'/b'+b'/a'+a'b' and expand.) Since a<b, x/y has nonzero valuation, so correction E is nonzero with valuation (3a−b)v₀. Left difference (ζ−1)xy+(ζ⁻¹−1)(xy)⁻¹ has unique lower valuation from first term, because v(ζ−1)=v(ζ⁻¹−1), xy strictly negative. Thus ζ≠1 and

    v(ζ−1)=4a v₀ >0.

Root of unity with positive valuation of ζ−1 must be p-primary, where p residue characteristic. If order p^s, s≥1, then v(ζ−1)=v(p)/(p^{s−1}(p−1)). In particular, for three distinct positive exponents a<b<c on mutually adjacent infinite roots, a and b each occur as pair minimum, so b/a is an integer power p^k with k≥1. This exact valuation identity strengthens merely identifying the free cross exponent as a+b.

An equivalent form useful for comparing corrections: put U=x⁻²,V=y⁻², w=ζ−1. Multiplying the cancellation identity by appropriate products gives

    (1−U)(1−V)(ζ−1)(1−ζ⁻¹ U V)=(U−V)².             (2)

Thus for v(V)>v(U)>0, writing F=U²/(1−U),

    w−F = [−2UV + V² + U²V + ζ⁻¹ U³V − ζ⁻¹ U³V²]
          / [(1−U)(1−V)(1−ζ⁻¹ U V)].               (3)

All denominators units. The formula is exact, not asymptotic.

## 2. Three mutually crossing infinite core roots: p odd, or p=2 and large ratio

Three core infinite roots are mutually crossed. If any duplicate free lengths, the integer distance graph of core lengths has ≤2 distinct distances, hence 3-colorable, and core-triangle selector with two isolated torsion outsider selfs gives original six colors. Similarly if distinct lengths a<b<c are not a Zhu exceptional triple, the same interval core triangle colors. So only three distinct exponents with exceptional shapes need analysis.

Let U=x_a⁻², V=x_b⁻², W=x_c⁻², let u=v(U)=2a v₀>0. Let ζ_1,ζ_2 be corrections for pairs ab,ac and w_i=ζ_i−1. They have SAME exact order p^s and v(w_i)=2u. Their exponent ratio b/a=p^k, k≥1, so v(V)=p^k u, v(W)>v(V).

If p odd, (3) has unique least correction term −2UV of valuation u+v(V) since v(V)>u and v(2)=0. Using W instead gives strictly greater valuation. Hence w₁−w₂≠0 has valuation (1+p^k)u. But ζ₁/ζ₂ is a nontrivial p-primary root of order at most p^s; v(ζ₁−ζ₂)/v(ζ₁−1) must be an integral nonnegative power of p. The actual ratio (1+p^k)/2>1 is prime to p, impossible. So p odd excluded.

If p=2, v(2)=2^{s−1}·2u≥2u. Suppose k≥2. In (3) the least correction term is U² V of valuation (2+2^k)u, unique because V² val≥2^{k+1}u greater, −2UV val≥(3+2^k)u, and remaining terms greater. For W all corrections strictly higher. Thus ratio v(ζ₁−ζ₂)/v(ζ₁−1)=1+2^{k−1}, an odd integer >1, impossible power of2. Therefore p=2 and b=2a.

The only remaining Zhu exceptional shapes with b=2a have c=3j a for integer j≥1, including additive c=3a. Thus v(W)≥3u. Pair bc also has distinct lengths, with min b=2a, forcing ζ_bc order 2^{s−1} and nontrivial, so s≥2 and v(2)=2^s u≥4u.

## 3. A torsion subgroup restriction from the next exact terms

Since b=2a, V=θ U² with θ a root of unity. Here θ=(x_a²)²/x_b², the torsion generator of the subgroup K generated by the two low core full self steps P_a=x_a² and P_b=x_b² (free exponents 2a and4a). We derive a restriction on its odd-primary order.

From (3) with V=θ U²,

    w₁−F ≡ (θ²+θ)U⁴     modulo terms of valuation ≥5u.

Indeed −2UV has val≥7u; V²+U²V gives displayed term; ζ⁻¹ U³V val5u, remaining greater; denominator ≡1 mod val≥u. With W of valuation≥3u equation (3) instead gives w₂−F of valuation≥5u. Thus

    w₁−w₂ ≡ (θ²+θ)U⁴  (mod v≥5u).

Both ζ₁,ζ₂ primitive 2^s roots. Write ζ₂=ζ₁^j for some odd j, 1≤j<2^s. Binomial expansion of (1+w₁)^j shows (j−1)w₁ valuation≥6u; all k≥3 binomial terms valuation≥6u. The coefficient binom(j,2) is even if j≡1 mod4, odd if j≡3 mod4 (then differs from1 by an even integer). As w₁=U²+ terms val≥3u, w₁²≡U⁴ mod v≥5u. Consequently

    w₂−w₁ ≡ 0      mod v≥5u if j≡1 mod4,
    w₂−w₁ ≡ U⁴     mod v≥5u if j≡3 mod4.

Combine the two congruences. Either v(θ²+θ)≥u or v(θ²+θ+1)≥u. Since θ is a unit, reduction in characteristic2 gives θ̄=1 or θ̄ primitive cube root. Reduction is injective on prime-to-2 roots of unity (standard local fact), so the prime-to-2 part of θ's order is exactly 1 or 3.

This conclusion needs neither control over |σ(t)| at arch embeddings nor a torsion-core radius. It is a finite-place exact restriction.

## 4. Both torsion outsiders must be pure 2-power, completing this layout

Use the orientation-free character lemma: a genuine rooted path three-colors if a character sends any two self steps to ±1/3 and the third to a nonzero phase, irrespective of cross steps or orientation. Its elementary phase-equivariant proof colors a γ-step orbit equivariantly under +1/3, then extends the other two layers by equivariant forbidden-color choices along the path. In particular for any candidate pair A,B both nonzero in <A,B>/3<A,B>, and a third self C outside <A,B> or in it but outside 3<A,B>, such a character exists (if C outside solve relative cyclic relation with nonzero image; if in use F3 functional nonzero on three vectors). This is a dependency from the constructive lane.

First, ANY torsion outsider with order divisible3 would color a selected mixed path: choose it C and any two non-torsion cores A,B, with free 3-adic valuation of A≥B. On <A,C> both nonzero mod3, and B not in 3<A,C> by free valuation. Such triple is always selectable. Thus each torsion outsider order prime-to3 (same argument applies to other torsion layouts with selectable triple).

Now choose the pair of low core self steps P_a,P_b with b=2a. Both nonzero in K/3K for K=<P_a,P_b>, by free coefficient ratio1:2. For either torsion outsider C, triple P_a,P_b,C is selectable. Failure forces C∈K (indeed in 3K) by orientation-free criterion. Its torsion order divides order of K's torsion generator θ (free coefficients 1:2 ensure torsion exactly <θ>). Section 3 shows odd part of ord θ is at most3. Since C prime-to3, C pure2-power, necessarily nonzero even order.

We have now proven BOTH outsiders pure2-power in the residue-characteristic2 nonunit case. Each has positive effective half-length ℓ=v(x_C−x_C⁻¹)/v₀. Their opposite cyclic selector orientations mean one is the FORWARD orientation of sorted core lengths. By the even-torsion cyclic endpoint criterion and exact forward-circulant theorem in square-mixed-even-torsion-circulants.md, every exceptional triple a<b<c=a+b or a,2a,3ja has at least one good path for that forward outsider and any positive integer ℓ. Thus a selected path colors, contradiction.

All cases exhausted for exactly three infinite CORE roots and two torsion outsiders with nonunit t. Mixed layouts where one or two infinite roots are outsiders are not resolved by this theorem; neither are algebraic units. The exact local identity and ratio restriction are reusable for any mutually crossed three distinct non-torsion radii.
