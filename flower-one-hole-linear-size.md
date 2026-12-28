# A single prescribed hole of radius 28Δ suffices in the flexed six-coloured flower

Research note, 27 December 2026. Depends on the one-hole finite-map construction and its clipping stability proof. This is not a statement about the fixed-placement chiral three-hole patches. Use exactly the **same** perturbed cells, old owner convention and parameter t>0, R(t)=√(R₀²+t), Δ=R(t)−R₀, P=P₀(t) and p*=(r,0). The cell map and owners are defined on the whole disk; it is the restriction to the asserted domain that is proper. No explicit upper threshold on Δ is asserted.

**Theorem.** For all sufficiently small Δ>0 one proper six-colouring covers D_(R₀+Δ) outside the single open ball B(p*,28Δ). In fact the only points that need to be left uncoloured are points of that open ball whose continued original owner is E₀. Thus the moving P vertex itself remains coloured V₀.

## 1. Which uncut cell bounds could fail?

For a full, untrimmed same-hue cell pair, the stability tests in the qualitative one-hole note apply with no clipping features unless the broken P₀T₀ endpoint or the altered centre for the arc q₁T₀ is relevant. The exact full old inventory detects these in **only** E₀/E₀ (maximum), and E₄/G₀ in either order (minimum). These are the only same-hue tests with P₀ versus the unit arc q₁T₀; they are likewise the only tests with endpoint pair P₀,T₀. In the other tests the membership–compactness and owner arguments of the main note apply with no clipping whatsoever; the red central exceptions are its §2. Thus possible incompatible actual pairs group into these two types only. Moreover, for both types, any sequence of incompatible original-owner pairs at t↓0 must have an endpoint tending to P₀(0), after a subsequence: otherwise choose a small *fixed* hole radius avoiding both limits, and apply the main note's stability for this very same moving family at all sufficiently small t. This is legitimate since the moving map is independent of the generic proof-only auxiliary triangle. For the first type, the other endpoint must approach the old q₁T₀ arc (its two ends allowed), because this is the entire old equality set for P₀ versus E₀. For the second type the P₀ endpoint lies in E₄ and the other endpoint must approach the same arc in G₀. These latter inventories follow from the original exact endpoint and anchor lists.

## 2. Full one-point versus cell estimates at the moved P

For small t, let Z denote the virtual centre of the radius-one arc q₁T₀. Define ℓ(t)=|T₀(t)−P(t)|, known to exceed 1. Then
 max_{y\in E_0(t)} |y-P|=\ell(t),\qquad
 min_{y\in G_0(t)} |y-P|=1.
Here both are closed cells, not just their coloured interiors.

First, |q₁−P|=1=|q₁−Z|, but |T₀−P|>1=|T₀−Z|, so Z≠P. The unit direction of the line Z−P tends, up to its sign, to the perpendicular to the old q₁−P, by subtracting the equal squared distances to q₁. The latter vector has direction 72°. The old arc's Z-relative directions run from 54° to 72°. Thus the line Z−P is not parallel to any of these directions even allowing either orientation for all small t. On the continued arc, the function |y−P|²=1+2(Z−P)·(y−Z)+|Z−P|² is therefore strictly monotone and ranges from 1 to ℓ(t)².

For the neighbouring edges not on this arc, the necessary extrema at its ends do not move into an adjacent edge: at q₁ the outgoing E₀ side towards P₁ has strictly negative dot with q₁−P; the G₀ side towards s₁ has strictly positive dot. At T₀ the E₀ arc towards Q₀ about P₁ has strictly negative dot with T₀−P; the G₀ side towards W₀ has strictly positive dot. The companion exact check verifies these four signs. By C¹ convergence they persist in fixed small endpoint neighbourhoods. The only old extrema at level one for these one-point tests are on the stated arc, so the remaining compact parts of the corresponding cell boundaries have fixed gaps. The maximum over E₀ occurs on its boundary; P lies outside G₀ so its minimum also occurs on its boundary. This proves both stated bounds.

## 3. Uniform directional estimates at the one potential bad pair

At the old P the two directions delimiting E₀ are α=arg(Q₀−P) and 108°, with α>36° (and α<54°, directly from the coordinates). The E₄ cone is its reflection with angles −108° to −α. For the old opposing arc use θ∈[54°,72°]. The unit projection of E₀ directions onto a unit vector of angle θ is uniformly strictly greater than 29/50: the angular difference is at most 54°, and cos54°=sin36°>29/50. The projection of E₄ directions on these vectors is uniformly strictly **negative**, because the unsigned angle ranges between 54°+α>90° and 180°. These are the actual interior cones at P (nonreflex from the referenced cell geometry); the derivative checks at the two ends of each angle interval can also be read directly from the companion program.

Consequently, for p∈E₀(t) approaching P and y approaching the old q₁T₀ arc, the derivative of the distance from y along the straight segment from P to p is at most −29/50 per unit length. This assertion also holds as a uniform inequality for small t and sufficiently small fixed neighbourhoods, because all old inequalities are strict on compact sets of directions, the curved boundaries have uniformly continuous tangents, and changing an endpoint by a distance tending to zero changes the direction to the opposite arc uniformly little. Points *on* the bounding rays are allowed. The segment used to differentiate distance need not belong to E₀. Therefore
 |y-p|\le\ell(t)-(29/50)|p-P|.
For p∈E₄(t) in the same neighbourhood, the derivative has the opposite strict sign, giving |y−p|>|y−P|≥1 whenever p≠P. If p=P, its old owner V₀ is not the tested hue E₄/G₀, so no actual equal-colour violation involves it. Thus the far pair never causes an actual conflict for small t, and only E₀ points sufficiently close to P can still need removal. The qualitative fixed-hole argument of §1 excludes the rest without imposing a nonuniform lower bound over varying neighbourhoods.

## 4. Finite derivative bounds and the factor 28

Along the IFT flex, P_y(t)=0 and
 |P'_x(0)|<1/40,\qquad 0<\ell'(0)<15/4.
These are rigorous bounds on derivatives in the squared-radius parameter t, not numerical guesses. The companion standalone exact script regenerates the forty-row linear derivative system: for retained bar endpoints a,b use (a−b)·(v_a−v_b)=0; for each exterior point a use a·v_a=1/2; replace the P₀T₀ row by the gauge v_(P₀),y=0. The system is invertible by the finite-flex prerequisite. All entries have outward rational interval enclosures from the original eight-dimensional real radical arithmetic. A 40×40 Gauss–Jordan reduction with sign-verified pivots and outward integer division at every add/product/quotient encloses v_(P₀),x and (T₀−P₀)·(v_T−v_P)=ℓ'(0); the final intervals verify the two displayed strict inequalities. Independent exact elimination gives P′ₓ(0)=cos18°(5√5−11)/9 and ℓ′(0)=5√5/3. Approximations solely for scale are 0.01905705 and 3.72677997. The tenable inequalities for small positive t then read |P(t)−p*|<t/40, ℓ(t)<1+(15/4)t.

Since 2R₀<17/4, for small Δ one has t/Δ=2R₀+Δ<17/4. If |p−p*|≥28Δ, then
 (29/50)|p-P| \ge (29/50)(28Δ-|P-p*|)
 > (29/50)(112/17-1/40)t > (15/4)t .
For E₀'s sole possible bad pairs this makes |y−p|<1 by §3. All other colours (and old owners other than E₀ in the hole) have already been accounted for. The requested open-ball boundary remains included. This theorem does not settle whether the remaining one-sided E₀ region admits other colours; in particular it does not give an unpunctured larger disk.

**Credits and verification.** See the [underlying qualitative construction](flower-one-prescribed-hole.md), the [author’s exact verifier](verify-flower-one-hole-linear.js) and the [independent verifier](verify-flower-one-hole-linear-independent.js). The original disk is due to Gibbs and Parts (Polymath16, 2018). This refinement was developed with GPT‑6.2 Astra and checked in two independent internal mathematical reviews; it has not been peer reviewed.
