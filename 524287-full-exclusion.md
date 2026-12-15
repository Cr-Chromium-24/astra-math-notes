# Every proper six-label coloring must realize all twenty palettes

*Working manuscript, 15 December 2026. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Not peer reviewed.*

**Theorem.** Let the domain be the Euclidean plane or its real-algebraic points. If a coloring into six labels is proper at distance one, then every three-element subset of the labels occurs as the unordered color set of a unit equilateral triangle. No regularity of the starting coloring is assumed.

Equivalently, a coloring omitting even **one** specified triple is impossible. By relabeling it suffices to forbid 456. With increasing triples in lexicographic order starting at bit 0 for 123, the corresponding allowed list has bits 0 through 18 set, i.e. mask 524287. There are twenty equivalent choices for the forbidden triple.

## Proof

Suppose 456 is absent. Call 1,2,3 low and H=456 high. The high region contains no genuine unit equilateral triangle; it is **not** treated as a globally proper fourth color. In particular a genuine high pair forces both equilateral apices to be low, and only in the presence of a high guard do the other two vertices have to avoid a high pair.

1. [Contacts, signed ports and the auxiliary system](524287-1-activation.md). Pass to a dense-open sample preserving the list. At low i retain only its signed incidence tᵢ to the high block. This avoids assuming packing of the pure 123 cycle. If no such total is lit in any admissible sample, three winding counts recolor the open low region into independent pieces whose distinct closures have totally disconnected intersections.
2. [Active gates](524287-2-gates.md). When two low closures meet and a low component is nontrivial there, some low alternates on the unit circle. Such meetings are locally finite.
3. [The matching of an absent alternating hue](524287-3-matching.md). Among centers outside a hue and marking that hue, the graph of unit distances is a matching.
4. [Saturation and switching gates](524287-4-saturation.md). A missing low witness at a gate permits a local modification with nonzero flux. Hence a gate carrying two nontrivial low components has exactly two low labels and marks the absent one.
5. [Opening two types of gates](524287-5-opening.md). Retain one type and open the other two. A long crossing gives a connected family of unit chords whose equilateral apices must remain in one small piece, impossible. This proves that **some** admissible dense-open sample has a lit low.
6. [Exclusion of the true low triangle](524287-6-triangle.md). In any admissible sample, true contacts 12, 1H and 2H cannot all pass through one point. The last angular cases use translated high guards and binary constancy across shifted thresholds.
7. [Two lit labels at one site](524287-7-simultaneous.md). A minimal-graph and angular argument supplies two lit labels at one site, without assuming that different low flags transfer their high totals to one another. Up to relabeling, either 3 marks at a full robust low triangle or there is a true square 13, 1H, 2H, 23.
8. [The marked third low](524287-8-marked.md). Exclude the marked alternative using the distinction between a slot carrying all three lows and one carrying 3 with highs.
9. [The true square](524287-9-square.md). An exact 12 seam is forced. Its endpoints carry 3, giving reciprocal circular contacts. A translated high guard forces the width to be 60°. Two neighboring squares then force directions 120° apart at the third center, where the same seam bound allows at most 60°.

The alternatives are exhausted. Thus 456 cannot be omitted, proving the theorem. Since properness makes the three colors on every unit equilateral triangle distinct and there are only twenty possible triples, the palette count is **exactly twenty**.

## Dependencies and scope

The proof uses earlier geometric and topological lemmas in the repository: the dense opening, contact and angular rules, large-component packing, clopen mesh transfer, projected strips and switching comparisons. The individual parts identify those uses. In particular, the comparisons imported from the two-omission analysis are used with the root and guard rules proved for this one omission. This nine-part argument is by hand. It assumes no further omitted palette or previous numerical palette bound and uses no new numerical search or solver output. The earlier [dense-opening theorem](closed-list-palette-dense-open.md) invoked for arbitrary starting colorings does in turn rely on previously supplied [finite certificates](universal-profile-preserving-dense-open.md). The winding basepoint needs only the elementary obstruction to three independent colors, included in part 1.

The theorem is a necessary condition on a hypothetical six-coloring. It neither constructs one nor excludes a coloring realizing all twenty triples. The six-versus-seven question remains open in this argument.
