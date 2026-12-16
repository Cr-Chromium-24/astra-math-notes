# Different five-lists: a component must contain a mixed order or a passage-free edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Statement

Use six disjoint open sets of dense union in the Euclidean plane, each avoiding unit distance. Use their closed supports, the list of all supported labels at a point, and the order (list size). The high graph joins sites of order at least four at distance one. A component means a graph component by finite paths.

As in [the repeated-row theorem](unequal-five-repeated-row.md), work in **one sample** terminal for [the ordinary preparation, §§2–4](nonfull-edge-preparation.md), with both closed components nontrivial at every exact two-site. The [binary-component preparation](binary-component-preparation.md) supplies these conditions jointly in a replacement sample. It does not transport any prescribed component or edge.

For a unit edge AB with different five-lists, write the lists as C+h and C+k. A **private passage at A** means that h is supported on a whole open arc through A on the unit circle about B. At B use k and the circle about A.

**Theorem.** If a high-graph component contains an edge between different five-lists, it contains at least one of the following:

* an edge of orders four and five;
* an edge between different five-lists with **neither** private passage.

The conclusion is existential within the same component. It does not exclude a private passage on a particular edge if one of the indicated alternatives occurs elsewhere.

## Proof and dependencies

Suppose both alternatives absent. Direct the different five–five edges from the endpoint with a passage. Exactly one endpoint qualifies by [the axial comparison, §3](unequal-five-1-axial.md); the absence of a four–five edge gives all the required no-four conditions. Choose one directed edge Y to X. Use [the repeated row, Parts 1–12](unequal-five-repeated-row.md), including its preparation and local geometric prerequisites.

1. [Paired projections](unequal-five-13-paired-projections.md) and [the quadratic bound](unequal-five-14-quadratic.md) show that a connected subset of the private support at X has diameter at most a constant times the square of its maximal distance to X, locally. Thus it cannot cross an inward sector at all small scales. Opposite generic slots about X together retain at most two of the four common labels.
2. [Detachments and orientation](unequal-five-15-orientation.md) and [the aligned phase](unequal-five-16-alignment.md) restrict the high neighbors of Y and fix the single change of sender parity about Y. Here a sender carries the missing label of the circle center. The component-wide assumptions are essential when considering other directed edges.
3. [Matching and reduction](unequal-five-17-matching.md) leave a three-edge path or a four-cycle for the active pairs at X, the exact pairs occurring on open arcs about X. This localizes [the row rules](five-six-edges-1-rules.md) and [matching argument](five-six-edges-2-matching.md). In particular the original high neighbor Y has a different list; a same-list rule at all high neighbors is not assumed.
4. [The path comparison](unequal-five-18-path.md) treats changes with full positions (order six), using the [proper-block argument, §3](five-six-edges-8-fork-words.md), and compares the remaining possible alignment to the one about Y.
5. [The diagonal crossing](unequal-five-19-diagonal.md) and [the full switch](unequal-five-20-deletion.md) exclude the square. In Part 20 §3 the Part 19 §2 mark comparison is local at position 4: two different cofinal marks there exclude a low site by the short shift, and fullness at **that position** has already been excluded. The last contradiction uses the [active-pair deletion rule](active-pair-deletion.md), valid by ordinary terminality, not a second preparation.

The angular arguments adapt parts of [Five–six edges](five-six-edges.md), specifically the comparisons linked in the text. The earlier theorem's component hypotheses and conclusion are not used.

## Consequence for the entry problem

The [terminal high-site theorem](terminal-high-site.md), the main implication of [the edgeless-locus theorem](edgeless-high-locus.md) and the [ordinary preparation, §5](nonfull-edge-preparation.md) give an edge of different nonfull lists in this same jointly prepared sample. Applying the present theorem if that edge has orders five and five gives at least one of:

* a four–four edge with different lists;
* a four–five edge;
* a five–five edge with different lists and neither private passage.

This is a reduction of the configurations requiring study, not a proof that all three alternatives fail.