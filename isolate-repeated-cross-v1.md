# A repeated single-private row cannot face just two active edges

Candidate for independent audit. This argument uses ordinary terminality only, and does not use the candidate mixed-double exclusion or the isolated-color existence theorem.

In the [primary table setting](neither-five-1-primaries.md), take a unit edge between different five-lists Y:abcdh and X:abcdk, with neither private passage, in a high component without four–five edges. Suppose both common neighbors U,V have the same low list kab. By [the repeated-row matching](five-fork-4-repeated.md) the pairs ab,cd are active at Y, and in the standard frame Y=0, X=e₀, U=e₆₀, V=e₃₀₀, both x₂,x₄ carry k and at least one of a,b on every sufficiently small generic simultaneous offset. Use yⱼ for the list at e_(60j+t) and xⱼ at X+e_(60j+t). The row comparison gives that at opposite y-slots the union of Y-central letters has size at most three.

Take arbitrarily small generic offsets with y₁=ab, available by the primary table. Then y₄ lacks k, and also lacks at least one of a,b, by its column with x₄. The opposite union bound with y₁ forces y₄ to meet ab and retain at most one letter outside ab. Its list has at least two letters by the singleton test against Y. Hence it is **exactly** a pair consisting of one letter in ab and one in cdh. This exact generic pair is active at Y. Thus Y cannot have only the two matching edges ab,cd.

More precisely, if Y has a matched isolated active color, the robust-pentagon theorem with its direct cover clarification puts its active graph inside a pentagon. The only remaining type is a three-edge path with an isolated color. Its third edge joins ab to cd, because if the edge instead met h this would be the three-edge fork rather than the three-edge path. In particular the isolated color is **h, the private color of the nonowner Y**. On the cofinal y₁=ab samples y₄ is this unique cross pair; symmetrically on y₅=ab samples y₂ is also that cross pair. Neither a contradiction to the remaining type nor an existence assertion about repeated rows follows.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
