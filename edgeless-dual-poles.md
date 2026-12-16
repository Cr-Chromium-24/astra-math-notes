# Opposite corners exclude all remaining partnerships

Working mathematical manuscript. Hand proof. Not peer reviewed.

Keep the [five-pole hypotheses](edgeless-five-ends.md): a prepared sample with no two high sites at unit distance. Recall that partners are robust triples of complementary lists at distance strictly between zero and two. We prove that there are **no partners**. This is not a general exclusion of complementary lists or of neighboring high sites.

## 1. All poles are dual, and all degrees two

By [five-pole exclusion](edgeless-five-incidences.md) no partnership has a pole of order five. A six-label pole would be full for both triples, so each would have just that one partner by [the degree test, §1](edgeless-five-ends.md). Their other pole is partial for both by [partiality](partner-partial-poles.md), contrary to the no 1×1 test there. Hence every pole is dual, with no high neighbor.

A cell on such a circle is the incidence between two complementary classes of partnered endpoints. It is complete bipartite with one or two endpoints on each side, by [sectors, §§3–4](equal-four-3-sectors.md). A sparse cell has a singleton side. We use just [the zero-high-neighbor case of roles, §1](equal-four-6-roles.md): at a dual pole with a sparse cell all endpoints are partnered, the primary arcs consist of a single interval of one diagonal and two intervals of the other, each shorter than 60° and each switching its exterior label. Both complementary cells are 2×1. For either endpoint q of the single interval the direction to the pole lies strictly between the other two pole directions from q on their shorter arc. Call this the middle property. It can hold for just one of three distinct directions. The cited case uses the gap and spacing tests of sectors above and only the low-rim comparisons of [entry, §2](equal-four-2-entry.md); both high-edge hypotheses of entry are vacuous here.

Suppose there is a 2×2 cell. Each endpoint has partner degree two or three, with at least two degrees two by [projective interlacing, §§4–5](equal-four-1-contacts.md). The two degree-two endpoints cannot be opposite: the other pole of their partnership would have only a 1×1 there, since both degrees are exhausted on the original circle and the pair of poles fixes a partner. Hence one whole class has degree two and the other degree three. A degree-three q uses all pairs of its three poles, so has two partners on every one of their circles. At each of its two other poles one of these partners is a degree-two endpoint of the original cell with only q on this new circle. Thus both incidences are sparse with q the singleton, giving two middles, impossible.

Hence every incidence is sparse. No degree three remains by the same middle test. Degree one would require its only partner to have two partners on **both** pole circles by no 1×1, so that partner would have degree at least three. Thus every partnered triple has degree two and three distinct poles, with a unique common pole of its two partnerships. This is the middle pole.

## 2. Retained roles at two opposite corners

For a degree-two triple at the origin temporarily, write Z₀ for its middle pole and Z₁,Z₂ for the extremes. The three poles retain the three different pairs of its labels by [partial-pair uniqueness](equal-four-1-contacts.md). Denote by hᵢⱼ the label retained at Zᵢ and Zⱼ. Use inner and outer radial roles at the triple relative to a retaining pole, from [splitting, §3](equal-four-1-contacts.md). The roles of h₀₁ at Z₀ and at Z₁ agree: on the one-sided common arm of h₀₂,h₁₂ at the triple on Γ_{Z₂}, the two comparisons to Z₀,Z₁ are strict and the same, as these two centers lie strictly on the same side of the line through the origin and Z₂. Thus h₀₂ relative to Z₀ and h₁₂ relative to Z₁ have equal roles; h₀₁ has the opposite one at both. The same law holds for h₀₂ at Z₀,Z₂.

Now center an arbitrary dual pole at zero, denote the repeated and single diagonals by P,Q, and the exterior labels by k,m. Choose a repeated interval with endpoints p,p′ using m,k respectively. Name the single interval's endpoints q,q′ using k,m respectively. Thus p,q are partners and so are p′,q′. Their other poles are

                         A=p+q,      D=p′+q′.

At p the middle pole is A, since only q partners it on Γ₀. At q the middle pole is 0. The analogous statements hold for p′,q′.

The P member retained at A differs from that retained at D. Indeed on Γ₀ at p the tangent into the chosen interval is σJp, σ=±1. Its projection onto q has sign σ sgn det(p,q). This determines the role of the retained P member at p relative to A and hence also to 0 by the equal-role law. At p′ the sign is reversed: the tangent orientation reverses while the determinant sign is unchanged since the intervals are disjoint and have no antipodal pair. Each P role relative to 0 is constant along this primary interval by the strict role tests of sectors §3. Thus different members are retained. Using q,q′ instead proves the same for Q.

Write P=ij,Q=ab with i,a retained at A and j,b at D. The retained pairs of the underlying triples are then

                   A:  im, ak,       D:  jk, bm.

These give the exact four-label lists at A,D respectively and their missing robust edges; every cross edge is true there.

## 3. Two forced intersections

We have 0<|A−D|<2. Equality of the centers would place four different points on the intersection with Γ₀ of a second circle, and the strict upper bound follows from the two original interval chords, each shorter than one.

At either transverse intersection W of Γ_A and Γ_D the list is low. Each supported label near W is confined to one closed side of each circle whose center retains it, by the h=0 role observation of sectors §3. Every label has some such center. Hence a singleton cannot cover a neighborhood. Neither can two labels assignable to different retaining centers: their forbidden sides have an open quadrant in common. The only other pairs are ia or jb, both impossible by the robust-edge ball test at their respective centers.

Thus W has three labels. A robust edge at A cannot occur among them with the third label retained at D: on Γ_A near W that third label would be compulsory by the robust-edge and singleton tests, contrary to transversality against D. Likewise with A,D interchanged. Thus W uses neither two exclusives of one center nor both common labels. It takes one each from ia, jb, km. With k the other labels must be its nonneighbors a,j at A,D, and with m they must be i,b. The choices are

                         X=ajk,      Y=ibm.

In case X sign the local transverse circle coordinates s,t so that Γ_A is s=0, Γ_D is t=0 and k is confined to s,t≤0. Then a is confined to s≥0 and j to t≥0 by open-quadrant coverage. The open quadrants (−,−),(+,−),(−,+) give respectively k,a,j. Their closures give opposed primary arms ak and jk on the two circles with endpoint W, since k is absent on the other side along either circle. Case Y is identical with m and i,b. These are genuine primary endpoints in the sense of sectors §3, hence robust triples.

At A the single diagonal is im with endpoint p, since p has its two partners there. Its third label at p is j and hence at the other end b by the exterior switch. This is the unique Y endpoint on Γ_A. At D the single diagonal is jk with endpoint p′, third label i. Its other end is the unique X endpoint on Γ_D. Therefore the two intersections must be one W_Y and one W_X. The identity W_Y+W_X=A+D makes W_Y−A and W_X−D antipodal. But W_Y−A differs by less than 60° from p−A=−q, and W_X−D by less than 60° from p′−D=−q′. Since q,q′ span less than 60° on the original single interval, the antipodal distance is strictly below 180°, impossible.

This excludes every partnership under the stated preparation and separation assumptions.