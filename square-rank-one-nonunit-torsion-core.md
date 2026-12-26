# Rank-one square residual with nonunit generator and exactly two infinite self roots is impossible

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. New physical/conjugate sieve for the remaining exact h8,d7 full-square radial residual. Companion verify-square-rank-one-nonunit-torsion-core.js is exact standalone and ran PASS, all 82 individual product-root certificates checked. This result is conditional on the complete angular rank-one reduction (square-full-angular-rank-one.md); it does NOT address algebraic-unit generators, the exactly-three-infinite nonunit case, or unrestricted six-colorability.

## 1. Setup and valuation geometry

Exact square menus imply five distinct rooted positive concentric radii, three-core plus two outsiders, K5 except missing outsider pair, and nine selectable fully rooted paths as previously proved. Suppose exactly two self steps infinite order and total angular rational rank one. The three torsion self roots must be exactly the core: otherwise a torsion triple including outsider is selectable and is 3-colorable by the previously proved all-torsion-self path theorem. The two outsiders are infinite. Every core pair actual cross is nontorsion, since a torsion adjacent pair (both selfs and cross torsion) together with an outsider middle/leaf path colors by the published torsion-pair-three-root-bridge theorem (either orientation). 

Consider the finitely generated group of all angular units obtained by adjoining the self HALF angles x_i=e^(πi A_i) and the actual SINGLE cross angles z_ij=e^(2πi β_ij). Adjoining square roots of finitely many elements does not change rational rank, so group rank one, finite torsion cyclic. Write each element as root of unity times power of a non-torsion generator t of its free factor. The core x_i are roots of unity, while its three cross rotations z_ij=ζ_ij t^{k_ij} all have nonzero integer k_ij. Core radii are cyclotomic and cross rotations algebraic via cosine law. Consequently t is algebraic: a nonzero power equals algebraic cross unit times root of unity. Assume t is a nonunit. Since t algebraic nonzero, this means a finite place with nonzero v(t). Fix such place, of residue characteristic p, valuation v additive.

Write a_i=x_i−x_i^{-1}. Core self rotation x_i² has order m_i≥2; its radius is 1/|a_i| in actual complex embedding. Chord law:

    z_ij + z_ij^{-1} = a_i/a_j + a_j/a_i + a_i a_j.

Under arch embeddings this is ±2 cosine-law trace; under finite places exact algebraic identity. Every a_i cyclotomic algebraic integer, v(a_i)≥0. Since z_ij nontorsion exponent k_ij≠0, v(z_ij)=k_ij v(t)≠0. Its trace has valuation −|k_ij v(t)|. If v(a_i)=v(a_j), both ratios have valuation0 and product≥0, impossible. If distinct, exactly one ratio has unique negative minimum, hence

    |k_ij| |v(t)| = |v(a_i)−v(a_j)|.

Thus all three self sine valuations distinct, and the three positive exponent absolute values satisfy one equals the sum of the other two (order three valuations on a line). For root of unity x_i, v(a_i)=v(1−x_i²); it is positive precisely if the order m_i of x_i² is a pure p-power p^r (r≥1), in which case v(a_i)=v(p)/(p^{r−1}(p−1)). This standard cyclotomic valuation follows from the norm/product of conjugate 1−ζ_{p^r} (or Eisenstein polynomial of ζ_{p^r}−1), and non-p-primary roots reduce nontrivially in residue field. Hence at least two core self orders are different pure powers of the same p, and any third pure power must have different exponent. This is a finite test after the conjugate radius bound below.

## 2. Minkowski inequality forces all arch conjugates of generator to have modulus one

Suppose some complex embedding σ of the joint number field gives |σ(t)|≠1. All σ(x_i) remain roots of unity. Set r_i'=1/|σ(a_i)|; these are ≥1/2 and equal to the absolute conjugates of actual core radii. For every pair the trace is real, equal to ±(r_i'^2+r_j'^2−1)/(r_i'r_j') by writing σ(a_i)= i times a nonzero real number with appropriate sign. Because |σ(z_ij)|=|σ(t)|^{k_ij}≠1, this real trace has absolute value>2: if w+w⁻¹ real and |w|≠1, then w real by its imaginary part. The cosine-law number C_ij=(r_i'^2+r_j'^2−1)/(2r_i'r_j') cannot be <−1 since r_i'+r_j'≥1. Hence C_ij>1 and every pair's absolute radius gap>1.

Define positive hyperbolic angle

    λ_ij = arcosh C_ij = |k_ij| |log|σ(t)||.

These three positive angles satisfy one additive equality. Sort radii r₁'<r₂'<r₃'. For s>r+1, C(r,s) strictly increases with s and decreases with r, by derivatives (s²−r²+1)/(2rs²)>0 and (r²−s²+1)/(2r²s)<0. Thus λ₁₃ is strictly largest and λ₁₃=λ₁₂+λ₂₃.

Now use Minkowski plane with quadratic form X²−Y² and positive future time cone. Set V_i=(r_i' cosh T_i,r_i' sinh T_i), with T₁=0,T₂=λ₁₂,T₃=λ₁₃. The additive equality gives T₃−T₂=λ₂₃. Every difference V_j−V_i has squared Minkowski norm

    r_i'^2+r_j'^2−2r_i'r_j' cosh(T_j−T_i) = 1.

For increasing i<j the difference is future timelike, since its inner product with future V_i is (r_j'^2−r_i'^2−1)/2>0 (strict radius gap>1). In particular V₂−V₁ and V₃−V₂ are future unit timelike vectors; their sum's squared norm is ≥4 because inner product of two future unit timelike vectors is ≥1 (cosh difference). But sum V₃−V₁ has squared norm 1. Contradiction.

Thus every embedding has |σ(t)|=1. Every cross angle unit has absolute conjugate 1, and every absolute conjugate of each core radius satisfies all pair triangle inequalities with 1. Every embedding of the real cyclotomic core field extends to the joint number field, so this is the exact simultaneous conjugate radius hypothesis of the prior direct torsion-root order bound (used in torsion-rooted-rings.md and all-torsion-self-three-paths.md): the larger self order m and smaller n of EACH pair satisfy m≤19 or (m,n)=(20,15),(25,20),(35,30). We can therefore apply the established exact finite positive-pair enumeration without assuming the crosses themselves torsion.

## 3. All three core cross angles in one quadratic field; product root of unity

Let M=lcm(m₁,m₂,m₃), E=4M, K=Q(ζ_E)^+ the maximal real subfield. All core radii and pair cosine-law traces lie in K; each actual nontorsion unit cross z lies in a quadratic nonreal extension K(z) because its monic quadratic has trace in K. These three quadratic fields coincide. Indeed if K(z_i),K(z_j) distinct, compositum automorphism fixing K,z_j and sending z_i↦z_i⁻¹ exists. Rank-one commensurability gives z_i^a z_j^b=ξ root of unity for nonzero integers a,b. Apply automorphism and divide; image of ξ remains root of unity, forcing z_i^(2a) root of unity, contradiction. So common quadratic field L.

By the additive absolute exponent equality in §1 there is a choice of inversions of the three cross units whose product is a root of unity ζ in L. Let s=ord ζ. Since [L:K]=2 and K⊂Q(ζ_E), the extension Q(ζ_E,ζ)/Q(ζ_E) has degree≤2. Cyclotomic degree ratio φ(lcm(E,s))/φ(E)≤2 restricts conductor increase. Raising exponent of an existing prime by j costs p^j in this ratio; adjoining a new prime-power p^j costs p^(j−1)(p−1). Thus s/gcd(s,E) divides 12 (a conservative bound also used in prior all-torsion proof). Hence s divides N=48M. We need only this upper bound, no assumption that ζ is nonreal or that common field itself is cyclotomic.

## 4. Exact finite sieve and reduction of product-root condition

Reuse the exact positive-pair enumeration and rational Taylor bounds from verify_all_torsion_self_three_paths.js, which regenerates 109 possible pairs satisfying all simultaneous conjugate radius triangle inequalities and verifies 17 listed actual torsion cross pairs by exact cyclotomic-polynomial cosine law. Exclude those 17 pairs (a torsion adjacent pair colors the selected path, as already stated). This is a necessary superset of possible nontorsion pairs. It has 21 root vertices, 92 edges, 274 three-cliques. Distinct positive radii correspond to distinct reduced self fractions in (0,1/2]; enumerate every 3-clique without assuming which ordering of core chosen. Every core triangle must be on this list. For every prime p≤35 (larger cannot be a p-power self order in this list), assign pExponent(m)=r if m=p^r, zero otherwise; keep triangles with three distinct pExponents. This is exactly the distinct valuation condition §1 since positive p-power valuations strictly decrease with exponent and all others zero. 82 (triangle,p) panels remain: 52 at p=2,30 at p=3. (The p=3 case also has a separate character argument; not needed here.)

For each such triangle let N=48 lcm(self orders). Enumerate first ten primes ℓ≡1 mod N and explicit primitive N-th roots in Fℓ as in prior verifier. A degree-one specialization of Q(ζ_N) at that prime extends to the compositum with L, degree at most two over Q(ζ_N). The cyclotomic sine denominators reduce nonzero, since root of exact order N and nonzero self angles. All three cross rotations integral units locally by their monic trace quadratics (constant term1). Hence their reductions lie in F_(ℓ²), each root of its exactly specialized quadratic. The actual chosen oriented product would reduce to an N-th root of unity in that field.

The checker implements F_(ℓ²) as Fℓ[√ν] for a verified quadratic nonsquare ν. For trace c compute D=c²−4. If zero, one repeated root; if nonzero square, roots in Fℓ via checked modular square root; if nonsquare, sqrt(D/ν)√ν gives both roots. Uses exact modular integer operations with checked product bounds, Tonelli–Shanks with verification, and exponentiation by squaring in F_(ℓ²). For every one of the 8 independent root choices, test whether their product raised to N equals 1. This allows even choices not coherently induced by a field embedding, so failing ALL choices at one prime is a rigorous impossibility. No choice of actual roots assumed. Every one of the 82 panels is rejected by this necessary test in the first ten-prime menu. Exact checker stores/asserts individual killing prime, primitive root, N and traces for each. Complete PASS reproduced. Counts:

    torsion-conjugate possible pairs 109
    verified torsion crosses removed 17
    remaining pairs 92, roots 21
    three-cliques 274
    distinct valuation panels 82 (p2:52, p3:30)
    product-root possible panels 0.

The finite-field criterion only removes impossible panels; no converse assertion. Together with physical previous selector constraints, valuation relation and Minkowski inequality, it rules out a nonunit rank-one generator with exactly two non-torsion self roots in the exact square residual.

For ≥4 infinite roots, separate modular result square-rank-one-nonunit-interval-coloring.md excludes nonunit branch; exactly three infinite roots and algebraic units are still separate topics. No proof of full square or rank-eight elimination asserted here.
