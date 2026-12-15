# Exclusion of a regular six-cycle of true contacts

*Working mathematical note, 15 December 2026. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Not peer reviewed.*

We finish the circular alternative of [A regular six-cycle must have six circular contacts](regular-six-cycle-pins.md), referred to below as Part I. This is a hand proof.

**Theorem.** In a proper dense-open six-hue sample on the real plane there cannot be a point p and a cyclic ordering of the six labels such that each consecutive pair i−1,i has a nondegenerate compact common continuum through p with a limiting ray at bearing 60i degrees, in suitable coordinates.

The rays may be chosen separately on the six contacts. No condition on their shapes, local finiteness, or tiles is imposed. This does not exclude an irregular six-cycle or resolve the six-color question.

## 1. The residual order and the gaps

Use Part I's notation, p=0 and indices modulo six. Thus qⱼ=e(60j), mⱼ=e(60j+30), Xⱼ=√3 qⱼ=mⱼ₋₁+mⱼ, with e(t) the unit direction at t degrees. Write Yⱼ=2mⱼ. We use the closed hues Fᵢ and nonstraddling throughout.

By Part I §§1–5, reflecting and relabeling if needed, on the unit rim at e(60j+t), −30<t<30, the generic inside choice is **always** j−1. The outside choice is B (j+3) followed by A (j+2), either part possibly absent. The dividing angle is common to all six positions. In each case the indicated angular arcs in the closed hues extend over their endpoints. At positions away from the midpoints mⱼ, sufficiently nearby points on the strictly inside or strictly outside of the rim have the respective two-candidate lists of (1) in Part I. At mⱼ the outside candidates are j+2,j+3,j+4.

Consider the open gap
        Gⱼ = {x : |x|>1,  |x−mⱼ|<1,  |x−mⱼ₋₁|>1,  |x−mⱼ₊₁|>1}.
It excludes j−1 and j everywhere by nonstraddling on the two inner arcs flanking mⱼ from mⱼ₋₁ and to mⱼ₊₁ respectively. Around mⱼ the unit arc through Yⱼ from Xⱼ to Xⱼ₊₁ has its open part on the boundary of Gⱼ, with the strict inequalities other than |x−mⱼ|<1. Indeed the directions from mⱼ there range from 60j−30 to 60j+90, strictly between the two ends.

## 2. Both one-part orders are impossible

If the exterior order is constantly A, the same two arcs of §1 also exclude j+2 and j+3 in Gⱼ. If constantly B, they exclude j+3 and j+4. Thus G₀ uses only 1 and k, where k=4 in A and k=2 in B.

Near m₀ within this gap the only possible hue is k, by the three exterior candidates in §1. Its closed support therefore contains the three short segments
              m₀+s e(t),   0≤s≤ε,   t=0,30,60.
For positive s the nontrivial gap inequalities follow from the nonnegative dot products of these directions with m₀−m₋₁ and m₀−m₁; even at zero dot product the squared distance has increased by s². Distances from X₀ to this connected set strictly straddle one: X₀−m₀=e(−30), and the directions 30 and 60 give respectively a distance below one and a squared distance 1+s². For X₁−m₀=e(90), use 30 and 0. So near both tips X₀,X₁ the gap uses only 1.

Recall a binary observation. For two open neighborhoods using only the same two hues and containing a unit pair, each member of that pair has a monochromatic neighborhood and the hues are opposite. Indeed at the first point x choose two nonparallel unit steps u,v into the second neighborhood. The four steps u,−u,v,−v return to x. Varying the two return directions independently reaches a neighborhood of x, by the inverse function theorem, still alternating the two open neighborhoods. Thus any two sufficiently near genuine points in the first neighborhood can be joined by an even unit walk with all vertices in the two neighborhoods. An arbitrarily small common translation makes all its vertices genuine while preserving the two endpoint hues, by the finite intersection of dense open sets. The endpoint hues must be equal. Use density, then the same argument at the other end, and a translation on the original unit edge. In particular the ordered hues on a continuously varying unit pair in such a binary region are constant on a connected parameter interval.

Now use a concentric arc
              x(t)=m₀+r e(t),      −30+η≤t≤90−η,
with η>0 small and r<1 sufficiently close to one. It lies in G₀ by §1 and compactness, with both ends in the forced 1 neighborhoods. Its unit chord angle β=2 arcsin(1/(2r)) in degrees is less than the angular width. Apply the observation to x(t),x(t+β) on the whole available interval. The first point at the beginning and the second at the end would have opposite hues. Contradiction.

## 3. Two contacts from the split order

There is now a dividing angle α strictly between −30 and 30, with B before it and A after it.

At m₀ there is a true 24 contact. This is exactly the half-box argument at the start of Part I §3; it uses the outside split, not the inside split. To recall it, the two angular arcs directly left and right carry 2 and 4. The third exterior possibility 3 is excluded near m₀ on the outer side by the arcs of 3 from m₋₁ and m₁ toward m₀: a point outside the original circle must be at distance greater than one from at least one of m₋₁,m₁. In small closed outer half-annuli about m₀, the bottom segments are forced to 2 and 4 respectively among the two exterior choices. Rectangle crossing followed by the Hausdorff limit gives the common continuum through m₀.

There is also a true 23 contact at b=e(α), by the same half-annulus proof: here the outside possibilities are already just 2 and 3, with 3 on the left and 2 on the right. On the bottom segments these are the only **exterior** choices, even at nongeneric positions. Indeed on any open interval of a constant choice the unwanted exterior hue occurs throughout an adjacent shifted arc (B to the left or A to the right), excluding it by transverse incidence.

Write b₊=e(α+60), b₋=e(α−60). The former carries 3, the latter 2. The short 3 arc to the left of b goes strictly farther than one from b₊. Similarly the 2 arc to its right goes strictly farther than one from b₋. Therefore the whole common 23 continuum through b is outside both open disks about b₊ and b₋, by nonstraddling on the corresponding components. Every limiting direction d on it lies within
                      [α−30,α+30],                              (3)
by taking nonpositive projections on b₊−b and b₋−b. In particular both d·m₋₁ and d·m₀ are strictly positive.

## 4. The two halves of each gap

For −30<t<30 put
          Uⱼ(t)=mⱼ+e(60j+t),     Vⱼ(t)=mⱼ+e(60(j+1)+t).
These run from Xⱼ to Yⱼ and from Yⱼ to Xⱼ₊₁. We record only hues approachable from the inside of the circle about mⱼ, that is, along points of Gⱼ tending to the designated point. These traces are relatively closed in t for each hue and contained in the actual closed supports. The resulting list at each position is nonempty by the strict inequalities of §1 and coverage. Thus again work on dense open simultaneous charts, where all these finite lists are locally constant.

The candidates are:
          
          position        t<α             t>α
          Uⱼ              j+1,j+2         j+1,j+3
          Vⱼ              j+1,j+3         j+1,j+4 .             (4)

Here is the check at j=0. Both positions avoid 0 and 5 from the gap side. At U₀(t) the 4 arc from m₀ to its right has points strictly farther than one, since its initial direction has negative dot product with e(t). So inside approaches cannot have 4, by nonstraddling. The other unit summand e(t) has an open 3 arc for t<α and an open 2 arc for t>α, transverse since t≠30. It excludes that hue. At V₀(t) the 2 arc left of m₀ similarly excludes 2 from inside approaches; the summand e(60+t) excludes 4 before α and 3 after. This proves (4).

On such charts Uⱼ and Vⱼ have disjoint lists by the 60° shift, and Uⱼ and Vⱼ₋₁ also have disjoint lists. The latter points differ by the fixed unit vector mⱼ−mⱼ₋₁, transverse to the two arcs (the relevant tangent projection is cos t). In each column, choosing the first entry j+1 at Uⱼ forces the second entry at Vⱼ, which forces the first at Uⱼ₊₁. Thus at all j the lists are singletons, of one of two states:
          
           P: first entry at U, second at V;
           Q: second entry at U, first at V.

## 5. The order in a column and the cone test

Within either column of (4), P cannot precede Q. Otherwise take u<v arbitrarily close to one common interior parameter with P at u and Q at v, as in Part I §2. Near U₀(v) intersect the two unit circles about
                    V₋₁(u)=m₋₁+e(u),    V₀(v)=m₀+e(60+v).
At u=v the intersection U₀(v) is transverse. Holding v fixed, the intersection y moves strictly inside the circle about m₀ when u decreases slightly. Indeed use radians for differentiation. At equality its derivative h in u satisfies
              h·e(90)=cos v,       h·e(v−60)=0,
so h is a positive multiple of e(v+30) since sin(v+30)>0, and h·e(v)>0. These strict comparisons persist near the common interior parameter.

The first center has an open arc in the second candidate of U₀, and the second center an open arc in 1. The two transverse contacts exclude both from y. But y is in G₀ tending to the limiting U₀ position, and both are its only possible inside approaches in this column. This proves the order.

In the first column, P cannot approach α: it would give 2 at m₋₁+b by V₋₁. The 2 arc immediately right of b has distances strictly greater than one to that point (the derivative in the increasing angular direction is positive). Nonstraddling puts the true 23 continuum at b outside the open disk about m₋₁+b, contradicting d·m₋₁>0 in (3). Similarly Q in the second column cannot approach α: it would give 3 at m₀+b by U₀. The 3 arc immediately left of b goes farther than one from this point, contrary to d·m₀>0.

It follows that all charts of the first column have Q, and all of the second have P.

## 6. The last two exclusions

Consequently Vⱼ on the first interval and Uⱼ on the second both carry j+1. The two arcs fit together, by closedness, to form a through-arc of this hue at Yⱼ on the unit circle about mⱼ. Both Xⱼ and Xⱼ₊₁ are transverse unit witnesses to this arc and cannot carry j+1. In particular X₀ lacks 1 and 0, using j=0 and −1. Both hues are absent in a neighborhood.

On the side |x−m₋₁|>1 sufficiently close to X₀, neither 3 nor 5 is available. Indeed both occur on the short arc immediately to the right of m₋₁ on the original rim: B gives 3 and L gives 5. This arc has points strictly closer than one to X₀. Nonstraddling proves both exclusions.

Only 2 and 4 remain in this open half-neighborhood. It intersects the unit circle about m₀, since that circle and the one about m₋₁ cross transversely at X₀. This contradicts the true 24 contact at m₀ by the two-label ball argument of Part I §3. The split alternative too is impossible, completing the proof.
