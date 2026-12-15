# 3. Five-cycle: frame and two low primaries

Part of [Five–six edges](five-six-edges.md). Use [Part 1](five-six-edges-1-rules.md) and [Part 2](five-six-edges-2-matching.md). Let Y have list S with active graph a five-cycle and let X be a full unit neighbor. The two common unit neighbors of Y,X are the primaries.

## 1. Extracting a frame

We apply [the five-cycle frame, §§1–5 and the menu of §6](equal-five-edges-5-frame.md), with its letters X,Y for our Y,X respectively. Here is the scope of that application.

* Locally near Y on Γ_X, k is absent and any high site has exactly S (there are no four-label neighbors of X). Such sites retain the cycle by persistence of activation and the five-site degree rule. All singleton exclusions in the extraction are against a witness containing S. The isolation proof's high-free semicircle uses only that a high site near Y must carry at least two of three specified central labels, which is unchanged.
* Thus one may replace Y on Γ_X by a nearby isolated site of the same cycle type. Use all hypotheses at this replacement, not any putative stability of primary types. Every high neighbor of the replacement contains S. The pinning in the cited §§4–5 needs only this containment and the two-label minimum on arcs returning near Y, where k is absent. We use **only** the angular menu of §6, not assertions of true central arms at X where k may be present.

Translate Y to 0. Name the true contacts, with angles measured from the first one,

          fA:0   AB:b   Be:180   ed:180+v   df:180+w

with 0<b<180 and 0<v<w<180. The full X is s=e₉₀ (inward) or e₂₇₀ (outward). The two actual punctured sides of Γ_X at Y carry the exact pairs fA toward the right and Be toward the left. In particular these are active at X. At most one more high neighbor of Y exists and only at tangent angle b=v or b=w, as in the cited frame.

Write U=R₆₀s,V=R₋₆₀s and x_j=X+u_j,y_j=u_j, u_j=R_{60j+t}s. One or both of U,V are low since the frame permits only one other high site.

## 2. Transfers

For a low U or V write its list k+P or k+Q, respectively. It is a low switch by Part 2, hence a robust triple with the indicated pair active at Y.

On the six-slot row at Y each nonsender contains one of the ordered pairs

         index       0        1        2        3        4
         pair        Bd       Bf       ef       Ae       Ad

with angular windows θ<min(b,v), θ<min(b,w), v<θ<w, θ>max(b,v), θ>max(b,w), respectively. Here θ is 60j+t modulo 180 chosen in (0,180). Disjoint pairs occurring at increasing θ within this interval must be in increasing order of indices and differ by 2 or 3. Indeed a decrease by at least two would require an earlier angle above a cut with a later below that same cut.

In particular each member of P at a low U has a true arm at Y making a strict comparison with U; the two roles are opposite. In fact the true arms for each hue are nonparallel. At interior activations approaching U the signs are opposite, so strict choices at the limit persist by the true-arm comparison. The two members of P near U therefore lie on opposite closed radial sides of Γ_Y. On Γ_X near U both punctured sides have fixed exact pairs: k together with the corresponding radial label, by the two-label minimum against X. Likewise at V. The comparison at either low primary applies independently of the other primary: no k at a nearby point on Γ_X would leave a singleton against X on that punctured side.

For now suppose both primaries low. Therefore in the row at X all k links to P∪Q are active. We have |P∪Q|≤3. No y₂,y₄ can send near t=0 since x₂,x₄ both have k.

From P in y₁, y₂ must admit a higher disjoint index. From Q in y₅, y₄ must admit a lower disjoint index. Hence P has index ≤2, Q ≥2. Since they intersect, up to reflection in XY exchanging A,B and e,f, the only possibilities are

                       (P,Q)=(0,4), (1,2), (2,2).

For the radial comparisons below, x₂ enters the inside of Γ_Y at positive t, x₄ the exterior. At a radius e_{90+θ} the positive labels on the menu edges are B,e (or d for index 4), and the negative labels are f,A (or d for index 0): exactly one of each in the indicated pair. Thus for inward X the x₂,x₄ at t>0 each have k plus the indicated positive label of P,Q respectively, since V is the reversed lift; at t<0 use the negative labels. For outward X interchange the two rules.

## 3. Exclusion of (2,2)

Nonsending y₁=ef forces y₂ to have index 4. Nonsending y₅=ef forces y₄ to have index 0. Thus w≤120 and v≥60, and by the occurrences of P,Q themselves v≤60 and w≥120. Hence v=60,w=120. Near the limit y₁ can be ef only at positive offsets and y₅ only at negative offsets.

Inward, V=e₃₀ carries f and its antipode carries d by the rank 4 at y₂. At Y the true f ray 0 points strictly toward V and the true d ray 240 strictly toward −V. Hence the common df continuum through Y is confined to both closed unit disks with these antipodal centers, impossible.

Outward, on positive samples with y₁=ef, the opposite y₄ must meet ef by opposite union but avoids f by its column x₄=kf. Thus y₄ must carry e and have index 3, forcing b≤60. To justify the index also for a possible extra, the negative role for e with the reversed lift has to meet a positive survivor A or f (equivalently use the unreversed signs); d is barred between v and w. On negative samples with y₅=ef, likewise y₂ must meet ef and avoid e by x₂=ke. Hence y₂ has index 1 and b≥120. Contradiction.

## 4. A general radial split at X

By the true Y comparisons to X in the five arms, the two groups AB and def near X are confined to opposite closed sides of Γ_Y. For inward X the first is interior, for outward X exterior. The open side excluding one group admits only the other group and k. In particular any robust pair crossing the groups must occur on Γ_Y arbitrarily near X, since its common continua must lie on that circle. By the menu, near X on positive offsets every nonsender contains B plus d or f, and on negative offsets A plus d or e. The same restrictions on possible *central* labels (respectively B,d,f and A,d,e) hold even on sending slots by the true incidences at Y.

The arms on Γ_U and Γ_V at X have a useful extra coverage, S∖P and S∖Q respectively. Thus if one of these groups has just one survivor of the appropriate coverage, that hue has a true arm with the corresponding physical tangent direction.

Continue with [ranks 0,4](five-six-edges-4-cycle-detached.md) and [ranks 1,2 or a high primary](five-six-edges-5-cycle-high.md).