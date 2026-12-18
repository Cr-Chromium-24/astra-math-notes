# Endpoint- and midpoint-private P5 versus a strict five: no mixed primaries

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

## Scope

Use one fixed ordinary/binary/witnessed-triple terminal dense-open proper six-hue sample, and a high unit component containing no four–five edge. Let YX be a retained unit edge of two different five-lists. The exact active graph at Y is a–h–d–b–c, and X is independently strict: its robust graph is an exact pentagon and its active graph is a four-vertex path plus isolate, with its established true fan and nontrapped germs. Let p be the Y-private hue, replaced by k at X. If p is **a (endpoint) or d (midpoint)**, the two common equilateral primaries cannot be one high and one low. Reversing the named path covers private c as well. This does not remove the one-high/one-low charts for a near-end private hue, nor the both-low case here.

## The changed lists and actual cuts

Normalize the high primary to U=e₆₀ and the low one to V=e₃₀₀ by planar reflection, with Y=0 and X=e₀. In the [asymmetric mixed construction](p5-near-end-vs-strict-mixed-primary-menus-v1.md), replace the Y-private letter h by the parameter p, **without changing the order or labels of the stipulated P5**. The one-ended disjoint-cut lemma gives one or two true X→Y cuts, each simultaneously a Y activation among the shared hues. At p=a the allowed sets are {hd}, {bd}, {bc}, {hd,bc}; at p=d they are {ah}, {bc}, {ah,bc}. Ordered signed phases are both enumerated. A pair of cuts must be disjoint, and one phase cannot receive two. The X-side strict choices run over every cyclic order of its five actual labels (modulo reversal), every active isolate and every nonconstant shared sign partition; strict cut locations are inherited from that sign partition, not inferred from a surviving CSP solution.

The [ordinary low-primary table, §2](neither-five-1-primaries.md) determines the necessary possibilities for V, reported below with the required activations at X. In each X-owned triple the two non-k hues form a shared active pair at Y, and in each Y-owned triple they are the two active neighbors of p. A double uses one active neighbor of p.

| p | Ownership | V list | Required active pairs at X |
|---|---|---|---|
| a | X | hdk | hk and dk |
| a | X | bdk | bk and dk |
| a | X | bck | bk and ck |
| a | both private | ahk | hk |
| d | X | ahk | ak and hk |
| d | X | bck | bk and ck |
| d | Y | hbd | hb |
| d | both private | hdk | hk |
| d | both private | bdk | bk |

These lists are checked against the **exact** X active graph. The near-end-specific final hand exclusions (degree-three at U, outer-rim arguments, reverse cut) are not used. Shared X→Y cuts are prescribed one at a time in the proper phase; only an unprescribed phase can use the short-arc exclusion relative to a single opposite cut. When there are two cuts neither phase uses that exception.

## Why the asymmetric checker otherwise does not change

Use the same necessary conditions as the near-end mixed proof, not its exhaustion or numerical outcome. In particular:

* At Y, by the same spanning-P5 central-triple exclusion, its generic rim lists are senders containing k, or exact active pairs. Its near-site allowable graph in the other rims is the complement of those same four active edges, not an assumed exact robust graph. At X allow a rim triple; near X enforce its actual robust pentagon. No true Y fan or reverse cut is installed.
* At high U, the strict X cuts/roles are forced as in the mixed proof, including the unequal-five retention obtained from common high primary Y. The para-meter p at Y still supplies the transverse witness in the retaining/full comparison; its position along the active path is irrelevant to that comparison. All U lists of size five or six are tried.
* At low V, its whole rim must be covered by complementary hues. The true signs at X on the retained colors vary: otherwise one open side near V would be empty or entirely X's only missing hue p. The latter cannot cover the transverse arc of Γ_Y whose center Y retains p. The original X→Y and upper X→U cuts force the same signs on V-retained colors as in the mixed proof. The checker actually **allows** additional τ_V choices that have an X robust edge split across τ_V; it never needs to remove them. Keeping those choices is conservative, and the reported menu totals count them.
* The signed six-slot disjointness constraints are identical for each center and for same columns of unit-separated centers. The x₄ and y₅ slots use the low palette; the latter uses the signed X role at V. On V's rim, v₂ near Y uses the inherited original X role and permissible Y graph, while v₁ near X uses the exact X palette and robust graph. The ordinary opposite-rim bound is m−2 on the central hues at each high center of order m, with no such cap at V. Propagate from all forced hues of a domain (intersection over lists) as actual short closed-support arcs, then remove only unit-straddling conflicts and exact pairs with identical fixed strict side. Repeated same-sign support search retains every list occurring in any surviving word, not just a chosen word. Every removal is independent of the numerical code for p.

## Exact replay

The [standalone ES2022 replay](p5-end-midpoint-vs-strict-no-mixed-v1.js) performs the mixed checker with both parameters. The first column counts allowable ordered menu/role choices, including the relaxation above. The second asks for both simultaneous signed words without opposite caps or the iterative true-arm tests. The last column adds those bounds and true-arm propagation. Whenever the actual geometry exists, its word does at all sufficiently short simultaneous generic offsets of each sign; intersections of surviving domains then give whole compulsory half-arcs by density and closedness, preserving the actual geometry at every iteration.

| Y-private | Candidate menus | Both preliminary signed words | After bounds and true-arm propagation |
|---|---:|---:|---:|
| a, endpoint | 2,648 | 81 | **0** |
| d, midpoint | 3,864 | 124 | **0** |

The detailed rows (menus → both signed words → final) are a: bc 732 → 25 → 0, hd 840 → 31 → 0, bd 888 → 18 → 0, bc+hd 188 → 7 → 0; d: ah and bc each 1,638 → 50 → 0, ah+bc 588 → 24 → 0.

Thus no mixed-primary edge exists in either of these two orbits under the stated hypotheses. Together with their separate two-high exclusions, both primaries must be low in either orbit if such an edge exists. This does not assert that such an edge exists, or determine the general plane six-colorability question.