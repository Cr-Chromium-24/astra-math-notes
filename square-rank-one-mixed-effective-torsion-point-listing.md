# Effective torsion-factor listing for anchored mixed square unit configurations

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

Frozen 27 December 2026 (Beijing local date). This replaces qualitative Laurent division-point finiteness by an elementary explicit torsion-label bound once the anchor and bounded free exponents have been fixed. Together with the torsion-core finite-bound search and adjacent-torsion-pair explicit denominator bound, it supplies a terminating exact finite enumeration in principle of the mixed unit square branch with an adjacent torsion pair. No enumeration has been run, no absence claim, no numerical feasibility claim.

## 1. A Mann-type minimal-sum bound over a specified coefficient field

Let E be a number field and B=|disc(E)|. For any minimal vanishing sum of s nonzero terms
    sum_{i=1}^s a_i xi_i=0,         a_i in E^*, xi_i roots of unity,
where minimal means no proper nonempty subsum vanishes, all ratio orders ord(xi_i/xi_j) divide
    S_s = lcm(B, product of all primes <=s).             (1)

We provide an elementary proof. Denote Q^ab=Q(mu_infty) and F=E∩Q^ab. F is an abelian number field. Its conductor divides |disc(F)| by the conductor-discriminant formula (the conductor is the lcm of the conductors of its characters; the absolute discriminant is their product). The discriminant tower formula shows |disc(F)| divides |disc(E)|. Hence F⊂Q(zeta_B). Standard reference for the conductor-discriminant formula: L. C. Washington, Introduction to Cyclotomic Fields, 2nd ed., Thm 3.11; alternatively D. Prasad, Lectures on Algebraic Number Theory, Thm 16.1, https://www.math.iitb.ac.in/~dprasad/ant.pdf .

Normalize xi_1=1 by division. Let N be the common order of all normalized xi_i. Let M=lcm(N,B), C=Q(zeta_M). For a prime p^a exactly dividing N with a>v_p(B), put C'=Q(zeta_{M/p}); note B divides M/p. Both C and C' are finite cyclotomic, and E∩C=E∩C'=F. Hence adjoining E does not reduce the degree C/C': from normality of cyclotomic extensions, restriction gives [EC:E]=[C:E∩C] and [EC':E]=[C':E∩C'], so [EC:EC']=[C:C'].

If a>=2, this degree is p. For primitive p^a-root xi, its pth power lies in C', and C=C'(xi); its minimal polynomial over EC' thus is X^p−xi^p. Express each xi_i as xi^{r_i} gamma_i with 0<=r_i<p and gamma_i∈C'. Thus the relation becomes a polynomial of degree<=p−1 in xi over EC', all coefficients must be zero. Every nonempty r-group is then a vanishing subsum. Minimality forces only one group, with r=0 because xi_1=1, contradicting that p^a divides N. So a>=2 beyond B impossible.

If a=1 beyond B, then p∤B and the extension degree is p−1. The minimal polynomial for primitive pth root is 1+X+...+X^{p−1}. The same grouping gives either all coefficients zero, contradicting minimality and p|N as above, or a nonzero scalar multiple of this polynomial, so all p groups are nonempty and p<=s. This includes p=2 (degree one). These arguments for all p prove (1). This bound may be crude because B contains other factors than the actual conductor; it is exact and computable.

## 2. Consequence for torsion points of a Laurent curve with no torus coset

Let P(Lambda,Nu) be a nonzero Laurent polynomial over E in two coordinates with at most s distinct nonzero monomials. Suppose its zero set in G_m² contains no positive-dimensional torus coset even over C. At any torsion solution (lambda,nu), partition the evaluated monomial terms into minimal vanishing blocks (by extracting minimal subsets until none remain). For each block, every ratio of exponent monomials lambda^{a-a'} nu^{b-b'} has order dividing S_s by §1.

Consider all within-block difference vectors (a-a',b-b') in Z². They must have rational rank two. Otherwise choose a nonzero integer direction (u,v) orthogonal to them. Along the positive-dimensional coset
    (lambda T^u, nu T^v),   T∈C^*,
each block is multiplied by a common monomial factor in T, hence still vanishes. This contradicts the no-coset hypothesis.

Choose two linearly independent difference vectors (a,b),(c,d), determinant delta=ad−bc nonzero. Then
    (lambda^a nu^b)^S_s=(lambda^c nu^d)^S_s=1
gives lambda^{delta S_s}=nu^{delta S_s}=1 by integer elimination. Thus both torsion orders divide |delta| S_s, in particular lie below D_max S_s where D_max is any uniform maximum absolute determinant of two support differences. This is a direct, effective torsion-point order bound, not merely a bound on the number of solutions.

## 3. Application to the mixed chord curve

Fix any nonzero algebraic b arising from a torsion half-self difference, a fixed non-torsion anchor generator T, and fixed integers m,n. Put
    Y=Lambda T^m,  Z=Nu T^n,
in the mixed chord relation
    (Y−Y^-1)(Z+Z^-1)=(b+b^-1)(Y−Y^-1)^2+b.
The translated Laurent polynomial in Lambda,Nu has support contained in
    (1,1),(1,−1),(−1,1),(−1,−1),(2,0),(−2,0),(0,0).
There are at most seven nonzero monomials, even when a coefficient vanishes. Every support difference has first coordinate |a|<=4 and second |b|<=2, so an absolute determinant bound is 16. The original mixed chord curve contains no positive-dimensional torus coset by the direct Laurent coefficient proof in rank-one-torsion-core-division-finiteness.md. Its multiplicative translate by fixed (T^m,T^n) also contains none. This remains true for all b!=0, including exceptional coefficients; actual solutions exclude Y=±1 automatically since b≠0.

Take E=Q(T,b). By §§1–2 the torsion factors satisfy
    ord(Lambda), ord(Nu) <=16 lcm(|disc E|,210).
More precisely both divide |delta| lcm(|disc E|,210) for one integer delta in 1,...,16. One may enumerate all roots of unity of orders up to that bound, or only the relevant divisors, and evaluate the chord polynomial exactly in algebraic number fields. This explicitly lists every torsion solution at these fixed data; no ineffective use of torus Mordell--Lang is needed.

## 4. From the anchored mixed square bounds to a complete finite candidate enumeration in principle

In the mixed rank-one unit branch with an actual adjacent torsion pair, the prior results provide:
- the torsion full-self phases of the crossed pair bounded in common denominator (exactly three infinite selfs with adjacent torsion pair: square-mixed-adjacent-torsion-effective-order-finiteness.md; exactly two infinite selfs and three torsion cores: terminating exact bound search in synchronized-torsion-galois-gaps-effective-search.md);
- absolute bounded integer self and cross exponents |m_i|<6/c_*, |p_ij|<41/c_* from height/relative degree square-rank-one-mixed-height-exponents.md;
- at least one crossed torsion pair with non-torsion actual cross z_0.

For the effectiveness of c_*, avoid a known misreading of the Amoroso--Delsinne 2007 theorem at the rational base field (it appears accidentally to give constant factor 1, which cannot be correct). The original Amoroso--Zannier 2000 positive bound is unaffected. For one concrete fully explicit choice, F. Rovera, An explicit relative lower bound for the height, arXiv:2612.08848 (24 November 2026), Theorem 1.2, https://arxiv.org/pdf/2612.08848, states
    h(alpha) >= (1.4*10^42)^-1 D^-1 (loglog(5D)/log(2D))^4,
    D=[Q^ab(alpha):Q^ab].
This recent preprint explicitly corrects that rational-base issue. If D<=4 as here, then 1/D>=1/4, loglog(5D)>2/5, log(2D)<3, so c_*=10^-48 is a conservative positive lower constant by its theorem. One can also use any independently verified effective constant in the original relative bound. The explicit numerical constant here is optional; the earlier qualitative finiteness only needs classical positivity. The new torsion-label argument does not depend on the chosen height theorem.

The following algorithm therefore terminates, with no claimed practical size limit:
1. Enumerate the finitely bounded torsion full-self phases, their two half-self roots, allowable assignments to the five root positions, and possible reciprocal quadratic roots for an actual non-torsion torsion-pair cross z_0. Remove degenerate equal radii or invalid cases exactly.
2. For every possible nonzero integer p_0 with |p_0|<41/c_* and each such z_0, enumerate all roots T of T^{p_0}=z_0. If original z_0=eta t^{p_0}, one can multiply the old t by a p_0-th root of the torsion eta to achieve this normalization. Such a replacement affects only torsion factors of every angular unit; all the original integer free exponents are unchanged. T is still non-torsion, unit, and in the same free class modulo torsion in the enlarged algebraic closure. For finite listing we do not require T to remain in the original smaller generated angular subgroup.
3. For each infinite root choose an actual torsion neighbor b (always possible with >=2 torsion roots in K5 minus one edge). Enumerate all m,n with bounded free exponents for its half-self and this mixed cross. Compute E=Q(T,b), its discriminant, and use §3 to enumerate all torsion factors Lambda,Nu. Check exact chord and physical angular unit conditions. This gives a finite list of candidates for each infinite root.
4. For every resulting full self tuple, every other actual cross has at most two solutions of its exact reciprocal trace equation. Enumerate these possibilities and check exact unit-circle constraints, distinct radii, rank-one or any stronger necessary selector requirements. A superset which retains some spurious candidates is permissible for finite candidate listing. One may then use additional exact colorability checks; none has been carried out by this note.

This is a complete finite CANDIDATE generation algorithm in principle for the adjacent-torsion-pair mixed unit square branch. It does not resolve the finite candidates. Bound sizes (even the rough c_* example) are astronomically beyond brute force. The two torsion outsiders missing-edge case, one torsion root, and all-infinite unit configurations are not covered. No claim of rank-eight closure or whole-plane result.

**Clarification.** In the prime-2 step of the minimal-sum argument, the lower-order factors are specifically roots whose orders divide M/2, as obtained by the decomposition of the original factors; they are not arbitrary elements of the coefficient field.
