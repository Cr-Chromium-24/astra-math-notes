# Deep positive local-unit full-square residual: only seven finite residue primes remain

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing date. For the rank-one full-square local-unit residual at common positive deep self depth α>e/(p−1), combine `plane6_large_prime_deep_exclusion_cutoff1000_v5.md` with the finite analysis below. At residue primes p≥13, the only remaining possibilities are **13, 17, 19, 29, 43, 61, 73**. In particular every p>73 has now been excluded. Earlier separate p2,3,5,7,11 branches treat their own positive depths (and must be cited with their actual audited status). This is not a full local-prime exclusion, a shallow/zero-depth result, or a solution of the plane problem. New finite arithmetic is exact, with no negative SAT status.

## 1. Direct finite mixed equality menu

Use the existing deep reduction: α=K e, K≥1 integer, normalized G∈Fp*, all half-self free residues M_i modulo p nonzero. After all-prime noninteger/nonprime, single-class and ≥4-class exclusions, exactly two or three inverse classes remain. The five sites are three cores 0,1,2 and outsiders3,4. Actual pairs form K5 minus outsider pair; nine selected paths have middle i<3 and leaves (i+1,3),(i−1,4),(3,4). Core triangle selector also legitimate elsewhere; this proof uses only paths.

Normalize the middle and its repeated-class leaf to full-self B=1∈H=Fp; other leaf C=c (sign represented 2≤c≤(p−1)/2). Between doubled residue order ℓ=ord_p(c²). By the general-prime higher/lower mixed theorem, any failed mixed path forces its repeated actual edge to equality k=K. Its normalized fine difference δ≠0 satisfies
    (D/B)²=4+δ²,
where D is the same-class doubled p-primary shift in H, and δ is the original fine digit difference divided by common G u² (u the repeated-class normalized half-self). Fine values telescope on all forced equality edges from the same class: their coarse labels equal in each connected component. Cancellation D=0 is allowed in the finite test; no division by D.

For each fixed p,c, let T consist of the positive representatives of scalar characters k with p/3<k<p/2 and ||kc||_p>p/3, so both self phases proper. Enlarge to Kset by adding k in same interval where
    6ℓ ||kc||_p > (ℓ+3)p
even if C itself not proper. For any k∈Kset with ||kD||_p<p/3 the path colors. For T this is the usual proper-pair and between residue extension argument. Outside T, a=||kc||_p/p≤1/3 but strictly above 1/6+1/(2ℓ); independently adjust the other between doubled residue phase to norm≥1/2−1/(2ℓ). Their sum exceeds2/3 and the companion proof's forced-leaf criterion applies. Signs of self and D phases irrelevant; the restriction k<p/2 loses no norm witness by simultaneous negation. This is a sufficient coloring test, not a necessity claim for actual 3-colorability.

Compute actual finite bad set d=0..(p−1)/2 for which NO k in Kset puts d nearzero. For each d, all nonzero δ roots of δ²=d²−4 comprise a conservative potentially bad fine-step set. Every failed mixed path must have fine difference there. A forced repeated-class triangle against one fixed other class can exist only if three nonzero steps in this same set sum to0 modulo p. The checker evaluates all such triples exactly via membership, allowing repeated values.

For every prime 13≤p≤1000 and every signed class c≠1, author checker `plane6_verify_deep_mixed_all_small_primes_v1.js` performs these finite scalar tests. Exact replay: 163 primes, 12,298,121 d-ratio checks. The sole non-doubling c without any common proper pair phase is (p,c)=(13,5). All bad-step triangle panels:
    p=13,c=2 or5;
    p=19,c=2 or7;
    p=43,c=11;
    p=73,c=24;
    p=79,c=24.
The last panel is eliminated in §3. No other triangle exists in these finite conservative menus. The precise bad d list and six/twelve ordered triangle counts are hard assertions in checker.

## 2. Finite order2/4 linked and unlinked phase masks

When c² has order2 or4 and both leaves of a selected path have same inverse class, a failed path with proper H pair phase possible must have both between p-primary steps in H: if at least one outside H, extend as in the existing binary order2/4 argument. This uses p≥19 in the branches we actually claim; relative p-order≥p gives strict majority in the closed nearzero arc, or single outside adjustment.

If the two same-class endpoints of compared between shifts have a forced actual equality, their normalized shift difference Δ is exactly their normalized fine label difference δ up to sign, by prior deep principal-log potential identity. Thus Δ in computed bad step set of §1. For each possible nonzero Δ up to sign, the finite checker tries all k∈T. For ℓ2, require one k with ||kΔ||_p<p/6 and another with ||kΔ||_p>p/3; for ℓ4, use weaker thresholds ||kΔ||_p<5p/12 and ||kΔ||_p>p/12. These are exactly sufficient by the actual mask inequalities: complementary half-size masks have phase difference norm>1/6 or>5/12 respectively, while equal half-size masks have norm<1/3 or<1/12 respectively. Hence first target prevents complementary masks for a linked path; second target prevents equal masks in the unlinked four-between pattern where failures of three paths would force equality. No need for an artificial common 1/6 and1/3 cutoff.

All finite missing phase targets occur at:
    p13,c5 (three Δ);
    p17,c8 (one Δ, pair proper phases unavailable);
    p29,c12 (one far target);
    p61,c11 (one far and one near target, different Δ).
No other failures. Exact panel list in checker. We omit these primes entirely from the full finite exclusion; no claim those finitely many panels themselves impossible.

## 3. The last p79 triangle panel is impossible by shared potential

For p79,c24, ℓ3, the exact bad d menu is {1,24}. Fine squared roots are −3=76 (d=1) and19 (d=24), with signed step magnitudes32 and16 respectively. The exact three-sum test gives six ordered triangles, each with exactly TWO occurrences of d=24. Analytically two ±16 sum to ±32, and direct sign check excludes all other count types modulo79. Thus at least two different triangle edges must have d=24.

For mixed path B=A=1,C=D=24 (signs irrelevant), failure forces its between p-primary step E_P to be exactly0. If E_P outside H, choose k=34, proper B, C and D norm26/79<1/3. Any extension of H character on E_P has uniform grid from relative order at least79; choose norm≥(79−1)/(2·79)=39/79, with no need to exploit residue adjustment. Sum >2/3, forced-leaf criterion colors. If E_P in H, for each e∈Fp79 compute k proper B and norm kc <1/3; choose residue j/3. Exact inequalities
    3k>p, 2k<p, 3||kc||_p<p,
    9||kc||_p+3||3ke+jp||_{3p}≥6p
give D nearzero and C plus E norm≥2/3. Exact checker finds success for EVERY e≠0 (sole failed scalar e=0). Hence the necessary E_P=0 conclusion in both cases.

In a binary class pattern at this ratio, any selected two-between path colors by proper common pair and order3 strict majority residue adjustment. If none, exact enumeration of all30 nonconstant binary class assignments shows only four patterns, all cores one class, two outsiders different and one fixed other-class outsider. Each core edge of the directed core cycle is forced against that same outsider, with distinct middle centers. A failed core triangle would therefore have two d=24 edges at distinct middle centers, each between shift E_P=0. Orient those shifts consistently to the common residue, so their difference in H equals the nonzero fine difference of those two same-class core vertices divided by common G u², by the deep log potential relation. All three core pairs forced equality and nonzero fine differences. But both shifts zero, contradiction. Thus binary p79 is excluded. In three-class R-empty pattern all three core pairs forced against BOTH distinct outsider ratios; at p79 only one ratio c24 has any bad triangle, so use the other ratio. In three-class R≠empty at p79, squared residue group has order39, so no order2/4 ratio; every tagged pair must be signed doubling and the existing weak-order census excludes it (see §5). Thus the sole p79 triangle case never survives the full class analysis.

## 4. Binary patterns at all other finite good primes

Fix any p∈[13,1000] except the seven listed primes and p79 (handled). Thus p≥23, and every finite forced same-class triangle against a fixed other ratio has been excluded by §1, and every needed linked/unlinked phase target positive by §2. Every non-doubling ratio admits a proper H pair. If c is neither signed doubling nor squared residue order2/4, any genuine two-between path colors by independent residue adjustment and common pair phase. If none, four no-between binary patterns of §3 force a triangle against fixed other outsider, impossible.

If c signed doubling/inverse, use previous exact binary row-space census. Its all-path bad relation menus (doubling, additive, signed sporadic, all permutations and signs) and equality/v3/tropical filters independent of p except modular congruences. The v3 row dot bound≤26 is checked in `plane6_verify_large_prime_doubling_mixed_v3.js`, so p≥29 yields same states. For p23, and also p19 for reference though not fully excluded, `plane6_verify_deep_doubling_p19_p23_v1.js` directly uses exact modular congruences in every initial and combined row-space filter. Both exactly 228 states,194 equality/v3,28 forced triangle,6 tropical. At a finite good prime all the repeated forced edges in each such triangle see the same other inverse class (the other actual vertex may vary but class ratio c fixed), so §1 excludes. At p23 as well. The doubling residue order cannot be2 or4 for p≥19, so the two-between safety assumption holds, as in older proof. All exact speed-equality rejections use deep principal torsion injectivity, not asserted in shallow branches.

If squared ratio order2/4, apply old 18/6/6 binary census: any forced triangle is impossible by §1; all six linked patterns excluded by §2 near phase; six unlinked patterns excluded by §2 far phase and same-mask implication among four between shifts. A failure would already give necessary same-class equality fine difference in the computed δ set; this is the only arithmetic input. No generic modular triple-of-speeds phase theorem is needed in this finite interval.

## 5. Three-class patterns at finite good primes

Retain existing exact 25 partition census and weak-order test of `plane6_rank_one_large_prime_three_class_exclusion_v1.md`. Every R-tagged repeated-leaf pair must be doubling or squared residue order2/4; otherwise proper H pair exists and both between residue masks are strict majority. For p≥19, doubling squared order never2 or4: those require p dividing15 or255. Thus as before, if any R tagged pair is doubling, all selected three-distinct-class paths safe and the same 188 weak-order enumeration excludes all such partitions. Every additional safe repeated-leaf path is handled in that same combinatorial proof, independent of finite character threshold.

If |R|=2 and both pair ratios order2/4, three inverse classes lie in one C4 coset of Fp*/±. Same position census provides a safe three-distinct path. Such three integer free.self speeds must have common strict third phase: otherwise strict-bad classification gives doubling, additive, or sporadic (1,5,8)/(2,3,10) up to signs/scaling/permutation. Doubling requires p|2^8−1, factors only3,5,17. First sporadic requires p divide gcd(5^8−1,8^8−1)=39; second requires gcd(5^8−1,3^8−2^8)=13. None at p≥19. For additive, three distinct powers ζ^j (j in0..3, ζ primitive eighth root) with coefficients ±1 cannot sum zero modulo p≥19: finite 16 nonzero polynomial norm tests in checker give only resultant absolute1 or9. Explicit norm for coefficients (a,b,c,d) of degree≤3 polynomial against X⁴+1 is (a²−c²+2bd)²+(2ac−b²+d²)², obtained by pairing P(X)P(−X). Thus no additive strict-bad. Safe path colors. These exact small norm arguments avoid reliance on large generic p.

For |R|=1, own-linked case: same repeated leaf pair forced equality against the actual middle class, and §2 near phase excludes at every finite good prime. Third-class-linked case: all three repeated-class edges forced against one fixed other class ratio v; §1 triangle exclusion immediately contradicts. No scaled Δ nearzero condition required in this finite-range argument. For R-empty partition all cores one class, each core pair forced against both distinct outsider classes; §1 (or §3 at p79) excludes. All25 partitions exhausted.

## Conclusion and reproducibility

The finite interval proof covers every prime 13≤p≤1000 except {13,17,19,29,43,61,73}. Combine the p>1000 theorem and existing deep reductions; only those seven finite primes remain among p≥13. Earlier separately established p≤11 branches can be added when all dependencies independently audited; no statement about shallow, zero, arbitrary local units, or rank-one square/global plane. All new finite arithmetic uses safe exact integer operations except existing row-space BigInt. New scripts:
- `plane6_verify_deep_mixed_all_small_primes_v1.js`: author PASS 163 primes,12,298,121 checks, exact bad triangle and mask tables, last p79 necessary zero E, four binary no-between patterns, C4 resultant norms1,9.
- `plane6_verify_deep_doubling_p19_p23_v1.js`: exact modular row-space replay PASS 228/194/28/6 for both.
The p79 common-orientation potential application and the three-class C4 ratio/root argument were independently checked. Remaining seven prime panels are genuine gaps in this proof, not evidence of existence.
