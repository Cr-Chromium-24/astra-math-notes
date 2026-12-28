# 111 corollary: both outsider orders odd; all controlled spokes have triple free ratio and exact torsion self
Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; mathematical argument and applicable computational certificates independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. The path classifications below have both been independently checked. Scope: the established actual equal-speed 111 rank-one radial full-square residual with three non-torsion core selfs D_0,D_1,D_2 oriented to equal positive free coefficient and two nonadjacent torsion outsiders T,U of non-prime-power order prime to3. This corollary needs only the already proved [genuine three-path incidence](verify-rank-eight-seven-square-nine-paths-triangle.js), [equal-speed reduction](rank-one-torsion-outsiders-equal-core-speeds.md), [actual group inclusion](square-111-quartic-zero-spoke.md) and [prime-power outsider exclusion](square-111-prime-power-outsider.md) of outsiders in every two-core subgroup, and the two new L1 path results.

For either fixed outsider T, the three genuine selected mixed paths with this outsider as leaf have the oriented differences W_i=D_i−D_(i+1) (or the reverse cyclic orientation, which is harmless). They are nonzero finite elements because the actual radii distinct, and W_0+W_1+W_2=0. The earlier genuine group criterion gives T∈<W_i> for each i. If W_i≠±T, then the actual retained doubled cross P_i lies in <D_i,D_(i+1)>=<W_i>⊕Z D_(i+1); write P_i=k_i Y_i+S_i. The independently checked path classifications say:
* if k_i≡0 mod3, failure requires N=ord(T) ODD and S_i=±T;
* if k_i≢0 mod3, invert P_i if necessary to normalize k_i≡1. Failure requires ord(W_i)=14, T=±3W_i, S_i=W_i in that normalization.

Suppose N is even. Then for every i either W_i=±T, or the actual controlled path must be the second case, forcing N=14 and W_i=±5T (because 3 inverse modulo14 is 5 and T,W_i both have order14). If there is no controlled path, all W_i=±T and their sum is an odd multiple ±T or ±3T, nonzero because T has even order. If a controlled path exists, N=14, and every W_i is an ODD multiple of T (either ±1 or ±5). Their sum is again an odd multiple of the element of even order and cannot be zero. Both cases contradict the actual difference identity. Thus N is odd. Apply the same argument independently to U; both outsider orders must be odd.

Consequently for EVERY genuine controlled path of either outsider, the k≢0 mod3 classification is impossible (it forces N=14), so its actual doubled cross is
                    P=3l Y ± T,
with integer l (nonzero by the [earlier no-zero-spoke theorem](square-111-quartic-zero-spoke.md)), or the analogous identity with U. The exceptional uncontrolled choice W=±T must still be handled separately. This is stronger than merely bounding free exponents: the residual torsion is the actual outsider self in the group, and the signed free ratio is an INTEGER MULTIPLE OF THREE. All three core difference orders are multiples of both outsider orders. Their minimum possible outsider full order is now 35 (odd prime-to3 composite non-prime-power).

This advances the arithmetic 111 residual without any new field embeddings or geometry assumption. The theorem does not exclude the whole 111 residual or settle the whole-plane coloring problem.


## Proof and replay index

- [equal-core-controlled-spoke-phase-gain.md](equal-core-controlled-spoke-phase-gain.md)
- [controlled-kmod3-positive-index-torsion.md](controlled-kmod3-positive-index-torsion.md)
- [kmod3-primitive-cyclic-cover.md](kmod3-primitive-cyclic-cover.md)
- [verify-kmod3-primitive-cyclic-cover.js](verify-kmod3-primitive-cyclic-cover.js)
- [l1-affine-short-relation-elementary.md](l1-affine-short-relation-elementary.md)
- [l1-affine-two-relation-finite-toric.md](l1-affine-two-relation-finite-toric.md)
- [verify-l1-affine-toric-identity.js](verify-l1-affine-toric-identity.js)
- [l1-affine-toric-components.md](l1-affine-toric-components.md)
- [verify-l1-affine-toric-components.js](verify-l1-affine-toric-components.js)
- [l1-affine-toric-high-order-closure.md](l1-affine-toric-high-order-closure.md)
- [verify-l1-affine-toric-high-order-closure.js](verify-l1-affine-toric-high-order-closure.js)
- [l1-affine-degenerate-high-order-closure.md](l1-affine-degenerate-high-order-closure.md)
- [verify-l1-affine-degenerate-high-order-closure.js](verify-l1-affine-degenerate-high-order-closure.js)
- [l1-affine-order-bound1008.md](l1-affine-order-bound1008.md)
- [verify-l1-affine-order-bound1008.js](verify-l1-affine-order-bound1008.js)
- [verify-l1-affine-order-bound1008-degenerate.js](verify-l1-affine-order-bound1008-degenerate.js)
- [l1-affine-finite-complete-selector.md](l1-affine-finite-complete-selector.md)
- [verify-l1-affine-finite-complete-selector.js](verify-l1-affine-finite-complete-selector.js)
- [verify-l1-full-chain-cold-proof.js](verify-l1-full-chain-cold-proof.js)
- [verify-l1-cold2-primitive.js](verify-l1-cold2-primitive.js)
- [verify-l1-cold2-toric.js](verify-l1-cold2-toric.js)
- [verify-l1-cold2-degenerate.js](verify-l1-cold2-degenerate.js)
- [verify-l1-cold2-finite.js](verify-l1-cold2-finite.js)

The integer checks cover all bounded cases; the large-order parts are mathematical lattice, character and concatenation arguments, not a numeric search over a truncated group. The two independent reviews separately reconstructed these large-order bounds and the finite enumeration. The order-14 exceptional equivariant word obstruction is not stated as non-three-colorability of an unrestricted path; the global odd-order conclusion excludes it without assuming that stronger assertion.
