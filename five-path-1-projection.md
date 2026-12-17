# A five-vertex active path: punctured lists and automatic signs

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use a [jointly terminal binary-component sample](binary-component-preparation.md), including [ordinary terminality](nonfull-edge-preparation.md). At Y=0 of order five assume the pairs
                   
                                12,23,34,45

of its labels are active, i.e. each is the exact list on some open arc of Γ_Y. No assumption is made about attachments, the status of 15 or the orders on Γ_Y. Use Fᵢ for closed supports. As usual, a true direction comes from secants in the closed component through Y, and a full direction from arbitrary secants of that label approaching Y.

## 1. Excluding the four pairs near Y

For each pair choose an interior activation radius. At any sufficiently close point z retaining a particular pair, that pair is still active. Indeed z's unit circle meets a neighborhood of the chosen radius allowing only this pair; neither letter can be a singleton there against z. Also, for x and y near zero respectively in the two closed labels of the pair, equality of their projections onto the chosen radius implies x=y by [the projection comparison, §2](five-cusp-projections.md).

By [deleting 45](active-pair-deletion.md) in the robust graph at Y, a sector about one of the perpendiculars to its chosen radius is genuine 2: among 1,2,3 the vertex 2 is isolated since 12,23 are active. Fix that unit direction v. Choose the 12 radius n so that n·v≠0. We claim there cannot be points z≠Y arbitrarily near Y retaining both 12 and 45.

In fact a fixed one-sided segment z+sv, 0<s<δ, has only 2 for all such z sufficiently close. To see uniformity, take an open ball about the chosen 45 radius admitting only 4,5 and a shorter arc of Γ_Y in this ball. The corresponding translated arc about z has the same exact pair on Γ_z by the singleton test. Two fixed bracketing positions on the translated arc strictly straddle distance one from z+sv for all small positive s with a common bound, excluding 4,5. All lists near Y missing 4,5 belong either to {2} or to {1,3} by robust connectedness and local absence of robust 12,23. Thus the choice is constant along the segment. At one fixed small s the point sv is a singleton 2, and the same therefore holds at z+sv by closedness of the other supports. This gives the claim on the segment.

Now Y,z have distinct projections onto n, or the projection comparison for 12 applies immediately. From the one of these points whose ray v points toward the other's projection, take the step of length |n·z|/|n·v|. It reaches a singleton 2 with the same projection as a 1 point, again impossible. The singleton segment used here at Y itself is the original sector.

Any site near Y carrying one of the four indicated pairs is high, since active pairs are impossible at lower orders by [the prepared triple rule](prepared-triple-rule.md) and robust connectedness. Order five would retain both 12 and 45. At order four, two incident active edges are impossible because each activated label needs robust degree at least two. The only four-subset of 12345 not inducing two incident path edges is 1245, again impossible off Y. We conclude:
                   
                 Every sufficiently close punctured list is
                 an independent set of the specified path.

In particular it has at most three letters.

## 2. The two interior labels

The label 2 is attached at Y by its sector; likewise 4 by reversal. We show that **at every interior radius of a rim arc carrying 2, all its full directions have the same strict sign of projection**. The same holds for 4. This includes arcs not assumed exact pairs.

In a small closed disk at Y consider the compact 2 part. No component K of this part can miss both Y and the boundary of the disk. Indeed, at any nonsingleton on such a K only 4 or 5 can accompany 2 by §1. Project K onto the chosen 45 radius. At every value in this compact interval there is a nonsingleton in K: on the corresponding line take an outermost point of K, which cannot be a singleton 2 since it would have a connected open neighborhood in the 2 support. The two compact projections of K∩F₄ and K∩F₅ are disjoint by the projection comparison and the absence of 45 in §1. Thus just one of 4,5 accompanies 2 anywhere on K.

This is a binary island, impossible by [the binary patch argument, §1](binary-sector-extremes.md). For precision take a small neighborhood of the compact K, avoiding Y and the disk boundary, allowing only 2 and its one companion. Inside that neighborhood take a relatively clopen piece of the compact 2 part containing K and then an open patch around it whose boundary has only the companion. The singleton boundary excludes every closed witness of the companion anywhere inside, giving exactly the forbidden rank-two fill.

Now fix an indicated radius. True directions have one strict sign by nonstraddling and nontangency, using bracketing points on the arc. In a sufficiently small punctured disk, all 2 points are in two disjoint closed angular cones, one strictly positive and the other strictly negative. A sequence in the wrong cone tending to Y cannot lie in components containing Y, by the true sign. Its components must meet the fixed outer circle, and each stays in the wrong cone since it misses Y. A Hausdorff subsequential limit gives a true continuum from Y to the outer circle in that cone, the final contradiction.

## 3. The two outer labels

On every interior radius of each specified activation the two full direction sets are strictly opposite. Indeed for 2 or 4 this was just proved. For the other label it follows from the true component of 2 or 4 by [the sign test, §1](equal-five-edges-1-rules.md), which requires only this one component to give the opposite sign in the partner's full support.

Thus the smallest closed direction arcs Iᵢ containing the respective full directions have lengths below 180°, with disjoint arcs along every specified path edge. Robust pairs give intersections, in particular 13,14,24,25,35 since each of 2,3,4 requires two robust neighbors. On I₁ we meet I₄ and I₃. Both I₃ and I₅ are disjoint from I₄, while I₂ misses I₁. Between the closed nonempty part in I₄ and the closed nonempty part in I₃∪I₅ there is an open interval admitting only 1. A smaller closed subinterval gives a genuine punctured sector of 1 by compactness. Likewise 5 has a genuine sector.

Consequently four of the five labels are attached automatically. No assertion about attachment of 3 is needed here.
