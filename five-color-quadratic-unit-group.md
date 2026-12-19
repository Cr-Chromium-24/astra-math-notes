# An optimal five-coloring for a full quadratic-field rotation group and a de Grey anchor

Let F=Q(√7), and write U(F)={a+ib:a,b∈F, a²+b²=1}. Let D be the 67 unoriented axes of the original pinned 1,581-point de Grey graph in the orientation of verify_degrey_direction_closure.py. There exists a single five-coloring of the entire vertex plane proper simultaneously for:

1. every unit displacement in U(F), including qα^n for every rational unit q∈U(Q) and every n∈Z, where α=(1+3i√7)/8;
2. every displacement i^k h d for d∈D, k∈Z, and h in the kernel H of reduction modulo 7⁴ on U(F) at the ramified place over 7.

H has finite index in the *entire* group U(F), in particular H∩U(Q) has finite index in U(Q); it is dense in the usual unit circle. This covers all translates of the fixed de Grey configuration, so five is optimal for this restricted family by de Grey's lower bound. This does not say every rotation of D is covered: arbitrary h∈U(F) or even h∈U(Q) is guaranteed for the first menu, not as a multiplier of each d in the second. Contrast the previous 11-adic six-coloring, which covers every rational rotation of D and most α-cosets of a different number-field group. The previous five-color dyadic result only handled all α powers at fixed quarter-turns, with other rational products restricted. No conclusion for all unit displacements of the Euclidean plane, and no regularity of this coloring.

**Readout.** Let E=Q(√3,√5,√7,√11), and label its squarefree real basis monomials by subset bits of 3,5,7,11. Write J=(0,1,2,3,8,9,10,11) for the masks not containing the √7 bit. For j∈J multiply its basis monomial by i exactly when j∈{1,3,8,10}, calling the result e_j. Every z∈E(i) has a unique decomposition
    z=Σ_{j∈J} e_j(A_j+√7 B_j),     A_j,B_j∈Q(i).
The sixteen e_j,√7 e_j form a Q(i)-basis by multiquadratic independence. On the rational complex coefficients use Re,Im in basis 1,i. Define
    u=(7,18,43,34,6,11,2,27),     v=(686,754,412,148,202,1166,137,1303),
    L(z)=ψ₇(768 Σ_j [u_j Re(A_j)/49 + v_j Im(A_j)/2401]).
Here ψ₇(t) is the additive circle character of Q₇ with kernel Z₇: if 7^m t∈Z₇ take its residue k mod 7^m and read k/7^m mod1. Color z by which of five consecutive half-open arcs of equal length contains L(z). Extend the rule to the whole complex plane by translation on each additive coset of E(i), choosing any one origin per coset. For any listed step the vertices remain in the same coset, and a circular phase shift at distance ≥1/5 separates colors at all starting points.

**Full quadratic-field group.** Write O=Z₇[√7], the valuation ring at the ramified quadratic place Q₇(√7); it has residue F₇. Indeed a+b√7 has nonnegative valuation precisely when a,b∈Z₇: the valuations of its two parts have different parity in uniformizer units. For h=x+iy∈U(F) both x,y are integral in O. Otherwise dividing through by the common minimal uniformizer power gives a nontrivial zero of x²+y² in F₇, impossible since −1 is a nonsquare. Write x=x₀+x₁√7,y=y₀+y₁√7, then x_s,y_s∈Z₇ and x₀²+y₀²≡1 mod7. Only slot zero occurs and
    L(h)=ψ₇(768(x₀+2y₀)/7).
To see its circle distance is ≥2/7, use the F₇ vector (768(x₀+2y₀),768(2x₀−y₀)); its quadrance is 5·768²≡6. Neither 6 nor 5 is a square modulo 7, so its first coordinate cannot be 0 or ±1. In particular α is a literal norm-one element of F(i), with no restriction on exponent or rational multiplier.

**Anchor and rotation check.** In the pinned axes, the selected coefficient A_j is always real and equal to t_j/768, where t_j is the sum of the real and imaginary raw numerators at j (at most one is nonzero; e_j absorbed its i when necessary). The real and imaginary coordinates of B_j are also 7-integral because the raw denominator 768 is a 7-unit. For d the numerator of the circle phase is u·t mod49, and for id it is v·t mod2401. The minimum circular numerator is respectively 10 and 483, attained on six and two axes. Thus 5·10>49 and 5·483>2401, with no reliance on floating point or an endpoint convention. Negatives are automatically safe. Reproducer below.

For h∈H write h=h₀+√7 h₁ with h₀−1,h₁∈7⁴Z₇[i]. This is the kernel of multiplicative reduction U(F)→(O[i]/7⁴O[i])× since h,h⁻¹ are integral. It has finite index by finiteness of the target. For any d or quarter turn of d, the scalar projection of h d at slot j differs from its old value A_j by
    (h₀−1)A_j+7h₁B_j∈7⁴Z₇[i].
Consequently L(hd)=L(d) at all these orientations. Since the rational rotation (3+4i)/5 has infinite order (the only roots of unity in Q(i) are ±1,±i), some positive power in H still generates a dense subgroup of the usual circle. Density is not positive angular tolerance.

**Pinned replay.** Run the [standalone supplement](verify_quadratic_unit_anchor.py) with the [existing coordinate extractor](verify_degrey_direction_closure.py) and its pinned source. This verifies the upper-bound finite data, not the independently established de Grey lower bound.


For comparison, [Fischer](https://doi.org/10.1016/0012-365X(90)90324-B) already obtained a three-color upper bound for the quadratic field by itself. Here the same coloring also incorporates the prescribed rotated copies of [de Grey’s graph](https://arxiv.org/abs/1804.02385).

---
Developed with GPT-6.2 Astra Ultra, independently checked, and not peer reviewed. A scoped result toward the [Hadwiger–Nelson problem](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026), not a resolution of six versus seven.
