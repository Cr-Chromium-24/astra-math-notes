# Different five-lists force a matched endpoint or a mixed order

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Statement

Take a sample of six disjoint open sets of dense union in the Euclidean plane, each avoiding unit distance. At a site p write S(p) for its list of closed supports, and call |S(p)| its order. Join sites of order at least four at unit distance; a component of this high graph uses finite paths. For a pair in S(p), call it **active** at p if an open arc of the unit circle centered at p has exactly that pair as its list. A matched endpoint means that two disjoint pairs are active there.

Work in one sample terminal for [the ordinary preparation, §§2–4](nonfull-edge-preparation.md), with both closed components nontrivial at each exact two-site. These conditions can be attained together by [the binary-component preparation](binary-component-preparation.md). The preparation does not preserve a prescribed component.

**Theorem.** If a high-graph component contains an edge of different five-lists, it contains at least one of the following:

* an edge of orders four and five;
* an edge of different five-lists with a matched endpoint.

In the absence of a four–five edge, [the passage-free theorem](unequal-five-passage-free.md) separately gives an edge of different five-lists with neither private passage. These two conclusions are existential: the matched and passage-free edges need not be the same for the arguments here.

## Proof map

Assume the component has a different five–five edge but no four–five edge or matched endpoint of any different five–five edge. On the unit circle of a five-site call a slot sending if it carries the label missing at the center. Generic slots have locally constant lists; switches are common limits of generic senders and nonsenders.

1. [Primary lists](neither-five-1-primaries.md) and [the deficient-switch argument](neither-five-2-deficiency.md) show that the two common unit neighbors of each such edge must be high. Thus [the repeated row](unequal-five-repeated-row.md) forbids either private passage. This is where its binary-component hypothesis enters. [A repeated-list triangle](neither-five-5-repeated.md) would also force a matching.
2. [The three axes](neither-five-6-three-axes.md) control adjacent nonsending slots using the three consecutive high witnesses. [The flanks](neither-five-7-flanks.md) and [alternation](neither-five-8-alternation.md) show that sending status alternates in steps of 60°, every different five-neighbor is a switch, and a switch yields a whole ring of six high sites.
3. [Common phases](neither-five-9-common-phases.md) synchronize the sets of switches along different five–five edges. [Isolation](neither-five-10-isolation.md) uses arbitrarily small repeated translations and [total disconnection of the high locus](high-link-cuts.md). At any such edge phase both angular sides have fixed opposite generic parities; at least two sites of the switched ring must send with parity opposite to that of the center.
4. [The mixed triangle exclusion](neither-five-11-mixed-triangle.md) forces both flanks of each opposed site to be full. [The 120° comparison](neither-five-12-opposite.md) leaves just two antipodal opposed sites. [The final two-flank comparison](neither-five-13-matched-end.md) excludes that ring.

The numbering preserves the individual references; only Parts 1, 2 and 5 through 13 are needed. In particular no case enumeration or fixed fan classification is required. The geometric inputs include [contact comparisons](equal-four-1-contacts.md), [the prepared triple rule](prepared-triple-rule.md), [the sign rule](five-six-edges-1-rules.md) and [the opposite-slot bound, §1](unequal-five-17-matching.md), in the local scopes specified in the proof.

## Entry consequence

As in the [passage-free theorem](unequal-five-passage-free.md), the [terminal high-site theorem](terminal-high-site.md), [edgeless-locus implication](edgeless-high-locus.md) and [ordinary preparation, §5](nonfull-edge-preparation.md) give a different nonfull high edge in the same jointly prepared sample. It follows that one must encounter a different four–four edge, a four–five edge, or a component with both five–five existence conclusions above. The matched configuration itself has not been excluded.