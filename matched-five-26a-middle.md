# Correction: the positive M endpoint and the M/M case

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

This replaces [Part 26](matched-five-26-middle.md) **from “Consequently M must carry b” in §1 to the end**, and supersedes [Part 27](matched-five-27-mixed.md) insofar as it uses that step. The inference used an incorrect radial side: v₃(+) approaches M from **outside** the unit disk of Y, since |V+u₃|²=2+2 cos(t−120°). We make no assertion that v₃(+)=bk.

Use the [two-outcome setting](matched-five-two-outcomes.md), with every matched vertex of 𝒟 cyclic. A positive instance can still be selected by [Parts 23–25](matched-five-25-left.md), with the [required Part 24 correction](matched-five-24a-exterior.md). Use [Parts 20](matched-five-20-double.md), [21](matched-five-21-opposite.md) and [22](matched-five-22-flanks.md). In particular Y=0, X=e₀, U=e₆₀, V=e₃₀₀, L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀, T=X+V. The order at Y is h,b,a,c,d in its robust cycle. Use simultaneous generic offsets t, with uⱼ=e_(60j+t) and yⱼ,xⱼ,vⱼ the lists at the translates from Y,X,V. We use the [fan, §§1–2](neither-five-3-contact-fan.md) at cyclic vertices and the generic opposite-role test of Part 20 §1, including the requirement that **each** letter in a nonsender has an active mate therein.

## 1. Any positive M endpoint

Suppose Y is type M in a positive instance, not yet specifying the type at X. Keep the bearing bounds in Part 26 §1. In particular the true contact directions at Y satisfy
                   
        α=hb∈[270°,330°),   β=ba∈[330°,390°],   γ=ac=90°,
        90°<δ=cd≤210°,      δ<ω=dh.

On negative offsets y₃ must send k. Indeed x₃(−)=ac. Within b,d,h the only active pair at Y is bd, but then U+u₃ would have none of b,c,d, contradicting [complementary coverage at U](neither-five-1-primaries.md). This is the first column argument of Part 27.

Therefore y₂(−) cannot send, and avoids h,a by y₁(−)=ha. It needs b since cd is robust. Consequently β<390°: at equality the ba direction would have positive comparison at 120°+t for small negative t, opposite to the negative α comparison. Thus V lacks a by the opposite β and γ comparisons. This also rules out low V by Part 22 §3. Hence
                   
                              S(V)=bcdhk.

The valid initial tests of Part 26 §1 give δ<210°, ω=210° and v₂(+)=dh. To recall them, equality δ=210° would force v₂(+)=cd by the chosen-contact rule at Y, leaving y₂(+) within the robust pair bh since L lacks a and y₁(+) sends. The strict inequality makes c,d both negative toward V; h is positive by its actual 270° direction. Thus the chosen dh contact is tangent to V and gives the stated arm. In particular y₂(+)=bc by disjointness from dh.

## 2. With both endpoints M

Now (B,C,D)=(b,d,c) at X. Exchanging the two centers by reflection exchanges c,d and h,k, and reverses offsets. Thus v₁(−)=ck. As V is matched, it is cyclic: the edge YV belongs to 𝒟 by [Part 2 §1](matched-five-2-two-cycles.md).

At Y the signs of b,c,d toward V are +,−,− by α,γ,δ. The same holds at X by reflection. Reciprocity gives these signs at V toward each of Y and X. Neither bc nor bd can be robust at V: a true contact of such a pair would be perpendicular to two nonparallel radii. Thus with dh and ck the active cycle at V is forced:
                   
                            dh, hk, kc, cb, bd.

We have y₅(−)=hc. Indeed it cannot send next to y₀(−), which sends k by type M at X. It is exterior to the disk of X near V, excluding b by the positive role there at X. The only active possibility in c,d,h is hc, with no mate for d. By reflection x₄(+)=kd. At V these give directions 210° in hc and 330° in kd.

The slot x₄(−) contains h. It is inside the disk of Y near V and therefore avoids c,d. Without h only bk would be available, robust at X. Consequently y₄(−) lacks h. It cannot send next to y₃(−), and by the opposite-slot bound it must meet y₁(−)=ha. So a occurs at M.

The letter b is absent at M. Otherwise α points toward M so β=330° is necessary by nonstraddling. Both a,b are retained, so the chosen contact at Y gives an actual ab arm there on Γ_M. It is strictly exterior to the disk of U off Y, impossible since a at Y points toward U. Thus y₄(−)=ad: a needs a mate, and c could have none among a,d.

On **negative** offsets v₃ lies strictly inside the disk of Y near M, excluding a,c by γ. It avoids k by y₃(−) and lacks b, so v₃(−)=dh by the singleton test against V. Therefore M contains a,d,h.

## 3. A high M is impossible

A high M would have exact list acdhk, since it lacks b and is adjacent to Y. The site Z lacks c and h: both have true rays at Y pointing toward Z by δ and ω, but each has an actual arm at Y on Γ_X (respectively x₃(−) and x₃(+)), strictly exterior to the disk of Z off Y. Thus Z is low.

The slot y₃(+) must be nonsending cofinally. Otherwise k passes through Z on Γ_Y by y₃(−), against the transverse witness M. On those nonsending samples y₃(+) is ad, avoiding bc by y₂(+) and h by x₃(+). Thus Z=adk in list notation. At the same offsets v₃(+) must be ck: a,d are used by y₃, h by v₂, and b is absent at M. In turn v₄(+) avoids ck and also kd by x₄(+). It must send a since bh is robust at V. Hence S=M+V carries a.

The edge YM belongs to 𝒟 and M is cyclic by Part 2, since Z is its single-private low primary, owned by M. The other primary V has a five-list different from both. Therefore S is low by the opposite-about-owner test of [Part 15 §2](matched-five-15-triangle.md) through that conclusion only: the two tangents at M are tested using [the single-primary arms](matched-five-3-single.md), [the middle return](matched-five-5-middle.md) and [the sign table](matched-five-6-middle-table.md); no prohibition of other double-private primaries is used. Indeed S=2M−Z.

At M the active edges ka,kd come from Z. The pairs dh,ck,ad are robust by the arms or cofinal generic open arcs v₃(−), v₃(+), y₄(−), respectively. This forces robust cycle k,h,d,a,c: k must have robust neighbors h,c, and the three other edges then complete the cycle. Thus a has active mates k,h at M.

Now S is a low primary of MV with private letters a at M and b at V. It cannot carry both: b has active mates c,d at V, disjoint from the active mates k,h of a at M, violating the primary table. It does carry a, so is single-private owned by M. By [Part 3 §1](matched-five-3-single.md), on Γ_V at M one short side must carry a throughout. This is impossible with v₃(−)=dh and cofinal v₃(+)=ck. This rules out high M, and by reflection high T as well.

## 4. Two low exterior sites

Thus M has exactly adh. It is a low primary of VY owned by Y. On Γ_Y near M the two sides are ad and ah by Part 3 §1, so y₄(+)=ah. Also v₃(+) carries a, avoiding dh by v₂(+). Therefore v₄(+) is a nonsender, avoiding ah by y₄(+) and kd by x₄(+); hence v₄(+)=bc. By reflection v₅(−)=bd. Consequently v₄(−)=ck, since v₅(−) uses b,d, v₃(−) uses h and y₄(−) uses a,d.

For the edge from V to Y, in the frame turned by 120°, the low upper primary is M. The sign s of Part 3 is positive, since d,h at the owner Y both point toward M by ω. The negative-role member of the pair at V toward M is d, by the true 330° direction, while h has direction 210°. The flank at 120° in this frame is S=M+V. By [Part 3 §2](matched-five-3-single.md) the fixed pair there on negative offsets is Q=ck from v₄(−), and on positive offsets the slot must be Q or contain the negative-role member d. The actual v₄(+)=bc does neither.

This contradicts M/M. Thus the selected positive instance has at least one E endpoint. Section 1, in particular the absence of a at V for an M endpoint, applies separately even in an M/E instance.