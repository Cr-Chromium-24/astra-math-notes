# Sparse resultant phase certificates: deep local-prime cutoff reduced to 190512

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing local date. This v3 reduces the explicit cutoff in `plane6_large_prime_deep_exclusion_lattice_threshold_v2.md` from 1,785,793,904,896 to **190512**. At every residue prime p>190512, a deep positive common self depth α>e/(p−1) is impossible in the rank-one full-square local-unit residual. The finite below-threshold prime range is NOT exhausted, except separately verified branches. This is not a general square/plane exclusion. The sparse certificates concern only a finite set of actual exceptional norm prime factors, not a brute scan up to the prior huge bound.

## 1. Three-dimensional lattice phase targets at sparse exceptional primes

Use the exact covering lemma from v2: for v=(1,c,Δ) mod p, if dual lattice of Z³+Z v/p has no nonzero integer relation of Euclidean norm<9, then every target (1/2,1/2,0) and (1/2,1/2,1/2) is within strict Euclidean distance1/6 of a lattice point. Hence a character of H simultaneously makes both self phases strictly proper and Δ norm respectively <1/6 or >1/3. This is the entire phase existence requirement of the older linked/unlinked proofs.

For order2 class ratio c²=−1, Δ² belongs to {−3,−5,−12,−3/4}. For order4 class ratio c⁴=−1, Δ² belongs to {−3,c²−4,−12,−3/4}. The last two are the scaled sqrt(−3) cases arising in three-class linked triangle. Any nonzero relation a+b c+d Δ≡0 modp with a²+b²+d²<81 forces p to divide a nonzero algebraic norm as in v2. Crucially those norms comprise a **small explicit finite set**: signs of a,b,d do not affect the norms below, so generate all nonnegative triples with sum of squares strictly between0 and81.

For order2 and Δ²=−h, integer h=3,5,12, obtain polynomial at c²=−1 of A+B c with A=a²−b²+h d², B=2ab, norm A²+B². For Δ²=−3/4 multiply relation squared by4, A=4a²−4b²+3d²,B=8ab. Norm nonzero (if B=0, impossible rational square roots h or3/4 except zero). For order4 with Δ²=−h, h=3,12, obtain A+B c+C c², A=a²+h d²,B=2ab,C=b². For Δ²=c²−4, A=a²+4d²,B=2ab,C=b²−d². For Δ²=−3/4, A=4a²+3d²,B=8ab,C=4b². Norm over Q(ζ8) equals (A²−C²)²+(2AC−B²)², nonzero by irreducibility of X⁴+1 (coefficient A positive unless a=d=0, then C>0). These norms are integer resultants; any actual modular relation as above makes norm divisible by p. Individual signs of a,b,d do not affect any norm (only squares of B sign matter). Therefore exact enumeration of these nonnegative triples covers all possible short dual relations.

Companion `plane6_verify_deep_sparse_prime_phase_certificates_v3.js` author PASS:
    1880 norm evaluations per order type;
    1014 / 1251 distinct positive norms;
    maxima 614656 / 377801998336;
    exact sieve and trial division of those integers, complete prime factors;
    filtering p>190512 and p≡1 mod4 (order2) or p≡1 mod8 (order4), only 9 / 371 prime candidates.
For every other prime in the stated range, no short relation, lattice lemma gives both targets directly. No need to enumerate primes not dividing a norm.

At those sparse candidates, we provide fixed positive phase certificates for every possible c and Δ (including roots not actually satisfying a short relation). Enumerate both roots c²=−1 or all four roots c⁴=−1, and each of the four Δ² menu values above. The verifier computes Legendre symbols by exact BigInt power; for each nonsquare Δ² no possible actual Δ; for each square, verify provided nonzero root δ with 2δ<p and δ² exactly that value. Its opposite root has identical phase norm, so one certificate covers both. The c-root computation uses Tonelli-Shanks for the small prime factor list and explicitly checks returned squares and all required distinct roots (degree 2 or4); no unverified root selection. For each actual pair certificate verify two integer multipliers k:
    3k∈(p,2p), 3(kc modp)∈(p,2p),
    first 6 min(kδ modp,p−kδ modp)<p (nearzero),
    second 3 min(...)>p (nearhalf).
These strict integer comparisons are exactly both desired target boxes. All 4778 certificates positive (62 order2 and4716 order4). The verifier checks exact lookup with no missing/duplicate/unused rows. Witnesses were discovered by a deterministic sequence and then frozen; correctness relies ONLY on checking positive fixed witnesses, not probability, completeness of search, or number of trials.

Data files `plane6_deep_sparse_prime_phase_certificates_v3_part0.json` through `...part5.json`, counts 800,800,800,800,800,778; manifest `plane6_deep_sparse_prime_phase_certificates_v3_manifest.json`. Verifier reads the six arrays beside it. No large-prime brute scan. Norm integer arithmetic exact BigInt, then convert safe integers (<2^53) for trial division by fully enumerated sieve primes up to sqrt(maxnorm); certificate modular arithmetic exact BigInt. Author exact replay PASS all counts. This replaces the prior huge analytic cutoff for EVERY linked/unlinked order2/4 phase application (both ordinary and scaled Δ) by p>190512.

## 2. Tighten the generic two-class exceptional squared ratios at p>190512

Previous generic two-class theorem requires p>186624; only its §5 removal of c²=−8,13/4 or reciprocals initially assumed p≥10^6. Replace that Fourier argument by 2D lattice nearest-plane.

Let v=(1,c) in Fp². Any nonzero dual relation a+b c=0 modp with a²+b²<400 leads to nonzero integer a²+8b²,4a²−13b²,8a²+b², or13a²−4b² divisible by p (according to defining ratio/inverse). Each absolute <5200, so impossible. The lattice Λ=Z²+Z v/p has shortest dual≥20. Minkowski second theorem for unit disk gives λ1λ2≤4 detΛ/π<2 detΛ, so successive-minima pair is a basis. Rotate first basis vector by 90° and divide detΛ to obtain nonzero dual vector, thus λ1≥20 detΛ. Hence λ2≤4/(20π)<4/(3·20). Gram-Schmidt second length detΛ/λ1≤1/20. Nearest-plane covering norm < (1/2) sqrt((4/(3·20))²+(1/20)²)=1/24. Apply target center (1/2,7/24), giving B proper and C phase in (1/4,1/3). For these c² special, squared residue order ℓ≥6: if ℓ≤5 p divides (−8)^j−1 or 13^j−4^j, j≤5; first absolute≤32769, second largest j5 factors as 9·41141 and all other absolute≤28305. Thus p>190512 precludes. Forced-leaf argument of older §5 again handles D=±C, removing those special ratios. All other generic comparisons still valid p>190512.

## 3. Tighten signed-doubling branch

In `plane6_rank_one_large_prime_doubling_mixed_exclusion_v1.md`, discrete forced-band pair transfer required p>321²=103041; fine-menu triangle test maximum absolute nonzero difference 190512. The remaining relation rows dot binary class vector have small integer magnitude. The amended exact `plane6_verify_large_prime_doubling_mixed_v2.js` now asserts every such dot test (initial and combined) strictly below190513, and every triangle polynomial magnitude strictly below190513. Replay identical PASS counts 228→194/28/6. Therefore entire signed-doubling exclusion valid for p>190512, with no other 10^6 assumption. Residue order of doubling cannot be2 or4 there (ratios powers of4 give small prime factors). This and §2 plus sparse phase certificates complete all deep two-class ratios at p>190512.

## 4. Tighten exactly-three-class branch

Keep `plane6_rank_one_large_prime_three_class_exclusion_v1.md` partition census, mixed equality menus, and linked Fourier/phase logic. No new combinatorial cases. Replace scaled/ordinary Fourier phase existence by §1 above at p>190512. Verify all ancillary small-integer comparisons at the smaller cutoff:
- Rational doubling/bad-sporadic menus cannot coincide with residue order2/4 c at p>190512: possible rational ratios ±a/b appearing in those menus have a≤16,b≤2, and c²=-1 or c⁴=-1 would require p dividing a²+b² or a⁴+b⁴, nonzero ≤65552.
- For a strict-bad sporadic triple in one order-four inverse-class coset, each sporadic contains a pair with speed ratio 5, so p must divide 5^8−1=390624=2^5·3·13·313 (all factors small). Doubling similarly small factor, additive relation norm ≤81 unchanged. Thus the C4 safe distinct triples argument needs no 10^8 bound.
- Fine-triangle menu polynomials for signed doubling max190512; signed5/inverse triangle test values421 and −22811 (and pair quadruple differences smaller), so all nonzero modulo the stated primes. Generic third-class triangle forcing v²=−8 or13/4 still yields scaled Δ menus already in §1.
- Ratios called doubling cannot be of order2/4 at these primes, and all weak-order/selector arguments unchanged.

Thus the entire three-class proof transfers to p>190512. Combine all-prime deep noninteger/nonprime, one-class and four/five-class structural exclusions; exactly2 and exactly3 now both fully excluded at p>190512. This proves the stated deep-positive local-unit cutoff. The old v2 lattice proof remains valid independently at its old bound; v3 uses a sparse explicit certificate finite completion. We did NOT exhaust primes ≤190512, and the remaining local shallow and zero depths still require separate treatment. 
