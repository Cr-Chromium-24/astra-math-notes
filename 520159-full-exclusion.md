# Excluding the 17-palette list 520159

**Theorem.** Every proper coloring of the real plane, or of its real-algebraic points, with labels in {1,2,3,4,5,6} realizes at least one of the unordered palettes

                         135, 236, 456

on a unit equilateral triangle. No regularity of the coloring is assumed.

Proper means different labels at every unit distance. In the [lexicographic convention](seventeen-palette-lower-bound.md) with bit 0 for 123, deletion of bits 5,12,19 gives the allowed-list mask 520159. Every pair of omitted triples meets in one vertex, and the three intersection vertices are distinct. A permutation of the three triples determines the relabeling, since each hue occurs in its own set of one or two triples. All six permutations are realized. This gives 720/6=120 labeled lists in this orbit, and the theorem covers their subsets.

## Proof and replay

Label the six edges of a tetrahedron 1=AB, 2=AC, 3=AD, 4=BC, 5=BD, 6=CD. The forbidden palettes are its three faces through D. The proof uses signed counts of transitions at each edge through one endpoint. On a closed walk these form a circulation on the tetrahedron, determined by the three coefficients on the cyclically oriented ABC face.

1. [Turns, marks and the partial field](520159-1-turns.md). A finite test forces an alternating hue at every possible nonzero transition site. These sites are locally finite, so small loops give charges and the sum in the moving unit disk is constant in each chamber. Compared with the [four-face case](520157-turn-fields.md), we must allow 124. Only the spokes 3,5,6 still force a nonzero coefficient at their opposite edge.
2. [Sectors](520159-2-sectors.md). Rule out a charge with all three ABC coordinates nonzero by a finite test of angular signs, then a hand contradiction with transverse witnesses.
3. [Classification](520159-3-classification.md). Force marks for the other charge patterns. The circular endpoint budget rules out unequal nonzero ABC coefficients. Each charge is now a triangle Tᵢ (only coordinate i nonzero on ABC) or a square Sᵢ (the other two coordinates equal and nonzero).
4. [Squares](520159-4-squares.md). Every Sᵢ alternates i and its mate 7−i in opposite phases. If there are only squares, a scalar invariant restores the missing mate inequalities and gives a contradiction by the [four-face argument](520157-full-exclusion.md).
5. [Defective triangles](520159-5-defects.md). A Tᵢ must alternate both other ABC labels in opposite phases. A defect would force two adjacent squares, a further charge circle and an impossible second intersection.
6. [Same-index partners](520159-6-triangles.md). A triangle of index 1 must have a partner in the same component of hue 1. Another triangle is impossible by the two thin marks and a forced transverse square.
7. [Mixed partners](520159-7-mixed.md). The remaining partner can be taken to be a square S₂. Components of adjacent active labels at the square must share limiting rays. Use these to exclude transverse S₁ circles. The last reflected-square possibility gives a rigid alternating word contradicting the equilateral apices over the partner segment.

All finite implications are in a [single standalone script](verify-520159-full-exclusion.js), with no packages or data files:

    node verify-520159-full-exclusion.js

It exhausts finite label graphs, six-slot words, their possible families and a restricted sector-sign table. It uses integer masks, not numerical angular sampling. The necessity of these tests for arbitrary colorings is proved in parts 1–2, and their hand consequences in parts 2–4. Parts 5–7 have no further finite search. The argument uses the earlier same-list dense opening, robust graphs, genuine-wheel and tangent tests, charge integrals, marked neighbors, and literal seam and crescent theorems, linked where used.

*Research note prepared with GPT-6.3 Astra Persistent and independently checked in a separate review. This is a working manuscript, not peer-reviewed.*
