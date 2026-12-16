# 3. The two gates and the missing exterior

Continue [Part 2](four-six-single-2-returns.md). We have X,A,V full, U,C low of list K=kP, and Y,B four with the same list PQ and sole active pair P. Both K and Q are active cliques at X. We use L=mQ and call its three letters exterior to K. No extra neighbor assumptions are imposed.

## 1. A singleton exterior graph at A

Near Y,B on Γ_X or Γ_V a generic slot is Q or uses one P letter together with some of Q, by local nonrobustness of P. Near X the slots v₁,a₄ use at most one K and one Q letter, by local nonrobustness at X. For each column j the two lists xⱼ,aⱼ together use at most two exterior letters: the translated slot uⱼ on Γ_U requires some exterior by complementary coverage, and avoids both lists. In particular a slot in either row using only exteriors is an exact pair. The following implications are immediate from the two K primaries:

       i∈x₁  ⇒  x₂=x₀=K−i,      i∈a₄  ⇒  a₃=a₅=K−i,
       i∈a₂  ⇒  x₂=a₃=K−i,      i∈a₀  ⇒  x₀=a₅=K−i        (i∈K).

We use the [gate test, AA10 §1](one-active-aa-10-fixed-shoulder.md). On a full rim, if a robust K occurs at some parameter and the opposite slot carries an exterior pair on an interval up to that parameter, translate the pair arc by the vector from the center to the triple. Its translate reaches the center on the circle about the triple. The pair is barred there off the center by transverse chords to the original arc, so the third exterior is compulsory. This gives a true arm at the center, a through-arc if the interval straddles the parameter.

In particular, when x₂,x₀ both have whole robust K, the opposite Q gates x₅,x₃ cannot reach that parameter on the same side: their true m rays at X have opposite strict signs toward A. Indeed the increasing tangents have bearings 30+t,270+t, respectively, while A is at bearing 60 from X. On Γ_A the identical two-gate test applies to a₃,a₅ with a₀,a₂ as gates, comparing toward X and using any one fixed exterior pair on both gates.

The state x₂=x₀=P is impossible. It would give x₃=x₅=Q. Continue the two P choices to an interior end; one exists by the cofinal variation at x₂. If only x₂ varies there, the actual x₂ is robust K by variation at a low point. But x₀=P persists so x₅=Q persists, giving m passage at X against A. The case with only x₀ varying is the same. If both vary, both are robust K and the two gates contradict each other. In particular **x₁ never uses k**.

The pair km is active at V. Take y₀ omitting m against V, thus carrying k by local nonrobustness of P at X. Then x₀=P, y₁=P, and x₁=Q by (1) of [Part 1](four-six-single-1-pole.md) reflected in XA, interchanging Y,B and U,C. Thus v₁=km.

There is exactly one active pair at A within L. If none, each of a₂,a₄,a₀ must use a K letter. The implications above force the same K omission in x₂,x₀,a₃,a₅. This gives the forbidden equal P choices at x₂,x₀ since x₂=P cofinally. On the other hand Q is robust at A by Part 1 (1), as is mν for some ν∈Q by [Part 2 §2](four-six-single-2-returns.md). Thus, naming Q=λν, the only exterior active pair at A is mλ. Each of m,λ,ν must be omitted individually cofinally in a₄ near X because the Q and mν incidences in x₁ supply transverse witnesses.

## 2. No iν pair returning to X

We use a variant of the [singleton test, full-six edges Part 6 §1](full-six-edges-6-projections.md) allowing four-sites at the two shoulders a₂,a₀. Suppose an exact iν pair, i∈K, occurs cofinally in a₄. Then iν is active at A. On any interval with iν carried in a₄ (extras allowed), a₃=a₅=K−i generically. The slots a₂,a₀ can therefore only be mλ or iν: they can use at most i among K, each is opposite K−i so cannot be a triple, and i has only one active partner outside K.

A pure exterior choice mλ at one of these shoulders leaves only iν in opposite tangent sectors at A. They are pure and opposite since iν is active at A. In coordinates with AX at bearing zero and U,C at ±60 from A, the central radius at a₄ has bearing t. Thus a pure exterior at one shoulder gives a true i ray along the axis 30+t, and at the other along 330+t. The choice of east or west must be common to all these rays by the witness X. On a fixed punctured side of zero, therefore, both shoulders cannot have pure exterior choices **even at different parameters**: for small positive offsets the two eastward rays have opposite strict signs toward the witness at −60, and for small negative offsets toward +60. Westward reverses both. Consequently on that side one fixed shoulder always carries i whenever a₄ carries iν on an interval.

Take a maximal interval of the central carrier iν with an interior end s. Such an end is necessary since all three K pairs occur cofinally at a₃. There is another generic choice cofinal at s losing i or ν. A pure exterior pair mλ or a triple imλ would give order at least four at a₄(s). A different K letter in the new list would also require high order there: both adjacent primary slots have whole K by the two different omissions, and a low triple at a₄(s) would share two labels with an adjacent low triple. Other exact mixed pairs using i are impossible by degree. Thus a₄(s) is high and must be full by the full-primary theorem because both adjacent positions are low. Now both adjacent positions have K by the two full centers.

On the interval side reaching s, the central slot and one fixed shoulder carry i. Put Z=a₄(s), let T be the chosen shoulder at s and W their common K neighbor on Γ_A. Translate the two arms as in the [simultaneous-arm comparison, §2](full-six-edges-4-exteriors.md). On Γ_Z use Z+(shoulder(t)−A), and on Γ_T use T+(a₄(t)−A). Both arcs approach W, avoid i by transverse chords to the original arms, and fall strictly on opposite sides of Γ_A by the 120° spacing. The former carries **both** letters of K−i since Z is full. These true arms through W force both supports near W onto that same closed side of Γ_A by nonstraddling against A. This leaves no label on the latter arc, since W has exact list K. There was no need to assume T full.

This proves the stated exclusion of cofinal exact iν pairs.

## 3. Exchanging triples

In a₄ an omission of λ now requires a triple jmν with j∈K: mν is not active at A and an exact jν is ruled out by §2. Thus mν is robust at X as well. In [Part 2 §2](four-six-single-2-returns.md) at omission of m in v₁ the slot x₁ could be an exterior pair involving m or a mixed triple involving m. The pair mν is now excluded by nonrobustness of an active pair, and mλ is excluded by activity at A. Thus we have cofinally, after naming P=ph,

       x₁=pmν,    v₁=hλ,    x₂=x₀=kh,    pλ and hν active at X.

Here the exterior in x₁ besides m must be ν since mλ is active at A. The matching at X is determined by hλ being robust there. In particular pm and pν are robust at A.

Return to any cofinal jmν triple in a₄. Its K letter j is p or k since hν is active at X. We claim that both shoulders a₂,a₀ are mλ. Indeed a₃=a₅=K−j, so each shoulder is either mλ or an exact mixed pair with j by the opposite bound. If either is mixed, a₁ avoids j and has to carry m or ν to intersect its opposite triple a₄. By column disjointness and the two-exterior bound in §1, x₁ cannot use two exterior letters. Thus x₁ has a K letter, necessarily j since the mixed shoulder forces x₂ or x₀ to omit j. But x₁ never uses k. For j=p the only possible x₁ pair is pλ, making pλ robust at A. As pm,pν are already robust there this leaves no active exterior partner of p for the mixed shoulder. This proves the claim.

If jm is not active at A then this jmν triple can end only at a high point: none of its pair subsets can occur on a nearby a₄ interval by §2 and the exterior graph. Take such an interior end of its interval; an end is required by variation at a₃. It must be full by the adjacent low positions, so a₃,a₅ have robust K there. The two mλ gates at a₀,a₂ give opposite strict ν comparisons toward X by §1, impossible.

Consequently j=k by robustness of pm at A. We have **km active at A**, and the triple kmν cofinal in a₄.

## 4. Final gates

At A the active partners of k are the two P letters and m. Its required two robust neighbors must therefore include λ. But no common kλ arcs occur arbitrarily near A on Γ_X since x₁ never uses k. Thus opposite generic slots at X cannot leave only kλ in their tangent sectors, by [binary projection, §4](full-six-edges-1-rules.md) from X to A.

Take any x₁=pmν. We have x₂=x₀=kh and each of x₃,x₅ is Q or pλ by adjacency, the matching and the opposite bound. If either is pλ then x₄ avoids pλ. If x₄ contains h it cannot use k as well by the opposite bound, so x₁∪x₄ would leave only kλ. Thus x₄ lies in kmν. But it cannot contain km by activity at V from §1, and neither kν nor mν is active at X by the cofinal kmν arcs near X in a₄. This is impossible.

Hence throughout any pmν interval in x₁ we have both x₃=x₅=Q. None of the pairs of pmν is active at X, so such an interval can end only at a high point. There is an interior end by variation at x₂. It must be full by the two adjacent low slots, so x₂ and x₀ have robust K there by the two full centers. The two Q gates give opposite strict m comparisons toward A by §1.

This final contradiction proves that **k passes through U on Γ_X**.