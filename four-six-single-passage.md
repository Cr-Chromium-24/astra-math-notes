# Passage at a low single primary

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Setting and statement

Use precisely the fixed-sample assumptions of [A four–six edge must have a full common neighbor](four-six-full-primary.md), including the [AA passage theorem](one-active-aa-passage.md), the [Part 17 order clarification](one-active-aa-17a-orders.md) and the [mandatory double-outsider marker correction](one-active-bb-6-markers.md).

Thus there are six disjoint open subsets of the real plane, dense in union, each avoiding distance one. S(Z) denotes the labels present in the closed supports at Z, and Γ_Z the unit circle about Z. An edge joins points at distance one. Use the stated component of the graph of high sites (at least four labels), with the order restrictions, robust-degree, witness, exact-three and local no-move hypotheses [listed in assumptions 1–4 here](one-active-through-doubles.md). In particular a full site has all six labels, and a low site has fewer than four. An active pair of a site consists of two of its labels occurring as the exact list on an open arc of its unit circle.

**Theorem.** Let YX be an edge of this component with Y of order four and X full. Let U be a low common unit neighbor of Y and X with exactly one outsider k, meaning exactly one member of S(U) is outside S(Y). Then **k passes through U on Γ_X**: some open arc of Γ_X containing U carries k throughout.

By the [primary tests, §2](dual-four-six-1-rules.md), U has an exact triple consisting of k and the sole active pair of Y. The other common unit neighbor is full by the cited full-primary theorem. One immediate consequence is that k is absent at both adjacent 60° positions of U on Γ_X by transverse chords.

This is a passage theorem in a single sample, not an exclusion of all low single primaries. It neither treats the low double-outsider case nor rules out two full common neighbors. No occurrence or preservation of a specified edge or component under a change of sample is asserted.

## Proof

Assume passage fails. Take Y=0, X at bearing 0° from Y, U at 60°, V at 300°, and put A=X+U, B=X+V, C=2X.

1. [The other pole and the far end](four-six-single-1-pole.md). The failed passage makes every pair of the low triple active at X. The other common neighbor B of X,V is four with a restricted list, and C must be low.
2. [Two equal low triples](four-six-single-2-returns.md). The other outsider to Y cannot pass through X on Γ_V. The resulting omissions force A full, B to have Y's list and activation, and C to have U's triple.
3. [The two gates and the missing exterior](four-six-single-3-gates.md). At A exactly one pair complementary to the low triple is active among its three exterior labels. The return comparison and two opposite-slot tests force incompatible one-sided arms.

All rotated edges and all endpoint uses stay in the same sample and component. Earlier geometric arguments with stronger global assumptions are used only in the local forms detailed in the proof. No computational premise is needed.