# A five–six edge forces a four-site or a change between five-lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Model and theorem

Let six pairwise disjoint open sets in the Euclidean plane have dense union, each avoiding unit distance. Let Fᵢ be their closures and S(x) the set of labels i with x∈Fᵢ. The **high graph** consists of points with at least four labels, joined when their distance is one. Use ordinary graph components, not topological components. A four-site, a five-site and a full site have respectively four, five and six labels.

Two graphs on S(x) will be used:

* ij is **robust** if every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ. It need not contain x.
* ij is **active** if some nonempty open arc of the unit circle about x has exact list {i,j}. Its two members are activated labels at x.

**Theorem.** Suppose a component of the high graph contains an edge between a five-site and a full site. Assume that at every vertex of this component every activated label has at least two robust neighbors. Then the same component contains **a four-site or an edge joining five-sites with different lists**.

Equivalently, under the degree rule a component with no four-site and with equal lists on every five–five edge cannot have a five–six edge. Neither of these two structural restrictions is imposed outside the component. The conclusion is not an unconditional ban on individual five–six edges. In particular the list requirement on five–five edges does not require the five-neighbors of a fixed full point to have the same list.

## Proof map

Assume the contrary. At a five-site Y of this component, all high neighbors contain its list. On the unit circle of Y follow six positions separated by 60° and mark those carrying its missing hue. Comparing the patterns and the true contact directions that they force will exclude all possible active graphs at a five-site adjacent to a full one.

* [1. Rows, signs and full positions](five-six-edges-1-rules.md). Local comparisons, generic positions, switches, and the parity test with six full positions.
* [2. The active graphs to be excluded](five-six-edges-2-matching.md). The restrictions for **all** five-sites in this component are a matching of size two, maximum degree two and no triangle. They leave six graph types up to relabeling, with isolated vertices understood.

For each remaining type take Y adjacent to a full X:

1. **Five-cycle:** [3. Five-cycle: frame and two low primaries](five-six-edges-3-cycle-primary.md); [4. Five-cycle: excluding ranks 0 and 4](five-six-edges-4-cycle-detached.md); [5. Five-cycle: the last low ranks and the high-primary case](five-six-edges-5-cycle-high.md). A nearby replacement of Y, when needed, is on the same circle of X and still in the component.
2. **Two disjoint edges:** [6. Two disjoint edges and an isolated label](five-six-edges-6-two-edges.md).
3. **Two-edge path and a disjoint edge:** [7. The fork: low neighbors and a complementary triple test](five-six-edges-7-fork-shoulder.md); [8. The fork: sender classes](five-six-edges-8-fork-words.md). Part 7 §4 and the proper-block argument of Part 8 §3 apply more generally.
4. **Four-cycle:** [9. Four-cycle: a diagonal forced by angular crossings](five-six-edges-9-square-diagonal.md); [10. Four-cycle: classes and diameters](five-six-edges-10-square-reversal.md); [11. Four-cycle: isolation and the last common letter](five-six-edges-11-square-saturation.md).
5. **Three-edge path:** [12. The three-edge path: aligning a seam](five-six-edges-12-short-path.md); [13. The three-edge path: activation at the full neighbor](five-six-edges-13-short-cone.md); [14. The three-edge path: the silent hue](five-six-edges-14-short-switch.md). Here the last switch comparison is on the full point's circle, after the reduction to low points away from one axis.
6. **Four-edge path:** [15. The four-edge path: mixed flanks](five-six-edges-15-long-mixed.md); [16. The four-edge path: diameter sides and low flanks](five-six-edges-16-long-flanks.md); [17. The four-edge path: no sender transition is possible](five-six-edges-17-long-parity.md). At this stage **every** five-site adjacent to a full one has this type. The final contradiction uses a parity boundary minimizing the number of full positions, without assuming discrete changes of the pattern.

This exhausts the active graphs and proves the theorem.

## Inputs and scope

The earlier results used are local lemmas, not any global conclusion about equal-list edges:

* [Contact and projection tools, §§1–2](equal-four-1-contacts.md); [low triples and binary projections, §§3–4](full-six-edges-1-rules.md).
* [The five-label fan and switch tests, §§1–2,4](equal-five-triangle-1-fan.md); [low switches and one-sided slits, §§3–4](equal-five-edges-1-rules.md).
* [Five-cycle frame, §§1–5 and the menu in §6](equal-five-edges-5-frame.md), with the scope given in Part 3 §1; at a parity change with no full positions, [disjointness walks, §3](equal-five-edges-3-parity.md) and [detours, §§1–2](equal-five-edges-4-detours.md), as specified in Part 17 §4.

No search, finite classification program, omitted palette or numerical palette bound is needed. The theorem assumes the stated degree rule and the edge in the dense-open model. It neither establishes a high edge nor decides the six-color question.