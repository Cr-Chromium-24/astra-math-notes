# A full primary of an unequal strict edge requires an opposite exact-five primary

Hand corollary with a short verification of the input motif labels. In the same fixed ordinary/binary/witnessed-triple terminal six-hue sample and high component without a four–five edge as [the full-primary double-low/attachment reduction](full-primary-double-low-attachment-v1.md), let A,B be strict unequal five-sites at unit distance. If one primary W of AB is full, the **other primary U has order exactly five**. This corollary is conditional on that full-primary reduction, not on any exact five-primary exclusion. In particular it does not assert the requisite opposite five-primary can occur.

## 1. The four surviving full-primary menus

Normalize the labels of A as in the full-primary certificate, so A misses 5 and its active path is 3–1–4–2 with isolate 0. Here pairs such as 01 name unordered pairs of hue labels. The four surviving full-primary menus give two cases:

| Missing label at B | Exact active pairs at strict B | A robust pair necessarily used by an actual cut to W |
|---|---|---|
| 2 | 03, 04, 35 | 01 |
| 3 | 01, 02, 25 | 04 |

There are two necessary menus in each case. This is only a labeling extract from the already stated full-primary test. Run [full-primary-opposite-five-overlay-v1.js](full-primary-opposite-five-overlay-v1.js) with the frozen [full-primary verifier](full-primary-double-low-attachment-v1.js) beside it. The wrapper checks these statements at precisely the original role menus surviving the full-primary tests and checks the broad certificate's anomaly counts; it makes no new geometric pruning. Output: `{"2":2,"3":2}`.

## 2. U cannot be low or full

The original AB edge is retained: an ordinary private passage would force both primaries low by the repeated-row theorem, whereas W is high. If U were low, the [unequal retained five-edge primary table](neither-five-1-primaries.md) applies. The private colors of A and B are both active endpoints: at A its private color is the hue missing at B (2 or 3), and at B the private color is 5. The only single-owner low types would make the owner's private hue active twice, impossible. A double-private low requires both endpoints' private activation partners to be the **same common hue**. For B missing 2, A's partner is 4 and B's partner is 3; for B missing 3, A's partner is 1 and B's is 2. Both cases fail.

If U were full, repeat the labeling extract after reflecting the geometry across the line AB (fix this same labeling at A and B). The strict B profile, including its missing hue, is unchanged, so the required A cut is again 01 or again 04 respectively. A fixed compact true common continuum of that pair through A lies locally in the target circle whenever the two shared component roles cross. It cannot lie locally in both Γ_W and Γ_U, two different circles whose common set is finite. This is the same contact-charge uniqueness fact: both cuts would pin the same common continuum, not just some tangential directions. Thus a second full primary is impossible. U is high and unit-adjacent to A and B, so the no-four–five hypothesis leaves exactly order five.

## Scope of later composition

If all exact-five primary branches are excluded under the same fixed hypotheses, this result eliminates every full primary of an unequal strict edge as well. A conclusion excluding the unequal strict edge itself also needs a two-low exclusion: [the existing two-low roadmap](chordless-active-path-two-low-roadmap-v1.md) assumes **additional core-clearing terminality in that very sample**. The present corollary does not add that hypothesis, reselect the representative, or claim the original component survives such a change.

AI-assisted research note, independently checked and not peer reviewed. Part of the [planar unit-distance six-color problem](https://www.erdosproblems.com/508).
