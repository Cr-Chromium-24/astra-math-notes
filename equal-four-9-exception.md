# 9. The remaining 2×2 is impossible

Part of [Equal four-label edges](equal-four-edges.md). Use [roles](equal-four-6-roles.md), [capacity](equal-four-7-capacity.md) and [alignment](equal-four-8-alignment.md). The only 2×2 cell still to consider is on a dual pole circle with no high neighbor. We exclude it using the orientation of actual arms at the partner triples.

## 1. Three dual poles in wrapped order

No cross edge of this 2×2 can have both ends of partner degree two: its other pole would be dual by Part 1 §4, and there the pair would form a 1×1, forbidden by Part 7. At least two vertices have degree two by Part 1 §5. Thus one entire class has degree two and the opposite class has degree three.

Let q be a degree-three member of type A with complementary type B. Its three poles are Xᵢ=q+uᵢ, i=0,1,2, with X₀ the original center and uᵢ unit vectors. By Part 1 §4 all pole pairs are used, giving
                      
                          pᵢⱼ=q+uᵢ+uⱼ.

In particular p₀₁,p₀₂ are q's partners on Γ_{X₀}. Their respective other poles X₁,X₂ are dual since each has two partners on Γ_{X₀}. Thus the three poles retain the three distinct pairs Aᵢ of A and likewise the three distinct Bᵢ of B: for the latter, any two poles share their partner pᵢⱼ and cannot be partial for its same pair.

At X₁,X₂ the cell of q must be 2×1, with q the singleton class: it has two partners there, but the partner shared with the original circle already has both of its partners on that original circle, so has only q on the new circle. A pair has exactly two poles.

By Part 6 §5 each of the two directions u₁,u₂ determines a line through q separating the other two directions strictly. Thus the three directions are **wrapped**, meaning all successive gaps are <180. Indeed if three directions without antipodes fit into a shorter semicircle, only the middle line could separate the other two. Number in increasing cyclic order with u₀ kept first. Even at X₀ the B₀ roles at p₀₁,p₀₂ are opposite: the two opposite B₀ rays through X₀ on Γ_q have reversed projection signs on u₁,u₂ by the wrapped order.

Neither X₁ nor X₂ can have zero high neighbors, since Part 6 §1 puts the corresponding pole direction strictly between the other two on their shorter arc, inconsistent with wrapped order.

## 2. An orientation identity

Use sign +1 for an active start, −1 for an active end, in positive angular order throughout. At the triple q the signs at all three poles coincide; write τ for their common value. Indeed on Γ_{Xⱼ} the Aⱼ arm at q has tangent −τⱼ Juⱼ, and the omitted label has the opposite ray, by circular splitting. For a third index i compare the hue common to Aᵢ,Aⱼ. It is omitted from Aₖ since the three pairs differ. Its projections toward Xᵢ on the Aⱼ arm and on the omitted ray for Aₖ must have the same sign by nonstraddling. Since det(uᵢ,uⱼ) and det(uᵢ,uₖ) have opposite signs this gives τⱼ=τₖ.

Write tᵢⱼ for the sign at pᵢⱼ on Γ_{Xᵢ}. For each fixed i, with j,k the two remaining indices,
                       
                            tⱼᵢ = −tₖᵢ.                         (1)

In fact the B hue shared by pairs Bᵢ and Bⱼ has radial role at pᵢⱼ relative to Xᵢ given by the sign of
                      
                       (tⱼᵢ Juᵢ) · (−uⱼ) = −tⱼᵢ det(uᵢ,uⱼ),

using the actual Bⱼ arm there. The analogous Bᵢ and Bₖ shared hue is the *other* member of Bᵢ. So at pᵢₖ that other hue must have the **same** radial role, since pᵢⱼ and pᵢₖ have opposite roles for each individual Bᵢ hue. The determinant signs are opposite, which proves (1).

## 3. Which signs are possible at a dual pole with a high neighbor?

Reflect the whole picture if needed to make τ=−1 (q is an end at every pole). At a pole with two high neighbors all clusters switch in common orientation, by Part 8. The singleton q is a B endpoint in the notation of the two-neighbor row of Part 8, not to be confused with the triple type B used here. Its two partners are starts: the primary endpoints with the exterior opposite q's. Thus
                           
                        t(i,i−1)=+,    t(i,i+1)=+.

At a pole with one high neighbor use the 60° touching chart with the high neighbor at direction 0:
                          
           H=[300+a,360+a],     U=[120+c−L,120+c],
           V=[180+c,180+c+M],

where 0<a,c<60, 0<L,M<60. Both ends of H have exterior k, U has m then k, V has k then m. Since q is a singleton end it must be the end of V. Its partners are the end of U and start of H. Thus uᵢ, viewed at q in the same global axes as this chart, has bearing c+M; the next two directions are 120+c and 300+a in that order. The wrapped condition forces a<c. We get
                          
                 t(i,i−1)=+,    t(i,i+1)=−,
                 angle(uᵢ,uᵢ₊₁)=120−M <120,
                 angle(uᵢ₊₁,uᵢ₋₁)=180+a−c >120,
                    
where these angles are directed consecutive gaps, not unsigned line angles.

## 4. The contradiction

By (1) at index 0 the forwards sign t₂₀ must be − because t₁₀ is +. Thus X₂ has one high neighbor, which puts the gap from u₂ to u₀ below 120. Consequently X₁ cannot have one high neighbor: that would put the gap from u₂ to u₀ above 120. So X₁ has two high neighbors. The other two applications of (1) now give
                         
                              t₀₁=t₀₂=−.

In words both partners of q on the exceptional circle are ends there, just like q. This conclusion is invariant on reflection: at either trivalent vertex of such a 2×2 its two partners on the circle have the same start/end sense as that vertex. Apply it to the other trivalent vertex q′ there, whose partners are the very same two points. Thus all four endpoints in the cell are ends.

On that circle write p,p′ for the degree-two partners, using radii based at X₀. The wrapped condition for q says that q lies strictly on the shorter arc from p to p′; the same holds for q′. So all four ends lie in an arc shorter than 180. However these four different interval ends require four starts, and there can be no more than four arcs: for each diagonal the two exhibited ends exhaust an exterior class, all starts therefore have to use the other exterior, and the opposite classes each have capacity two. Each arc is strictly shorter than 60 since all these endpoints are partnered. Between any successive two ends there is only a gap of length at most 120 and the interval to the next end, of length below 60. This contradicts the complementary span greater than 180.

Every dual pole therefore has just two cells, both 2×1. For zero high neighbors use Part 6 §1 since its cells are now sparse. With one or two high neighbors this is Part 7. In particular at zero high neighbors the immediate-neighbor rule of Part 3 §4 always holds.

One useful consequence is that a **middle** singleton-class triple q in a 2×1 cell cannot have a third partner if even one of its other poles is dual. Indeed a third partner would use the remaining pair of its three poles, so at that other dual pole q would again have two partners. Part 6 §5 would require that pole line to separate the other two pole directions, whereas it is an extreme direction in the shorter semicircle. We make no general degree assertion for triples with a full pole.