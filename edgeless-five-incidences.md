# No five-label pole under high separation

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use [the hypotheses and notation of the five-pole endpoint proof](edgeless-five-ends.md). In a prepared sample with no adjacent high sites we show that no partnership has a five-label pole. Notably we do **not** assume that every partnership is isolated, nor that there are no dual poles. The argument uses the parity of changes on the pentagon, with the singleton gate result of that proof.

## 1. Counting incidences

At a supposed such pole C the active graph is a five-vertex path or cycle. Keep the five pair states Uᵢ (one may be empty) in pentagon order and the exterior state K. Their only possible intersections are

                        Nᵢ=K∩Uᵢ,    Tᵢ=Uᵢ∩Uᵢ₊₁

with indices modulo five. No three meet. Call i paired if both Nᵢ and Tᵢ₊₂ are nonempty. By [the endpoint proof, §4](edgeless-five-ends.md), at least one i is paired and each of its two intersections consists of a single point.

Select any available state at each point of a fine cyclic grid of 6M points spaced 60°/M, using generic angles of [the endpoint proof, §2](edgeless-five-ends.md). Successive different states must meet for fine enough grids by compactness. A paired singleton intersection contributes exactly one change: near it only its two states are available, each the closure of its interior. On each punctured side they are disjoint, hence one state holds throughout and the two sides differ. Away from a small neighborhood they are separated. In particular this assertion works for every sufficiently fine generic grid, without requiring finitely many changes elsewhere.

Writing nᵢ,tᵢ for the numbers of changes along Nᵢ,Tᵢ, respectively, even valence at Uᵢ gives

                         nᵢ ≡ tᵢ₋₁+tᵢ  (mod 2).

The positive number of paired indices equals ∑ᵢ nᵢ tᵢ₊₂. It is even, since the two sums obtained by substituting for nᵢ are equal modulo two by cyclic reindexing and reversing factors. Four is impossible: if 0,1,2,3 were paired, n₀=t₄=t₀=1 would violate even valence. Hence exactly two indices are paired. Whenever an unpaired index has a nonempty N, the complementary T is empty and conversely.

## 2. Interval facts

Angles are in degrees. A closed interval carrying a single label has length at most 60 by transverse unit comparison. Equal length is forbidden whenever its two endpoint lists share k and a central hue, or when they share two central labels and at least one is all-central and the other is a triple of the covered types in the endpoint proof §2.

We use the following elementary consequences:

* If the union of a subfamily of states and the union of the remainder meet only at two paired singleton intersections, the first union occupies one closed interval between them. The punctured sides have opposite assignments, and neither intervening interval can switch sides.
* On an open interval using only three ordered closed states with disjoint extremes, each carrying a fixed hue, the sign of comparison at 60 is constant provided the same two consecutive states cannot meet again 60 apart and generic states are unique. This is exactly the limiting exchange argument in [the endpoint proof, §3](edgeless-five-ends.md). With K the middle state, an initial or final subinterval of K bounds the length by 120: three generic states spaced 60 apart cannot be strictly monotone starting or ending in the middle. With the same extreme initially and finally the bound is 60, by comparing near the two ends. These statements apply to restrictions of the closed sets to the open interval.
* On an open interval covered by just k and one fixed central hue the length is at most 120. Indeed in the overlap with its shift by 60 the two choices are unique and opposite: sharing both is impossible by the outside-central comparison, while a single choice at one position is a through-arc barring that label at the other. Thus the first and last portions obtained by removing 60 are constant and opposite by closedness. They cannot overlap. For length 120 the two open halves are constant opposite choices. This reasoning applies also when the two choices are K and one Uᵢ, taking a fixed central member for the latter, or directly using those two states and the outside-central comparison.

In each ordered three-state application below the extreme groups are disjoint sets of rim points. They are unions of pair states with a common central label in each group. A middle-extreme intersection repeated at 60 would repeat k and such a central label, impossible. Generic uniqueness of the three groups follows from the definition of K and disjointness of the extremes.

**A single K interval is impossible.** If it is of length at most 60, the open complementary interval has length at least 300 and uses only pairs. Inside this choose a grid segment of 4M steps of 60/M with generic starting point, as part of a full cyclic grid. Lift the selected pair indices to integers with successive changes 0,±1. Every M-step difference is congruent to ±2 modulo five by disjointness at 60; thus has absolute value at least two. They all have one sign since neighboring such differences change by at most two. The lifted displacement over the whole segment has absolute value at least eight.

If the two paired indices are nonadjacent on the pentagon, so are the two corresponding singleton T changes. Any such displacement of eight must use at least one of these steps twice: in eight successive integer edges all five residues are covered and a consecutive block of three is repeated. That block cannot miss both nonadjacent steps. This contradicts §1. For adjacent paired indices the only application has K bounded by their two N points. Those endpoints share k and a central hue, forcing length strictly below 60. In this case choose 5M steps strictly in the complement instead, giving displacement at least ten and repeating every step. This proves the required single-interval exclusions.

## 3. Adjacent paired indices

Up to relabeling the singleton changes are N₀,N₁,T₂,T₃. The parity identities give

          t₁ ≡ t₄ ≡ 1+t₀,       n₂ ≡ n₄ ≡ t₀   (mod 2).

If T₁ or T₄ is empty, t₀,n₂,n₄ are odd. Then both T₁,T₄ are empty, and so is N₃. Thus U₀∪U₁ is one interval between N₀,N₁ carrying v₁. Its length is strictly below 60 since the ends share v₁ and k. Also U₃ is one interval bounded by T₂,T₃, of length at most 60. These two intervals are disjoint. The two intervening gaps use just U₂,K,U₄, ordered as written with K adjacent to the first interval. Each gap has length at most 120, an impossible total.

Otherwise T₁,T₄ are both nonempty and N₂,N₄ empty. If T₀ occurs, N₃ is empty as well and K is one interval between N₀,N₁, excluded by §2.

If T₀ is empty, the groups U₀∪U₄ and U₁∪U₂ give disjoint closed intervals bounded respectively by N₀,T₃ and N₁,T₂. Their common labels are respectively v₀ and v₂, giving length bounds of 60. The gaps use only K,U₃ and so have length at most 120. Equality is needed throughout, putting the two grouped intervals antipodal to one another. But the one ending at T₃ has a genuine subinterval of state U₄ adjacent to that crossing; its antipodal pair choices in the other interval are U₁,U₂. Each is disjoint from e₄, contrary to the opposite-slot test of the endpoint proof. This equality argument makes no through-k assumption on a second pole.

## 4. Nonadjacent paired indices

Normalize the singleton changes to N₀,N₃,T₂,T₀. The three remaining potential pairs are (N₁,T₃), (N₂,T₄), (N₄,T₁), with at most one of each present.

Suppose T₁ occurs, so N₄ is empty. If T₃ and T₄ both occur, K is a single interval between N₀,N₃, impossible. If T₃ is empty, take the two groups U₀∪U₄ and U₃. If instead T₄ is empty, use U₀ and U₃∪U₄. In either choice they are disjoint closed intervals bounded by N₀,T₀ and N₃,T₂ respectively. Each carries one common label and the ungrouped interval has length strictly below 60: the endpoints share its pair and one is all-central. Both gaps use only K,U₁,U₂ and hence are covered by k and v₂, giving length at most 120 each. The total is too short.

If T₁ is empty, n₁,n₂ are odd by §1, so T₃,T₄ are empty. The two intervals U₀ and U₃ have the same endpoint bounds as before, each strictly below 60. On each gap use the order U₄, K, U₁∪U₂. Each gap abutting N₀ or N₃ starts or ends in K, so has length at most 120. A gap with ends T₀ and T₂ would start and end at the same extreme, giving length at most 60. Again 360 cannot be reached.

This excludes every positive paired count and therefore every partnership with a five-label pole.