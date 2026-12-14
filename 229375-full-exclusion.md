# Excluding the 17-palette list 229375

**Theorem.** Every proper coloring of the real plane, or of its real-algebraic points, with labels in {1,2,3,4,5,6} realizes at least one of the unordered palettes

                         256, 356, 456

on a unit equilateral triangle. No regularity of the coloring is assumed.

Proper means different labels at every unit distance. With the [17-palette bound](seventeen-palette-lower-bound.md) convention, bit 0 stands for 123 and the triples are in increasing lexicographic order. Deleting bits 15,18,19 gives the allowed-list mask 229375. The omitted triples have one common pair, here 56, and one of the four remaining labels, here 1, is absent from all three. This covers the 15·4=60 labeled lists in this orbit and their subsets.

## Proof

Call 1,2,3,4 low and H={5,6} high. The only allowed palette with both highs is 156.

1. [A signed contact from an indispensable hue](229375-1-activation.md). Sweep 5 toward 6 and show that 15 is not a robust contact. Project the two high incidences to a single total at each low. A winding identity for all contours selected by a clopen neighborhood of an indispensable component yields a site with a nonzero incidence at 1. The projected totals balance at each low. A nonzero total forces a true contact, possibly to the union of the high supports.
2. [Angular tests and the true low triangle](229375-2-switches.md). Prove binary and rigid three-symbol strip tests where the highs can be grouped locally. Rule out three true contacts forming a triangle on the lows by a directed majority rule at a change of phase and the two apices at a high pair.
3. [Excluding the 16 port](229375-3-high.md). A signed 16 together with a signed 12 forces a path through the other lows. The shorter branches fail by a reflected-sum comparison and a pair of angular intervals; the last pentagon fails by its antipodal constraints.
4. [The two squares](229375-4-squares.md). Since 16 has zero total we may take nonzero 12 and 13 totals. At 2 and 3 the options for balancing are 4 and the high group, since 23 would give a true low triangle. Exclude using 4 on both sides or H on both sides.
5. [The mixed pentagon and conclusion](229375-5-mixed.md). The only remaining pattern needs the contacts 12,13,24,3H,4H after a relabeling. Its angular graph and signs give the final contradiction.

The proof uses the earlier same-list dense opening, finite obstruction to five colors as in [the indispensable-hue theorem](every-hue-robust-cycle.md), genuine wheels, robust contacts, charge packing and transfer, and literal seam results. These inputs and the angular comparisons from earlier cases are linked at their uses. The case analysis is by hand; no solver or approximate embedding is used.

*Research note prepared with GPT-6.3 Astra Persistent and independently checked in a separate review. This is a working manuscript, not peer-reviewed.*
