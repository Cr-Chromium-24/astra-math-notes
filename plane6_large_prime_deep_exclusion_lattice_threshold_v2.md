# Improved explicit deep-prime threshold via three-dimensional lattice covering

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing date. This is a rigorous analytic replacement for the triangular-tent Fourier step in `plane6_rank_one_large_prime_order2_order4_two_class_exclusion_v1.md` and `plane6_rank_one_large_prime_three_class_exclusion_v1.md`. All their finite class/selector analyses and algebraic ratio arguments remain unchanged. Reduces final deep positive local-unit rank-one square cutoff from 10^32 to **34^8=1,785,793,904,896** (and two-class order2/4 threshold from 5000^8 to 24^8=110,075,314,176). Still finite range below threshold not exhaustively solved; all earlier smaller-prime proofs unaffected. No large prime scan.

## 1. Elementary covering bound for the required dimension three

Let Λ be a full rank lattice in Euclidean R³, with shortest nonzero dual vector length λ1(Λ*)≥R. Write λ_i for Euclidean successive minima of Λ. Choose independent vectors v_1,v_2,v_3 of lengths at most λ_1,λ_2,λ_3 respectively (first shortest, then choose an independent vector in second minimum ball, then outside their span in third). Minkowski's second theorem for the unit ball of volume 4π/3 gives
    λ_1 λ_2 λ_3 ≤ 6 det(Λ)/π < 2 det(Λ).
Thus v_1,v_2,v_3 generate Λ itself: their determinant absolute is a positive integer multiple of det(Λ), at most the product of lengths, strictly below twice det. The cross product (v_1×v_2)/det(Λ) is a nonzero dual vector: its scalar product with any lattice vector is an integer, the determinant of three lattice vectors divided by covolume. Hence
    ||v_1×v_2|| ≥ R det(Λ),
    λ_1 λ_2 ≥ R det(Λ),
    λ_3 ≤ 6/(π R) < 2/R.
Gram-Schmidt lengths for the basis v are b_1*,b_2* ≤ λ_3 <2/R, while b_3* = det(Λ)/||v_1×v_2|| ≤1/R. For any y∈R³, nearest-plane rounding in this basis (round last orthogonal coefficient to nearest integer multiple of v_3, subtract, then second, then first) leaves orthogonal residual components each at most half the corresponding Gram-Schmidt length. Consequently some lattice point within Euclidean distance
    (1/2) sqrt(b_1*²+b_2*²+b_3*²) < 3/(2R)
of y. This is strictly <1/6 when R≥9. The strict inequality comes from π>3, not rounding convention or approximate constant.

Now let p be prime, v=(1,c,Δ) in F_p³, and Λ=Z³+Z v/p (using any integral residue lifts). This lattice has determinant 1/p and its dual is precisely integer vectors (a,b,d) with a+b c+d Δ≡0 modp. If it has no nonzero dual vector of norm<9, then R≥9. Apply the above covering lemma to target centers (1/2,1/2,0) and (1/2,1/2,1/2). The lattice point reduces modulo Z³ to k(1,c,Δ)/p for some k modp. Sup distance bounded by Euclidean <1/6, so both self phases strictly within (1/3,2/3) and the Δ circular norm respectively <1/6 or >1/3. These are exactly the two positive H-character targets required in the earlier linked/unlinked mask proofs. No Fourier cutoff, approximate equidistribution, or negative computation.

## 2. Improved norm/resultant bounds for missing short relations

In the linked/unlinked cases the class ratio c satisfies c²=−1 or c⁴=−1. For the ordinary bad equality menu, Δ²=−3 or c²−4. Any relation a+b c+d Δ=0 modulo p with integer Euclidean coefficient norm<9 leads to a nonzero integer resultant divisible by p, as proven in `plane6_rank_one_large_prime_order2_order4_two_class_exclusion_v1.md` §2:
- c²=−1 reduces after squaring to conjugate quadratic norm, nonzero because h=3 or5 nonsquare;
- c⁴=−1 gives nonzero degree≤2 polynomial against irreducible X⁴+1.
All complex factor values a+b c±d Δ have magnitude at most
    sqrt(a²+b²+d²) sqrt(1+1+5) < 9 sqrt7 <24
by Cauchy-Schwarz (|c|=1, |Δ|≤√5). The resultant has at most eight such factors. Therefore if p>24^8, no short relation; lattice covering proves both required targets. This replaces 5000^8 cutoff of the order2/4 two-class theorem by 24^8, all combinatorics unchanged.

For the third-class-linked triangle case, Δ²∈{−3,−12,−3/4}, so Δ equals ±ξ, ±2ξ or ±ξ/2 where ξ²=−3. If Δ=2ξ, direct relation factor a+b c+2d ξ has modulus <9 sqrt(1+1+12)=9 sqrt14<34. If Δ=ξ/2, clear denominator by multiplying2: factor 2a+2b c+d ξ has modulus <9 sqrt(4+4+3)=9 sqrt11<34. For Δ=ξ bound smaller. Nonzero resultant same proof using irreducibility/rational-square obstruction. Thus at p>34^8 all three instances exclude a short dual relation. The lattice lemma then supplies proper-self/nearzero target as needed, replacing 10000^8 cutoff of the three-class theorem. All other inequalities used by generic/doubling class proofs hold comfortably because both new bounds exceed 10^6.

The exact values and rational checks:
    9²·7=567<24²=576,
    9²·14=1134<34²=1156,
    24^8=110075314176,
    34^8=1785793904896.
No borderline relation omitted since strict norm<9 suffices and covering estimate strict.

## 3. Scope outcome

The earlier complete large-prime deep local-unit argument is unchanged except for this sharper analytic phase existence. For every p>1785793904896, all deep positive common α>e/(p−1) in rank-one full-square residual impossible. The remaining local-prime finite range below this bound is not exhaustively checked. Nor are general shallow depths or α=0 and global square/plane claimed excluded. Independent Cold review requested for this lattice replacement. The older Fourier proof retains validity at its original larger threshold.
