# Elimination of the last common-zero self-amplitude local branch over 3 in the five-infinite four-level square

27 December 2026. The full proof chain has been independently checked twice internally, including exact recomputations. Conditional theorem: the five-infinite-self, free-rank-one residual square in the four-level layout of the radial-rank-eight, shortest-support-seven packet cannot have a place over 3 where the actual angular generator is a local unit and the common self-amplitude valuation is zero. The statement does not assert that such a place necessarily exists. It says nothing directly about mixed-torsion layouts, other radial packets, or the full plane chromatic number.

The previous notes reduce the problem to (gamma0,gamma)=(e,2e), with nonzero reciprocal self amplitudes l,h,c for L,H,C and h=l+i, i²=−1. They establish E_i(l,K^9)=0 with K≠0 the shared normalized log square, R_i(l)≠0, and an explicit uniform finite menu, where E,R etc. are defined in five-infinite-square-distinct-intermediate-menus.md. This paper excludes all of that menu.

## 1. A fourth-point condition without uncontrolled cross assumptions

For any j∈{l,h,c}, let a be the A reciprocal self amplitude, d=j−a, A0=(1+a)(1+d)^2, B0=(1+d)^2+a, and V(d)=d^4(d²+1)^2. Let F=f1 a j be the first Witt carry in scaled variables, so F^6=V(d). The A self is at depth e with normalized log kappa_A²=K, and the j self has depth≥2e. For the aligned mandatory A–L cross the log ratio to A is a rational unit; the squared first-carry equation, cubed, is
    G1(a,j)=K^6(A0−B0)^6+K³(A0+B0)^3 V(d)+V(d)^2=0.            (8)
For A–H (and if desired A–C), necessary conditions are the union of:
* B0=0 (degeneracy; no local restriction assumed here);
* G0(a,j)=V(d)−K³ A0³=0 (the cross log is strictly deeper than e, so its first term is zero);
* G1(a,j)=0 (the cross log has depth e).

To verify completeness, in the simple case B0≠0 the actual cross is at least depth e off its Teich factor as in the accompanying note; its log divided by log(x_A) is rational and integral at 3, so its residue is 0 or ±1. This accounts for every possible unaligned cross and all 3-primary offsets. If F=0 and some derivatives vanish these equations remain necessary (no division by these quantities).

## 2. Generic C off the affine line, both high crosses simple

In the notation d=c−l, both V(d),V(d−i) are nonzero, and the preceding paper gives explicit rational functions for l³ and K³ in F9(d). The reduced generic numerator from E_−i(l³,(K³)^9) has degree 306 and squarefree part of degree 299. The companion verifier multiplies five supplied block polynomials of degrees (2,5,5,14,273) and monic-normalizes to get exactly its monic squarefree part. No factorization oracle and no claims of irreducibility are needed: the subsequent calculation operates in the corresponding quotient algebras, checks every inversion, and only needs unit leading coefficients during Euclidean division.

For each block D form F9[d]/D. N and D0=i(d−1)−1 (D0 is *not* this block D) are invertible wherever used and inverses are verified through Euclidean division with a constant gcd. Evaluate l³ and K³. On the degree 2 and first degree 5 blocks we get l³=0 identically, inconsistent with unit amplitude. On the other three, cube the entire equations (8) and G0 to avoid any choice of a cube root; write U=a³, J=j³, use K^9=(K³)^3 in place of the old K³, and note h³=l³−i. Now (8) at j=l is one polynomial in U, and B0 G0 G1 at j=h is another. The exact monic gcd in U is 1 on each of these 5,14,273 degree blocks. Therefore no common root exists, even after mapping the block ring into any residue field extension: all pivots used are units in that entire block. This disposes of every generic d. In fact no A–C restriction was required.

## 3. C off the line, at least one high cross degenerate

Use x=c−l if L–C is degenerate, or x=c−h if H–C is degenerate. From its nonzero first carry the previous note requires
    P(x)=V(x)−(x^6−1)^2=0.
Its low endpoint u=−(1+x)^2 and c=u+x. In the first case l=u and other endpoint j=h=l+i; in the second h=u, l=h−i and j=l. Let z=c−j and B=(1+z)^2+j. The verifier gets gcd(P,B)=1 in both cases, so the other pair is simple. Consequently K³=V(z)/B³. The reduced numerator of E_i(l,(V(z)/B³)^3) has gcd 1 with P in each case. This excludes either type of degeneracy without guessing the roots of the degree-12 equation.

## 4. C the third affine residue, c=l−i

All residues l,h,c are nonzero and distinct. The H–C and L–C trace roots are simple, since their respective B coefficients are l and h. Write R_+=R_i(l), R_−=R_{−i}(l), Y=K^9. On L–C the L self is at depth 2e, the C self is strictly deeper, its Teich residue carry at depth e vanishes by the affine-line criterion, and the simple cross is at least depth 2e away from Teich (the Teich F0 is divisible by 9 and both actual selfs deep). Thus the cross log divided by the L log is integral rational, with residue 0 or ±1. Using the exact second carry (1), either
    R_−²=A_{−i}(l)^9 Y       or       E_{−i}(l,Y)=0.
On L–H we always have E_i(l,Y)=0.

If R_i(h)≠0, the highest-pair H–C determination is Y=R_i(h)^2/l^9 as in the preceding paper. Substitute it into all three equations, take the gcd of the E_i numerator with the product of the two allowable L–C numerators. The answer is (l²+1)^4. Its roots l=±i would make c=0 or h=0.

If R_i(h)=0, eliminate Y via the quadratic resultants of E_i with each L–C possibility, then take the gcd of their product with R_i(l+i). The exact answer is l(l²+1), all forbidden. For quadratics ay²+by+c, dy²+ey+f the verifier uses (af−cd)^2−(ae−bd)(bf−ce); it also vanishes at any common root if d=0 for the linear case, which suffices. This covers the entire third-residue branch.

## 5. C equal to L or H in residue

By the preceding equal-pair four-chord comparison, if c=l or c=h, then either the equal pair has reciprocal −1 or its chord to the other intermediate root is degenerate. In the degenerate alternative B_i(l)=l−i=0 in either ordering, so l=i. This violates R_i(l)≠0 (the verifier directly checks divisibility of R_i by l²+1).

It remains to exclude two different-depth actual self half-units with the same reciprocal residue −1. Here the pair is C,L or C,H and its mutual cross exists because C is a core connected to all four other rings. Their common aligned Teich half-self can be chosen to be a primitive fourth root xi, since its squared amplitude has residue −1. Orient their cross to have Teich factor −1: the residue trace then equals −2 since the two signed amplitudes were chosen equal. Write x=xi(1+t),y=xi(1+u), beta=v(t)>e/2 and v(u)>beta. Put M=((1+t)+(1+t)^−1)/2=1+t²/(2(1+t)) and define N similarly. The exact chord trace is
    z+z^-1=M/N+N/M−4MN.
Since M/N+N/M=2+(M−N)^2/(MN), the residual leading term of (z+z^-1+2)/t² is −2. Put z=−(1+w), which gives z+z^-1+2=−w²/(1+w). Hence v(w)=beta and (w/t)^2 has residue 2. But v(w),v(t)>e/2, so the quotient of their 3-adic logarithms has the same residue as w/t, and this quotient is a rational 3-adic unit by the angular free rank-one hypothesis. Its residue square is 1, a contradiction in characteristic3. No alignment or primitivity of this extra cross was assumed.

These cases exhaust the last distinct-intermediate subcase and complete the conditional local theorem stated above.

## 6. Audit and reproducibility path

The required algebraic-group input is the exact radial rank-one five-self square and its true selectors (three cores, two outsiders, only the outsider–outsider chord missing). The rank-one scalar and nonzero unit amplitude hypotheses are essential.
1. square-rank-one-all-infinite-valuation-final-layout.md and its earlier unbounded 3-adic selector inputs give the unique r,r,r+1,r+2,r+3 arrangement.
2. five-infinite-square-30-panels.md with verify-five-infinite-square-30-panels.js and its listed positive certificate data, not any unproved negative screen, forces the actual low/intermediate self and two mandatory cross congruences. The AD-five refinement is not needed here.
3. five-infinite-square-3-primary-alignment.md gives prime-to-3 torsion alignment of the four selfs and two mandatory crosses after a common twist, not all crosses. Audit its Z3 subgroup and character-extension argument explicitly.
4. teich-chord-rigidity-at-three.md and verify-teich-chord-rigidity-at-three.js give the Frobenius polynomials through mod81 and exact Teich lifting. five-infinite-square-teich-derivative.md and five-infinite-square-shallow-depth.md give the depth cases and equal-residue selector lemma.
5. five-infinite-square-depth-three.md + verify-five-infinite-square-depth-three.js exclude (2e,3e). five-infinite-square-critical-cube.md + verify-five-infinite-square-critical-cube.js exclude both (e/2,2e),(e/2,3e).
6. five-infinite-square-equal-intermediate.md + verify-five-infinite-square-equal-intermediate.js exclude l=h at (e,2e), including a selector-positive word. Verify cubic/ramified-unramified comparisons, signed orientations on each rectangle, and use of actual four edges.
7. five-infinite-square-distinct-intermediate-menus.md + verify-five-infinite-square-distinct-menus.js, followed by the present paper and standalone verify-five-infinite-square-local-closure.js, cover all l≠h. The last verifier constructs the original F9 polynomials afresh, certifies block coverage and unit-pivot elimination, checks both degenerate directions and both highest-carry cases; no finite-field root sampling or reliance on a discarded solver status.

Two independent internal reviews checked these dependencies and the following positive-certificate supplement. This does not close the full rank-one square or the plane.
Mandatory supplement for proof item 2 (retained-middle swap): the original mod-27 DP witness did not explicitly record the +9 color twist on the secondary retained ring. An independent review verifies both retained rings admit the same twist on all 80 directed panels using verify-five-infinite-square-joint-twist-transfer.js; see five-infinite-square-reproduction.md for the independent replay information. Include this extra checker and its exact data, rather than attributing the extra check to the original DP. The independent global unit/nonunit scope corollary is recorded in five-infinite-square-unit-global-corollary.md.

A second independent implementation checks the same 80 signed cases by enumerating the 9 base-site colors directly; it also reconstructs the 2,188 signed mod81 leaf certificates and independently tests the generic fibers using switched F9 coordinates and separate zero/unit/degenerate gcds. See [the reproduction guide](five-infinite-square-reproduction.md).
