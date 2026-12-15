# At a six-hue point, one component has its limiting directions in less than 60°

*Working mathematical note. Prepared with GPT-6.3 Astra Persistent. Not peer reviewed. Hand proof.*

Let six pairwise disjoint open hues have dense union in the real plane. Each hue is proper at distance one: no two of its points are at that distance. Let Fᵢ be their separate closures, and suppose p belongs to all six. Write Cᵢ for the connected component of Fᵢ through p and define
               
       Rᵢ = { lim (xₙ−p)/|xₙ−p| : xₙ ∈ Cᵢ ∖ {p}, xₙ → p },
               
using all convergent direction sequences. These are compact sets of directions. A singleton component has no such direction; conversely a nontrivial component gives at least one, by connectedness and compactness of the direction circle. A singleton component need not make p an isolated point of the whole closed hue.

**Theorem.** For at least one i, Rᵢ is contained in a circular interval of angular width strictly smaller than 60°. The empty set is allowed.

In particular six components cannot each have two limiting directions separated by at least 60°. This is a local necessary condition. It does not assert that a six-hue point occurs, or that all six components there would have such spreads. To use it as an exclusion of general six-colorings would require further arguments forcing the forbidden geometry in this model or disposing of the other cases.

We use the hand [regular six-cycle exclusion](regular-six-cycle-exclusion.md) in just one place: six successive true pair contacts through p cannot have respective limiting rays at the six bearings of a regular hexagon. A true contact of two hues means a nondegenerate compact connected subset of their intersection through the indicated point. We do not use the finite attached-rim check. The permutation method is related to [the radial component argument](six-radial-components.md); its needed steps, including a different treatment of isolated angular candidates, are given here.

## 1. Signs and contacts

Set p=0 and write Γₓ for the unit circle about x. A genuine point of a hue belongs to the open set. The closed hues cover the plane. For a point of Fᵢ, distances to any connected subset of Fᵢ cannot strictly straddle one: otherwise approximate the point within its open hue, retaining the bracket. A unit witness on the connected set is impossible by approximating that witness in its open hue and translating the first point by the same small displacement. In particular no point in a closed hue is at transverse unit incidence to the interior of an arc in that hue: nonzero projection of the unit line on the tangent would give a strict bracket.

We record three consequences.

1. Suppose there are nondegenerate compact connected subsets of Fₐ∩Fᵦ in every neighborhood of x. Then no open ball meeting Γₓ uses only a,b. Indeed choose one such continuum so close that every unit circle centered on it meets the ball. For two distinct points of the continuum, an arc in the ball of the first circle misses the second circle. Perturb a point of the arc inside the ball to get a strict bracket against the two centers, barring both hues. Equivalently, at every point of Γₓ the supported hues are **not contained** in {a,b}, by closedness.
2. A binary change in a half-neighborhood of a rim point gives such common continua. Namely, if on the chosen strict side only a,b are possible nearby, and there are arbitrarily near points with one and the other as sole side candidates, take genuine points there in a small flattened half-box. A thin rectangle joining them, with opposite short sides in the respective open hues, gives a common continuum joining the two long sides. Here and below we use the usual planar rectangle crossing fact for a closed two-set cover whose opposite sides miss opposite sets, equivalently the two-color Hex lemma and mesh limit. If two unit-separated points both have full open neighborhoods using only the same two hues, each has a single supported hue, constant nearby: if both were supported at one, the same rectangle argument there would contradict item 1 at the other.
3. If the half-box has exclusively a on one punctured bottom side and exclusively b on the other as **side traces**, the change gives a true contact. Indeed in the closed half-annulus between concentric small half-boxes around the switch, the two bottom segments avoid the opposite side traces. Apply rectangle crossing between the inner and outer box boundaries, using closures from the chosen side. Keep the outer boundary fixed and pass to a Hausdorff limit as the inner size tends to zero. Moreover if there is a through-arc of a third hue c on the rim, then Γₓ is covered by the three hues other than a,b,c. Otherwise some open ball meeting it uses only those three. A smaller ball still meeting it, off the line normal to the through-arc, excludes c by transverse incidence, contradicting item 1.

## 2. Two sets of angular permutations

From here on measure angles in **slots of 60°**. Let e(t) be the direction of bearing 60t degrees and
                         qⱼ(t)=e(j+t),    j mod 6.
Write J for positive rotation by 90°. A phase is t modulo 1; locally we follow the six slots for real t. For directions at p use the convention that coordinate θ means the physical ray **−e(θ)**.

Assume for contradiction that none of the six Rᵢ fits in an interval shorter than one slot. Each contains two directions separated by at least one slot. Indeed if all pairwise separations were smaller, lift to the interval of one slot on each side of a member and compare the two extremes, using compactness.

At u on Γₚ take the **interior trace** to be the hues approachable at u from strictly inside Γₚ, and the exterior trace analogously. Equivalently take closures of the intersections of Fᵢ with the strict sides. Both lists are nonempty and the membership sets are closed. Absence from a trace excludes the hue in a small strict half-neighborhood on that side. The union of the lists is the full support at u by approximation within the defining open hues.

If an interior approach uses i, the whole Cᵢ lies in the closed unit disk about u by nonstraddling against p and passage to the limit. For an exterior approach it avoids the open disk. Thus if the exterior trace at e(t) or the interior trace at −e(t) contains i, every angle θ of Rᵢ in the convention above satisfies
                            dist(θ,t) ≤ 1.5                     (1)
in circular slots, by projection on limiting rays.

Accordingly the possible angles for each hue on either list (shifting the interior list by a half-turn) are confined to one common interval of length at most 2, by intersecting the two semicircles from the separated directions. An antipodal pair instead restricts the hue to two isolated angles and cannot occur: off those angles the hue would be unavailable, and the other five cannot fill six generic slots by the argument just below.

Use simultaneous generic charts, open intervals where all lists at the six slots are locally constant. They are dense open by finiteness and closedness, deleting boundaries of membership sets. Enlarge any shorter bounding intervals to length 2 for the permutation argument. Call their endpoint phases, together with the endpoint phases of all the original length-2 intervals, exceptional; these are finitely many. On charts away from them each hue can occur at most once in each set of six lists. Indeed at most two slots are allowed, adjacent if two; and a hue on adjacent slots of one chart would have a transverse unit incidence with its arc. Thus both the interior and the exterior choices are permutations, with singleton side lists. A fixed assignment on all generic charts of an interval supplies full closed-hue arcs there by density and closedness.

We will also need directions of the **whole Fᵢ** approaching p. A generic singleton exterior choice at u gives a short radial segment in Fᵢ from u strictly outward, by the side restriction. For points in Fᵢ sufficiently near p the farther point of this segment forces distance at least one to u. Hence (1) holds for all their limiting directions. The same applies to any arc in Fᵢ ending at u from strictly outside, and with signs reversed for interior approaches giving inward segments. Bounds for these directions pass to endpoints of the angular intervals of generic choices.

## 3. Changes and flux

Work with either set of permutations, in the actual rim coordinates. Two tests suffice to control changes off the exceptional phases.

**No binary exchange.** If two adjacent slots at a phase have strict side neighborhoods restricted to the same two hues, neither can change on charts arbitrarily close to the phase. Slide a unit chord with ends
                        r qⱼ(t),   r qⱼ₊₁(t+ε),
where r is sufficiently near one on the prescribed side and 1+ε is the unit-chord angle at that radius, in slots. The binary restrictions hold in full neighborhoods of the two points throughout a small parameter interval. Each hue is locally constant by §1, hence constant over the slide. Two chosen generic parameters with different lists would contradict this for r sufficiently near one, by the singleton side restrictions.

**Order.** Suppose each slot j near a phase on the prescribed strict side can use only j−1,j after relabeling. Denote the choice j−1 by L and j by R. The only permutations on these lists are all L and all R. On the inside, earlier R and later L cannot approach the phase arbitrarily closely: for parameters v<w use
                       qⱼ₋₁(v)+qⱼ₊₁(w).
It lies strictly inside Γₚ near slot j; the summands carry j−1,j respectively and exclude both by transverse unit incidence. On the outside, earlier L and later R are impossible by the same argument with the later parameter at j−1 and the earlier one at j+1.

A change is a phase with different permutations on charts arbitrarily near it, following the slots locally. At an ordinary phase, each hue occurring in only one slot on all sufficiently near charts is fixed there and has a through-arc. It cannot be an extra candidate in any other slot: any alternative is adjacent and excluded by that arc. Join the two possible slots of each other hue by an edge named by that hue; these slots are adjacent. On removing the fixed slots, there are as many edges as remaining slots by the generic permutation. Each remaining slot has degree at least two, since a sole occupant would itself be fixed. Thus all degrees are two. These are the actual upper lists for the strict side near the phase: no moving hue could be in a third slot. A doubled edge is impossible by no binary exchange, so a change requires the full six-cycle. The order test forces a single local change, each hue moving one step backward inside or forward outside.

In particular the changes are finite. On each interval free of exceptional phases there is at most one change: on compact subintervals there are finitely many, since changes are isolated there and their complement open. Two consecutive forward changes of a hue would increase its angular lift by more than 2, and two consecutive backward changes are impossible while its two allowable adjacent slots are fixed. The allowable pair stays fixed on each such interval by the enlargement in §2. Thus each exceptional phase has constant generic choices on each sufficiently short punctured side.

At any change let mⱼ denote the move of the earlier occupant of slot j. The length-2 bound gives
                         mⱼ ∈ {−2,−1,0,1}.                     (2)
For a separation of two the earlier point must approach the upper extreme from below and the later the lower from above, so the move is −2. Besides the earlier and later occupants the only possible **extras** at a slot, as strict side candidates, are these:

* A −1 move from k to k−1 can supply k+1 or k−2, not both.
* A −2 move can supply its own middle slot. On the **exterior** even this is impossible. The arcs approaching its two extremes go toward the middle from either side. A point near the middle strictly outside Γₚ is farther than one from at least one extreme (add the two closed disk inequalities and use that their unit vectors sum to the middle vector). The corresponding arc excludes this hue by nonstraddling.

A +1 move cannot supply a third slot, since the earlier and later punctured arcs would exceed the length bound together with that slot. A fixed hue excludes neighbors by transverse incidence and cannot reach two steps away with its two-sided arc. These are neighborhood restrictions by closedness of the side traces. The fixed-hue argument also shows that between changes the side traces have **no nongeneric additions**, since every occupied slot continues through any intervening phase. Thus the punctured side arcs used at binary changes really are exclusive in those side traces.

The **flux** f across a cut k to k+1 counts forward crossings minus backward ones, along the indicated paths in (2). It is independent of the cut by conservation at each slot, since both assignments are permutations. Thus 6f=∑mⱼ. Over a full period starting at a generic parameter each hue returns to its physical position. Its angle lifted into the length-2 interval increases continuously at rate one between changes, with jumps exactly its moves in (2). The lift can be continued along the occupied slot across all nongeneric parameters between changes, by density. Hence each hue has total move −1 and the total flux is −1.

## 4. Zero-flux events and the interior order

At a zero-flux change a −1 move must have the reverse +1 across its cut, an exchange. A −2 move requires two +1 moves on its cuts, a block (+1,+1,−2). These blocks are disjoint, with all other positions fixed. Each exchange requires an extra at one endpoint by the binary test. A middle extra in a three-slot block cannot help an exchange, so only the −1 moves can supply the extras. There are as many of them as exchanges and each supplies at most one. Thus every exchange gets just one extra at one endpoint, and every −1 supplies one.

At the other, binary endpoint the exchange gives common continua arbitrarily near it by §1. The unit circle about that endpoint, near the receiving endpoint on the chosen strict side, must therefore carry the extra hue. This gives a short arc by transversality.

For the interior this is impossible. Normalize the receiving endpoint to d=e(0), its binary partner to l=e(−1), reflecting if necessary. The supplier occupies r=e(1) just after the change: it moved from slot 2 to 1. Its arc at r has points strictly farther than one from d. Yet Γₗ just inside Γₚ near d has distance less than one to r: its tangent of bearing 2.5 slots has negative projection on both d and d−r. This contradicts nonstraddling.

With no exchanges in an interior zero-flux event, take a three-slot block l,d,r in increasing order with these coordinates. Its earlier and later occupants are
                         (a,b,c) → (c,a,b).
Only c can be added at d, with no extras at the ends. At l the binary change of a,c again gives common continua arbitrarily near l. Thus Γₗ just inside Γₚ near d must carry b. The b arc at r just after the change excludes it exactly as above. Hence no interior change has zero flux.

A positive-flux change requires every move +1, impossible on the inside by the order test. The total flux is −1, so the interior has exactly one change, at which every hue moves −1 by its total move. In particular its generic choices form **six consecutive arcs of length one**: follow the occupied slots between copies of the change. This conclusion does not claim that the arcs are attached to p.

## 5. Exterior locks and the form of negative events

Call a label locked if all limiting rays at p of its whole closed hue, in the convention of §2, are confined to a one-slot interval. Both ends must then be attained by Rᵢ by hypothesis, and the center is unique. Two exterior angular positions two slots apart with the whole-hue restrictions of §2 give a lock at their midpoint. In particular every −2 move is locked by the two generic arc limits. At a zero-flux exterior event, every −1 move is locked too: it supplies an extra, and the exterior arc from §4 gives the whole-hue restriction there.

Six locks are impossible. Their intervals would cover the direction circle at p and hence tile it exactly. Around a common endpoint of consecutive intervals take a small angular wedge. Sufficiently close to p only the two corresponding hues are possible there by the limiting-direction bounds; its two side rays each force their respective hue. Rectangle crossing in a radially truncated wedge gives a common continuum joining the two radial levels. Let the inner level tend to zero with the outer fixed and pass to a Hausdorff limit. This is a true contact through p with the common endpoint as limiting direction, since that is the only shared direction of the cones. All six edges give the forbidden [regular six-cycle of true contacts](regular-six-cycle-exclusion.md).

An exterior change of flux −2 would lock all six. Thus if there are N positive changes, all with moves +1, there are N+1 of flux −1. A label not locked has nonnegative moves at flux zero and never moves −2. Since its total is −1, it must move −1 at every negative event and be fixed at every zero-flux event.

Fix a flux −1 event, normalizing its phase to 0. Shift the final positions forward one step. The altered permutation has flux zero with moves −1,0,+1,+2. The reversed block argument of §4 gives a cyclic tiling by the following **original** moves:
                         A=(−1),   B=(0,−2),   C=(+1,−2,−2).

Every label in B or C is locked. Here are the direction bounds from the positions before and after the change:

* An A at j gives the whole-hue interval [j−1.5,j+.5].
* A B starting at j has its second label locked with center j. The first center is strictly in (j−1,j+1), by the whole-hue restriction from the two-sided exterior arc through j.
* A C starting at j has its last two centers j,j+1. The first is strictly between these by the two arc portions just below j and just above j+1.

Indeed a lock with center h allows exterior positions only within one slot of h, by (1) at its two ends.

Each pair of consecutive A at j,j+1 requires an extra at j. Sum the later unit vector at j−1 and the earlier one at j+1. This gives exterior points approaching j whose summands exclude both incident hues. If only one extra is available it locks the supplying label: take equal small offsets with opposite signs to trace an exterior radial segment at j. Only A at j−1 or j+2 can supply, giving a center j−1 or j+1 respectively if locked by this test.

* With all A, each column needs an extra, each supplier contributes at most once, so all six lock. No run of exactly two consecutive A is possible.
* With no A all are locked. With one A the rest are B,C. The three cones of C together cover just two slots, B covers strictly less than two by overlap, and A at most two. This is insufficient.
* With three A place C first, then A at 3,4,5. The gaps at 3,4 lock A₅ at center 4 and A₃ at center 3. The remaining A₄ has interval [2.5,4.5], and the C cones are within [−.5,1.5], leaving directions uncovered.
* With four A place B at 0,1. The gaps at 2,4 lock A₄ and A₃ both at center 3. The gap at 3 needs A₂ or A₅. If A₂ can supply, its **component** rays must be in [1.5,2.5], by (1) at the extra and the opposite extreme. But if the first B center is h∈(−1,1), directions in (max(.5,h+.5),1.5) can use only A₂ by all the other cones. Each such ray has a short segment from p in that closed hue by exclusion of the others, so is a component ray as well. Contradiction. Reflection rules out A₅.

Five A cannot tile with the available other blocks. The remaining two A must be separated by B blocks, so each negative event has the form B,A,B,A, namely
                           0,−2,−1,0,−2,−1.                  (3)

## 6. Timing and the one-negative case

Keep phase 0 for a negative event. Name the earlier occupants of its six positions
                      Y₀, X₀, U₂, Y₃, X₃, U₅.
The X labels are locked at centers 0,3. Write the two Y centers as s,3+h, where −1<s,h<1. In the gap (.5,2.5) between the X cones there is an interval of length
                      2−max(0,s)−max(0,−h)
forced in U₂. In the opposite gap an interval of length
                      2−max(0,−s)−max(0,h)
is forced in U₅. These are obtained by subtracting the two Y cones. Every direction in each open interval gives a short segment of the corresponding component, as above. The sum of lengths is greater than 2.

Distinct negative events require disjoint pairs of X labels since a −2 move fixes the center and its phase. With at most five locks there are at most two such events.

Suppose first there is just one; then there are no positive events. If both U labels are unlocked they are fixed through all intervening zero-flux changes, at slots 1 and 4 on 0<t<1. The remaining two separated pairs of slots cannot accommodate a three-slot block, and an exchange in one pair could get no extra from the other (§4). With no changes apart from (3), the totals for the X labels would be wrong.

Thus exactly one U is locked; rotate by three slots to make this U₂. The first length above is at most one, so 0<s<1 and −1<h<0, and the full gap (3.5,5.5) is forced in U₅. Its component rays force its shifted interior trace into [4,5] by (1). The six full interior arcs therefore start at integers. Index them by their shifted positions: call the label on −qⱼ(t), 0<t<1, label j. In these labels
                       (0,1,2,3,4,5)=(Y₀,U₂,Y₃,X₃,U₅,X₀).
Indeed a center strictly in (j,j+1) can carry a whole shifted interior arc with integer endpoints only there. This places Y₀,Y₃. For U₂ the forced interval [.5+s,2.5+h] confines its center to [2+h,1+s] strictly in (1,2). This leaves the indicated positions for the X's.

At sites q₁(0), q₂(0), the table of the two sides is now
               
             site           interior change      exterior change
               1                  3→4                  5→1
               2                  4→5                  1→3.
               
There are no side extras there. On the exterior only a moving U could supply; U₅ is unlocked with rays of spread 2, and U₂ has noninteger lock center. On the interior the only possible suppliers at this phase are the integer-centered X labels. X₀ at shifted [5,6] could add shifted 1 and X₃ at [3,4] could add shifted 2, actual slots 4 and 5.

Each site therefore has four common pairs arbitrarily close, by the two binary changes and the two incident rim arcs. At site 1 they are 34,15,35,14; at site 2 they are 45,13,14,35. By §1 on the unit circle about the first site, where 0,2 are absent, the support must contain **13 or 45**. For the second it must contain **15 or 34**.

But the primary slot q₃(t) just after 0 carries 0,2, by the interior order and (3). Add this unit vector to both sites: both translated points are transverse unit witnesses to those two primary arcs, hence lack 0,2. The two translated points themselves are unit apart, so on a generic angular subinterval their supports are disjoint by transverse incidence. This is impossible since each of the first two required pairs meets both of the second two.

## 7. The two-negative orders

Only two negative events remain to consider. The second requires another antipodal pair of lock centers, forcing s=h≠0. Indeed a locked U₂ has center in [1,2] by (3), U₅ similarly in [4,5], with neither having an opposite partner among the Y's; both U's locked would give six locks. Reflect if needed to take 0<s<1. Both U labels are now unlocked by the two forced intervals of length 2−s. Thus they have the −1 moves in both negative events. At s the Y labels move −2 and the X labels are stationary. There are no zero-flux changes: each would require a −2 or a −1 supplying an extra, hence a lock centered at its phase. The available phases are already 0,s. The one positive change is at u with 0<u<s: Y₀ must first move from slot 0 to 1 before moving −2 about center s.

For this case index the hues instead by their exterior word immediately after 0, namely
                      (0,1,2,3,4,5)=(Y₀,U₂,X₃,Y₃,U₅,X₀).
The generic exterior words at slots 0 through 5 are
             
                 0<t<u             012345
                 u<t<s             501234
                 s<t<1             513240.                     (4)

For the interior, consider first the shifted roles at −qⱼ(t). The component rays of U₂ include [.5+s,2.5], so its shifted angle is restricted to [1,2+s], and U₅ has the opposite restriction. Throughout s<t<1 these two are fixed at 1,4. Therefore the single backward interior change is at v with 0≤v≤s. For 0<t<s the possible roles for X₀,Y₀,U₂ are respectively (5,0),(0,1),(1,2), with the other three opposite. Thus only 012345 or 501234 is possible there by cycling around the slots. Since U₂ must be at 1 after the change and at 2 before, the shifted word is 501234 up to v and 012345 afterwards, including if the change is at one of 0,s. Equivalently the actual generic interior words are
             
                 0<t<v             234501
                 v<t<1             345012.                     (5)

At either negative event the exterior switches are binary: the X or Y label moving −2 cannot supply a middle extra by §3, and the two U labels have too wide a component spread to contribute an extra.

## 8. An outward test if 0<v<s

Put A=q₁(0), B=q₂(s). At A the exterior changes 5→1, with 3 through inside; at B it changes 1→3, with 5 through inside. Thus Γ_A and Γ_B are both covered by 024.

Set X=A+B. We use three forced arcs:

* At Y=B+q₀(0) hue 4 has a through-arc on Γ_B. Indeed just before phase 0 the primary slot 0 carries 0,2 (the two terminal entries at slot 5 in (4),(5)), and just after it again carries 0,2. These summands exclude both hues.
* At Y′=B+q₂(0) hue 0 occurs on the short arc B+q₂(t), t>0, since the second summand carries 2,4.
* At Y″=A+q₁(s) hue 2 occurs on the short arc A+q₁(t) just before s, since the summand carries 0,4.

All summand exclusions are transverse since the root and the summand have distinct phases on these intervals. Each arc extends to its endpoint by closedness.

At X the through-arcs at A,B,Y exclude 3,5,4 respectively, also in a neighborhood. For the last incidence X−Y=q₂(0) has nonzero projection on the tangent at Y. Take x=(1+ε)X for sufficiently small ε>0.

Its distance to A exceeds one, barring 1 by the right arc at A, which has points strictly nearer than one to X since B·JA>0. Its distances to both Y′,Y″ are strictly below one. Indeed Y′−X=q₃(0), Y″−X=q₀(s), and both have positive projection onto X of bearing (3+s)/2 slots. Yet the indicated 0 and 2 arcs have points strictly farther than one from X: the derivatives of squared distance in increasing angle have the signs of q₃(0)·Jq₂(0)>0 and q₀(s)·Jq₁(s)<0, respectively. Thus 0 and 2 are also barred by nonstraddling. This exhausts the hues.

## 9. Double pin at a tied endpoint

It suffices to handle v=0. If v=s replace angular coordinate θ by s−θ and relabel each old hue i as −i−1. This interchanges the two negative events and sends u to s−u, with the orders (4),(5) now having v=0.

At each aᵢ=qᵢ(u) the inner through hue is i+3 and the exterior changes i→i−1, a binary transition by the no-extra rule for +1. Thus Γ_{aᵢ} is covered by i+{1,2,4}. For 0<t<u record the candidates in this triple, relative to i, at
                       aᵢ+qᵢ₊ₖ(t),      k=0,1,2,3,4,5.
The summands qᵢ₊ₖ(t) carry i+k and i+k+3. The lists start as
                        124, 2, 14, 124, 2, 14.
On simultaneous generic charts, choices on consecutive columns are disjoint by transverse incidence; so are choices on consecutive rows i,i+1 keeping the second summand fixed (decreasing k by 1). For this last incidence transversality follows from 0<t<u<1. Thus columns 0,3 lose 2. The forced 2 at columns 1,4 removes relative 1 at columns 0,3 of the next row. Consequently the relative word on every row is
                          4,2,1,4,2,1.                        (6)
This gives actual closed-hue arcs on the full open t interval by density.

Now consider bₖ=qₖ(0), k=2,5. At b₂ the interior change is 4→5 and the exterior change 1→2, giving paired arcs 14 and 25. At b₅ the interior and exterior roles are reversed. Both changes are binary on their respective strict sides. On the exterior this follows from §7. On the interior the only possible extra suppliers at phase 0 are the X labels. In shifted coordinates they occupy [5,6] and [2,3] respectively, with possible extras only at 1 and 4, actual slots 4 and 1.

Thus the four pairs 12,45,14,25 have nondegenerate common continua arbitrarily near each bₖ, the first two by binary crossing and the others on rim arcs. At any point of Γ_{bₖ} lacking 0,3, the supported labels must include 15 or 24 by §1: they cannot be contained in any of the four indicated pairs.

Put a=a₀, Wⱼ=a+qⱼ(0) and
                        yₖ(t)=bₖ+q₀(t),       k=2,5.
At t=u this is Wₖ. Before u the point yₖ(t) lacks 0,3 by its second summand, and after u it lacks 5,3. Use the short arcs of (6) on Γₐ starting at Wₖ₋₁ and Wₖ₊₁. They carry 2 and 4 respectively; the first has points strictly closer than one to Wₖ, the second strictly farther.

For k=2 the distances from yₖ(t) to Wₖ₋₁ and Wₖ₊₁ both increase through one as t passes u: the derivative signs are those of q₃(0)·Jq₀(u) and q₁(0)·Jq₀(u), both positive. For k=5 both decrease, by the antipodal vectors. Thus 4 is excluded just before u and 2 just after when k=2, and conversely when k=5. In either case the diagonal rule forces **5 before u**, and **0 after u** (otherwise neither diagonal could be present).

Take a true exterior contact K of 0,5 through a, available by §1. For each k the distance from yₖ(t) to a passes strictly through one at u (derivative sign qₖ(0)·Jq₀(u) nonzero). On the two sides yₖ(t) carries one of the two hues of K. By nonstraddling, the entire K therefore lies in the closed unit disk about the limiting point Wₖ and outside its open disk. This pins K to both Γ_{W₂} and Γ_{W₅}, impossible.

This rules out the last order and proves the theorem.
