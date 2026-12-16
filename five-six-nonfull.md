# A five–six edge forces different lists off the full vertices

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Model and conclusion

Let six pairwise disjoint open subsets of the Euclidean plane have dense union, each avoiding unit distance. Write Fᵢ for their closures and S(x) for the labels i with x∈Fᵢ. The **high graph** has vertex set the points with at least four labels, joined when their distance is one. Components are by finite paths. A four-site, a five-site and a full site have four, five and six labels respectively.

On S(x) a pair is **robust** if every neighborhood of x contains a nondegenerate compact connected subset of the intersection of its two closed supports. It need not pass through x. A pair is **active** if it is the exact list on some nonempty open arc of the unit circle Γₓ. Assume in a chosen component that each label incident to an active pair at a vertex has robust degree at least two there.

**Theorem.** If the component contains an edge between a five-site and a full site, it contains an edge with **unequal lists and neither endpoint full**. Thus that edge has sizes 4–4, 4–5 or 5–5.

The [earlier five–six result](five-six-edges.md) gave a four-site or a change between five-lists. Here a four-site by itself is no longer an exit. The new argument allows the full sites in the component to have four-neighbors and treats the resulting extra changes on their unit circles.

## Proof and dependency map

Suppose otherwise. Throughout this component, whenever two **nonfull** high sites are adjacent, their lists coincide. This includes no restriction on which nonfull sites a full site can meet. In particular every high neighbor of a five-site still carries all five of its labels.

Use the proof, notation and local geometric inputs of [Five–six edges, Parts 1–17](five-six-edges.md), replacing the assumption of no four-sites and equal five–five lists by the preceding nonfull rule. The following are the changes; no conclusion of that theorem is assumed.

1. [Rules, return isolation and the axial endpoint](five-six-nonfull-1-rules.md). Sections 1–2 give the four-site primary tests and retain the generic size bound in original Part 1 §2. Section 3 supplies the isolation required in original Part 2 §3 even with four-sites. The matching and triangle tests therefore leave the same six active-graph types.
2. [A full vertex with two four-sites](five-six-nonfull-2-triangle.md). This unit triangle is impossible under the component conditions, by a separate local argument. We need this at the full center in both of the next two replacements.
3. **Five-cycle.** For original Part 3 §1 use the cycle observation in the rules §4. In original Part 4 keep §§1–3, the angular exclusions and threshold in §4, and the marks, projection and initial words as indicated in [the detached-cycle argument](five-six-nonfull-3-detached.md). Use that argument in place of the low-only transition and terminal comparisons. Original Part 5 needs no change.
4. **Two edges, fork and four-cycle.** Original Parts 6–11 apply. Their classifications of high positions are on the five-site's rim. Additional tests at full centers use disjoint columns, two-label minima, and the robust-degree and sign comparisons; they do not forbid four-neighbors of full sites.
5. **Three-edge path.** Original Parts 12–13 apply for the same reason. In original Part 14 retain §1 through the forbidden opposite unions and the five-site argument off the exceptional phase, the slit comparison of §2, the local opposite-lift argument of §5 with its listed inputs, and the final shift §6. Replace the exclusion of all off-axis high positions and the dependent transition analysis by [the silent-hue argument](five-six-nonfull-4-silent.md).
6. **Four-edge path.** By now every five-site with a full neighbor in the component has this active graph. Use original Parts 15–17 with the rules §4 at the isolated returns and the rules §5 instead of the very last contradiction of Part 16 §7.

This exhausts the active graphs and proves the theorem.

## Consequences and scope

The same conclusion holds in a component with an edge incident to a five-site, even if the other endpoint is not full. Indeed if the conclusion failed, all nonfull adjacent lists there would coincide and the theorem would forbid any five–six edge. The five-site would therefore lie in a component of its exact five-list with an edge and no other high neighbors, contrary to [the equal-five theorem](equal-five-edges.md).

In particular, if the degree rule holds throughout the high graph and the graph has an edge, either there is a change between nonfull lists, or **there is a four–six edge and no five-site is incident to any high edge**. For this last deduction use [existence of a change of list](high-edges-need-different-lists.md) under its global assumptions. No existence of a high edge, unconditional ban on an individual edge, or resolution of the six-color question is asserted here.
