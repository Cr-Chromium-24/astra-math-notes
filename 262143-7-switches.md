# 262143, part 7: the remaining 13T switches

[Overview](262143-full-exclusion.md) · [Previous](262143-6-projection.md) · [Next](262143-8-314T.md)

## 1. Unblanked switches

Continue [part 6, §§3–5](262143-6-projection.md). For each pin, translating the wheel along the corresponding short circular arc gives at any of the four nontangent positions an actual sector at qⱼ whenever the symbol is determined there. We use the full open range −1<t/ε<1 in the compact-subinterval sense. All references to inner and outer concern distance to p. Whenever a connected subset of some Fᵢ approaches qⱼ on the inner side and contains qⱼ in its closure, every sufficiently near Fᵢ point at p lies inside the closed unit disk about qⱼ: hold one inner point fixed and use nonstraddling. Reverse inside and outside for an outer approach. In particular, two such approaches from opposite sides rule out a genuine sector of i near p (indeed they constrain all nearby Fᵢ points to an arc).

### I. A₁ and B₃ pinned
The A wheel has literal 4 at 0,2 as in the projection proof. The B wheel must have 3 at 1 and 4 at 2. Indeed a 4 at 1 is impossible by the same unit comparison with A at 2. To spell out the quantifier, at each small B displacement of length ε approximate its guard arbitrarily closely; its pair 1,2 is 3 and 4 in some order on the full test subinterval. A at exactly the same length, with an independent guard approximation, forbids the 4 at 1. Pass to the limit. Thus at q₂ we have both outer and inner 4 sectors, and at q₁ an inner 3 sector.

We also have an inner connected 1 approach to q₃. Use any sufficiently short C continuum and every nonzero displacement d on it, with ε=|d|, t=0.1ε. By part 6, §5 the direction stays arbitrarily close to [30,90] and |q₀−d|≤1. Thus y₃,y₄ are both inner: at 3 use |q₃+d|≤1 and the strictly negative derivative in t, at 4 the strictly negative projection. Both vertices avoid 2 by the contacts with 2− and 5+ respectively. Indeed their corresponding offsets to first order divided by ε are
         0.1 + (2/√3) sin(c−150) < 0,
         0.1 + (2/√3) sin(c−270) > 0,
uniformly for 30≤c≤90. The fixed negative A₄ bracket excludes 1,3 at y₄. Approximate the wheel by genuine poses centered on C arbitrarily near d preserving these conditions. At its root 3k, k in R=456, the fourth position is in R, so the third must be 1. This gives y₃∈F₁ continuously in d, as required.

Consequently for every sufficiently small fixed η>0 a narrow punctured sector from p in direction 330°−η uses only R. Indeed 1 and 3 are excluded by the inner 1 approach at q₃ and inner 3 approach at q₁, since these projections are strictly negative. Label 2 is excluded by the transverse interior of the full 2 arc just **below 240°**: the displacement is perpendicular to that radius at 240°−η, so a short fixed subarc gives strict opposite signs. By the two 4 sectors at q₂ there are no genuine 4 points sufficiently near p. Therefore this sector uses only highs.

Choose a genuine high displacement d in it of length ε and the two unit neighbors
           x₁=d+e(60°+0.5ε),   x₂=d+e(120°+0.5ε).
Take η sufficiently small, later ε small; the O(ε) angle offsets are in radians throughout. The point x₁ is strictly inner at p by the negative projection. It is strictly outside the unit disk of a fixed short A displacement z pinned at 1: at η=0 the displacement of x₁ from q₁ divided by ε tends to −0.5Jq₁, whose projection on q₁−z is strictly positive, persisting for small η. Thus x₁ avoids 1 and 3. It also avoids 2: the angular shifts to its neighboring unit arcs are negative to first order (both −0.5ε at η=0), on actual 2 arcs. At x₂ we are inside the B-wheel 4 sector, since at η=0 the limiting displacement vector divided by ε is
              e(330°)+0.5 Jq₂ = e(270°)−0.5 Jq₂.
This is strictly within its range. The strict margins thus give a unit triangle entirely in R, impossible by a tiny common translation to genuine points.

### II. B₀, A₄ and C₂ pinned
The B wheel has 4 at 1,5 and 3 at 2,4 by the negative A₁ bracket and anti-rigidity. The A wheel cannot have 4 at 2, by the same unit comparison with B at 1. Hence A at 5 is 4 by anti-rigidity (test the two pinned displacements at equal scale as above). On C the negative B₃ bracket forces R at 3, hence 1 at 4. Thus q₅ has 4 sectors on both sides, q₂ an inner 3 sector, and q₄ an inner 1 sector.

Take now the direction 330°+η for small positive η. The projections on q₂,q₄ are both strictly negative. The perpendicular at 60°+η is on an actual 2 arc, so as before a sufficiently narrow sector uses just highs. For d genuine high there take t=−0.5ε and x₄,x₅ at this offset. The vertex x₄ is inner and is outside the disk of a fixed short A displacement pinned at 4: its limiting displacement at η=0 is +0.5 Jq₄ and A has direction −Jq₄. Its shifts to the neighboring arcs are now positive, excluding 2. At x₅ use
              e(330°)−0.5 Jq₅ = e(270°)+0.5 Jq₅
to be strictly in the B-wheel 4 sector. The same contradiction follows.

This rules out every isolated switch unblanked on both sides.

## 2. Switches admitting blanks

Use [part 5](262143-5-13T.md) and the projection test in [part 6, §§2–3](262143-6-projection.md). Take negative charts with a blank arbitrarily near, normalize
                      Y, X, 2, Z, 2, X
with Y at 0 the blank, X at 1,5. For this section X=14, Y=3H or X=3H, Y=14. Call E=B or C according as X=14 or 3H, and F the remaining arm. Let α be the label shared by A,E (1 or 3), β that shared by A,F. On the negative chart the projection signs at 0,1,2 are
              a: s,u,u;   e: −s,u,u;   f: s,−u,−u.
Indeed a,e agree on the last two axes and oppose on the first, so their signs on the last two cannot differ. These signs apply to all limiting rays on the respective arms, by the forced radial collars and the X,Y slots. In particular, on negative charts near the switch the only possible blank is at 0. Fixed finite signs at an angular endpoint of an α or β arc cannot strictly reverse the indicated side projection sign of the shared component; use a fixed small displacement on the component and nonstraddling on the arc, then pass to the limit.

### No opposing blank at 3
At axis 1 the signs are all nontangent, since the common u projection on 1,2, or its opposite, is strictly bounded away from zero at 1 on the following cones:

| s,u | a | e | f |
|:--|:--|:--|:--|
| +,+ | [30,90) | [90,150) | [270,330) |
| −,+ | [90,150) | [30,90) | [210,270) |
| +,− | [270,330) | [210,270) | [30,90) |
| −,− | [210,270) | [270,330) | [90,150) |

The strict bound here is for fixed chosen rays. In particular axis 1 still repeats the X sign relation on the positive side. A positive blank at 3 therefore needs that same relation at 2 and the Y relation at 0. Neither axis can have all three signs reverse, since at least one of a,e is nontangent there. Thus none of the three rays can be tangent anywhere, contrary to the ordinary-switch proof. Hence 3+ is a full 2 arc.

### u negative
The A,E finite signs are both minus at 2 by the nonnegative signs at the antipodal 5 carrying α. Both projections are strictly negative at 1. The inner order at 2 with 1−,3+ uses actual 2 at 3+, and the central 2− is full. Prescribing the E hit therefore demands β at 1 with inner radial sign (if E=B a high would first require 2), impossible by the fixed negative A bracket. This also shows that in either remaining u-positive case the position 5+ cannot be blank: reflect j↦5−j. An arbitrarily close positive blank at 5 would be a negative blank in this normalization with u negative, since the old 4+ has strictly negative a projection.

Thus the actual 2 arcs 2−,4−,3+,5+ are available throughout. We never require a full 1+ arc.

### s negative, u positive
The E ray is in [30,90), with strict negative projections 3,4 and positive 0,1. Use the E translated wheel, renumbering by rotating its pair 3,4 to 5,0. It uses the actual 2 arcs 5+,2− in the old indices. The A signs at 4,1 are strictly negative and positive respectively. Therefore the projected pair symbol R at both 4 and 1 is forced by A, contrary to the rigidity test. When needed for the tangent-outside case e=30, either choose an available E direction >30 or all its limiting directions are 30 and the selection of the projection proof applies.

### s positive, u positive
Now a∈[30,90). Use the A translated wheel, with the same tested pairs 3,4 and 0,1 and the same actual 2 arcs 5+,2−. For clarity set
   θ=a−30,   λ=(2/√3)sin θ,   U=(2/√3)sin(120+θ),   W=(2/√3)sin(60+θ).
Then U>0, W>λ≥0. For t=Tε the relevant offset pairs (to the preceding and following arcs) divided by ε are, up to o(1),
          y₀: T+W,T+λ;     y₁: T+λ,T−U;
          y₃: T−W,T−λ;     y₄: T−λ,T+U.
Hence the 2 exclusions and binary propagation on the pair 0,1 work on compact subintervals of (−W,U), and for 3,4 on (−U,W), both around zero. All four have strict ordinary A projections. For θ=0 use the tangent-outside selection as above, testing rigidity with both pairs together at T=±0.8, and using their separate binary propagation between the individual tests.

* If X=14, y₀ must be high: place its contact with 1 arbitrarily slightly on a negative blank chart by varying T near −λ, so 4 is barred. The angular shift has derivative near one in t and −λ is strictly inside the pair interval. Thus y₁ is 4. But y₄ must also be 4: use −U<T<λ with a fixed margin. This is the inner order, with the 5+ actual 2 and central 4− actual 2, and B=E is strictly negative at 4. A genuine high would need 2 on the B apex toward 3, excluded by the moving-apex rule with the first offset of y₄.
* If Y=14, put the preceding contact of y₁ on a negative blank chart near T=−λ, forcing y₁ high and y₀ equal to 4. But y₃ must be 4 as well: use λ<T<W. The B=F sign at 3 is strictly negative since the 1 arcs at 0− force its finite sign at 0 to be nonnegative. The inner order has 2− and the central 3+ both actual 2, so the B apex toward 4 excludes a high.

In these applications hold the true B blocker fixed and sufficiently short for the prescribed angular margins before shrinking the A translations. Preserve any sparse chosen open chart in the final genuine-guard approximation. In either case 4 on opposite positions contradicts projected rigidity. This finishes the blank switches and hence excludes 13T.
