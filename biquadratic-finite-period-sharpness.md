# Sharp degree threshold and positive-defect form of the finite additive-period obstruction

Companion to the degree-four all-period barrier. The local place and finite-ring notation is that of its proof. Both conclusions concern additive finite-period readouts, not arbitrary colorings.

**Degree four is the first possible failure at three or more colors.** In every number field K⊂C of degree at most three the full circle group U(K) admits a finite additive-period three-coloring, with no index loss. In fact U(K)={±1} in every field of odd degree: if z is a nonreal element of U(K), its conjugate is its inverse, so Q(z) is stable under conjugation and the fixed field has index two. Its even degree cannot divide the odd degree of K. A real field of any degree also has only ±1; parity colors their integer span. This leaves the imaginary quadratic fields in degrees at most three. Every such field has a ramified rational prime (its quadratic discriminant has absolute value greater than one). At that prime its valuation is conjugation-stable and conjugation is the identity on the residue. The norm relation forces every u∈U(K) to be a local unit and to reduce to ±1. The integer span thus maps additively to the prime residue field; its reduced shifts lie in {±1}. A cyclic p-gon takes at most three colors, also at most two when p=2. These are finite additive-period colorings. For k=3 the upper bound cannot everywhere be reduced to two even for ordinary colorings, by the unit equilateral triangle of Q(√−3).

More generally all circle elements of a number field lie in L=K∩conj(K), since conj(u)=u^(−1). If conjugation is nontrivial on L and some finite place of its fixed field ramifies in L, at its unique extension every unit-circle shift again reduces to ±1. The additive residue graph with these reduced displacements is a disjoint union of p-cycles (single edges for p=2); it has a finite readout with at most three colors even for the full group. The nonreal fields in the barrier have no such place.

**Uniform positive defect.** Fix k,M and the degree-four K of the barrier using P≥24M³(k−1)⁴. Let H have index m≤M and R=span_Z(H). For any coloring of R with at most k colors constant on cosets of a finite-index additive subgroup Λ, there exists h∈H such that
    Pr_{x∈R/Λ}[c(x)=c(x+h)] ≥ 1/k−(1−1/k)(24M³/P)^(1/4).
For a strictly positive displayed right-hand side take P>24M³(k−1)⁴. Taking P large at fixed k,M approaches the independent-color baseline 1/k. This statement does not refer to Euclidean angular measure. Its probability is uniform on the finite additive state space of the given coloring.

To prove it let n annihilate R/Λ, discarding the small rational primes as before; if n=1 the claim is immediate. Let B₀,B,N,C,G and the finite product S=∏_v S_v⊂C/NC be as in the barrier. For each s∈S choose one h_s∈G lifting it; positive and negative lifts need not be paired. The image V of B in C/NC is a subgroup, with surjections
    V → B/nB ≅ B₀/nB₀ → W,
where W⊂R/Λ is the image of B₀. All these maps are additive, and the image of s in W is h_s mod Λ. The spectral proof of the barrier bounds the absolute value of every nonconstant eigenvalue on C/NC by L≤(24M³/P)^(1/4): the other local estimate 4m/q is bounded by (24M³/P)^(1/4) since q>P≥24M³. For each additive coset t+W in R/Λ, pull the coloring on t+W back by the displayed surjection from V and extend it by copies to all cosets of V in C/NC. The Fourier indicator inequality now gives at least 1/k−L(1−1/k) monochromatic conflict averaged over uniform x∈t+W and uniform s∈S, with the shift h_s. Using the symmetrized Fourier operator gives exactly this same average since for any fixed shift the uniform-x equality probability agrees with that for its negative. The distribution s↦h_s is the same for all cosets; average over the cosets and then pick a single h_s with at least the resulting mean. No properness assumption is needed.

See the [main periodic obstruction](biquadratic-finite-period-barrier.md).

---

AI-assisted research, independently rechecked by a separate AI agent; not peer reviewed. See the [project index](README.md).
