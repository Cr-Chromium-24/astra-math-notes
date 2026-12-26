# An effective torsion-pair order bound and finiteness of mixed rank-one square configurations with an adjacent torsion pair

> Working manuscript developed with GPT-6.2 Astra Ultra; two independent internal mathematical reviews passed in the stated scope. Not externally peer reviewed. The Hadwiger–Nelson six-colorability question remains open.

Frozen 27 December 2026 (Beijing local date). This extends the previous exactly-two-infinite/torsion-core finiteness result to the exactly-three-infinite layout WITH an actual crossed torsion pair, assuming the prior exact additive integer path theorem and angular-degree theorem. It obtains an explicit bound on the common denominator of the two torsion full-self phases in terms of a uniform algebraic height constant. It does not enumerate the resulting finite set, exclude the two-torsion-outsider missing-edge layout, or solve the full square.

## 1. Elementary effective ratio lemma for two rational phases

Let theta_i be nonzero rational phases on R/Z with distinct absolute sines |sin(pi theta_i)|; let N_i be their exact orders, N=lcm(N_1,N_2), g=gcd(N_1,N_2). Suppose for every primitive multiplier k modulo N both ratios satisfy
    1/K <= |sin(pi k theta_1)|/|sin(pi k theta_2)| <= K
for a fixed K>=1. Define C=ceil(2K) and M=8 C^6. Then necessarily
    N <= 30*(8 C M²)^2 = 7,864,320 C^26.             (A)
This is elementary; no Galois equidistribution or unproved bound on gaps between reduced residues needed.

First primitive-multiply the pair to normalize theta_1=1/N_1, theta_2=c/N_2 with centered integer c, 0<|c|<=N_2/2 and gcd(c,N_2)=1. Surjectivity of the unit-group reduction modulo a divisor follows from CRT. The original condition is invariant under such normalization. Using 2|t|<=|sin(pi t)|<=pi |t| for centered |t|<=1/2,
    |c| <= (pi K/2)(N_2/N_1) <= C (N_2/N_1).
In particular N_1/N_2<=C since |c|>=1. Interchange roles and normalize the second phase to obtain the other bound N_2/N_1<=C. Thus |c|<=C².

For all primitive k congruent 1 modulo N_1 the first angle remains 1/N_1, so the centered numerator of c k modulo N_2 has absolute value <=C². As k varies these numerators are distinct for distinct classes modulo N_2, since c coprime to N_2. The available classes modulo N_2 are exactly the units congruent 1 modulo g (CRT again), numbering phi(N_2)/phi(g). There are at most 2 C² nonzero integers with the above bound. Consequently
    phi(N_2)/phi(g) <= 2 C².
Write b=N_2/g. Prime by prime phi(N_2)/phi(g)>=phi(b): at a prime appearing in g the ratio is a prime power, at a prime absent from g exactly the corresponding factor of phi(b). Also phi(b)>=sqrt(b/2), since for odd p, phi(p^a)>=sqrt(p^a), and the p=2 factor is >=sqrt(2^a/2). Therefore b<=8 C^4. Symmetrically a=N_1/g<=8 C^4.

The common denominator is N=gab and the normalized phases are theta_1=b/N, theta_2=ca/N. Take their positive numerator magnitudes P=b, Q=|c|a. They are both <=M=8 C^6. They are distinct, because equal magnitudes yield equal absolute sines, prohibited. Interchanging numerators if needed, 1<=P<Q<=M. At the test value t_*=1/Q, sin(pi Q t_*)=0 and |sin(pi P t_*)|>=2/Q>=2/M. For
    delta=1/(8 C M²),   |t−t_*|<delta,
the sine variations are at most pi M delta <1/(2 C M). Thus the larger sine magnitude stays >3/(2M), while the smaller is <1/(2 C M). The larger/smaller ratio exceeds K (or the denominator is zero); in particular every primitive fraction k/N in this open interval contradicts the assumed ratio bound. The interval lies inside (0,1) since Q>=2 and delta<1/M.

Finally any open interval of length 2delta inside (0,1) contains a fraction k/N coprime to N whenever N>30/delta². To verify this, Möbius inclusion-exclusion for integers k in the interval scaled by N gives a count >=2delta phi(N)−2*2^omega(N): each multiple-of-d count differs from length/d by at most 2. For every N,
    phi(N)/2^omega(N) >= sqrt(N/30).
Indeed the factor phi(p^r)/(2 sqrt(p^r)) is >=1 for p>=7 and r>=1, and for p=2,3,5 its minima over r>=1 are respectively 1/(2sqrt2), 1/sqrt3, 2/sqrt5. Product of all three minima equals 1/sqrt30, and omitting any increases it. Hence with N>30/delta² the lower count is strictly positive. This proves (A).

## 2. Application to the exactly-three-infinite unit square with adjacent torsion pair

Assume the h8,d7 full-square five-root residual, rank-one enlarged angular group generated modulo finite torsion by non-torsion algebraic unit t. There are three infinite half-self units and two torsion half-self units, and the latter pair is actually crossed (at least one is core). Their actual cross z_0 must be non-torsion by the prior adjacent-torsion-pair path obstruction. We assume the exact prior selector geometry: two cores+one outsider or one core+both outsiders is a selectable three-root path. In the current layout at least one of the infinite roots is an outsider, so the triple of all three infinite roots is selectable as a path.

We use two earlier results:
* In square-rank-one-unit-ideal-arch-bounds.md, any archimedean conjugate of t of modulus >=14/5 forces the cross absolute free exponent to equal the sum of the two absolute self half-exponents for EVERY actual pair of non-torsion selfs. A conjugate of modulus <=5/14 does likewise by replacing t with its inverse. This is a uniform exact triangle bound, independent of exponents.
* In additive-integer-three-path-all-lengths.md (and doubling companion square-nonunit-doubling-interval-path.md), any three-root path whose two doubled angular cross lengths obey this additive free-exponent law is 3-colorable by the interval endpoint reduction and explicit integer-path colorings, even exceptional Zhu triples. Torsion components are ignored by the free projection and other original graph components extend by prior selector theorem.

Therefore for an uncolored square residual of the present layout every conjugate of t has modulus strictly between 5/14 and 14/5. This is not asserted for exactly-three-infinite all-core layout, where the only all-infinite triple would be a triangle.

The uniform mixed height and degree theorem square-rank-one-mixed-height-exponents.md gives an absolute c_*>0 with h(t)>=c_* (Amoroso--Zannier over relative cyclotomic degree <=4) and every cross's height <41. Thus |p_0|<41/c_* when z_0=eta t^{p_0}. Put H=ceil(41/c_*), R=14/5. At every embedding,
    |sigma(z_0)+sigma(z_0)^-1| <= 2 R^H.
This bound holds regardless of torsion order. For the two torsion half-self differences b_i=x_i−x_i^-1, all conjugates are pure imaginary nonzero of magnitude <=2, so q=sigma(b_1)/sigma(b_2) is real nonzero. Exact chord implies
    |q+q^-1| <= 2 R^H + |sigma(b_1 b_2)| <= 2 R^H+4.
Since q real, |q+q^-1|=|q|+|q|^-1. Hence every embedding satisfies the two-sided ratio bound with K=2 R^H+4. The full-self phases theta_i associated to x_i² have |b_i|=2|sin(pi theta_i)|. Every primitive multiplier embedding of their joint cyclotomic field extends to an embedding of the ambient algebraic field, so the lemma in §1 applies. Distinct physical radii ensure distinct absolute sines. Therefore the common denominator N of these two torsion full-self steps is bounded explicitly by (A). The formula is very large but has no search cutoff; c_* can be made effective using the known explicit relative height theorem, whose numerical constant is not evaluated here.

## 3. Finiteness of entire angular configurations in this layout

Only finitely many torsion half-self pairs now remain (two square roots of each finite-order full-self unit). Their non-torsion cross unit z_0 lies among the at most two roots of its exact reciprocal quadratic trace for each pair; geometric sign representative choices are finite as well. Fix one such pair and one such non-torsion anchor z_0.

For every infinite root Y, there is an actual torsion neighbor (K5 minus one edge and two torsion roots). Fix such a neighbor's nonzero half-self difference b. The actual cross Z satisfies
    (Y−Y^-1)(Z+Z^-1)=(b+b^-1)(Y−Y^-1)^2+b.
From rank one and anchor z_0 non-torsion, the pair (Y,Z) is in the division group of the finitely generated rank-two subgroup of G_m² generated by (z_0,1),(1,z_0). The mixed chord curve contains no positive-dimensional torus coset, by the direct Laurent-polynomial comparison already proved in rank-one-torsion-core-division-finiteness.md. Laurent's torus Mordell--Lang in division-group form therefore gives finitely many possibilities for (Y,Z). This theorem applies for each fixed b and z_0, not a moving family; our finite torsion order bound is what permits that.

There are finitely many choices of torsion neighbor b and infinite-root labels. Hence all three infinite half-self units belong to a finite set. Every remaining actual cross has at most two roots of its determined reciprocal quadratic. The full five half-self/nine actual cross angular configuration range is FINITE.

Combined with the independently proved torsion-core exactly-two-infinite finiteness (same previous Laurent manuscript and synchronized gap bound), this establishes qualitative finiteness of the mixed unit square branch having an actual adjacent torsion pair: three torsion cores with two infinite outsiders, or two adjacent torsion selfs with three infinite roots. It does not enumerate a single such configuration, and the effective two-root denominator bound does not itself supply an effective finite division-point listing. The exactly-three-infinite all-core layout with both outsiders torsion has no actual adjacent torsion pair and is intentionally not claimed. Single torsion and all-infinite unit layouts also remain open.

## 4. Scope and dependencies

No approximate color search, unsupported house lower bound, unbounded model inference, or assertion about entire-plane six-colorability. The new elementary lemma is separately valid for any two distinct torsion radii whose Galois sine ratios are uniformly bounded. Application uses the prior unit-ideal/rank-one framework, adjacent torsion cross non-torsion, the precise all-lengths additive PATH theorem, and the relative degree/height result.
