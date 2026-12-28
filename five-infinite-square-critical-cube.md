# The critical cubic branch of the aligned 3-adic four-level square

27 December 2026. This is a conditional local obstruction; the final-layout selector, alignment, and Teich/chord lemmas are inputs, with the full chain independently checked twice as described in the proof map. At a common-zero self-amplitude place over 3 of the five-infinite all-rank-one final square, exclude both depth pairs (gamma0,gamma)=(e/2,2e),(e/2,3e). This does not exclude (e,2e) or imply any plane chromatic bound.

## 1. Setup and an intrinsic first Witt carry

Normalize v(3)=e. The A–L chord has x=xi U^m, y=eta U^n, z=omega U^p, with m,p prime to 3 and v3(n)=1, Teich factors prime to 3. Orient z by inversion so p≡m mod3 (without changing trace). The integral Laurent chord is F=a²+b²+a²b²−abc=0 with a=x−x^-1, b=y−y^-1, c=z+z^-1. At the Teich factors call F0 the value, P,Q the two Teich squared amplitudes; in residue write s=1/P,t=1/Q. Both are nonzero. Refer to the earlier proof of Teich rigidity for its explicit integral Frobenius polynomial G and g=S^4T^4 G(1/S,1/T), with g modulo3 equal to −(S−T)^2((S−T)^2+1). Since the factors are unramified and F0=0 in residue, f=F0/3 reduced is defined (and may be zero). Its exact identity is

    f³ = −(s−t)^2((s−t)^2+1)/(s³t³).                     (1)

To see this without assuming F0=0 mod9, put W=P+Q+PQ, R=ab c at the Teich point, and H(R)=R(P+3)(Q+3)(R²/(PQ)−3). Then sigma(F0)=W'−H(R), and 3G/(PQ)=W'−H(W). Since W−R is divisible by3 and H'(W) is divisible by3 (P,Q are units), H(W)−H(R) is divisible by9. Divide by3 and reduce using Frobenius: f³=G/(PQ)=g/(s³t³). In particular, for t−s=0 we get f=0, while for t−s=1 we get f=1/(st)=P Q in residue characteristic 3.

## 2. All critical depths force the same two residue amplitudes

Now v(U−1)=e/2, v(U³−1)=gamma∈{2e,3e}. Set V0=U^m, t0=V0−1, so v(t0)=e/2 and v(V0³−1)=gamma, as m is a unit. Expanding its cube gives t0²/3≡−1 in residue: after division by 3t0, the first two terms are 1+t0, while the whole expression is zero in residue since gamma>3e/2. The y unit is congruent to eta to depth gamma, and z is congruent to omega V0 to at least gamma. For the chord to depth e we may therefore replace y,z by eta,omega V0. Write b=eta−eta^-1, Q=b². The simplified expression is B(V)=K+ V²+K− V^-2+K0 with

    K+ = xi²(1+Q)−b xi omega,
    K− = xi^-2(1+Q)+b xi^-1 omega^-1,
    K0 = Q−2(1+Q)−b(xi omega^-1−xi^-1 omega),   B(1)=F0.

All coefficients are unramified. Taylor at V=1+t0 has constant F0 divisible by3, linear 2(K+−K−)t0, quadratic (K++3K−)t0² and higher terms of valuation>e. Necessarily K+=K−=:K in residue (the linear coefficient otherwise gives unique order e/2); after this the linear term has depth ≥3e/2. Taking residue after division by3 at depth e gives f=K. Furthermore K=Q/P in residue: from the two equal coefficients solve b omega=xi(1+Q)−K/xi and b omega^-1=K xi−(1+Q)/xi; adding gives b(omega+omega^-1)=(1+Q+K)(xi−xi^-1). The residue chord then gives P K=Q. In particular K is nonzero.

The vanishing linear coefficient is exactly the signed low-plus-cross leading derivative, with high self held fixed and p/m≡1. As in the derivative lemma, squaring it gives (1+s)(1+t−s)^2=(s+t+1)^2−st, equivalently s(t−s)(t−s−1)=0. This can also be checked directly by differentiating the displayed B. Thus t−s=0 or 1. The equal case contradicts f=K≠0 by (1). With t−s=1, (1) gives f=PQ. Hence PQ=Q/P, P²=1. P=−1 would give s=−1,t=0, excluded by unit reciprocal amplitude; so P=1 and Q=−1 in residue. Consequently

    s_A=1,      s_L=−1.                                    (2)

No enumeration over residue fields is used, and the signs were absorbed by orienting z. Section 2 applies to either critical branch.

## 3. Exclusion at gamma=3e

On the mandatory L–H edge the low principal depth is gamma (H one power deeper). Its Teich chord constant is therefore zero modulo 3^3. By (2) the lower Teich squared amplitude has residue −1; its exact value is −4 (unit half-self is a primitive fourth root). If the two residues agree, the equal-amplitude trace-factor argument of the earlier derivative note with zeta^4=1 excludes the edge for every gamma>e: one factor of the trace difference has strictly greater depth than gamma, the other has depth gamma, but the unit-normalized square of the self difference has exact depth 2gamma. If distinct, mod9 and mod27 rigidity require t_H=s_L+i for some i²=−1 and R0(s_L)=0 where R0(X)=2X^9+X^6+2iX³+2X²+(1+2i)X. Substitution s_L=−1 gives −i≠0. This excludes gamma=3e.

## 4. The order 3e/2 coefficient fixes the low log square when gamma=2e

Choose a primitive cube root rho' near U, adjoining it if needed. Indeed v(U−1)=e/2, the two primitive cube roots have mutual distance valuation e/2 and v(U³−1)=2e, so factorization of U³−1 shows exactly one root has distance valuation e. Write U=rho' W with v(W−1)=e, and rho=(rho')^m=(rho')^p, V=W^m. Thus v(V−1)=e, tau=rho−1 has v=e/2. At the actual edge the simplified B(rho V) agrees with F to valuation at least 2e: the high self y/eta=W^n is 1 to depth 2e, and z/(omega rho V)=W^(p−m) is also 1 to depth ≥2e. We compare precisely at order 3e/2.

With kappa=(V−1)/3 reduced, d=(K−−K+)/3 reduced and K the common residue, the exact cubic relation gives
    B(rho)=F0−3K++(K−−K+)tau .
The constant F0−3K+ is divisible by9 by §2 and unramifiedness. The first log derivative at rho is 2(K+rho²−K−rho), whose leading term divided by tau is 2K because rho²−rho=rho tau. Terms quadratic in V−1 have valuation≥2e. Divide B(rho V) by 3tau and reduce to obtain

    d+2K kappa=0.                                           (3)

Now (2) determines exact Teich values P=−2,Q=−4, since the squared residues 1,−1 are realized by the primitive eighth and primitive fourth Teich roots respectively; uniqueness follows from the trace-square equation and Teich injectivity. Thus xi has order 8 and xi^-2=−xi²; eta has order4. The Teich cross has order 8: its residue trace squared is (P+Q+PQ)^2/(PQ)=−1 in characteristic3, so its square has trace 0 and its fourth power is −1; Teich injectivity lifts that conclusion. The product xi omega therefore has fourth power 1, so its exact trace is −2, 0, or 2. Explicitly

    K−−K+ = −3(xi^-2−xi²)+b[(xi omega)+(xi omega)^-1].

Its residue is zero and b a unit, forcing that trace to be zero exactly. Thus d=2 xi² in residue. Since K=Q/P=−1, (3) gives kappa=xi² and kappa²=−1. For the L–H edge the normalized low log is kappa_L=log(W^n)/9 in residue. It is (n/(3m)) kappa, since n/(3m) is a 3-adic rational unit and log(V)/3 has the same residue as (V−1)/3 (v(V−1)=e>e/2). Therefore

    kappa_L²=−1.                                            (4)

## 5. Depth-two L–H edge gives a different log square

Equal L,H amplitude was excluded in §3 independently of gamma. Otherwise Teich mod9 gives s_H=−1±i. The exact carry test at j=2 from the preceding depth-three paper, now just in the unramified ring (Z/27)[i]/(i²+1), determines kappa_L². For each of the two choices, with S=−1, T=−1±i set P=1/S, Q=1/T, A=P+Q+PQ. If f2=F0/9 reduced, only the cross linear derivative remains: the low linear derivative squared contains P+1=0. The cross derivative squared is BB=A²−PQ≠0, and the free ratio p/m on this edge is a unit rational integer ratio with square 1 in characteristic3. Hence kappa_L²=f2²/BB. The two cases give, respectively,

    s_H=−1+i: f2=BB=−1+i,     kappa_L²=−1+i;
    s_H=−1−i: f2=BB=−1−i,     kappa_L²=−1−i.

The accompanying standalone verifier computes the Teich lifts using repeated h(A)=A(A+3)^2 in F9's unramified integer lift, and divides the squared-chord carry exactly by9. Each lift is obtained by four h-iterations modulo27: its residue has period dividing 2, h sends the true amplitude to its Frobenius conjugate, and each h-iteration increases precision on equal residues by at least one power of 3. For nonzero A, the squared chord carry divided by 2A is the signed unsquared carry; the opposite trace cannot satisfy the residue chord. Both computed squares contradict (4).

Hence the entire critical cube branch is excluded for these two mandatory aligned chords. The noncritical (e,2e) branch is addressed separately in the two intermediate-amplitude analyses. This obstruction alone is neither a general zero-depth theorem nor a global non-six-colorability result.
