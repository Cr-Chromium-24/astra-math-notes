# Two strict third-band phases and one near-zero phase; generic large-prime two-class exclusion

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing local date. New integer phase classification plus explicit finite-prime transfer; applies to the deep integral prime-field rank-one full-square branch when exactly two self inverse classes occur at prime p>186624. The theorem excludes all ratios of those two classes except explicitly listed algebraic exceptional ratios. No assertion for the exceptional ratios, small primes, 3+ classes, or full square.

## 1. Exact integer phase theorem

For positive integer a,b,c, let good mean simultaneous t a,t b∈I°=(1/3,2/3) mod1 and t c∈J°=(−1/3,1/3) mod1 for some t. The triple fails exactly when:
- a=2b or b=2a;
- c=a or c=b;
- after swapping a,b and common positive scaling, (a,b,c)=(1,5,3).
Signs irrelevant. The first two obstructions immediate; sporadic checked by exact interval sweep below.

For converse normalize v=(a,b,c) primitive. Reuse the projected two-dimensional lattice and rational two-torus S in `rank-one-large-prime-nonprime-log-exclusion.md` §1: every S point within λ/2 in torus sup metric of the v-line, λ²≤4/(π_constant||v||₂). The target box center y=(1/2,1/2,0), half-widths (1/6,1/6,1/3). If primitive normal m has m_1+m_2 even, center already in S. Otherwise weight W=|m_1|+|m_2|+2|m_3| is odd. W≤3 implies either m_3=0 and a doubling pair (or impossible single nonzero coefficient), or |m_3|=1 with exactly one of m_1,m_2=±1, forcing c=a or c=b. These are excluded. Hence W≥5, and box shrunk by 3/5 has m-image half-width W/10≥1/2, so includes integral value and gives S point of margin at least1/15. If v-line misses strict box, ||v||₂≤225/π_constant<72. The exact verifier `plane6_verify_two_good_one_small_phase_v1.js` checks every primitive tuple 1≤a≤b≤71,1≤c≤71 excluding b=2a and c=a,b, by sorting rational endpoints and computing simultaneous open interval count. Author replay 147184, exactly (1,5,3) fails. This proves classification, including every boundary coincidence.

For any prime p>186624, nonzero a,b,c in Fp, there exists a character a,b∈I°, c∈J° unless modular versions of those relations hold, with arbitrary individual signs. Same simultaneous approximation as v1: p>32³, pick nonzero k such that signed scaled residues each ≤p/32 in magnitude, divide gcd to primitive (unit mod p); if original modular tuple avoids each obstruction, so does this integer tuple. If norm≥144 the two-torus margin minus distance >1/64, enough to round t to nearest multiple 1/p. If norm<144, an exact open success interval between rational endpoints has length≥1/(9·143²)>1/186624, hence contains such multiple. Necessity of the modular obstructions follows from scalar reduction to the failing integer form. In particular for any nonzero a,b not a signed doubling pair one can put both in I° by selecting a nonzero dummy c avoiding the finite exceptional residues and applying the theorem (or just omit that third constraint thereafter).

## 2. Application: deep prime-field mixed paths

Use full five-root rank-one square and nine genuine selected paths. Let p>186624, local units, α=K e (integer K≥1) with normalized deep log G∈Fp*. All half-self free exponents nonzero, share p-adic exponent valuation r; project full angular free group modulo p^{r+1}. Self steps in its H of order p, normalizing a middle class to full-self B; other class full-self C=cB, c∈Fp* different from ±1. Actual self residues trivial after principal normalization. Between actual doubled residues have nontrivial order O in the cyclic group of squares of Fp*. Character free and residue factors can be varied independently, as in complete p7 proof; one between doubled constraint always can be made good by residue-character adjustment, since its grid order≥2. Two such residue adjustments work simultaneously whenever both orders≥3 and not4 (strict majority on each grid).

For a selected mixed path with one same-class edge:
- high same-class D=±2B, any common proper H character for B,C automatically makes D near-zero;
- lower same-class D outside H, extend proper H character to place D at circular distance≤1/3 (relative order≥p, or infinite; finite quotient suffices); residue adjustment then handles different-class other edge without changing D or selfs;
- same-class equality D scalar in H, use §1 with B,C good and D near-zero. Cancellation D=0 trivially fine. If c is not a signed doubling/inverse doubling, the only potential failures require D/B=±1,±c or sporadic signed ratios (c,D/B)=±(5,3) or ±(1/5,3/5) respectively.
These are sufficient character colorings, no claim of uncolorability if they fail.

Equality arithmetic same as prior deep proof:
    (D/B)^2=4+δ²/(G² u⁴),
where δ=(M_i−M_j)/p^K modp nonzero and u normalized middle half-self. Label by coarse M modp^K and within it fine digit. Thus the potentially bad distinct fine differences, after scaling by common Gu², have squares in {−3,c²−4} and, for c=±5 or±1/5, one additional square 5 or −91/25 respectively. If a square has no root, omit it. Every bad adjacency is a subset of the union of the corresponding additive Cayley steps ±δ in Fp, within the same coarse label.

## 3. Generic two-class conclusion

Exclude the following ratios c (up to independent sign and swapping the two classes):
    c=±2 or ±1/2;  c²=−8 or 13/4 or their reciprocals;  c²=−1; c^4=−1.
The last two correspond to squared residue orders 2 or4. We show all other exactly-two-class configurations impossible.

If there is a genuine two-between path, exactly two classes means its leaves are the same other class. By §1 choose proper H phases on both classes (ratio not signed doubling). Extend free character arbitrarily. The two between doubled residue orders are the same O, nontrivial and neither2 nor4 by the exclusions. Each order-O grid has >half good choices; a joint residue adjustment exists. Thus the selected path colors.

If no two-between path, the usual opposite-cycle selector geometry forces all three cores in one class and outsiders distinct, one other-class outsider. Indeed outsiders same class with opposite core would give two-between; outsiders different and mixed cores would give crossing direction in one directed core cycle. For each of the three core edges select its prescribed path with the other-class outsider. A failed path must be equality and one of the bad fine-step types in §2. If all three paths fail, all three cores share coarse class, fine differences are nonzero and form a triangle in the bad menu.

For ordinary c outside ±5,±1/5, at most two squared magnitudes −3,c²−4 occur. A triangle in steps ±a,±b in Fp (p>3) must satisfy one magnitude twice the other: three same magnitude cannot sum zero; among two magnitudes two matching ones either cancel (requiring third zero) or sum ±2 times that magnitude. Thus c²−4=4(−3) or −3=4(c²−4), giving the excluded c²=−8 or13/4.

For c=±5, three squared magnitudes are −3,21,5. They are nonzero; no pair one quadruple another as rational integers, and the associated small integer differences do not vanish mod p>186624. If each magnitude occurs once on a triangle, then (5−(−3)−21)^2=4·(−3)·21, necessarily modp; difference 421≠0 modp. Thus no triangle. For c=±1/5, multiply squares by25 (a square): −75,−99,−91. All nonzero, no one quadruple another modulo this large p. The triple-sum identity would give (−91−(−75)−(−99))²−4·(−75)·(−99)=−22811, also nonzero. Thus no triangle. In these exceptional sporadic class ratios the additional fine step still causes no triangle at the stated primes.

Consequently some core edge is not bad, and the selected mixed path with other-class outsider colors by §2. This contradicts full-square residual. Since either choice of class center may occur, use reciprocal form of the squared exceptional ratios; order2/4 exclusions are reciprocal invariant. This is an all-large-prime two-class result independent of residue degree or free exponent size, but only outside those algebraic exceptional ratios. It does not eliminate p≤186624, general three-class patterns, or prime-field mixed cases at the listed ratios. 

## 4. Generic exactly-three-class corollary

For p>186624 suppose exactly three distinct inverse self classes, and EVERY pair ratio avoids signed doubling/inverse, signed 5 or1/5, and squared residue order2/4 (c²=−1 or c⁴=−1). Then the square is also impossible, independently of the two-class additional exceptional squared ratios.

Indeed among the 25 restricted-growth three-class partitions of five sites, all except [0,0,0,1,2] admit a selected two-between path whose leaves share one class (direct exact census of the nine prescribed paths, companion PASS 25 partitions, sole exception). Any such two-between path colors with proper H character for its two generic classes, arbitrary free extension and joint residue grids as in §3. Only all cores one class, outsiders two other distinct classes remains. Each core edge belongs to a mixed path with each outsider. By §2 both paths can fail only if within actual edge is equality D, and D/B must lie in {±1,±c_1} for first outsider ratio and {±1,±c_2} for second. Signed5/inverse excluded so no sporadic additional values. Distinct outsider inverse classes mean these two sets intersect precisely at ±1. Thus every core edge is forced bad with D/B=±1, requiring δ²=−3G²u⁴, one inverse fine difference. A triangle of such differences impossible in C_p for p>3 (common coarse labels forced by all equality edges). Contradiction.

This corollary is a generic statement for three classes, not all ratios or small primes. Its short exact partition census is separately frozen in companion `plane6_verify_three_class_same_leaf_selector_v1.js`.

## 5. Remove the exceptional squared ratios −8 and 13/4 for p≥10^6

New strengthening. For p≥1,000,000 the two-class residual is impossible except signed doubling/inverse or squared residue order2/4. The special squared ratios in §3 can now be excluded using the companion proof's forced-leaf band criterion and an elementary finite Fourier estimate.

Let c² be one of −8,13/4,−1/8,4/13 in Fp. None of these c equals signed doubling/inverse or signed5/inverse at this p (clear denominators and compare small nonzero integers). Its squared residue order ℓ≥6: if ℓ≤5 then p divides either (−8)^ℓ−1 or 13^ℓ−4^ℓ (same for reciprocals), all nonzero absolute value <1,000,000. For a mixed equality step D/B=±c (the potential additional bad difference in §2), it suffices to put B phase in I° and C=cB phase of circular norm strictly between1/4 and1/3. Then D good (small norm), middle/same-class leaf standard, and choose E residue character attaining norm≥1/2−1/(2ℓ)≥5/12. The other self plus E norms sum >2/3, so the companion proof's forced-leaf band colors it. This removes D/B=±c from the bad menu.

Such H character exists quantitatively. Let I=indicator of middle open third on Fp, A indicator of the union of open intervals (1/4,1/3),(2/3,3/4). With normalized Fourier transforms, wanted mass
    M/p = f_I f_A + Σ_{k≠0} Î(k) Â(c k).
Both real symmetric, f_I≥1/3−1/p, f_A≥1/6−2/p, f_A≤1/6+2/p<167/1000. For consecutive residues geometric sum gives |Î(k)|≤1/(2|k|_p) and for two intervals |Â(k)|≤1/|k|_p. Split centered frequencies at K0=128. If 0<|k|≤128 and l centered residue c k, the defining squared ratios imply at least one of l²+8k²,4l²+13k²,8l²+k²,13l²+4k² is ≥p: original congruence gives a nonzero multiple p (zero impossible for the positive sum or irrational rational-square ratio). In every case |l|>268 for p≥10^6 (worst 13l²+4·128²≥10^6). Therefore low correction absolute ≤Σ_{1≤|k|≤128}(1/(2|k|))/268 = H_128/268 <6/268<23/1000. High correction by Cauchy-Schwarz and Parseval is ≤ sqrt((2∑_{k≥129}1/(4k²)) f_A) ≤sqrt((1/256)·167/1000)<26/1000. Meanwhile f_I f_A>55/1000. Thus mass positive by explicit rational bounds. This proves existence of desired H character, no unverified spectral assumption.

Now either the two-class pattern has a two-between path (ratio not doubling, squared residue order≥6, ordinary proper common pair phases and independent residue adjustment), or all cores one class and different outsider. In the latter, §2 possible bad equality unless D/B=±1 disappears because D/B=±c now handled; sporadic ratio absent. Core bad triangle impossible as one fixed ± fine-label step. Thus precisely the two exceptional squared-ratio families in §3 are eliminated for primes≥10^6. Remaining generic two-class exceptions signed doubling/inverse and squared residue order2/4 only; no complete mixed theorem implied. 
