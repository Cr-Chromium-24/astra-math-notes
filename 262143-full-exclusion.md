# Excluding 262143: two omitted palettes with a common pair

**Theorem.** There is no proper unit-distance coloring with at most six labels omitting both 356 and 456 on unit equilateral triangles. This holds on the real plane and on its real-algebraic points, with no regularity assumption on the starting coloring.

These two missing triples share two labels. Every such pair of omissions is equivalent by relabeling: choose the shared pair in 15 ways and the two further labels out of the remaining four in 6 ways. This gives 90 labeled lists. With lexicographic bits starting at bit 0 for 123, the representative has allowed mask 262143.

## Proof map

Call 1 and 2 neutral, 1 through 4 low, and 5,6 high. The signed counts are on a formal graph on 1,2,3,4,T. The edge 34 is absent from this graph; its two directions are included in the exits from 3 and 4 to T. Thus T is a bookkeeping vertex, **not** a common color at the central point. Each nonzero port supplies a true contact in the corresponding closed supports. It need not supply a particular literal choice within a grouped exit.

1. [Contacts, signed ports and activation](262143-1-activation.md). An additional far-apex test makes the 123 robust triangle mark 4; this completes the literal packing needed on all low-neutral edges. A nonzero coefficient gives a circulation with nine possible simple circuit types. To force activation when 56 is robust somewhere, combine the contours of 1 and 2, cancel their mutual steps and use a two-class wheel on a high-high continuum.
2. [Activation without a high-high contact](262143-2-no56.md). In the other case, indispensable-hue winding gives a signed site. Unless a low-neutral coefficient is activated, a high square or a common three-label crescent leads to a contradiction.
3. [The low cross-square](262143-3-squares.md). Exclude 1324 by the two projection-sign intervals and the endpoints of a 60° arc in 12.
4. [The 12T triangle](262143-4-12T.md). Fill a possible blank in the 3,4 alternation and test its phase boundaries with radial reflections and finite displacement signs.
5. [The 13T triangle: defects and ordinary switches](262143-5-13T.md). On charts missing a 2 in a row, a repeated defect fails and the other defect can be filled. Boundaries away from the chosen perpendiculars are impossible.
6. [The translated-wheel test](262143-6-projection.md). At an isolated switch with no blanks, a translated wheel with three projected symbols forbids equal assignments at opposite positions of two tested pairs. This gives two remaining pin patterns.
7. [The remaining 13T switches](262143-7-switches.md). Eliminate both pin patterns by high sectors, and exclude switches admitting blanks by the same translated-wheel test with only the needed 2 arcs.
8. [The 314T circuit](262143-8-314T.md). A fourth arm changes the projected symbols and leaves an extra case of two pins. Their translated high sectors constrain a far apex and then the last arm.
9. [The 1324T circuit](262143-9-1324T.md). Angular separation forces equality in a strip bound, then incompatible assignments on neighboring axes.
10. [The 13T42 circuit](262143-10-13T42.md). The 13 and 24 contacts must point oppositely. The angular assignments create a reciprocal five-arm configuration. The two systems connect both neutral components between the centers and contradict the compulsory crescent roles.
11. [Marks on the last three circuit types](262143-11-marks.md). The remaining types are 123, 123T and 132T, up to the two low exchanges. At every one involving 3 the hue 4 alternates. The proof uses signed endpoints of active 13 and 12 seams.
12. [Pairing and the grouped crescent](262143-12-crescent.md). On the selected 3 component, signed sites of each port pair to a common partner. In the last case a continuum in F₃ intersected with the union of F₄,F₅,F₆ must leave opposite ends of a unit chord on opposite sides, yet cannot cross the open chord.

The argument is by hand. The dependencies on earlier dense-open, contact, transfer, strip, switching and crescent lemmas are identified where used. Numerical profile searches and solver output are not premises.

## Scope

Together with the [eighteen-palette bound](eighteen-palette-lower-bound.md) and the exclusions for [disjoint omissions](524286-full-exclusion.md) and [omissions sharing one label](520191-full-exclusion.md), this forces at least nineteen distinct unordered unit-equilateral palettes in any such coloring. The cases of nineteen and twenty palettes are not decided here.
