# Excluding 520191: two omitted palettes meeting in one label

**Theorem.** There is no proper unit-distance coloring with at most six labels omitting both 236 and 456 on unit equilateral triangles. This holds on the real plane and on its real-algebraic points, with no regularity assumption on the starting coloring.

The two omitted triples have just one common label, here 6. Every pair of omitted triples meeting in one label is equivalent to this pair by relabeling. There are 6 choices of shared label, 5 choices of unused label, and 3 partitions of the other four into two pairs, giving 90 labeled lists. With lexicographic bits starting at bit 0 for 123 this representative has allowed mask 520191.

The proof is by hand. It works on a dense union of genuine opens obtained by the same-list transfer. It never assumes that almost every point is genuine. In particular an exact contact, a robust edge and a literal edge selected by a signed count have different meanings.

## Proof map

Write X=23 and Y=45 for the twin classes. A signed terminal carries a nonzero projected coefficient at 1. Both classes then contain a robust neighbor of 1. A class is **doubled** when it contains two. A terminal is **direct** when two neighbors of 1, one in each class, are robustly joined.

1. [Contacts, cuts and projected transfer](520191-1-activation.md). The 6-link gives nonzero winding on the three classes 1, X, Y. A clopen extraction selects a charged site with inclusion-minimal robust graph. At a marked minimal site coefficients proportional on every local walk transfer across different component cuts. This last refinement is used only when both twin classes are doubled.
2. [The direct triangle and the extra mark](520191-2-direct.md). With true 12 and 14, even a robust 24 is impossible. With robust 12,13,14,24, hue 5 alternates on each chart.
3. [Direct terminals with an internal edge](520191-3-internal.md). If 23 is robust, a pair of reflected sums produces a secondary 123 arc; the exceptional directions are treated with finite displacement signs.
4. [The remaining direct terminals](520191-4-direct-end.md). Handle missing 23, then use the projected transfer to eliminate the fully doubled direct case.
5. [The true square](520191-5-square.md). Exclude four simultaneous true contacts 12,14,26,46. The proof includes an exact comparison for adjacent exterior reflections and a two-step moving-apex test.
6. [Indirect terminals with a doubled class](520191-6-doubled.md). An indirect fully doubled graph has to connect through 6. With just one doubled class, eliminate both a switched exit through 45 and a straight exit through 46.
7. [Two available straight exits](520191-7-straight.md). With the single neighbors normalized to 2 and 4, a straight option is a robust edge 25 or 26 on the first side, 34 or 46 on the second. Eliminate the case with options on both sides, whether or not they are the actual true exits.
8. [Switched exits and the last charts](520191-8-switched.md). Eliminate two switched exits. The remaining configuration has true 12,14,45 and projected contacts 2–56,5–236; classify its six-slot words.
9. [Propagation on the last charts](520191-9-propagation.md). The angle between the 12 and 14 rays lies in [60°,120°]. Chart assignments on successive positions propagate up to a short list of transitions.
10. [Sign boundaries and seam endpoints](520191-10-endpoints.md). An active 15 seam ending without support 4 starts a new signed terminal. It is missing an incidence, so the previous reductions apply to it without minimality. The two unit-separated systems of angular slots then contradict transverse noncontact.

The dependencies on earlier contact, packing, winding and endpoint lemmas are identified where used. No numerical profile search or solver output is a premise.

## Scope

Together with [the eighteen-palette bound](eighteen-palette-lower-bound.md) and [the disjoint-pair exclusion](524286-full-exclusion.md), this leaves one orbit if a proper six-label coloring realizes exactly eighteen palettes: the missing triples must share **two** labels. A representative is 356,456. This argument does not rule out that orbit, nineteen palettes or all twenty, and does not decide whether the plane is six-colorable.

*Research note prepared with GPT-6.3 Astra Persistent; not peer reviewed.*
