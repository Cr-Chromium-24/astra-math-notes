# The two-triangle obstruction: cancellation in each real gap

Working mathematical manuscript. Hand proof. Not peer reviewed.

Keep the setting and signed lifts of [the two-triangle fan](edgeless-two-triangle-fan.md). We exclude the last two rows 5941 and 7100. The conclusion together with the preceding casework is that in the prepared edgeless sample there **cannot be a high site**. Forcing a high site is a separate input, not used here.

All angles are in degrees. Use indices i modulo three and the cyclic labels aᵢ=2i, bᵢ=2i+3 modulo six. Set

         A={a₀,a₁,a₂},    B={b₀,b₁,b₂},
         Pᵢ=A∖{aᵢ},       Qᵢ=B∖{bᵢ},       Mᵢ={aᵢ,bᵢ}.

The active pairs are all these pairs except possibly M₀. On sufficiently fine generic meshes of angular step 60/N take the active selections and lifted weights of the fan proof §4. Recall x(t) has bearing t+90; a triple at t refers to the rim list at x(t).

## 1. The transition graph

Use the graph whose vertices are the active pairs and whose edges are the different unordered nonstationary transitions actually used on one mesh. The graph is connected and spans every vertex. Internal P-changes require triple A, internal Q-changes require B; these have absolute weight two. All remaining changes are Mᵢ–Pⱼ or Mᵢ–Qⱼ with i≠j, of absolute weight one by the fan numbering.

By [the alternating cycle test, §3](edgeless-full-graph.md), the only complementary triples that can occur together anywhere on the rim are A and B: the robust graph at C is exactly their alternating six-cycle. Thus

                        Mᵢ–Pⱼ  and  Mⱼ–Qᵢ,   i≠j,

cannot both occur since their triples are complementary with mixed lists. Counting a missing link as absent, there are at most six edges involving an M.

If neither A nor B occurs, at most six edges cannot connect eight or nine vertices. If both occur, they are unique antipodes with exact constant pairs on the two punctured sides of each. There is at most one change of each internal kind and each is traversed at most once on a sufficiently fine mesh avoiding those points. Indeed internal changes must concentrate there by compactness, and a change in the resulting short neighborhood must cross the unique site. So the graph has at most eight edges and at least eight vertices. On a tree the total weight of a closed walk is zero. In the unicyclic case all edges off the cycle have zero net count; the signed count around the cycle is a common integer by flow balance. There must be an internal edge, and this once-used edge cannot be a bridge, so that integer has magnitude one. The absolute total weight is at most 8+2=10, contradicting 12.

After interchanging A,B if necessary we may assume only A occurs. Use the fan indexing with these names.

## 2. Rooted excursions

Delete the internal P-changes. Each remaining component has exactly one Pᵢ as its root, and every closed walk there has weight zero. In fact with all three M's, identifying the three P's gives a connected graph on seven vertices with at most six edges and hence a tree without parallel edges. Undoing the identification proves the assertions.

If M₀ is missing, Q₁,Q₂ require the edges M₂–Q₁ and M₁–Q₂, since B does not occur. These veto M₁–P₂,M₂–P₁ by §1. Thus all external vertices can attach only to P₀. Apart from the two leaves Q₁,Q₂ the external graph lies on the square P₀–M₁–Q₀–M₂–P₀. Its edge weights have magnitude one; the sum around the square is a multiple of six since each weight is the change of the sum of the two labels modulo six. This multiple is zero, proving the assertions also here.

Assign each mesh position its root index. The only changes of root are actual Pᵢ to Pⱼ steps. An excursion from Pᵢ back to Pᵢ within its component returns with the very same lifted indices f,h. Indeed the sum f+h is unchanged. For fixed sum the condition 2≤h−f≤4 allows the two possible f values to differ by at most one, while the two labels of Pᵢ are two apart modulo six.

Let Iₛ be the fan sectors and put, on the projective circle of circumference 180,

                      Wᵢ=I_{bᵢ} mod 180,    Jᵢ=I_{aᵢ} mod 180.

A position selecting Pᵢ has tangent angle t in the interior of Wᵢ, because the two members of Pᵢ are the cyclic neighbors of bᵢ with opposite signs. More precisely, for h=f+2 the lift inequalities put t+180 in the interior of I_{f+1}; for h=f+4 they put t in the interior of I_{f−1}. The identical lifts at the two ends of an excursion thus put both angular endpoints in the very same **real** interval of length below 180. All intervening angles lie in that interval too. Every non-P position is on such an excursion since the only entries and exits of a component are at its Pᵢ. Hence on every sufficiently fine mesh,

                   root i at angle t   ⇒   t mod 180 ∈ Wᵢ.          (1)

The rooted graph may be taken separately for each mesh.

## 3. Cores and gaps

The three Wᵢ cover the projective circle by (1) on arbitrarily fine meshes. At an interior direction of I_{aᵢ}, its antipodal direction must therefore belong to a B sector. That sector cannot be adjacent to I_{aᵢ}, since each sign semicircle must contain a whole available sector (fan §3). Taking limits from angles avoiding all endpoints gives

                              Jᵢ ⊆ Wᵢ.

The interior of Jᵢ meets no other Wⱼ: one lift is interior to I_{aᵢ}, and the other is then interior to I_{bᵢ} by the interval inclusion. The three cores Jᵢ have positive lengths and disjoint interiors.

A selection Qᵢ requires the tangent angle to be in the interior of Jᵢ by the neighbor separation used for Pᵢ in §2. Thus Qᵢ must be rooted at Pᵢ. This contradicts missing M₀, since then Q₁,Q₂ are rooted at P₀.

With all three M's present the three branches are precisely

                            Pᵢ–M_{σ(i)}–Qᵢ,

where σ is a permutation without fixed points. Indeed each Qᵢ belongs to a distinct component and needs an intervening M; there are only three M's. Only the displayed edges are available in each branch.

Order the cores along the projective circle. Between two successive cores Jᵢ,Jⱼ is the closed gap Kᵢⱼ=Wᵢ∩Wⱼ, possibly a single point. To verify this, outside the cores both lifts lie in B sectors, necessarily different since their lengths are below 180. No triple W intersection is possible: on the real direction circle any two B sectors are separated by a positive A sector. Each Wᵢ is a proper arc containing its own core and no other core interior, hence can extend only into the two neighboring gaps. These facts give the indicated intersections including endpoints. The circumference 180 is the sum of the three core lengths and the three gap lengths. The arrangement repeats on the real line at period 180.

## 4. Cancellation in one actual copy

Fix one **real copy** of Kᵢⱼ going from core Jᵢ to core Jⱼ. On a sufficiently fine mesh the signed number of root changes i→j minus j→i through this copy is one. Indeed begin and end near fixed interior points of the two cores, with only roots i,j possible between by (1). Changes occur within one mesh step of their common gap by (1) and §3. Different copies and different gaps are unambiguous for fine meshes since all cores have positive length.

Write Xₘ for the selection at angle tₘ. Fix ε=−1 or +1 and compare with Yₘ=X_{m+εN} at offset ε60. At any root change of X both old and new X are P states. Neither corresponding Y can be a P state since any two P states intersect, whereas simultaneous neighbors are disjoint. In particular Y cannot change root on that step.

**Cancellation claim.** Of the X root changes through this copy, those where the Y root equals one of the two affected roots have net count zero.

Consider maximal runs of consecutive mesh positions with the two roots equal. At such positions the selected states are P_d,Q_d in some order for that root d, since the middle state of the branch intersects both. The order and d are constant on the run: P_d,Q_d cannot change directly into one another and the Q slot cannot change root in one step. Equality cannot persist through the whole mesh as all roots appear. At either boundary of a run only the P slot can change root, so it does. Consequently the changes being counted are exactly the boundary steps of runs with X=P_d and Y=Q_d, restricted to the prescribed gap copy.

Both boundary steps of each such run use the **same real gap**. Throughout the run tₘ lies in one real copy of W_d and tₘ+ε60 in one real copy of J_d. The copies cannot change since lengths are below 180 and the step can be made smaller than the positive spacing between copies. Translate this latter copy by a fixed multiple of 180 so it is the core of the very copy of W_d containing the X angles. The current angle minus the translated neighboring angle is constant with absolute value at least 60. Thus throughout the run the current angle is either at least 60 to the right of that core's left endpoint or at least 60 to the left of its right endpoint, with the same alternative throughout. In the first case neither boundary change can be through the preceding gap, in the second neither can be through the following gap, since changes occur within a mesh step of the gap. Both changes therefore use the same real gap and have opposite signs there. This proves the claim.

After these cancellations there is a change with Y in the third root k, since the net count is one. At least one of the two Y selections in that step is Q_k. Otherwise both would be M_{σ(k)}, impossible because its A-label belongs to the union Pᵢ∪Pⱼ=A and corresponding neighboring slots must be disjoint. Passing to a limit on finer meshes gives a position in this copy of Kᵢⱼ supporting the entire triple A, whose ε60 translate is in J_k modulo 180.

Apply the argument **separately** to the two signs, not necessarily at the same point. We obtain t,s in the fixed real gap Kᵢⱼ, both carrying A at their own x(·), with

                   t−60 mod 180 ∈ J_k,     s+60 mod 180 ∈ J_k.     (2)

## 5. Length equality

Put κ=|Kᵢⱼ| and a=|J_k|. The projective distance between t−60 and t+60 is 60. By (2) and the triangle inequality it is at most a+κ. Summing over the three gaps gives equality throughout, since the lengths sum to 180. Hence a+κ=60 and κ<60.

Represent t−60 and s+60 in one real copy of J_k. Their difference in that order has absolute value at most a=60−κ and is congruent to 60+t−s modulo 180. Since −κ≤t−s≤κ<60, the only possibility is the difference a with t−s=−κ. Indeed the unshifted number is at least a, and subtracting 180 gives at most −120+κ<−a. Thus t is the left endpoint of this very gap copy, and t−60 the right endpoint of a copy of J_k.

Every right core endpoint is the left endpoint of the next gap. We proved that the left endpoint of **every actual copy** of every gap supports A, not merely one of the two lifts of a projective point. Hence both x(t) and x(t−60) carry A, contradicting the [shared-pair test](edgeless-full-graph.md). This excludes both remaining active graphs.