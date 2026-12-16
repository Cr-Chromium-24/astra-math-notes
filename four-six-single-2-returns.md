# 2. Two equal low triples

Continue [Part 1](four-six-single-1-pole.md). We are working under k nonpassage with Y a four-site, X,V full, U low of list K=kP, B four of list (K−d)Q, and C low. Recall P=ph, Q=qg, L=mQ. At X the active graph contains the K clique, Q and the two matching links pq,hg cofinal at x₃. In particular the two letters in P have no more active partners. All three K pairs are cofinal at x₂.

## 1. No m passage at X on Γ_V

Suppose there is such passage. Then m is absent from Γ_X off the diameter through V,A. At every sufficiently small **nonzero** offset all six x positions are low, even without genericity: otherwise one is four and its edge with X requires an adjacent full position, impossible by m absence.

Also P occurs as x₀ cofinally. Indeed take y₀ at X omitting m against V; it must carry k since P is locally nonrobust at X. Thus y₁=P, so x₁ avoids P and also m by the supposed passage. If x₂ uses k, this forces x₁=Q; otherwise x₂=P with the same consequence by (1) of Part 1. Now x₀ avoids k,m,Q and is P.

Consequently C carries P but lacks m. It is a low primary for BX and must be single, since m is one of the two outsiders to B. Thus it carries the other outsider d.

### C not K

Then S(C)=diλ with P=di and Q=λν, and iλ is the active pair at B. The link dλ is active at X by the single-primary test. Thus iν is the other mixed link in the matching at X. Take b₁=iλ near C by that same primary test. At x₁ the slot uses at most one K letter by adjacency to x₂. Avoiding iλ and m, it must be kν, since dν cannot be active at X. Thus kν too is active at X. In the same column v₁=md near X.

All edges between G=ikλ and J=dν are therefore active at X. In a sufficiently small ball about X, any connected set missing m stays entirely in one group, by local nonrobustness of all cross pairs, connectedness of each robust graph, and closedness. This implies that no two opposite generic slots on Γ_X in the punctured window can have union covering J. Indeed take genuine m points z approaching V. Their unit circles cross this small ball on connected arcs missing m; these meet a fixed md-only neighborhood as just obtained on Γ_V, so they are in J. Each such arc crosses any fixed line through X transverse to Γ_V there near X for sufficiently close z. The intersections approach X but are not X, since X carries m. Thus opposite punctured tangent sectors at X cannot exclude J. This is the group argument of [AA19 §2](one-active-aa-19-single-gates.md).

Now take x₂ containing d. Its opposite x₅ lacks ν and must be ik: iλ is locally nonrobust at B and kλ is inactive at X. Thus x₀=dλ, so x₃ likewise lacks ν. It also avoids d, leaving only iλ, not active at X. Contradiction.

### C of list K

By the primary tests B has sole active pair K−d. Rotate the slots in [AA19 §§2–5](one-active-aa-19-single-gates.md) by setting

       new xⱼ = old xⱼ₊₄,    positions V,B,C,A,U,Y.

Here are the precise inputs to that argument. The actual new position 0 is full V, with m passing through X on Γ_V. All punctured positions are low, with m absent. The two new shoulders B,Y have respective four-lists (K−d)Q, (K−k)Q and the indicated K pairs active there. Each shoulder must omit each Q letter separately on Γ_X against V, giving both mixed links cofinally with distinct Q partners by the active degree at X. The new primary positions C,U have list K, each single relative to its shoulder and X. In particular the cofinal active pair required at the first primary on its shoulder circle in §2 is b₁=K−d. The new central slot at position 3 near A uses at most one K by its neighbors and at least one Q by m absence. This is all that is required there; A itself need not be four.

Thus the unequal-omission group argument of §2 applies unchanged and gives d=k. Sections 3–4 use precisely the same odd-slot menus (Q or one K with some Q), the low punctured positions, the two K primary positions and the transverse m witness V in the rotated frame for nonzero parameters. They give the simultaneous fixed mixed state on a side with both shoulders mixed together, and the gate alternative with at most one mixed shoulder per shortened side otherwise. By §5 the need for two different mixed choices per shoulder forces the simultaneous fixed choices on both sides, giving at most two omissions at U. Here we already have all three omissions at U by k nonpassage. No use is made of AA19's initial order reduction or of its route to the m through-arc.

This proves **m does not pass through X on Γ_V**.

## 2. Omitting m in v₁

Take such a cofinal omission. Then v₁=iλ, i∈K, Q=λν by local nonrobustness of the K pairs and Q at X. The adjacent v₂ near Y omits λ, so it is jν with j∈P. Thus x₂=K−j and x₁ lies in jmν.

If i=k then y₁=P, so x₁=mν. Otherwise i is the P letter other than j, and iλ cannot be active at X by v₁. The matching at X forces jλ, iν active there, so jν is inactive. Consequently x₁ uses m in either case; in the latter case it is mν or jmν. A triple jmν requires d=k: the disjoint b₁ in that column has only k available, which must then be outside B.

In particular A carries m as well as Q by (1) of Part 1. It is not low, since otherwise Q and the variation to mν would make a robust L there, impossible by Part 1 §1. It cannot be four since the primaries U,C of AX are both low. Thus **A is full**.

## 3. The list of C

All three pairs of C activate at both X and A. Its triple contains a K pair by (1) of Part 1. The only possibility other than K is, up to the matching exchange, kpq. Indeed a P letter can add only its matched Q partner outside K.

Suppose C has list kpq. Then H_X comprises the two triple cliques K,kpq and the two edges hg,qg: the remaining degrees and Part 1 §2's exclusion of m links give this directly. The slot a₄ near X omits m cofinally, since §2 gives transverse m witnesses of X near A on Γ_X. It must then be a K-to-Q pair not active at X but active at A. Since k,p are saturated in the two cliques at A and hg is active at X, it must be hq. Now H_A contains the four-clique on phkq.

Hence every x₁ near A contains g. A pair there must be hg or qg by H_X and local nonrobustness of the four-clique at A; a triple avoiding g is impossible for the same reason. Thus g passes through A on Γ_X, excluding g from Γ_A off the XA diameter. But then a₄ is always hq or hqm: among exact pairs, only hq in H_A outside H_X is possible without g, and a triple must contain m and a K-to-q nonactive pair at X, again hq. This gives passage of h at X on Γ_A against U. The argument is a local four-clique comparison as in [full-six edges, Part 2 §1](full-six-edges-2-overlap.md); no high-neighbor assumption from that theorem is used.

So C has list K. It is single at BX, giving K−d active at B. If d∈P, both Q letters must separately be omitted in x₅ near B against full V. This requires a bijection between K−d and Q in the mixed links at X, since K−d is locally nonrobust at B and each K letter has only one free link at X. In particular k links to Q; hence there are no m links at X by Part 1 §2. This contradicts §2 above: for d∈P the cofinal x₁ with m had to be an exact pair. Thus d=k.

We are left with

       X,A,V full;    U,C of list K;    Y,B of list PQ with P active.

The three K pairs occur cofinally near each of U,C on both Γ_X and Γ_A. Continue with [Part 3](four-six-single-3-gates.md).