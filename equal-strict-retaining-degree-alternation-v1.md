# Equal-list strict adjacencies cannot branch and have no short cycles

Use one fixed sample in which the published [true strict fan](exact-pentagon-path-full-fan-v1.md), [nontrapped germs](exact-pentagon-no-trapped-germ-v1.md), [two retaining cuts](one-ended-strict-retaining-activations-v1.md), and [no repeated retaining cut for an equal five-list](strict-edge-retaining-primary-matching-v3.md) apply. A strict site is a five-site whose robust graph is an exact chordless pentagon and whose active graph is exactly a three-edge path with an isolated fifth hue. “Retaining” means containing the full five-list of the strict site, and includes both an equal-five and a full neighbor. No unequal-strict edge exclusion is assumed for the local claims.

**Conclusion.** A strict site has at most two retaining unit neighbors, without a type requirement on those neighbors. It has at most one equal-list strict neighbor whose active isolate is the same as its own, and at most one whose isolate is different. In the graph of equal-list strict adjacencies these two edge types therefore alternate on every path and cycle. Every cycle has length a multiple of four and at least eight. These are necessary graph restrictions, not a proof that an individual equal-list strict adjacency is impossible.

## 1. Two fixed contacts are consumed by each retaining neighbor

Fix one actual nondegenerate common continuum through the strict site \(A\) for each of its five robust pairs. The retaining-cut proof supplies, at each retaining \(W\), two distinct robust cuts at \(A\). A cut consists of two colors whose attached components through \(A\) have opposite strict radial roles toward \(W\). By nonstraddling these entire connected components lie in the two opposite closed sides of \(\Gamma_W\). The fixed true continuum of a cut, being contained in both components, is therefore confined to \(\Gamma_W\). It cannot also serve a distinct retaining neighbor \(W'\): the intersection of the two different unit circles contains no nondegenerate continuum. Thus every retaining neighbor charges two different fixed contacts, and no contact can be charged twice. There are five, yielding the bound two. This arguments uses components at \(A\), not an inference about full support from its own component.

## 2. Reciprocal cuts at equal strict lists

Let \(A,B\) be strict unit neighbors of the same five-list. For each color the no-trapped-germ rule gives a fixed strict component comparison from \(A\) to \(B\); it confines the full local support at \(B\) to the corresponding closed side of \(\Gamma_A\). A nontrapped point of the component through \(B\) then has the same sign in the reverse comparison. Hence the cuts at both sites use the **same** partition into the two radial roles.

On an equal list the two retaining cuts are disjoint and become active at the other endpoint. The exact three-edge active path at the receiving endpoint has just one disjoint pair of edges, its two outer edges. Thus each source's cuts coincide with the receiving path's outer pair, reciprocally. The two role groups therefore have sizes two and three. The two-element group, called the minority group without assuming it is inward, is a neighboring pair of the robust pentagon: precisely two edges of a cycle go between the groups, so each group is a consecutive block. The minority must separate both outer active edges of \(A\), because those are the two cuts at \(B\). It consequently takes one member of each and does not contain \(A\)'s isolate.

Write the active path of \(A\) as \(a-h-b-c\), isolate \(d\). Its robust cycle is \(a-b-d-h-c-a\). The preceding test leaves exactly the following possible minority pairs and cuts:
\[
\begin{array}{c|c|c}
 \text{minority} & \text{cuts at }A & \text{active path and isolate at }B\\ \hline
 ac & ab,\ ch & a-b-h-c;\ d\\
 ab & ac,\ bd & c-a-d-b;\ h\\
 hc & ac,\ dh & a-c-d-h;\ b
\end{array}
\]
To verify the first row, the cuts at \(B\) are \(ah,bc\), its minority pair is \(ac\), and its three-element role block is \(h-d-b\). These edges determine its robust pentagon; its complementary active path with outer pairs \(ab,ch\) is \(a-b-h-c\). In the second row the cuts at \(B\) are again \(ah,bc\), minority \(ab\), and the other block is \(h-d-c\), so its active path with outer pairs \(ac,bd\) is \(c-a-d-b\). The third is reflection of the second by reversing the names along the active path at \(A\). The table records necessary possibilities, not existence.

Only the first row preserves the active isolate. It consumes the same two fixed contacts for every such \(B\), so at most one occurs. The remaining two rows always consume \(ac\), so at most one different-isolate neighbor occurs. This proves alternation.

## 3. A short cycle test

Fix a linear ordering of the five names and assign to each strict site the permutation parity of its four active path vertices in order followed by its isolate. Reversing a four-vertex path is an even permutation, so parity is well-defined. The same-isolate row swaps the two inner entries and is odd. The two different-isolate rows are even: with input positions \(0,1,2,3,4\), their output lists are \((3,0,4,2,1)\) and \((0,3,4,1,2)\). Thus on a cycle the number of same-isolate edges is even. Alternation means this number is half the length, proving the multiple-of-four bound.

A four-cycle would start with a same-isolate move \(S\) and have types \(S,D_i,S,D_j\), where \(D_1,D_2\) are the last two rows. Starting at \((0,1,2,3,4)\), applying the displayed permutations successively gives
\[
\begin{array}{c|c}
(i,j) & \text{result}\\ \hline
(1,1)&(1,3,2,0,4)\\
(1,2)&(3,1,2,4,0)\\
(2,1)&(2,0,1,3,4)\\
(2,2)&(0,2,1,4,3)
\end{array}
\]
None is the starting ordered path with isolate, or its reversal \((3,2,1,0,4)\). One may use oriented representatives throughout this calculation: reversing the current path exchanges \(D_1,D_2\) up to output reversal, and preserves \(S\) up to reversal. Thus any choice on the unoriented path occurs in the four rows. There is no four-cycle.

## Conditional relevance to an unequal-strict exclusion

If a separate result excludes all retained unequal strict–strict edges in a fixed no-four–five high component, and the same-sample [strict nonpassage theorem](strict-unequal-edges-automatically-retained-v3.md) makes every unequal strict–strict edge retained, then the full strict-induced graph of that component has only the equal-list edges analyzed here. Each connected part has a common palette and is an isolated site, finite path, ray, doubly infinite path, or a cycle of length divisible by four and at least eight. This conditional structural conclusion neither removes an isolated strict site nor forces a retained edge to have two strict ends.

AI-assisted research note, independently checked and not peer reviewed. Part of the [planar unit-distance six-color problem](https://www.erdosproblems.com/508).
