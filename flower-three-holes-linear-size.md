# Three prescribed holes of radius 4096Δ suffice in a disk enlarged by Δ

Research note, 27 December 2026. This is a new quantitative supplement to the independently verified **qualitative** asymmetric three-hole construction. Let D_s, R₀, the five vertices P_i, the closed old hue supports K_h, the ten caps U_i,L_i and the nineteen changed centres be as in that construction. In particular three and only three prescribed open balls are deleted; the entire added annulus is coloured.

**Proposition.** For every sufficiently small Δ>0 there is a single proper six-colouring of
D_{R₀+Δ}\setminus\left(B(P₀,4096Δ)\cup B(P₃,4096Δ)\cup B(P₄,4096Δ)\right).
The threshold is unspecified. The constant is a conservative upper bound, not an optimal slope. It is **not** the 16 from the five-hole construction. The two new protected centres P₁,P₂ and full original neighbourhoods of them retain the old colouring.

## Uniform first-order contact bounds

At finitely many old same-hue contacts z,p (modified centre, old support point), the exact contact inventory from the qualitative theorem identifies an incident cell where |z−p|=1 is a maximum. If its two outgoing tangent rays have unit directions v with (z−p)·v>μ>0, then for y in that cell sufficiently close to p,
1-|z-y|\ge μ|y-p|.
Indeed all limiting inward directions lie in the smaller angular sector of the two tangents, since the larger would contradict the maximum distance. The minimum projection across that sector is at one of its ends. The Taylor remainder of distance is quadratic. At all old points outside fixed neighbourhoods of the finite contacts there is a fixed positive gap, by compactness. At the protected P₁/P₂ the old sign-split argument applies instead of discarding any open neighbourhood from the resulting colouring. Its one-sided estimates are uniform whenever the new point tends to its T centre, without reference to any relative scale. Because the designated neighbourhoods are internal to the old disk, they will never contain an exterior projection.

The following rational constants work; everything follows by rotations and, where appropriate, reflection.

* 11/20 for a solid or split T with hue E at a deleted P; 11/20 for a nonred cap with its incident F/G hue at T. These are smaller than the previously certified corner lower bound sin36°. At P₀ one outgoing vector points on the central arc toward P₁ and the other to Q₀⁺. At T₀ for U₀ the two rays point toward Q₀⁺ along the F arc and toward W₀ on the straight segment. The partner P₁ corner is the reflection of P₀ within E₀.
* 3/10 for red U₀ against either old red extremum L₀,S₀⁻ in its O₀. At L the inward rays go straight to S⁻ and along the outer circle toward U, with respective directions S⁻−L and rot90(L). At S⁻ the rays point to L and along the P-centred circle towards S⁺, namely L−S⁻ and rot90(S⁻−P). Each unit projection onto U−L or U−S⁻, as appropriate, exceeds 3/10. In particular the smallest two projections equal sin18°, strictly greater than 3/10. The red lower case is its reflection.
* 51/100 for T₀ in the far split hue F₀ at its **nonprotected** old contact U₀ inside F₀. The inward rays at U point to S⁺ and towards W on the outer circle, with directions S⁺−U and rot90(U). Both normalized projections onto T−U exceed 51/100. The weaker projection is (cos18°/2+u sin18°)/R₀. The other same-hue contact is the protected P₁, which is handled by the exact split. Reflecting and rotating gives the same constant for T₂/G₂ near the red cap L₃.
* All chosen S targets have no old contact. New–new pairs of distinct centres sharing an allowable hue have a positive fixed gap, by the qualitative theorem; new balls have diameter <1. Other cells without equality have a positive fixed gap. No transversality is being imposed at a nonlisted equality.

The companion exact algebraic program verifies all ten representative projection inequalities with squared rational-radical arithmetic, checking the positivity of each projection before squaring.

## Six scales

Put e=4096Δ. Use precisely the palettes and two splits of the qualitative proof, with the following **full radii**, in multiples of Δ:

| type | centres | radius |
|---|---|---:|
| deleted open holes | P₀,P₃,P₄ | 4096 |
| solid junction and inner patches | T₃,T₄ and all five selected S[i] | 2048 |
| first nonred caps | L₀,U₃,L₄ | 1024 |
| first red caps | U₀,L₃,U₄ | 256 |
| two split junctions | T₀,T₂ | 128 |
| final nonred caps | L₁,U₂ | 64 |
| final red caps | U₁,L₂ | 16 |

If an original closure equality is at a deleted hole or at an earlier, disjoint-hue patch of full radius BΔ, then every retained old point outside this ball satisfies |y−p|≥BΔ. By the preceding estimates it has unit gap at least μ BΔ at centre z (or a fixed positive gap away from that contact). For all sufficiently small Δ this clears the full radius bΔ of the new patch. The following inequalities leave stronger reserves, needed for the outer circle:
μ(B-1)> b+1.
In the six levels one may take respectively
(B,b,μ)=(4096,2048,.55),(2048,1024,.55),(1024,256,.30),(256,128,.51),(128,64,.55),(64,16,.30).
These inequalities are all strict rational comparisons. When a centre has several types of contact, the additional ones have at least as much clearance: the level-four split E branch sees the deleted P at radius 4096 with μ=.55, while its far branch sees the red cap at radius 256 with μ=.51. Red caps see their selected S-ball of radius 2048 as well as the opposite cap; the smaller of the radii controls. The split's surviving P₁ or P₂ is always treated by exact sign, not a uniform buffer. Thus all punctured old disk and full cap balls fit together; old–old and new–new are as in the qualitative proof. The boundaries of the open holes are retained.

## Final radial fill

At a new annular point off the ten full closed cap balls let z₀ be its projection to the old circle and give it the old owner hue h there. Its distance from a cap of radius BΔ is at least (B−1)Δ. The verified old exterior collar lemma (from the five-hole linear proof, depending only on the unchanged reference disk) gives a gap ≥(16−1)Δ/2 from the whole matching K_h, since every cap has radius at least 16Δ. This exceeds 2Δ, handling both old retained and radial–radial pairs.

Against each matching modified patch with centre z and radius bΔ, the old labelled exterior point z₀ belongs to K_h. Contacts with z on the old outer circle are only earlier modified caps declared by the inventory. Their distances from z₀ are ≥(B−1)Δ, so the stronger reserve gives gap > (b+1)Δ. Every other contact of z is either internal a fixed distance from the old outer circle, or a protected point also a fixed distance away. The compact remainder supplies a fixed positive gap uniformly, including both incidences at W. One radial displacement ≤Δ and one patch displacement ≤bΔ cannot reach unit distance. This finishes the single all-point colouring. No explicit Δ threshold, two-hole colouring, or whole-plane colouring follows.

**Credits and verification.** See the [underlying qualitative construction](flower-three-prescribed-holes.md), the [author’s exact verifier](verify-flower-three-holes-linear.js) and the [independent verifier](verify-flower-three-holes-linear-independent.js). The original disk is due to Gibbs and Parts (Polymath16, 2018). This refinement was developed with GPT‑6.2 Astra and checked in two independent internal mathematical reviews; it has not been peer reviewed.
