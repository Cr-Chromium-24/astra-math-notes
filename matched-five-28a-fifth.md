# Correction: a positive E endpoint cannot have the other primary high

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

This **replaces Parts [27](matched-five-27-mixed.md) and [28](matched-five-28-high.md)**. It uses the [Part 24 correction](matched-five-24a-exterior.md) and [Part 26 replacement](matched-five-26a-middle.md). In particular the former inferences in Parts 26 and 28 from v₃(+) being interior to the disk of Y are not used; this offset is exterior. The earlier use of the first column of Part 27, for the absence of a at V when Y has type M, is now supplied by §1 of the Part 26 replacement.

Use the fixed setting of [the two outcomes](matched-five-two-outcomes.md) with **every matched vertex of 𝒟 cyclic**. The positive instance can be chosen with an E endpoint by the corrected Part 26. We prove that at **any** such positive instance with an E endpoint the other primary V is low. This uses the generic and role rules of [Part 20](matched-five-20-double.md), the [fan, §§1–2](neither-five-3-contact-fan.md), [the primary table](neither-five-1-primaries.md) and [Part 22](matched-five-22-flanks.md).

## 1. At a high V, a is absent

Take Y of type E, with X of type M or E. Keep the coordinates and lists
                   
         Y=0:abcdh,  X=e₀:abcdk,  U=e₆₀:ahk,  V=e₃₀₀,
         L=e₁₂₀,     Z=e₁₈₀,      M=e₂₄₀.

Angles are degrees. Use uⱼ=e_(60j+t) and yⱼ,xⱼ,gⱼ,vⱼ for lists translated by uⱼ from Y,X,U,V, respectively, at simultaneous generic offsets t. At Y the robust order is h,b,a,c,d, and the active pairs are ha,ad,db,bc,ch. At X the robust order is k,d,a,c,b in type E or k,c,a,d,b in type M. In particular bk is robust at X in either case. Recall
                   
         x₃(−)=ab,   x₃(+)=cd,   y₁(−)=ha,   y₁(+) sends k,   x₂(+)=ka.

At Y the chosen true contacts satisfy
                   
         β=ba=90°,       δ=cd=270°,      γ=ac∈[330°,450°),
         α=hb∈[150°,210°],             α<ω=hd<270°.

Indeed the horizontal arms give the vertical contacts β,δ. Use the horizontal signs (a,c positive and b,d negative), the U signs (a positive and h negative), the order of the five contacts, and b at L from Part 22. The last fact bounds α above by 210° since β points toward L.

Assume V high. Whenever it retains h we have α<210°. At equality h would be absent from y₂(+) by the opposite α,ω comparisons there. This slot lacks a by Part 22, cannot send next to y₁(+), and would require b since cd is robust. But v₂(+) has tangent 210° at Y, so only h,b could approach there by the chosen-contact rule, and a singleton h fails against V. This contradicts the common b in the translated column.

When V retains h,d, their signs toward V at Y are opposite by α and δ. Thus ω=210° and v₂(+)=dh, giving y₂(+)=bc by column disjointness and absence of a,k. When V retains a,c, similarly γ=390° and v₂(−)=ac.

Here is a low-flank test used twice below:
                   
                 **If L is low and y₂(+)=bc then y₂(−)=bc.**

If y₂ sends at a negative offset then y₃ cannot send and avoids ab by x₃(−); hence y₃ contains hc. Then g₃ needs d by coverage of Γ_U in b,c,d and disjointness from y₃,x₃. This puts b,c,d,k all at L in the limit if such samples are cofinal. Thus y₂(−) is nonsending and lacks h,a by y₁(−). A cofinal d gives the triple bcd at L, robust by the [short-shift argument, §1](equal-five-edges-1-rules.md), since we have two cofinal exact central pairs bc and bd or a cofinal central triple. This is impossible. At U+L the supports h,a,k are all exterior to the open disk of U: the h arm from y₁(−) points strictly away in direction 330°, and the ka arm from x₂(+) on Γ_X is strictly outside the disk of U+L off U by external tangency (X and U+L are antipodal about U). Use nonstraddling on these arms. But Γ_L crosses Γ_U there, contradicting complementary coverage in h,a,k.

If X is type M, absence of a at V follows already by [Part 26 replacement, §1](matched-five-26a-middle.md) after exchanging the centers. Suppose X is type E. Then V cannot omit c: otherwise V retains h and on x₄(−), inside the disk of Y near V, the roles via β and α exclude a,b,h. Only d,k would remain, robust at X, impossible. If V retains a, it now retains a,c, and after exchanging centers if necessary it retains h,d too (the exchange swaps b,d and h,k). At Y we have v₂(−)=ac and v₂(+)=dh. The site L is low: if high, the antipodal high test of the fan would require one label omitted at each of L,V among the two disjoint chosen tangent pairs ac,dh, whereas V retains all four. The low-flank test gives y₂(−)=bc, impossible against v₂(−)=ac.

Thus for either type at X,
                   
                      S(V)=bcdhk,      ω=210°,     y₂(+)=bc.

Since L misses a by Part 22, L must be low: otherwise it and V would omit the same letter, also forbidden by the antipodal high test. Hence y₂(−)=bc too. The positive role of c toward V via δ implies γ≤390°. Write
                   
                   α=150°+p,     γ=330°+r,     0≤p<60°,     0≤r≤60°.

## 2. The upper middle slot must change at a retaining site

We give the needed middle-slot argument independently of the low-V hypothesis in Parts 29–31. For 0°<t<60° the outer slots y₀,y₃ have lists within adhk and y₂,y₅ within bchk. Indeed for the first axis the tangents 90°+t and 270°+t lie strictly in the b and c gaps between consecutive chosen contacts. For the second, 210°+t and 30°+t lie in the d and a gaps. A gap label has opposite true comparisons and cannot occur. Thus these outer slots are low by absence of four-neighbors, even at exceptional phases. An outer nonsender generically contains a in the first case and c in the second, by the active pairs.

For y₁,y₄ use signs toward the upper radius e_(60°+t), reversing both for y₄. At generic t≠p,r the signs when present are positive for a,b by β, negative for c,d by δ. For t<p the b gap excludes b, with h negative when present; for t>p the h gap excludes h. For t<r the c gap excludes c, and for t>r the a gap excludes a. These are the two tangents 150°+t,330°+t. Thus each middle nonsender is in one of these classes:
                   
          A: contains a, with ad or ah;   t<r;
          B: exact bd;                   t>p;
          C: exact bc;                   t>r and t>p.

Indeed each member requires an active mate of opposite sign. A change means cofinal generic samples of distinct classes, including sending, at the same slot and phase. We do not assume intervals of one class up to an arbitrary change point.

At a low middle slot an A-to-sending or C-to-sending change is impossible. For A, the adjacent outer slot of the first axis must send on A samples, and must be nonsending on sending samples. Both are then low switches whose respective central pairs share a. This contradicts the [adjacent low-switch test, §1](unequal-five-1-axial.md), using just that test. For C use the second outer axis and c. A and C cannot meet at low order since the lists together require at least four labels. A low change B to C at the **upper** middle position W would give a robust bcd triple by short shift. But at U the actual ha and ka arms from y₁(−),x₂(+) have directions 330°,210°, both strictly away from U+W. Thus all h,a,k supports near U+W are exterior to the open disk of U. This contradicts complementary coverage of Γ_W as in §1.

The upper slot y₁ begins sending and ends in C by y₁(+) and y₂(−) at phase zero. Thus some interior change involving C occurs, by taking the relative closures of the generic C and non-C samples, which together cover the interval. It is high by the preceding paragraph.

At any such high W we claim W retains the entire list of Y. If not, it has a different five-list. The edge YW belongs to 𝒟 with cyclic ends by [Part 2](matched-five-2-two-cycles.md), since its two primaries at the neighboring outer slots are low. Write m for the omitted letter of Y. By [the low tests of Part 6 §2](matched-five-6-middle-table.md), using the [single-primary arms](matched-five-3-single.md) and [middle return](matched-five-5-middle.md), either both primaries carry m,k, or they are single-private, one carrying each.

In the first case Part 22 §3 leaves E/E or M/M with identical primary lists. The latter would have a positive instance on one side, so [Part 26 replacement, §1](matched-five-26a-middle.md) precludes the same third letter at the opposite primary. In E/E, m=h since both outer lists carry it. But two chosen contacts perpendicular to YW avoiding h would be necessary by Part 20 §2. The tangent 150°+t has no such contact.

In the second case the primary carrying k is k+P, where P is the only cofinal nonsender pair on Γ_Y at W by Parts 3,5. Hence P=bc and this primary is y₂. The other, m+Q, is exactly adh by its outer list. Since m must be active at Y with both members of Q, we get m=a and Q=dh. At the tangent 150°+t the only possible chosen contact is hb, and otherwise a gap of b or h would exclude a retained letter at W. The chosen hb contact gives an exact hb arm at Y on Γ_W. But the middle return with the roles exchanged requires its nonsender pair to be Q=dh. This is impossible.

Thus W retains all of Y, so both tangents must be chosen contacts by the fan. Consequently
                   
                             t=p=r,     0°<p<60°.

Every C change on y₁ is therefore at this same phase. On each of the two intervals cut by p the generic C status is constant by relative closedness of its two limit sets. Before p only A and sending are available, and both middle sites are low since b,c are absent. Hence y₁ sends throughout this interval by the low change test; it is bc throughout the interval after p, on generic samples. In particular W also carries k: **W is full**.

## 3. The lower change

At M, b is absent by α and β, and c by γ and δ, since p=r is strictly interior. Return temporarily to small positive offsets. Then y₃(+) sends k. Otherwise it would have to be ah, avoiding bc by y₂(+) and cd by x₃(+). But v₃(+) is strictly **exterior** to the disk of Y near M, excluding d,h by their true positive comparisons toward M at Y via δ,ω. Since M lacks b,c and y₃ would use a, this leaves only k, impossible against V.

Also x₄(+) sends h: it lies strictly outside the disk of Y near V so avoids c,d by δ, and V lacks a. Without h only bk remains, robust at X in both possible types. Hence y₄(+) avoids h,k, giving ad since M also lacks b,c.

It follows that the lower slot y₄ has class A throughout 0°<t<p on generic samples: it starts in A, and again both middle sites there are low with only A and sending possible. At t=p the lower site −W is low by the antipodal high test since W is full. Immediately after p the slot y₄ must therefore have class B: A is unavailable, and neither C nor sending can be cofinal there by the low change tests against A. No general prohibition of low A-to-B changes is assumed.

## 4. Four active partners at W

At phase p the neighbor J=y₂ switches between a central pair containing c on the left and sending k on the right, by y₁. The central pair is fixed by low order. Meanwhile y₃ sends k on the left by the lower A class, and is ah on the right: it avoids k by y₂, avoids bd by the lower B, and needs a as an outer nonsender. The two adjacent low switches at y₂,y₃ must have disjoint central pairs. Thus J has list kbc.

At K=y₀ the left side is nonsending by y₁, so contains a. There must be sending samples cofinal from the right as well, since otherwise a passes through K on Γ_Y against the transverse witness W. By low order K thus has list kad or kah. The two central pairs at J,K are disjoint.

Finally let one of these sites have list kij. The pair ij occurs exactly on open arcs cofinal there on Γ_Y, with opposite true signs at Y toward the site. On Γ_W near that site one short side is inside the disk of Y and the other outside by transversality. Thus one side excludes i, the other j. Neither remaining pair can shrink to a singleton against **full** W. Hence both ki,kj are active at W. Using J and K gives four distinct active mates of k at W, contrary to [ordinary preparation, §§2–4](nonfull-edge-preparation.md): every active label must have at least two robust neighbors and active pairs are nonrobust.

This proves V low. By Part 22 §3 this positive instance has type E/E and S(V)=hkc, exactly the input for [Part 29](matched-five-29-outer.md). In Parts 29 and 31 use §1 of the [Part 26 replacement](matched-five-26a-middle.md) in place of the first column argument from Part 27. The [remaining menu proof](matched-five-30-menus.md) on that low E/E instance is unchanged.