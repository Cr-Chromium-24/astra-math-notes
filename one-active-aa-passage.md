# Two low primaries force passage at a four–six edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Fixed sample and theorem

Use precisely assumptions 1–4 of [Two through double-outsider primaries](one-active-through-doubles.md), including the local no-move hypotheses there. **Read that proof with the [compulsory marker correction](one-active-bb-6-markers.md), and the present proof with the [compulsory order clarification for Part 17 §1](one-active-aa-17a-orders.md).**

Six disjoint open sets in the real plane have dense union, each avoiding distance one. Use closed supports for membership, S(z) for the list of labels at z, Γ_z for its unit circle. The order is the list size; high means order at least four, low means less, full means six. A pair of labels at z is active if it is the exact list on an open arc of Γ_z and robust if every neighborhood of z contains a nondegenerate common compact continuum. Passage of a hue at a point of a circle means its presence on an entire open arc containing that point.

Fix one component of the graph of high sites joined at distance one. In it assume adjacent nonfull sites have equal lists, there are no five-sites or full–four–four unit triangles, and no four-site with two active pairs adjoins a full site. Keep the specified active-label robust degree, witness and exact-three rules, [supported-interface prohibition](dual-four-six-2-local-moves.md), [active-pair deletion rule](active-pair-deletion.md), and short-wedge and punctured-clearance prohibitions.

Let Y,X be unit neighbors in this component of orders four and six respectively. Suppose their common unit neighbors U,V (the *primaries*) are both low.

**Theorem.** There is a unique active pair P at Y. Name the outsiders k,m, i.e. the labels outside S(Y), so that

                   S(U)=S(V)=P∪{k}.

Then **m passes through X on Γ_Y**.

Indeed a low primary gives an active pair by [the primary tests, §2](dual-four-six-1-rules.md); the degree and no-dual rules give uniqueness. The [mixed exclusion and classification](one-active-ab-exclusion.md) gives the displayed equality, using [two doubles](one-active-double-primaries.md) and [different singles](four-six-distinct-outsiders.md). It remains to force passage in this repeated-single case.

## Proof map

Set Y=0, X=e₀ with directions in degrees, U=e₆₀, V=e₃₀₀. Write Q=S(Y)∖P, K=P∪{k}. The shoulders A=X+U, B=X+V and antipode C=2X complete the hexagon on Γ_X. Assume for contradiction that m fails to pass through X on Γ_Y.

1. [Setup and partners](one-active-aa-1-partners.md). If P is robust at X, [antipodal tests](one-active-aa-2-antipodes.md) with the [nonfull](one-active-aa-3-nonfull.md) and [full](one-active-aa-4-full.md) cases exclude k on open arcs of Γ_Y cofinally at X. The [shoulder alternatives](one-active-aa-5-mixed-shoulders.md) and [wedge](one-active-aa-6-wedge.md) then force m passage. Hence P is nonrobust at X.
2. The [passage lists](one-active-aa-7-passage-lists.md), [changing gates](one-active-aa-8-changing-gates.md) and [short arcs](one-active-aa-9-short-arcs.md) show that k cannot pass through both U,V on Γ_X. Thus the three pairs within K and the pair Q are active at X. [Fixed shoulders](one-active-aa-10-fixed-shoulder.md) are impossible; the [low gate](one-active-aa-11-gates.md), [three locks](one-active-aa-12-three-locks.md) and [shoulder comparison](one-active-aa-13-low-shoulders.md) force a high shoulder.
3. The [three-K hexagon](one-active-aa-14-equal-omissions.md), [full-shoulder case](one-active-aa-15-full-shoulder.md) and [second-triple test](one-active-aa-16-second-triple.md) exclude low C. Read [high orders](one-active-aa-17-high-antipode.md) with [Part 17a](one-active-aa-17a-orders.md): the orders being compared are A with C, and B with C. The [double switch](one-active-aa-18-double-switch.md) and [single gates](one-active-aa-19-single-gates.md) exclude full C. The [mixed low shoulder](one-active-aa-20-low-mixed.md) and [column test](one-active-aa-21-low-column.md) leave C four and A,B full.
4. [Alignment](one-active-aa-22-alignment.md) and [the other m cases](one-active-aa-23-m-at-C.md) remove m from C. The [equal gates](one-active-aa-24-equal-gates.md) and [missing Q member](one-active-aa-25-missing-q.md) leave S(C)=(K∖{d})∪Q. A [retained omission](one-active-aa-26-retained.md) controls changes on the two opposite primary slots. The [same-list case](one-active-aa-27-same-list.md) excludes d=k. Finally the [last antipode](one-active-aa-28-last.md) excludes d∈P by a short arc of a genuine m-circle and the retained-letter endpoint test.

These alternatives exhaust m nonpassage. All rotated or shifted edges used in the proof are in this same sample and component. This theorem forces passage, not the nonexistence of an edge with passage. It does not address a full primary, assert that this component survives a preparation, or conclude nonexistence of a general six-coloring.

Related approaches to boundary geometry in the Hadwiger–Nelson problem include [map-type colorings, Sokolov and Voronov](https://arxiv.org/abs/2502.01958), and the [Hadwiger–Nelson project](https://github.com/kooshi/hadwiger-nelson). Their conditions and conclusions differ from the fixed local theorem here.
