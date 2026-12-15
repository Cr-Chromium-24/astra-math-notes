# 1. Reflections force the triangular tessellation

Part of [the full-six triangle argument](equal-six-triangle.md). At any vertex P of the cluster the active graph H_P has maximum degree three: each active pair is nonrobust by the two-label ball test, and its endpoints have robust degree at least two by condition 2. Use the [basic contact tools, §1](equal-four-1-contacts.md).

## 1. Rows

Normalize a chosen triangle as A=0, B=e₀, C=e₆₀. Its adjacent faces have third vertices
                   
                  A′=B+C,    B′=C−B,    C′=B−C.

Any of these vertices not full is low by condition 1. Write A,B,C also for the three vertex classes in the triangular lattice, with a step by e_{60j} advancing the class cyclically when j is even and reversing when j is odd. Thus each primed vertex is in the class of its unprimed counterpart. For generic t and uⱼ=e_{t+60j}, j modulo six, the translated support lists at A+uⱼ,B+uⱼ,C+uⱼ are pairwise disjoint, by the transverse unit comparison. Each has size at least two against its own full center; hence they partition the six labels into pairs. The same is true on any finite set of faces of the cluster. Adjacent faces agree on two rows, so agree on the third as well. Thus the pair words and their active graphs are identical within each class, in the sense that any comparison along a finite chain holds at all simultaneous generic parameters. This gives well-defined graphs H_A,H_B,H_C, since any active interval can be sampled generically on that chain. We use t close to 0, allowing approach from either side. Two adjacent slots in a row also have disjoint lists.

A slot of row R aimed at a full vertex S of the cluster at t=0 uses pairs in H_R∖H_S for all sufficiently close generic t: otherwise an active pair at S would be robust there by cofinal pair intervals. No hue can occur on every sufficiently close generic parameter there. It would have a through-arc on Γ_R against the third vertex of an incident high triangle. The same tests hold for any copy of this slot in its row class. We only invoke this observation for actual edges of high triangles.

If A′ is low then its list T_A has exactly three labels. On both Γ_B and Γ_C each of the three pairs from T_A occurs arbitrarily close to A′, since no hue can go through against the other full center. In particular H_B and H_C contain the whole triangle on T_A. The analogous statements hold at the other low reflections.

Here is the table of limiting targets. Write E for the remaining extensions of positions; the subscripts of slots are the column numbers.

```
              0   1   2   3   4   5
         A    B   C   B′  E   E   C′
         B    E   A′  C   A   C′  E
         C    A′  E   E   B′  A   B
```

## 2. Antipodal complementary pulses

The following local obstruction will be used several times. Put a=−b with |b|=1 and center O=0 full. On Γ_O near a suppose generic lists are pairs of a triple T with all three pairs cofinal. Near b suppose the analogous property for the complementary triple W. Suppose further that at b there is a second transverse unit circle Γ_r carrying generically W-pairs near b. These conditions are impossible. The limiting lists at a,b themselves need not be triples, and only the indicated central trace needs all three pairs at b.

The graph H_O contains the triangle T, so no robust edge internal to T occurs throughout some fixed neighborhood of O. For every c supporting all of T, Γ_c there is W-covered. Otherwise a T-only list has edgeless robust graph, hence is a singleton, impossible against c. There are points cₙ≠a approaching a on Γ_O with all of T, since otherwise the closures of the three generic pair patterns on a short punctured arc are disjoint, making the pattern constant on either side and leaving at most two choices. Of course a itself supports T as well.

For c∈Γ_O near a and t∈Γ_O near b define w=t+c, and let L_c(t) be the intersection of Γ_w and Γ_r near b. This last branch is smooth by transversality at b. For c=a or c=cₙ, the point w belongs to Γ_c near O and is W-covered. Whenever the two input traces at t and L_c(t) are on their generic arcs and the unit incidences from w are transverse, the two W-pairs must coincide: each excludes both of its labels at w.

We check the differential assertions on any sufficiently small compact subinterval of the t arc on one side of b, away from b. At c=a the first incidence is transverse for t≠b, since c=a is then not parallel to t. The second is transverse by the fixed choice of Γ_r. All derivatives here are angular derivatives. Differentiating |L_c(t)−w|²=1 shows that the derivative of L_a in t is nonzero: otherwise L_a(t)−w would be parallel to t and, by proximity, equal to t. This would require a+2t∈Γ_r. Along Γ_O at t=b the latter equation has a simple root by transversality of Γ_O and Γ_r, so this is impossible on the punctured interval. The derivative in c at a is likewise nonzero: otherwise L_a(t)−w would be parallel to a and hence equal to −a; then L_a(t)=t lies in Γ_r, impossible away from b. Thus on a slightly enlarged compact interval on this side the maps
                   
                        Gₙ=L_a⁻¹∘L_{cₙ}
                   
are defined for large n, are local diffeomorphisms and converge uniformly to the identity. In angular coordinates Gₙ(t)−t has one strict sign throughout the chosen compact interval by the nonzero c derivative there. This argument does not need a nondegenerate map at b.

The pair pattern of t agrees with that of Gₙ(t) on a dense open set, applying the comparison twice at the common image L_{cₙ}(t)=L_a(Gₙ(t)) and using the local diffeomorphism property. The transversality tests persist uniformly on the chosen compact intervals. Thus Gₙ preserves each pattern's relative closure by approximation. On some one side of b two different patterns occur in open subintervals. Include both strictly inside a compact interval as above. Choose n large enough that the maximum step is less than the length of either of two smaller open subintervals of those patterns. Iterate toward the other pattern, starting in the one on the appropriate side. The minimum absolute step on the compact comparison interval for this fixed n is positive. Hence one enters the other open subinterval in finitely many steps, contrary to closure preservation.

In particular two low reflections of one face cannot have disjoint triples: they are antipodal on the circle of the common vertex, and the other required trace comes from the other full witness at one of the reflections. Their triples also cannot intersect in just one label, since this would give active degree four at the common vertex. Thus two low reflections always share at least two labels.

## 3. A low reflection with a full companion

Suppose A′ is low with triple T and complementary triple W, and at least one of B′,C′ is full. Look at B₀ and C₁, the two extensions paired in columns with A′. If B′ is full, the copy B′+e₀=C shows that B₀ uses pairs in H_B∖H_C. If C′ is full, the copy C′+e₆₀=B shows that C₁ uses pairs in H_C∖H_B. Thus **at least one** of these tests holds, and in all cases the two slots cannot use the same active pair, even at different sufficiently close parameters. Also A₀ and A₁ are aimed at B,C and always satisfy the high-target tests. Write K₃(T) for the three edges on T; these all occur in both H_B,H_C.

For simultaneous generic parameters close to 0, C₀ and B₁ are pairs from T. Thus in each of columns 0,1 the two other rows partition W plus one T-label into a W-pair and a cross pair (one of each triple). Because A₀,A₁ are adjacent they cannot both be W-pairs. Let I_B be the set of missing W labels in the W-pairs of B₀ occurring cofinally; define I_C similarly for C₁. All comparisons may be made after restricting to a neighborhood in which only cofinal alternatives appear.

The two sets I_B,I_C are disjoint by the preceding comparison of B₀ and C₁. If B₀ is a cross pair iλ, i∈T and λ∈W, then A₀=W∖{λ}, A₁ must be a cross pair with W member λ and C₁=W∖{λ}. The T member of A₁ must also be i: B₀ avoids adjacent B₁, so the T omission in B₁ must be i as in C₀. The same holds in reverse.

Thus if I_B were a singleton {λ}, then A₀ would always contain λ: either the cross pair with this W member, or the W-pair missing some member of I_C. This violates its high-target test. Similarly I_C cannot have size one. They cannot both have size at least two or both be empty. Up to reflecting in the bisector at A and renaming B,C, assume I_B empty. Then B₀ and A₁ are always the same cross pair iλ, and A₀,C₁ the same W-pair missing λ. Every λ occurs cofinally, by the high-target test at A₀, and every i occurs cofinally by the low reflection test.

The common cross edges are a perfect matching M by the degree bound: H_B contains K₃(T) and H_A contains K₃(W).

We have K₃(T),K₃(W) both in H_C and no M edge there, since A₁ approaches C. Also H_B has no W edge by the A₀ test. In summary, after the indicated naming,

                    H_A: K₃(W) and M, possibly some T edges;
                    H_B: K₃(T) and M, nothing else;
                    H_C: K₃(T) and K₃(W), no edge of M.

For the first two lines the vertices of the indicated triangle have saturated degree three.

**Exactly two low reflections.** The second low reflection has triple T′ with at least two labels in T by §2. Since the second low reflection B′ or C′ is at distance one from A, H_A contains K₃(T′). If T′ differs from T, it contains just one W label, giving that label degree at least four from its two triangle neighbors in W and its two neighbors in T. Thus both low triples are T.

Apply the same three-line summary to the second low reflection. Its unprimed vertex must contain K₃(W), so it can only be C. Of its other two vertices, the one containing K₃(T) and a matching but no W edge can only be B, since A contains K₃(W). Hence the new perfect matching must be M, the only cross edges at B. This would put M in H_C, impossible.

**Exactly one low reflection.** Now B′ and C′ are both full.

At column 5, A₅ tends to C′, so must use M; B₅ is aimed in the copy B′+e₃₀₀=A. It cannot use M, so is a T-pair. Then C₅ is a W-pair, necessarily with all three choices cofinal since it approaches B. At column 2, B₂ tends to C so uses M, A₂ tends to B′ so must use a W-pair, leaving a T-pair for C₂. In the copy C′+e₁₂₀=A, this C₂ trace requires all three T pairs cofinal by the high-target test; in particular H_A indeed contains no T edge.

Now on Γ_C the actual column 5 near B and the opposite column 2 give the complementary pulses of §2, and Γ_A supplies the second W-pair trace near B by A₀. This is impossible.

## 4. There is no face with three low reflections

Suppose A′,B′,C′ are all low. Their triples pairwise share at least two labels. The twelve other slots in the table form a cycle, joined both by their pairs in a column and by their adjacent pairs in a row:
                   
         A₀ A₁ C₁ C₂ B₂ B₃ A₃ A₄ C₄ C₅ B₅ B₀ (back to A₀).

Every label outside all three triples occurs once in each column among these slots. Its six occurrences fit into the six disjoint adjacent row-pairs with at most one in each. It therefore occurs in exactly one slot of each adjacent row-pair on this cycle, too. Thus its positions alternate around this twelve-cycle.

If two outside labels follow the same alternation they form the exact same pair in one high-target position of each row, contradicting the required graph differences. Thus there cannot be three outside labels. With two outside labels every slot on the cycle has one outside and one core label (from the four remaining hues). If the three triples are distinct, the core label common to all three has three neighbors in each row from the incident cliques and cannot participate in a cross edge to an outside label. It must therefore be in every reflection slot, impossible. If two triples coincide, say T_B=T_C≠T_A, the two common labels of T_A and T_B are each saturated at B and C. In column 2 neither can occur in rows B,C so both would always occur at B′ in row A, again impossible.

The only remaining set system is T_A=abx, T_B=aby, T_C=abz, with one outside label f. Indeed starting from two triples with intersection ab, a third with at least two labels of each either stays in their union or contains both a,b. Write x_A=x,x_B=y,x_C=z. At each row R both a,b already have degree three: they are joined to each other and to the two leaves other than x_R. Those two leaves already have degree two each.

Use an undirected graph on A,B,C, joining R,S if f x_S is active at R and f x_R at S. We show every vertex has degree at least one. Consider target B. The two high slots aimed there are A₀,C₅. Each avoids both reflection pairs C₀ and A₅, by same-row and same-column comparisons. These two high slots have just one f between them by the twelve-cycle. Suppose first f is at A₀, and C₀ (the reflection paired with A₀ in its column) omits one of a,b, say a. Then C₀=bx. The remaining B₀ in its column must use a, since A₀ cannot pair f with a. At B the only possible second label is z (x,b are taken and y is not a neighbor of a). Hence B₀=az and A₀=fy.

The reflection A₅ cannot contain a but omit b: then C₅ would avoid a,b,x,z and also f. If A₅=ab then C₅ must be yz and B₅=fx. If A₅=oz with o one of a,b, the only remaining choice is bz; then C₅ must use a because B₅ carries f. Its other label must be y by the same exclusions, so again B₅=fx. Thus AB is an edge whenever the reflection in the f-high column omits one of a,b. If instead the reflection in the other column omits one of a,b, that omitted label must be used by its high slot (the extension pairs f with a leaf), so the first reflection omits it too. This proves the same conclusion. Reflection about the line through B and the midpoint of AC exchanges A,C and exchanges these two columns, covering the opposite f assignment. Since omissions occur cofinally, B has an incident edge. The same reasoning works at every target.

Some vertex R thus has two incident edges. Its two leaves other than x_R are now saturated, joined to a,b,f, so no pair of leaves can be active at R. In particular its high-target slot not carrying f contains a or b. In that column the reflection omits the same label, forcing the edge just proved between the target and the other high source, i.e. between the two vertices other than R. Hence all three vertices have two edges. Now every non-f slot of the twelve-cycle must contain a or b. In each column the f slot has neither, so the reflection slot cannot contain both. This contradicts the cofinal choice ab in each reflection slot.

## 5. Propagation

Each face in the cluster must therefore have all three reflected vertices full. Across any side the neighboring face is in the cluster. Finite chains fill the entire triangular tessellation, as required.
