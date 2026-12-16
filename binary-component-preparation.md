# Simultaneous preparation down to order two

Working mathematical manuscript. Hand proof; not peer reviewed. This supplements [simultaneous preparation](nonfull-edge-preparation.md). It allows an additional kind of move at order two with no inner-to-outer radius bound. In particular one cannot justify it simply by applying the earlier fixed-size argument at one more rank.

## 1. Statement and moves

Take six disjoint open sets in the real plane of dense union, each avoiding unit distance. Let Fᵢ be their closures, S(x) the list of supported labels, Hₘ the locus of lists of size at least m, and Γₓ the unit circle about x. A closed link consists of two points at distance one both in a specified Fᵢ. A high site is a point of H₄.

**Theorem.** There exists a sample terminal for the original ranks 3 through 6 and also for the rank-two moves below, with every closed link an original link. In that sample at every site with exactly two labels **both closed hues have nontrivial components through the site**. The conclusions of the earlier preparation apply, including that each final high site was high originally with its final list contained in its original list. There is no claim that a specified original site, edge or component survives.

Keep the original ranks 3 through 6 of [the preparation, §2](nonfull-edge-preparation.md). At a center p of order two allow a **rank-two fill** of an open set Ω containing p with closure in B(p,1/4). On the whole old closure allow only the two center labels. Require:

* The boundary is contained in one old closed hue d of the two.
* Outside the closed patch nothing changes. The new closed patch has list exactly {d} everywhere.
* The result is a sample and creates no closed link.

For example one may give all of Ω to d if this meets the requirements. There is no roundness condition. The old ranks above two retain their original roundness and closed-patch clearance conditions. All moves below are considered on the literal opens, including the no-move conclusion. We may use the interior of each closure as the open hue at the outset and after every step: these are disjoint and proper by the [contact tools, §1](equal-four-1-contacts.md), normalization does not change closures, and on the open complement of a closed patch it preserves the old normalized opens. Thus any available move in a normalized sample may be followed by normalization. In fact only closure data will be needed for the limiting argument.

## 2. Limit convention

Make any available move at a successor. At each countable limit λ use an ultrafilter on earlier stages containing the tails. Only an ordinary cofinal sequence and a nonprincipal ultrafilter on its indices are needed. Define preliminary open hue i as the union of all open balls which throughout an ultrafilter-large set of stages have just label i everywhere. Normalize these unions. We prove before using normalization that they form a sample.

Here are the induction assertions. They apply on every initial interval of stages already constructed.

1. Among ordinary moves of ranks 3 through 6, for each fixed ε>0 only finitely many patches with prescribed inner radius r≥ε meet a bounded window.
2. Closed links decrease globally. On any ball over an interval on which no move of rank greater than m meets that ball, Hₘ and Hₘ∩Fᵢ decrease there, for m=2,…,6.
3. At each limit every point either has a neighborhood free of H₂ on a preceding tail, or is in some Hₖ throughout a preceding tail on a neighborhood free of moves of rank higher than k. In the second alternative each support membership at the limit held on a preceding tail. In the first alternative the limit has a single label there, present for an ultrafilter-large set of stages.

At a successor assertion 2 follows from closed-patch clearance, including for rank two. Suppose we are at λ and the assertions hold strictly before it.

**Ordinary fixed-size finiteness.** Descend through the ranks from six to three only. For rank m, suppose infinitely many patches with r≥ε met a fixed bounded window. Their centers remain bounded. Take an increasing sequence of their stages with centers tending to w and stage supremum μ≤λ. Each sufficiently late such patch clears a common ball about w at every rank at least m. Work before μ. On a tail, first exclude rank six near w if it is higher than m: after one such clearance the rank cannot return by assertion 2. A later rank-six patch reaching the concentric half-ball must have its center outside the cleared ball, hence has a fixed minimum r, so pass the finitely many such patches by the higher-rank instance of assertion 1. Continue through all ranks above m, shrinking the ball at each step. Once higher patches are absent near w, a further indicated clearance persists at rank m before μ and precludes the later centers. This proves assertion 1. Rank-two fills cannot raise any of these ranks.

**Local descent.** Starting at rank six, when higher moves have been excluded on a neighborhood and tail, either w remains in the current Hₖ or at some stage it is absent. In the latter case shrink to a neighborhood missing this closed rank from then on by assertion 2. For k≥3 pass the finitely many further patches of rank k reaching a smaller concentric ball by assertion 1; their centers must be outside the cleared ball. Descend to two, where the same rank absence gives the first alternative of assertion 3 with no further step. The locus of that first alternative is dense: within any ball shrink successively to avoid each current rank on a tail, using that H₂, and thus every higher rank, is closed nowhere dense. This uses only earlier stages.

Every ball free of H₂ on a tail has a single label at each such stage by connectedness and the finite closed cover. It need not have the same label throughout the tail. The ultrafilter chooses one label for the ball. Thus the preliminary opens have dense union. They are disjoint and proper, since any conflicting points would give a common earlier stage for the two defining balls and singleton lists there are genuine. Normalize now. Each such eventually H₂-free ball has only the chosen label at the limit. Its support membership held on an ultrafilter-large set of stages.

## 3. Shielding a surviving point

Suppose w survives in Hₖ throughout a tail on a neighborhood free of moves of ranks above k, for some k≥2. If d is absent at w at a stage β of that tail, it remains absent there before λ by assertion 2. Begin at β with an open ball V about w free of d.

As in the ordinary preparation, shrink V in descending order j=k,…,3 so that no patches since β and before λ of ordinary ranks at least j whose center carries d meet the new V. Indeed suppose this exclusion already holds for higher ranks. In V, Hⱼ∩F_d cannot acquire a point after β: ranks at most j preserve its absence, higher patches touching V omit d on their entire closures, and any earlier limit with all these memberships would have them on a preceding tail by assertion 3 (a point of order at least two at such a limit cannot be in the singleton alternative). Hence no rank j center carrying d lies in V. Only finitely many patches of that rank centered with d reach the half-ball, by assertion 1. Their closed patches avoid w since w survives in Hₖ⊆Hⱼ and they clear Hⱼ. Shrink past them all.

Keep the resulting connected open ball V, including if k=2 and this descent is empty. No ordinary move can introduce d there. No rank-two fill can introduce it either. In fact, starting with V free of d, a fill targeting d that reaches V cannot have any boundary in V, because its boundary already carries d. Connectedness would force it to contain all of V in its interior. That is impossible since w survives in H₂. A fill targeting another hue cannot introduce d. At any intervening limit persistent absence of d on all of V keeps it absent by the preliminary-open definition and then normalization. Thus V remains d-free up to and including λ. This proves the tail support assertion for survivors.

Every limit closed link now held at some common previous stage arbitrarily late, since each of its two support memberships held on an ultrafilter-large set of stages. By earlier monotonicity the link held at every earlier stage. A limit membership at rank at least two, or at such a labeled rank, requires finitely many simultaneous support memberships at one point, all on a preceding tail. This proves assertion 2 at λ and completes the induction.

The process must stop at a countable stage. Otherwise the decreasing closed H₆ could drop strictly only countably often by a countable basis, and every rank-six move drops it strictly. Beyond the supremum of these countably many countable stages do the same for H₅, then H₄,H₃ and H₂. Every rank-two move strictly drops H₂. This precludes continuing through all countable ordinals.

## 4. Binary components

If p has list {h,d} and the component of Fₕ through p is a singleton, choose a small disk admitting only h,d. In some smaller neighborhood of p **no Fₕ point has an open d witness**. Otherwise take such points tending to p and open witnesses tending to a unit neighbor z. The witnesses' unit circles miss F_d, so on a fixed short arc near p each lies in Fₕ. Passing to the limit gives an h through-arc on Γ_z, a contradiction.

In a small closed disk within this clearance neighborhood the component of p in Fₕ is still a singleton. By the clopen-neighborhood property for compacta ([contact tools, §1](equal-four-1-contacts.md)) take a relatively clopen piece of this compact h part containing p and missing the outer half of the disk. Take a sufficiently small open neighborhood Ω of the piece with closure inside the disk, diameter less than one, closure in B(p,1/4), and boundary missing Fₕ. This is possible by positive separation from the compact complementary part. Its boundary has only d.

Remove the closed patch from the original opens and fill Ω with d. The union stays dense, and all boundary points still have only d in the new closed lists. Every gain of d is at an old singleton h point. A closed d witness of such a gain would be old by diameter. Approximate it by old open d points and translate the gained point by the same small displacements within its old singleton h neighborhood. This contradicts clearance. Hence properness holds and no closed link is created. This is an allowed rank-two fill, impossible at termination. Interchanging labels proves the assertion for both.

Only the final sample is asserted to have these binary components together with the earlier terminal rules. In particular this does not give through-arcs, or exclude detached pieces in addition to the components.
