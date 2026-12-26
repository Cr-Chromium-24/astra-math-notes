# A sharp regularity-dependent near-forbidden-distance bound and finite obstruction test

*Working manuscript. Independently checked by two reviewers; not externally peer reviewed.*

Frozen December 26, 2026. This is a quantitative restriction on weak measurable colorings with finite-perimeter or fractional Sobolev color classes, not an unrestricted six-colorability result. It extends neither the already published probabilistic compactness equality nor the fixed-grid energy approximation by repeating their arguments; those provide unconditional O(sqrt(t)) radial continuity, whereas the present estimates exploit a genuine regularity assumption and a zero forbidden-distance energy.

## 1. Statement

Let A⊂R² be bounded measurable with characteristic function f, finite Lebesgue measure, and zero unit-distance overlap for planar Lebesgue measure times normalized angular measure (weak independence): ∫ f(x)f(x+u) dx=0 for almost every u on the unit circle S¹. Let σ be normalized arc measure, and define the unnormalized radial covariogram
    C_A(r)=∫_{R²}∫_{S¹} f(x)f(x+ru) dσ(u) dx.
If f has finite perimeter P=|Df|(R²), then for 0<t≤1/2,
    C_A(1+t)+C_A(1−t) ≤ 768 P t^{3/2}.                   (1)

The exponent 3/2 is sharp across bounded BV weak-independent sets. A disk of diameter one has C_A(1−t) asymptotic to a nonzero multiple of t^{3/2}. No bound on curvature, connectedness, or topology of A is assumed. The constant is deliberately elementary, not optimized.

More generally, use the Plancherel normalization below to denote
    M_s(f)=∫ |ξ|^{2s} dν_f(ξ).
For 0≤s<3/4 and M_s(f)<∞ (in particular f∈H^s), the left side of (1) is at most
    14 M_s(f) t^{1/2+2s},                              (2)
and is in fact o(t^{1/2+2s}) for each fixed f. Critical H^{1/4} thus gives o(t), not only O(t).

These extend locally: for any weak proper k-coloring of the plane whose hue indicators belong to BV_loc (or H^s_loc), in every fixed bounded spatial window, the unnormalized radial coincidence energy at 1±t has the same exponent with a finite enclosing-domain perimeter (or localized Sobolev moment). In particular no periodicity is needed.

A finite obstruction test follows. Fix D<∞; let G_n be any finite weighted graphs placed on distinct points inside B(0,D), with all marked edge lengths ℓ_{n,e} in [1−t_n,1+t_n], t_n→0, and weights w_{n,e}≥0 summing to 1. They need not be genuine unit graphs. Let b_k(G_n) be the minimum normalized monochromatic weight over all k-labelings of their vertices. If
    b_k(G_n) / (Σ_e w_{n,e}|ℓ_{n,e}−1|^{3/2}) →∞
or is unbounded along a subsequence with positive denominator, there is NO locally finite-perimeter weak proper k-coloring of the plane. A positive b_k with denominator zero is already a genuine ordinary obstruction: all positive-weight marked edges have exact unit length. The Sobolev exponent from (2) gives analogous necessary bounds; at s=1/4 even a positive upper limit of the ratio with Σw|ℓ−1| suffices to exclude H^{1/4}_loc weak colorings.

This is a finite-approximate-graph test of regular solutions. No tested sequence is claimed to meet it for k=6 at present; in particular ordinary six-colorability does not imply BV_loc or positive fractional Sobolev regularity.

## 2. Fourier proof of the uniform exponent

Use Fourier phase exp(−i ξ·x), with the Plancherel normalization chosen so ∫|f|² dx=∫dν_f, where dν_f=(2π)^{−2}|hat f(ξ)|² dξ for the unnormalized transform. The Bessel multiplier of σ at frequency length λ=|ξ| is
    J0(λ)=(2π)^{−1}∫_0^{2π} exp(−i λ cos θ) dθ.
Thus C_A(r)=∫ J0(rλ) dν_f. All these functions are continuous in r by dominated convergence (or L² translation continuity). The weak hypothesis implies C_A(1)=0. For any fixed u, the local/global unit product integral is also continuous in u via translations in L²/L¹ over bounded domains. Therefore weak independence implies zero equal-color overlap at every fixed unit direction, as needed below.

We record the elementary uniform estimates for s>0:
    |J0(s)| ≤ min(1,3/√s),    |J0''(s)| ≤ min(1,4/√s).  (3)
The first bound is the one already used in weighted-grid-energy-cert.md. Here is an independent proof including the second. For s≥1 let δ=s^{−1/2}≤1. Remove arcs of total length 4δ around the two stationary points 0 and π. On either remaining semicircle interval, integrate by parts using (exp(−is cos θ))'=is sinθ exp(−is cosθ). For amplitude 1, the two endpoint terms together are ≤2/(s sinδ) and the derivative integral ≤2/(s sinδ), giving ≤4/(s sinδ) per interval. For amplitude cos²θ (J0'' up to sign) the same endpoint and derivative-of-cosecant terms hold, and derivative of amplitude contributes at most (1/s)∫2|cosθ| dθ≤4/s on each interval. Since sinδ≥2δ/π, the normalized total is at most (2/π+2)/√s<3/√s for amplitude 1, or (2+6/π)/√s<4/√s for amplitude cos². For s<1 the absolute integral is ≤1 in both cases; differentiation under the bounded smooth integrand is valid.

Let 0<t≤1/2. For λ>0 put
    Δ_t(λ)=J0((1+t)λ)+J0((1−t)λ)−2J0(λ).
By the triangular-kernel expression for a centered second difference and (3), throughout r∈[1−t,1+t] we have |∂²_r J0(rλ)|≤4√2 λ^{3/2}<6 λ^{3/2}. Thus |Δ_t|≤6 t² λ^{3/2}. Also the direct triangle bound using r≥1/2 gives |Δ_t|≤(9+3√2)λ^{−1/2}<14 λ^{−1/2}. At λ=0 the difference is zero. Because C_A(1)=0 we get
    0≤C_A(1+t)+C_A(1−t)
      =∫ Δ_t(|ξ|) dν_f
      ≤∫ min(6 t² λ^{3/2},14 λ^{−1/2}) dν_f.           (4)

BV provides a frequency tail, not assumed pointwise frequency decay. For any ρ>0, use the usual directional translation estimate
    ||f(·+ρu)−f||_1 ≤ ρ ∫ |u·n_A| d|Df|,
valid by BV slicing or approximation; since f is binary, the L² difference squared equals its L¹ norm. Average directions, use ∫|u·n_A| dσ=2/π and Plancherel, to obtain
    ∫ (1−J0(ρλ)) dν_f ≤ ρ P/π .
Choose ρ=36/R for R>0; for λ≥R, (3) gives |J0(ρλ)|≤1/2. Consequently
    ν_f{λ≥R} ≤ 72P/(π R) < 24P/R.                     (5)
All normalizations here are unnormalized area, hence P not divided by area.

Take R=1/t. Layer cake using (5) yields
    ∫_{λ≤R} λ^{3/2} dν_f ≤ ∫_0^R (3/2)r^{1/2}ν_f{λ≥r} dr ≤72 P √R,
while
    ∫_{λ>R} λ^{−1/2} dν_f ≤ R^{−1/2} ν_f{λ>R} ≤24 P R^{−3/2}.
Substituting both in (4) proves (1): 6·72+14·24=768.

For (2), set x=tλ. The right multiplier in (4) is
    t^{1/2+2s} λ^{2s} min(6 x^{3/2−2s},14 x^{−1/2−2s}).
If x≤1 the first term is ≤6; if x≥1 the second is ≤14. For fixed λ>0 the normalized min tends to zero when s<3/4. Domination by 14 λ^{2s} and the finite moment gives (2) and its little-o. No atom at λ=0 is an issue since Δ_t(0)=0.

Sharpness for BV exponent: take A the open disk radius1/2, strictly unit-independent. With center separation 1−t, midpoint lens coordinates give
    C_A(1−t)=4∫_0^{t/2} √(s−s²) ds ~ (8/3)(t/2)^{3/2}.
Its perimeter π is fixed. Thus no universal o(t^{3/2}) assertion holds for bounded BV unit-independent sets; the model-independent classical Lipschitz covariogram estimate alone would miss this sharp exponent.

## 3. Additional geometric boundary-pair estimate

Here is a different bound retaining the actual reduced boundary geometry. For bounded A as above, J=∂*A has H¹(J)=P, is countably rectifiable, and has measure-theoretic normal n_A at H¹-a.e point. For all 0<t≤1/2,
    C_A(1+t)+C_A(1−t)
     ≤ t/[2π(1−t)] × (H¹|J ⊗ H¹|J){(a,b): ||a−b|−1|≤t}.   (6)
The right side is a geometry-sensitive bound; the right side divided by t tends to zero in general. It need not improve the universal 3/2 estimate for every BV set.

Fix a direction u. For almost every x the four binary values a=f(x), b=f(x+t u), c=f(x+u), d=f(x+(1+t)u) satisfy ac=bd=0 by exact unit overlap absence (for fixed u). Hence
    (a−b)(d−c)=ad+bc≥0.
Integrate over the plane: the first product on RHS contributes the (1+t) overlap; shifting x by t u in the second gives the (1−t) overlap.

Use BV slicing of the indicator along lines parallel to u, indexed by s∈u^perp. For almost every slice its binary representative is piecewise constant with finitely many jumps (bounded A, finite global perimeter). Its jumps are exactly transverse points of J on that line, up to the usual slice-null exceptions; in particular every jump is a point of J for almost every line. If (a−b)(d−c)>0 on a slice, there is a jump in [x,x+t u] and another in [x+u,x+(1+t)u]. Their difference is along u and of length in [1−t,1+t]. For any first jump p with a possible such second jump, x ranges over an interval of length at most t. Thus the total integral on the slice is at most t times the number of first jumps p that have a second jump at that oriented separation. It is enough to count all p∈J∩line having some q=p+r u in J for r∈[1−t,1+t].

Integrate transverse s via the rectifiable area formula for projection onto u^perp: its tangential Jacobian on J is |u·n_A(p)|≤1. Therefore for each u the integrated product is at most
    t ∫_J |u·n_A(p)| 1{∃r∈[1−t,1+t]:p+r u∈J} dH¹(p).
The existential set is at least universally measurable (projection of a Borel subset of standard Borel spaces); complete the finite product measure for Fubini. For fixed p, the set of u admitted is the radial projection of J∩{1−t≤|q−p|≤1+t} onto S¹. This projection has Lipschitz constant ≤1/(1−t) on its domain, as
    |v−w|²=(|v|−|w|)²+|v||w| |v/|v|−w/|w||².
Its arc length is thus ≤(1−t)^{−1} H¹(J∩annulus). Averaging u by σ=H¹/(2π) and using |u·n|≤1 proves (6).

For distinct p,p' their unit circles intersect in at most two points, so the positive-H¹ intersections with J are pairwise almost disjoint in a finite measure space. At most countably many p can have H¹(J∩S(p))>0. Since H¹ has no atoms, the J×J exact unit-pair mass is zero by Fubini. Decreasing annuli then have pair mass→0 by finite measure continuity. This also directly proves o(t), without spectral analysis. For polygonal finite boundary the pair shell may be bounded O(sqrt(t)) by elementary segment geometry, in accord with the uniform exponent. No claim arbitrary closure boundaries have finite H¹ or that they represent actual hue membership.

## 4. Finite graph consequence without global perimeter or periodicity

Let c be a weak proper k-coloring, so each hue has zero angular-times-planar unit overlap. Assume every hue indicator f_i belongs to BV_loc. For a fixed D and a finite graph contained in B(0,D), choose B=B(0,D+3) and F_i = 1_{A_i∩B}. These are bounded BV with finite perimeter: choose enclosing smooth ball and apply BV product estimate or finite-perimeter intersection inequality, giving P(F_i)≤ P(A_i; a slightly larger ball)+P(B). Each is a subset of its original hue and has zero angular-times-planar unit overlap. If using local H^s instead, use a nonnegative smooth compactly supported cutoff equal to1 on B(0,D+2); H^s functions localize by multiplication. The cutoff fields may not be binary, but (2) only uses nonnegativity, Fourier and zero energy, all preserved. BV theorem uses hard indicator cutoff.

Independently sample a translation X uniformly on B(0,1) and angle θ uniformly. Apply X+R_θ to the given graph, all its vertices now in B(0,D+1). For any realized coloring, the weighted monochromatic graph cost is at least b_k(G). For each edge p,q of length ℓ, condition on θ and change translation variable to x=X+R_θ p; the integration region B(R_θ p,1) lies within the cutoff ball. Its integrand is Σ_i F_i(x) F_i(x+ℓ u) with u=R_θ(q−p)/ℓ, since both endpoints belong to the ball on all such placements. Nonnegativity bounds this by the full-plane integral. Averaging θ (hence uniform u) and dividing by the translation area π yields
    b_k(G) ≤ π^{−1} Σ_e w_e Σ_i C_{F_i}(ℓ_e).
Apply (1), or (2), to bound each term, with |ℓ−1|≤1/2. In the BV case:
    b_k(G) ≤ (768/π)(Σ_i P(F_i)) Σ_e w_e |ℓ_e−1|^{3/2}.  (7)
At ℓ=1 the term is zero. This yields the announced finite test for all graphs of bounded diameter in a fixed disk, even nonperiodic original colorings; no dependence of the enclosing perimeter on n. In the Sobolev case replace 768P by 14M_s and use exponent 1/2+2s; the little-o is uniform for sufficiently small t by its definition, hence the stronger positive-limsup ratio test. Graphs at varying scales/diameters with no common enclosing ball need not obey a uniform constant without additional hypotheses.

## 5. Provenance
- Classical BV translations, reduced boundary, and slicing: Ambrosio, Fusco, Pallara, Functions of Bounded Variation and Free Discontinuity Problems (Oxford 2000), Ch.3 (especially §3.11 for slicing, §3.5 reduced boundary); https://doi.org/10.1093/oso/9780198502456.003.0003.
- Bruno Galerne, Computation of the perimeter of measurable sets via their covariogram: applications to random sets (2011), https://www.ias-iss.org/ojs/IAS/article/view/22. Classical Lipschitz covariogram and derivatives at zero explain why BV gives O(t) estimates; the present positive-radius zero uses centered second difference and circle multiplier to obtain a higher power.
- The previous weighted-grid-energy-cert.md uses the same elementary J0 bound and O(sqrt(h)) universal grid error, but does not impose finite-perimeter regularity or derive the sharp forbidden-radius exponent 3/2. Probabilistic-compactness-equalities.md already proves full ordinary/finite dual at unit error; this is not a reproof. Davies's radial constraints and OpenAI weak transfer remain essential background, not newly claimed.
- Targeted primary searches on BV chromatic plane, radial covariogram positive-radius derivatives and geometric covariogram literature did not locate the exact bound (1), boundary-pair version (6), or finite approximation obstruction (7). This is not a comprehensive priority claim. All classical analytic inputs are standard.
- Scope: no actual seven-chromatic graph, no established finite graph sequence meeting (7)'s exclusion criterion for k=6, and no proof every ordinary/weak measurable coloring has any positive Sobolev regularity. The result supplies a concrete regularity-sensitive finite test and a sharp analytic constraint, not a full plane conclusion.
