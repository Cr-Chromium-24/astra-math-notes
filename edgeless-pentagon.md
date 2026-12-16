# Five-center exclusions in a pentagon

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use the [prepared edgeless assumptions and five-center states, §§2–4](edgeless-five-ends.md). By those results and [the four-path exclusion](edgeless-four-wall.md), the active graph at any center C=0 of order five is a four-cycle with an isolated vertex, a five-path or a pentagon. We rule out the last two here. No finite computation is needed.

## 1. Hexagons and exchanged pairs

In either case complete to a pentagon eᵢ={i,i+1} modulo five, with e₄ missing for the path. Recall Uᵢ is the closed pair state (empty for a missing edge), K the exterior state, Nᵢ=K∩Uᵢ and Tᵢ=Uᵢ∩Uᵢ₊₁. By five-center states §4 and [five-pole exclusion](edgeless-five-incidences.md), Nᵢ and Tᵢ₊₂ cannot both occur. There is no threefold intersection.

Use generic six-slot words with positions 60° apart and all memberships and lists locally constant in angle. Choose any available pair state or K at each slot. Adjacent letters have disjoint carried sets, opposite pairs intersect, and at any meeting of generic-word closures the neighboring carried unions share at most one label, in the language of [the gate patterns](pentagon-gate-patterns.md). Indeed at a slot unchanged between the two words there is no overlap with either neighbor's choices by the adjacent test. At two adjacent changed slots the limiting lists are triples of types N or T. Two N's cannot share k and a central hue; with at least one T the complementary-coverage comparison of five-center states §2 applies. Thus all the word and meeting rules of gate patterns hold, using the actual nonempty N,T as allowed changes. Every generic word has some K by the run argument in gate patterns §2.

We shall use this exchange rule also for the four-cycle. If x,−x belong to the pair states of disjoint pairs R,S respectively, and one angular side at x has an actual R-state arc, let d be the unaccounted fifth central hue. Then there is a one-sided d-arc through C of limiting secant σJx, with σ the sign of that angular side and J the positive quarter-turn. Indeed for u on that side near x, R is excluded at z=u−x by transverse intersection with the through-pair at u. Also z lies on Γ_{−x}, and S alone cannot cover its list since the pair is robust at −x and singletons in S are forbidden against −x. Thus d is compulsory at every such z as the exterior hue is absent near C.

Take three equally spaced radii x₀,x₁,x₂, with one-sided arcs of R of the same angular sign at x₀,x₁, and S at −x₀,−x₁. Then neither x₂ nor −x₂ can carry d: the two d-arcs at C have strictly opposite projections against each such witness. If the pattern R against S repeats with a third arc at x₂, the three secants give both projection signs against *any* unit witness, impossible by [preparation, §3](nonfull-edge-preparation.md). All these contradictions use nonstraddling on actual connected arms through C.

## 2. Changes between pair states

We first exclude two exceptional situations:

* no T occurs;
* the five-path with no T₀,T₂, allowing T₁.

In the first case take the individual nonempty Uᵢ as groups. In the second take the three groups

                   L=U₀,     M=U₁∪U₂,     R=U₃.

These are disjoint closed groups carrying fixed labels (M carries 2). A point in one of them belongs to K exactly on the group's boundary. At positions 60° apart any two present groups are different: if one is interior use its through-label, and if both are boundaries use the k comparison. Individual pairs in such positions are disjoint unless a T occurs there, by the same reasoning.

In the first case, two disjoint pairs cannot occur at 120° spacing at generic positions. In the second case that assertion holds for L and R in either order. Otherwise consider the nonempty proper open set of starts for which both specified groups are interior at that spacing. The middle slot 60° from both must be in K: a pair there would have to miss four labels. At a boundary start the two groups persist and at least one also lies in K. The middle slot remains in K but cannot be interior to it by the k witness just obtained. It must therefore also carry a pair state, and cannot be T. The two specified groups are individual pair states not incident to T. Thus the middle pair would again have to miss four labels, impossible.

**Opposite K's.** Suppose a generic word has them. It is (K,a,b,K,c,d) in pair indices. In the first case the disjoint pair states a,b must both meet each of c,d by the 120° and opposite comparisons. In a pentagon there is just one edge meeting both of two disjoint edges, impossible since c,d are disjoint.

In the second case the possibilities up to slot rotation and reflection and reversing the path labels reduce to

                  D=(K,0,2,K,0,2).

Indeed the disjoint pairs of indices are 0,3 or 0,2 or 1,3; for a,b=0,3 opposite intersection and the 120° restriction force c,d=1,2, impossible, while a,b=0,2 force c,d=0,2. The last case follows by path reversal.

A different word meeting D must be D′=(3,K,1,3,K,1). To see this, if neither K changes, neither 0 can change, nor then either 2. If a K changes, it cannot become 0 or 1: the following 0 would have to become K, giving adjacent unions sharing k,1. Nor can it become 2 since the preceding 2 would have to become K, again violating the union test. Thus it becomes 3. The preceding 2 must become 1 since a change to K would give shared k,3. Consequently the preceding 0 becomes K and the other initial K must change; repeating gives D′. Path reversal together with slot reflection j↦1−j interchanges D,D′, proving the reverse restriction as well. But the meeting graph of generic words is connected and the word family closed under rotation, as proved in gate patterns §1. The one-step rotation of D is neither D nor D′. This rules out opposite K's.

**Changing parity.** Each generic word therefore has all K slots in one parity. This parity is independent of the choices, since on generic slots K excludes pair states. Let Pᵢ be the closure of the generic angles with parity i entirely in pair states, i=0,1. They cover the circle, are proper by rotation and meet. Near a meeting all six slots have fixed groups whenever in pair states, by disjointness and closedness, and at the meeting all six have groups. Each parity separately inherits the generic 120° restriction by approximation, and neighboring groups must differ.

In this fixed-group neighborhood we may choose **either** parity and take a one-sided interval of it ending at a meeting, possibly not the original meeting. Indeed each generic angle persists in one exclusive region locally. Both exclusive regions therefore accumulate at the meeting. Take a component of the complement of the other closed set ending within the neighborhood. By density and closure, all three fixed groups of the chosen parity hold throughout the interval, giving one-sided arcs whenever the groups are individual pair states.

In the first case write X₀,X₁,X₂ for the three equally spaced chosen pairs at the endpoint and Y₀,Y₁,Y₂ for the pairs at the respective antipodes. The X's pairwise intersect and Xⱼ misses Yₗ for j≠l. Two X's agree since a pentagon has no triangle. If all three agree, two Y's must agree as only two pentagon edges avoid a given pair. Otherwise at the two repeated indices the Y's must avoid the union of both different X's and hence agree. In either case renumber so X₀=X₁ and Y₀=Y₁. If X₂ differs from the repeated pair it supplies the leftover hue d of §1 since it misses Y₀, and likewise if Y₂ differs from Y₀. If neither differs the triple exchange of §1 applies instead. Both are impossible.

In the second case each parity uses at most one of L,R. If both parities use M, each does so exactly once at opposite slots (adjacent groups differ). The two remaining slots of each parity use one outer group, different across parities. Start the exchange of §1 on either parity: with the repeated L and R pairs the leftover label 2 occurs in its third position M, impossible. Otherwise one parity consists entirely of one outer group, say L. Choose its one-sided interval. At the endpoint all opposite slots have available a pair of index 2 or 3. In fact any M there either is T₁ or cannot use index 1 against a neighboring L. Both possible indices give pairs disjoint from index 0. Two agree, so the same exchange contradiction as in the first case applies. This proves both exceptional exclusions.

## 3. The remaining gate patterns

On a five-path both T₀,T₂ must now occur. If just T₀ occurred among the two then N₃ would be excluded, leaving U₃ unable to meet any other state, impossible by connectedness. The other case is symmetric. The allowed N indices are therefore contained in {1,2,4} and the missing letter 4 allows no pair change. This is regime 2 of the gate patterns, impossible.

On a pentagon the set I of nonempty T indices is nonempty by §2. Every i∈I has another index in I at cyclic spacing two, since Uᵢ₊₃ must meet another state but Nᵢ₊₃ is excluded. Size two gives I={0,2} up to relabeling, again regime 2 since both pair changes of letter 4 are excluded. Size three gives three consecutive vertices in the step-two pentagon, say I={0,2,4}; then N₂,N₃ are forbidden, so U₂∪U₃ cannot meet any other state. Size four leaves just one possible N and at least one pair change forbidden, regime 1. Size five leaves no N, impossible since K and pair states both occur.

This eliminates the five-path and pentagon. The four-cycle remains for a separate argument.