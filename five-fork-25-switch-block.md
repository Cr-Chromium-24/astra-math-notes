# No exchange between the two strict hub axes at an interior phase

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [Part 9](five-fork-9-open-span.md) and the [interior exclusion](five-fork-24-away-tie.md) in the same sample and component. The exact fork at Y=0 activates pi,pj,de, missing k. Write P for the shortest closed arc of full p directions and I for the open span of the chosen perpendiculars at de activations. Consider the six positions
                   
                 R,U,L,Z,M,V = e_(60r),    r=0,…,5,
                   
after rotation to a phase with 90° in I. Suppose P lies strictly inside (30°,150°). Use generic simultaneous small offsets t with locally constant lists; sending means carrying k. The two lifts of each of the axes through U and L have just two generic choices of status: sending or a hub edge (pi or pj). Call a common limit of the two statuses a switch.

**Theorem.** On an open interval of phases satisfying these two strict conditions the statuses at U,L,M,V are constant on generic offsets. In particular none of the four positions can be high and retain k in this interval. The assertion allows changes of leaf on a hub arc and does not yet assert constant status at R,Z.

## 1. One exchange requires a block of highs

The conditions persist under sufficiently small rotations. By [Part 2](five-fork-2-triples.md) and [Part 1](five-fork-1-projection.md) the generic choices are as stated, since each de arc needs a perpendicular in P. At R,Z the choices are sending or de, since p is absent. Both R and Z are low by Part 24.

Each adjacent pair U,L or M,V has opposite statuses by [generic disjointness](five-fork-4-repeated.md), so a switch at one member gives a switch at both. They cannot both be low since low switches there would have overlapping switched pairs, contrary to the [adjacent low-switch test](unequal-five-1-axial.md). Let H be a high member. Its neighbor D among R,Z must be a switch: a k passage or a de passage there would contradict the transverse witness H retaining k and at least one of d,e. So D has low list kde.

The other member of the adjacent pair containing H must also be high. Indeed if H has order five then its list differs from Y since it has k. Apply [Part 12](five-fork-12-every-edge.md) with D the low primary. If H is full and the other member B is low, it has list kp and one leaf, say kpi. At H one then obtains all four activations kd,ke,kp,ki. To check this, on Γ_H near D each punctured side has exactly k and one of d,e since their actual sectors at Y give opposite assignments across Γ_Y. Or simply omit d and e in turn cofinally against their transverse witness Y: the remaining two letters are compulsory against H. The latter argument also works for p,i near B. But k would have active degree four at order six, contrary to the [robust degree rule](nonfull-edge-preparation.md). Thus both members really are high.

It follows that **both** R,Z are switches. Sending at R forces U,V to have hub edges and L,M to send. Sending at Z reverses the four statuses. Thus the other adjacent pair switches too, and the same argument makes its two members high as well.

## 2. Choosing opposite sides of the exchange

If such a switch exists, in the same open interval we can choose one with U,V having hub edges on a whole generic side and L,M having hub edges cofinally on the other.

Indeed start with a generic sending sample at R. Extend the open interval on which U generically has a hub edge toward a nearby sending sample at Z up to its first end, using the interior of the relative closure of that hub status. Within the extended interval there can be no switch at V since by §1 it would give one at U. Hence V has a hub edge throughout as well. At the end both R and Z switch by §1; the cofinal sending samples at Z are necessarily on the other side. This choice does not need isolated switches.

Rotate the coordinates anew to that end. At each of the four bearings
                   
                         30°, 150°, 210°, 330°
                   
there is now **at most one** leaf among the full limiting directions at Y. For example on the U,M axis the full p directions project positively toward U. A leaf on a hub activation at U must therefore project negatively to the approaching radius, as must a leaf at M after reversing its lift. These tests occur cofinally at offsets of opposite signs, so each tangent to U is excluded for at least one leaf by fixing a cofinal choice on the appropriate side. The L,V axis works the same way. At each of these four bearings p is absent by strictness, and at most one of d,e is possible by their strict opposite projections on a fixed de activation. No label among d,e or among the leaves can have opposite full directions by Part 1.

## 3. The four arms

Both d,e have true directions projecting strictly positively toward each of U,L: use their genuine sectors just beyond the ends of P. Thus on Γ_M near Y neither of the two punctured arms can supply a true direction of a d or e retained at U. Indeed every point of that circle off Y is strictly farther than one from U by external tangency, contradicting [nonstraddling](equal-four-1-contacts.md). The analogous statement holds for Γ_V and L.

If M retained both leaves, on Γ_M near Y each of the two arms would have to carry a member of d,e since a singleton leaf would face M. By §2 the two choices are compulsory and different. This contradicts the preceding paragraph since U retains at least one of d,e. Thus M misses a leaf and retains both d,e. Consequently **each leaf has an actual arm on Γ_M through Y**, one in each of the tangent directions 150°,330°, by the same argument with the groups exchanged.

Likewise V misses a leaf, so there are true leaf arms at Y on Γ_V of tangents 30°,210°. The leaf of tangent 30° points strictly toward U. Its arm on Γ_M is strictly exterior to U off Y, so U misses this leaf by nonstraddling. Hence U retains both d,e. But on the arm of Γ_M carrying the leaf retained by M, one member of d,e must accompany it. This is impossible by the first paragraph. The exchange is excluded.

Finally any high among U,L,M,V retaining k would be a switch. If its own generic status were only sending, the adjacent member of its pair would carry p throughout, forcing it to miss p. But then its own k passage on Γ_Y would be a private passage on an edge of different five-lists, impossible by Part 12. If its own status were only a hub edge, the other member would carry k throughout, impossible as well. This gives the stated consequence.
