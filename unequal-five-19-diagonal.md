# Square at X: a forced diagonal and full changes

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the extra **component assumptions** of [Part 15 §2](unequal-five-15-orientation.md) and the conclusions and localized rules of [Part 17](unequal-five-17-matching.md). We treat the second active graph at X, the four-cycle. Its active pairs are all cross pairs between

                   A={k,g},      B={a,d},      z=r isolated.

The central list is S=A+B+z, the missing label at X is h. On Γ_X the sender status H means a list containing h. We use physical phases 0<t<60; near an interior phase we translate X to the vector origin, rotate and use Wⱼ=e_(60j), uⱼ=R_sWⱼ with small offset s, xⱼ the list at uⱼ. When needed, “inward” means toward the original Y from X, regardless of this indexing.

## 1. Inward crossing paths

We specialize the [diagonal crossing, §§1–2](five-six-edges-9-square-diagonal.md). There are paths tending to X across closed angular intervals exhausting the open inward semicircle, in open regions of the plane using only A.

Indeed no z arm through X can enter the disk of Y by [Part 2 §1](unequal-five-2-detached.md). In any closed subinterval of that semicircle, for arbitrarily small outer radii we may choose a smaller positive inner radius so that no compact z continuum crosses the annular sector between the radial levels. Otherwise a Hausdorff limit with fixed small outer radius contradicts the arm restriction. Thus there is a path across the angular interval missing z. One can use the grid crossing argument of [Part 14 §2](unequal-five-14-quadratic.md), labeling as barrier every vertex within twice the mesh of the closed z set. Barrier crossings for arbitrarily fine grids would yield the forbidden continuum; the complementary paths miss the barrier set on edges too.

Near X, a connected region missing z uses only A or only B by local absence of cross edges and robust connectedness. The paths can be taken to cross Γ_U near X: its inward tangent lift is interior to the exhausting intervals and a strict angular bracket on the two ends gives opposite radial signs. Here U is the original low kad primary. Its complementary coverage near X requires r or g, hence g on the path. Thus we have A paths.

Consequently:

* At generic opposite positions the union cannot retain both A letters: an inward tangent sector would miss them both. Nor can even one A letter occur with z on a generic arc. The inward tangent sector would miss those two and therefore use only the remaining A letter, by the crossing paths and absence of z. This gives an impossible inward arm in g or k, by Part 2 or [Part 13 §2](unequal-five-13-paired-projections.md).
* For a unit neighbor W of X off the horizontal axis, the paths cross Γ_W arbitrarily close to X by a strict bracket across its inward tangent. Thus a robust triple W retaining both of A is impossible by complementary coverage. At a W carrying S we have exact A arcs arbitrarily near X on Γ_W: the crossings take place in open A-only regions and both letters are compulsory there against W. In particular **A activates at every such W**. The opposite slot on Γ_X must send cofinally by the translated columns and the mark rule below.

## 2. Marks and classes

A generic nonsender either has an exact cross pair or is the triple kad. Indeed it needs two labels, the preceding paragraph forbids A with z or both A, and three letters of C={a,d,r,g} are impossible by Part 14. Call its unique A letter its mark. Opposite marks agree when both defined. Adjacent nonsenders are exact complementary cross pairs: no nonsender fits beside kad. In a diameter (two opposite senders), opposite nonsending pairs are **identical**. Otherwise the two with mark g would use both of B between them, forbidden with g by Part 14; the pairs with mark k are determined by adjacency.

Near physical t=0, index 3 sends by the original passage at Y, while 2,4 both carry k by Part 17 §2. A diameter would place k also at both adjacent positions 1,5 by identical opposition, impossible. Thus we start with odd parity and end near 60 with even parity.

At an interior phase without any full position, two cofinal nonsenders at a low slot cannot change marks. Different marks in two pairs would either require four labels or force a robust triple with both A letters by the short shift at the common B letter, contrary to §1. A triple retaining its old mark already forces a high limit with any other mark. Hence a change of mark requires a high limit carrying S by Part 17 §3. In particular two opposite nonsenders cannot both change marks: the opposite of such a high limit must have a cofinal sender by §1.

Here are the class comparisons of [the square argument, Part 10 §1](five-six-edges-10-square-reversal.md), with our inward test. Each sender switch is low, and adjacent switches carry opposite nonsending marks.

* A diameter with senders 2,5 reads c d H c d H in marks, c,d denoting the opposite choices in A. Against a changed diameter at 1,4 the changed slots 2,5 acquire c by the adjacent switch rule; hence 0,3 both change to d, impossible. Against a parity take new senders even. Both 0,4 cannot send since switch 5 would have to oppose both marks. Thus take 2,4 by reflection. Switch 5 acquires c, forcing d at 0 and 3, again impossible.
* A double at 2,4 reads c d H c H d. Exchanging with a triple forces the changed slots 1,3,5 to have the same mark by the intervening switches. Against another double with adjacent omissions, take the new senders at 3,5: switches 2,3,4,5 would give identical marks at 3,5. Opposite omissions, with new senders 1,5, force c on 2,4 and hence a change on both 0,3.
* Opposite triples on the two sides, one parity on a whole generic side, would have six low switches alternating complementary pairs. The [one-sided slit, §4](equal-five-edges-1-rules.md) gives three true z rays spaced by 120°. One goes strictly inward, impossible.

The last comparison needs a whole generic side; if opposite parities are cofinal without a full position one can take such a first-end change in a neighborhood still having no full position, once diameters have been excluded.

## 3. Full positions and their flanks

All six Wⱼ cannot be full. Here is the column proof from [Part 9 §4](five-six-edges-9-square-diagonal.md) with the inward paths. Choose two successive indices j,j+1 with JWⱼ,JWⱼ₊₁ strictly inward. For each i of these two the path crossing of §1 gives arbitrarily small positive generic offsets with

                           Wᵢ₊₃+uᵢ = A

as a list near X. Indeed the path crosses in an angular bracket about JWᵢ. In any column with x_l nonsending, the six full translates alternate two complementary pairs on the four remaining letters (every list needs two). The return W_l₊₃+u_l near X avoids h, and must contain z by local absence of the complementary cross edge at X. On the selected samples for i, xᵢ sends to avoid A, so xᵢ₋₁ nonsends. The latter column therefore has z in rows i−2 and i+2, of the same parity as its return. Hence those rows in column i avoid z, as well as A by adjacency to the indicated return and h by xᵢ. They must have B. Taking i=j gives B active at Wⱼ₊₂; taking i=j+1 gives common B arcs arbitrarily close to Wⱼ₊₂, from Wⱼ₊₃+uⱼ₊₁. This is impossible.

Now take W₀ full. If W₁ is high it carries S. In the column of x₄ with W₀+u₄ and W₁+u₄, the last two lists require two letters each and the return at X lacks h. If x₄ nonsends, it is an exact cross pair, so the return must have z because the complementary pair is active at X. If W₅ were low, on sending samples for x₄ the middle translate would use the switched cross pair there by Part 17 §3, again forcing z in the return. This gives z through X on Γ_(W₁) against W₀, impossible. Hence W₅ is high. Also x₄ must send cofinally, else the same contradiction. Reflect to obtain cofinal sends at 2.

Two adjacent full positions would thus propagate to all six: the next position is high by the flank test, and contains h by the cofinal send, so is full by Part 17 §3. Hence the two flanks of W₀ are either both S or both low switches with intersecting pairs. With S flanks x₂,x₄ send throughout a neighborhood, since e.g. the column at 4 above would otherwise require six central letters.

## 4. No diameter

A diameter interval would have a boundary with a different class in the open strip by §2. It must have a full position there. Index this position 0. By §3 its flanks are low, with pairs P,Q at 1,5. A matched diameter at 0,3 would force P,Q disjoint by adjacency of nonsenders and matching across the opposites, contradicting intersection. With senders 1,4 the nonsenders at 5,2 are Q and those at 0,3 its complementary pair. But W₀+u₄ is Q on these samples, leaving only z for W₀+u₃ near X by adjacency and the column at 3. A singleton z fails against W₀. Reflect for senders 2,5.

Thus only parities remain, and some interior parity boundary is necessary. Every such boundary has a full position by §2; all its full positions have low switched flanks. This still leaves the actual full-position change to address.