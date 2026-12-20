# Certifying exact non-six-colorability with rational near-unit graphs

*AI-assisted working manuscript, independently checked, not peer reviewed.*

AI-assisted working note. Not peer reviewed.

**Rational error certificate.** Let a finite explicitly non-six-colorable graph have a marked placement at rational planar sites. Put δ_e = ||p_u-p_v| - 1| for each edge. If all δ_e ≤ 1/2 and
$
  8 ∑_e √δ_e < 1 ,
$
then the Euclidean plane is not six-colorable, with no regularity hypothesis. The placement is not required to deform into an exact realization; nonedges are irrelevant. Conversely, if the plane is not six-colorable, such a rational certificate exists. No certificate meeting the condition is produced here. A non-six-colorable graph with approximate edge lengths alone is not a certificate.

For purely rational arithmetic, supply rational b_e ≥ 0 with | |p_u-p_v|² - 1 | ≤ b_e² and 8 ∑_e b_e < 1. Then δ_e ≤ b_e² since |r-1|=|r²-1|/(1+r). Verify the uncolorability independently (e.g. with a checked finite Boolean unsatisfiability proof). This numerical test applies to an arbitrary marked graph subject to the stated inequalities: it need not be induced, rigid, or previously known to be unit realizable.

**The multiscale constraint.** Let k be any positive integer for which the plane admits an ordinary proper k-coloring. Take any family of finite placed, edge-weighted graphs indexed by integers j ≥ 1 (missing indices allowed). Weights are nonnegative, normalized to sum one separately per graph. Suppose each marked length r at level j satisfies |r-1| ≤ 2^(-j). Let d_j be the minimum monochromatic weight of a k-labeling of this graph, or zero for missing levels. Then

   ∑_{j≥1} 2^(j/2) d_j ≤ [16/(1-1/√2)] (1-1/k).

The same inequality holds with each d_j independently replaced by the supremum over all admissible graphs at that level. In particular a non-k-colorable graph with m_j equally weighted edges at each level forces ∑ 2^(j/2)/m_j < ∞. For example, non-six-colorable witnesses with m_j = O(j 2^(j/2)) at every sufficiently large j would suffice to exclude ordinary six. The criterion is for the absolute Euclidean plane, not just for maps or closed unit-block covers; the stronger exponent under that additional block hypothesis is a different result. One finite partial sum above the bound already suffices.

**From an ordinary coloring to periodic tests.** Use the ordinary-to-weak measurable existence direction in OpenAI's September 2026 [transfer theorem](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transfer.tex). It supplies k measurable phases with zero monochromatic product-area-times-uniform-angle mass at radius one. Periodize their restriction to [0,L)²; choose representatives giving k genuine labels everywhere (null changes do not affect the following averages). Let P_L(r) denote the probability a uniform point of the resulting flat square torus and its displacement in a uniform direction of length r have the same label. Then P_L(1) → 0, since except on the strip within one of the square boundary we use exactly the original coloring; that strip has area fraction at most 4/L for L>2. This uses a single sequence of periodic colorings for every finite set of levels; the periodized coloring need not itself be proper at distance one.

Write f_a for the torus color indicators and ξ for frequencies in (2π/L)ℤ², with normalized Fourier coefficients. Parseval and the angular integral give

   P_L(r) = ∑_ξ A_ξ J_0(r|ξ|),   A_ξ=∑_a |f̂_a(ξ)|² ≥ 0,   ∑ A_ξ=1,    A_0 ≥ 1/k.

Indeed the angular average of exp(irξ·u) is J_0; absolute summability justifies averaging. A random rotation of the *whole* finite placement followed by a uniform torus translation induces an actual k-labeling on its vertices. Thus d_j ≤ ∑_e w_e P_L(r_e). No independence of different edges is used. This works for placements of any diameter regardless of L and for different length distributions at every j.

**Elementary bounds.** For t>0, |J_0(t)| and |J_0'(t)| are each at most 3/√t. For t≤1 this follows from the integral representation and its derivative. For t>1 integrate h(θ)exp(it cos θ) over [0,π] and divide by π, with h=1 or cos θ (a factor i in the derivative). Omit arcs of total length 2a where a=t^(-1/2). On [a,π-a] integration by parts with derivative -it sin θ bounds the absolute integral by 4/(t sin a): boundary contributions ≤2/sin a and variation of h/sin θ ≤2/sin a, divided by t. Use sin a≥2a/π. The resulting constant 2+2/π is below 3. For |r-1|≤δ≤1/2, the oscillatory bound and the derivative bound give

   |J_0(rt)-J_0(t)| ≤ 8 min(δ√t,1/√t) ≤ 8√δ.             (1)

The t=0 difference vanishes. For the rational error certificate, uniform weights or linearity of expectation give 1 ≤ ∑_e P_L(r_e) ≤ m P_L(1) + 8 ∑_e √δ_e under hypothetical proper six-colorability. Let L grow to contradict strict inequality. Conversely, by the de Bruijn–Erdős compactness theorem non-six-colorability has a finite graph witness on actual unit sites; rational approximations to all its distinct sites preserve distinctness and can make every edge error arbitrarily small. Use the same abstract adjacency. A finite exhaustive certificate of graph non-six-colorability exists independently of how expensive its search might be.

For the multiscale assertion put δ=2^(-j) into (1). At fixed t>0 the sum over j of 2^(j/2) min(2^(-j)√t,1/√t) is at most 2/(1-1/√2): on either side of 2^j=t bound the geometric tail by a first term at most 1 and ratio 1/√2. Multiply by 8, use total nonzero spectral mass ≤ 1-1/k, and apply the graph inequalities. For each finite J this gives the stated constant plus P_L(1) ∑_{j=1}^J 2^(j/2); let L tend to infinity *first*, then J tend to infinity. To take suprema, choose a near-extremal graph at each of finitely many levels and let the approximation error vanish.

**Attribution and limits.** Near-unit finite graphs have an established literature; see [Finite epsilon-unit distance graphs](https://jacodesmath.com/index.php/jacodesmath/article/view/159). Random placements and monochromatic graph defects are standard; see [A probabilistic Hadwiger–Nelson problem](https://people.csail.mit.edu/bthom/hadwiger.pdf). The positive radial Fourier/Bessel decomposition belongs to the established [distance-avoiding-set linear-programming framework](https://ems.press/journals/jems/articles/1944). We use these tools and the cited ordinary-to-weak existence transfer to obtain a quantitative rational near-unit criterion and a summable dyadic obstruction budget; no priority is claimed for near-unit graph searches, random placements, Fourier averaging, or qualitative compactness. None of the displayed bounds proves which of six and seven is the plane's chromatic number.
Companion: [the signed spectral criterion](near-unit-signed-spectrum.md).
