# No central triple arc at order five with 12,23,45 active

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** Use a sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including [binary-component preparation](binary-component-preparation.md) and the ordinary ranks. Let Y have order five with active pairs 12,23,45 among its labels. Then Γ_Y has no open arc of constant exact list a triple of its central labels. In particular each generic position on Γ_Y is either an exact active pair or contains the sixth label. There is no restriction on other activations or on the orders of neighbors. These are conclusions within that sample, not preservation of a selected site or component under preparation.

## 1. An attached member with one full sign

First suppose generally that at Y=0 an open arc has constant exact list T={A,B,C}⊆S(Y). At an interior radius n suppose B is attached and all its full directions have just one strict sign σ of projection on n. Use the definitions of [Part 1](five-fork-1-projection.md) and the [triple sign test](two-sided-triple-test.md). The following hold:

1. Neither A nor C has a true direction of sign σ.
2. At least one of A,C has a full direction of sign σ.
3. At all sufficiently close points z≠Y of order at most three with direction of sign σ, A,C cannot be present together.

For 1, an attached letter with a true direction of this sign would force both full signs for B by the triple sign test. For 3, take any contrary sequence z. Its direction projects strictly with sign σ bounded away from zero by nontangency for A. Thus z+n is on the side near n missing B: outside the closed disk of Y if σ is positive, inside the open disk if negative. This uses the radial comparison from the actual B component at Y. In an open ball about z+n only A,C are possible. Since z retains both, Γ_z in that ball has both by the singleton test. This activates AC at a site of order at most three, impossible by [ordinary terminality, §3](nonfull-edge-preparation.md).

For 2, suppose all full directions of A,C have the opposite sign, necessarily strict by nontangency. No attachment of these letters is needed. We can clear the side assigned to this opposite sign for at least one of them at an interior point q of the arc sufficiently near n. Here the assigned side is the interior of Γ_Y for positive sign and the exterior for negative sign. To check this, use the proof of [the triple sign test, §§1–2](two-sided-triple-test.md): near Y the strict full sign alone excludes closed witnesses for a gain on the assigned open side near q. The only other possible limiting witness is 2q, and locally witnesses near it have modulus at least two. Thus there is no obstacle if the assigned side is the interior.

If that side is the exterior, B has positive sign, so its support near n misses the exterior. It is impossible that both A and C occur at 2q throughout a short subarc about n: the radius-two arcs would exclude both on the open exterior near n, by transverse intersection as in the triple sign test. Thus at some q close enough one of A,C is absent at 2q. This gives clearance for that letter also in this case.

B itself has clearance on its assigned side at the same q. Indeed when B is positive the modulus argument works, and when B is negative first shorten to avoid B at 2q by [the triple sign test, §1](two-sided-triple-test.md) using attachment. In this latter case the opposite letter has the interior side, which works everywhere. Thus in either case repaint the two open radial sides in a small disk about q with the two cleared letters. Exactly as in §2 there, all gains are on cleared open sides since both already occur along Γ_Y, and the disk loses order three inside. This is a forbidden witnessed-triple move, proving 2.

## 2. The two tangent positions

Now suppose such an arc T occurs under the theorem's hypotheses. All labels have direction arcs Iᵢ shorter than 180° by [Part 1](five-fork-1-projection.md), with the angle convention there. At each of the two perpendiculars to n the three members of T are excluded on a small punctured sector by bracketing points on the arc. The other two central labels therefore occupy the two perpendiculars, one each, since neither can occur as a limiting direction on both. Use only their actual full directions for this assignment.

Suppose 2 is not in T. One perpendicular t lies in I₂. For i=4 or 5 in T, if Iᵢ contains t, the letter i still cannot have full directions of both signs on n. We check i=4, the other case by reflection and interchange. Then 0°<t≤a in the notation I₂=[−b,a] of Part 1. The whole I₄ is in (0°,180°). The genuine 4 rays just above a have the sign of directions in (t,180°), which is therefore the true sign. Any opposite full direction of 4 lies in (0°,t). In the closed sector [0°,t] its only possible companion near Y off Y is 2: I₁,I₃ miss I₂ and I₅ misses this interval. The two bounding rays lack 4 by I₄ at 0° and nontangency at t. [The binary sector lemma](binary-sector-extremes.md) would give a true 4 direction of the opposite sign. This proves the assertion.

Accordingly a letter 4 or 5 in T can have both full signs only if its direction arc contains the **other** perpendicular: a connected arc taking both signs must contain a zero. Since I₄ and I₅ are disjoint, at most one of these letters can do so.

## 3. Exhaustion

Use [Part 1, §2](five-fork-1-projection.md) on a closed half-sector of sign σ. Whenever a letter A in T different from the good attached letter B of §1 can be accompanied there, at its sufficiently near punctured points, by at most the members of a single active pair, it cannot have full directions of sign σ. Indeed the bounding rays lack A by nontangency, and the pair is absent as a simultaneous list subset at punctured points by Part 1 §3, for the three specified active pairs used here. The projected island argument gives a nontrivial A continuum through Y on that side if there are full directions there, contradicting §1 item 1.

* If 2 belongs to T, take B=2 by Part 1 §2. Neither 4 nor 5 can belong to T: the endpoints of I₂ have the strict sign σ, and genuine rays of 4 and 5 approach those endpoints in angle by Part 1 §3. This would contradict §1 item 1. Thus T=123. At either 1 or 3 on the indicated half-sector, the other is absent by §1 item 3, since all punctured lists are low by Part 1. The label 2 is also absent there at those points by punctured independence. This leaves just the possible companions 4,5 for each, contradicting §1 item 2 by the preceding paragraph.
* If T=134, then 4 has only one full sign. Indeed by §2 both signs would require its arc to contain the perpendicular carried by 5. Take B=4, which is attached. Again the only possible companions of 1 or 3 on the indicated side are 4,5 by §1 item 3 and independence from 2. This is the same contradiction. The exchange of 4,5 covers T=135.
* In the remaining case T contains both 4,5 and just one of 1,3. Take B to be one of 4,5 with just one full sign, possible by §2. The other of 4,5, say A, is attached as well, so must have both full signs by the triple sign test. Yet B cannot accompany it by punctured independence, nor the remaining member of T on the indicated side by §1 item 3. Its only possible companions there are 2 and the letter of {1,3} outside T, themselves an active pair. This again contradicts the projected island argument.

These cases exhaust T. Generic positions have locally constant lists and are low by [total disconnection of the high locus](high-link-cuts.md). No central singleton is possible against Y. This proves the theorem.
