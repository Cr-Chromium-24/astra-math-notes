# Private passage from a four-site at a five-centered circle

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Take one six-hue sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Lists \(S\) refer to closed supports. High sites have order at least four. A pair is active at a site when the pair belongs to its list and occurs as an exact list throughout a nonempty open interval of its unit circle. Assume:

* All high edges (high sites at distance one) share at most three labels.
* There is **no entry**: no high site has open intervals of an exact active pair on its circle arbitrarily near a high neighbor.

**Theorem.** At every high edge \(O,X\) with \(O\) of order five and \(X\) of order four, the unique label \(q\) of \(S(X)\setminus S(O)\) occurs throughout a relative neighborhood of \(X\) on \(\Gamma_O\), the unit circle about the **five-site**. Thus at the four-site \(X\), the unique unit witness of \(q\) is \(2X-O\).

This is a conditional statement in the fixed sample. It does not assert that an edge of these two orders exists or that pair entry is impossible. We first prove two facts for an arbitrary five-site, allowing high neighbors.

## 1. Central triples

Fix a five-site \(O=0\) missing \(q\) and call its letters central. Let \(E\) be its active graph. Use [the five-site path proof, §1](three-shared-five-path.md) for the following tools. Generic rotations of six evenly spaced slots on \(\Gamma_O\) have all six lists locally constant, low (of size at most three), with adjacent lists disjoint and opposite slots together using at most three central letters. No central singleton is possible; an exact central pair persists on an interval. Two adjacent low slots cannot have \(q\) and a common central letter, even when not generic. Generic parameters are dense and open.

Suppose there is an open interval on \(\Gamma_O\) of constant exact triple \(T\) of central letters. Write \(D\) for the remaining central pair. **No point of \(\Gamma_O\) has exact triple \(q+D\).** Otherwise let \(v\) be such a point and take \(u\) in the triple interval not parallel to \(v\). At \(u+v\) all letters of \(T\) are barred by transversality at \(u\). But the unit circle of \(v\) is covered by \(T\) by [complementary coverage at exact triples](prepared-triple-rule.md) and [the local contact arguments](three-shared-active-entry.md). For clarity, the coverage uses ordinary preparation: a gap on the circle of an exact triple would have a locally constant interval of central singletons, pairs, or all three. Singletons fail against the center, pairs would activate at a triple, and all three are excluded by bracketing on that interval in tangent directions at its center.

We claim every exact central triple on the circle contains an edge of \(E\). Suppose \(T\) is independent. Its exact locus is open: nearby only \(T\) is admitted, with neither a singleton nor an exact pair possible. Take a component \(I\) of this open set. It is not the entire circle by transverse disjointness. Each endpoint retains \(T\), and can only have \(q\) additionally by the bound on high-edge overlaps; it must indeed have \(q\) by openness. This is a nonpassing four-site on \(\Gamma_O\). By [both primaries double](three-shared-both-doubles.md), the two slots shifted by \(\pm60\) degrees at this endpoint retain \(D\), and both lack \(q\).

On each shifted interval \(I\pm60\), the slots miss all of \(T\) by transversality. Where \(q\) is absent, the list must therefore be \(D\). This alternative and the one carrying \(q\) cannot meet, since the exact triple \(q+D\) has just been excluded. By the endpoint lists and connectedness, both shifted intervals have list \(D\) throughout.

At any generic six-slot rotation starting at \(u\in I\), the two slots at \(\pm120\) from \(u\) must now carry \(q\): each is adjacent to one \(D\) and opposite the other, so a central-only list would violate the opposite bound. The antipode \(-u\) cannot have \(q\) and can use only \(T\) by the opposite bound at \(u\); thus it also has exact list \(T\) by independence. Apply the same interval argument to the component containing \(-u\). Its adjacent slots must have list \(D\), whereas these are the very two slots just shown to carry \(q\). This proves the claim.

## 2. Adjacent changes when a central label is isolated

Assume \(E\) has an isolated vertex \(i\). Each generic six-slot rotation has at least two slots carrying \(q\). Otherwise five consecutive slots lack \(q\); by §1 choose an active pair at each from the remaining four central letters. Adjacent chosen pairs must be disjoint, hence alternate complementary pairs. The first and fourth are then disjoint at opposite slots, a contradiction.

The slots carrying \(q\) are independent in the cyclic six-slot graph. With at least two members their index set is contained in one parity class or consists of one antipodal pair. Use five possible types: the two parities and the three specific diameters. The closures of the generic parameter sets of these types cover the angle circle. At least two are nonempty since a shift of 60 degrees permutes the types without fixed points. Two distinct types therefore meet. Passing to fixed index sets on two sequences converging to a meeting, some index carrying \(q\) in one is adjacent to an index carrying \(q\) in the other. Indeed opposite parities with two or more choices each cannot avoid adjacency. A diameter and a parity set have this property by looking at the diameter's opposite-parity end; two different diameters also do.

Each of those two neighboring slots thus has both \(q\) and a central-only list cofinally on generic intervals. A high slot of this kind would be nonpassing at \(O\)'s circle and have both neighbors lacking \(q\) by [the double-primary result](three-shared-both-doubles.md), impossible. Thus both are low, each with exact triple \(q\) plus an active pair, by the central-only intervals and no central singleton. Their two active pairs are disjoint by the adjacent low comparison.

## 3. Conclusion

Suppose the asserted passage fails at \(X\). The [common-neighbor rule](three-shared-five-poles.md) supplies names
\[
          S(O)=ijd\ell e,\qquad S(X)=qij\ell,\qquad qi\ \text{active at }X.
\]
The [both-double theorem](three-shared-both-doubles.md) gives exact \(T=ij\ell\) intervals cofinal at \(X\) and the shifted \(de\) intervals. The two exterior letters \(d,e\) cover \(\Gamma_X\) near \(O\) by no entry from \(X\) and the [four-site central-only test](three-shared-active-entry.md). The [five-site path theorem](three-shared-five-path.md) and [the isolated-activation lemma](three-shared-isolated-activation.md) now give that \(i\) is isolated in \(E\). Thus \(E\) is a path on the other four letters, with \(de\) active. By §1 \(T\) contains an active edge, necessarily \(j\ell\). The only disjoint pair of edges in this path is consequently \(de,j\ell\).

The adjacent changes of §2 give an exact triple \(qde\) on \(\Gamma_O\), forbidden by the \(T\) interval in §1. This proves the claimed passage. It bars every transverse \(q\) witness of \(X\), and the center \(O\) lacks \(q\). Since every high label is witnessed, only \(2X-O\) remains, proving the last assertion.
