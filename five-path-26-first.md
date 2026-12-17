# Two positive equal ends: the first changes cannot be paired

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [Part 23](five-path-23-outer.md), [Part 24](five-path-24-events.md) and [Part 25](five-path-25-thresholds.md), including their component assumptions. The issue here is the last possible type of two double-private low primaries when both first outcomes of the [primary alternatives](five-path-primary-alternatives.md) fail.

Recall the frame Y=0:abcdh, X=e₀:abcdk and primary lists ahk,chk at U=e₆₀,V=e₃₀₀. At phase 0°<t<60° the two middle slots on Γ_Y are the upper n=e_(60°+t) and lower −n. On generic samples a slot sends k (extras allowed) or has an exact list of class A (ad,ah), C (bc,ch) or B (bd). By Part 23 the upper slot starts sending and ends in C, and the lower starts in A and ends sending. Start and end mean all generic samples on a sufficiently short end interval. A change involving A is a common limit of generic A and generic non-A samples on that same slot; similarly for C.

## 1. Counting changes

Every change involving A or C is high by Part 24 §§3–4. Count incidences by **site**, not just by phase. There are at most two changes involving A in total across both tracks:

* At most one can be retaining, by Part 25 §1.
* All the others have t=p by Part 25 §3. There cannot be two of these, because a nonretaining lower one excludes b at the upper, and any nonretaining upper one would retain b, omitting only c.

Likewise there are at most two changes involving C, using t=q and the exclusion of d at the lower slot by a nonretaining upper one. This reasoning allows equal thresholds, simultaneous events, and sites initially counted in both tests.

On any interval avoiding the changes for a class on one track, its generic membership there is constant: the two relative closed sets of limits cover the interval and are disjoint. At each isolated change this status toggles, since otherwise the opposite status could have no generic samples approaching the change (generic samples are locally constant). Thus on a track with different start and end statuses there is an odd number of changes. A track with that class absent at both ends would need at least two changes to use it at all.

It follows that A occurs only on the lower track, up to a single exit phase α. Likewise C occurs only on the upper track, after a single entry phase β. Both phases are strictly inside the interval.

## 2. Strict order

The two labels a,c are robust at Y: a has active neighbors d,h and needs two robust neighbors. Fix a direction in the intersection of the full direction arcs Iₐ and I_c. By Part 23 §1 its bearing is 330°+r with 0°≤r≤60°. Its projection onto n is sin(r−t).

At any generic A occurrence, all of Iₐ must project strictly positively on n. This uses the strict full signs on the activating radius, together with the true direction 90° of a, reversing both signs if the radius is −n. At generic C all of I_c must project strictly negatively on n by the true direction 270° of c. Hence α≤r≤β.

In case of equality both antipodal sites at that phase would be high. If the lower is nonretaining it excludes b at the upper; if the upper is nonretaining it excludes d at the lower. Neither exclusion is possible since each site retains b,d by Part 25 §§1–2. Both cannot be retaining either. Therefore

                              0°<α<β<60°.

## 3. An actual sending interval

At the lower point H=−e_(60°+α) the list contains h: it is retaining or omits only c. At the upper point −H we claim **k holds through the point on Γ_Y**, and also at all earlier phases on this track.

If Y is not cyclic this follows by closure, since before β neither A nor C is available at the upper slot and B is never available. For cyclic Y use Part 25 §4: by the strict order the two phases must be α=p₀, β=q₀, and B cannot occur before α. We need to bar B also on a short interval to its right.

If H is nonretaining then b is absent at −H by Part 25 §3. If H is retaining, the chosen true hb contact direction of bearing 150°+p₀ is the left tangent of Γ_H at Y. Only h,b can approach in that direction by [the cyclic fan, §§1–2](neither-five-3-contact-fan.md), and both are retained by H. Thus there is an actual hb arm on Γ_H at Y. It is strictly outside the unit disk of −H off Y, while the true b direction 90° points into that disk. This again excludes b at −H. By closedness, B is unavailable near that upper point. This proves the claim, without converting a cofinal sender by itself into a through-arc.

In particular X−H lacks k, by the transverse horizontal witness test against the arc just found: the radius −H is not horizontal.

## 4. Comparing the ends

Exchange Y and X by a half-turn about their midpoint, renaming a,c and h,k by interchange and keeping b,d fixed. This preserves the normalized frame, shifts the slot indices by three and keeps the phase parameter t. Apply §§1–3 in that frame and write α′ for its first change. We may take α≤α′, by exchanging frames first if needed.

If α<α′, the upper track in the exchanged frame gives h through X+H on Γ_X by §3. Its transverse horizontal witness H carries h, impossible. If α=α′, the lower change in the exchanged frame requires k at X−H, again impossible by §3. This finishes the contradiction.

## 5. Component consequence

Start with **any** retained component 𝒟 containing an edge, as defined in the [primary alternatives](five-path-primary-alternatives.md). If its first two outcomes fail, the antecedent gives an edge with two low double-private primaries, and every edge has two spanning active paths and low primaries either double-private together or disjoint in list. [Parts 19–20](five-path-20-horizontal.md) require distinct third letters at the two doubles. [Parts 21–22](five-path-22-one-split.md) require two positive equal ends. Parts 23–25 and §§1–4 above have excluded those ends under exactly this component assumption.

Thus in this same 𝒟 some matched vertex has an isolate in its active graph, or some edge has a high primary. The argument does not forbid two double-private primaries on a prescribed edge when either outcome holds. Neither the different-five-list case nor the plane six-color problem is decided here.