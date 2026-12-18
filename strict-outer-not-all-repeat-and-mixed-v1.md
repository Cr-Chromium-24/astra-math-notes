# A doubly unequal exterior exit gives a same-component mixed edge

All claims are in one fixed jointly ordinary/binary/witnessed-triple/triple-core terminal sample, in a high component without four–five edges. Start from an **already formed** strict unit triangle, not an isolated strict edge.

## At least one exterior five-site differs from both its parents

The audited inner results give three distinct input five-lists and three exterior tips of order exactly five. Normalize O,P,Q as in strict-triangle-outer-v3.js. Suppose each exterior tip repeats one of its two strict parents. In the original exterior checker, for each of its three auxiliary masks replace the unrestricted six-mask by either parent five-list. There are eight combinations, and every actual sample in this case lifts to one of them: the two rim slots, on each of the two phase signs, that limit to the tip must all have lists contained in that single actual five-list. Nothing about activity, robustness or new genuine germs at any exterior tip is used.

Run [strict-outer-not-all-repeat-overlay-v2.js](strict-outer-not-all-repeat-overlay-v2.js) passing the audited strict-triangle-outer-v3.js filename. This calls the same original row solver with just the three masks changed. It finds 38 unrestricted input profiles and zero profiles in which all three exterior masks can simultaneously be chosen as parent lists. Thus some exterior W is different in list from **both** its parents. The statement does not exclude an individual exterior tip repeating one parent.

## If that exterior W is spanning, the mixed edge already follows

Fix such W in the same graph component H, whose parents Y,X are unit adjacent. Both unequal edges WY,WX are retained: the other parent is a high common primary, so private passage would contradict the low-primary conclusion of unequal-five-repeated-row.md. Hence W joins the same retained component D of the input strict triangle.

Suppose the activation graph at W contains a spanning path. On the regular unit hexagon about W containing Y and X, those two consecutive vertices are both high and nonretaining: neither contains the entire five-list of W. There is no order-four vertex on that hexagon. The local [high-run lemma](five-spanning-runs.md) therefore applies to the maximal consecutive high run containing them. Its alternative of exactly three sites with retaining ends and one nonretaining middle is impossible because this run already contains two nonretaining sites. It follows that some end Z of this run is nonretaining. Z is an order-five site different in list from W. An inside-neighbor of Z in the run is a high primary of WZ, and the immediately outside neighbor is a low primary, by maximality and the local spanning hexagon theorem. Thus WZ is mixed. Its high primary makes it retained again, and since it meets W it lies in the original D. The argument uses no assumption that the other endpoint or every matched vertex of D is spanning.

For completeness, the way to supply the spanning hypothesis is separate from this overlay. If the unmatched and exact-matching exterior overlays independently pass, combine them with the audited exact-path-plus-isolate exterior exclusion. Then every W is matched. It has an unequal five-neighbor, so [the robust Hamiltonian theorem](five-cut-hamiltonian.md) with [its cover clarification](five-cut-1a-cover.md) embeds its active graph in the complementary pentagon. A matched subgraph there with an isolate is precisely exact matching or exact path plus isolate; both are now excluded at an exterior W. The only subgraph covering all five labels without containing a spanning path is the exact three-edge fork, excluded in this fixed sample and no-four–five high component by [the completed fork theorem](five-fork-31-sixty.md), with [the short-span exclusion](five-fork-28r-short-exclusion.md). Therefore W is spanning. This last step does not follow from absence of the two matched-isolate types alone: the unmatched exclusion is essential.

The completed implication is from a strict triangle to a same-D mixed edge having a spanning endpoint. It does not assert a mixed double, does not invoke the old all-matched-spanning component hypothesis (the starting strict vertices themselves have isolates), and does not settle six-colorability.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
