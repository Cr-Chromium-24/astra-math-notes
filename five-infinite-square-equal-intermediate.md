# Excluding an equal-residue pair of intermediate roots at the last noncritical depth pair over 3

27 December 2026. In the aligned all-five-infinite four-level rank-one square, with common zero self-amplitude depth over 3 and (gamma0,gamma)=(e,2e), the lower and higher intermediate roots L,H cannot have equal reciprocal residue amplitudes. In particular these local hypotheses cannot survive when the residue field has odd degree. No claim about all places above 3, the full rank-one residual, mixed-torsion cases, or the plane problem.

## 1. Notation and necessary low-log square

The four aligned selfs are at depths e (A), 2e (L), 3e (H), 4e (C), with v(3)=e. L,H are B,E in either order, so both connect to each of A,C. Suppose their reciprocal squared amplitudes coincide at l in the residue field; write a,c for those of A,C. Invert or negate each half-self as needed so the prime-to-3 Teich lifts of L,H become identical. Signs/inversions of each cross may be adjusted to preserve its signed trace chord. This changes only signs of individual free coefficients, and logarithms of torsion remain zero. If a=l or c=l, the earlier three-equal-residue positive selector theorem colors an actual path; exclude both equalities.

Let kappa=log(U^m_A)/3 reduced, where U is the aligned generator after the common 3^r power, and m_A is the residual integer unit. At L one has kappa_L=log(U^m_L)/9 with kappa_L=±kappa in residue. Denote K=kappa²=kappa_L²≠0. On the actual mandatory L–H chord the cross is Teich times a power at the same depth 2e; for equal residual amplitudes its Teich cross can be chosen to be xi_L². Apply the exact trace cancellation of the previous gamma3-deep paper §4 (there the depth-two role was called A–L; here it is L–H). If xi_L^4=1, the two left trace factors have total depth>4e while the right side has depth exactly 4e, impossible. Otherwise exact equality requires v3(p−m_L−m_H)−v3(m_L)=2; comparing residues at 4e gives kappa_L²=P_L³(P_L+1), independent of signs since the normalized 3-adic rational unit has square 1 mod3. Thus

    l≠−1,                    K=(1+l)/l^4.                         (1)

## 2. Differencing genuine chords with a common neighbor J=A or C

Let j be the reciprocal amplitude of J, distinct from l. The L–J and H–J chords after sign alignment have the same Teich cross up to inversion, since their reduced signed traces coincide. If its residue is not ±1, choose these orientations identically and put C0=z0+z0^-1 at the Teich cross. Every actual cross then differs from z0 to depth≥e: its actual trace=(P+Q+PQ)/(ab) differs from the corresponding unramified expression to depth≥e since the selfs are that deep, the Teich trace agrees with the unramified expression in residue (hence modulo3), and the trace derivative is a unit.

Hold J fixed, subtract L and H. The low-minus-high self log difference Delta=log(x_L/x_H) has depth exactly 2e. The cross log difference divided by Delta is a rational number, because for every half-unit log kills torsion and leaves its integer free coefficient times the same log; denominators come only from a nonzero integer. The quotient is 3-adically integral: the two self arguments differ to depth 2e and the common cross is a simple trace root, so the crosses also agree to depth ≥2e. Its residue therefore belongs to {0,+1,−1}. The derivative of the implicit log-cross with respect to the log-self at their common residue equals this residue (including zero), by first-order difference of the chord with integral unit denominators and invertible trace derivative. As in the Teich derivative paper, its square is

    D² / B² = (1+l)(1+j−l)^2 / [(1+j−l)^2+l].                  (2)

For a unit quotient, comparing numerator and denominator gives (j−l)(j−l−1)=0 since l≠0. For a zero quotient (1) implies j−l=−1. Since j≠l, nondegenerate J gives j=l+1 or l−1. Degenerate J, meaning z0=±1, is equivalently (1+j−l)^2+l=0. These cases exhaust arbitrary cross exponents and p-primary offsets; the simple-root argument did not assume cross alignment.

## 3. Conditions from the A endpoint

Set d=l−a, P=1/a, Q=1/l, and F=f1 a l where f1 is the signed Teich A–L carry at depth e, i.e. F0/3 reduced. Regardless of d, the first-Witt-carry lemma from the preceding critical cubic paper gives
    F³=−d²(d²+1).
At this mandatory edge the cross and low-self logs have depth e with ratio ±1 in residue, while the high-self log is deeper. The two rescaled squared Taylor derivatives are A0=(1+a)(1+d)^2, B0=(1+d)^2+a (derived by multiplying the squared derivatives in the preceding gamma3-deep paper by a²l²). Eliminating the sign between their square roots gives
    (A0−B0)^2 K²−2(A0+B0)F²K+F⁴=0.                              (3)

If the A comparison is nondegenerate, §2 gives d=±1 and F=1. For d=1, A0=B0=1+a=l and (3) gives K=1/l, i.e. c3(l)=l³−l−1=0 by (1). For d=−1, A0=0,B0=a=l+1, giving K=1/(l+1), i.e. q4(l)=l⁴−(l+1)^2=0.

If A is degenerate, B0=0 (the degeneracy is symmetric on interchanging the pair), so F²=KA0. Then a=−(1+d)^2, l=−(d−1)^2, and, since a,l,d≠0,
    (d²+1)^2(d−1)^21=d²(d+1)^9.                                 (4)
Indeed A0=−d(d−1)(d+1)^2, K=−d(d+1)/(d−1)^8 and F^6=(KA0)^3. Write R_A(l) for the resultant of the polynomial (4) (left minus right) with d²+d+(1+l)=0, viewed as the norm of the former modulo this monic quadratic.

## 4. Independent conditions from the deeper C endpoint

Here both endpoints L,C have principal depth≥2e. Set d=c−l and F=f1 l c, so F³=−d²(d²+1). On a nondegenerate pair §2 gives d=±1; thus F=1. The nonzero depth-e Teich carry must be balanced by the cross log alone. Its ratio to log(x_A) is a rational unit: simplicity of the cross trace gives log depth≥e, and the nonzero carry forces exactly e. Thus K[(1+d)^2+l]=F²=1. For d=−1 we get c3(l)=0; for d=1 we get q4(l)=0.

In the degenerate case l=−(1+d)^2, c=−(d−1)^2, z0=±1. If f1=0, since d≠0 we have d²+1=0. Otherwise the change in the trace of z from that of z0 must have depth exactly e since both selfs are deeper. Write z=z0(1+t), so its trace minus the Teich trace is z0 t²/(1+t), giving v(t)=e/2. The log of this actual principal unit is either zero or has valuation an integral multiple of e, since it is a rational multiple of the free-generator log of depth e. Cubing shows v((1+t)^3−1)≥3e/2; when finite its valuation equals e+v(log(1+t)) by deep log isometry for the cube. Thus it is ≥2e (or infinity), and t²/3=−1 in residue. Comparing at depth e in the actual unsquared chord yields f1=−a0 b0 z0 where a0,b0 are the Teich half-self amplitudes, hence F²=l c. Cubing gives d^4(d²+1)^2=(d²−1)^6. Both degenerate possibilities are covered by
    (d²+1) [d^4(d²+1)^2−(d^6−1)^2]=0.                           (5)
Let R_C(l) be the norm of (5) modulo d²−d+(1+l)=0.

The companion exact F3 polynomial verifier reports
    gcd(R_A,R_C)=gcd(R_A,c3 q4)=gcd(R_C,c3 q4)=1.
This excludes either degeneracy, not just their simultaneous occurrence. All computations are coefficient additions/multiplications, monic division and Euclidean gcd. In particular no finite-field degree cap was assumed. Since c3 and q4 are relatively prime, the signs of the two nondegenerate cases then require
    c3(l)=0: a=c=l−1;               q4(l)=0: a=c=l+1.             (6)
The quartic is (l−1)^2(l²−l−1); c3 is irreducible over F3.

## 5. Four-chord mixed difference

Orient A,C to the same Teich half-self; L,H already have the same one. Since all four mixed chords have simple common residue trace, orient all four cross roots to the same reduced z. In multiplicative coordinates X,Y at the actual C,H selfs, there is a single integral analytic branch Z(X,Y) of the chord on their residue disks: the trace Z+1/Z=G(a,b)=a/b+b/a+ab has simple derivative, denominators and base units are invertible, and successive formal coefficient solving divides by that same unit. Thus the power series in normalized multiplicative displacements X/X_C−1,Y/Y_H−1 has integral coefficients and converges on the maximal ideal. The four actual crosses are its values at the rectangle (A,C)×(L,H), by uniqueness of the simple lifted root. The cross ratio
    T=Z(A,L) Z(C,H) / [Z(A,H) Z(C,L)]
has T−1 divisible as a power series by both displacement variables. Their depths are e and 2e respectively. The coefficient of their product is w_uv, the mixed logarithmic derivative of Z at C,H, obtained by ordinary product differentiation with u=X∂/∂X,v=Y∂/∂Y; its formula below needs no factorial denominators. Every higher mixed monomial has greater valuation than 3e. Therefore v(T−1)≥3e, and its normalized leading residue is the residue of w_uv times the product of the two normalized log displacements. These displacements have residues ±kappa after division by 3 and 9 respectively, since m_C and m_H are each more highly divisible than their partners. The quantity log(T)/log(x_A) is rational due to free rank one and torsion logs zero. As its valuation is at least 2e, this quotient divided by 9 has residue 0 or ±1. Since log(T) and T−1 have the same leading residue at depth 3e, necessarily

    K w_uv² ∈ {0,1}.                                             (7)

Here the self amplitude variables are a0=x−x^-1,b0=y−y^-1 (not reciprocal a,c); log derivatives of these amplitudes are a1=x+x^-1,b1=y+y^-1. Let D=z−z^-1 (a unit). Differentiating the actual trace twice gives
    D w_uv = a1 b1 (1−1/a0²−1/b0²) − (z+z^-1) w_u w_v.
By (2) and (6), one of w_u,w_v vanishes in residue (the derivative measured from the end whose reciprocal difference equals −1). Consequently
    w_uv² = (1+a)(1+l)(1−a−l)^2 / [(1+l−a)^2+a].
For c3 we have a=l−1, K=1/l, giving K w_uv²=(1+l)(l−1)^2/l. The numerator is neither 0 nor l modulo the irreducible cubic (also checked by exact gcd). For q4 we have a=l+1, K=1/(l+1), giving K w_uv²=l²(l−1)/(l+1). At any root of l²−l−1, this is l−1 and is not 0 or 1. Thus (7) rules out every value except l=1, a=c=−1.

## 6. One explicit positive angular selector at l=1

Use the genuine path (B,A,E) with A middle and B,E carrying identical reciprocal residue 1; A has reciprocal −1. In the multiplicative residue group the full self shifts X=x² have trace P+2: for A it is 1, for each leaf 0. Thus A full self is −1 (order2), the two leaf full selfs are the two inverse fourth roots (order4), and every doubled cross Z=z² has trace c0²−2=0 as well (compute c0²=(P+Q+PQ)^2/(PQ)=2). Consequently, after gauging the origin of each leaf, the relevant cyclic subgroup is of order 4. In additive coordinates middle self step 2, each leaf self ±1, and its two cross neighbor offsets 0,±1. A leaf translation swaps a −1 displacement to the +1 version by interchanging neighbor labels; self signs make no difference. Color the four middle sites 0,2,2,0 and each leaf’s four sites 1,0,1,2. For leaf site k the two neighbor colors are middle k and k+1; the word is positive on every cross/self (verifier checks all). Duplicate the leaf independently for the other end; lift each coset identically. Hence this last class cannot be a failed selector either.

This closes the L=H residual-amplitude branch only under the hypotheses stated. If L≠H, Teich mod9 on the mandatory L–H edge forces s_H=s_L±i, i²=−1: this genuine even-residue-degree case is treated in [the remaining local analysis](five-infinite-square-local-closure.md). The 30-panel and alignment inputs are included in the full independently reviewed chain.
