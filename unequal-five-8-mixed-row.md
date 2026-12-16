# A transverse group test and the mixed row

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 6](unequal-five-6-synchronization.md), with W₃=Z high. The ordinary row means W₁=U, W₂, W₄, W₅=V. Here we consider the mixed case in which some but not all of these four positions are high. By Part 6, U,V are high with list C+k, and Z has list C+h. Reflect so that W₂ is low.

## 1. A transverse group test

We first prove a rule needing only the basic passage hypotheses and U,V high. The active graph at Y **does not contain two different perfect matchings of C**. Suppose it does. Their union is a four-cycle, with only one complementary pair of cross pairs left, say A and D, D=C∖A. Write R₁,R₅ for the h-free return families on Γ_U,Γ_V near Y as in [Part 7 §1](unequal-five-7-four-returns.md). The claims concerning just these two families there need only U,V high: they are nonempty, their members are cross pairs robust at Y, and no complementary choice across the families is possible, by translating the return from U or V to X. Consequently both families consist of the same single pair, say A.

Near Y every list missing h lies wholly in A or wholly in D by robust connectedness and local absence of all four active edges. At points arbitrarily close to Y with list contained in D there must be witnesses in **open h**. Otherwise remove the old D opens on a small closed patch and transfer them to h inside it. Choose the patch as in [simultaneous preparation, §2](nonfull-edge-preparation.md) with boundary avoiding H₄ by [the boundary cuts](high-link-cuts.md). Every gain of h was at a point missing old h in the closed D union. Hence it had a whole neighborhood using only D, in the larger region of assumed clearance. Even a closed h witness for this gain is impossible: it would be old by diameter, so approximate by open h witnesses and translate the gained point by the same displacements within the D-only region. Thus no link is gained, the opens are disjoint of dense union and proper, and the patch loses order five throughout since gains on the cut are at D-only lists. This is a forbidden rank-five move.

Take these open h witnesses converging to Z by uniqueness. Their unit circles miss h. Each short arc near Y which meets a D-only point must stay in D by connectedness. But it meets Γ_U transversely near Y, and a D-only intersection persists as a D-only neighborhood. This gives an h-free generic return there other than A, impossible.

## 2. Consequences for the mixed row

The low W₂ has exact list k+P with P and Q=C∖P active at Y. On Γ_Z near W₂ the k label cannot pass through against the transverse witness U, so P activates at Z. Thus y₃ cannot contain P on sufficiently close generic offsets. Further, W₂ is a robust triple by its P witnesses Y,U. On Γ_(W₂) near U the complementary coverage reduces to Q since U lacks h. The point W₂+u₀ there avoids y₀ by its column. Thus y₀ cannot contain Q.

The graph at Y must have an additional active cross pair. For y₀ nonsending cofinally (k cannot pass through X against U), the nonsenders y₀,y₃ each contain two or more of C, since Z lacks k. Their union misses at least one member of C by the opposite bound. Without any additional active pair, y₀ would have to contain P and y₃ contain Q: among triples this also follows since y₀ lacks the full Q and y₃ lacks the full P. This would fill their union.

Write P={a,d}, Q={r,g}, naming that cross pair ar. By the degree bound and §1, the only active pairs at Y are

                           ad, ar, rg.

On every close generic offset y₃ contains r: a pair must be rg or ar and a triple not containing P must include Q. Hence r passes through Z on Γ_Y. In particular **W₄ cannot be high**, since it would supply a transverse r witness. Write its list as k+R. By [Part 1 §3](unequal-five-1-axial.md) both R and its complement activate at Y, so R=P or Q. The r passage excludes Q, proving

                          S(W₂)=S(W₄)=k+a+d.

In particular k passes through W₂ on Γ_U and W₄ on Γ_V by Part 6.

## 3. Additional contact data

At Z the pair gh is active as well. For completeness, the low switch k+P at W₂ on Γ_Z cannot have k through against U, and the P letters cannot pass through against Y. Thus both statuses occur cofinally. At a generic nonsending slot there the neighboring Y slot on Γ_Z must avoid P and cannot carry r since r passes at Z on Γ_Y: a fixed bracketing pair excludes r along Γ_Z near Y. (The exact point Y itself is not used.) Hence both g and h are compulsory against Z. This proves the activation without requiring a separate matching lemma for Z.

The pair rg is nonrobust at X. Indeed Γ_(W₂) near U and Γ_(W₄) near V are each covered by rg. These arcs are transverse to Γ_X at U,V respectively. Every sufficiently close common rg continuum near X would therefore lie on two circles centered respectively near the distinct U,V, impossible by the [projection argument](equal-four-1-contacts.md).

Set G=R₁∪R₅. Its possible members are ag,dr,dg by §2. We claim

              G={ag},     G={dg},     or     G={dr,dg}.

Indeed ag,dg cannot both occur as their complements would activate dr,ar at X, leaving the activated r unable to get two robust neighbors there since rg is nonrobust. The complementary pairs ag,dr cannot occur across the two families. If both occur within one family, the other family would have to contribute dg, already impossible with ag. It remains to exclude G={dr}. Recall that the robust neighbors of h at Z belong to C, and there are at least two since its component there is a singleton by [Part 2](unequal-five-2-detached.md); use [the interface argument of Part 7 §2](unequal-five-7-four-returns.md). No such neighbor is g by activation gh. Nor can any letter common to all members of G be such a neighbor, by projecting the robust common continua onto Γ_U and Γ_V as in Part 7 §2. Thus G={dr} leaves only a, impossible.

More precisely the h neighbors at Z are d,r in the first case and a,r in the other two. In the third case each R₁,R₅ is a singleton: at its own ordinary high center both k links to P are active by Part 1 §3, so dr and dg cannot both be active there.

This leaves a mixed row with two identical low lists. It does not establish existence or impossibility of any of the three displayed families.
