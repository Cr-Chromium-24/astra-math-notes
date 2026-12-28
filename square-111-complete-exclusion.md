# Exclusion of the equal-speed 111 algebraic-unit rank-one full-square residual

29 December 2026. AI-assisted working manuscript, developed with GPT-6.2 Astra Ultra. The complete corrected proof chain, including all finite computations, was independently checked by two separate reviewers using GPT-6.2 Astra Ultra. Not peer reviewed.

**Theorem (restricted radial square).** In the genuine five-root full-square obstruction of the radial h=8,d=7 selector analysis, assume that the actual angular group has free rank one and algebraic-unit free generator, exactly three nontorsion core full-self angles have equal absolute free coefficient, and the remaining two full-self angles are torsion outsiders occupying the nonadjacent positions of that square. Then the assumed failure of all nine genuine rooted three-ring path selectors is impossible. This closes the specified equal-speed 111 residual. It does **not** by itself close all radial rank-one configurations, other radial layouts, or the unrestricted Hadwiger–Nelson problem.

## Previously established inputs

- [Actual five-ring nine-path and core-triangle selector](verify-rank-eight-seven-square-nine-paths-triangle.js) (including the three true paths with both outsiders as leaves); a proper three-coloring of any selected path suffices to contradict a failed genuine square.
- [Equal-speed reduction for the two nonadjacent torsion outsiders](rank-one-torsion-outsiders-equal-core-speeds.md) and [actual angular group containment, odd outsider orders and controlled triple-spoke structure](square-111-odd-outsiders-triple-spokes.md).
- [Prime-power outsider exclusion](square-111-prime-power-outsider.md), [common self-amplitude ideals](square-rank-one-unit-ideal-arch-bounds.md), [all core crossings nontorsion](square-111-core-crosses-nontorsion.md), [zero-spoke exclusion](square-111-quartic-zero-spoke.md). In particular both outsider orders are odd, prime to three and not prime powers, so at least 35; all self amplitudes are algebraic units. These are actual angular statements, not a replacement graph or independent assignment of embeddings.

## Corrected exact proof

At any chosen prime above three, the [3-adic exact-depth theorem](square-111-3adic-exact-depth.md) **must be read along with its [essential same-center correction](square-111-exact-depth-essential-addendum.md)**. The original layout classification missed two exceptions with the same center. The supplement handles both excluded local depths in that layout, in particular by an exact odd-order contradiction in the field with 729 elements. Thus all core principal factors have one common deviation δ with valuation exactly that of 3; reduction of δ/3 is nonzero. The actual controlled crossing equality produces the shared first-carry identities of §6.

Each of the three genuine core differences W_i can be exceptional for at most one outsider, because the two outsider radii are distinct. Consequently the number of controlled mixed spokes lies in {3,4,5,6}. We exhaust this count with the real incidences, not arbitrary permutations of crossings:

1. [Exactly three](square-111-exactly-three-controlled.md): a characteristic-three resultant of degree 492 has radical degree 299 and 13 irreducible factors. The remaining two odd-order fields each give an actual three-ring path selector by exact phase characters.
2. [Exactly four, all three layouts A/B/C](square-111-exactly-four-controlled.md): the distinct-center and same-center cases are genuinely separate. AB norms of degree 5538 and 8331 yield finite exact factors, with five remaining field states giving true both-outsider paths via absence of short actual angular relations. C has norms degree 432 and 1552; all nondegenerate surviving candidates violate exterior oddness.
3. [Exactly five](square-111-exactly-five-controlled.md): norms degrees 1317 and 4662, 29 factors; one of the five remaining odd candidates has an illegal full-self Cayley coordinate, the other four admit real path colorings via the five-dimensional short-dual contradiction.
4. [Exactly six](square-111-six-controlled.md): two exact resultants of degree 36 and 22, four finite field families, each with at least one even-order outsider. The K=-1 exceptional case is covered directly.

Each branch contradicts a necessary condition of the same genuine square at a single actual place above three. Therefore the specified equal-speed 111 residual cannot exist.

## Computational verification

All six author checker scripts are exact standalone Node.js programs (no network or numerical assumption). All listed scripts have been replayed. The independent checkers use alternate finite field representations, resultant evaluation, factor/remainder arithmetic and trace-power/cyclic relation checks. The JSON files supply finite polynomial data explicitly for the independent checkers that require them; all are direct mathematical verification inputs. This is not a claim that all displayed candidate roots are actual configurations: the proofs certify that any actual case lies among the enumerated necessary candidates, then reject all of them.

- Author: [depth correction](verify-111-exact-depth-case-c-addendum.js), [three controls](verify-111-three-controlled-3adic-residue-orders.js), [four AB](verify-111-four-controlled-cases-ab.js), [four C](verify-111-four-controlled-case-c.js), [five](verify-111-five-controlled-complete.js), [six](verify-111-six-controlled-3adic-finite-k.js).
- First independent review: [depth correction](verify-111-exact-depth-missing-same-center-cold.js), [three resultant](verify-111-three-resultant-cold1.js), [three fields](verify-111-three-fields-cold1.js), [six fields](verify-111-six-cold1.js), [five norm](verify-111-five-norm-cold1.js), [five finite](verify-111-five-finite-cold1.js), [four AB polynomial](verify-111-four-ab-polynomial-cold1.js), [four AB resultant](verify-111-four-ab-resultant-cold1.js), [four AB finite](verify-111-four-ab-finite-cold1.js), [four C norm](verify-111-four-c-norm-cold1.js), [four C finite](verify-111-four-c-finite-cold1.js); [five norm input](111-five-norm-data.json), [five field certificates](111-five-field-certificates.json), [four AB data](111-four-ab-independent-data.json), [four C data](111-four-c-independent-data.json).
- Second independent review: [joint algebra, degree-drop and selector coverage checks](verify-111-full-chain-cold-construct.js), independent rederivation of proof and full replay of all six author scripts.

Run each verification script with `node <file.js>` from the directory containing all files. The larger exact resultant and finite-field computations may take several minutes. The independent checks include verifiable symbolic inequalities for the five-dimensional lattice selector; absence of a candidate short relation is proven by exhaustive bounded arithmetic, not a solver timeout.

The arithmetic closure is a structural contribution to the radial square approach. Further distinct structural arguments are required to infer the minimal number of colors of the entire Euclidean plane.
