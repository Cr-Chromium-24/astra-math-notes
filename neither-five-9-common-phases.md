# The switch phases agree on every edge of different five-lists

Working mathematical manuscript. Hand proof; not peer reviewed. Retain the setting and contradiction assumption of [Part 6 §1](neither-five-6-three-axes.md). We use [the repeated-triangle obstruction](neither-five-5-repeated.md) and [alternation](neither-five-8-alternation.md). In particular a five-site here means an endpoint of an edge of different five-lists, unless specified otherwise.

For a five-site Y define Σ(Y) as the set of phase angles at which both generic sender parities occur cofinally in the six-slot row about Y. The six directions use the **same absolute reference axes** at all centers. Each Σ(Y) is closed, nonempty and invariant under 60° rotation; its complement is open and dense since the two statuses are locally constant at generic phases. On any interval in that complement the sender parity is constant on generic samples, by the disjoint closed cover of the two generic cofinalities there. In what follows a whole side of one parity means such a one-sided interval up to a switch. The three sending memberships extend to the full interval and its ends by closure.

## 1. Locking at a receiving five-site

Set Y=0, with missing hue k. Take a switch and normalize angles so that on a whole side the row sends k at the three positions 0,2,4. Put Wⱼ=e_(60j) and uⱼ=e_(60j+t). In particular all six Wⱼ are high, with lists of order five different from Y's or full, all retaining k.

If X=W₀ has order five, the X row has constant parity on a sufficiently short interval of the chosen side. Indeed at any X switch of sufficiently small nonzero offset t on that side, X+u₃ is high near Y and its list is contained in the five-list of Y. Its order is at least five by alternation, hence that list is exactly Y's. Also X+u₂ is high of order at least five. It lacks k, since it is at unit distance from u₂ which carries k through on Γ_Y, and that unit line is transverse. Thus X+u₂ has the same five-list as Y. These two points and X form a repeated-list triangle: the unequal edges in it belong to the same component via X. This is impossible. So there is no such X switch, as required. The comparison applies also to W₂,W₄ by rotation.

## 2. Three identical omissions are impossible on the sending positions

Suppose W₀,W₂,W₄ all lack one hue h. They have the same five-list; h occurs at Y and at each odd Wⱼ. Indeed if the latter lacked it too, there would be a repeated triangle with Y. On a short whole side common to §1, each even center either sends h toward Y or sends h toward both adjacent odd positions, according to the parity of that row. Here sending toward a position means the corresponding rotation of its center-to-position radius carries the label on that side.

Two even centers must make the same choice. Rotate them to W₀,W₂. If both send to Y, they give true h arms at Y of bearings 270°,30° on the positive side, or the two opposite bearings on the negative side. These strictly straddle the h witness W₁ of bearing 60°. If both send to W₁, the two true directions there are 210°,90° or their simultaneous reverses. They strictly straddle the h witness Y of bearing 240° there. Both alternatives contradict nonstraddling.

## 3. Equality

Let Y,X be adjacent with different five-lists, Y lacking k. Their edge bearing belongs to both switch sets by alternation, so all phases outside Σ(Y) use directions nonparallel to XY. If an X switch occurred in the complement of Σ(Y), take an open interval about it there. The Y parity is fixed on that interval. Both X parities occur on generic samples, so take a whole side of an X switch in this interval with the X parity equal to Y's. To find it, take a same-parity generic subinterval and extend it toward a generic sample of the other parity to the first end of the interior of its parity closure. Matching generic parity holds on one side and the opposite parity is cofinal at the end.

At this end all six X positions are high of order at least five. Each of the three sending positions of the chosen X side lacks k by transversality to the corresponding Y position, which carries k throughout an open interval about this end. Thus all three have exactly the same five-list, that of Y. This violates §2 at X, with its own sending label and h there replaced by k as the common omission.

This proves Σ(X)⊆Σ(Y) and the reverse inclusion is symmetric. The equality propagates over finite paths using only different five–five edges, not arbitrarily through full sites. It asserts equality of switching sets, not that the sending parities themselves agree.