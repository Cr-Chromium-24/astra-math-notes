# Large-prime two inverse classes with signed doubling ratio excluded

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing local date. Under the deep positive prime-field rank-one full-square hypothesis with exactly two inverse classes at p≥1,000,000, this excludes their signed doubling/inverse ratio. It closes another exceptional family of Modular generic large-prime two-class results. Together with `plane6_two_good_one_small_and_large_prime_two_class_v1.md` §5, the only possible two-class ratios at these primes now have squared residue order2 or4. This is not a complete two-class theorem, small-prime theorem, or plane solution.

## 1. Equality bad-menu for a mixed path with doubling classes

All genuine mixed higher or lower paths already color for every p≥11 by the companion `plane6_all_prime_higher_lower_mixed_path_v2.md` (Cold PASS), so any failed mixed path forces equality k=K. Normalize middle/same-class self B, other class C with C=±2B or C=±B/2. The between doubled residue order ℓ=ord(4) (or inverse) ≥4, since p≥11. Use the forced-leaf band in the companion proof's theorem: if B proper, D nearzero, C circular norm a∈[1/6+1/(2ℓ),1/3], independent residue adjustment gives E norm≥1/2−1/(2ℓ) so a+norm(E)≥2/3 and the leaf colors.

For d=2, sufficient B phase norm in the open interval I_1=(1/3,17/48) (or its negative), because C=2B then norm between7/24 and 1/3, enough when ℓ≥4. For d=1/2, instead choose C phase norm in I_2=(7/24,1/3), B=2C proper, same forced-leaf criterion. In both cases require D circular norm strictly <1/3. We establish an exact bad modular ratio menu for these conservative sufficient intervals at p≥10^6:
    d=2: D/B up to sign ∈{1,4,7,10,13,16};
    d=1/2: D/C up to sign ∈{2,5,8}, so D/B ∈±{1,5/2,4}.
If D=0, obviously good. All other ratios admit the claimed pair of scalar phases.

Integer phase proof: for two positive primitive integer speeds a,b, first phase target I_j and other nearzero, if a≥2 choose first phase center of I_j by a choices of t differing 1/a. Coprime b gives an equally spaced a-grid of second phases, containing one within circular norm≤1/(2a)≤1/4. Both strict margins ≥1/96 (half the smaller target width). If a=1 and b≥96 (I_1) or b≥48 (I_2), the middle half of I_j has b-image interval length≥1, giving second phase exactly integral and first margin≥1/192. Remaining b are finite. Exact rational intersection of I_j with each D-allowed interval ((k−1/3)/b,(k+1/3)/b) gives the listed bad multiples, and for every good b there exists overlap length strictly >1/320. Midpoint has both phase margins >1/640 since speed b≥1. Companion checker verifies every such rational interval and lengths, including endpoint coincidences.

Transfer to Fp: for nonzero first and second residues, pigeonhole p>321² simultaneous scalar multiples in 321×321 boxes of T², select difference scalar with signed reps magnitude≤p/321. Divide absolute reps by gcd (unit modp). If original ratio avoids the signed bad multiples, resulting primitive speeds avoid the integer bad cases above. Their real phase solution has uniform margin>1/640; round to nearest n/p (loss≤1/642). Signs harmless for target circular norms. Thus desired scalar character exists unless the listed modular bad multiples. The conjunction of D nearzero, B proper, C forced-leaf norm proves the mixed equality criterion.

## 2. Forbidden forced triangle, all doubling patterns

Let u be normalized same half-self class. An equality cross with magnitude D/B=b' implies normalized fine difference squared δ²/(G² u⁴)=(b')²−4. From §1 the only potentially non-colorable equality menus for class ratios2 orinverse2 have squared differences respectively
    S_1={−3,12,45,96,165,252};
    S_2 after scaling by square 4: {−12,9,48}.
For any three nonzero differences x+y+z=0 with x²,y²,z² in the corresponding scaled set, necessarily (z²−x²−y²)^2=4 x²y² modp. Every ordered triple of elements in each S_j (including repetitions) gives nonzero integer difference of absolute size ≤190512 (exact 243 tests). Since p≥10^6 no such triangle. This also holds if some actual set elements nonsquares and omitted. Thus in any doubling-class residual, mark every actual same-class edge used in a genuine mixed selected path forced equality in this bad menu; no triangle of such forced edges. In such a triangle all same-class vertices would share coarse label mod p^K by equality, and normalized fine differences telescope exactly, so algebraic triangle contradiction applies.

## 3. Class and strict-bad relation census, final 6 states killed by an additive valuation relation

All two-between selected paths in these two-class patterns have common squared residue order ℓ=ord(4). At p≥10^6 it is not2 or4 (the primes dividing 4²−1 or4⁴−1 are smaller), and ≥3. Thus any strict good triple of actual integer free self speeds on a two-between path gives proper character and independent residue joint adjustment. Every such path in a residual must be one of exact bad speed triples (doubling/additive/signed sporadic), as in corrected p7 deep v2.

By scaling residue vector and choosing self inverse orientations, every binary class assignment has normalized M_i residues in {1,2} modp, all 30 nonconstant labeled assignments. (This normalization of residues need not coincide literally with the originally chosen u_i reps: the common nonzero scalar can be removed in congruence tests; actual integer speeds are signed after inversions. A homogeneous relation is unaffected.) Generate all complete bad relation menus for each two-between path, including all six permutations of each sporadic and all four relative signs, combine homogeneous row spaces with exact BigInt elimination. Known residue vector C_i=1/2 requires every primitive row's dot product with C vanish modp. All retained and candidate primitive reduced rows have |dot|<10^6, explicitly checked BEFORE every modular rejection on every initial and combined row, so the condition is exactly dot=0 for all these large primes. No auxiliary finite-prime guess. Reject rank5, exact equal absolute M_i (deep principal torsion would imply same radius), and v3 proportional component contradictions as in corrected p7.

Exact census in companion:
    all 228 row-space states; 194 killed by equality/v3;
    28 of remaining killed by forced triangle from §2;
    last 6 states, each exact additive valuation contradiction.
For clarity, the final six are the class pattern of one different doubled-class core and four other-class roots, with the two possible outsider choices (up to permuting core indices). In a representative pattern (2,1,1,1,1), residual exact states imply either
    M_0=2M_3,  M_2−2M_3+M_4=0,
or
    M_0=2M_4,  M_1+M_3−2M_4=0.
Their sign-consistent variants across cores are all covered by exact row-space membership. A doubling pair containing an outsider has equal v3, so in a residual each of the other three v3 values must be strictly GREATER (otherwise their outsider-containing triple colors by the orientation-free 3-adic character theorem). But the displayed additive relation contains exactly one member of the doubling pair with coefficient prime-to3 and all other terms outside that pair. That term then has uniquely minimal 3-adic valuation, impossible in a zero sum. Checker proves each remaining state by the exact same rule (row-space doubling implication and a primitive row with exactly one pair member of unit mod3 coefficient). This is not just proportional pair detection.

Companion `plane6_verify_large_prime_doubling_mixed_v1.js` exact author replay PASS:
    menus [[1,4,7,10,13,16],[2,5,8]], triTests243, maxTriangle190512;
    all228, killed194, tris28, tropical6.
All arithmetic on these finite menus exact rational/BigInt, no sampled or unknown status. Thus every signed doubling/inverse two-class residual at p≥10^6 impossible.

Together with generic §3/§5 of `plane6_two_good_one_small_and_large_prime_two_class_v1.md`, any deep rank-one full-square with exactly2 classes at these primes requires squared residue order2 or4 for the class ratio. Those last ratios not treated here; three-class and other shallow/zero branches remain. 
