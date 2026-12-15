# 5. One high switch and one low end

Part of [Equal four-label edges](equal-four-edges.md). We use the [sector and endpoint tests](equal-four-3-sectors.md) and [open wall](equal-four-4-walls.md). We prove that at every high-edge endpoint each primary has at least two nondegenerate interval components.

## 1. Orientation and partner range

By the high-switch structure and Part 4 it remains to exclude the following. Suppose the entire A=12 state is one interval [0,a] where y=e(0°) is high, p=e(a) is low, and x=0. Write S(p)=12k, B=34 and m for the remaining outsider. By Part 4 and Part 3 §5, at least one B+m endpoint exists. As A ends at p, its only low endpoint, every such endpoint is a partner of p. In particular p has a true k arm on Γₓ in the increasing direction and the other pole of every partnership of p here supports k, by circular splitting and partial-pair uniqueness. The corresponding assertions hold with p and the B+m endpoint exchanged.

There is no second high switch: it would require A on one of its sides. The two following types of partnered endpoint at unit distance from y are impossible: p at 60°, or a B+m endpoint at 300°. Its outsider would be through on Γ_y there, since neither x diagonal alone contains a y diagonal and only this outsider is present. The other pole of a partnership, also a unit witness of that outsider, must therefore be collinear. It cannot be y, leaving the external antipode across the endpoint. Its distances to punctured points of that through-arc are strictly greater than one. To check the side, if the partner witness w=2v−y for endpoint v and w=v+u for partner u, then u=v−y. Thus u is also on Γₓ. For p at 60° the only u is at 120°, and the outsider arm points toward that witness; for a B endpoint at 300° the only u is at 240°, not on A. Hence a<60° and no B+m endpoint is at 300°. These are the only cases of this test used below.

The interval I=(a,360°) has the three states P=B, K=k, M=m as in Part 4. The antipodal interval [180°,180°+a], with a small open enlargement, lies in a gap. This follows from the antipodal exclusion of Part 3 §§1,3 and closedness.

By Part 2 §2 and Part 4 §1 take a fine lifted grid in I from just inside a (K only) to just below 360° (P only). The two end parameters may tend to the indicated bounds. Here and below a slot is 60°; on sufficiently small end portions only K and P respectively are available. Across one slot the differences all have the same sign and magnitude at least one. Encode P,K,M cyclically either by 0,1,2 or by 2,1,0 so that the differences are positive. Choose the start lift to be 1. In the first encoding the only upward crossing of a multiple of three, from 3j+2 to 3j+3, is M→P; in the second it is P→M. Such cuts can occur only at B+m endpoints in the limit. Indeed every P,M meeting is a robust B+m triple by the interval-closure argument in Part 3 §3, hence a partner of p at a dual pole and an actual isolated transition by Part 1 §3. There is only one crossing there on fine grids, since the adjacent punctured sides have only the pair state on one side and only M on the other. There are at most two of them by the three-pole bound. Thus the first five shifts from the initial K, which reach a value at least 6, require both endpoints and both upward transitions. Pass to a subsequence of fixed coding. Denote their bearings by q<r. The lift stays in the respective bands [0,2],[3,5],[6,8] before q, between q,r, and after r. The positive shift chamber is therefore {1,2}, since five shifts from 1 cannot each contribute at least 4. From now on any assertion on a fixed generic open interval may equivalently be read along the grids for sufficiently large mesh count.

Two shifts from K give q≤120°+a<180°. Three remaining shifts for any bearing below 180° give lift at most 5, hence r≥180° and therefore r>180°+a by the antipodal gap.

In the first encoding the terminal lift is 6. At 300° from the left the lift is at most 5, so r≥300°. Also r≤300°+a by the first five shifts. If 300°<r≤300°+a, then just below r−120° the lift in the antipodal gap is 4 or 5, so two shifts force at least 6 before r, impossible. Equality r=300° was excluded. Only the second encoding survives, and both B+m endpoints are **P→M exits**, with no reverse transition. The terminal lift is 8, hence the preceding slot just below 300° has lift at least 6 and r<300°.

## 2. Distance test

Use degrees. A wall point with lifted coordinates (s,t), 0≤t−s≤120°, means e(s)+e(t), of bearing (s+t)/2 and radius at least one. Suppose (s′,t′) dominates (s,t) in both coordinates and at least one increase exceeds 60°. If the bearing increase is below 300°, the two wall points are strictly more than one apart.

Indeed this is immediate for bearing difference strictly between 60° and 300°. Otherwise let A≥B≥0 be the two increases in decreasing size. Then 60°<A≤120° and B<60°. The two chord increments have lengths L=2sin(A/2)>1 and M=2sin(B/2)<1; their direction difference (if M>0) is the mean of the two source spans, at most 120°−(A−B)/2<90°+B/2. Thus the squared distance is at least
                      
             L²+M²−LM² = 1+(L−1)(L+1−M²) > 1.
             
The zero shorter increment poses no issue.

## 3. The protected core

Keep the final coding in §1, i.e. P,K,M coded 2,1,0 with one-slot lift increments at least one. Start at K with lift 1 just after a and finish at P with lift 8 just before 360°. Use the level 1.5 of Part 4, passing to a limit of crossing arcs with the same shadow as there. Trim the ends by a sufficiently small fixed δ>0, taking limiting starting and terminating grid bearings α=a+δ, β=360°−δ. Every limiting source pair (s,t) has α≤s≤t≤β. The initial and final level ends have pairs
                      
                          L=(α,q),         R=(h,β)
                          
where q is the first P→M transition, and h has a K,M switch (level 6.5). The terminal exclusions give h>240°+a with a fixed margin; indeed β−h≤120° and h−60° must avoid the enlarged antipodal gap [180°−η,180°+a+η], as in Part 4. Also q≤120°+a<180°. Choose δ sufficiently small so that
                       
                        h−α>240°,        β−q>180°.             (1)

Delete the following two regions in source space, using a threshold d just above 60°:
                     
             max(s−α,t−q)≤d,            max(h−s,β−t)≤d.
                     
Choose d so that h−α−2d>120° and β−q−2d>60°. The regions are disjoint. The limiting source continuum contains a compact connected subcontinuum C outside their interiors from the first boundary to the second: use the pieces from the last exit of the first region to the next entry of the second on the approximating arcs, then take a limit. Use fixed limiting cut coordinates there; the approximating endpoints are in the respective interiors for fine meshes.

Every (s,t) in C satisfies t≥q and s≤h. Indeed if t<q, the left cut forces s≥α+d. On the fine grids and by interpolation b(s)≥1 from the previous slot (all lifts are nonnegative); then b(t)≥2.5 by the level test, impossible strictly before the first transition q. If s>h, the right cut forces t≤β−d, so b(t)≤7 from the next slot (all lifts are at most 8). Hence b(s)≤5.5, impossible strictly after h, which is in the final band [6,8]. These arguments apply along convergent pairs from the approximating level curves; a strict violation persists.

Consequently every core point dominates L and is dominated by R, with both maximum coordinate differences >60°. Its lifted bearing lies strictly between the two terminal bearings, at least d/2 from each. Every core point is protected in the sense of Part 4 §4, even if its bearing is less than 60° from an end:

* On a side with more than 60° available take a crossing to a ray slightly more than 60° away.
* On the other kind of side, the terminal point itself has distance greater than one by §2. From that terminal follow the approximating arcs to their first crossing of the core point's bearing, and take limits. The endpoint on that ray is strictly closer than one by radial width. The continuum on this side cannot intersect the other side's continuum off that ray, since all lifted bearings are in one interval shorter than 360°. In the approximations one works from the respective terminal towards the opposite end, preserving the strict angular ordering in the limit.

This gives both the missing robust 12 edge and two distinct double neighbors of every core double exactly as in the protected-arc proof. The neighboring points only need to be in the whole wall, not necessarily the core.

## 4. A neighboring pair in the core

Denote the two boundary pairs of C by (S,T) and (S′,T′). We have
                       
                      S′−S>120°,       T′−T>60°                (2)
                      
by construction. All core bearings lie in an interval shorter than 300°, since the terminal bearings lie in an interval shorter than 360° and the core loses d/2 at each end. Thus the boundary points are more than one apart by §2. The planar image of C is connected and covered by 1,2, so it contains some double Y.

Every point (s,t) in C is more than one from at least one boundary point in the plane. To see this, one of s−S,S′−s is above 60°. If the other coordinate is ordered with the indicated boundary point use §2. For example if s−S>60° but t<T, then T′−t>60°, and s≤t<T≤S+120°<S′, so use the other boundary. If S′−s>60° but t>T′, then t−T>60° and s≥t−120°>T′−120°≥S′−120°>S, giving the reversed argument.

Apply this to Y and cross a unit-distance band within the connected image of C. The wall proof's compact band argument supplies a second double in the core at unit distance from Y. Both lack the robust 12 edge, so at least one is low by Part 2 §1. That low double has two distinct double neighbors on the whole wall and an original non-double switch source, the contradiction of Part 4 §4.

Thus the low-end singleton does not occur either.
