# A retained edge cannot stay in an entirely strict high component

Dependency map and two-reflection proof. Both finite triangle inputs below were independently audited and reproduced. Work in a fixed ordinary/binary/witnessed-triple/triple-core terminal six-hue sample. Let H be a high component with no four–five edge. A strict site means a five-site whose robust graph is a chordless pentagon and whose active graph is a three-edge path leaving one isolated hue. Let D be the retained unequal-five-edge component of a chosen edge YX in H. The conclusion, is that H cannot have such an edge while **all high sites of H** are strict. More locally, if Y,X are strict, a full or nonstrict high site is forced along the following bounded chain. We do not infer that a nonstrict exit itself belongs to D.

## Inputs

1. [Two-low exclusion](chordless-active-path-two-low-roadmap-v1.md): a retained unequal-five edge with two strict endpoints cannot have both primaries low. Private hues may be active. This ensures one initial high primary P. Every high primary of YX lies in H by unit adjacency.
2. [Three different lists](strict-triangle-no-repeated-lists-v1.md), with the [finite checker](strict-triangle-no-repeated-lists-v1.js): a high unit triangle all of whose vertices are strict has pairwise different five-lists.
3. [All exterior tips high](strict-triangle-outer-v3.md), with the [finite checker](strict-triangle-outer-v3.js): such a strict triangle, now known from input 2 to have three different lists, has **each** outside equilateral tip high. Here the high parameter in the checker is unrestricted; the conclusion does not classify that site's own graph.
4. [Unequal-five repeated passage](unequal-five-repeated-row.md): in this same no-four–five high component, an unequal five–five edge with a high common unit neighbor is retained. The common neighbor need not be strict for this implication. The no-four hypotheses used to exclude passage hold in H.
5. [True shared-contact capacity](strict-any-private-alignment-v1.md): each retained edge from a strict Y to another strict five-site uses at least one shared robust cut at Y. Fix one true common continuum through Y for each of its five robust pairs. For a cut, opposite full side roles trap its corresponding fixed local continuum on the unit circle centered at that neighbor. It cannot serve two distinct neighbors since two distinct circles have no nontrivial common continuum. Therefore **at most five distinct strict retained neighbors** are allowed at Y. This is not a degree bound for arbitrary high neighbors.

## Two reflection layers

If P is not strict, it is already the required exit in H. Otherwise orient the first triangle as Y=0, X=e₀, P=e₆₀ (reflect if necessary). An outside tip asserted high is in H because it is unit-adjacent to both ends of the edge being reflected across. Under the hypothesis that all of H is strict we can continue; without that hypothesis any high tip which is not strict gives the local exit and that particular reflection chain need not continue.

In the first layer reflect the triangle Y,e₀,e₆₀ across its two edges incident to Y, obtaining high tips e₃₀₀ and e₁₂₀ by input 3. If they are strict, there are strict triangles Y,e₃₀₀,e₀ and Y,e₆₀,e₁₂₀. In the second layer reflect these across Y–e₃₀₀ and Y–e₁₂₀, respectively. Input 3 gives high tips e₂₄₀ and e₁₈₀. If these also are strict, the resulting triangles are Y,e₂₄₀,e₃₀₀ and Y,e₁₂₀,e₁₈₀.

Each of these five displayed triangles, whenever all its vertices are strict, uses distinct lists by input 2. **Every edge of each such triangle is then retained** by input 4, using its third vertex as a high primary. In particular the six edges from Y to e₀,e₆₀,e₁₂₀,e₁₈₀,e₂₄₀,e₃₀₀ are all retained, and since they share Y they are all in D. This contradicts input 5. If an exit is nonstrict, inputs 2 and 3 are not used for any new triangle containing that site and no retained assertion is made for its incident edges merely from its high order.

Thus an initial retained edge with both endpoints strict cannot find every high primary and both layers of needed high tips strict. This excludes an entirely strict H carrying such an edge. It does not force any strict edge to exist, exclude a component with exact matching or robust chords, or settle six-colorability.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
