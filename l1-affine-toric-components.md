# Complete high-order affine L1 toric-component menu: six actual patterns
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. Builds on the preceding elementary L1 short relation and two-relation finite toric proof. This is an exact necessary condition for the mixed controlled path, not a proof that its surviving patterns fail.

## Theorem

Use the hypotheses and normalized k≡1 (invert P and S if needed) of l1-affine-two-relation-finite-toric.md, including S∉{0,W}, W≠±T, and the additional known residual restriction that the outsider order N=ord(T) is prime to 3 and not a prime power. If M=ord(W)>12,986,073 and the true path fails, then after possibly replacing T by −T, one of the following SIX systems of actual torsion identities holds:

1. T=4W, S=2W.
2. W=3T, S=−2T.
3. 2W=3T, W=−3S, T=−2S (the last two imply the first).
4. W=4T, S=2T.
5. ord(T−W)=3 and S=T−2W.
6. ord(T−W)=2 and S=2W.

The theorem says that if a high-order genuine failure exists, its angular torsion group has these constrained directions and small shifts. S=0, S=W and smaller M are expressly not covered. The actual high-order branches may still be colorable by non-character selectors, or may fail for arithmetic/geometric reasons not addressed here.

## Exact coverage of all cyclic toric components

Let lambda=(A,B,C) be the primitive connected direction from the two bounded relations. By changing the sign of lambda and independently replacing T by −T we may and do arrange A>0 and B≥0; T-middle and actual self edges are unchanged by this sign. Let g be the number of components of the two-row simultaneous torus kernel, d the order of the image of the actual finite character phase group in its component group. The earlier proof gives d|g and
   d A≤56, d B≤56, d |C|≤113.
For M>9·113³ every interval with positive length in an affine component satisfying the selector must contain an actual phase grid point. We may thus discard a candidate whenever some visited component contains a positive-length open W-lower/T-middle intersection whose S lies in the good interval (1/3,1) modulo 1. For a zero S slope we additionally allow constant S=0 or S=1/3, because these are legal closed boundaries for every point of this interval. The interval endpoint bound in the earlier proof is unchanged. This extra rule avoids a false exclusion of correct boundary selectors.

The complete connected identity-direction menu is as follows:
- A>0, B>0, B≠A, C≠0: C=A or one of (1,4,2),(3,1,−2),(3,2,−1),(4,1,2), by the prior exact interval enumeration.
- B=0 or B=A: include ALL primitive triples with 1≤A≤56 and |C|≤113. (When B=A, the identity component alone gives no interior W/T intersection.)
- C=0 and B>0, B≠A: discard, because the identity component directly provides a positive-length intersection with S on the legal closed boundary.

This leaves 17,536 directions before d and component filtering. For every such direction let h=gcd(A,B)>0, choose integers u,v with uA+vB=h; choose integers r,s with rh+sC=1. The unimodular matrices
   P(x)=(u x1+v x2, −(B/h)x1+(A/h)x2, x3),
   Q(y)=(r y1+s y3, y2, −C y1+h y3)
send lambda under QP to (1,0,0). The quotient of the ambient torus by the connected circle is thus exactly the last two torus coordinates in this basis. Any cyclic order-d component subgroup has a generator represented by (0,i/d,j/d) in those transformed coordinates, with 0≤i,j<d and gcd(i,j,d)=1. Its inverse image representative is the vector of offsets
     (alpha,beta,gamma)/d
       = (−(A/h)sj−vi, −(B/h)sj+ui, rj)/d,
reduced modulo 1. All its visited cosets are exactly q(alpha,beta,gamma)/d + lambda theta with q=0,...,d−1. Choosing the lexicographically smallest pair (i,j) among its prime-to-d multiples avoids redundant cyclic-subgroup presentations, not any actual subgroup.

We enumerate every such d subject only to the displayed bounds, which is an enlargement of the true component-order possibilities. If B=0 then T is constant along the connected circle and its actual order must be d/gcd(beta,d): discard unless this order is at least 10, prime to3, and not a prime power. If B=A and beta=alpha then T=W in the actual cyclic group, excluded by hypothesis. If C=A and gamma=alpha then S=W, excluded. If C=0 and gamma=0 then S=0, also excluded. The same exclusions justify skipping d<10 in B=0 and d=1 in B=A or C=A. No other component assumptions are made.

## Exact interval algorithm

For every q test the three periodic linear phases at theta∈[0,1]. A positive slope m with numerator offset o mod d and target interval (u/3,v/3) has exactly the open interval pieces
 ((3dn+ud−3o)/(3dm), (3dn+vd−3o)/(3dm))
clipped to [0,1] for n=−1,...,m. All numerators and denominators are bounded small integers; compare endpoints by exact cross multiplication. For negative slope simultaneously negate offset and reverse the target interval by (u,v)->(3−v,3−u). For zero slope test the constant; T-middle is tested strictly (its order is prime to3), S-good admits both closed endpoints including wrap 0. W slope is positive. The three sorted interval lists are intersected by advancing every interval attaining the smallest current right endpoint. Any strictly positive length intersection is a genuine selectable interval and so discards the component group.

The exact self-contained checker verify-l1-affine-toric-components.js starts from the full identity-direction enumeration and visits 75,647 canonical cyclic component groups. Counts by type [B=0, B=A, C=A nondegenerate, four exceptional nondegenerate] are [23,262,43,923,7,634,828]. Sequential rejections by order, T=W, S=W, S=0, positive-length selector interval are [17,362,4,909,1,225,71,52,074]. Exactly 6 remain. They are the four d=1 directions listed above and
     (A,B,C,d,alpha,beta,gamma)=(1,1,−1,3,1,2,0), (1,1,2,2,1,0,0).
For d=1 relations follow directly from the connected direction: in the first case e.g. T−4W=S−2W=0 identically on the torus subgroup. In the first shifted case, S+W=T−W=q/3, and the component image is exactly order3. In the second shifted case, T−W=−q/2 is of order2 and S−2W=0. The first-coordinate phase of the actual generator is 1/M, so equality of its real circle phases is equality of actual torsion elements. This proves the six displayed systems.

## Reproducibility and scope

All interval comparisons use exact small integral products far below 2^53; floor in the preceding direction checker is exact because its small integer numerator and denominator cannot approach a noninteger rounding error. The script uses only standard JavaScript, no external libraries or sampled points. The six systems replace the earlier unclassified high-order component cases, not the whole L1 failure set; do not relax the outsider order assumption or treat it as a sufficient obstruction.
