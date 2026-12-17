# A path with a single and a double primary: the outer hub is impossible

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the [joint terminal sample](witnessed-triple-preparation.md) and [primary table](neither-five-1-primaries.md). In a component of the high unit graph having no four–five edge take an edge YX of different five-lists, with neither private passage. Let k be the private letter of X and h the private letter of Y. Suppose the active graph at Y is **exactly** the path 12,23,34,45. An active pair means an exact two-letter list on some open arc of the center's unit circle.

**Theorem.** Suppose the common unit neighbors of Y and X have low lists kab and kha, where a,b belong to both center lists. Then a must be the middle vertex 3 of the path. The two vertices neighboring a on the path are b,h, so up to reversal the remaining case has h=2,a=3,b=4. We do not assume a particular active graph at X.

## 1. Conventions

By the primary table ab and ah are active at Y, and ka,kb at X. If a is not the middle vertex we may reverse the path to give a=2 and {h,b}={1,3}. In degrees put Y=0, X=e₀, U=e₆₀ with list kab, V=e₃₀₀ with list kha. Write
                   
             uᵣ=e_(60r+t),    yᵣ=S(uᵣ),    xᵣ=S(X+uᵣ)

for simultaneous small generic offsets t, using the [row conventions](five-fork-4-repeated.md). Thus the lists are locally constant along the arcs, low, disjoint at adjacent positions of each row and disjoint at corresponding positions of the two rows. At opposite positions of a row the union of labels belonging to its center has size at most three. A sender carries the letter missing at the center of its row. At Y the nonsenders are exact active pairs by [Part 2](five-path-2-triples.md). Cofinal occurrences are on generic samples arbitrarily close to offset zero.

We use [Part 1](five-path-1-projection.md). Write Iᵢ for the shortest closed arc containing all limiting directions of the closed i support at Y. It has length below 180°. At any interior radius activating a path edge the two corresponding arcs have opposite strict signs of projection onto it. At each interior radius of a 12 activation there is a genuine sector of 4 on one perpendicular, thus a true direction in the interior of I₄. Likewise a 45 activation gives a true direction of 2, in the interior of I₂. True directions here use the component through Y. Two true directions of a letter cannot have opposite strict signs toward a unit witness of that letter by [nonstraddling](equal-four-1-contacts.md).

Fix a genuine 2 ray projecting nontrivially toward U,V, available by Part 1. Let α,β be its signs there. By cofinal ab at U and ah at V on Γ_Y, the whole arc I₂ has weak signs α,β on U,V respectively, by limits of the strict signs. Near U the closed 2 support lies on the closed interior side of Γ_Y for α positive and on the closed exterior side otherwise, by radial comparison. Similarly at V with β. Since
                   
          |X+u₂|²−1=1+2 cos(120°+t),   |X+u₄|²−1=1+2 cos(240°+t),

the slot x₂ can have 2 only for sign(t)=α; the slot x₄ can have 2 only for sign(t)=−β.

The slot x₂ is always k with at least one of a,b. Indeed it is a nonsender within kab. If ab were active at X the triangle kab would saturate all three active degrees. Yet by nonpassage there are cofinal nonsenders x₃ near Y. They lie in the four common labels and are exact pairs: the punctured lists near Y are independent in the path by Part 1, and the only possible independent triple 135 uses h. Thus a pair not equal to ab is active at X. It cannot meet ab by saturation; if disjoint, [active-pair deletion](active-pair-deletion.md) would leave the three mutually nonrobust vertices k,a,b, again impossible. This proves the assertion on x₂. In particular y₂ is always a nonsender.

## 2. The order h=1, b=3

Take samples with y₁=23, available cofinally by the primary table. Thus y₂=45 by disjointness. Opposite y₂ the only nonsending option 12 at y₅ is impossible by the opposite union bound. So y₅ sends, making y₀ a nonsender and therefore 45 as well.

In directions modulo 180°, I₂ contains the lines 30°+t and 90°+t by the two 45 activations. In particular it contains 90° in the limit. Thus α and β are opposite, and I₂ lies in [30°,150°] or its opposite lift by the weak signs. The direction on the line 30°+t forces t positive. But then the two genuine directions of 2 at 30°+t and 90°+t on that same lift project strictly oppositely toward X, which retains 2. This is impossible.

## 3. The order h=3, b=1

Here y₀ cannot send. If it did, y₁=12 and y₅=23. Thus y₂=34, since it is disjoint from 12 and must meet 23. And y₄ sends: no path edge disjoint from 23 meets 12. Consequently y₃ is a nonsender disjoint from 34, hence 12. As x₄ tends to V and lacks k, it carries 3 since 2 alone cannot face X. Thus x₃ is a nonsender in 1245 disjoint from y₃=12. This would require 45, impossible near Y by Part 1.

It follows that on the cofinal occurrences of y₁=12 we have y₀=45. Likewise on the cofinal occurrences of y₅=23 we have y₀=45. Again the line 90° belongs to the projection of I₂, so α=−β. All occurrences of y₀=45 here have just one sign of offset: the perpendiculars with genuine 2 on that line shifted by t have a consistent lift in I₂ near the limit, and opposite offset signs would give opposite strict projections toward X.

The slot x₄ has k2 cofinally by the primary table, at offsets of sign −β. On such samples y₄ must be 34 or 45, since it misses k,2. Thus the line 150°+t is outside the projected interval of I₄ on these samples. But on samples with y₁=12 it lies in its interior. Hence the line 150° is an endpoint, and the sign of offset for y₁=12 is β. By the preceding paragraph this is also the sign for y₅=23.

Take such samples with y₅=23. Then y₄ cannot have 34 or 45 since the line 150°+t lies inside the projected interval of I₄. The other active pairs share a letter with 23. So y₄ sends, and x₄ therefore carries 3. We have x₂=k1 since 2 there requires the opposite sign of offset. Now x₃ is a nonsender, within 1245 and avoiding 1, and it cannot have 45 together near Y. It therefore contains 2 and one of 4,5. Meanwhile y₃ is a nonsender since y₄ sends, so by disjointness from x₃ its only possible pair is 34. But y₂, missing k and 1 by x₂, is 23,34 or 45. Every such pair meets 34, contradicting adjacency. This proves the theorem.
