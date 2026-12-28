# Five small holes suffice with explicit slope sixteen

Companion to the [five-prescribed-holes enlarged-disk construction](flower-five-prescribed-holes.md). The arguments and the paired [exact checker](verify-flower-five-holes.js) are AI-generated research, not externally peer reviewed. Use all the point notation, proper closed reference, two-stage assignments, exact old contact tables, compact old supports K_h and exterior arcs C_h from that manuscript. The two-sided result below gives an upper bound on holes in an actual construction, not a lower bound, and never fills the holes.

**Theorem.** For every sufficiently small Δ>0 there is one proper all-point six-colouring of

    D_(R₀+Δ) ∖ ⋃_{i=0}⁴ B(P_i,16Δ).

Thus the five missing open disks have total area at most 1280πΔ² while the entire new outer annulus of area π(2R₀Δ+Δ²) is covered. The smallness threshold is not evaluated. No claim about an unpunctured larger disk or about membership of this construction in any separately imposed class of connected pieces.

## 1. Two sharp old corner gaps

Suppose z is a corner of a simple reference cell K, p∈K, |p−z|=1=max_{y∈K}|p−y|, and the two C¹ regular boundary arcs issuing from z have distinct nonopposite unit tangents v₁,v₂. If both (p−z)·v_j≥μ>0, then

    liminf_{y→z,y∈K,y≠z} (1−|p−y|)/|y−z| ≥ μ.

In fact every limiting inward unit direction lies in the sector between the incident edge tangents. It is the smaller such sector: the complementary reflex sector contains directions with negative dot product with p−z and is precluded by the maximum-distance bound. More explicitly the two transverse regular boundary curves divide a small punctured neighbourhood as sectors asymptotic to their tangents; no other boundary edge is present there by the known cell outlines. The cosine's minimum on the resulting sector is its minimum at the endpoints because both products are positive. Taylor's formula |p−y|=1−(p−z)·(y−z)+O(|y−z|²) proves the assertion.

Apply first to p=T₀ and z=P₀ in E₀. T₀−P₀=(cos54°,sin54°). At P₀ the arc of the central cell based at P₃ issues in direction 108°, of dot product cos54°=sin36°. The other boundary tangent runs from P₀ to Q₀=(1+rs,1/2) and has both coordinates positive; as cos54°<sin54°, every such unit first-quadrant vector has dot product at least cos54° with T₀−P₀. The two tangents are transverse. Reflection about the 36° axis fixes T₀, E₀ and interchanges P₀,P₁, so the same lower bound holds there. Other old same-hue cells have a fixed gap by exact contact (1). Since no other equality is possible, compactness away from the two corners and the corner estimate show that for any fixed γ<sin36° and every sufficiently small e>0,

    inf_{y∈K_(e_i), min_j |y−P_j|≥e} ||T_i−y|−1| ≥ γ e.

Apply next to p=U₀ and z=T₀ in F₀. U₀−T₀=(cos18°,−sin18°). The outgoing directions at T₀ are −72° along the circular arc towards Q₀ about P₁, and 36° along T₀W₀. Both have dot product cos54°=sin36° with U₀−T₀. All other old same-hue contact is excluded by exact contact (2). Thus for every γ<sin36° and small t>0,

    inf_{y∈K_h, |y−w_H|≥t} ||H−y|−1| ≥ γ t.

Rotations and reflection give all five junctions and ten caps. Choose a fixed γ with 4/7<γ<sin36°; the strict latter comparison follows from sin²36°=(5−√5)/8>16/49. These estimates are only asserted near the specified contacts, using the full compact set off their small neighbourhoods.

## 2. Linear noncritical outer-arc gap as the cap is approached

At U=U₀ the incident forward (F₀) and red (O₀) exterior arcs are short pieces of the radius-R₀ circle. For the forward arc, the only h-coloured old closure contact at U is T₀ in F₀. The outgoing unit tangent of the exterior circle into F₀ is (−1/2,u)/R₀. Its dot product with U−T₀ is −(c/2+su)/R₀<−1/2. For the red arc the old red contacts are exactly L₀ and S₀^− in O₀, as verified in the two-local-sources theorem. The outgoing tangent into O₀ is (1/2,−u)/R₀. Its dot products with U−L₀ and U−S₀^− are respectively

    −u/R₀,   [((φ−1)c)/2 −u(1/2+s)]/R₀,

both strictly less than −1/2. These signs need no close numerical estimates: c>19/20, s>3/10, u>258/125, (φ−1)c<7/10 and R₀<213/100 already suffice directly from the radicals. The contact cell containing each of these y near an equality point is the incident same cell as U (F₀ or O₀). Thus |U−y|≤1. Other same-hue cells have fixed compact gap near the pair, by the same exact contact tests. Mirror/rotate for all L_i and U_i.

For z along a specified outgoing exterior arc, parameterize from H by arclength ℓ. For every y in the compact K_h close to one of its finitely many equality points w at H, the derivative of |z(ℓ)−y| in ℓ is ≤−1/2 for small ℓ uniformly, by continuity of the unit vector and the strict tangent inequalities above. Integrating from |H−y|≤1 shows ||z(ℓ)−y|−1|≥ℓ/2≥|z−H|/2. All y away from the equality points have a compact fixed gap for ℓ small. Elsewhere on the exterior arcs, including W under either incident arc colour, the original noncritical compact gap is strictly positive. Consequently for every sufficiently small b>0,

    inf_{z∈C_h: min_H |z−H|≥b,  y∈K_h} ||z−y|−1| ≥ b/2.

Here the quantifier over h ranges over the six finite hues; empty parts contribute no restriction.

## 3. Explicit radii and radial fill

Set e=16Δ, t=4e/7 and v=4t/7=16e/49. Delete the open e-balls about the five P_i. Use t as the radius of Stage-1 junction balls, and v as the radius of Stage-2 cap balls. Section 1 gives junction clearance ≥γe>t and old cap clearance ≥γt>v after removal of the relevant open junction ball. Regarding new junction points with the cap's target hue, between distinct same-hue cap centres, against the entire matching outer arcs for either a junction or cap centre, disjointness and same-ball diameter, all remaining tests in the qualitative manuscript were strictly positive **fixed** gaps before choosing t,v (or simple pairwise separations). Finitely many such fixed gaps hold simultaneously for all sufficiently small e. All of Stages 1 and 2 are therefore valid with these linear choices.

For x in the new outer annulus off all v-balls, projection z onto ∂D_R₀ is at least b=v−Δ away from every H, since |x−z|≤Δ. As Δ/v=49/256<1/5, b/2>2Δ. Section 2 now gives a gap of at least b/2 to the whole matching K_h. To the new matching t- and v-balls there is the same lower bound after shrinking e, since those are uniformly separated from the full compact labelled exterior arcs by fixed positive gaps minus t or v. Two new radial displacements of at most Δ each cannot close this gap; the same is true for one new and one Stage-2 point. This establishes a proper all-point colouring through radius R₀+Δ with the five radius-16Δ open holes only. The circle boundaries of the holes and both annular boundaries are retained. QED.
