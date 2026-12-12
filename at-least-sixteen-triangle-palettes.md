# At least sixteen unit-equilateral palettes in any proper six-coloring of the plane

Let $D=\mathbb R^2$ or $D=(\overline{\mathbb Q}\cap\mathbb R)^2$. Suppose $c:D\to\{1,\dots,6\}$ gives distinct labels to every pair of points at distance one. Write
$$
 \mathcal P(c)=\bigl\{\{c(x),c(y),c(z)\}: x,y,z\in D,\ 
                 |x-y|=|y-z|=|z-x|=1\bigr\}.
$$

**Theorem.** $\lvert\mathcal P(c)\rvert\ge16$. Equivalently, at most four of the twenty unordered triples of distinct labels can be absent. No measurability or regularity is assumed.

## 1. The two lists at fifteen

The [previous lower bound](at-least-fifteen-triangle-palettes.md) and the [classification at equality](two-fifteen-palette-candidates.md) show that if $\lvert\mathcal P(c)\rvert\le15$, then equality holds and, after permuting the labels, the list is one of the following. In each row take all ten triples in $\binom{\{1,2,3,4,5\}}3$ together with the five triples displayed; $ijk$ denotes $\{i,j,k\}$.

| List | Triples containing 6 |
|---|---|
| 81919 | $126,136,236,146,156$ |
| 98047 | $126,136,236,246,156$ |

The [81919 exclusion](81919-ordinary-exclusion.md) already rules out containment in the first list. We prove that even containment in the second is impossible.

## 2. Excluding 98047

Suppose that every palette is allowed by the second row. By [ordinary transfer and preparation, §1](98047-ordinary-bridge-linkage.md), there is a real-plane representative obeying that same allowed list, with dense genuine opens $O_i$ and closed supports $F_i=\overline{O_i}$. In order, the closed admissions for 6, for the two leaves 4 and 5 jointly, and for 4 alone are minimized, keeping earlier admissions fixed. The later geometric arguments all take place in this one representative. The transfer does not need to preserve the original set of realized palettes.

For a carrying hue $a=1$ or $2$, consider centers with a simple local robust cycle through $a$ and a nontrivial $F_a$ component. An active slot is an open angular chart on the unit circle with exact list $aj$, where $j\ne a$ is a non-6 hue and both $a,j$ are supported at the center. A vertex is such a center with at least one active slot. Its seams are the full connected components of $F_a\cap F_j$ containing those slots. Draw arrows from each vertex to all seam endpoints that are vertices for the same hue.

The [circular triple exclusion](98047-no-circular-triple-arc.md), [local finiteness of core cycles](98047-core-cycles-locally-finite.md) and [strict seam bound](98047-strict-seam-length.md) apply here. The [two-slot theorem](98047-no-three-active.md) supplies the hypothesis for **both** carrying hues in [core succession, §§1–3](98047-conditional-arrival.md). Thus at any vertex with an incoming arrow, **every** seam has an active endpoint. The [single-guard argument, §§2–4](98047-ordinary-bridge-linkage.md) supplies a vertex with an incoming arrow for at least one carrying hue.

Fix that hue, calling it 1 by exchanging $1,2$ and $4,5$ together if necessary. This uses the symmetric consequences already obtained, not a new minimum for 5. Take all vertices having an incoming arrow in the full graph, called *arrivals*. This is a nonempty successor-closed set. By the [charged arrival classification](98047-arrival-states.md) and [arrival contacts](98047-arrival-contacts.md), the number of arrivals in any disk of radius $R$ is at most $126(2R+5)^2$. Call an arrival marked if some hue alternates in membership under the $60^\circ$ shift on the dense open angular charts there, and plain otherwise.

Delete the marked arrivals and keep every arrow between plain arrivals. The [marked attachment theorem](98047-marked-attachments.md) gives a nonempty graph with outdegree at least indegree at each site. The [balanced-patch argument, §6](98047-no-plain-patch.md) then forces an undirected graph ball of radius eight on which the degrees agree at every site: finite graphs give equality by summation, and the uniform quadratic bound makes the boundary contribution negligible along a sequence of disks in the infinite case. Yet [§§1–5 of the same argument](98047-no-plain-patch.md) exclude exactly such a ball. This contradiction rules out the second list.

Both alternatives at fifteen are therefore impossible, proving the theorem. This is a necessary condition on a proper six-coloring, not a decision on whether one exists.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
