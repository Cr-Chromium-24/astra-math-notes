# A three-label overlap at a dual four-site forces entry from the other end

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the six-hue sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). A list \(S\) is a list of closed supports. A high site has at least four letters; a high edge joins unit neighbors that are both high. A pair from \(S(X)\) is active at \(X\) if some open interval on the unit circle \(\Gamma_X\) has exactly that pair throughout. A dual four-site has two active pairs. An **entry** from \(O\) to \(X\) means there are exact intervals of active pairs on \(\Gamma_O\) arbitrarily close to \(X\).

**Local assertion.** Suppose \(X\) is a four-site and \(O\) a high neighbor with precisely three common letters. If \(X\) is dual, there is an entry **from \(O\) to \(X\)**. In particular if every high edge has at most three common letters and there are no entries, every high neighbor of any dual four-site is a four-site sharing precisely two letters.

Write \(S(X)=qijk\) where \(q\) is absent from \(S(O)\). By [the local tools, §1](three-shared-active-entry.md), activations on four letters form a matching, and an active pair is not robust at that center. Here robustness means nondegenerate common compact continua of the two closed supports in every neighborhood, not necessarily through the center.

If \(q\) occurs throughout a neighborhood of \(X\) on \(\Gamma_O\), it cannot activate at \(X\). Indeed, a transverse unit witness is excluded by nonstraddling against that arc, whereas activation would give many such witnesses. Two disjoint activations at \(X\) are then impossible.

Otherwise there are open gaps of \(q\) arbitrarily near \(X\) on \(\Gamma_O\). On sufficiently close such gaps the lists are contained in \(ijk\). Locally constant lists occur on a dense open subset, by removing the relative boundaries of the finitely many closed memberships. A singleton is impossible against \(O\). If there is no entry from \(O\), in all sufficiently near gaps each such constant list must therefore be exactly \(ijk\). This makes all three pairs on \(ijk\) robust at \(X\), also impossible for two disjoint activations. This proves the local assertion.

For the consequence, two high lists share at least two letters. With the upper bound three, the local assertion leaves just two in common; the union bound of six labels then forces the other list to have size four. No assumption on passage at a five-site, on the absence of high triangles, or on any other high edge is needed for the local assertion.
