# Core-cross quadratic squareclass sieve: no torsion-core unit rank-one configuration of joint torsion denominator at most 512

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026; author exact finite replay against `verify-torsion-core-squareclass-through512.js`. Independently checked twice. This is a **finite scoped exclusion**, not an upper bound on the synchronized torsion orders. In particular the bound from the separate compactness theorem is not yet numerical, and this does not close the unit-generator branch.

## 1. Setup and simultaneous quadratic extensions

Assume actual five-root full-square residual with a rank-one angular multiplicative group, algebraic-unit nonroot generator t, three torsion core self rotations u_i=x_i² (nonidentity), two infinite outsiders, and all three core cross angular units z_{ij} NON-torsion. The exact core chord law
    T_{ij}=z_{ij}+z_{ij}^{-1}=a_i/a_j+a_j/a_i+a_i a_j,
    a_i=x_i−x_i^{-1}
holds. Write u_i=exp(2πi θ_i), nonzero rational phases. N is lcm of the three full-self orders, so C=Q(ζ_{2N}) contains all half-self x_i and traces T_{ij}; core radii 1/|a_i| positive, distinct. Each core z lies in a reciprocal quadratic extension of C, and is an algebraic unit because all angular units are a root-of-unity factor times a power of unit t.

**Lemma.** The three nonzero discriminants Δ_{ij}=T_{ij}²−4 lie in the same squareclass in C^*/C^{*2}.

Proof. Fix any core cross z_e. By Kronecker's theorem a nonroot algebraic unit has some number-field embedding σ with |σ(z_e)|≠1 (if every conjugate modulus1, algebraic integer is root of unity). Full rank one and each cross non-torsion imply all three |σ(z)|≠1 at this embedding. Torsion core a_i remain pure imaginary under σ because x_i root of unity and x_i≠±1; their nonzero ratios and products give real traces. A solution of z+z⁻¹ real with |z|≠1 is real, by reciprocal quadratic or imaginary-part calculation. Thus σ maps every core cross to a real nonzero algebraic number.

For any two core crosses z_e,z_f, common angular rank one implies integers A,B both nonzero with z_e^A/z_f^B torsion. Its image at the above embedding is real, so this root of unity is ±1 globally (embedding injective). Thus
    z_e^A=± z_f^B
exactly with sign in C. The field C(z_e,z_f)/C is Galois as compositum of two reciprocal quadratic splitting fields. Each of its automorphisms either fixes or inverts each z. It cannot invert exactly one of the two, since applying it to the exact relation and dividing would give z_e^{2A}=1 or z_f^{2B}=1, contradicting non-torsion. Therefore every automorphism acts with matching signs on
    w_e=z_e−z_e⁻¹,  w_f=z_f−z_f⁻¹.
Both nonzero (roots not ±1), and w_e/w_f fixed by all automorphisms, hence belongs to C. Its square is Δ_e/Δ_f, proving lemma. Covers case one or both quadratic roots already in C (then fixing signs also coherent). This is stronger than synchronized signs of real discriminants, and critical use of global unit hypothesis in finding one all-large embedding.

## 2. Exact local squareclass signatures

Represent each distinct torsion radius by θ_i=a_i'/N with 1≤a_i'≤floor(N/2) (inversion harmless for radius, trace discriminant and order); choose distinct indices ascending. Exact common denominator condition gcd(N,a_1',a_2',a_3')=1, since lcm denominators of these reduced fractions equals N/gcd. Write U_i=ζ_N^{a_i'}. To avoid confusion with half-sine a_i above, set
    V_i=(x_i−x_i^-1)²=U_i+U_i⁻¹−2.
Then
    Δ_{ij}=D_{ij}/(V_i V_j), 
    D_{ij}=(V_i+V_j+V_iV_j)²−4V_i V_j.
The denominator V_iV_j=(a_i a_j)² already a square in C. Hence lemma forces D_{ij} all in same nonzero squareclass in C. D independent of chosen signs or inversions of half units.

For any rational prime p≡1 mod 2N, primitive Nth root g in F_p, and k prime to N, evaluate U_i→g^{k a_i'}. This specialization extends to residue of C because p split completely in Q(ζ_{2N}), and the chosen primitive Nth root has a primitive 2Nth square root in F_p^* (if N even both roots have order2N, if N odd one chooses minus sign appropriately). Equivalently choose appropriate embedding of cyclotomic integers Z[ζ_{2N}] to F_p and localize at its prime. At this evaluation V_i≠0 because (U_i−1)²/U_i and U_i primitive power nonidentity. All D are algebraic integral, and if D_e,D_f both nonzero modulo this prime, squareclass ratio in C implies same quadratic character in F_p: a square root of their unit ratio is local unit, then reduces to nonzero square. If any D vanishes on specialization, that pair gives no sign constraint at this place; zero is a wildcard, never declared failure by itself. Therefore every selected specialization must have matching *known* Legendre signs across all three pairs; a simultaneous + and − excludes.

This is exact arithmetic, not approximation of physical oscillation/gap flags, and does not require computing z themselves. Using only finite prime/evaluation panels is sufficient exclusion when mismatch found, but if no mismatch found no claim same squareclasses indeed hold.

## 3. Additional local positive-depth/order filter

At any finite place of C(t, actual angular units) over rational p, rank-one global algebraic unit assumption means all angular units local units. Prior equal-chord-valuation result: v(a_i)=v(u_i−1)=common α across the five actual roots. Quick derivation: if depths of adjacent cores differ, chord trace a_i/a_j+a_j/a_i+a_i a_j has unique negative valuation ratio term, impossible integral unit z+z^-1. All depths≥0 since x_i local unit, actual cross graph connected.
For root of unity u_i order p^r>1, v(u_i−1)>0 at every place over p and value exactly v(p)/(p^{r−1}(p−1)); follows cyclotomic identity for primitive p^r. If order not p-primary, prime-to-p torsion factor has nonidentity residue (injective reduction on prime-to-p roots of unity), so depth0. Thus if ANY core order pure prime power p^r, all three must be SAME prime-power order p^r (different exponent gives different positive depth). If p=2 or3 then prior audited positive common depth exclusion forbids. For p≥5 allow (no extra claim). If no core order prime-power, this filter imposes no assumption.

## 4. Exact finite enumeration through N=512

Companion verifier `verify-torsion-core-squareclass-through512.js` enumerates all ordered-by-ascending integer indices a_i' in [1,floor(N/2)] with distinct radii, N=3,...,512. N=1,2 cannot have three distinct nonidentity inverse classes; safe to omit. At each N choose 32 exact specialization panels. Start p=2N+1 and increment by2N until prime (trial division). Verify p≡1 mod2N and 8p² <2^53 ensures all intermediate integer products safely exactly represented in JS Number. For p choose primitive Nth root g via h^((p−1)/N) searching integers h (F_p^* cyclic, guaranteed), assert g^N=1 and g^{N/q}≠1 for prime q|N. Compute powers, verify order closure. For each such p take up to eight primitive k modN up to sign (deterministic indices in reduced-unit list, changing offset by seven each prime), until total32. Evaluate V for every radius label, compute D for each pair, exact modp via integer arithmetic; precompute quadratic residue table by squaring every nonzero residue. Sign masks P,Q of 32 bits mark positive/negative Legendre respectively; zero omitted. No primality/probabilistic or floating numerical tests.

Given triple indices i<j<k, exact necessary no-conflict test
    (P_ij | P_ik | P_jk) & (Q_ij | Q_ik | Q_jk) = 0.
Verifier avoids cubic enumeration by grouping around unique least index i. Full incident edge has all32 signs known, group by P mask; if both incident edges full, only equal group compatible. If one partial edge, compare its known signs with each full signature and process all compatible target indices. If both partial, compare pairwise known signs. These three cases enumerate every possible conflict-free wedge once, then exact third pair cross mask checked. This is complete, no heuristic cut. For each candidate, test gcd joint denominator and local primary order constraint above. Array order deterministic.

Author exact replay census through N=512:
    largest split prime 33889
    full incident edges 5,403,123
    partial incident edges 156,557
    compatible wedges 5,892
    no sign-conflict triples (before primitive/order filter) 209
    primitive/order survivors 4:
        (N; a,b,c)=(7;1,2,3)
        (30;3,5,9)
        (60;5,6,18)
        (60;6,18,25).
Prior direct cubic exact enumeration through N=220 also independently within author code produced same four survivors: 10,909,168 primitive triples,6,260,844 after order filter. This matches grouped verifier subset. No claim the other larger N are excluded by this finite run.

Remaining four tuples are eliminated by elementary exact analytic facts, no approximation:
- N=7, all three core rotations order7. Every conjugate radius belongs to R(j/7), j=1,2,3 up to inversion. Since sin(π/7)>sin(3/7)≥3/7−(3/7)^3/6>1/3, all radii in [1/2,3/2) (use π>3 and sin increasing on [0,π/2]). Thus each conjugate pair gap<1, sum≥1. The real chord trace absolute≤2 by same exact synchronized-gap derivation: trace = ±(R_i²+R_j²−1)/(R_i R_j). Every embedding gives each core angular cross modulus1; each cross algebraic unit so Kronecker forces torsion, contrary to branch hypothesis.
- Other three tuples contain phases 1/10 and 3/10. Their radii R(1/10)=(1+√5)/2 and R(3/10)=(√5−1)/2, difference exactly1. Derive sin(π/10)=(√5−1)/4 via cos(2π/5) from fifth-root sum 1+2cos(2π/5)+2cos(4π/5)=0 and double angle; sin(3π/10)=cos(π/5)=(√5+1)/4. These actual core circles have cross at gap1, so chord law forces angular cross displacement0 modulo2π, z=1 (or algebraic sign-adjusted z=±1), torsion. Contradiction.

Thus no actual specified torsion-core rank-one angular algebraic-unit configuration with common core torsion order N≤512. This exclusion uses stronger arithmetic than synchronized sign flags alone. It does NOT assert N globally ≤512, nor any upper bound on remaining denominators, nor closure of other torsion layouts or entire unit branch. No numerical order bound from compactness computed. Requires prior exact geometric and positive common depth scopes. Credit previous synchronized torsion gap lemma, local ideal/shallow/deep2 and 3-adic restrictions; new simultaneous quadratic squareclass condition and finite exact modular pair signature enumeration.
