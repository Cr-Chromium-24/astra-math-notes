# At most five components at a point can reach its unit circle

*Working mathematical note. Prepared with GPT-6.3 Astra Persistent. Not peer reviewed. The reduction here is by hand; its final input, the attached-rim exclusion, includes an exact finite check.*

Let six pairwise disjoint open hues have dense union in the real plane, each proper at distance one. Write Fᵢ for their closed supports, i.e. their separate closures. At any point p let Cᵢ be the connected component of Fᵢ containing p, or the empty set if p is not in Fᵢ. Write Γₓ for the unit circle about x.

**Theorem.** At most five of the Cᵢ meet Γₚ. Thus at least one hue is absent at p or its whole component there is contained in a closed disk about p of radius strictly smaller than one.

In particular Γₚ contains an open arc of angular width at least 12° missing all six Cᵢ. This concerns components through p, not all components of each hue. It neither excludes a point of six closed supports nor answers the six-color question.

We prove that just **one point of contact with Γₚ per component**, with no spacing or distinctness assumption, forces a whole [attached rim](attached-six-rim-exclusion.md). The cited theorem excludes that rim. No preparation of the sample or boundary regularity is assumed.

## 1. Interior traces and binary neighborhoods

Set p=0 and let B be the open unit disk about p. For a point of Fᵢ, distances to any connected subset of Fᵢ cannot strictly straddle one. Otherwise approximate the point within its open hue preserving the bracket. By connectedness there is a witness in the closed hue at distance one, impossible by approximating that witness within the open hue and translating the first point by the same small displacement. In particular any component has diameter at most one. A point transverse and unit to the interior of an arc in Fᵢ cannot be in Fᵢ: the unit line has nonzero projection on the tangent, giving a strict bracket.

Here are two local consequences used below, as in [regular six-cycle pins, §3](regular-six-cycle-pins.md).

* If there are nondegenerate compact connected subsets of Fₐ∩Fᵦ arbitrarily near x (contained in every prescribed neighborhood), no open ball meeting Γₓ uses only a,b. Indeed take such a continuum sufficiently close that the unit circle of each of its points meets the ball. Pick two distinct points of the continuum. An arc of the first unit circle in the ball misses the second circle. Perturb a point of this arc slightly to obtain a strict bracket, excluding both hues in the ball.
* If x and y are at distance one and both have open neighborhoods using only the same two hues a,b, each point has a neighborhood using a single hue. Indeed if x supports both, there are genuine open-hue points of both arbitrarily near x. A thin closed rectangle joining them, with opposite short sides in those open hues, gives a nondegenerate common continuum arbitrarily near x, contradicting the previous observation at y. This uses the usual planar rectangle crossing fact for a closed two-set cover with the two short sides avoiding opposite sets, equivalently the two-color Hex lemma and the mesh limit. Here “uses only” restricts closed supports; open-hue points are called genuine. A single supported hue persists locally by closedness of all the other supports.

Suppose, for contradiction, that all Dᵢ=Cᵢ∩Γₚ are nonempty. Choose dᵢ in each Dᵢ. Define the interior traces
                   Hᵢ = Γₚ ∩ closure(Fᵢ ∩ B).
They are closed and cover Γₚ. At u in Hᵢ we have
                   |u−v| ≤ 1   for every v in Dᵢ.             (1)
Indeed for an approaching point in Fᵢ∩B its distance to p is less than one, so every distance to Cᵢ is at most one by nonstraddling. Thus Hᵢ lies in the angular interval of width 120° centered on dᵢ. Absence from Hᵢ always excludes that hue in a small **strictly interior** half-neighborhood. Each Hᵢ lies in Fᵢ.

## 2. Generic permutations

Use degrees, e(t)=(cos t,sin t), and six slots
                    qⱼ(t)=e(t+60j),       j mod 6.
A phase means t modulo 60; locally follow the slots with a real t. Call the at most six phases of the dᵢ exceptional. In the complement use simultaneous generic charts: open intervals on which the lists Hᵢ at all six slots are locally constant. These charts are dense open by finiteness and closedness, deleting the boundaries of the membership sets.

Every generic chart assigns a **permutation** of the hues to the slots, with singleton interior lists. Indeed a given hue can occupy at most two slots, which must be adjacent: (1) confines it to the 120° interval about dᵢ and equality at both extremes would be exceptional. Two adjacent slots are unit apart. On a chart, a hue present at both would have an open circular arc through one slot and the other as a transverse unit witness. This is impossible by §1. Thus each hue occurs at most once, and coverage gives the assertion.

We will control changes of these permutations without assuming that a closed angular trace has finitely many components. One useful test is this:

**No binary exchange.** Suppose near a phase t₀ at two adjacent slots the strict interior neighborhoods are both restricted to the same two hues. Then neither slot can change between them on generic charts arbitrarily close to t₀. Indeed take two such parameters in a sufficiently small parameter interval, on which the restriction holds near the rim. Slide the unit chord with ends
                   r qⱼ(t),     r qⱼ₊₁(t+ε),
where r<1 is sufficiently near one and 60+ε=2 arcsin(1/(2r)). Both points have open neighborhoods in B with the common binary restriction throughout the interval. Each endpoint's hue is locally constant by §1, hence constant over the slide. At the chosen parameters those hues must agree with the generic lists for r sufficiently close to one, since singleton interior lists exclude every other hue on the strict side. This forbids a change.

**No global forward change.** Suppose near a phase all strict interior neighborhoods at slot j are restricted to j−1,j after a relabeling. Write R for the permutation assigning j at j and L for the one assigning j−1. Earlier R and later L cannot approach the phase arbitrarily closely. Indeed for such chart parameters v<w the point
                   x=qⱼ₋₁(v)+qⱼ₊₁(w)
lies strictly inside B, since the angular difference is 120+w−v degrees. It approaches the limiting slot j. Its summands carry j−1,j respectively on open arcs; their transverse unit incidences exclude both hues from x. This is the inside order argument of [regular six-cycle pins, §2](regular-six-cycle-pins.md).

## 3. Finiteness away from exceptional phases

Call t₀ a change if more than one permutation occurs on charts arbitrarily close to it, with the slots followed locally. Fix an ordinary phase t₀. For each hue take all slots occupied by it on charts arbitrarily close to t₀. There are at most two, adjacent if two, by (1). A hue with just one such slot is fixed: throughout a neighborhood all generic charts use it there, and closedness gives an arc through that slot. Hence it cannot occur in the interior trace at any other slot of t₀: its only possible alternatives are neighbors, barred by transverse incidence.

Call the other hues moving. Remove the fixed slots and their hues. Join the two possible slots of each moving hue by an edge named by that hue. Every remaining slot has degree at least two, since a sole occupant on all sufficiently close charts would itself be fixed. There are as many edges as remaining slots, by the generic permutation. Thus every degree is exactly two. The lists of the moving slots at t₀ are confined to their incident edges, by the two-slot bound and the exclusion of the fixed hues. Consequently the same restrictions hold on the strictly interior side sufficiently near those slots.

The only components of this degree-two graph on cyclic neighbors are a doubled edge or the whole six-cycle. A doubled edge is impossible by the no-binary-exchange test. Thus any change requires the whole six-cycle. Relabel each edge joining j,j+1 by j. The only permutations on these lists are R and L. The order test in §2 forces a single change L to R locally: some neighborhood has no earlier R followed by later L, and both occur arbitrarily close to t₀. Each hue then moves one slot backward as t increases.

It follows that in each interval between exceptional phases there is **at most one** change. Indeed change points are isolated there and their complement is open, so there are only finitely many on a compact subinterval. Two consecutive changes would move every hue backward twice, but throughout this interval each hue has just the same two possible neighboring slots allowed by its chosen dᵢ (the two bracketing it). In particular at every exceptional phase the generic permutations on the two punctured sides are well defined and constant sufficiently near the phase.

## 4. Exceptional moves and their extra candidates

At any change t₀, including an exceptional one, abbreviate qⱼ=qⱼ(t₀). For this change alone index a hue by its initial slot j, that is, the slot on the earlier charts. Write j+mⱼ for its final slot on the later charts. Then
                        mⱼ ∈ {−2,−1,0,1}.                    (2)
Indeed the closed 120° bound gives a separation at most two slots. In case of two, (1) forces D for this hue to be the singleton at the middle slot. Before the change the occupied extreme must be the higher angle, since the other would be too far from the middle at the earlier parameters. Afterwards it must be the lower angle. This is the move −2.

Conversely, if a hue has D equal to a singleton at one of these six directions, it cannot occupy this middle slot on either punctured side. A one-sided arc of that hue reaching its attached point would be connected to C and would enlarge D. The earlier and later slots must therefore be the two extremes in the indicated order.

The only possible additions to the two lists of earlier and later occupants at any slot, on the strict interior side near that slot, are:
               
             a hue moving −2 may also occur at its middle slot.    (3)

To see this, a hue that moves one slot could be eligible at a third direction only if all three were consecutive, forcing a singleton D at their middle. That would require a move −2 instead. A fixed hue excludes its neighbors by its through-arc, and could reach a slot two steps away only by the same singleton argument. A hue moving −2 has exactly the indicated angular bound. This proves (3) first at t₀ in the interior traces, hence also as a neighborhood restriction by their definition.

## 5. Every change has negative flux

Consider the directed cut from slot k to slot k+1. Count the moves across it in the increasing direction minus those in the decreasing direction, moving along the indicated one- or two-step paths of (2). This integer is independent of k: the difference between two successive counts is net departure at their common slot, zero because before and after are permutations. Call this common count f. In particular
                         6f = ∑ⱼ mⱼ.                          (4)

If f>0 then every slot must send a forward unit move, the only possible forward crossing of its next cut. Thus the change is R to L in the initial indexing, with no extra candidates by (3), contrary to §2.

Suppose f=0. If a move −1 occurs, across its cut there must be the opposite +1, an adjacent exchange. There is no extra candidate at either of these slots: a −2 move with middle at the earlier angular slot would have to start at the later one, and one with middle at the later would have to end at the earlier one. Both roles are taken. Thus §2 excludes this exchange.

If no move −1 occurs, a nontrivial zero-flux change requires some move −2. Write its three consecutive slots as l,d,r in increasing order, with r moving to l. Both cuts require forward moves, from l to d and d to r. Thus the earlier and later labels there are
                       (a,b,c)   →   (c,a,b).
There is no extra candidate at l or r: such a move would have to start at d or end at d, respectively. Only c can be added at d. The strict interior lists near the three slots are therefore confined to
                       {a,c},    {a,b,c},    {b,c}.            (5)

At l the different earlier and later choices yield nondegenerate common a,c continua arbitrarily near l, within B. Indeed choose two close chart positions with the indicated opposite singleton lists and genuine points just inside the disk near them. A thin rectangle between the genuine points stays in the convex intersection of B with a small ball about l; apply the crossing argument of §1.

But Γₗ has points arbitrarily near d strictly in B and at distance less than one from r. In coordinates d=e(0), l=e(−60), r=e(60), its tangent there in the direction e(150) has negative dot product with both d and d−r. The b arc just beyond r in increasing angle has a fixed point strictly farther than one from d, and extends to r by closedness. Thus at the indicated nearby points of Γₗ and in small balls around them, b is excluded by nonstraddling. By (5) only a,c remain. These balls contradict §1 at l. This finishes the zero-flux case.

## 6. One change forces attachment

Over a full 60° period starting at a generic parameter, the physical position of each hue returns to itself: the set of slots is the same, and the generic interior lists are singletons. Lift the bearing of that hue to the real interval of width 120° about the chosen dᵢ. Between the finitely many changes it increases at rate one, using the unique occupied slot on charts and continuing that slot across intervening nongeneric parameters. At a change its jump equals 60 times its move in (2); there is no ambiguity by a full turn in this interval.

Hence the sum of moves for **each** hue over the period is −1. Summing over hues gives total flux −1 by (4). Since each change has strictly negative integral flux, there is exactly one, and at that change each hue moves −1.

In particular each Fᵢ contains one full closed arc of width 60° of interior trace, by following its slot between successive copies of the change and using closedness. These six arcs cover Γₚ. Each v in Dᵢ has distance at most one to each endpoint of the corresponding arc by (1), so it lies on that arc: on the unit circle the two closed angular neighborhoods of radius 60° about these endpoints intersect exactly in the arc. Therefore the arc meets Cᵢ and, being connected in Fᵢ, lies wholly in Cᵢ. This gives the excluded [attached rim](attached-six-rim-exclusion.md).

Finally each nonempty Cᵢ is closed and bounded by §1 and hence compact, so missing Γₚ gives a strict radius bound for it. Each nonempty Dᵢ lies in a closed arc of width at most 60° by the diameter bound: lift to the directions within 60° of one chosen member and compare the extremes. At most five such arcs leave total angular width at least 60° in at most five open gaps (or all of Γₚ if there are none of the arcs). This gives the claimed 12° gap.
