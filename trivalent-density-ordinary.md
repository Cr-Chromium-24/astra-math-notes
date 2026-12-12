# Ordinary six-color consequences of the trivalent-density bound

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Apply [the trivalent-junction theorem](separated-trivalent-density.md) to a tiling with exactly its stated face-to-face and local finiteness assumptions, but now with **no initial separation or diameter hypothesis**. Suppose the open tile interiors are monochromatic and their union has no same-hue unit pair. Any of the following conditions suffices to obtain
$$
                       F_R\le24V_{3,R}+O(R)
$$
whenever there are at most six hues, and therefore to force **at least seven** hues in the absence of trivalent junctions. All the periodic and zero-density consequences in the linked theorem apply as well.

* Every tile interior has area strictly greater than $\pi/8$.
* Every tile interior contains an open disk of radius strictly greater than $1/4$.
* Edge neighbors have different hues, and every tile interior has area **at least** $\pi/8$.
* Edge neighbors have different hues, and every tile contains a unit segment's two endpoints in one fixed direction, the same direction for all the tiles. The segment itself need not be in the tile.

The first two tests allow arbitrary labels, including equal labels across edges. No congruence or periodicity of the tiles or their labels is needed.

**Proof.** Each open tile is connected, so its distance set against itself contains zero and cannot contain one. Its closure has diameter at most one. Similarly two different tiles of the same hue have all distances between their interiors on one side of one. The far alternative gives separation of the closures as required. In the near alternative their union, including both closures, has diameter at most one. Its convex hull $K$ still has diameter at most one, by convexity of the norm.

For convenience the needed area bound has a short proof. Translate $K$ to have vertical extent $[-h,h]$, and write $w(y)$ for the width of its horizontal interval at height $y$. At height $2y$, the difference set $K-K$ contains the interval difference of the slices at $y$ and $-y$, of length $w(y)+w(-y)$. Integration gives
$$
                 4\,\operatorname{area}(K)
                 \le \operatorname{area}(K-K)\le \pi,
$$
the latter because $K-K$ lies in the closed unit disk. This rules out the first case by the two disjoint interiors.

For the second case, the centers of two disjoint inscribed open disks of radii $r,s$ are at distance at least $r+s$. Their union thus has diameter at least $2(r+s)>1$.

For the third case, the two compact tiles must together cover $K$, since their disjoint interiors already account for its entire possible area, and any omitted point of the convex body has a neighborhood meeting it in positive area. But the tiles are not edge neighbors, so intersect in at most one point. Removing that point if present cannot disconnect the planar convex body with nonempty interior: connect any two remaining points by a broken line via an interior point off the two forbidden lines through the deleted point. This contradicts the disjoint nonempty relatively closed pieces left by the two tiles.

For the last case, let $m,n$ be the midpoints of the two designated unit pairs, with common unit direction $u$. The squared lengths of the two cross differences $m-n\pm u$ have average $1+|m-n|^2$. Nearness forces $m=n$, hence the tiles share both endpoints. They would be edge neighbors by face-to-face intersection, contrary to the hue condition.

Thus all four tests ensure separation, proving the assertions. The edge-neighbor condition in the last two tests is relevant to this argument: two closed half-disks splitting a disk of diameter one can share a diameter and satisfy the non-strict area threshold while their union still has diameter one.
