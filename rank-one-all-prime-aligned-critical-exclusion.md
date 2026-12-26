# Aligned critical positive-depth local-unit full square excludes every residue prime p≥11

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

Frozen 27 December 2026 (Beijing local date). This covers a new infinite family of residue primes without bounding degree, ramification, or torsion order. Scope: the existing rank-one full-square five-root residual, local generator a unit, odd residue prime p≥11, common self depth α=c_k=v(p)/(p^k(p−1)) which is also a free-depth level of the optimally torsion-normalized generator. It does NOT cover unaligned critical depth, other shallow or deep regimes, zero depth, or the entire square/plane.

## 1. Inputs and notions

Use the existing five rooted radii with three cores and two outsiders; the actual cross graph is K5 minus the outsider-outside edge. All nine outsider-containing triples are selectable rooted paths: each both-outsider triple has its core as middle; for either outsider and a core pair the selected path uses the core edge with one of the cores as middle, the two outsiders prescribing opposite directed cycles on the core pairs. The genuine core triangle is also available. This is the existing exact selector theorem and checker (verify-rank-eight-seven-square-nine-paths-triangle.js).

All angular units are torsion multiples of powers of an algebraic nontorsion generator t. At a local-unit place the common positive self depth follows the equal-depth chord lemma (square-rank-one-unit-ideal-arch-bounds.md). Write e0=v(p), a_j=x_j−x_j^−1 for half-self x_j; actual cross z satisfies
    z+z^−1 = a_i/a_j + a_j/a_i + a_i a_j.
Since p odd and α>0, signs can normalize every x_j to principal units. Changing signs/inverting a half-self merely flips the chord sign of z if necessary or reverses the full self, retaining full self angular edge ±x_i² and doubled actual cross z² up to inversion. Independent leaf gauges make each selected path have middle full-self B, leaves A,C, doubled cross steps D,E, and the two cross-neighbors of each leaf at offsets 0,D or 0,E respectively. Color each angular group coset independently after applying a finite-group homomorphism. In additive finite quotient notation, a character into R/Z suffices if all three self phases lie in I=[1/3,2/3] and D,E in J=[−1/3,1/3] modulo 1: use the three half-open thirds of the circle with a separate phase offset per leaf. Indeed I intersects I shifted by either doubled cross whenever its circular norm ≤1/3. The shifted half-open thirds distinguish even endpoint phases 1/3,2/3 exactly.

Use the optimal torsion normalization proven in square-rank-one-p5-shallow-noncritical-depth.md §1 (all odd primes). The depth formula d(m)=v(s^m−1) for normalized generator s, and
    v(λs^m−1)=min(v(λ−1),d(m))
for principal torsion λ, hold also after finite root extensions; at aligned critical α=c_k, some d(p^r)=α. Set S=s^{p^r}. Adjoin a primitive p^{k+1} root ρ of depth α. The leading vectors of S−1 and ρ−1 form independent F_p-directions (otherwise matching power of ρ cancels S's leading term, impossible by optimality). In the finitely generated angular group, quotient by principal units of depth strictly greater than α. Its finite quotient G splits as P×R, P abelian p-group, R cyclic of order prime to p injecting into residue field. The image of principal units of depth≥α is H≅F_p², via leading residues. Each full-self x_i² gives nonzero v_i∈H. The two independent leading generators are S and ρ. All principal units at depth≥α lift to torsion and free terms of depth≥α by optimality, proving this is the full leading subgroup even if particular actual selfs do not span it. Scalar multiples, sign changes and the corresponding arithmetic residue ratios below are in this same H.

## 2. Exact cross rules at aligned depth

If two self vectors agree up to sign, orient them equal. Their free and torsion leading exponents separately agree modulo p, so
    v(x_i/x_j−1)≥pα>2α.
The valuation rule includes the critical boundary α=e0/(p−1): the pth power has depth≥pα; for shallower α it is exact. The torsion ratio likewise has depth≥pα. As in previous chord proofs, v(a_i−a_j)=v(x_i/x_j−1). From
    (z−1)^2/z = (a_i−a_j)^2/(a_i a_j)+a_i a_j
obtain v(z−1)=α, with (z−1)/a_i reducing to ±1. Thus doubled cross D=±2B when that full self is B (the opposite sign is removable by reversing the leaf gauge).

If v_i=c v_j for c∈F_p^* outside ±1, write c as an integer representative. Leading independence gives v(x_i/x_j^c−1)≥pα>2α. Binomial expansion around x_j=1+δ gives
    x_j^c−x_j^−c=2cδ−cδ²+O_v(>2α),  a_j=2δ−δ²+O_v(>2α).
Consequently q=a_i/a_j differs from rational c by relative depth>α. The Teichmuller lift τ of c satisfies v(c/τ−1)≥e0>α. Orient z to reduce to c, possible by reduction of the chord equation. Exact identity
    (z−q)(1−1/(zq))=a_i a_j
has second factor local unit because c≠±1. Thus v(z−q)=2α and z/τ has depth>α. In G its doubled cross is entirely prime-to-p residue and vanishes under projection G→P.

For nonproportional leading vectors, q=a_i/a_j reduces outside F_p. Orient z to reduce to q. Its squared residue is not 1. In particular the relative order of its doubled cross modulo H is ≥2. The same exact identity gives v(z−q)=2α.

## 3. All actual repeated projective lines are excluded

A projective line denotes a one-dimensional F_p-subspace of H.

First suppose a selected path has B and A=cB proportional, C independent. For equal inverse classes c=±1, D=±2B. Choose χ(B)=χ(C)=(p−1)/(2p) (valid phase I); D then has norm 1/p≤1/3. The other cross E is nonproportional, so its relative order L modulo H is ≥2. Extend χ to ⟨H,E⟩: the possible E phases form a translated grid of L equally spaced values. Some lies in J (indeed length 2/3), and the character criterion gives proper three colors.

For distinct inverse classes c≠±1, kill residue factor R: D becomes zero. A leaf with self cB now sees just one middle hue at each angular site. Along each A-cycle of length p the middle hue is nonconstant since A generates the same subgroup as B and the middle is proper on B. Any odd cycle with two-element lists not all identical is list-colorable: start at a vertex with a color absent at a neighboring differing list, traverse the other direction greedily, then color the last with color automatically distinct from the initial and chosen to avoid its prior neighbor. Thus it suffices to color the middle and C layers.

If E (after residue projection) lies outside H, prescribe χ(B)=χ(C)=(p−1)/(2p); its extension grid on E has size at least p so some phase lies in J; apply the two-layer version of the character criterion. If E∈H, write E=xB+yC. When both x,y nonzero, project H onto F_p sending B→y, C→−x: E=0 and both self shifts nonzero. Color the middle p-cycle properly; C also has one sensed middle site and receives nonconstant two-lists, as with A. If E=tB, use H coordinates (b,a) along B,C. Let G0(b), F0(a) be arbitrary proper p-cycle colorings, hues in Z/3. Middle F0(a)+G0(b). Choose h(b) avoiding both G0(b),G0(b+t) (possible). C-leaf F0(a)+h(b) is proper along C and both cross edges avoid the middle. If E=tC instead, use C-leaf F0(a)+G0(b), middle h(a)+G0(b) where h(a) avoids F0(a),F0(a−t). This is proper along B. Again A extends by nonconstant lists. E=0 is included. Every case is independent of the ambient size (color cosets of the generated subgroup).

If all five selfs lie on one projective line, project away residue. Select any of the nine paths, choose middle phase (p−1)/(2p). Each equal-inverse-class leaf colors by a phase offset since D=±2B; each differently proportional leaf has doubled cross zero and extends by the preceding odd-cycle lists. Contradiction.

If multiple projective lines occur and there is any repeated actual line pair, a legitimate selected path has B,A on same line and C independent. Proof of selector: choose a repeated line with an actual pair. If it has two cores and another-line outsider, take that pair with that outsider. If it has a core and outsider and other outsider differs, take the both-outsider path centered at that core. Otherwise both outsiders belong to the repeated line and some core belongs to it; a different-line core exists and opposite directed core cycles supply the required core-pair/outsider path with same-line core in the middle. The case of both outsiders but no core is not an actual repeated pair. A repeated pair of two cores and both outsider labels same its line is included in the last case. These exhaust. All repeated actual line cases are therefore excluded.

The only remaining case has three distinct core lines, all different from both outsider lines; the outsider lines may coincide, because there is no actual edge between outsiders.

## 4. A proper-self path exists in the remaining case

Let I_p={j∈Z/p : p/3≤j≤2p/3}, n=|I_p| and f=n/p. It is symmetric, a contiguous interval of n residues. Choose uniform linear functional φ∈Hom(H,F_p). Let C0 be the number of core selves and O the number of outsider selves whose φ-values lie in I_p. Each is proper with probability f; every core-outsider pair independent. If no outsider-containing triple is simultaneously proper, pointwise C0 O≤O−2·1_{O=2}. Therefore
    6f²=E(C0 O)≤2f−2Pr(O=2).
For p≡2 mod3, f>1/3, impossible. For p≡1 mod3, n=(p−1)/3, f<1/3, and q=Pr(O=2)≤f(1−3f)=f/p<1/p. Independent outsiders would have q=f²>f/p. Thus they lie on one line, and their joint proper event has probability a multiple of 1/p, forcing q=0. In the value coordinate of a fixed outsider U, the union of the two proper outsider events occupies 2n distinct residues.

Take two core vectors v,w. They are independent and U=av+bw with a,b≠0 because its line differs from each. The simultaneous proper pair φ(v),φ(w)∈I_p induces all values of a I_p+b I_p. None can activate either outsider (would give a proper triple). But Cauchy–Davenport over the prime field gives |a I_p+b I_p|≥min(p,2n−1)=2n−1; the complement of outsider events has only p−2n=n+1 residues. Since p≥11 and in this case p≥13, n≥4, 2n−1>n+1. Contradiction. Hence a proper-self triple with outsider, and thus a legitimate selected path with proper φ, exists.

## 5. The only delicate simultaneous character-extension case

Fix a proper-self selected path as above; B middle, A,C leaves. All actual pairs nonproportional. For a character on H from φ/p, extend uniformly to ⟨H,D,E⟩. For a step of relative order L, its phase grid has L equally spaced entries; at least floor(2L/3) lie in J. Relative order≥2. This count is >L/2 except for L=2,4, when it is still ≥L/2. If either relative order is not 2 or 4, the union bound gives joint success. If one is 2 and the other4, both are prime-to-p relative orders and their p-primary projections lie in H. Their residues generate the same cyclic order4 group. Hence extension is a shared grid j=0,1,2,3; order2 good choices include one parity and order4 good choices include two consecutive choices (possibly wrap); intersection nonempty. (For all applications the leaf cross sign is arbitrary; reversing it changes nothing.)

For both relative orders2 or both4 we derive an extra arithmetic relation. Since A,B independent, write C=dA+eB for d,e∈F_p, choose integer representatives; d≠0 since C nonproportional to B. Write x_A,x_B,x_C the half-self units. Leading independence implies
    v(x_C/(x_A^d x_B^e)−1)≥pα>2α.
Using the identity a(xy)=a(x)(y+y^−1)/2+a(y)(x+x^−1)/2, where a(x)=x−x^−1, and principal depths≥α, gives
    a_C−d a_A−e a_B=O_v(>2α).
Indeed (x+x^−1)/2−1 has depth≥2α, and exponentiation gives a(x^d)=d a(x)+O_v(>2α) by the integer binomial expansion including inverse. Let Q_A=red(a_A/a_B), Q_C=red(a_C/a_B), non-F_p. Then q_C−d q_A−e=O_v(>α), where q_i=a_i/a_B. Orient actual cross z_i to reduce to Q_i, so z_i−q_i has depth2α. Since both relative orders prime-to-p, the principal factor of each z_i² in G lies in H; squaring is an automorphism of finite P (odd p), so principal factor of z_i also lies in H. Choose Teichmuller lifts τ_i of Q_i (adjoin finite roots of unity if needed), write z_i=τ_i(1+ε_i) with v(ε_i)≥α, and let K_i be its leading residue at depth α (zero allowed). The Teichmuller lifts lie in an unramified extension of rational p-adics, so v(τ_C−dτ_A−e)≥e0>α. Taking difference z_C−d z_A−e at depth α consequently yields
    Q_C K_C=d Q_A K_A.
The p-primary components of D,E are the leading double residues 2K_A,2K_C, so identifying H with its leading residue space:
    E_P=(d Q_A/Q_C) D_P.

Both relative order2 means Q_A²=Q_C²=−1, Q_C=±Q_A: e=0, d=±1, E_P=D_P; both residues are the same unique element of order2. Thus their phases agree and both can be good.

Both relative order4 means Q_A,Q_C primitive eighth roots. If proportional over F_p, e=0 and E_P=D_P. Their order4 residues are same or inverse; by choosing the order4 residue character j/4 for j=0 or2, both phases are identical and one of x or x+1/2 lies in J. Done.

Otherwise Q_A,Q_C nonproportional implies p≡3 mod4 (if p≡1, i=Q_A²∈F_p and every primitive eighth root differs by an F_p scalar). Using half-self orientation and compensating cross sign choose Q_C=Q_A³. If p≡3 mod8, Frobenius shows s=Q_A+Q_A³∈F_p and s²=−2; C=−A+sB. If p≡7 mod8, s=Q_A−Q_A³∈F_p with s²=2; C=A−sB. In either case d=±1, e² equals −2 or 2 respectively. The leading relation says E_P=±i D_P, i=Q_A²∉F_p. If D_P=0 then both zero and trivial residue phase suffices. If D_P≠0, D_P,E_P are independent in H, and φ↦(φ(D_P),φ(E_P)) bijects Hom(H,F_p) with F_p².

## 6. Exact finite and Fourier counting for the nonproportional order-four case

Here we are allowed to choose φ afresh FOR THE FIXED PATH, seeking both proper self phases and jointly good cross shifts. Proper functionals count
    M_p = # {(a,b)∈ I_p² : a+e b∈ I_p},
since C=±A+eB and I_p symmetric. Its normalized mass M_p/p² can be lower-bounded independently of the cross principal orientation. A shared order-four residue phase j/4 is added with signs ± to φ(D_P)/p and φ(E_P)/p. Each coordinate has ≥2 good j. Disjoint allowed sets only if both consist of two consecutive j, opposite to one another. With plus sign the exactly-two masks occur on four open intervals of length1/12, namely (1/12,1/6)→{0,3}, (1/3,5/12)→{2,3}, (7/12,2/3)→{1,2}, (5/6,11/12)→{0,1}. Endpoints may be included for the upper count; reversing a sign reflects the coordinate and preserves counts. Hence at most
    4(p/12+1)^2
functionals fail jointly, by bijectivity of the two principal evaluation coordinates. Strict M_p greater than number of bad pairs suffices.

For p≥5000, let F=1_{I_p} and normalize finite Fourier transform by 1/p. F is even and real Fourier. Orthogonality gives
    M_p/p² = f³ + sum_{k≠0} Fhat(k)^2 Fhat(ek).
Parseval gives sum |Fhat|²=f; geometric sum of consecutive residues and |sin(πk/p)|≥2|k|_p/p gives |Fhat(k)|≤min(f,1/(2|k|_p)). Here |k|_p centered least-absolute representative. Put ℓ centered representative of ek. Then ℓ² ≡ ±2k² mod p, so ℓ²+2k²≥p for k≠0: the congruence difference or sum is a nonzero multiple of p (zero impossible for positive k² in the minus case or irrational √2 in plus). If |k|_p≤32 then |ℓ|>54 for p≥5000. Thus low-frequency correction at most (f−f²)/(2·54)≤1/432. High-frequency absolute correction ≤ f·2 sum_{k≥33}1/(4k²)≤ f/64≤167/32000. Also f³>369/10000, f≤167/500. The rational inequalities and resulting strict comparison are:
    M_p/p² > 369/10000−1/432−167/32000
             > 4(1/12+1/5000)^2 ≥4(p/12+1)^2/p².
They are checked using exact integer multiplication, not floating approximations.

For 11≤p<5000, p≡3 mod4, companion script verify-aligned-critical-large-prime-order4.js checks every prime by trial division, computes a root of target ±2 (either root gives same proper count), n=|I_p| and exact
    M_p = sum_{b∈I_p} max(0,n−|eb|_p).
This follows by intersecting the contiguous cyclic interval with its translate, because n<p/2. It enumerates exact good 4-bit masks for each a∈F_p using condition 3min((4a+jp) mod 4p,4p−((4a+jp) mod4p))≤4p. Ordered disjoint mask cross counts give the exact number of bad principal pairs. All arithmetic here is small integral Number arithmetic, exact below 2^53; the high-prime rational comparisons use BigInt. Author replay:
    {"PASS":true,"primes":337,"worst":[47,7,74,64],"margin":2}
Worst ratio proper/bad = 74/64 at p47; positive margin at least2 everywhere. No negative solver status or cutoff.

Thus a proper functional with simultaneous character extension exists even in the last order-four case. Pull back the resulting three-coloring of the selected rooted path along cosets and exact earlier selector extension to obtain six colors of the original finite unit-distance graph.

## Conclusion

Every aligned critical positive common depth α=c_k that equals an optimal free depth is impossible at every local-unit place of a rank-one full-square residual above odd prime p≥11. Combined with prior audited p5 and p7 aligned critical results this handles the aligned critical regime at every residue prime≥5. This general-prime extension was independently reviewed. In particular there is no statement here that every positive depth at primes≥11 is excluded: unaligned critical, noncritical shallow, deep-prime-field, and zero regimes are outside this new theorem. No full-square, radial-rank-eight or whole-plane conclusion.
