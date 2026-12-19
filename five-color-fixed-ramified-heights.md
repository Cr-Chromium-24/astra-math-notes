# Fixed-orientation height extensions of the five-color direction group

Let M be the real multiquadratic compositum. Fix the embedding M→P=Q5(J,π), J²=2, π²=5, and ι∈Q5 with ι²=−1 and ι≡2 mod 5, as in the [integral multiquadratic construction](five-integral-multiquadratic-directions.md). For a unit vector (x,y) in M² use r=x+ιy and s=x−ιy inside P, so rs=1. Coordinates t=t0+t1J+t2π+t3Jπ are in Q5, use v(5)=1 and v(0)=∞. O_P consists precisely of integral coordinate vectors: 1,J is the integral unramified basis (irreducible mod 5), and the π-even and π-odd terms have disjoint valuation parity. Thus reduction is t0+t1 J in F25 when integral. Let D0 be all unit steps r,s integral. The five-color linear readout on D0 is s0−2r1 mod5: raising to the fifth sends a+bJ to a−bJ. To check nonzero, set N=rbar^6∈F5*, z=sbar+J rbar^5. Then Norm(z)=N^{-1}−2N∈{1,4}, whereas if Re(z)=0 the norm is in {0,2,3}. This includes all 67 de Grey axes and their multiplicative group; hence any step set containing D0 needs at least five colors, by [de Grey's verified non-four-colorable graph](https://arxiv.org/abs/1804.02385).

**Extension.** A single five-coloring at fixed orientation admits all of the following at once:
1. D0 (all, unrestricted).
2. All rational unit vectors with v(r)=−1; specifically (3/5,4/5) is included since 3+4ι≡1 mod5.
3. All M-unit vectors with r∈Q5(π) and v(r)=−1/2.
4. All M-unit vectors with r∈π Q5 and v(r)=+1/2.

For clarity (3) includes arbitrary leading and subleading digits in the ramified quadratic local field, with no support condition on the direction beyond these local tests. As concrete nonempty examples, (x,y)=(1,2)/√5 has v(r)=+1/2: (1+2ι)(1−2ι)=5 and 1−2ι is a unit. Its reflection (1,−2)/√5 has v(r)=−1/2. Both are nonintegral. For an infinite explicit family in each half-integer case one may multiply these complex directions by any rational unit direction with v(r)=0, keeping the split coordinate in π Q5 and the specified valuation.

**Proof.** Extend the old O_P² split lattice to the additive subgroup B on which 5r0, r1, 5r2, r3, s0, s1, 5s2, s3 are integral in Q5. The single additive residue on B is
    C(r,s) = s0−2r1 + 5r0 + 5r2 + 5s2   (mod 5).
On O_P² all new terms vanish mod 5 and hence the old residue rule on the original subgroup is unchanged (independently preassigned offsets of old cosets on the plane need not be retained). In (2), r and s∈Q5, s∈5Z5, only 5r0 contributes, a unit. In (3), write r=A+Bπ with A integral and v(B)=−1, since even and odd half-valuations cannot cancel. Then s∈π O_{Q5(π)} has s0 in 5Z5 and s2 integral. Thus only 5r2 contributes, a unit. In (4), r and s are pure π multiples of Q5; r2 integral, v(s2)=−1, so only 5s2 contributes, a unit. All these steps lie in the enlarged lattice. Pull back B to M², take C on it, and color every additive coset in R² by translation of the same rule. No cross-coset allowed step exists. The lower bound above gives exactly five. Negating an edge vector preserves v(r); conjugating (reflecting the direction) swaps v(r) with its negative and need not preserve the set. In particular this theorem neither puts every rational unit direction into the graph nor asserts all adjacent height classes of M. The union need not be multiplicatively closed; powers of (3+4i)/5 are not covered by the stated rational clause.

A variant for any one prescribed positive integer n uses only C=s0−2r1+5^n r0 mod5 on the subgroup with r0∈5^{−n}Z5 and other coefficients integral. It adds all rational unit directions v(r)=−n at once to D0, not all values of n simultaneously. The additional half-height clauses use a different enlargement as above.

[Exact finite reproduction](verify_fixed_ramified_heights.py): iterate all (a,b) in F5² excluding zero, set N=(a*a−2*b*b)%5, assert (a*pow(N,−1,5)−2*b)%5 != 0. This directly checks the 24 residues Re(1/r+J r^5). For each u=1,2,3,4 the sole surviving extra digit in (2), (3), or (4) is u, hence nonzero. The extension is local algebra, not an exhaustive numerical test of real directions.
Developed with GPT-6.2 Astra Ultra; independently checked. Not peer reviewed.

