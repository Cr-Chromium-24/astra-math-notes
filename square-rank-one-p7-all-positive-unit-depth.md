# All positive common local-unit depths above 7 are excluded in the rank-one full-square residual

27 December 2026 (Beijing date).

> Working manuscript developed with GPT-6.2 Astra Ultra. The proofs and exact certificates in the following chain passed two independent internal reviews; not externally peer reviewed.

**Theorem.** Under the five-root full-square residual hypotheses of the preceding rank-one angular-group reduction, let (v) be a finite place above 7 at which the non-torsion unit generator and all angular units are local units. Write (e=v(7)), and let (alpha=v(x_i-x_i^{-1})) be the common self-chord depth of the five half-self units (x_i), as in the [equal-ideal and archimedean reduction](square-rank-one-unit-ideal-arch-bounds.md). Then a residual configuration can have only (alpha=0).

**Proof.** Suppose (alpha>0).

1. For (0<alphale e/6), apply the [complete shallow-depth theorem](square-rank-one-p7-all-shallow-unit-depth.md), including noncritical, aligned critical and unaligned critical cases. This excludes the configuration.
2. For (alpha>e/6), the [all-prime deep theorem](rank-one-all-prime-deep-nonprime-noninteger-exclusion.md) forces (alpha=Ke) with a positive integer (K) and the normalized logarithmic residue (Ginmathbb F_7^	imes).
3. If the five normalized self exponents have a single inverse class, the [5/7 single-class theorem](square-rank-one-p57-deep-prime-G-same-class.md) excludes that case. Otherwise, apply the [corrected v2 deep mixed-class theorem](square-rank-one-p7-deep-prime-mixed-complete-v2.md). Its exact enumeration covers all six assignments of each sporadic speed vector, including the ones omitted by the earlier unpublished v1 checker: the general corrected census contains 6,075 relation states, all excluded, and the (K=1) census is also complete. See [main replay](verify-p7-deep-prime-mixed-complete-v2.js), [independent replay](verify-p7-deep-prime-mixed-complete-independent.js), and [remaining 648 from the positive all-H census](p7-deep-bad-allH-remaining648.json).
   
The cases exhaust all positive depths. Therefore (alpha=0). (square)

This is a local arithmetic necessary condition within the exact rank-one full-square residual, not a proof of nonexistence of that residual, an exclusion of every prime, a finite seven-chromatic unit-distance graph, or a solution of planar six-colorability.
