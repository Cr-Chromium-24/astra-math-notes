# Distinct double-private primaries: two split ends are impossible

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Frame

Use the fixed component setting of [Part 19 §1](five-path-19-repeated-double.md) with both first outcomes of [the primary alternatives](five-path-primary-alternatives.md) absent. Every edge of 𝒟 has spanning active paths at both ends, and low primary lists either disjoint or both double-private. By [Part 20](five-path-20-horizontal.md) the latter two must have different common letters. We consider such an edge, with

                Y=0:abcdh,   X=e₀:abcdk,   U=e₆₀:hka,   V=e₃₀₀:hkc.
                L=e₁₂₀,  Z=e₁₈₀,  M=e₂₄₀,  N=X+U,  R=2X,  T=X+V.

Here angles are in degrees. The [primary table](neither-five-1-primaries.md) gives activations ha,hc at Y and ka,kc at X cofinally at the two primaries respectively. Use the [path signs](five-path-1-projection.md), [nonsender pairs](five-path-2-triples.md), and [contact tests](equal-four-1-contacts.md) as in Part 19. In particular Iᵢ denotes the shortest closed arc of full directions at the indicated center. Each has length below 180°. Active partners have strictly opposite full signs on interior activating radii; punctured lists near each center are independent in its active graph.

For simultaneous small generic offsets t use

                  uⱼ=e_(60j+t),   yⱼ=S(Y+uⱼ),   xⱼ=S(X+uⱼ).

Senders contain k at Y, h at X, with extras allowed. Adjacent slots and corresponding translates on the two rows have disjoint lists. Opposite slots of one row have at most three central letters in union. In each column U+uⱼ must use a letter of b,c,d and V+uⱼ a letter of a,b,d, avoiding both yⱼ and xⱼ, by complementary coverage. A sign as argument denotes the sufficiently short generic side of that offset sign.

At Y write ε for the weak sign of Iₐ toward U; I_h has weak sign −ε there. Use the analogous signs of I_c and I_h toward V. They are determined by limits of the activations, using a genuine sector of a nonmiddle member to fix the sign of at least one label in each pair strictly along a chosen true ray. Call this end **equal** if c toward V has the same sign ε as a toward U, and **split** if it has sign −ε. At X use η for a toward U and likewise compare c toward V. The terms refer to this particular edge.

In the active graph of Y we may label b,d so that all edges are among

                            ad, ha, hc, cb, bd.

Indeed the spanning path, possibly closed to a cycle, lies in a pentagon containing ha,hc. In particular b,d are nonmiddle in a suitable spanning path: without the closing edge the consecutive segment a,h,c already contains the middle vertex. The same conclusion about b,d applies at X, with its own pairing.

## 2. A split end

If Y is split, I_h lies in ε[210°,330°], where a minus sign reverses direction vectors. Then

                  x₃(ε) sends h,       x₂(ε)=ka,      x₄(ε)=kc;
                  x₃(−ε) is a pair in a,b,c,d.

Indeed X+u₃ approaches Y with tangent −sign(t)e₉₀. On offsets of sign −ε this excludes h. At the other sign it excludes a and c by their weak signs toward U,V. A nonsender there would therefore be bd. This would require a disjoint pair ac on the first side by the short direction arcs at Y. But ac cannot be active at X with ka,kc. This proves the sender assertion, and the neighboring pairs are forced by adjacency. In particular h has a true direction −εe₉₀ at Y by closure. At a split X the reflected conclusions are

                  y₀(−η) sends k,      y₁(−η)=ha,     y₅(−η)=hc;
                  y₀(η) is a pair in a,b,c,d,

and k has true direction −ηe₉₀ at X.

**Claim.** Both ends cannot be split. Suppose otherwise. Reflecting across the horizontal line, exchanging a,c and relabeling b,d as needed, we can take ε positive.

## 3. Sending on the same side

If η is negative, use positive offsets. Then y₀ and x₃ both send. The slot y₂ is a nonsender by its column with x₂=ka, avoids ha by adjacency, and must meet hc by opposition. Similarly y₄ is a nonsender avoiding hc and meeting ha. Hence

                             y₂=cb,    y₄=ad.

In particular the end labels a,c of the segment a,h,c are now both nonmiddle in a spanning path and have genuine sectors. At Y fix a true direction of c projecting strictly negatively toward V. Its comparison toward y₂ is positive on all sufficiently small offsets. Thus b cannot have direction 90°, which would also compare positively toward y₂. Similarly a has a strictly negative comparison toward y₄ from its sign toward U. Thus d cannot have direction 90° either.

Consequently x₃(−) would have to be ac, impossible at X.

## 4. Sending on opposite sides

Let η be positive. On Γ_L near U, the downward arm enters both disks of Y,X. It misses h and k by the two true downward directions in §2 and their negative signs toward U. Thus it is singleton a, so L lacks a. Similarly M lacks c: use the downward arm of Γ_M at V, exterior to both disks, with h,k having positive signs toward V.

For the negative offsets we have

                   y₁=ha,   y₅=hc,   y₂ sends or is cb,   y₄ sends or is ad.

For positive offsets y₂ and y₄ are nonsenders avoiding a and c respectively by x₂=ka and x₄=kc. In particular y₂ cannot be bd, by the a,b,d cover at V+u₂, and y₄ cannot be bd by the b,c,d cover at U+u₄.

Take a cofinal pair P at x₃ on negative offsets. It contains b or d since ac is not active at X.

### If b belongs to P

Then I_b at Y contains 90°. On negative offsets y₂ cannot be cb. Indeed c in the opposite hc activation at y₅ has sign opposite to the h direction 270°, hence projects positively on u₂, just as b would. Thus y₂ sends k and y₃ is a nonsender there.

Nor can y₂ be cb cofinally on positive offsets. Otherwise every point of I_c would have negative projection on these u₂ against b at 90°, so all would be tangent by the limiting weak sign toward V. Only the tangent 30° works for the negative projection at positive offsets. This exceptional case I_c={30°} is impossible as follows. Both a and d are robust with c by its active edges cb,hc and the robust-degree bound. So Iₐ,I_d both contain 30°, ruling out ad. The spanning path then needs bd. Consequently P cannot contain d by punctured independence or c by its direction; it must be ab. On those negative samples y₃ avoids ab, so must be hc. But h at 270° and c at 30° have the same negative sign on u₃ for small negative offsets, impossible.

Thus L must be high. If low, it gives a switch since y₂ sends on negative offsets and does not on positive ones. Its switched pair must avoid ha by the [adjacent low-switch test, §1](unequal-five-1-axial.md) with U, leaving only cb or bd, both excluded above.

L therefore has five-list bcdhk by its omission of a. The edge YL is in this same 𝒟 since the primary U contains both private letters. Its other primary Z must be k+a and a mate of a at Y different from h, by Part 20. So Z=kad and ad is active at Y. On negative offsets the nonsender y₃ must be ad, so y₄ sends. The site M is low: otherwise it has five-list abdhk by its omission of c, and YM is in 𝒟 by V, requiring c at Z. Thus M is a low switch. Its pair has to avoid both hc and ad by the adjacent low switches at V,Z, an impossibility.

### If d belongs to P

Here I_d contains 90°. On negative offsets y₄ cannot be ad: a on y₁ projects negatively toward u₄ by comparison with h at 270°, just like d. Thus y₄ sends and y₃ is a nonsender. If ad were cofinal on positive y₄ offsets, its strict signs and the weak sign toward U would require Iₐ={330°}, the only tangent giving positive projection on those u₄. Now b,c are robust with a and both full arcs contain 330°. Thus bc is inactive, bd needed, and P must be cd. This forces y₃=ha on those negative samples, impossible since both 270° and 330° project negatively on u₃ there.

So a low M would have to switch with pair ad or bd, both excluded. A high M gives YM in 𝒟 and Z=kcb as above. Hence y₃=cb on negative offsets and y₂ sends. Now L must be low since a high L would require a at Z. Its switched pair cannot avoid both ha and cb from U,Z. This finishes the exclusion of two split ends.