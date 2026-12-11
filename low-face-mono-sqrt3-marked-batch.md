# Four additional low-face profiles force distinguished $\sqrt3$-monochromatic pairs

Private proof batch. This is a family of finite **marked** obstructions, not an unmarked palette exclusion. Here a hue is called mono-present if two distinct sites of that hue are at distance $\sqrt3$. All statements below are for ordinary proper six-label colorings of the algebraic or real plane with the indicated allowed unit-triangle palette mask; bits index triples lexicographically from zero.

| Mask | Necessary ordinary conclusion |
|---|---|
| $241500$ | At least three distinct hues are mono-present. |
| $98285,229101$ | Hue $4$ or hue $6$ is mono-present. |
| $131064$ | Either hue $2$ is mono-present, or each of $3,4,5$ is mono-present. |

These are in addition to the separate $90043$ theorem forcing hue $5$ or $6$ mono-present. Each simultaneous absence prohibited by the table has a finite inconsistent subsystem of exact algebraic site, unit-edge, triangle-palette and marked pair constraints by compactness; no finite size or vertex extraction is claimed.

## 1. Two previously justified reductions and the exact rows

Let $A$ be the set of mono-present hues of an ordinary allowed-profile coloring. Transfer the input to a weak sample preserving all same-hue $\sqrt3$ bans for labels outside $A$, using the arbitrary-displacement conditional pair products and the universal priority-max selector. This is exactly the two-site transfer in [90043-ordinary-mono-sqrt3-marked-exclusion.md](90043-ordinary-mono-sqrt3-marked-exclusion.md), and applies to any number of label bans at the same radius. It neither assumes nor asserts that positive marks survive.

In the audited universal normalization rows below, every directed support null is listed with the one order $123456$; direct absorptions need no exterior moves. These are the only actual directed color substitutions used to make dense genuine opens:

| Mask | Directed nulls | Direct absorptions |
|---|---|---|
| $241500$ | all 15 unordered pairs, larger source | none |
| $98285,229101$ | all other 13 pairs, larger source | $4\to1,\ 6\to5$ |
| $131064$ | all other 14 pairs, larger source | $2\to1$ |

In the first case, every constant essential-support-list chamber already has a singleton list. Thus the original weak sample is genuinely open on a dense open union and needs no changes. In the other cases the actual moves never add any label except the listed destinations. Unmarked directed-null arguments may use separate comparison samples: their conclusions apply to any weak sample with the unit/triangle laws whether or not that comparison keeps the marks. The **actual** dense-opening sequence preserves same-hue $\sqrt3$ bans for every label not in $A\cup D$, where $D$ is empty, $\{1,5\}$, or $\{1\}$, respectively. This follows from single-source direct absorption and monotone shrinkage of the other phases, as in $90043$. No arbitrary marked normalization is invoked.

In a genuinely dense-open sample let $G$ be the actual robust support graph, with edge $ij$ if the genuine closed supports share a nontrivial compact continuum. Apply the audited 2-connectivity theorem. If an actual edge $ij$ has a two-edge matching as common rooted link, the synchronized matching theorem and midpoint roof straddle prove that some fully genuine $\sqrt3$-pair uses $i$ or $j$, by the final tiny translation of the flexible center into its roof hue. Thus $A\cup D$ covers every such actual matching edge. Another required support incidence will be used below: each actual two-edge-matching link $\{ab,cd\}$ has at least one actual cross matching, $\{ac,bd\}$ or $\{ad,bc\}$; if both internal pairs $ab,cd$ are impossible, **both** cross matchings are actual. For the latter, the four alternating words of the two branches occur at the same true center by the matching theorem and cycling indices. In their synchronized word graph the two internal edges are absent, and each cross matching supplies exactly two edges connecting these opposite states. With only one cross matching the word graph would have two separate components, contrary to its required connectivity.

## 2. Individual conclusions

**Mask $241500$.** Its twelve faces are exactly those triples containing a doubled pair from the partition $\{1,6\},\{2,5\},\{3,4\}$. The other member of a pair is its mate. An internal-macro support edge is impossible: the individually pruned rooted links are just the two other mate-pair edges, both bipartite. For each support edge between two different groups, the common rooted link consists exactly of the third group's mate pair and the cross pair of the two unused mates in the first two groups. In particular all actual support edges are matching edges, so $A$ is a vertex cover of $G$.

Since $G$ has minimum degree two, $|A|\ge2$. If $|A|=2$ and its hues lie in different groups, then the mate of either one in the complement has at most one available neighbor within the cover, impossible. So $A$ would be one entire mate pair. Take any support edge from that group to a second group; such an edge exists by the degree condition. Its common matching is the third-group mate pair and the unused cross pair in the first two groups. Either required cross matching includes an actual edge between the second and third groups. Neither endpoint is in $A$, contradicting that $A$ covers $G$. This proves $|A|\ge3$. The supporting incidence argument uses only the exact structure of this twelve-face list, not a numerically chosen support graph.

**Masks $98285,229101$.** For both, the candidate edges at hue $4$ are precisely $14,46$ under the individual bipartite and common-star tests. Minimum degree two forces $46$. Its common rooted link is the exact matching $\{15,23\}$. Therefore one of $4,6$ is in $A\cup D$; neither is in $D=\{1,5\}$, proving the stated ordinary result.

**Mask $131064$.** Its candidate support graph is $K_{3,3}$ between $\{1,2,6\}$ and $\{3,4,5\}$, plus the possible edge $12$. For $i\in\{1,2\}$ and $j\in\{3,4,5\}$ the common link at $ij$ is a matching with internal edges $\{\bar i,6\}$ (where $\bar i$ is the other of $1,2$) and the pair of the two unused hues among $3,4,5$. Both internal edges are forbidden in the candidate support graph. Thus, if $ij$ is actual, both cross matchings must be actual, so $\bar i$ and $6$ each neighbor both unused leaf hues.

Both $1$ and $2$ have at least one leaf neighbor, since their only possible nonleaf neighbor is each other and degrees are at least two. An edge from $1$ to some leaf therefore gives $2$ two distinct leaf neighbors, forcing $1$ adjacent to all three leaves by applying the rule to those two edges. Then the same rule yields all three leaf edges for $2$. Hence the entire $K_{2,3}$ between $\{1,2\}$ and $\{3,4,5\}$ is actual and consists of matching support edges. Since $D=\{1\}$, the three edges $23,24,25$ must be covered by $A$ itself. This is exactly the asserted disjunction.

The [ordinary $90043$ note](90043-ordinary-mono-sqrt3-marked-exclusion.md) spells out the ordinary-to-weak and no-exterior-sweep steps in full. The [midpoint roof straddle theorem](synchronized-roof-straddle-midpoint.md) supplies the geometric core, and the optional arithmetic replayer below checks the four literal masks, normalization rows and support-mask graph claims from exact finite labels.

Exact arithmetic replay: [verify_low_face_mono_sqrt3_batch.js](verify_low_face_mono_sqrt3_batch.js)..

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
