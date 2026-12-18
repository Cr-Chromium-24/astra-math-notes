# Mixed double: neither inward pair contains the common primary hue

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Hypotheses and first omission

Use [the negative-sign theorem](five-spanning-double-negative.md), with its fixed sample, angles, slots, and component hypotheses. Namely the high unit component has no four–five edges, and all matched vertices of its retained component 𝒟 have a spanning active path. A mixed edge in 𝒟 has one high and one low primary; it is a mixed double if the low primary carries both private labels. All mixed doubles have negative signs for their common primary hue at both ends. The inward pairs are the nonsenders in the first table of that theorem.

The [common-hue exclusion](five-spanning-double-common-close.md) handles two inward pairs using the common hue a. Suppose exactly one does. Use §2 of the negative-sign theorem with P=ab, Q=bc:

      Y=0:abcdh,    X=e₀:abcdk,    U=e₆₀:hka low,    V=e₃₀₀ high,
      L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀.
      x₃(+)=ab,  x₃(−) sends h,  y₀(−)=bc,  y₀(+) sends k,
      x₂(−)=ka,  y₁(+)=ha,       y₁(−) sends k cofinally.

For generic slots at Y,X,V translated by uⱼ=e_(60j+t), a parenthesized sign denotes a whole sufficiently short generic side unless stated otherwise. The active graph at Y is contained in c-b-d-h-a-c or c-b-d-a-h-c. Use [the path results](five-path-1-projection.md), [nonsender theorem](five-path-2-triples.md) and [contact tools](equal-four-1-contacts.md) throughout.

Only at Y, give **normalized directions** by reversing the direction vectors, keeping the radii unchanged. Then b has weakly negative normalized horizontal sign, c,d weakly positive. Normalized 90° is a true direction of a,b and 270° of h. Any nontangential true horizontal comparison of a has positive **normalized** sign. The normalized a arc has weakly positive projection toward U and the h arc weakly negative. The tangent of v₂(−) is normalized 210°, allowing only b,h. Now y₂(−) avoids ka by x₂ and is thus an active pair using b or h. This forces a singleton at v₂(−). Consequently V lacks exactly b or exactly h.

The site L lacks a: the upward arm of Γ_L at U is exterior to the disks of Y,X and therefore misses h,k by their true directions toward U as given by x₃(−) at Y and y₀(+) at X. This leaves the singleton a there.

## 2. If V lacks b

Then y₂(−)=hj with j one of c,d, fixed by the active degree of h. We show L is high.

If y₂(+) sends k cofinally and L is low, this gives two adjacent low switches with U, sharing h in their switched pairs hj,ha. This violates the [adjacent switch comparison, §1](unequal-five-1-axial.md), used only for the two low switches. Otherwise y₂(+) avoids ha by y₁ and must be b with c or d. Low order at L would force it to be bj throughout, so j passes at L on Γ_Y. But on the activations y₂(−)=hj, its normalized arc must project positively onto the activating radii by the 270° direction of h. On y₂(+)=bj the sign must be negative by 90° of b. Thus its limiting directions are tangent to L. This is impossible since a passage at L bars these full directions at Y by bracketing two points of the passing arc. This proves the assertion.

So L has list bcdhk. The edge YL belongs to 𝒟 since U carries both private letters a,k, barring passage by transversality. If Z were high this would be a mixed double with a **positive** sign for the common letter h at Y toward U, impossible. Hence Z is low and must carry a,k. Here and below use the [primary table](neither-five-1-primaries.md) and the single-plus-double exclusion detailed in [the entry proof, §1](five-spanning-entry.md) just for one edge with two low primaries; it does not require any global prohibition of mixed edges.

It follows that y₂(+) cannot send cofinally: at any such samples y₃ avoids k and ab by adjacency and x₃, requiring hj on the list of Z, in addition to a,k. Thus y₂(+) is a pair using b and a member of c,d. On v₂(+) the normalized tangent 30° excludes b,h. Since V retains a,c,d, the column with y₂ forces a throughout this arm. Thus a at Y has a true direction strictly toward Z. But the actual ab arm at Y on Γ_X is strictly exterior to the disk of Z off Y, impossible against the retained a at Z.

## 3. If V lacks h

Now S(V)=S(X), and y₂(−) must be b with one of c,d, since v₂(−) can use only b,h and a singleton b is impossible. Name the partner j on a cofinal subsequence. The normalized j arc has strictly negative projection on the corresponding activating radii by 90° of b. Thus it cannot contain 30°, whose projection is positive there. On v₂(+) the normalized tangent 30° also excludes b,h. Hence this slot must carry a and the remaining letter r of c,d on every sufficiently near generic sample, since V retains both. This also fixes the y₂(−) pair to bj throughout (the same test bars any second cofinal mate). In particular ar is not active at Y by punctured independence. Thus y₃(−) sends k, since it avoids bj and h by y₂,x₃.

The site Z lacks a, since a has the true normalized direction 30° from v₂(+), and its arm on Γ_X as in §2.

The unequal edge YV is in 𝒟 by [the repeated-row theorem](unequal-five-repeated-row.md), since it has a high primary X. In what follows, each new unequal five-list edge has a high primary and shares a vertex with this part of 𝒟, so the same justification applies throughout.

We claim M must be high. If M is a low single-private primary of YV, then X has a list different from both endpoints by [the single-primary triangle](five-spanning-single-triangle.md), contrary to S(X)=S(V). If M is a low double-private primary then h, private at Y, must have positive sign at Y toward M by the negative-sign theorem. But its actual direction 90° (normalized 270°) is strictly away from M.

In fact **M has list acdhk**. The tangent of normalized bearing 150° on Γ_M at Y can use only a,b. The horizontal signs exclude c,d and the y₁(+)=ha activation excludes h: the normalized 150° direction has strictly positive projection on these radii, while the h arc must have strictly negative projection. If M retained b, the whole short arm would have a. Its negative normalized horizontal projection contradicts §1. This proves the list by the no-four hypothesis.

## 4. The two alternatives at Z

Suppose Z high. Then it has list bcdhk. If L were also high, L would have this same list, since it lacks a. The edge YL with high primary Z and low U would give the forbidden positive common sign of h at Y as in §2. So L is low. At the edge YZ its list is kbj by the primary table since it lacks a and carries bj. This is a mixed single owned by Z, with other primary M. Apply [the single-primary order, §2](five-spanning-single-order.md): the common pair bj must occur cofinally on Γ_Y near Z, not just a pair meeting bj. But y₃(−) sends k and y₃(+) avoids ab by x₃. This is impossible.

Thus Z is low. It carries k from y₃(−), and y₃(+) has cofinal nonsenders or else k passes at Z against M. These nonsenders avoid ab, so can only be h with a letter q of c,d, since cd is inactive. Thus

                            S(Z)=khq.

This time YM is a mixed single owned by M, with high primary V. Its sign s in [the single flank notation, §1](five-spanning-single-flanks.md) is positive. Indeed the normalized single-edge frame here has origin Y, directed axis toward M at bearing 240°, and a reflection so that its 60° slot is Z. Original negative offsets of y₃ are therefore positive offsets in the single-edge frame. They send k, forcing s positive by the flank table. We finish by detailing the exterior rotation for this sign.

## 5. A positive single rotation

Write A=Y, B=M, C=V. The low primary of AB is Z. Its owner B has private label k and the switched pair is hq; C omits h. Relative to BC, the private labels are h at B and b at C. Let

                       S=2B−Z=B+C−A.

By [the antipodal test for positive s, §2](five-spanning-single-triangle.md), S is low and it omits both labels of S(B) outside k,h,q. Here S(B) denotes the list at B. To recall the stronger omission, on Γ_S at B the private k is barred at both tangents by its passage at Z on Γ_B. The positive-s arm in hq at Z on Γ_A points strictly toward B, confining those supports near B to the closed disk of Z. The punctured arms of Γ_S at B are exterior to it by antipodality. The two remaining labels each have a direction arc shorter than 180°, so the two arms force different singletons. This proves the two omissions.

At B, h has positive sign toward Z by the same positive-s comparison in the flank table, hence negative toward S. Thus the edge BC cannot have a double-private primary S by the negative-sign theorem. If B owns a single-private S, it activates h with both other labels there. By the two omissions these must be k and q. But kh,kq are already active at B from Z, so hq would close an active triangle, impossible in a spanning path or cycle. Both endpoints of each mixed edge here are spanning by [the two-end result, §4](five-spanning-deficient-returns.md).

Consequently C owns S. Apply [the opposite exterior result, §2](five-spanning-single-pins.md) to BC. It makes 2C−S low. In original coordinates this is V−M=X, a contradiction.

This exhausts the case of precisely one inward pair containing a. Thus in this fixed component, on **any** mixed double, the two inward pairs avoid a.

*AI-assisted research (Astra), independently checked; not peer reviewed. This is a scoped result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508).*
