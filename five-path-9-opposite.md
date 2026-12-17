# Opposite single-private primaries sharing one common letter: the two orientations

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample as in [witnessed-triple preparation](witnessed-triple-preparation.md) with its [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) assumptions. In a component of the unit graph of high sites having no edge of orders four and five take an edge of different five-lists with neither private passage as in [the primary table](neither-five-1-primaries.md). We assume that **each end has a spanning active path**, allowing the five-cycle. Active pairs are the exact lists on open arcs of the unit circle about a site, with both labels owned by the site.

Here are our data in degrees, with e_t a unit vector of bearing t:
                   
               Y=0:abcdh,    X=e₀:abcdk,
               U=e₆₀:kab,    V=e₃₀₀:hac.

These are the two low primaries, one with each private letter, and just a in common. The case of disjoint primary lists is not considered in this part.

**Claim.** The two active graphs must contain respectively
                   
                 Y: d-b-a-h-c,       X: d-c-a-k-b.

Each displayed path may have its closing edge. We also pin the signs and near-zero samples below.

## 1. First projections

By [the primary table, §2](neither-five-1-primaries.md),
                   
            Y activates ab at U and ha,hc at V;
            X activates ac at V and ka,kb at U.

Here and below at a specified limit means on generic intervals arbitrarily near it. A spanning path with the degree bound two can have at most its closing edge in addition. Thus each of the above three-edge paths must be extended by bd or cd or both. In particular b,c,d are never the middle vertex of a path so specified. By [the path projections](five-path-1-projection.md) each of them has a genuine sector at each center; all labels have smallest closed arcs of full limiting directions shorter than 180°. We denote these arcs by Iᵢ at the indicated center. The arcs of two active partners have strict opposite projection signs on any interior radius activating them. All punctured lists sufficiently near a center are independent in its active graph. We will also use the intersections Iₐ∩I_c and Iₐ∩I_d at Y: a needs two robust neighbors by ordinary terminality and ab,ah are active.

Use the row conventions of [Part 6](five-path-6-middle-signs.md),
                   
              uᵣ=e_(60r+t),   yᵣ=S(uᵣ),   xᵣ=S(X+uᵣ),

with simultaneous small generic nonzero offsets t. The senders at Y contain k, those at X contain h. Nonsenders are exact active pairs by [Part 2](five-path-2-triples.md). Adjacent slots in each row have disjoint lists, and so do corresponding slots between centers at unit distance. Opposite slots of one row use in union at most three labels of its center. By [complementary coverage](equal-four-1-contacts.md) the translates U+uᵣ and V+uᵣ must respectively carry a member of hcd and of kbd, avoiding both yᵣ and xᵣ.

For i=b,c,d the strict sign of a fixed nonperpendicular true ray toward the opposite center is the same at both ends: radial comparison confines the full support there to the corresponding closed side of the unit circle and the genuine sector supplies a nontangent ray. Call this the horizontal sign. The signs for c,d are opposite since Γ_U near X is covered by c,d (h absent), and crosses Γ_Y transversely. Similarly b,d have opposite signs by Γ_V near Y. Thus b,c have a common sign σ, and d has sign −σ.

**Temporarily multiply directions at each end by σ**; all angle statements until the end of §2 use these normalized vectors. At Y, b,c have full arcs in the right half-circle and d in the left. At X the roles of left and right reverse. The two crossing covers above give actual one-sided arcs at Y on Γ_V with true normalized directions b:30°, d:210°, and at X on Γ_U with c:210°, d:30°. Indeed off the crossing one of the two covering labels is barred on each side by its radial restriction and the tangent line has bearing 30° modulo 180°.

## 2. Fixing σ

There is a symmetry by the half-turn about the midpoint interchanging Y,X and U,V, exchanging b,c and h,k and fixing a,d. This takes yᵣ to xᵣ₊₃, preserving t. We first work at Y.

The normalized b direction 30° projects positively onto U. Thus Iₐ has weakly negative projection there by the cofinal ab activations, so lies in [150°,330°]. As it meets both I_c and I_d, it contains 270°. At the cofinal ha activations at V this direction compares positively. Hence I_h has weakly negative projection onto V, in fact strictly negative: on Γ_Y at V the label h passes, since the generic slots there are ha or hc and their common label extends by closure. Bracketing points on that through-arc exclude both tangent directions from the full limiting directions, so also from the arc in the closed half-circle. Likewise k passes on Γ_X at U with strictly negative normalized projection at X toward U.

On offsets of sign σ, X+u₃ tends to Y in normalized direction 270°. This excludes h by the preceding sign and b by disjointness from Iₐ. Consequently
                   
              sign(t)=σ:   x₃=ac or cd,   y₀=ab or bd,

the second assertion by symmetry. At Y, if y₀=ab then the projection onto u₀ of 270° in Iₐ must be negative, since that of the 30° b direction is positive. This gives t>0; likewise x₃=ac gives t>0 by symmetry. In the remaining case x₃=cd and y₀=bd cofinally together, 270° belongs to I_d at Y by the former, and projects negatively on the corresponding u₀ by the latter. Again t>0. Taking cofinal samples of one fixed pair of options proves **σ positive**. From now on use physical directions.

## 3. The other side

The slots y₅ always use h and x₂ always use k, as in §2. For t<0 we have
                   
             x₂=ka,   y₅=ha,   y₂=hc,   x₅=kb.

Indeed X+u₂ then approaches U outside Γ_Y and cannot carry b. The analogous test gives y₅. Now y₂ is a nonsender avoiding a by x₂, and has to meet ha by opposition to y₅. This gives hc, and symmetrically we obtain x₅.

At Y the limiting direction for x₃ on this side is 90°, so a is absent. If x₃ does not send it must be bd or cd. But c is absent in direction 90° since x₃ on the positive side carries c in direction 270° and its arc is short. Thus only bd is possible. With x₃=bd, the kbd cover at V+u₃ precludes k at y₃. But a nonsending y₃ must then avoid bd as well as its neighbor hc, which leaves just a. This is impossible.

It follows on negative offsets that x₃ sends h, and by symmetry y₀ sends k. Therefore x₄=ac and y₁=ab. The negative x₃ arm gives a true h direction 90° at Y; likewise there is a true k direction 270° at X.

## 4. The extra edge

On these negative offsets if y₄ fails to send it must be bd, since its neighbor y₅ is ha and its opposite is ab. If y₄ sends, y₃ must be a nonsender avoiding hc and is ab or bd. But ab is impossible there: on u₃ the b direction 30° projects negatively, and the 270° direction in Iₐ also projects negatively for t<0. Hence one or the other of y₃,y₄ is bd on every such sample, proving the necessary activation. Its symmetric image at X gives cd. This proves the claim.