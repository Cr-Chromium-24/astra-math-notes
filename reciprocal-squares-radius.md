# Reciprocal square contacts and a radius of 7.04

*Working manuscript, 15 December 2026. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Not peer reviewed.*

Every disk of radius **7.04** must contain unit equilateral triangles of all twenty palettes in any proper six-coloring. The improvement comes from a local comparison between two neighboring square sites, without imposing a second full width argument at either. This is a necessary condition, not a resolution of six-color existence.

Use [the two-apex localization](all-twenty-radius.md) and [the local projected triangle](nine-incidences-radius.md). All circles have radius one, Γ_x is centered at x, and e(α) denotes a unit direction with fixed angles in degrees. A variable rotation R_t uses radians. Write H=456 for the high block and 1,2,3 for the low labels. All contacts and supports are as in [524287 part 1](524287-1-activation.md).

**Claim.** In a proper dense-open sample there cannot be a true square
                     13, 1H, 2H, 23
at p if there is no genuine all-high triangle wholly in B(p,2+δ), for some δ>0. It is not necessary to prove a full new width theorem at both neighboring squares.

## 1. The two short reciprocal seams

Under this local prohibition the true square at p would have a 12 seam of width exactly 60° by [524287 part 9 §§1–4](524287-9-square.md) and the depth bookkeeping in [the nine-incidence note §3](nine-incidences-radius.md): the true projected triangle exclusion now needs only depth >1. Normalize as there, with
                  p=0, q=e(0), r=e(60),
and the 12 seam on Γ_p from q to r counterclockwise. The true 13 and 23 contacts at p give arcs of Γ_q and Γ_r respectively beginning at p with tangent directions 90° and 150°. By part 9 §5, the 12 endpoint transfers give true squares at q and r:
                  q: 12, 23, 1H, 3H;
                  r: 12, 13, 2H, 3H.
The transfers concern the unit neighbors q,r of p, so they need only depth >1 there. The depth requirements of the common-star test barring two lows with a high, the local packing and the polar count hold throughout the closed unit disk about p and in a neighborhood of that disk. The literal counts are used only in the relevant neighborhoods with a missing robust low edge.

Use part 9 §2 on just the 13 seam of Γ_q starting at p and the 23 seam of Γ_r starting at p. The starts are actual endpoints by the transverse witnesses from the old 12 arc through p’s neighbors, as in §5 there. For clarity, the old 12 arc has points of F₁ at unit distance from p in directions transverse to q−p, and points of F₂ similarly transverse to r−p; p cannot be an interior point of the corresponding new circular arc by nonstraddling. The new seams have exact pieces arbitrarily close by part 9 §5, and the active-pair rule gives widths θ,ψ in (0,60°]. Each point of either seam is at distance at most one from p, since p is an endpoint. Thus the same local common-star argument and the 123-arc exclusion in part 9 §2 give dense exact pieces all along the seam. Both ends have the middle low there: if not, the local two-low polar count and the local triangle exclusion apply at the offending endpoint. No tests elsewhere on the unit circles of q,r are needed.

On Γ_q the 13 seam goes from bearing 180° down to 180°−θ. A true 12 ray at q points in direction 90° along the original seam. It projects positively on the new seam interior and is tangent at the start. By the opposed projections and full opposition interval in part 9 §2, a true 23 ray at q has direction 90°−θ. On Γ_r the 23 seam goes from bearing 240° down to 240°−ψ. A 12 ray at r has direction 330°; it projects negatively on the interior. Thus the true 13 ray there has direction 330°−ψ. These comparisons may be used for any such chosen rays.

If θ=60°, the 13 seam on Γ_q reaches r and gives a 13 ray of bearing 210° at r. This is incompatible with the 12 ray 330° there since the two must be at most 60° apart. Hence suppose θ<60°.

## 2. Three high regions

Relative to the center r, all three low components through q have points strictly inside Γ_r. For hues 1 and 2 use the 12 ray at 90°, positively projected toward r at bearing 120°. For hue 3 use the 23 ray at 90°−θ, also strictly positive since θ<60°. Conversely all three low components through r have points strictly inside Γ_q: use the 12 ray at 330° and the 13 ray at 330°−ψ, both strictly positive toward q at bearing 300°.

By nonstraddling with these fixed strict witnesses, every point sufficiently near q outside the closed unit disk about r is in the open high region. Likewise every point sufficiently near r outside the closed unit disk about q is high. Strictly closer than one to q and farther than one from r is also a high region near p: the 12 seam from q to r excludes both 1 and 2 by straddling. And the 3 component through q has points strictly farther than one from p by the ray 90°−θ, excluding 3 as well.

Use short displacements h on the true 3H arm through q, respectively through r. At q all their limiting directions g lie in [30°,90°]. Indeed the 3 component at p has a point strictly outside Γ_q by the ray 150° at p; and the 3 component at r has a point strictly inside Γ_q as just proved. Thus q+h lies outside or on Γ_p and inside or on Γ_r. At r the directions lie in [210°,330°], since the 3 components at p and q both have points strictly inside Γ_r, the one at p using the ray 90°.

## 3. The only possible approaches are opposite tangents

Write n=r−q=e(120), v=e(30). For a displacement h on the indicated arm at q, rotate the old triangle by t about q and translate by h. Its vertices are
            Q=q+h,    P=q+h−R_t q,    R=q+h+R_t n.
If a limiting direction g of h is strictly greater than 30°, choose t>0 fixed sufficiently small. Along a sequence with that direction,
             |P−q|<1,     |P−r|>1,     |R−q|>1.
Indeed h has strictly positive leading projections on R_t q and R_t n for small t, including when g=90°. At h=0 the middle squared distance is 2+2cos(120°−t)>1. Hence P and R are in the open high regions of §2, and Q lies in the closed high block. Take a sufficiently small common translation into a genuine high at Q and then generic genuine approximations within the margins. This gives the forbidden triangle.

At r use instead
            R=r+h,    P=r+h−R_t r,    Q=r+h−R_t n.
If g>210° choose t>0 fixed sufficiently small. Now
             |P−q|<1,     |P−r|>1,     |Q−r|>1.
At h=0 the first squared distance is 2−2cos(60°−t)<1; h projects strictly positively to leading order on −R_t r and −R_t n, including when g=330°. The same contradiction follows. Consequently every sequence of arm displacements tending to zero has limiting direction v at q and −v at r.

## 4. A second-order offset

For small ε>0 take arm displacements h_q,h_r of equal length ε, available by connectedness. Put
                  d_q=n·h_q,    d_r=−n·h_r.
Then
                  d_q+d_r ≥ (2+o(1))ε².
In fact Q=q+h_q and R=r+h_r both carry 3 and have distance at most one. To see this, fix a point in the 3 component at q strictly inside Γ_r, still strictly within one of R for small ε. Nonstraddling from R on that component gives the assertion. Expanding |n+h_r−h_q|²≤1 gives 2(d_q+d_r)≥|h_r−h_q|²=(4+o(1))ε² by the opposite limiting directions.

Use the larger d, so d≥(1+o(1))ε². This time take t=5ε/4. For d=d_q use the q triangle of §3 with h=h_q. Then
              |P−q|²−1 = −√3 ε+o(ε),
              |P−r|²−1 = (√3/4)ε+o(ε),
              |R−q|²−1 = ε²+2d_q−(5/2)ε²+o(ε²)>0.
For d=d_r use the r triangle there with h=h_r. Then
              |P−q|²−1 = −(√3/4)ε+o(ε),
              |P−r|²−1 = √3 ε+o(ε),
              |Q−r|²−1 = ε²+2d_r−(5/2)ε²+o(ε²)>0.
For the last lines use Jn=−v with J the positive quarter-turn. The second-order signs do not require second-order expansions of the arm directions: d is kept exact. In either case the same high regions and translation as in §3 give the contradiction. This proves the claim.

## 5. Consequence for all twenty palettes

In the two-apex localization, Part I §1, the true square is now excluded at depth >2. The simultaneous signed-site and marked-third-low arguments still use the unit rim common-star test (depth >1 there), the projected triangle, and a far apex at distance √3 from the site, all within this budget. In particular we do not drop the far-apex test at merely robust low pairs. Thus no lit low occurs at depth >2. Replacing 2+√3 there by 2 gives the sufficient radius
                  R > 4 + √(23/4+2√3).
In particular R=7.04 works for arbitrary proper six-label colorings of the real and real-algebraic planes; the uniform positive pose-mass consequence in weak samples is unchanged. The remaining one-unit buffers and the ordinary transfer are exactly as in the radius note.
