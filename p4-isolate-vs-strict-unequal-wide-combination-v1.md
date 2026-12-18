# No unequal five–five edge from an active path plus isolate to a strict site

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

**Theorem.** In one fixed ordinary/binary/witnessed-triple terminal dense-open proper six-color sample, take a high unit component with no four–five edge. An exact-five site \(Y\) with active graph exactly a four-vertex path plus an isolated fifth label cannot be at unit distance from an independently strict exact-five site \(X\) with a different five-list. No robust graph at \(Y\) is prescribed.

**Proof.** By [automatic retention at an independently strict endpoint](strict-endpoint-automatic-retention-v1.md), the hypothetical edge would be retained. The finite proofs below are used only after establishing retention.

1. If the private hue at \(Y\) is an endpoint of its active path, reverse the path labels if necessary and use the [high-primary exclusion](active-end-private-high-primary-exclusion-v1.md) or [two-low exclusion](active-end-private-two-low-exclusion-v1.md). See both exact replays ([high](active-end-private-high-primary-exclusion-v1.js), [low](active-end-private-two-low-exclusion-v1.js)).
2. If its private hue is an internal vertex of the active path, do the same with the [high-primary exclusion](active-inner-private-high-primary-exclusion-v1.md) and [two-low exclusion](active-inner-private-two-low-exclusion-v1.md), with exact replays ([high](active-inner-private-high-primary-exclusion-v1.js), [low](active-inner-private-two-low-exclusion-v1.js)).
3. If the private hue is the active isolate, the [ordinary two-low argument](one-chord-d-private-strict-at-least-one-high-primary-v1.md) forces at least one high common equilateral primary, contradicted by the [widened high-primary exclusion](active-isolate-private-high-primary-exclusion-v1.md) and its [finite replay](active-isolate-private-high-primary-exclusion-v1.js).

These exhaust all possible private positions; a primary of order four cannot be adjacent to the five-site in the component. Reversing the active path is legitimate because the robust graph at \(Y\) is unspecified: every local mask is only tested against the upper bound of the complete graph minus the active pairs, never used to assert those pairs actually contact. This does not identify geometries with a fixed prescribed chord pattern. ∎

The result strengthens the [specified one-chord exclusion](one-chord-da-to-strict-no-retained-edge.md). It does not force a strict site or unequal-five adjacency to exist, exclude neighbors of another active-graph type, or resolve six-colorability of the plane.
