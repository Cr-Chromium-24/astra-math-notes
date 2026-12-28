# Complete exclusion of all exactly-four-controlled layouts of the equal-speed 111 rank-one square

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; corrected mathematical proof and applicable computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. Precise scope: genuine h=8,d=7 full-square rank-one angular-unit residual with exactly three infinite core selfs of identical absolute free projection and two true nonadjacent torsion outsider selfs. Depend on the [actual complete L1 chain](square-111-odd-outsiders-triple-spokes.md) and the corrected 3-adic depth-e/first-carry theorem (original square-111-3adic-exact-depth.md **together with essential** square-111-exact-depth-essential-addendum.md). This closes the last controlled-count case under those dependencies. Other controlled-count manuscripts separate. No claim beyond the stated square residual.

## 1. Exhaustive three-layout classification and local notation

Write oriented core full angles X_i=x_i² multiplicatively with same signed nonzero free coefficient, W_i=X_i/X_(i+1), modulo3. The two actual torsion outsider full steps T,U have odd prime-to3, multi-prime orders≥35 (L1), and are distinct up to inversion (distinct radii). H0=<T,U> lies in each actual <W_i>. The T path centered at i is controlled iff W_i≠T^±1, the U path centered at i+1 is controlled iff W_i≠U^±1. Thus every W_i contributes at most one exception. Exactly four controlled paths means exactly two of the three W_i are exceptional. Cases after cyclic relabeling and inversion of outsider steps (exchange outsider types only if also reversing the cycle) are:
- **A, same outsider twice:** W0=W1=T, W2=T^-2. The first two same-type signs must agree because W2≠1. Centers: core2 double-controlled; core0 and core1 U-only. Actual X1=T X2, X0=T² X2.
- **B, different outsiders, distinct missing centers:** W0=T,W1=U,W2=(TU)^-1. Centers: core1 double-controlled; core0 U-only and core2 T-only. Actual X0=T X1, X2=U^-1 X1.
- **C, different outsiders, same missing center:** W0=T,W2=U,W1=(TU)^-1. Centers: core1 and core2 double-controlled, core0 neither. Actual X0=T X1, X2=U X0=TU X1.
The distinction B/C is essential: swapping outsider names while reversing the cycle does not allow one to replace a same-center pair by a distinct-center pair. This is the layout C corrected also in the exact-depth addendum; h=e/2 impossibility and h>e parity contradiction there ensure the present local depth here is e in all cases. The case of three exceptions is a separate already studied count-three case, not in this manuscript.

Choose one arbitrary place over3, drop bars from all residue coordinates. For the two outsiders' full angles let a=(T+1)/(T−1), b=(U+1)/(U−1) be Cayley coordinates. For any core full angle use r=(X+1)/(X−1). Set
       t=a², u=b², Δ=t−u, K=Δ²≠0, S=t+u, e=bar(d)³≠0,
where d denotes the common local principal shift δ/3 from the exact depth theorem (e in this manuscript denotes its residue cube, not a valuation index). The first carry on a controlled spoke centered at r is
       F(t−r²)=e r³ or F(u−r²)=e r³,
       F(D)=D²(D²+1)/(D+1)³ = D+1/(D+1)−1/(D+1)^3.
All controlled r nonzero; D,D+1 nonzero on controlled spokes (exact-depth §6 and §3). All actual full Cayley coordinates differ from ±1, so their squares differ from 1; angle (r+1)/(r−1) must be finite nonzero. Both outer a,b nonzero by odd order. Actual full residue core angles are pairwise distinct by prime-to-three reductions of their nontrivial actual ratios.

For any double-controlled core define x=t−r²+1, y=u−r²+1, p=xy≠0, q=x+y=S+r²−1. From equality F(x−1)=F(y−1), divide their difference by nonzero Δ: p²(1−p)=K. Also q²=p+K, so
       Q(q)=q^6−q^4−Kq²−K³−K²+K=0.
Adding the equal F values and using 2=−1 in F3 gives
       z=F(t−r²)+1=q(1+p^-2)=q(1−K−q²)/K.
Consequently λ=z−1=e r³ is nonzero. In particular
       λ²=E r^6, E=e²≠0; q³=(S−1)³+r^6.                       (1)
If two cores double-controlled then their r² distinct (if equal, distinct full angles force opposite r, and their nonzero same F cannot equal both opposite e r³). Thus their q are distinct.

## 2. A/B: exact algebraic elimination of the two single-controlled carries

There is exactly one double-controlled center in A/B. Use its r,q,z. Define ℳ=1+q³+Z where Z=Δ³; to avoid any ambiguity, use the written symbol B0 for ℳ below. In fact B0=r^6−t³=(r²−t)^3≠0 by the controlled T edge inequality. Put L=Kλ=q(1−K−q²)−K, E=e², v=e a³/λ. Then
       g=1−v² ≠0, G=E/λ²=g/B0, t³=v²/G, u³=v²/G−Z.          (2)
The identities follow from λ²=E r^6, v²=E t³/λ². Also v≠0 since a≠0. Therefore
       v, v−1, v+1, v²+B0−1 all nonzero on an actual configuration.
For the last assertion, equality v²+B0−1=0 gives G=1 and hence r^6=1, r²=1, forbidden full Cayley value.

For a core obtained from the double-controlled center by multiplying X by T, the actual Cayley coordinate r'=(a r+1)/(a+r) (denominator nonzero since new full angle≠1). Cuba and divide by λ:
       y=e(r')³/λ = (v+G)/(v+1).
Represent y=N/J with polynomials
       J1=B0(v+1), N1=B0 v+g.
The U-only carry at this new center, cubed in characteristic3, reads
       F(u³−(r')^6)=e³(r')^9 = λ³ y³;
its argument is (v²−y²)/G−Z by (2).
For generic numerator/denominator N,J of y, put
       M=B0(v² J²−N²)−Z g J², D=g J².
Then the argument is M/D. Since g,J and actual carry denominator M+D nonzero, clear all denominators, cancel J², and substitute λ³=L³/K³ to obtain the necessary polynomial
       C_U(J,N)=K³ M²(M²+D²) J−L³ g (M+D)^3 N³=0.             (2a)
For a T-only carry, the argument is (v²−y²)/G, so C_T uses this same expression with the ZgJ² term omitted from M. This does NOT change Z in the other quantities. These equations are derived from actual single-controlled paths rather than a formal action on the q roots.

### A. The other center X multiplied by T²

The actual Cayley coordinate of T² is −(a²+1)/a. The corresponding normalized variable is v2= e (Cayley(T²))³/λ=−(v²+G)/v. Hence for the second U-only center y0=(v2+G)/(v2+1) has polynomials
       J0=B0 v−B0 v²−g,
       N0=−B0 v²−g+g v.
The actual J0≠0 since X0≠1. Thus C_U(J1,N1)=0 and C_U(J0,N0)=0 are the two necessary equations, in polynomial variable v with coefficients in
       R=F3[K,q,Z]/(Q(q), Z²−K³).
This is a finite free monic algebra (rank12 over F3[K]), and all B0,L and terms in (2a) are polynomials there.

### B. The other center X multiplied by U^-1

Let w=e b³/λ, W=B0 w. Then w²=v²−G Z, so
       W²=B0(B0 v²−g Z).
The actual Cayley of U^-1 is −b; for that new T-only center y2=(−w+G)/(1−w)=N2/J2 with
       J2=B0−W, N2=g−W.
Its actual J2≠0 since X2≠1. We require C_U(J1,N1)=0 and C_T(J2,N2)=0. Eliminate W by taking the monic quadratic multiplication norm of C_T down to R[v]. An actual solution annihilates this norm whatever sign of W occurs. Calling that polynomial P_B and the A second polynomial P_A, write P_1=C_U(J1,N1).

### Exact stripping of *known illegal* factors only

The code constructs P_1,P_A,P_B in the monic algebra R[v] and exactly divides by all powers of v+1, v−1, v (monic) and then all powers of v²+B0−1 (monic). The latter factor is essential: it was detected as a generic shared factor in initial A calculations, but it is algebraically forbidden by r²=1 as proved above. All four factors have nonzero actual value. The total strip multiplicities, and degrees after stripping, are:
| polynomial | v+1 | v−1 | v | v²+B0−1 | final degree |
|---|---:|---:|---:|---:|---:|
|P_1|1|4|0|1|13|
|P_A|4|1|1|1|21|
|P_B|5|5|0|2|26|
Exact division with zero remainder is checked; there is no other common-factor deletion or neglected denominator specialization. For B, P_B is even after stripping; take product P_1(v)P_1(−v), also even, and pass both to variable ν=v², degree13 each. Actual vanishing of P_1 forces this vanishing for ν and conversely sufficiency is not asserted. This retains every actual solution while avoiding unnecessary signs.

### Resultant norm certificates, including all leading-factor powers

We need the standardized univariate Sylvester resultants over R for A degrees21,13 and B degrees13,13. The checker uses fraction-free/subresultant pseudo remainders, verified polynomial divisions, and additionally verifies the resultant scaling that is particularly important for the first degree-drop of two in B.

Here is the elementary identity behind that computation. Over a field, let f,g degrees n,m and h of degree k be the pseudo remainder of f by g divided by a nonzero scalar b, with pseudo remainder defined by multiplying f's ordinary remainder by lc(g)^(n−m+1). Then the product-over-roots resultant identity gives
       Res(f,g)=(-1)^(nm) lc(g)^(n−k−(n−m+1)m) b^m Res(g,h).  (3)
If the initial h is multiplied by an overall sign, its contribution is only a unit sign. Work for this identity over the generic localization F3(K) of R. The monic Q is generically separable: its derivative is q(K−q²), q=0 not a generic root, and q²=K gives K=0 by the squared-root cubic relation; Z²−K³ is generically separable as well. Thus R over F3(K) is a product of fields. Every actual leading coefficient used in exact division has nonzero generic base norm, verified below, and the initial f and final degree-one g leading coefficients also checked nonzero by norm. Consequently degrees and divisions used in (3) are legitimate in all generic components. The monic free R injects into this localization, so any polynomial resultant identity there holds in R, without discarding any specialization of K. In particular we may use the final resultant polynomial at a K where intermediate divisors happened to specialize to zero.

A: initial n=21,m=13,k=12, lc(g) exponent in (3) −108. Next exact pseudo-remainder division has b=lc(previous g)^9, raised to current m=12, cancels that exponent. Each subsequent degree drops one with b=lc(previous g)^2; the corresponding earlier exponents −2m cancel. Final one-degree g and constant h yield Res up to sign equal to that h. The exact remainder degrees 12 down to0, and coefficient degree bounds, are emitted. The checker uses the verified exact divisions by those powers (successively by the leading coefficient), not unchecked rational divisions.

B: first degrees13,13,k=11 give exponent −11. The next b is lc(previous g) to the first power up to sign, raised to m=11 cancels. The next n=13,m=11,k=10 gives exponent −30; next b is lc(previous g)^3 raised to m=10 cancels. Thereafter drops of one and square leading factors cancel as in A. The general subresultant recurrence records every exponent in (3): the only remaining exponent is precisely 1 for the final constant (checker records [[13,1]]). This is not an assumption of generic one-degree drop on that first B step. The general recurrence uses c=−lc(g_initial)^d, d=n−m; b=−lc(previous g)c^d, updated c=(-lc(current g))^d/c_old^(d−1) for d>1, otherwise c=−lc(current g). Any sign convention is irrelevant to the zero set, and all divisions exact and scaling independently tracked by (3).

Exact coefficient divisions in R are performed by the quadratic conjugation to A0=F3[K,q]/Q, then a Cramer adjugate of the multiplication matrix in the degree-six monomial basis over F3[K]. The code checks c*cAdj equals a nonzero scalar polynomial denominator; multiply the desired numerator by cAdj, divide every scalar coefficient exactly by this denominator with a reconstruction equality check. Thus no nonzero-norm division is merely guessed; all symbolic polynomial divisions are checked. The scalar polynomial packing acceleration has an explicit no-carry bound and exact division remainders checked. Norms are simply determinants of multiplication maps, computed by subset permutation dynamic programming (or quadratic sign-conjugate product) with correct permutation insertion signs. The base norm of the final resultant in R gives a nonzero univariate K polynomial in each mode. If any actual specialization yields a pair of common roots, the corresponding algebra homomorphism sends its resultant to zero; multiplication by such an element cannot be invertible at that specialization, so its norm must vanish. This works even if a specialized q- or Z-algebra becomes nonreduced or a polynomial drops in degree.

Exact certificate from verify-111-four-controlled-cases-ab.js:
| mode | K norm degree | K valuation stripped | remaining radical degree | irreducible factor degrees |
|---|---:|---:|---:|---|
|A|5538|1785|666|1,13,14,17,44,98,113,366|
|B|8331|2853|472|1,9,11,22,81,89,128,131|
The script constructs the two norms, strips only K^v (K≠0), computes the squarefree radical by derivative/gcd and pth-root recursion, verifies the complete explicit product of monic distinct irreducible factor strings, and certifies every factor via Frobenius/Rabin gcd tests. There are exactly 16 factors across the two modes, all checked. Generic leading coefficient factors are NOT additionally deleted from the actual resultant norm; numerator/denominator scaling cancelled algebraically as in (3).

## 3. A/B: exact recovery, oddness filtering, and final true path selectors

For each irreducible factor f, put K as its generator root in F_{3^d}. Specialize the intermediate norm over Z (before eliminating q), take polynomial gcd with Q in q. This necessity follows from the same free-algebra norm argument. For every nonlinear factor the gcd is linear; extract unique q. The only linear factor is K=−1 in each mode. Here from Q and z=q+q³ we have z²=1, z−1≠0 so z=−1, q³+q+1=0=(q−1)(q²+q+2). These roots all belong to F9; the checker enumerates all q there satisfying Q and z−1≠0 (quadratic irreducibility checked). It therefore handles this special case without any degree-drop assumption.

For each recovered q take exact gcd of specialized final resultant in Z with Z²−K³. Extract every root (degree≤2: both square roots in field or explicit quadratic nonsquare extension), discard B0=0 or L=0, impossible by (2). Specialize the already stripped A v polynomials or B ν polynomials, take their exact gcd. Each gcd to be recovered is degree≤2; all actual roots included by extracting all linear/quadratic roots and checking each against the gcd. The A initial K=−1 candidates give only subsequently forbidden v²; B K=−1 has no admissible q,Z state. Every ordered actual choice of roots in algebraic closure is covered, as field embeddings transport all equations and predicates.

Let w=v² in A, or w=ν recovered directly in B. Discard w=0,1,1−B0, all previously proved illegal. Recover the common parameter E=λ²(1−w)/B0 and S from (S−1)^3=q³−λ²/E by inverse Frobenius. We can ignore any remaining sign ambiguity in v: only necessary values E,S,K,q are needed for the final contradictions. They determine unordered outer squared Cayley values by t=(S+Δ)/2,u=(S−Δ)/2, Δ²=K, and the double-controlled center r² by inverse Frobenius of λ²/E.

### Exact outsider oddness test (used also in C)

In any finite field B of size Q0 containing the recovered E,S,K,q's, work in monic algebra B[Δ]/(Δ²−K). Its two distinct evaluated roots interchange t,u, so if t−1 noninvertible then at least one outer Cayley square equals1, impossible. Otherwise full angular trace τ=2(t+1)/(t−1). The actual full angular angle belongs to degree dividing4 extension of B, so its order divides Q0^4−1. Let N be odd part of Q0^4−1. Both outsider orders odd requires equality Tr(w^N)=2 for both Δ signs, equivalently equality in this monic algebra. The trace power is evaluated by doubling L0=2,L1=τ,
       L_2j=L_j²−2, L_(2j+1)=L_jL_(j+1)−τ, L_(2j+2)=L_(j+1)²−2.
For a nonzero field element w, w^N+w^-N=2 iff w^N=1. This gives exact parity, not a probable estimate, for both roots simultaneously. Actual prime-to3 odd outsider orders reduce injectively, so required.

A/B complete candidate census (nondegenerate counts after the forbidden w filter):
|mode|degree f|count|illegal squ. outer=1|both odd|
|---|---:|---:|---:|---:|
|A|1|0|0|0|
|A|13|1|1|0|
|A|14|1|1|0|
|A|17|1|1|0|
|A|44|1|0|0|
|A|98|1|0|1|
|A|113|1|0|1|
|A|366|1|0|1|
|B|1|0|0|0|
|B|9|0|0|0|
|B|11|2|0|0|
|B|22|2|0|0|
|B|81|2|0|0|
|B|89|2|0|0|
|B|128|2|0|0|
|B|131|2|0|2|
All arithmetic certified by the durable AB script, including both roots where applicable, rather than selecting favorable embeddings.

### Genuine both-outsider star three-color certificate for the remaining five cases

Use the one double-controlled core as center and both outsiders as leaves, which is one of the original nine true rooted paths of the radial square (the three both-outsider paths explicitly verified by
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/verify-rank-eight-seven-square-nine-paths-triangle.js). For each recovered state, calculate r² from λ²/E, and t,u from S,Δ. Full self traces are 2(v+1)/(v−1) for these three squared Cayley coordinates. For true crossed angle z between adjacent rings with A,B squared self amplitudes (full trace minus2), square the exact chord identity z+z^-1=ab+a/b+b/a (a²=A,b²=B) to get the actual doubled crossing trace
       P+P^-1=(AB+A+B)²/(AB)−2, P=z².
The verifier constructs exact roots of these five reciprocal quadratics, adjoining verified nonsquare square roots where needed, and checks each trace. Each sign choice only inverts a respective angular element; choosing Δ sign interchanges outsiders. Both self and doubled-cross permitted phase intervals are inversion invariant, and both-leaf choice is a real path, so no actual sign or outsider role is lost.

We use the fixed-dimensional short-relation lemma of the five-controlled manuscript; here is its self-contained proof. For the cyclic finite subgroup H generated by those five elements w1,...,w5, the images of all H characters form a finite cyclic subgroup of the five-torus, whose inverse image in R^5 is a full-rank lattice. A sufficient character is one with three self coordinates in I=[1/3,2/3] and two doubled cross coordinates in J=[−1/3,1/3] mod1. Scale the last two real coordinates by1/2, making the target box halfwidth1/6 in each coordinate and center (1/2,1/2,1/2,0,0). Empty closed box implies covering radius >1/6. Choose successive shortest projected-lattice basis vectors with size-reduced lifts, Gram–Schmidt lengths h_i. Shortest property implies h_(i+1)≥sqrt3 h_i/2 (reduce a next lift to coefficient≤1/2 along previous shortest vector). Nearest-plane rounding gives radius≤sqrt(Σ h_i²)/2≤sqrt781 h5/18. The final dual basis vector has length1/h5<sqrt781/3. This scaled dual comprises precisely integer relation vectors (n1,n2,n3,2n4,2n5) satisfying product w_i^n_i=1, because annihilating all cyclic characters is exactly this actual relation. Thus an empty target implies some nonzero such integer vector with
       n1²+n2²+n3²+4n4²+4n5²≤86.
The checker searches all last-two coefficient pairs of weighted norm≤86 (n4,n5∈[−4,4]) and all 3407 first-three integer triples of squared norm≤86 (each ∈[−9,9]), comparing exact field products with canonical coefficient-array keys; accept a relation only when full weight≤86, nonzero. This exhausts the finite short-relation obstruction. It finds NO such relation in any of the five surviving fields:
|mode|degree f|final field degree|triple checks|nonzero short relations|
|---|---:|---:|---:|---:|
|A|98|196|3407|0|
|A|113|226|3407|0|
|A|366|732|3407|0|
|B|131|524|3407|0|
|B|131 (other Z state)|524|3407|0|

Thus a true finite-residue character exists in the permitted phase box. Lift to the actual rooted path: independently gauge each leaf angular origin by one of its true cross shifts so its two true shifts are identity and actual doubled crossing (or inverse), take every coset of the actual subgroup generated by the five full/doubled steps, compose its reduction with the finite character, color by half-open thirds, and add a leaf phase offset placing both true gauged cross shifts in I. Such offset exists exactly when their difference is in J. All actual self edges and both cross choices become proper. The two outsiders have no edge between them. This produces a genuine path three-color sufficient for the established radial square selector, contradicting failure. Hence A and B excluded.

## 4. C: use the actual relation between the two double-controlled cores

In layout C the two double-controlled cores1,2 satisfy X2=TU X1, and this relation is in the actual circular angular group. Their q1,q2 distinct, with z_i from §1 and λ_i=z_i−1. As in the five-controlled calculation, define
       k=1−K, L_i=q_i(k−q_i²)−K=Kλ_i,
       H=(q1−q2)², En=(k−H)(L1+L2), G=K² H,
       SN=(1+q1³)En−L1² H.
Since L1−L2=(q1−q2)(k−H) and (1), the two-point slope gives
       E=e²=En/G≠0, S³=SN/En,
       Z=Δ³, Z²=K³, TN=2(SN+Z En), UN=2(SN−Z En),
       t³=TN/En, u³=UN/En.
All K,H,En,G are nonzero. Here G is the clearing polynomial K²H, distinct from the normalized G notation in §2. K=−1 already impossible with two double-controlled cores: Q gives z²=1, λ≠0 forces z=−1, so both r_i³ equal, contradiction. No assumed extra carry on uncontrolled core0.

Let V=e a³, W=e b³, V'=G V,W'=G W. Then V'^2=TN G,W'^2=UN G. The actual ratio X2/X1=TU implies Cayley equality
       (1−r1 r2)/(r2−r1)=(ab+1)/(a+b).
The denominators are nonzero because full core residues distinct, and TU=(W1)^-1 nontrivial prime-to-three ratio, injectively reduced. Cube the equality and multiply by e, using e r_i³=λ_i:
       (E−λ1 λ2)/(λ2−λ1)=(V W+E)/(V+W).
Clearing using the definitions yields the exact polynomial
       P=K(L2−L1)(V'W'+En G)−(K² En−L1 L2 G)(V'+W')=0.       (4)
No carry equation beyond the four actual controlled paths is imposed.

There are either q2=−q1 (distinct) or differing squares. In the latter case Q(q2)=Q(q1)=0 gives monic quartic
       q2^4+(q1²−1)q2²+q1^4−q1²−K=0.
As in the five-controlled proof use monic free algebra tower over F3[K], adjoining q1 by Q, optionally q2 by the quartic, Z by Z²−K³, then V',W' by their prescribed monic quadratics. Take successive actual multiplication norms of (4) down to F3[K] (quadratic product and exact determinant in standard monomial basis). Necessity is exact even for nonreduced specializations: an element mapping to zero under an algebra homomorphism into a field cannot be invertible, and hence its multiplication determinant is zero. The intermediate norms similarly vanish at actual q1,q2. No leading-factor division or localization is needed in this C chain.

The separate durable exact verifier verify-111-four-controlled-case-c.js constructs the monic tower, equation (4), all norms, strips powers of K (K≠0), tests full radical product and irreducibility of all listed factors by Frobenius/Rabin. Exact table:
|pair|norm degree|K valuation|radical degree|factor degrees|
|---|---:|---:|---:|---|
|opposite|432|248|42|1,2,2,8,13,16|
|different squared|1552|772|126|1,3,5,6,10,13,19,32,37|
The two linear factors K=−1 already excluded; all other factors reconstruct by exact gcd of specialized intermediate norm and Q, then (if different squares) specialized intermediate norm and quartic q2 polynomial. Every gcd deg≤2, complete root extraction with both square-root choices and exact checks, recover E,S from two distinct q's as above. Discard zero λ or zero E (actual impossible). Use the exact both-outsider oddness trace-power calculation of §3. Precisely:
- opposite mode degree2 factors give 2 and1 ordered pairs, none nondegenerate; degrees8,13,16 each 2 nondegenerate ordered pairs;
- different-squared mode degree3/5 each 2 pairs none nondegenerate; degrees6,10,13,19,32,37 each 2 nondegenerate ordered pairs.
Every nondegenerate candidate has both outer orders even (the trace difference has nonzero quadratic norm, so not even one outsider has odd order). Thus all contradict the necessary odd actual outsider orders. No final character search needed for this C case.

## 5. Reproducibility and conclusion of the four-controlled case

All three layout types A,B,C exhaust precisely four controlled mixed paths. The two separate exact scripts were read back from persistent files and executed to completion by the author:
- AB verifier: subresultants A k=12,11,...,0 and B k=11,10,...,0; exact generic leading-coefficient and norm divisions, final B scale exponents [[13,1]], factor certificate table above. Final census matches §3 exactly; five surviving states all have 3407 checked self triples and 0 nonzero weighted short relations. Readback PASS.
- C verifier: 15 factors of degrees explicitly listed in §4, complete gcd recovery and parity; all nondegenerate have both outer angles even. Readback PASS.
- Essential exact-depth case-C addendum independent trace certificate: both order364. Readback PASS and independent construction-lane explicit F729 computation agrees; the corrected theorem has passed two independent checks.
All author scripts are preserved with explicit exact factor strings and reconstruction assertions. The four-controlled result is now complete under corrected exact-depth and prior L1 assumptions. Together with the earlier separate 3,5,6 count proofs the scoped equal-speed 111 unit branch has a proof independently checked twice. No statement about arbitrary five rings, arbitrary rank-one branch, or plane six-colorability follows merely from this manuscript.
