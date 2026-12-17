# A mixed double: the two inward pairs share a letter

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Fixed frame and conventions

Use [the mixed-double setup](five-spanning-double-variation.md), including the joint witnessed-triple sample, the high component without four–five edges and the retained component 𝒟 of passage-free different-five-list edges. Every matched vertex of 𝒟 has a spanning active path. We have an edge in 𝒟 with a low double-private primary U and a high primary V:

      Y=0:abcdh,  X=e₀:abcdk,   U=e₆₀:ahk,  V=e₃₀₀ high,
      L=e₁₂₀,     Z=e₁₈₀,       M=e₂₄₀,   N=X+U.

Use degrees and the simultaneous generic offsets t near zero, writing uⱼ=e_(60j+t), yⱼ,xⱼ,gⱼ,vⱼ for lists translated by uⱼ from Y,X,U,V respectively. The column and adjacent-slot disjointness rules and b,c,d cover at gⱼ hold. We write E,H in {+,−} for the weak signs of the a arcs at Y,X respectively toward U; the private letters h,k have opposite weak signs there. Recall the [projection rules](five-path-1-projection.md) and [nonsender theorem](five-path-2-triples.md): at Y,X the short closed arcs Iᵢ contain all limiting directions, are disjoint on active edges and intersect on robust edges, with strictly opposite full signs toward every interior activating radius. Every nonmiddle label has a genuine sector giving a true direction off any prescribed line. Nonsenders are exact active pairs and senders carry the missing letter (k at Y and h at X), with possible extras. A parenthesized offset sign means a whole sufficiently short generic side.

By [the one-sided result](five-spanning-double-second-close.md) we have

      x₃(−E)=P,      x₃(E) sends h,
      y₀(H)=Q,       y₀(−H) sends k,
      x₂(E)=ka,      y₁(−H)=ha.

The last line follows by adjacency and the list of U. Also x₂(−E) sends h cofinally and y₁(H) sends k cofinally by [the primary table](neither-five-1-primaries.md). The exact pairs P,Q within abcd are different, since each is active at one endpoint and robust at the other.

**Claim.** P,Q meet in exactly one letter.

## 2. Assume disjointness

After exchanging X,Y by reflection if necessary and naming b,c,d we have P=ab, Q=cd. Then at X the active graph is the exact path

                              c-b-a-k-d.

Indeed ab,ak are active and cd is robust, so the two remaining letters must join to b,k in some order. In particular b,c,d are nonmiddle at X.

We use horizontal signs at Y toward X and at X toward Y. By [the one-letter comparison, §1](five-spanning-triple-arm.md), a strict true horizontal sign at an endpoint with an actual one-sided rim arm gives that same strict sign on all full directions at the opposite center toward the nearby radii in the arm. This is just [nonstraddling](equal-four-1-contacts.md) and the exclusion of the wrong tangent by comparison with the arm including its endpoint. A limit on the full arcs is a weak sign.

At X the true strict signs of c,d are opposite. In fact both exist, and the arm y₀(H)=cd gives these same signs on the corresponding activations at Y, where they are opposite. Also b at X has a strict true sign; its sign on the full arc at X is fixed weakly by the limit on x₃(−E)=ab. The latter activation gives a the opposite weak sign. Now b,d have the same sign: otherwise their robust intersection at X would be vertical, necessarily H e₉₀ since d has this direction and the arc has length less than 180°. But c too has H e₉₀ and is active with b. Thus a,c have the same sign, opposite b,d.

The arc of a at X must also contain H e₉₀. Indeed a,d are robust by the two active neighbors of a and the [degree bound](nonfull-edge-preparation.md), so their meeting must be vertical. The projection of H e₉₀ on u₃ at offset sign −E has sign EH. Therefore, with p=EH, the horizontal signs are

             a,c: p,              b,d: −p.

These are weak on the full arcs at X, and at Y for b,c,d by the true signs at X. We need not assume such a full sign for a at Y. Whenever a has a nontangential true direction at Y its horizontal sign must be p by the arm x₃(−E)=ab and the one-letter comparison.

## 3. The only possible middle at Y

If c,d are both nonmiddle in a spanning path at Y, then they have strict opposite true horizontal signs at **both** ends. Apply [the silent-label lemma](five-spanning-double-silent.md) with O=Y, endpoint X, i,j=c,d and silent label a. At X the only possible punctured companions of a are c,d by punctured independence, and both contacts are robust. Thus a would occur arbitrarily near X on the other y₀ arm, impossible since it carries k throughout and ak is active at X.

So Y is not cyclic, and in its spanning path the middle is one of c,d. The active pairs cd and ha then force the order to start with b, followed by the nonmiddle and middle letters of cd in that order, ending with a,h in some order. The other three shared letters now each have a strict true horizontal comparison.

The middle cannot be c. Otherwise d and a have a true common direction by their positions 24 or 25. Here and below we use the binary crossing argument for 14,24,25, given for 14 and 25 in [the second-side proof, §3](five-spanning-double-second.md) and for 24 in [the second-letter proof, §2](five-spanning-double-front.md); these are abstract path positions. Their strict true signs would be opposite, so the common direction is vertical and hence E e₉₀ by the actual ab arm at Y. But d is active with b, impossible.

The path at Y is therefore

                      b-c-d-a-h     or     b-c-d-h-a.

In either case y₃(−E) sends k. Indeed it avoids ab by x₃, and cd would leave no available b,c,d at g₃. Only for the second path could dh also be considered. But there b,h have a true common direction by positions 14. It is not vertical because they have opposite vertical directions separately, namely E e₉₀ and −E e₉₀. For p positive, that common direction points strictly toward Z by b's sign. Thus h cannot be at Z, since its actual arm at Y on Γ_X is strictly exterior to the disk of Z off Y. For p negative, d has a strict full negative comparison toward u₃ at sign −E by the opposite signs on the cd activations at y₀(H): here −E=H and u₃=−u₀. More explicitly d has sign −p positive on these y₀(H) activations. The h direction −E e₉₀ at Y also projects strictly negatively on u₃ at sign −E, ruling out dh there.

## 4. The four choices of E,H

Use local axes at each of Y,X pointing horizontally toward the other end with positive vertical up. When giving **normalized** directions, reverse the vectors if E is negative at Y or H negative at X. Thus at Y the full arcs of b,d have normalized horizontal sign −H and c has H. At X the arcs of a,c have normalized horizontal sign E and b,d have −E. These are weak signs. The private arc at each site is in [150°,330°], and the common a arc has the opposite weak comparison toward local bearing 60°. In particular v₂(−E) at Y has normalized tangent 30°, v₂(E) has 210°, and v₁(H) at X has normalized tangent 30°.

First suppose E positive. At X there is a true common c,k direction by positions 14. It belongs to [270°,330°] by the normalized signs. The true c direction 90° at X is also normalized. Their projections onto the local bearing 120° are strictly opposite. Reversing the vectors together if necessary leaves them opposite. Hence c is absent at N and V.

* For H positive, y₂(−E) is nonsending by §3 and avoids ha by y₁, so it uses c. Then v₂(−E) is left only a by its tangent, since h is excluded by the sign toward U and b,d by the horizontal signs. This singleton would require V also to omit a.
* For H negative, x₁(+) misses c by N, and avoids ha by y₁ and ka by x₂. This would require bd active at X, impossible.

Now suppose E negative, H positive. The downward arm at U on each of Γ_L and Γ_N enters both unit disks of Y,X. It misses a by the strict true negative comparison at Y toward U (a is nonmiddle), and k by its true 270° direction at X. Its singleton h bars h at both L and N. Take cofinal positive samples with y₁ sending k. At those samples y₂ is an exact pair in abcd, and includes a or c by the two possible paths. At v₂(−E) only a,c are possible as before. Hence V omits one of them. But v₁(H) then must use both b,d by its tangent at X, since k is excluded by its U sign and a,c by their horizontal signs. This leaves x₁ a nonsender confined to a,c by N and y₁, impossible at X.

Finally take E=H negative. Then y₂(−E) is nonsending by §3 and avoids ha by y₁, so contains c and one of b,d. If V retained both b,d then v₂(−E) would carry a throughout: h is excluded by the U sign, c and one of b,d by y₂, and the other cannot be singleton. This would give a true direction at Y of normalized bearing 30°, impossible since its true horizontal sign when strict is H in normalized coordinates. Thus V omits b or d. At v₂(E) the tangent permits only c,h, barring a by the U sign and b,d by their horizontal signs. Both are now retained by V, so this slot must carry both. Hence y₂(E) avoids c,h by v₂ and avoids k,a by x₂, requiring bd active at Y. This contradicts both possible paths and proves the claim.