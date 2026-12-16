# Quadratic component bounds and the opposite-column cut

Working mathematical manuscript. Hand proof; not peer reviewed. Keep exactly the fixed assumptions and notation of [the repeated row](unequal-five-repeated-row.md) and [the paired projections](unequal-five-13-paired-projections.md). The shared labels are C={a,d,r,g}, with h private to Y=0 and k private to X=e₀. The generic-convention terms are as in [Part 1 §1](unequal-five-1-axial.md).

## 1. Quadratic size

There are constants A,δ>0 such that every nonempty compact connected subset K of F_k in the closed disk of radius δ about X satisfies

                 diam K ≤ A R²,      R=max{|x−X|: x∈K}.

Use the two smooth coordinate systems (t,v) and (t′,v′) of Part 13, measuring small angles in radians here. At X the first derivatives of t,t′ agree: both are obtained by differentiating |x−u₁(t)|=1 and |x−N(t′)|=1, with common limiting direction V, and

                       V·JU=V·JX=−√3/2.

Likewise the first derivatives of v,v′ agree. Thus |t−t′|+|v−v′|=O(R²) throughout K.

The intervals t(K), t′(K) cannot overlap in a nondegenerate interval. Indeed at a common generic parameter s the first projection from a k point requires y₁(s)=ad by the transverse witness test, so N(s) has k by Part 13 §1. The second projection from a k point forbids k there by the same transverse test. The transversality is strict already in the limiting positions, by the displayed derivatives. Consequently the two minimum values differ by O(R²) and the two maximum values do too, while the intervals have disjoint interiors. If either interval is a point the bounds on the endpoints still suffice. Both lengths are O(R²). The same holds for v,v′ by reflection. The inverse first coordinate chart has bounded derivatives on a fixed small box, proving the claim.

## 2. A crossing in every inward cone

Around any fixed inward direction at X, take a short closed angular interval of positive width and width less than 180°, every direction strictly toward Y. All sufficiently short closed truncated sectors there, between two positive radii, admit a connected compact set in the union of the shared supports joining the two radial levels.

Indeed h is absent near X. For the two closed sets given by k and the union over C, the usual rectangle crossing alternative gives either such a set, or a compact connected k set joining the two straight sides. One can identify the truncated sector with a rectangle and triangulate with mesh tending to zero, assigning one of the two available labels at each vertex. The finite crossing alternative follows by adjoining four boundary vertices, two labeled by each respective desired crossing on opposite sides, and following the interfaces of mixed edges through triangles. In detail, connect each added vertex to the successive vertices of its side and to the two adjacent added vertices, filling also the corner triangles. The four outer mixed edges are joined in pairs by disjoint midpoint paths in mixed triangles. A path joins adjacent outer edges, since opposite pairings would cross. Its chain of triangles connects the two opposite outer vertices bearing the same label, on the path side opposite the common outer endpoint. After removing the added vertices we have a monochrome chain between the required sides. A subsequence and a Hausdorff limit, as in [the contact tools, §1](equal-four-1-contacts.md), give the closed-set alternative.

For the k crossing let R be its maximum radius. Its diameter is at least cR for some constant c>0 depending only on the angular interval: a point at radius less than R/2 suffices, and otherwise the two side contacts are separated by at least R times the sine of half the angular width. This contradicts §1 for sufficiently small outer radius.

No one shared hue can supply these crossings for arbitrarily small inner radii at one fixed small outer radius. The Hausdorff limit would be a true arm through X with a point strictly inside the disk of Y, impossible by [Part 2 §1](unequal-five-2-detached.md). In particular no inward sector admits just k and one shared hue, even with variable lists inside this pair.

## 3. An angular consequence at X

**At generic opposite slots on Γ_X, the union of the two lists retains at most two members of C. If it retains two, their complement in C is not active at X.**

Indeed on open arcs of constant lists all the retained common labels are barred in opposite punctured sectors at X about the tangent directions, by fixed brackets. Avoid the horizontal diameter so that one of these sectors can be shortened to lie strictly inward. Three or more retained shared labels contradict §2. With two retained, if the complementary pair were active at X, the two corresponding closed supports could not meet there: in the punctured sector all lists are contained in that pair plus k, whereas a nearby point supporting both members of an active pair has order at least four by the [prepared triple rule, corollary](prepared-triple-rule.md). The connected crossings of §2 would therefore be monochromatic, also impossible.

In particular **no two active pairs within C at X are disjoint**, and no two adjacent generic slots on Γ_X can both have lists confined to C. In fact any such slot is an exact pair against X, and adjacency would give disjoint pairs. The argument involves no sampled search and uses no four-neighbor hypothesis at X beyond the original assumptions.