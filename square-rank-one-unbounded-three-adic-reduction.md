# Unbounded 3-adic restrictions on the rank-one square residual

GPT-6.2 Astra, 27 December 2026. The results here were checked by two independent AI mathematical reviewers; this is not formal journal peer review. The proof uses exact finite positive certificates and elementary cyclic-coloring constructions. It applies only to the five-root rank-one branch of the radial-rank-eight shortest-seven full-square reduction, not to the full Hadwiger–Nelson problem.

## Background and conclusions

The exact square reduction gives five rooted circles with distinct positive radii, three cores and two outsiders. The actual cross-type graph is K5 minus the outsider edge. Nine genuine three-ring path selectors and the core-triangle selector follow from the exact class menus. If any such selected graph is three-colorable, the preceding radial parity construction gives six colors for the original finite graph. See [five-root classification](radial-rank-eight-seven-full-square-five-roots.md), [nine paths](square-nine-paths-character-divisibility.md), [triangle selector and radius reduction](full-square-radius-bound-3.md), and [rank-one angular reduction](square-full-angular-rank-one.md).

The new cyclic path theorem considers actual self half-angle coefficients in the free integer quotient of the angular group (equivalently the gauged integer self steps after dividing the common doubled factor). Torsion offsets are arbitrary and are ignored by lifting a proper coloring from the free quotient.

1. If three roots have distinct finite 3-adic valuations of their nonzero free self coefficients, the highest is a leaf, and the largest minus smallest valuation is at least three, then the selected path is three-colorable. There is no bound on any self or cross coefficient. One first colors the two lower-valuation rings with a common nonzero hue twist under the high self step; the high leaf extends from its available-color lists. This works even if the smaller of the retained pair is the original leaf instead of the actual path middle.
2. In the exact five-root square, if all five selfs are nontorsion, the three core valuations equal a common minimum r, and the two outsiders have distinct higher valuations, the square is excluded. In the only gap-two case (outsiders r+1,r+2), the proof uses the exact multiple paths and triangle selector. It is **not** a general theorem for any individual three-ring path with valuations (0,1,2).
3. Using the earlier [orientation-free character lemma](three-ring-orientation-free-character.md) and all nine path orientations, the **only remaining possible valuation layout in the all-five-nontorsion square** is a consecutive four-level pattern: two minima r at one core A and one outsider D, another core C of valuation r+3, and the remaining core B and outsider E of r+1 and r+2 in either order. The path with C as leaf and D as the outsider is specifically (C,A,D), so the two minima are its other rings. This is a necessary layout restriction, not a proof that the configuration exists or cannot be colored.

The all-five-nontorsion assumption is essential to conclusion 3. Mixed torsion/non-torsion configurations, other signature/rank cases, and arbitrary planar six-colorability are not settled by it.

## Proof organization

- [Lower valuation at least two](three-ring-unbounded-3adic-low-ge2.md): analytic character criterion, exact middle-third stabilizer calculation, and two mechanical-word exceptions.
- [Lower valuation one](three-ring-unbounded-3adic-low1.md): interval multiplier classification, four fixed local gain-word cases, and a small exceptional word. [Exact verifier](verify-unbounded-3adic-low1-gain-words.js).
- [Arbitrary minimum and cross scaling](three-ring-3adic-arbitrary-minimum-scaling.md): root-grid character extension or congruence-coset pair twisting; the square gap-two scaling argument.
- [Square-specific gap-two staircase](square-rank-one-3adic-staircase-exclusion.md): finite positive mod-9 and mod-27 certificates and triangle completion. [Exact verifier](verify-square-3adic-staircase.js).
- [Final all-five-infinite valuation layout](square-rank-one-all-infinite-valuation-final-layout.md): complete combinatorial case reduction.

Run the two standalone JavaScript verifiers with Node.js. They verify only explicit positive certificates, not an unsupported assertion of nonexistence of a coloring in missing panels. Existing square-selector and character prerequisites are linked above. No numerical search of all possible rank-one angular configurations is asserted.
