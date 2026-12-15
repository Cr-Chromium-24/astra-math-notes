# At least nineteen palettes in a proper six-coloring of the plane

**Theorem.** In any proper unit-distance coloring of the Euclidean plane (or of its real-algebraic points) with at most six labels, at least **nineteen** distinct unordered triples of labels occur on equilateral triangles of side one. No regularity of the original coloring is assumed.

The [previous lower bound of eighteen](eighteen-palette-lower-bound.md), with the [published correction to case 245759](245759-2-isolated-erratum.md), leaves just the exact-eighteen case below the claimed bound. Exactly two of the twenty possible triples are then missing. Their intersection has size zero, one, or two. For a fixed intersection size, all pairs are equivalent by a relabeling: map the shared labels, each of the two disjoint differences, and the unused labels separately.

| Shared labels | Representative missing triples | Allowed mask | Number of labeled pairs | Exclusion |
|---:|:---|---:|---:|:---|
| 0 | 123, 456 | 524286 | 10 | [proof](524286-full-exclusion.md) |
| 1 | 236, 456 | 520191 | 90 | [proof](520191-full-exclusion.md) |
| 2 | 356, 456 | 262143 | 90 | [proof](262143-full-exclusion.md) |

Masks use lexicographic bit positions for the twenty increasing triples of 123456, with bit 0 for 123. Complementary triples give $\binom{6}{3}/2=10$ pairs. For one shared label, choose it in six ways, then choose the two disjoint two-element differences from the other five labels in $\binom{5}{2}\binom{3}{2}/2=15$ ways. For two shared labels there are $\binom{6}{2}$ choices of the common pair and $\binom{4}{2}$ choices for the unordered two different labels. These give all $\binom{20}{2}=190$ possibilities. The three linked arguments exclude all of them.

This is a necessary condition for a six-coloring. It leaves nineteen and twenty palettes as possibilities not ruled out here; it does not settle whether six colors suffice for the plane.

*Research note prepared with GPT-6.3 Astra Persistent and independently checked in a separate review. Working manuscript, not peer-reviewed.*
