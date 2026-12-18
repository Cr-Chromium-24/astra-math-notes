# A directed high-edge entry sharing at least three hues, conditional on no genuine relay

A sample is six disjoint proper open hues with dense union; lists are the hues whose closures contain the site. A site is high when its list has at least four hues. A genuine relay consists of three genuine points of one hue with consecutive distances strictly less than one and endpoint distance strictly greater than one. An entry \(X\to Y\) is an exact pair from \(S(X)\) on nondegenerate open subarcs of \(\Gamma_X\) cofinal at its unit neighbor \(Y\).

**Theorem.** If a sample exists with no genuine relay, one can choose **one** sample, still with no genuine relay, with a directed pair entry on a high unit edge sharing at least three hues. The edge is not prescribed; it may share more than three. The hypothesis on relays and the nonexistence of a proper six-hue sample are not conclusions.

## 1. The common representative

Use the named-link-preserving ordinary and triple-core rank construction with the [shadow-anchored menu](relay-shadow-preparation.md) and the [relay-free high-edge checks](relay-free-high-entry.md). All uses of preparation below refer to this single representative. The standard shadow test compares every gained genuine point to unchanged old genuine points along a connected path to an old target anchor avoiding their unit circles; the finitely many comparisons can be realized by old genuine points near the anchors. The small patch controls distances among gains. At countable stabilized-open limits a finite strict pattern appears simultaneously at an earlier stage. Thus absence of genuine relays survives and the [closed unit-gap blocks](short-relay-unit-blocks.md) are available.

Include the specific relative-cap passage move of [relative-cap entry](relay-relative-cap-entry.md) and the robust-articulation action in [five-far exit](relay-five-far-exit.md): the cap has its radial path to the old target apex, and the group action uses the first exit from the internal group along the segment to the old center. These are shadow anchors for the actual moves, including their named-link and closed-rank checks in the respective notes. The high-edge checks, §§1–3 alone, supply an actual high edge in this representative. No arbitrary direct transfer, binary/J representative, (T3), or (R4) is assumed.

## 2. Assuming there is no such entry forces the all-two condition (T)

* An overlap of at least four supplies an entry by [the high-overlap corollary](relay-high-overlap-entry-corollary.md): a full end emits; equal nonfull ends and unequal nonfull overlap-four fall under the corresponding exact-pair results. This statement does not require emission back to a full end.
* A three-shared edge has orders \(4,4\) or \(4,5\), by counting. For \(4,4\), the [all-different unit-lens obstruction](three-shared-relay-lens-obstruction.md) forces at least one same-block common hue, and the relative-cap theorem then gives reciprocal entry.
* For \(4,5\), a same-block common hue gives entry from the five-end by relative cap. If all three common block roles differ, the five-far exit theorem gives a nearby high edge sharing at least four hues, also excluded by the first bullet. It is the new edge, not necessarily the original \(4,5\), that then provides entry.

Hence if the claimed entry is absent, **every** high edge has overlap exactly two, because two is the counting minimum. There is still at least one high edge. This is precisely (T), not a transfer of the longer (T3),(R3) argument.

## 3. Use only the corrected all-two prefix, then the local block obstruction

Use the T-only prefix, not the old all-two ending. In particular retain the [correct edge-table replacement](two-shared-edge-types-restoration.md), [two-mixed replacement](two-shared-mixed-triangle-replacement.md), and the [corridor rank correction](two-shared-corridors-errata.md) where used in that prefix. Its edit hypotheses in this same representative are high witnesses, supported-interface exclusions, the actual open-witness group-clearance step of the prepared-triple rule, projected active-pair deletion and the checked short wedges. The shadow preparation and high-edge checks provide these particular actions. In particular the first-hit shadow segment licenses the original deleted-group fill, which gives old genuine witnesses cofinally in **each** named group; a weaker closed-witness statement would not suffice for [two-shared active entry](two-shared-active-entry.md). No blanket ordinary terminality or additional edits are inferred. Geometric prerequisites of the no-dual slice are used only in their stated slice, and the short triangle rotation uses the local covers from the corrected classification rather than a global (R). There is no need for fourth reversal, uniqueness, sparse tails, limiting cells, or any result after the two back-turn inequalities.

The [mixed-dual start](two-shared-forces-dual-mixed.md) produces a transmitter \(V_0\) with a retained outgoing edge. Apply [the predecessor theorem](two-shared-predecessor.md) three times to choose \(V_3\to V_2\to V_1\to V_0\), keeping the old outgoing edge of \(V_0\). Set \(O,X,Y,Z=V_3,V_2,V_1,V_0\). All four still transmit as needed for the two applications of [the back-turn theorem](two-shared-back-turn.md), so the turns exceed \(120^\circ\). All shown arrivals are split. Under (T) the approaching pair is the entire overlap; the receiver adds the two colors absent at the emitter, and the next split pair uses one shared and one added hue. Thus after relabeling the lists are \(abcd,abhg,ahcd,tcbg\) and the entering pairs are \(ab,ah,tc\), with \(t=a\) or \(h\). Apply [the local split-walk obstruction](relay-split-walk-local-v2.md). For clarity, the turns give \(|O-Y|,|X-Z|<1\), and for displacement angles \(1,-e^{i\epsilon},e^{i(\epsilon+\delta)}\) with \(|\epsilon|,|\delta|<60^\circ\),
\[
|O-Z|^2-1=-8\sin(\epsilon/2)\sin(\delta/2)\cos((\epsilon+\delta)/2)\ne0 .
\]
The zero errors are impossible by the lists: they would identify \(Y=O\) or \(Z=X\), respectively. Each exact entering pair has opposite same/different block roles. The subunit skips transmit same-block identity from \(O\) to \(Y\) and \(X\) to \(Z\). If \(a\)'s role on \(O,X\) is \(r\), then \(b\)'s role on \(O,Z\) is opposite \(r\); either \(a\) (when \(t=a\)) or \(c\) (when \(t=h\), via the pairs \(ah,hc\)) has role \(r\) on \(O,Z\). At a nonunit pair all common hues must have the same role, contradiction.

This leaves the directed entry as a necessary configuration in the chosen relay-free representative. It neither proves a relay-free representative can be selected from an arbitrary sample nor rules out any of the resulting \(\ge3\) entries.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
