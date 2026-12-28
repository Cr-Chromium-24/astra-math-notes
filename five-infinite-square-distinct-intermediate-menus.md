# A uniform finite list of residue amplitudes at the last distinct-intermediate branch over 3

27 December 2026. Conditional on the four-level aligned common-zero-depth rank-one square at a place over 3 with (gamma0,gamma)=(e,2e). This bounds residues, not actual algebraic units or the entire square. The full chain, including this reduction, received two independent internal mathematical reviews.

## 1. Effective second carry on the mandatory edge

Put l=s_L, h=s_H, c=s_C for reciprocal squared amplitudes, all nonzero. The companion equal-intermediate obstruction treated l=h. Here mod9 Teich rigidity on L–H gives h=l+i for a choice of i²=−1 (so an element of F9). Write K=kappa² as before, where kappa is the normalized low log at A divided by 3 or the normalized low log at L divided by 9; their squares agree.

For a Teich pair of reciprocal amplitudes u,v with f_j=F0/3^j defined in residue, put F_j=f_j u v. If j=1, then F_1³=−d²(d²+1), d=v−u. In particular F_1^6=V(d)=d^4(d²+1)^2. If v=u+i and F0 is divisible by 9 (automatic on the mandatory L–H pair), then
    F_2^9=R_i(u),    R_i(u)=2u^9+u^6+2iu³+2u²+(1+2i)u.          (1)
Indeed the Frobenius recursion sigma(F0)=3G/(PQ)+O(27) when F0=0 mod9 because its substituted cubic H(R) has derivative divisible by3. Hence (F0/9)^3=(g/3)/(u³v³) in residue, where g is the polynomial in the earlier Teich rigidity paper at the actual reciprocal Teich lifts. Its next Witt polynomial g2=(g∘phi−g³)/3 is congruent to (g/3)^3 when g divisible by3. Thus F_2^9=g2(u,v)=R_i(u), the latter equality being the earlier exact polynomial calculation. If only u,v with v=u+i are initially known and the actual two selfs are at least as deep as 2e but the cross might not be, mod9 of the Teich F0 nevertheless follows from the first-carry formula along the affine line, since the Teich residue chord holds and F_1=0.

For clarity set A_i(u)=−i(1+u), B_i(u)=u−i. They are the two rescaled squared derivatives (1+u)(1+i)^2 and (1+i)^2+u. On L–H the free cross/low log ratio is a rational unit, high self deeper. The squared leading condition (A−B)^2K²−2(A+B)F_2²K+F_2⁴=0 holds as in the preceding two proofs. Taking its ninth power gives
    E_i(u,Y)=(A_i−B_i)^18 Y²+(A_i+B_i)^9 R_i(u)^2 Y+R_i(u)^4,
    E_i(l,K^9)=0.                                                  (2)
Also R_i(l)≠0: otherwise the vanishing first derivative gives d=0 or1 by the sign-square identity, impossible for i. A_i−B_i=−(1+i)u is nonzero, so for fixed l there are at most two possible values of K.

## 2. First-carry restriction for an arbitrary deep pair

Take any of L,H,C as x,y, with reciprocal residues u,v. Both selfs have principal depth≥2e. The mixed cross is not assumed aligned. Its Teich residue trace defines B=(1+d)^2+u; it is a simple trace root exactly when B≠0. In that case the actual cross is within depth at least e of the chosen Teich root because its trace is congruent to the corresponding unramified residue lift modulo3. If V(d)≠0, its Teich carry is nonzero, so the actual cross drift has depth exactly e, and log(z)/log(x_A) is a rational 3-adic unit. Its square after normalization is K. Squaring the first-order condition and cubing gives V(d)=K³ B³. If V(d)=0, the first-order constant vanishes without need for this condition.

When B=0 the cross Teich root z0=±1. If V(d)≠0, its principal difference has depth e/2, its log is zero or has integral-multiple-of-e depth, and the normalized square of its first displacement is −1 by cubing, exactly as in §4 of the accompanying equal-intermediate note. Comparing first carry requires f1²=P Q, thus V(d)=(uv)^3. Since B=0 means u=−(1+d)^2, v=−(d−1)^2, it follows that d^4(d²+1)^2=(d^6−1)^2. In particular both residues are determined by d satisfying an explicit polynomial of degree 12. A zero-carry degenerate pair has d=0 or ±i, so both residues are already in F9.

## 3. C not on the affine line l+F3 i

Set d=c−l. Both V(d),V(d−i) are nonzero, since all differences except {0,±i} have nonzero first carry. If L–C or H–C has degenerate cross, the preceding degree-12 computation finitely determines d or d−i, then l and c (in the second case subtract the fixed i to recover l from h). Otherwise both are simple. Put
    V=V(d),  W=V(d−i), D=i(d−1)−1,  N=W−V.
The two B coefficients satisfy B_H−B_L=D, with B_L=l+(1+d)^2. Subtracting their necessary cubed first-carry conditions yields N=K³D³. There is no common root D=N=0: exact remainder of N upon division by D equals i as certified by the checker. Thus
    K³=N/D³,        l³=V D³/N−(1+d)^6.                          (3)
Cube (2), remembering that cubing conjugates i to −i, and insert (3) into E_−i(l³,(K³)^9). The reduced numerator in F9[d] is nonzero of degree 306; denominator has degree 90. The checker builds both rational functions with exact Euclidean cancellation; at every physical solution the original denominators N,D are nonzero. Thus the numerator yields an explicit finite set of candidate d in the algebraic closure (its squarefree degree is 299). Each determines l,c,K uniquely by (3), taking the unique inverse Frobenius when necessary.

## 4. C on the affine line

If c=l, compare the common-neighbor chords from the equal pair C,L to H; if c=h, compare the equal pair C,H to L. Their levels are distinct, so the equal-pair differencing argument of the accompanying paper §2 still applies. At a nondegenerate cross the derivative quotient is a rational residue 0 or ±1. The equal-pair reciprocal u and the third reciprocal differ by ±i. The unit quotient would force this difference to be 0 or 1, impossible. A zero quotient forces u=−1 because the difference is not −1. At a degenerate cross B=(1±i)^2+u=0 fixes u in F9. Thus in both collision cases l,h,c lie in F9. The conclusion uses no actual assumed alignment for the third chord.

It remains c=l−i, so h→c is another edge with increment i (−2i=i). Here B_i(h)=h−i=l≠0, hence the cross of H–C is simple. Its Teich second carry is defined by (1). If R_i(h)=0 this already gives an explicit degree-nine finite condition on l. Otherwise, since both H,C are at least at depth 3e, only the cross can balance its nonzero order-2e carry, and the cross has exactly this depth. The normalized cross log divided by the L low log is a rational unit in Z3. The second carry then gives K B_i(h)=F_2², hence
    K^9=R_i(h)^2/l^9.
Substitute into E_i(l,K^9); its reduced numerator in F9[l] is nonzero of degree 41 (squarefree degree 35), denominator of degree 5. This proves finiteness for the third affine case as well.

These are explicit necessary finite menus for the triple (l,h,c) and K even in unbounded residue fields; they do not yet prove the list is empty. In the generic case the degree [F9(d):F9]≤299 from its squarefree polynomial; l belongs to the same finite field as d (inverse Frobenius stays inside), as do h,c,K. In the affine low-degree cases K has at most a degree-two separable factor over the field generated by l according to (2), followed by an inverse ninth power which does not extend a finite field. The variables A,D and unrestricted actual algebraic numbers are not globally bounded here. For the reviewed end-to-end argument and tests, see [the unified theorem](rank-one-square-five-nontorsion-exclusion.md).
