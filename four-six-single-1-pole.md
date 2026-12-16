# 1. The other pole and the far end

Part of [Passage at a low single primary](four-six-single-passage.md). Work throughout in the fixed sample of [A full common neighbor](four-six-full-primary.md), including the [Part 17 order clarification](one-active-aa-17a-orders.md) and [double-outsider marker correction](one-active-bb-6-markers.md). No passage is assumed at the start.

## 1. Frame

Use the [local conventions and primary tests, §§1–2](dual-four-six-1-rules.md). Write S(Z) for the list of closed supports at Z, Γ_Z for its unit circle. At Z a pair is active if some open arc of Γ_Z has exactly this pair, and robust if there are nondegenerate compact common continua arbitrarily near Z. Write H_Z for its active graph. We recall the local facts used here.

* At a full vertex the active degree is at most three: every active endpoint needs two robust neighbors and active pairs are locally nonrobust. The corresponding active bound at a four-site is one, and we have no dual four-site adjacent to a full one. In the component there are no five-sites or full–four–four unit triangles. At every four–full edge at least one common unit neighbor is full by the cited full-primary theorem.
* A low common neighbor of two full centers making a unit triangle with it has an exact triple; all three pairs occur cofinally on each circle. It is a robust triple, meaning all three pairs are robust. The unit circle of a robust triple is covered by the complementary letters. At a low position on a full rim, two different cofinal pairs give a robust triple by the [shift rule, §3](full-six-edges-1-rules.md), as does a triple interval accumulating there. Two adjacent low triples on a full rim cannot share two letters.
* Use generic offsets for all indicated moving slots, so lists are locally constant, avoiding any specified finite exceptions. This is dense open. Cofinal means occurring at such offsets arbitrarily near a specified limit, usually zero. Shorten to cofinal possibilities; a compulsory membership extends by closure. A pair occurring together cofinally is robust at the limiting site. A maximal open interval carrying specified labels may be taken as a component of the interior of their closed carrier; at an interior end some different generic choice is cofinal. No local discreteness is assumed.
* Generic neighbors in a row and corresponding slots in two unit-translated rows have disjoint lists by transverse chords. Generic slots on a full rim have size two or three. At a four-site with full neighbor every generic slot with only central letters (letters of the four-site) is an active pair. Opposite generic slots on a full rim have union of size at most four: their letters are excluded in opposite open punctured tangent sectors at the center. If only two letters are left and form an active pair there, the sectors are pure and opposite by local nonrobustness, robust connectedness and witnesses. A true arm is connected through its site. A strict comparison toward or away from a unit witness by an arm confines the entire nearby support at that witness to the corresponding closed side of the first site's unit circle, by nonstraddling. A hue passing through a point on a circle (present throughout an open arc containing the point) forbids any transverse unit witness there.

Take a four–full edge YX with one low single primary U. Write e_s for the unit vector at s degrees, and normalize to

       Y=0,   X=e₀,    U=e₆₀,    V=e₃₀₀,
       A=X+U,   B=X+V,   C=2X,
       S(Y)=P∪Q,    S(U)=K=kP,    L=mQ.

Here P,Q are disjoint pairs, k,m the two other labels, and juxtaposition denotes union. By the primary tests P is the sole active pair at Y; V is full by the full-primary theorem. The triple K at U is robust; P occurs cofinally near U on Γ_Y, and both pairs joining k to P occur cofinally there on Γ_X. There is no robust L triple within distance strictly between zero and two from U by [AA1 §2](one-active-aa-1-partners.md): use its proof for U alone, which only needs these single-primary incidences, full X and P sole at Y.

Use xⱼ=X+e_{60j+t}, likewise yⱼ,vⱼ,aⱼ,bⱼ,cⱼ,uⱼ for their respective centers, writing slots also for lists. At t=0 the x slots in order are C,A,U,Y,V,B. In particular X,V have common neighbors Y,B; X,B have common neighbors C,V; X,A have common neighbors U,C.

Assume for contradiction that k does **not** pass through U on Γ_X.

## 2. Forced links and a row

Then x₂=P cofinally. Hence all K pairs are active at X. At x₂=P both x₃ and v₂ near Y must be Q by disjointness. In particular Q is active at X and V. Each Q letter must be omitted individually cofinally in x₃ against V. Each omission requires an exact mixed pair, one letter of P and one of Q, since P is locally nonrobust at Y. By active degree at X, each K letter has only one spare link. Thus we may write

       P=ph,   Q=qg,    pq and hg cofinal at x₃.

The notation may be interchanged preserving this matching. In particular neither P letter activates with m at X. If k activates with q at X, **no** m link is active there: the only remaining candidate mg would leave k,p both isolated after deleting m,g from the robust graph, with also the other two vertices present, against the [two-sector rule](active-pair-deletion.md). The same holds with the Q letters exchanged.

At any x₂=P, v₁ near X avoids Q by v₂ and all K pairs by nonrobustness at X, so v₁=mz with z∈K. Then x₁ excludes m by its column and P by adjacency. If z=k it excludes k directly; otherwise y₁ near U must use k, since its alternative P meets z. Thus x₁=Q as well. Now x₀,x₄ avoid Q and have size exactly two by their opposite slots. Each is a K pair or km. But km opposite Q leaves P in the tangent sectors at X, pure and opposite. Choosing a line transverse to Γ_U at X, we obtain true arms of the P letters with opposite strict projections toward U. This confines their supports near U to opposite closed sides of Γ_X. They nevertheless occur together cofinally on Γ_Y there, impossible by transversality. In summary,

       x₂=P  ⇒  x₁=x₃=v₂=Q,   v₁=mz (z∈K),   x₀,x₄ K pairs.       (1)

## 3. B is four and lacks m

If B is low its triple activates at X,V. The only triangles of H_X are among K,L and, up to the matching exchange, kpq. K is impossible by (1) because x₄ supplies a robust K pair at V. For kpq the link kq precludes all m links at X. Yet at x₃=hg the slot x₄ lies in kpqm and avoids every kpq pair by local nonrobustness at V. It would be an exact pair with m, impossible.

For L use the [antipodal complementary pulse, §2](equal-six-triangle-1-reflections.md), with center X, antipodes U,B and second circle Γ_V through B. The first two traces have all three pairs cofinal; no triple interval occurs in either by opposite union. On Γ_V near B it suffices that the generic slots contain at least two L letters, which holds against V. Indeed in that proof at each simultaneous transverse comparison the first trace excludes two L letters at the L-covered point w. The second trace must exclude the very same two and no third, giving exactly the pair equality used in the proof. No full triangle hypothesis is needed.

Nor is B full. The slots x₂,v₂,b₂ would partition the six labels into pairs since X,V,B are then mutually unit and full. The first two avoid m, giving m passage at X on Γ_B against V. Thus B is four.

If m belongs to S(B), omit any λ∈Q in v₂ against X. Then v₂=iν with i∈P and Q=λν, forcing x₂=K−i. Hence b₂ lies in mλ. If λ belongs to B, this requires the activation mλ there. Likewise (1) would require mk active at B if k were retained. At least one of k,q,g must occur at B by size, and at most one by uniqueness of the activation. Thus S(B)=Pmr for r among these three, with mr active. At (1), v₀ near B avoids m by v₁ and avoids the K pair x₀, so r∈Q and v₀=ir with i∈P omitted by x₀. Then x₀ opposite x₃ leaves just im in tangent sectors at X. This is a mixed pair for the division mr versus P at B. The [mixed binary test, §1](one-active-bb-1-shoulders.md) applied to BX forces im active at X, impossible. Thus m is absent at B.

## 4. If C were full

C is low or full by XBC. For this section suppose C full. The site A cannot be full, since x₃,a₃,c₃ would partition the labels into pairs, the first two near Y,U avoiding m. This would give m through X on Γ_C against V. Nor can A be low: it carries Q by (1) and its triple would activate at X by X,C. No K letter has two free links, and a robust L there is impossible by §1. So A is four and U is either a single or a double relative to AX.

Whenever c₃ near X omits m, it is jλ with j∈K, Q=λν, since Q and all K pairs are locally nonrobust at X. The disjoint x₃ must be iν for i∈P distinct from j. Thus j=k: otherwise jλ is the other activated matching edge at X, incompatible with robustness there. The slot a₃ near U is then confined to the one remaining P letter by these two columns.

If U is single for AX, we have S(A)=(K−d)Q for d∈K by (1), with K−d active. Since x₂=K−d occurs cofinally, (1) applies also to this edge reflected in XU (interchanging Y,A and V,C), giving x₃=Q whenever x₂=K−d. Thus d=k: for d∈P the mixed pair in x₃ containing d forces x₂=K−d instead. But now taking c₃ omitting m against V gives a singleton central letter at a₃ as above, impossible.

For a double, S(A)=dL with d∈K. Use the following part of [AA17 §4](one-active-aa-17-high-antipode.md). The sole active pair R at A must contain d. Otherwise, if L=Rℓ and x₂ contains d, c₂ near A uses only L and must use ℓ by local nonrobustness of R. If x₂ lacks d it takes both outsiders to A, forcing a₂=R and c₂=dℓ. Thus ℓ would pass through A on Γ_C against X. With d∈R, c₂ now always uses only L, by the same two alternatives. A triple arc there is forbidden by §1. Hence all three L pairs occur cofinally by the transverse full witness X. In particular, taking c₂=mν forces c₃=kλ by the preceding calculation, for **both** choices of λ in Q. Thus

       H_C contains all L pairs and both k-to-Q pairs,
       c₃=kλ, x₃=iν cofinally for each λ (Q=λν, i∈P).             (2)

## 5. The list at B and conclusion about C

Since B lacks m, suppose first that S(B)=Kλ for Q=λν. At (1), x₅ avoids both K pairs x₀,x₄, so these coincide and x₅ takes their omitted letter together with λ. The same holds for v₀ since it avoids x₀ and m. In particular z from v₁ is not the omitted letter; name K=azw so that

       x₀=x₄=zw,    x₅=v₀=aλ.

The slot b₂ lies in mk and requires m, since k alone cannot form a central pair at B. Its neighbors b₁,b₃ avoid m and both avoid Q by their x columns. Thus both are the sole active pair of B, necessarily aw since b₁ also avoids z by v₁. Therefore C contains K via x₀ and b₁. A low C would be a primary at BX without outsiders, impossible, so C is full.

Now c₄ near B avoids x₄ and must be aλ. By (2) each Q letter is already saturated at C, forcing a=k. Thus kλ is active at X, precluding all m links there. Omit k cofinally in c₄ against X. This slot cannot be P (the cofinal x₀=P makes P robust at C), or either P letter with λ by saturation. So it is Pλ. Then x₄ must use at least two members of kmν and at most two, since the same column leaves b₄ nonempty. No pair of kmν is active at X, a contradiction.

We have shown S(B)=(K−d)Q for some d∈K. If C were full, (2) would now force d=k. Indeed for d∈P at c₃=kλ the adjacent c₄ near B would have to use the other P letter with ν, impossible by saturation. Thus S(B)=PQ in the full-C case. But in (2), b₃ near V avoids both x₃ and c₃, leaving m and a single P letter, so it must use m. Now b₂ avoids m and the two slots x₂,v₂. These disjoint slots each need at least two labels, and x₂=K−i contains k. This leaves b₂ at most one central letter and neither outsider, impossible.

Consequently **C is low and S(B)=(K−d)Q**. Continue with [Part 2](four-six-single-2-returns.md).