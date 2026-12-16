# Four projected return pairs at a high antipode

Working mathematical manuscript. Hand proof; not peer reviewed. Continue [the private-passage chart](unequal-five-6-synchronization.md) with Z high and all four ordinary positions high:
   
           S(Y)=C+h,    S(Wᵢ)=C+k  (i=0,1,2,4,5),     Z=W₃.

Here X=W₀; h passes through Y on Γ_X. As before Y=0 and Wᵢ=e_(60i). There is no four on Γ_Y and we use the same terminal sample as in [Part 2](unequal-five-2-detached.md).

**Conclusion.** In this all-high row Z necessarily carries k. Among C, at most two labels are robust neighbors of h at Z. This is not a contradiction to the whole row with k present.

## 1. The four families

Fix a matching P,Q of active pairs at Y as in [Part 1](unequal-five-1-axial.md). For a cross pair A (one letter of P and one of Q) write A* for its complement in C. For i=1,2,4,5 let Rᵢ consist of the cofinal h-free generic lists near Y on Γ_(Wᵢ), on either side. Each family is nonempty and consists of cross pairs by [Part 6 §1](unequal-five-6-synchronization.md). All its pairs are active at Wᵢ and robust at Y.

For a return with list A at Wᵢ+uⱼ, j=i+3 mod 6, translate its slot by moving the center to the next regular vertex toward X in the row. This gives:

| i | new center | limit of the new slot |
|---|---|---|
| 1 | X | W₅ |
| 5 | X | W₁ |
| 2 | W₁ | X |
| 4 | W₅ | X |

In each case yⱼ=S(uⱼ) sends by the [return comparison](unequal-five-1-axial.md) using the indicated new center as auxiliary. The new slot, in C+k by its limit, lacks k by its column with yⱼ and needs two labels against its center. It avoids A by its column with the return. Thus it is exactly A*, and yⱼ is exactly k. Consequently A* is active at the new center and robust at the new limit. The same works for i=2,4 with the other adjacent center Z if Z contains both letters of A*: then Z+uⱼ near W_(6−i) is confined to A* and needs both against Z. There is no such requirement here when one letter is missing at Z.

Put G=R₁∪R₅ and L=R₂∪R₄. We record three rules.

1. G and L are disjoint, by the active pairs at X from G and the robust pairs there from L, taking complements.
2. No member of R₁ is complementary to any member of R₅, by activation at one ordinary site and robustness there from the other.
3. Likewise no member of R₂ is complementary to one in R₄. Indeed Z has at least three of C. For a proposed complementary pair of pairs at least one has both letters of its complement at Z. The observation about translating from Z then makes this complement robust where it is active.

## 2. The h neighbors at Z

Let B consist of the robust neighbors of h at Z belonging to C. It is nonempty: h has robust degree at least two, and only one possible neighbor k outside C. For the degree assertion, the component of h through Z is a singleton by Part 2, so the [supported-interface argument, §3](nonfull-edge-preparation.md) applies even without two transverse witnesses, as detailed in [Part 4 §2](unequal-five-4-repetition.md).

For each c∈B, **both G and L contain a pair omitting c**. In fact at most one of the four Rᵢ can lack such a pair. Otherwise take any sufficiently near nondegenerate compact common continuum K of h and c. For an index lacking such a pair, consider the intersections near Y of the unit circles of its points with Γ_(Wᵢ). This is a continuous projection to that arc, since Z and Wᵢ are transverse witnesses there. On a sufficiently short arc every generic point carries h or c, by the definition of the family and finiteness of all lists. Thus the whole arc is covered by h,c. The projection is constant: between distinct crossing points, distances to K would strictly straddle one as in the [partial-pole comparison, §2](equal-four-1-contacts.md). Hence K lies on a unit circle centered on that arc. If this holds at two indices the centers must coincide and equal Y, the only intersection of the two arcs near Y, including for externally tangent arcs. But K cannot lie in Γ_Y since its only h point is Z. This proves the assertion.

There are only two cross pairs omitting c, so one goes to G and the other to L. Think of all four cross pairs as cells of a two-by-two array with P as rows and Q as columns. A c in P requires the two cells of the **other** row to be split between G and L. A c in Q requires the same of the other column. Thus |B|≤2. Indeed if at least three letters belonged, at least three among the two rows and two columns must split. These inequalities give opposite tags on adjacent cells around the square, forcing each union to consist of a complementary diagonal. This is impossible: a union of two nonempty families with no complementary choice across them cannot consist of just two complementary cells.

## 3. If k is missing

Suppose S(Z)=C+h. Then |B|=2. If B=P, the two rows both split. Hence both G and L are entire columns: each uses one cell in each row and cannot be just a complementary diagonal. If r is the common Q letter of G, both pairs from r into P are active at Z, by the Z translation applied to L. But r is not robust with h at Z; it now has only one possible robust neighbor there, impossible for an activated label. This excludes B=P or Q, by interchanging the two classes.

Write P={a,d}, Q={r,g} with B={a,r}. Splitting the row of d and column of g puts dg in one union and both dr,ag in the other. These last two are complementary, so their union must also include ar and the first union is just dg. Moreover in the larger union **one of its two families is exactly {ar}**: the complementary choices dr,ag must both be confined to the same family and the other one is nonempty.

Let i be this last fixed index. On a sufficiently short arc at Y of Γ_(Wᵢ), each generic point w carries h or both a,r. In the first case Γ_w misses h near Z by transversality to the h through-arc at w. In the second case Γ_w misses both a,r near Z, by the same argument. Make the arcs short enough that the transversality is uniform. Near Z any nonsingleton h list must contain a or r by closedness of robust edge loci and connectedness of the robust graph, since B accounts for all h neighbors there. Hence in the second case the h locus on a short connected arc of Γ_w near Z is both closed and relatively open: every h point there is a singleton.

Choose genuine h points approaching Z, perturbing within their opens so that the intersection w near Y of their unit circles with Γ_(Wᵢ) is generic. This is possible by transversality: projecting a small ball about such a point onto the arc covers a neighborhood of its projected point, as is also seen by translating the point by the displacement of w. The first case is impossible for this w, so in the second case the whole short arc carries h. Take the arcs with a fixed positive angular half-length about the chosen genuine points on their respective circles, small enough to stay in the uniform neighborhood. The limit gives an h through-arc of Γ_Y at Z, contradicting uniqueness of the h witness. This excludes S(Z)=C+h.

No enumeration or assumption of isolated switch parameters is used. The branch with k at Z and the mixed ordinary orders of Part 6 are left open.
