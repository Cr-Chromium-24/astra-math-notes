# A mixed double cannot have a second nonsender

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** Take the [mixed-double setting](five-spanning-double-variation.md) with all its hypotheses. In one jointly terminal sample the high unit component has no four–five edge and in the component 𝒟 of retained passage-free different-five-list edges every matched vertex has a spanning active path. Take an edge YX in 𝒟 with a low primary carrying both private letters and with a high primary. On Γ_X at Y there is a short generic side with a fixed nonsender pair and on the opposite short side all generic samples send, i.e. carry the hue of Y missing from X. The same holds upon exchange. This asserts neither the absence of extras on sending samples nor the impossibility of the mixed double itself.

## 1. A retaining upper change

By the [fixed-pair result](five-spanning-double-fixed.md) the indicated first side exists at either end. Suppose both sides at one end have cofinal nonsenders. Apply [the middle changes proof](five-spanning-double-tracks.md) including its orientation choice, its notation, and §§1–4. Recall in degrees

      Y=0:abcdh,  X=e₀:abcdk,  U=e₆₀:ahk,  V=e₃₀₀:bcdhk,
      L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀.

On Γ_Y take the six slots yⱼ at uⱼ=e_(60j+t) for 0°<t<60°, with simultaneous generic conventions. On Γ_X and Γ_V the corresponding translates have lists xⱼ and vⱼ. Only the upper and lower middle slots y₁,y₄ can be high; every high one retains b. The generic classes on the middle slots are

              A: ad or ah;   B: bd;   C: bc;   sending: contains k.

At the upper middle slot, the initial short interval sends by y₁(+) and the final short interval is in C by y₂(−). Thus at some interior phase r there is a change involving C: the relative closures of the generic C and non-C sets cover the interval and must intersect by connectedness. By the middle changes proof the upper site W=e_(60°+r) is retaining, i.e. retains all of S(Y).

Use the direction table in §1 of that proof. On Γ_W at Y the right arm of tangent 330°+r can carry only a,c and the left arm of tangent 150°+r only b,h. In each case both letters are compulsory against W. Thus these are actual common arms and give true directions at Y.

On 0°<t<r the b directions 90° and 150°+r have opposite strict signs toward each middle site: their projections onto the upper radius are positive and sin(t−r)<0, respectively. Hence b is absent there by [nonstraddling](equal-four-1-contacts.md). Thus both middle sites are low and at generic samples only A and sending are available. No low change between these two is possible. Consequently y₁ sends throughout this interval. In particular W carries k and is **full**.

On r<t<60° the two a directions 90° and 330°+r have opposite strict signs (the second projection onto the upper radius is sin(r−t)<0). Hence no middle site can retain all of Y there, so there are no changes involving C. Thus y₁ is in C throughout this interval, on generic samples. Here and below, constancy on an interval without the relevant changes follows by taking the two relative closed limit sets as above; the argument permits simultaneous changes and originally arbitrary oscillations.

## 2. The lower track

The site M lacks b,c. Indeed b has true directions 90° and 150°+r, c has 270° and 330°+r, and each pair has strictly opposite comparisons toward M.

Use small positive offsets from phase zero. The slot y₃ must send k. Otherwise its nonsender pair avoids bc by y₂ and cd by x₃, giving ah. But v₃ at M lies strictly **outside** the unit disk of Y since

                        |V+u₃|² = 2 + 2 cos(t−120°) > 1.

Thus it misses d,h by the true 210° directions at Y pointing toward M. It lacks b,c by the list of M, and misses a by y₃. This leaves only k, impossible against V. The proof uses the exterior side here.

Therefore y₄(+) avoids k by y₃, h by sending at x₄, and b,c by M, giving ad. By §1 the lower track is now in A on 0°<t<r.

The lower site −W at r is low. On Γ_W the two actual arms at Y in §1 lie strictly outside the unit disk of −W off Y by external tangency. But c at 270° and h at 210° point strictly toward −W. Thus neither letter is present at −W by nonstraddling. Its order cannot be four by hypothesis.

Immediately after r, the lower track is therefore in B. Indeed A is no longer possible by §1, and neither C nor sending can be cofinal from the right because a low change with A to either of these is impossible. This conclusion also covers the case in which bd was not initially known active; if unavailable it gives an immediate contradiction.

## 3. Too many active neighbors at W

On the left of r the adjacent outer slots y₀,y₂ are nonsending by y₁. At J=e_(120°+r) the y₂ slot must send on the right, since every outer nonsender there uses c, already used by y₁. Meanwhile y₃ sends on the left since every outer nonsender there uses a, already used by y₄. On the right y₃ is a nonsender by y₂ and misses bd by y₄, so is ah. These are adjacent low switches in y₂,y₃. Their switched pairs are disjoint by [the adjacent low-switch test, §1](unequal-five-1-axial.md). Thus J has list kbc, not kch.

At K=e_r the left-side nonsenders of y₀ all contain a. There must also be sending samples cofinal on the right, since otherwise a passes on Γ_Y through K against its transverse witness W. Hence the low site K has list kad or kah. Its two non-k letters are disjoint from the two non-k letters of J.

For either site with list kij the two letters i,j have transverse witness Y relative to Γ_W. Each must be absent arbitrarily near the site on Γ_W; it cannot cover a whole arc through the site against Y. Near it only k,i,j are possible, and W is full so a singleton cannot occur. Absence of i forces exact kj on open subarcs, and absence of j forces exact ki. Thus k at W has four distinct active neighbors from K,J together. This violates the [ordinary robust degree requirement, §§2–4](nonfull-edge-preparation.md): an active label needs two robust neighbors, and active pairs are nonrobust. This proves the theorem.