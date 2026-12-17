# An unmatched double-private primary cannot face two five-cycle flanks

Working mathematical manuscript. Hand proof; not peer reviewed. Use the [prepared setting and primary lists](neither-five-1-primaries.md); as there, the high component has no four–five edge. Labels at a center are **matched** if the active graph contains two disjoint edges; we call the center matched in this case. We use the first two sections of [the five-ray fan](neither-five-3-contact-fan.md). Those sections need just the terminal rules and active five-cycle at the individual center, not any hypothesis on its primaries.

## 1. Entry

Suppose a unit edge of different five-lists has a low primary containing **both** private letters, and one endpoint Y is unmatched. Then in the graph component of this edge using only passage-free different five–five edges there is a matched endpoint whose active graph is not a five-cycle.

Indeed both ends have a low switch at the primary by [the list table, §2](neither-five-1-primaries.md). In particular neither private passage occurs: a passage would force both primaries to miss its passing label by transverse incidence. Apply [the deficiency argument, §§1–3](neither-five-2-deficiency.md) at Y. Its switched pair has no disjoint active mate. After relabeling, rotation and possibly reflection the positions are

              Y=0,   (X,D,T,Z,M,V)=(e_(60j)) for j=0,…,5,
              S(Y)=ad+R,   S(D)=adk,   |R|=3,
              S(X)=dk+R,   S(T)=ak+R.

Here D is the primary, X,T are the two flanks (one the other given endpoint), and e indexes directions in degrees. Both flanks are matched by the cited §3, and both edges to Y are passage-free by the same low-primary test. Suppose for contradiction both X and T have an active five-cycle.

Write uⱼ=e_(60j+t) for generic small offsets t and yⱼ,xⱼ,tⱼ for the translated lists at Y,X,T respectively. From the deficiency table, on negative offsets

              y₀ contains d and lacks k,     y₂ contains a and lacks k,
              x₂=dk,                         t₀=ak.

Here y₀,y₂ are nonsenders and must be pairs since X,T have at most two labels in punctured neighborhoods by [the fan, §1](neither-five-3-contact-fan.md). Their second labels are in R by the omissions at X,T. They must be the same fixed label r∈R: two different choices across the positions, even at different offsets, activate disjoint pairs at Y. Write R=rsg. Thus **ad,dr,ar** are active at Y, and y₀=dr, y₂=ar on this whole generic side.

## 2. The two returns

On negative offsets consider the two columns of translates of unit triangles:
                   
              u₀,  T+u₀,  Z+u₀;
              u₂,  X+u₂,  V+u₂.

In each row the lists are pairwise disjoint, by the transverse motion on generic offsets. The first two lists in the first row are dr,ak and in the second row ar,dk. Hence each last point uses only s,g. We need no orders or exact lists at Z,V.

Both last points approach Y. The Z return is strictly outside the unit disk of X by external tangency; the V return lies strictly inside for small negative offsets since its tangent bearing at Y is 30°. Each of s,g has a true arm at X comparing strictly to Y, because it has two distinct nonantipodal true contact directions by the fan. By [nonstraddling, §1](equal-four-1-contacts.md), all points of that hue near Y are confined to one closed side of Γ_X. The two returns therefore use different fixed letters, say s from Z and g from V. Both are actual arms at Y by closure.

The s arm at Y has tangent bearing 270°, strictly away from T of bearing 120°. The g arm off Y is strictly farther than one from T since V=−T. Consequently both F_s and F_g near T are confined to the exterior of Γ_Y, boundary allowed. Each has a true arm at T with a strict comparison to Y by the fan; that comparison is necessarily outward. Thus F_s and F_g near Y are likewise confined to the exterior of Γ_T.

## 3. A forced singleton and the missing semicircle

On the short negative-offset return X+u₃ to Y, the direction at Y is 90°, strictly toward T. Neither s nor g can occur. Only a,d,r remain near Y. No pair among them can occur at a nearby low point because all three pairs are active at Y, by [the prepared triple rule](prepared-triple-rule.md). Hence a singleton is forced, necessarily a against X. This gives a true a direction 90° at Y, confining F_a near T to the closed unit disk of Y.

At T the actual ar arm via u₂ has tangent direction 30°, perpendicular to the line TY. The two *other* true contacts incident to a and r in the five-ray fan have opposite strict signs toward Y. To see this even if the angular supports overlap, 30° belongs to the two arcs of limiting directions for a and r in [the fan, §1](neither-five-3-contact-fan.md); they are consecutive since ar is robust at T by the arm. The other contact of each lies strictly beyond this common direction on the corresponding side, by the cyclic order and separation of nonconsecutive labels. Its distance in angle from 30° is strictly less than 180° since the arc of each label has that length bound. Thus a has the positive sign by its disk constraint and r has a strict negative sign. No true contact of r can point strictly toward Y, or the two arms would straddle its r witness Y.

We have proved that none of r,s,g can occur in a chosen fan contact at T pointing strictly toward Y. A contact there would have to use a,k. But ak is active at T by t₀=ak, so cannot be robust there. Therefore no one of the five chosen directions lies in the open semicircle toward Y. This contradicts the strict bound below 180° on their consecutive gaps.

The argument rules out the simultaneous cycle assumption on the two flanks. It does not assert that the original matched flank in a prescribed ordering is the noncycle.