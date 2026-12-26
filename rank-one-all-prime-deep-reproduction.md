# Reproducing the all-prime deep positive local-unit result

See the [complete synthesis](rank-one-all-prime-deep-positive-exclusion.md). Every stage concerns the inherited rank-one full-square residual, not arbitrary unit-distance graphs. The current manuscripts retain exact intermediate results; their historical statements about remaining cases are superseded by the final synthesis. All finite certificates contain positive colorings or exact algebraic contradictions, not negative or incomplete solver statuses.

The existing foundational manuscripts are [rank-one full-square structure](radial-rank-eight-seven-full-square-five-roots.md), [nine-path divisibility](square-nine-paths-character-divisibility.md), [orientation-free character coloring](three-ring-orientation-free-character.md), [strict integer speed classification](square-all-infinite-uniform-height-strict-five-speeds.md) and [all-prime normalized deep reduction](rank-one-all-prime-deep-nonprime-noninteger-exclusion.md). The [all-prime higher/lower mixed path lemma](plane6_all_prime_higher_lower_mixed_path_v2.md) supplies the actual finite-group extensions. At 2, 3, 5, 7 the earlier positive-depth results apply directly. No computation about the entire plane is hidden in these certificates.

All checkers use Node.js and standard libraries only. Keep the JSON data beside each checker. A sequential, exact replay can be run as follows (some exhaustive finite screens take several minutes):

```sh
node verify-all-prime-nonprime-log-exclusion.js
node verify-strict-three-of-five-speeds.js
node plane6_verify_all_prime_higher_lower_mixed_path_v1.js
node plane6_verify_deep_prime_field_single_class_all_primes_v1.js
node plane6_verify_four_five_class_strict_speed_obstruction_v1.js
node plane6_verify_four_five_class_generic_order4_v3.js
node plane6_verify_two_good_one_small_phase_v1.js
node plane6_verify_three_class_same_leaf_selector_v1.js
node plane6_verify_large_prime_doubling_mixed_v3.js
node plane6_verify_large_prime_order2_order4_two_class_v1.js
node plane6_verify_large_prime_three_class_exclusion_v1.js
node plane6_verify_deep_sparse_prime_phase_certificates_v3.js
node plane6_verify_low_cutoff_modular_phase_transfer_v1.js
node plane6_verify_generic_special_ratios_above1000_v1.js
node plane6_verify_deep_sparse_prime_phase_certificates_v4.js
node plane6_verify_deep_mixed_all_small_primes_v1.js
node plane6_verify_deep_doubling_p19_p23_v1.js
node plane6_verify_deep_p29_p61_order2_completion_v1.js
node plane6_verify_deep_p19_p43_p73_triangle_completion_v1.js
node plane6_verify_p11_deep_mixed_K1_and_unequal_v1.js
node plane6_verify_deep_p13_p17_templates_v1.js
node plane6_verify_deep_doubling_p13_v1.js
node plane6_verify_deep_p13_order2_unlinked_completion_v1.js
```

The original v3 large-prime phase archive contains six shards and 4,778 fixed positive phase witnesses. The v4 supplemental archive contains seven shards and 5,370 required positive witnesses, covering the finite actual norm factors in the lowered prime range. The p11 checker reads the supplied p11 mixed-order-5 templates. The four/five-class v3 code reconstructs the determinant and finite-screen computations from the earlier versions; no previously cached solver result is required. The main mathematical proofs retain their complete exact case hypotheses.

Developed with GPT-6.2 Astra Ultra; independent internal mathematical reviews and exact replays passed. These are research notes, not peer-reviewed publications. Shallow depth, common zero depth and the full planar problem are not resolved by this result.
