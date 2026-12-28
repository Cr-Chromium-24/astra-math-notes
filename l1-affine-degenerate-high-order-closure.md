# L1 normalized affine degeneracies S=0 and S=W: true path high-order closure
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. This completes the missing degenerate cases in the preceding high-order affine closure. Together with the nondegenerate high-order result, a genuine controlled L1 path with normalized k≡1, W≠±T, outsider order N prime to3 and not a prime power can fail only if M=ord(W)≤12,986,073. The new result alone gives a much smaller threshold for S=W, and no restriction on M for S=0.

Use the same exact genuine coloring conditions, with q∈Z/M coordinates in generator W:
 f(q+1)−f(q)∈{0,1}; g(q+t)≠g(q); g(q)∉{f(q),f(q+s)+1},
where T=tW,S=sW. Normalize k≡±1 by inverting P if necessary. The following colorings supply these actual constraints.

## 1. S=0 always colorable under W≠±T

Put g=f−1 mod3. It remains to choose a character of <W> whose W phase alpha lies in [0,1/3] and whose T phase beta lies in [1/3,2/3], then f(q)=floor(3 q alpha) mod3. The increment along W is 0 or1 and along T always 1 or2; this supplies the true coloring.

To see such a character exists, write N=ord(T), d=M/N. If d≥2, fix any middle-third T character (N≥10) and extend to <W>; its d W phases are equally spaced by 1/d and cannot all lie inside the open middle third. Negating the character if necessary makes W phase in [0,1/3] while keeping T middle-third. If d=1, then t is a unit modulo M=N. Write A for the consecutive residues j whose j/N lies in the middle third (the endpoints are not residues since 3∤N). If no character works, t maps A onto A by equal cardinalities (negating a W-upper phase also works). If |A|=L, then L≥3 and 2L<N, and |A∩(A+1)|=L−1. Multiplication by t gives |A∩(A+t)|=L−1. A cyclic consecutive interval of length L<N/2 overlaps its translate by t in L−1 points only for t=±1: indeed the overlap is max(0,L−min(t mod N,−t mod N)). This contradicts W≠±T. Thus S=0 poses no obstruction.

## 2. S=W: a new actual balanced-word selector

Write delta(q)=f(q+1)−f(q) as 0 or1, so the forced outsider hue is g(q)=f(q)−1−delta(q) mod3. For any character W phase alpha=r/M∈[0,1/3], put f(q)=floor(3 q alpha) mod3. If theta=q alpha mod1, then for each j=0,1,2, the f=j sector [j/3,(j+1)/3) has delta=0 on its first part of length 1/3−alpha, delta=1 on its last part of length alpha. For g hue0, the two pieces are [1/3,2/3−alpha) and [1−alpha,1); all other hues are translates. Differences within one interval have absolute circular phase strictly less than max(alpha,1/3−alpha), and differences between the two intervals are strictly in (1/3,2/3). (If a piece is empty, remove it.) Hence g(q+T)≠g(q) whenever one of the two oriented T phases beta satisfies
               max(alpha,1/3−alpha) ≤ beta ≤ 1/3 .
These closed endpoints are safe because the hue intervals are half-open. In particular any character whose W,T phases are in the CLOSED rectangle [1/9,2/9]×[2/9,1/3] supplies the true path coloring. This is not the old simultaneous middle-third character condition.

## 3. Short actual relation and a finite circle-component reduction

If the path fails, the phase lattice Λ=Z²+Z(1,t)/M misses that rectangle, whose center has distance >1/18 from Λ. Choose a shortest primitive vector u and a reduced basis completion with perpendicular height h and parallel coefficient at most 1/2. Then h²≥3|u|²/4, and nearest-plane rounding gives covering radius at most sqrt(7/12)h. Thus h>1/(18 sqrt(7/12)). The dual vector annihilating u and taking value1 on the completion gives an actual nonzero relation pW+qT=0 with p²+q²<189. Let g0=gcd(|p|,|q|)>0 and choose primitive perpendicular direction lambda=(A,B), with A>0 and B≥0 after possible sign reversals, as above (A=0 would imply M≤13). The kernel of this row on the torus has g0 components, identity direction lambda, and the actual M-point subgroup has cyclic component image of order d|g0. Therefore d²(A²+B²)<189. In particular g0≤13 and g0(A+B)≤19.

For any visited component, there is a representative (alpha0,beta0)/d with alpha0,beta0 integers, and the actual component points are a translated theta grid of mesh d/M. On the component parameter line, alpha=W phase and either oriented beta=T phase are affine linear modulo1. The closed selector triangle
     0≤alpha≤1/3,  beta≤1/3,  beta≥alpha,  beta≥1/3−alpha
is given on each phase-lift piece by linear rational inequalities. Their nonzero slope magnitudes are A,B,|A−B|,A+B, with constants of denominator at most 3d. Thus a nonempty interval of positive length contained in this triangle has rational endpoints of denominator at most 3d(A+B), including if it lies along a permitted boundary. Its length is at least 1/[9d²(A+B)²]. If M>9 d³(A+B)² it contains a phase grid point. The uniform threshold M>9·13·19²=42,237 suffices for every possible component.

The quotient of the torus by its connected lambda circle is a circle. For integers r,s with rA+sB=1, the unimodular coordinate transform (x,y)->(r x+s y, −Bx+Ay) sends lambda to (1,0). There is a unique cyclic component subgroup of order d in the quotient; its generator may be represented by (−s,r)/d, and all d cosets are its multiples. This enlarges the true short-kernel component menu only by allowing every d with d²(A²+B²)<189. If B=0, the actual T order is d; the only order≤13 that is prime to3, non-prime-power, and at least10 is d=10. If A=B and d=1, then W=T, excluded.

The exact checker verify-l1-affine-degenerate-high-order-closure.js enumerates all 135 such primitive directions and d values, testing each of the d affine components and both T orientations. It constructs every linear W/T lift on theta∈[0,1] and checks for intersection with the closed selector triangle of strictly positive interval length by exact rational inequalities. 134 are excluded. The sole remaining tuple is (A,B,d)=(2,1,1), meaning actual W=2T after the possible sign reversal.

## 4. True coloring of the last slope

When W=2T, use T as cyclic generator; the true step representatives are w=2,t=1,s=2. Encode the six (f,g) symbols as in the earlier toric closure. A two-symbol state [0,1] has the two explicit closed append words
   [2,0,3,2,5,3,4,5,1,4,0,1],
   [2,0,2,3,2,5,3,4,5,1,4,0,1].
Their lengths 12 and13 are coprime, and the exact checker verifies every actual local condition involving each appended new symbol and return to the common state. The same concatenation theorem gives a proper coloring for every M≥132. This excludes the last slope whenever M>42,237.

## Conclusion

S=0 always colorable; S=W colorable whenever M>42,237. The separate nondegenerate author theorem covers all other S whenever M>12,986,073. Thus the combined actual normalized k≡1 path failure implies M≤12,986,073 with no restriction on S. These are order bounds for a specific actual controlled path; the remaining finite low-order cases and full arithmetic/geometric 111 system are not closed. The adjacent k≡0 theorem has a different surviving structure and is not silently folded into this assertion.
