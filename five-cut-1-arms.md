# A five-site cut: the opposite arms

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [ordinary terminal preparation, §§2–4](nonfull-edge-preparation.md) and the definitions of [the cut-vertex theorem](robust-articulation.md). We write Fᵢ for the closed supports, Γ_Y for the unit circle about Y. The order of a site is the number of supports containing it. High means order at least four. Robustness of a pair means nondegenerate common compact continua in every neighborhood, not necessarily attached. An active pair at a site is a pair of its labels occurring as an exact list on an open arc of its unit circle. Matched means the active graph contains two disjoint edges.

## 1. A stronger constraint on the cut label

Let Y=0 be any high site with h a cut vertex of its robust graph. By the [cut-vertex theorem](robust-articulation.md) the remaining components number two, with arcs through Y covered in the respective groups, centered at the two h witnesses W,−W. In fact **the entire connected component of Fₕ through Y lies outside both open unit disks of these witnesses**.

Indeed the proof there (§2) gives sequences of original open h witnesses zₙ,wₙ tending to W,−W, respectively, with arcs on their unit circles in the respective groups, allowing no letters outside those groups. The arcs have fixed positive angular lengths to both sides of points tending to Y. For all sufficiently large n,m we have |zₙ−wₘ|>2. Otherwise there would be intersections of the two circles tending to Y, the only intersection of the limiting circles. They would belong to both arcs, impossible. Taking one limit gives |zₙ+W|≥2 and |wₘ−W|≥2 for large indices. Hence |zₙ|,|wₘ|≥1, strictly so since an open h point cannot be unit from Y. The component through Y cannot cross their circles, which miss Fₕ entirely. Passing to the limits proves the assertion. In particular all its limiting directions are perpendicular to W.

## 2. Two binary covers

Now let Y be **matched and of order five**. If it has a robust cut vertex h, the letter h is inactive since it has only two witnesses. All other four letters must be activated and have robust degree at least two by terminality. Hence both remaining components have size two. All active edges cross between these components; there can be only the two matching edges by [reciprocal heights, §3](five-cusp-projections.md), which excludes three such edges.

Write the components as {a,c} and {b,d}, with active pairs P=ab and Q=cd. Rotate so the witnesses are on the horizontal axis. On the two group arcs through Y we have coverage in a,c and b,d respectively. We show that on either punctured side of these arcs just one member of each group is present sufficiently close to Y, consistently along that side. This does not preclude labels outside the group.

First orient the first group arc on the right by reflecting across the vertical axis if necessary. Use the notation of [reciprocal heights, §3](five-cusp-projections.md) separately above and below Y, taking the two same-side arcs at heights σ/u, σ/v, for a fixed σ=±1 and positive parameters u,v. Call these positions X(u), Z(v). For all sufficiently large u,v there are fixed bounded closed intervals I,J of positive lengths such that

* v−u∈I forbids simultaneous a at X(u), b at Z(v);
* v−u∈J forbids simultaneous c at X(u), d at Z(v).

If a occurs for arbitrarily large u on this branch, it must occur for **all** sufficiently large u. Indeed a forces d throughout u+I, hence forces a throughout u+I−J, whenever the parameters involved are above cutoff. Take a closed subinterval of I−J of the form [α,β] or [−β,−α], with 0<α<β. In the positive case, from one sufficiently large occurrence u we obtain all u+[nα,nβ] by iteration, covering a tail because the intervals eventually overlap. In the negative case fix any large target t and choose an occurrence u so far out that u−t lies in this same union of intervals. Reach t by n steps in [−β,−α]. All intermediate X parameters are at least t and all intermediate Z parameters differ by a bounded amount from one of them. Thus one uniform large lower cutoff on t suffices.

Given this a tail, b is barred throughout a Z tail, so d is compulsory there, barring c throughout an X tail. The same proof with the matching pairs interchanged works if c occurs arbitrarily far out. At least one case must hold by coverage. The two sides cannot have the same choice: that would give a through-arc of an active letter, against a transverse witness in its activation. Rename the matching pairs if necessary. We have actual true directions
                   
                          up: a,d,       down: b,c.

Here true means supplied by nondegenerate connected sets through Y. We shall retain this convention even if the names of the groups are exchanged.

## 3. The order of the active radii

Measure directions in degrees and reduce activation radii modulo 180° to the upper half-plane. Write e_t for the unit direction at angle t. No horizontal radius lies in an open activation arc, by the vertical true directions: a support carrying the whole arc has no limiting secant perpendicular to an interior radius. For each upper representative φ of P the **full limiting directions** at Y of a compare strictly positively to e_φ, those of b strictly negatively. For Q at ψ the positive letter is d and the negative one c. Indeed use [the sign comparison, §1](equal-five-edges-1-rules.md) with the actual arms of both labels; this local comparison needs no equal-list component premise. Reversing the activation radius when reducing modulo 180° reverses both signs, so the vertical directions determine the stated ones.

Choose a limiting direction of common points of a,c at Y by robustness. It has strictly opposite signs on the two sets of upper activation angles. A fixed vector changes its projection sign at most once on (0°,180°). Thus we can arrange that
                   
                       φ<ψ   for every P angle φ and Q angle ψ,

interchanging a,d and b,c together if necessary. The group names now need not agree with the left-right orientation, but the vertical directions are unchanged.

## 4. Generic nonsenders

Call the missing sixth label at Y k. Work on simultaneous generic rim offsets with locally constant lists, omitting specified finite parallelisms, as in [the primary table, §1](neither-five-1-primaries.md). At any generic nonhorizontal position a sender contains k. Every nonsender has **exactly** P or Q. Indeed it lacks h by the witness axis and is low by [total disconnection of the high locus](high-link-cuts.md). A singleton is impossible against Y. If an exact triple occurs on an open arc, at an interior point D of this arc the triple is robust and Γ_D is covered by the complementary three labels by [the contact tools, §2](equal-four-1-contacts.md). Near Y on Γ_D only h and the fourth letter i of abcd remain among these. Take an activation of i nonparallel to D. By §3 one tangent side at Y is strictly forbidden for i. This forces an actual h arm on that side, with a nonvertical direction, contrary to §1. Thus only exact pairs are possible, proving the assertion.
