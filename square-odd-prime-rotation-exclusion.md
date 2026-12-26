# No odd-prime angular Galois rotation in the rank-one five-root square

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026; exact small combinatorial checker author replay PASS, independently checked twice. Exact scope: rank-one angular group of the five distinct rooted radii K5-minus-outsider-edge full-square residual, with no torsion self of full rotation order4 (already excluded in remaining algebraic-unit branch). Every self half-angle and single cross unit belongs to <t> times finite torsion. This proves no rotation automorphism over K=Q(μ∞) of odd-prime order. Together with square-universal-order-four-rotation-exclusion.md, every finite rotation subgroup has order≤2, independently of torsion-self count. Not a square or plane exclusion.

## 1. Invariant/noninvariant adjacent selves impossible

Let σ fix K with σ(t)=ξt, ξ primitive pth root (p odd prime). All angular units have eigenvalues powers of ξ. Suppose any actual crossed pair has one self half-unit x eigen λ≠1, other y invariant. Put A=y−y⁻¹, fixed by σ, A≠0, A²≠−2 (would force full self order4). Then the mixed eigenspace proof in square-mixed-angular-cyclotomic-degree-eight.md §1 applies verbatim even if y is non-torsion: since λ has odd order p, λ⁴≠1. Constant term −2−A² needs a cross term of eigenvalue1, forcing cross z eigen λ or λ⁻¹, invert it to λ. Eigenspaces λ²,λ⁻²,1 are distinct, and their equations give z=H x,z⁻¹=−H x⁻¹,H=(1+A²)/A, then H²=−1 and constant cluster contradiction A²=0. Thus this adjacent pair impossible.

K5-minus-one-edge is connected. Therefore all five self eigen exponents are nonzero, or all zero. In latter case every chord trace fixed and σ(z)=ηz implies either η=1 or z²=η⁻¹ torsion (then η=1 anyway). Thus all angular generators fixed, contrary to σ(t) nontrivial. So every self half eigen exponent is nonzero.

If p=3, the character assigning free generator phase1/3 and torsion phase0 sends all full self steps x_i² to ±1/3. Any selected three-root path three-colors by the independently verified orientation-free character lemma (in fact all three exact-third phases, so elementary equivariant leaf-color choice suffices), irrespective of crosses. This excludes residual p3 rotation.

## 2. Sixteen distinct chord monomials and singleton necessary condition

For actual crossed roots x,y,z, expand the chord equation to
    sum_{a,b∈{−2,2}} x^a y^b
      −x²−x⁻²−y²−y⁻²
      −sum_{a,b,c∈{−1,1}} (ab) x^a y^b z^c =0.
This follows by multiplying original trace identity by (x−x⁻¹)(y−y⁻¹), cancelling constants. All sixteen exponent triples distinct and coefficients ±1.

Let m,n,k be eigen exponents mod p for x,y,z. A monomial of exponent vector v has eigenvalue ξ^(v·(m,n,k)). Every eigen-group sum must vanish separately, by finite-order averaging. Therefore each occupied residue class must contain at least TWO monomials: no singleton can vanish. This necessary condition is independent of coefficients' signs. Invert x/y individually if needed (adjust z sign to preserve chord trace), invert z, and take a suitable σ power to normalize m=1,n∈[1,(p−1)/2],k∈[0,(p−1)/2]. The support and singleton condition are invariant under these sign changes; for actual equation all adjustments preserve geometry.

## 3. Exact finite cross-product compression for all p≥11

Companion checker verify-square-odd-prime-rotation-exclusion.js is standalone and author replay PASS. It establishes that for all p≥11 prime, normalized singleton-compatible patterns are only
    (n,k)=(1,2),(2,3),((p−1)/2,(p−3)/2).
Here is the complete finite-to-unbounded proof.

Let V be the 16 exponent vectors, each coordinate absolute≤2. Form the set D of primitive directions of nonzero pair differences, modulo overall sign, dividing gcd. Every coordinate≤4; exactly29 distinct directions. For any p>384, gcd division harmless (gcd≤4), and relation space spanned by difference directions annihilating the nonzero vector (m,n,k) mod p has rank at most2 and at least1 if no singleton.

If rank1, all those directions parallel over Q: for two nonparallel integer directions, their cross product has nonzero coordinate of absolute≤32<p, hence remains nonzero over F_p. Every v∈V must then share an affine line parallel to one primitive direction d∈D with another v. The checker groups exactly by v×d and exhausts all29 directions. Only (1,0,0),(0,1,0) have no singleton; they force m=0 or n=0, impossible from §1.

If rank2, choose two independent directions d,e and form their cross product C; nonzero modp, coordinates absolute≤32. The eigenvector (m,n,k) is scalar multiple of C modp. Normalize primitive gcd and overall sign. Since m,n nonzero, retain only C with first two coordinates nonzero. Exhausting all pairs D gives 106 primitive candidate vectors. For any two exponent vectors, absolute difference of integer dot products with primitive C ≤3·4·32=384. So for p>384 equality MODULO p is precisely equality as integers; no possible large-p exceptional collision. Checker groups all sixteen literal integer weights for each primitive candidate. There are twelve nonsingleton sign/order variants; taking absolute coefficients and sorting first two yields exactly (1,1,2),(1,2,3).

For every prime 11≤p≤384 the checker directly exhausts normalized n=1..(p−1)/2 and k=0..(p−1)/2, testing singleton groups. 72 prime panels, 817,668 exact checks, largest383, all yield exactly the three patterns stated. The third is ratio 1:2 up to inversion and swap: n≡−1/2 and k≡−3/2 modp; invert second self, swap roots, power σ² and invert cross to get (1,2,3). Large-p integer patterns similarly allow normalization to those two.

In either actual pattern (m,n,k)=(1,1,2) or (1,2,3), all weights even with span≤12. For p≥11 there are no extra modulo collisions (a nonzero even multiple of odd p has magnitude≥2p>12). The maximum integer weight 2+2n contains exactly monomials x²y² and −xyz. Its eigenspace vanishes, so z=xy. Chord cancellation now implies x/y=±1: directly put U=xy+(xy)⁻¹,V=x/y+y/x,X=x²+x⁻²,Y=y²+y⁻². Chord is XY−X−Y−(U−V)C=0; for C=U, use X+Y=UV and XY=U²+V²−4 to get V²−4=0. Thus same actual radius, contradiction. Every actual crossed pair of distinct roots with nonzero self eigenvalues impossible for p≥11.

## 4. The remaining primes 5 and 7

Only need exclude a crossed pair whose self eigenvalues agree up to sign. Normalize m=n=1; singleton test for p5 and p7 permits k=1 or2 only (explicitly checked). k=2 additive pattern same extreme eigenspace proof as §3: all literal weights even of span8, no extra collisions for p≥5 because 2p≥10. Therefore impossible.

For k=1, both p5 and p7 eigen residue0 group consists exactly x⁻²y²+x²y⁻², so with w=x/y we get w²+w⁻²=0.
- p5: weight residues2 and3 sums exactly −x²−y²−(xyz)⁻¹=0 and −x⁻²−y⁻²−xyz=0. Multiply to get (x²+y²)(x⁻²+y⁻²)=1, i.e. (w+w⁻¹)²=1. But residue0 identity makes this square2, contradiction.
- p7: residue2 sum exactly −x²−y²=0, implying w²=−1, contradicting residue0 identity.
All stated clusters explicitly asserted by checker, no assumption on signs beyond actual orientation changes.

Thus for p5 or p7 labeling each root by its nonzero self eigen class up to inversion must properly color the actual K5-minus-edge root cross graph. There are only 2 classes (p5) or3 classes (p7). The three mutually crossed cores need 3 distinct classes, and either outsider adjacent all three needs a fourth. Impossible.

## 5. Consequence and scope

Combining §§1–4 excludes every odd-prime rotation σ. Any finite cyclic rotation subgroup with odd prime divisor has an element of such prime order. Prior order-four theorem excludes any divisible-by-four rotation subgroup. Rotations over K are cyclic whenever finite (σ↦ξ injective, composition multiply roots because K fixed). Hence any finite such subgroup has order1 or2 in the rank-one square, regardless of torsion-self count. This strengthens previous mixed-only rotation bound. When adjacent torsion pair crossed by non-torsion angle makes K(t)/K finite Galois with rotation index2 (algebraic-unit branch), degree≤4 as before. It does not establish that finite Galois extension structure for no adjacent torsion pair, nor exclude degree2/4 or full plane.

Verifier output: PASS, 16 monomials, 29 directions, rank1 only [0,1,0] and [1,0,0], 106 rank2 candidates, 12 good integer variants normalized classes (1,1,2),(1,2,3), 72 finite prime panels /817668 checks. Exact coefficient and collision grouping only; no numerical search or cutoff.

