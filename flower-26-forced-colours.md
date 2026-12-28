# The colours of all 26 tracked Gibbs–Parts pieces are forced

December 27, 2026. Companion to the [tracked-piece local non-enlargement theorem](flower-26-unprescribed-contacts.md). The hypothesis that each of the 26 nearby connected monochromatic pieces has its *original* colour is redundant. The shapes alone, through finitely many robust strict unit-neighbour conflicts, force the colour assignment up to a single common permutation. This also rules out a global re-painting of the original 26 whole cells as a source of a new six-colouring for a small deformation. It does not rule out a truly split/new piece or a shape change that is not small.

If two compact old closures have an inter-piece vertex pair at distance strictly below one and another at distance strictly above one, this remains true of any two sufficiently close new closures. One can take actual points of the connected monochromatic subsets near the closure witnesses, preserving the strict signs. The product of the two connected subsets is connected; the continuous distance function on that product therefore attains one. In any proper colouring these pieces have distinct hues.

The following table supplies 18 representative strict conflicts; rotations and reflections preserve every inequality and the corresponding incidences. Names are those of the two companion manuscripts; lowercase u means L (lower outer vertex), q and s the reflected upper vertices Q and S. Entries in each near/far column give, in order, one vertex from each of the named pieces. All 36 signs are checked with outward-rounded integer interval bounds in the companion script. They also follow directly from the radical coordinates, with wide margins. For cell membership use the original outlines: C contains all P; V_i contains P_i,Q_i,q_i,S_i,s_i; E_i contains P_i,P_{i+1},Q_i,q_{i+1},T_i; O_i contains S_i,s_i,U_i,L_i; F_i contains S_i,Q_i,T_i,U_i,W_i. Reflect and rotate for G.

| Pieces | Near pair (<1) | Far pair (>1) |
|---|---|---|
| C E0 | P0 / P0 | P3 / T0 |
| E0 E1 | P1 / P1 | Q0 / q2 |
| E0 E2 | P1 / P2 | T0 / T2 |
| V0 C | P0 / P0 | S0 / P3 |
| V0 E0 | P0 / P0 | s0 / P1 |
| V0 E1 | P0 / P1 | s0 / q2 |
| V0 E3 | P0 / P4 | S0 / Q3 |
| V0 E4 | P0 / P0 | S0 / P4 |
| O0 E0 | S0 / Q0 | u0 / P1 |
| O0 V4 | s0 / Q4 | U0 / q4 |
| O0 V0 | S0 / S0 | u0 / P0 |
| O0 V1 | S0 / q1 | u0 / Q1 |
| O0 E4 | s0 / q0 | U0 / P4 |
| F0 C | Q0 / P0 | U0 / P3 |
| F0 E0 | Q0 / Q0 | U0 / P1 |
| F0 V0 | S0 / S0 | U0 / P0 |
| F0 V1 | T0 / q1 | U0 / Q1 |
| F0 E4 | Q0 / P0 | U0 / P4 |

First C and the five E_i form a clique by the first three rows and rotation. Assign six distinct hue labels accordingly. V₀ is excluded from the hues of C,E₀,E₁,E₃,E₄, so must have the hue of E₂. All V_i must similarly have the hue of E_{i+2}. O₀ is excluded from E₀,V₄,V₀,V₁,E₄, i.e. all five E hues, hence must have C's hue. Rotate for every O_i. Finally F₀ is excluded from C,E₀,V₀,V₁,E₄, hence has the hue of E₁; rotate to get F_i matching E_{i+1}. Reflecting and rotating F₀ gives G₀ (reflection in the 36° ray); it sends E₁ to E₄, so G_i has the hue of E_{i+4}. This is exactly the original flower assignment after globally naming the six colours. No assumption is made that making the *shapes* nonsymmetric preserves any symmetry of the actual assignment: rotating/reflection of the *old witness table* supplies robust constraints on the separately perturbed new shapes.

In particular there is some ε>0 such that no strictly larger disk has a proper six-colouring with 26 compact-closure-matched connected monochromatic pieces covering by closure and each geometrically within Hausdorff distance ε of the corresponding original piece. Neither their incidences nor their hue names need to be supplied first: this supplement forces the hues; the tracked-piece proof forces the twenty contacts; the twenty-vertex theorem jams them. It does not forbid extra connected pieces for which no such 26-piece cover exists. No lower bound on the ε or on the number of pieces for all possible disk colourings is claimed.

The [18-orbit verifier](verify-flower-26-colours.js) checks strict signs using integer interval arithmetic; the [independent exact verifier](verify-flower-26-independent.js) also checks the remote two-colour window and uniqueness of the six-colouring on the 115-edge forced graph. Original construction: Philip Gibbs and Jaan Parts. This work was prepared with GPT-6.2 Astra and independently checked by two other AI review passes, not human peer review.