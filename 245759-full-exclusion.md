# Excluding the 17-palette list 245759

**Theorem.** Every proper coloring of the real plane, or of its real-algebraic points, with labels in {1,2,3,4,5,6} realizes at least one of the unordered palettes

                         246, 356, 456

on a unit equilateral triangle. No regularity of the coloring is assumed.

Here a proper coloring assigns distinct labels at every unit distance. In the [17-palette bound](seventeen-palette-lower-bound.md) convention, bit 0 stands for 123 and the triples are in increasing lexicographic order. Deleting bits 14,18,19 gives the allowed-list mask 245759. The omitted triples have common vertex 6 and, after deleting it, give a four-vertex path plus an isolated vertex. Thus this exclusion covers all 360 labeled lists in that orbit. The assertion applies also to subsets of the list; it does not assume all allowed palettes occur.

## Proof

The proof is divided into five consecutive parts. Each uses only earlier parts and the established results cited there.

1. [Dense opening, crossing charges and angular tests](245759-1-setup.md). The link of 6 is the cone at 1 over the path 5–2–3–4. Project it to three symbols 1, {2,4}, {3,5}. Guard winding and transfer give a crossing terminal with signed incidences satisfying x12+x14=−(x13+x15)≠0. At the other labels some charges are transferred only as sums; these yield continua in unions of supports, not necessarily individual contacts through the terminal.
2. [Reflected switches](245759-2-switches.md). Two unit vectors at nearly 120° give exact moving unit edges to their sum. Comparing opposite angular phases with true contacts, and in one test with nearby contacts, gives three switch obstructions.
3. [The signed core](245759-3-core.md). Exclude x12 and x13 both nonzero.
4. [The signed mixed turn](245759-4-mixed.md). Exclude x12 and x15 both nonzero. By (2 3)(4 5) this also excludes x13 and x14 both nonzero.
5. [The outer turn](245759-5-outer.md). It remains to have x14 and x15 nonzero, with x12=x13=0. Direct exits 24 and35 lead to single-lift seam constraints. With both direct coefficients zero the projected switch test or full local transfer gives the final contradiction.

These alternatives exhaust the nonzero crossing aggregate. This proves the theorem.

The earlier inputs are linked at their uses, in particular the same-list dense opening, genuine wheels and robust graph, projected guard and clopen charge transfer, and literal seam and endpoint theorems. The argument after these inputs is by hand; it uses neither a finite-graph approximation to the plane nor a solver certificate.

Together with [261119](261119-full-exclusion.md), [262141](262141-full-exclusion.md), and [131071](131071-full-exclusion.md), this excludes four of the seven exact-seventeen profiles. Three remain unexcluded, so the known [lower bound](seventeen-palette-lower-bound.md) is still seventeen.

*Research note, 15 December 2026. Developed with GPT-6.3 Astra and independently checked within the project; not peer reviewed.*
