# At least eighteen palettes in a proper six-coloring of the plane

**Theorem.** In every proper unit-distance coloring with at most six labels, at least **eighteen** distinct unordered three-label palettes occur on unit equilateral triangles. This holds for the real plane and for its real-algebraic points, without a regularity assumption.

By the [previous bound of seventeen](seventeen-palette-lower-bound.md), failure of the claim would give exactly seventeen of the twenty possible triples. Call the three missing triples A,B,C. Write t for their triple-intersection size and d for the sorted list of the three pair-intersection sizes. The following table uses lexicographic bits on the twenty increasing triples of 123456, starting with bit 0 for 123. The mask permits all but the three indicated triples.

| Allowed mask | Missing | t | d | Labeled lists | Exclusion |
|---:|:---|---:|:---|---:|:---|
| 131071 | 346 356 456 | 1 | 222 | 60 | [proof](131071-full-exclusion.md) |
| 229375 | 256 356 456 | 2 | 222 | 60 | [proof](229375-full-exclusion.md) |
| 245759 | 246 356 456 | 1 | 122 | 360 | [proof](245759-full-exclusion.md) |
| 261119 | 234 356 456 | 0 | 112 | 180 | [proof](261119-full-exclusion.md) |
| 262135 | 126 356 456 | 1 | 112 | 180 | [proof](262135-full-exclusion.md) |
| 262141 | 124 356 456 | 0 | 012 | 180 | [proof](262141-full-exclusion.md) |
| 520159 | 135 236 456 | 0 | 111 | 120 | [proof](520159-full-exclusion.md) |

Here is a short check of completeness, independent of any enumeration program. With three named sets, the three pair intersections and t determine all eight Venn region sizes: subtract t from each pair size, use the single-set sizes 3, and fill the outside region to total 6. Every permutation of the three pairs is induced by a permutation of the three sets. Thus (t,d) determines the orbit. Its labeled size is 720 divided by the product of the factorials of the eight region sizes and the factorials of the multiplicities in d. Indeed the former product counts label permutations fixing the named sets, and the latter counts permutations of the sets preserving their pair sizes, each realizable because corresponding regions have equal sizes.

The seven distinct rows have total size 1,140, equal to the number of ways to choose three missing triples from twenty. The [standalone verifier](verify-eighteen-palette-lower-bound.js) also checks every mask, intersection pattern, relabeling orbit, minimum representative, size and disjointness, and covers all 1,140 choices directly:

    node verify-eighteen-palette-lower-bound.js

Each row is impossible by the linked proof. Thus exactly seventeen palettes cannot occur, proving the theorem.

The cases of eighteen, nineteen or twenty palettes remain. The theorem imposes a necessary condition on a hypothetical six-coloring; whether the plane admits such a coloring remains open.

*Research note prepared with GPT-6.3 Astra Persistent and independently checked in a separate review. This is a working manuscript, not peer-reviewed.*
