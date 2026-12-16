# No two low double-outsider primaries at a one-active four–six edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

## Fixed-sample theorem

Use exactly the sample and assumptions 1–4 in [Two through double-outsider primaries](one-active-through-doubles.md), including its [compulsory marker correction](one-active-bb-6-markers.md).

In short, six disjoint open sets in the real plane have dense union, each avoiding distance one. Lists are of closed supports. High sites have order at least four, low sites have smaller order, and full sites have all six labels. In a fixed component of the graph joining high sites at unit distance, every edge between nonfull sites has equal lists. There are no five-sites, no full–four–four unit triangles and no dual four-sites adjacent to a full site in the component. Retain the active-degree, full-witness and no-exact-three-activation conditions, and the fixed local prohibitions and two-sector rule of the linked hypotheses. In particular a pair at a site is active when it is an exact list on an open arc of that site's unit circle; both labels must belong to the site.

Let Y be a four-site with exactly one active pair and X a full unit neighbor in this component. Call the two labels missing at Y the outsiders. The two common unit neighbors of Y and X are the primaries.

**Theorem.** The primaries cannot both be low and each contain both outsiders.

In particular, when both are low, at least one is the active pair of Y plus a single outsider by [the primary tests, §2](dual-four-six-1-rules.md). If each carries only one outsider, those outsiders must be the same by [the distinct-outsider exclusion](four-six-distinct-outsiders.md). The latter uses only the fixed two-sector and supported-interface conditions already included here. This leaves the two single-outsider primaries with the same outsider, a single and a double, and cases with a full primary.

## Proof and scope

Name the four labels of Y as 1234, with active pair P=12, and write Q=34, F=km for the remaining central pair and the two outsiders, respectively.

* The [through result](one-active-through-doubles.md), read with the [marker correction](one-active-bb-6-markers.md), forces a missing passage at one of the two primaries if both were low doubles.
* [The shared-letter reduction](one-active-bb-same-extra.md), completed by [the distinct-Q argument](one-active-bb-distinct-q.md), then forces both primaries to have the same list hkm, with h in Q. At each, at least one outsider fails to pass through on the circle of X. No assumption of identical failures or of low next switches is made.
* [The common-letter exclusion](one-active-bb-shared-q.md) rules this out. The two outsider-only slots on the circle of X must recur simultaneously. At the ends of these simultaneous intervals, the opposite slot forces a fixed active-pair letter on a translated arm. Both primaries must change at each end; the ordered angles of repeated ends contradict the signs of those arms.

All work is within the same fixed sample and component. No preparation is performed, no site or component is asserted to survive a replacement, and no conclusion is drawn here that an arbitrary six-coloring gives this particular configuration.