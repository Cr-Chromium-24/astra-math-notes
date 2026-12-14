# The disjoint-omission case 524286

**Theorem.** In any proper coloring of the real plane, or of the plane of real-algebraic points, with at most six labels, every split of those six labels into two triples has at least one side realized as the unordered palette of a unit-equilateral triangle.

Equivalently it is impossible to omit both 123 and 456, up to relabeling. With triples indexed lexicographically from bit zero this is the allowed mask 524286. Only containment in the allowed list is used.

## Proof map

Assume both triples are omitted. Regard 123 and 456 as two signs. The fine labels forbid same-hue unit pairs, and the two signs forbid monochromatic unit-equilateral triangles. The following three parts give the contradiction.

1. [Forcing a signed corner](524286-1-activation.md). Retain literal same-sign incidences and group the opposite-sign exits. Signed endpoint transfer and an all-contours argument force a contact with two true same-sign arms, one grouped exit on each outer label, and a missing alternating mark. The possibility that the activation produces only mixed contacts is eliminated by a reflected four-row argument.
2. [The exact corner form](524286-2-corner.md). The four arm directions give three fine sectors and a wedge of the other sign. Two independently chosen angular sources then constrain every phase endpoint, yielding one switch modulo 60° and two outer-pair seam widths, each at most 30°.
3. [The hinge and the dimer contradiction](524286-3-dimer.md). A positive seam width creates a second corner. Propagating parallel boundary arcs forces width 30° and leaves a rigid pair of corners. Two exact apex rotations at a time now produce boundary points tending into the interior of a genuine sign sector, impossible.

The proof uses the earlier same-list transfer, binary regularization and boundary rotation theorem, the large-component packing and signed transfer lemmas, the finite obstruction to a five-coloring used in the indispensable-hue theorem, and the local contact and crescent results cited in the parts. The new case analysis is by hand; no new numerical or finite-search certificate is needed.

There are ten unordered disjoint pairs of triples on six labels. This excludes that orbit of exactly-18 lists. It leaves the pairs meeting in one or two labels to be considered separately. In particular this result alone does not raise the [eighteen-palette lower bound](eighteen-palette-lower-bound.md) or settle the six-color question.

*Research draft prepared with GPT-6.3 Astra; not peer reviewed.*
