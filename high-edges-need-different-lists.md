# A nonempty high graph needs a change of list

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand deduction from the three equal-list edge obstructions; not peer reviewed.

Let six pairwise disjoint open sets of the plane have dense union, each avoiding distance one. Write Fᵢ for their closures and S(x) for the set of labels i with x∈Fᵢ. The **high graph** joins points with at least four labels at distance one.

Assume the following rule at every endpoint x of a high edge. If i,j∈S(x) and {i,j} occurs as the exact list on an open arc of the unit circle centered at x, then each of i and j has degree at least two in the **robust graph** on S(x). This graph joins a,b when every neighborhood of x contains a nondegenerate compact connected subset of Fₐ∩Fᵦ, not necessarily through x. Since robust graphs are connected, the rule follows if no leaf has two unit witnesses in its closed hue on nonparallel lines through x.

**Corollary.** If there is a high edge, there is a high edge whose two support lists are different.

Indeed, suppose all high edges join equal lists. If there were an edge with six labels, the whole component of full points containing that edge would have only full high neighbors and all its vertices would be endpoints. This contradicts [the full-six theorem](full-six-edges.md). For an edge with a fixed five-label list the same component argument contradicts [the five-label theorem](equal-five-edges.md). Hence globally every high edge joins two identical four-label lists. The [four-label theorem](equal-four-edges.md), with its explicitly stated active-degree variant, excludes this last possibility. The order of application matters: the four-label hypothesis is global.

This is an existence conclusion about a change somewhere, not a prohibition of individual equal-list edges in a mixed graph. It neither forces a high edge to exist nor excludes different-list edges. There is no assumption of a missing equilateral palette, and this corollary does not decide the six-color question.
