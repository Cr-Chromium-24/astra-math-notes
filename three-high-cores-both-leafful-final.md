# The final both-leafful branch forces at least three high six-critical cores

Companion and prerequisite notes: [geometric cross-unit exclusion](two-high-cores-no-cross-unit-leaf-keys.md), [independent keys and mixed triples](two-high-cores-independent-keys-mixed-triples.md), [singleton](three-high-cores-singleton.md), [terminal odd block versus leaf](three-high-cores-terminal-odd-one-leaf.md), [both leafless](three-high-cores-both-leafless.md), [many leaves](three-high-cores-many-leaves.md), [even-block parity and universal pins](two-high-cores-leafful-parity.md).
**Theorem.** Let G be a finite seven-vertex-critical graph drawn on distinct plane sites, with every marked edge unit (unmarked geometric unit pairs are allowed). Suppose the degree-six induced graph has exactly two nonempty components, both with leaves. Then its induced high graph H has at least **three distinct induced six-vertex-critical cores**.

Together with the audited singleton, both-leafless, and mixed leafless/leafful cases, this yields the same at-least-three conclusion for **every** finite seven-vertex-critical marked planar unit-distance graph with exactly two nonempty degree-six components. The cores are not claimed to be disjoint. The theorem does not assert that a seven-chromatic unit-distance graph exists or decide six-colorability of the plane.

Dependencies: the audited at-least-two high critical cores theorem; the earlier reduction under exactly two cores to the two two-leaf Gallai chains; the compatible-choice families and their fixed common triples; absence of marked cross-key memberships; the audited exact theorem that no three physical pins are present in every compatible choice for a pair of five-pin rings; and the companion geometric key lemmas showing all four keys pairwise nonunit and the two fixed triples mixed. The companion cross-unit exclusion has a 16-bit exact verification; the final argument below is analytic.

## 1. Two genuinely new pins on each side

Suppose there are exactly two high cores. Under the established residual reduction, let A={a,a′} and B={b,b′} be the two disjoint own universal high key pairs, with C and D each having exactly two leaves. A leaf's marked high-pin ring contains exactly its two own keys and three nonkeys. The two same-side leaf rings' whole physical intersection is their own key pair, by two-circle geometry. Also, no high point is geometrically unit from both keys of a side, since their two leaf low sites are already two distinct geometric common unit neighbors.

The four keys are pairwise geometrically nonunit, and every compatible union (two selectable nonunit pins from one chosen leaf ring on each side, with geometrically unit-independent physical union) contains at least one of the fixed triples

    T₁ = A∪{b′},         T₂ = B∪{a′}.

Fix any pair of opposing leaves. Their no-mandatory-triple theorem prevents T₁ from lying in every compatible union. Thus some compatible union contains T₂ but omits a site of T₁. With no cross-key memberships this choice takes exactly B from D and a′ and some nonkey x from C (the latter pair cannot also include a, or it would contain all of K). Therefore x is geometrically nonunit from a′ and both B keys. Symmetrically some compatible union contains T₁ but omits a site of T₂, giving a nonkey y in the D ring geometrically nonunit from b′ and both A keys.

For EACH of the two C leaves select such an x using any opposite leaf; let the pins be x₁,x₂. For EACH D leaf likewise obtain y₁,y₂. The x's are distinct because their marked same-side leaf rings share only A, and the y's are distinct because their rings share only B. An x and a y may provisionally be compared as physical sites; no assumption of distinctness across sides is needed in the following compatibility argument.

## 2. Too many common geometric unit neighbors

Every x_i must be geometrically unit from the other A key a. Suppose instead that x_i avoids both A keys. Fix any opposite D leaf and take any of its nonkeys y that is geometrically nonunit from x_i, if such a y exists. Since no high point can be geometrically unit from both keys of either pair, there exist a_j∈A and b_k∈B each geometrically nonunit from y. Then {a_j,x_i} is selectable at its C leaf and {b_k,y} at the D leaf. Their union is geometrically independent: x_i avoids both A and both B keys by assumption and selection; y avoids a_j,b_k by choice; a_j and b_k are nonunit because the key pool is independent; and y avoids x_i by design. This remains compatibility if y=x_i. The union has only two physical keys, contrary to the mandatory-triple condition. It follows that ALL THREE nonkeys of that D leaf would have to be geometrically unit from x_i. But they lie on the unit ring of its low center, distinct from the high site x_i, so the two-circle intersection cap is two. This contradiction proves |x_i−a|=1 for i=1,2.

For any i,j, the pins x_i and y_j must be geometrically unit from each other. If not, take the selectable pairs {a′,x_i} and {b′,y_j} at their respective leaf rings. Their union is nonunit internally and across: the two keys are nonunit; each selected nonkey avoids the opposite key by its construction; and the pair x_i,y_j was assumed nonunit. Even if x_i=y_j this would still be a valid independent physical union. It has only two keys, again impossible.

Thus the two distinct high sites x₁,x₂ have the three distinct common geometric unit neighbors a,y₁,y₂, distinct because a is a key and the y's are different nonkeys. Two distinct circles centered at x₁,x₂ with radius one cannot intersect in three sites. Contradiction.

## 3. Assemble all exactly-two-low-component cases

The preceding contradiction rules out exactly two high cores in the entire remaining two-chain branch, not just P4, P6, or any bounded chain length. The earlier case split is:
- A singleton low component is excluded under exactly two cores by the audited singleton comparison theorem.
- With both nontrivial components leafless, the audited terminal-triangle ring exclusion gives at least three high cores.
- With one nontrivial leafless component and an opposing leaf, the audited terminal/sole odd-block versus single leaf theorem gives at least three.
- If both components are leafful, a component with only one leaf would have a terminal odd block in its block-cut tree (there are at least two terminal blocks, and any terminal bridge gives a leaf), excluded by the same odd-block versus leaf argument. The previously audited two-chain reduction then treats the case with at least two leaves per side; in particular each has exactly two. The contradiction here completes that residual.

The separate at-least-two theorem disallows zero or one high core in this c=2 setting. Hence the uniform conclusion is at least three.

*AI-assisted research, independently checked; not peer-reviewed.*
