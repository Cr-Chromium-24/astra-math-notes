# No horizontally color-equivariant selector on the rational Parts double cover

## Statement

Let $H$ be the convex hexagon with successive vertices
$(-390206,-312632),(158915,-474073),(390206,-312632),
(390206,312632),(-158915,474073),(-390206,312632)$ in units of $10^{-6}$. In the same units let $A=(780412,0)$, $B=(231291,786705)$, and $s=(5A-B)/2$. The two layers consist of $H+iA+jB+\ell s$, $i,j\in\mathbb Z$, $\ell\in\{0,1\}$. This is an exact rational variant of the two-layer geometry from [Jaan Parts, *On upper bounds for the multi-fold chromatic numbers of the plane*](https://arxiv.org/abs/2206.12630), used in [the earlier A,2B-equivariance proof](parts-odd-even-equivariant.md).

Assign one of at most six labels to each physical tile. Assume only that the translation $A$ sends all tile labels by one common permutation of the labels. Rows and layers may otherwise use arbitrary tile labels. At every point in the interiors of two parent tiles allow an arbitrary choice of either label, independently of all assumed symmetries. **No such selector avoids monochromatic pairs at Euclidean distance one.** In particular the selector is not assumed measurable or itself horizontally equivariant.

No vertical periodicity of tile labels is assumed by this theorem. The claim concerns this one two-layer cover and horizontal step; it is not a result on arbitrary assignments to the Parts cover, nor a conclusion on the chromatic number of the plane.

## Row coordinates and inexpensive constraints

Put $d=(B-A)/2$. Writing a tile center as $kA+nd$ gives $k=i+j+2\ell$, $n=2j-\ell$, so its physical layer is $n\bmod2$. Let $\sigma\in S_6$ be the common color action of $A$, extending by fixed points if some colors are unused. The label at $kA+nd$ is $\sigma^k(a_n)$, where the six-letter word $(a_n)_{n\in\mathbb Z}$ is arbitrary. Translation by $d$ shifts windows by one and exchanges geometric layers; it preserves the underlying overlap choices.

The row step has vertical coordinate $h=.3933525$, and a tile has maximum relative height $t=.474073$. The open strip between heights $nh+t-h$ and $nh+kh-t$ can have parent rows only $n,\ldots,n+k-1$; it has width $(k+1)h-2t$. Thus the union of the $\sigma$-orbits of any two consecutive symbols must have size at least three, and the union for any four consecutive symbols at least four. Here are explicit unit-distance obstructions supporting both assertions.

* In the width $.2319115$ two-row strip, take 64 steps $(63/64,\pm\sqrt{127}/64)$ with alternating vertical signs followed by 63 horizontal steps back. This is an odd 127-cycle of height $\sqrt{127}/64$. It already excludes the identity permutation.
* In the width $1.0186165$ four-row strip, the triangular ladder with four successive bottom points at unit horizontal spacing and three offset top points at height $\sqrt3/2$ forces its extreme bottom labels to agree in any three-coloring by propagation across five unit equilateral triangles. Follow a copy tilted through $\theta$ by a copy tilted through $-\theta$, then two backwards horizontal copies reflected across vertical lines. This forces equality across horizontal distance $6(1-\cos\theta)=1/256$ for $\cos\theta=1535/1536$, while all points remain in a strip of height $\sqrt3/2+3\sin\theta<1.0186165$. Repeat the equality chain 256 times to force equality at a true unit pair.

No seam of either unmodified hexagonal tiling is horizontal, so translating these finite graphs generically in the horizontal direction places all their points off seams.

## Complete finite-window reduction

For each remaining cycle type, quotient words by all permutations commuting with $\sigma$. This normalization only changes the names of output colors. At each window length begin with all six one-letter extensions of the previous necessary canonical words. Keep an extension only if its canonical suffix also occurred at the previous step and it satisfies the two strip constraints. This cannot discard a possible sequence: apply the normalization to its prefix and to the appended color together. The canonical prefix remains the same class after normalizing the longer word.

Each local certificate consists of two paths of layer-choice implications taking a literal to its complement and back. Every implication is checked at two points of exact unit separation, strict in their two parent hexagons, with a conflicting pair of equal offered colors. These tests therefore apply to arbitrary pointwise selectors, not just periodic ones. The geometric charts are rational Cartesian or oblique over $\mathbb Q(\sqrt3)$; the verifier tests signs and edge lengths exactly.

After deleting certified words, each remaining word is a directed edge from its normalized prefix to its normalized suffix. Recursively remove edges whose source has no possible predecessor or whose target has no possible successor. Any bi-infinite sequence must give a bi-infinite walk in this quotient, surviving every deletion. The converse is not used.

| Cycle type of $\sigma$ | Conclusion for the necessary window graph |
|---|---|
| $1+1+1+1+1+1$ | Odd two-row strip cycle already excludes it |
| $2+1+1+1+1$ | Empty at four rows |
| $2+2+1+1$ | Empty at five rows |
| $2+2+2$ | At five rows, only $02140$ and $02430$ remain |
| $3+1+1+1$ | Empty at four rows |
| $3+2+1$ | Empty at five rows |
| $3+3$ | Earlier [mixed-orbit arbitrary-row theorem](parts-arbitrary-mixed-rows-note.md) excludes it |
| $4+1+1$ | Empty at five rows |
| $4+2$ | Empty at six rows |
| $5+1$ | Empty at six rows |
| $6$ | Empty at seven rows |

For $2+2+2$, both surviving five-row words have first symbol equal to last. This invariant under relabeling gives $a_{n+4}=a_n$ for every $n$. Then translation by $2B=4d+2A$ acts by $\sigma^2$ on tile labels. This falls under [the earlier A,2B-equivariance contradiction](parts-odd-even-equivariant.md), which did not constrain the selector itself. For $3+3$ the final four eight-row words of the mixed-orbit theorem also repeat their first four symbols, giving that same contradiction directly. The other cases are excluded by the empty core or the strip argument.

## Full exact replay

The new [exact word-path file](parts-arbitrary-s6-rows-exact.cert) and [standard-library checker](verify_parts_arbitrary_s6_rows.py) suffice for the nine newly checked cycle types when combined with the named earlier checkers and their certificates. Keep these files together:

* [verify_parts_arbitrary_mixed_rows.py](verify_parts_arbitrary_mixed_rows.py) and [parts-arbitrary-mixed-rows.cert](parts-arbitrary-mixed-rows.cert);
* [verify_parts_arbitrary_disjoint_rows.py](verify_parts_arbitrary_disjoint_rows.py) and [parts-arbitrary-disjoint-rows.cert](parts-arbitrary-disjoint-rows.cert);
* [verify_parts_odd_even_equivariant.py](verify_parts_odd_even_equivariant.py) and [parts-odd-even-equivariant.cert](parts-odd-even-equivariant.cert).

Run:

~~~sh
python3 -B verify_parts_arbitrary_s6_rows.py
~~~

The checker enumerates the full centralizer of each permutation directly from the 720 permutations of the six labels, checks every recorded proof path, and independently reconstructs the finite word graphs. It replays the earlier three-plus-three and period-two obstructions too. The discovery solver and its positive outcomes are not trusted.

---

AI-assisted research note, 8 December 2026. The proof and the exact replay have been independently cross-checked but not peer reviewed.
