# A four–six edge must have a full common neighbor

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Fixed sample and claim

Use exactly the [two-low passage theorem and its assumptions](one-active-aa-passage.md), including both the [Part 17 order clarification](one-active-aa-17a-orders.md) and the [double-outsider marker correction](one-active-bb-6-markers.md). In particular we have six disjoint open sets of dense union in the real plane, each avoiding distance one. Use the closed supports for the list S(z) at z, Γ_z for its unit circle, and order for the list size. Join high sites (order at least four) at unit distance, and fix a component with the stated restrictions, degree, witness, exact-three and no-move conditions. A low site is below order four; a full site has six labels.

**Claim.** At any unit edge of a four-site Y and a full site X in this component, at least one of the two common unit neighbors is full.

Assume otherwise. Both common neighbors are low by the exclusions of five-sites and full–four–four triangles. By the passage theorem use [Part 1's setup](one-active-aa-1-partners.md) with

             Y=0,   X=e₀,   U=e₆₀,   V=e₃₀₀,
             A=X+U,   B=X+V,   C=2X,   xⱼ=X+e_{60j+t},
             S(Y)=P∪Q,      S(U)=S(V)=K=kP,      L=mQ,

where e_t denotes the unit vector at t degrees. P and Q are disjoint pairs; k,m are the outsiders to S(Y). P is the sole active pair at Y and **m passes through X on Γ_Y**. Use aⱼ,bⱼ,cⱼ for the slots about A,B,C. All generic and cofinal conventions are as in Part 1; in particular a shoulder slot x₁ or x₅ refers to the generic list near A or B. Keep the [local and primary tests](dual-four-six-1-rules.md) of that setup.

The m passage bars m everywhere on Γ_X off the horizontal diameter by transverse chords, and m is absent at Y. Therefore C carries m, by the witness condition at X. Moreover

**Every actual position xⱼ(s) for sufficiently small nonzero s is low.** Indeed all six lack m. If one is high it is four, with both neighbors low by the triangle exclusion. Apply the passage theorem in the same sample to its edge with X. The outsider not used by either primary must be m, so m passes through X on this four-site's circle. That is impossible against the transverse witness C.

## 2. C is full

Neither shoulder slot is fixed generically on a neighborhood of zero. Otherwise, say at x₁, the list avoids K since its neighbor x₂ uses both k links to P cofinally, so the list is Q. Thus the two Q letters pass through A on Γ_X, excluding both in a punctured tangent sector at X about bearing 330. On Γ_V the corresponding rightward arm through X requires a member of L by robust K at V, hence is in m. This arm contains points strictly closer than one to C, whereas the m passage on Γ_Y provides points strictly farther from C. Their union through X violates nonstraddling against C. Reflect for x₅.

If C were low then its list would be mR for a pair R passing through C on Γ_X: punctured nearby m is absent, and two letters are required. Thus A and B lack R as well as m. Both are low; the just-proved variation makes each a robust triple by the low shift of Part 1. Hence A has the triple complementary to mR. At D=A+C−X, a common unit neighbor of A,C, at least two members of mR are needed: Γ_A is covered by mR, and a sole one at D would pass through against C. But R is barred there by its passage at C. This proves C high.

If C is four then both A,B are low by the triangle exclusion and absence of m. They again have robust triples. Each shares at most one member with K by comparison with its neighboring low triple U or V on Γ_X. Thus both contain Q. Each label other than m now has two nonparallel witnesses at X: U,V for K, and Y,A for Q. But applying the passage theorem at CX requires one of these labels to pass through X on Γ_C, since m belongs to S(C). This is impossible. Hence C is full.

## 3. A four-site shoulder

Suppose one shoulder site, say A, is high, hence four since m is absent there. U is a low primary for AX and lacks m, so it must be a single, giving

                S(A)=(K∖{i})∪Q,    i∈K,

with sole active pair K∖{i}. Now k cannot pass through both U,V on Γ_X. Otherwise k is absent at A, giving i=k, and a₄ near X avoids k and at least one P member by its column with x₄. Thus it cannot be A's central-only pair P and must contain m. This would give m passage at X on Γ_A against C.

Consequently P occurs cofinally in at least one of x₂,x₄, forcing Q at x₃ there. All three links within K and the pair Q are active at X. A low B would have a triple Q with one K member by the proof in §2. The transverse full witnesses X,C would activate its three pairs at X, giving that K letter four active links, impossible. So B is four too with list (K∖{h})∪Q for some h∈K.

Apply now [Part 19 §§1–5](one-active-aa-19-single-gates.md) from its displayed pair of shoulder lists, not its initial order reduction. We detail why that argument applies despite m passage on Γ_Y:

* Each shoulder must omit each Q letter separately against full C. Thus its two retained K letters have mixed links with different Q partners, by uniqueness of each letter's spare active link outside K. Also m passes through X on Γ_C, as needed in §2 of Part 19. Indeed if c₃ omits m cofinally then it must use exactly jλ with j∈K, λ∈Q, since all K pairs and Q are locally nonrobust at X. The disjoint x₃ is pq with p∈P, Q=qλ by local nonrobustness of P at Y. Thus a₃,b₃ must each be the singleton remaining K letter d, an outsider to both A,B. Hence d=i=h. The retained p,j at A must activate with q,λ respectively at X by the mixed links, impossible for c₃=jλ near X.
* The remaining low-position condition of Part 19 §1 is exactly §1 above. Thus its §2 applies: the disjoint columns, single-primary cofinal pair in a₃, and genuine m points tending to C are unchanged. It gives i=h.
* Its §§3–4 use the same low punctured slots and gate comparisons against C. Its §5 needs one omission in x₂ or x₄ to take all three K values, which follows from the k passage failure just proved and cofinality of the two k pairs at each. This gives the contradiction there without invoking any additional consequence of m nonpassage.

## 4. Two low shoulders

Now A,B are low. Their lists are Q+r, Q+r′ with r,r′∈K. All pairs in each triple activate at X since X,C are transverse full witnesses. Neither extra letter can be k by degree at X. Write P=rs. Since r activates with k and both Q letters, P is inactive at X. Thus k passes through U,V on Γ_X.

First r′=r. To see this take genuine m points z tending to C. Necessarily |z−X|>1: the m through-arc at X on Γ_Y includes points strictly farther than one from C, while X itself cannot be unit from z. On Γ_z take the short arc joining its intersections near X with Γ_V and Γ_A. Both limiting tangents are rightward at bearing 330. Indeed from X along either right arm the derivative of squared distance to z tends to the same strictly negative value. Thus the signed displacements to intersection are positive and asymptotic to the same positive multiple of |z−X|²−1. As in [Part 28 §1](one-active-aa-28-last.md) the joining arc stays in a small punctured sector about this bearing, since its diameter is little-oh of either displacement. Here Γ_V and Γ_A are externally tangent at X and the two intersections are distinct.

This arc misses m by genuineness and k by the passage at V. At its Γ_V endpoint Q is needed by the complementary coverage of K. At its Γ_A endpoint s is needed by the complementary coverage of rQ. If r′=s then all four P-to-Q links are active at X, so there are no robust cross edges throughout a neighborhood of X. This contradicts robust-graph connectedness at each point and connectedness of the arc.

Call a shoulder slot mixed if it contains r, and pure if it is Q. Both cannot be mixed at one generic sample. Indeed then x₂=x₄=ks on an interval. Neither shoulder can have the triple rQ there since this opposite ks gate would give m passage through X against C by [Part 10 §1](one-active-aa-10-fixed-shoulder.md). Thus each shoulder has an exact mixed pair. Continue these two choices on their punctured side of zero. At a nonzero interior end a changing shoulder gives a robust rQ triple by the low shift or a triple arc. If the other shoulder retains its choice, the ks next to it persists, giving m passage by the opposite gate. Hence both shoulders change and both become robust rQ. The gates x₂=x₄=ks on the original interval then give true m rays at X at bearings 210+t,330+t or both reversed for endpoint t, with opposite strict horizontal signs against C. If the interval instead reaches zero, both shoulders there already have the robust triple, giving the very same contradiction.

## 5. The two sides cannot agree

On each punctured side at least one shoulder slot is therefore Q at every generic parameter. Thus x₀ uses only K. Use the continuation of [Part 19 §4](one-active-aa-19-single-gates.md). Its precise inputs here are as follows. The three even slots x₀,x₂,x₄ lie in K. Every odd slot is Q or has one K member with some of Q (at x₃ use P locally nonrobust at Y); such a K member forces its two neighboring omissions. All punctured positions are low, and the remaining complementary hue in the gate tests is m with witness C. The continuation does not require uniqueness of the Q partner of a mixed K letter. Thus, after shortening each side:

* either the three omissions agree and all the odd choices are fixed,
* or two omissions are fixed with their two opposite odd gates pure Q.

On either side at most one shoulder can have mixed occurrences. But both shoulders need both distinct mixed pairs cofinally by the transverse full witnesses X,C. Consequently on each side a different shoulder has both mixed pairs cofinally. This rules out the first alternative on either side. The opposite gate to x₀, namely x₃, must therefore be Q on both sides. The fixed omission in x₀ must be r by adjacency to the shoulder with mixed samples. Hence x₀=ks on both sides.

Now k,s pass through C on Γ_X. They are barred off the diameter of Γ_C through X, in particular in c₃ for small nonzero offsets. That slot also avoids Q by x₃. Thus c₃=mr since C is full. This bars r in c₂, contradicting the cofinal occurrence of all three pairs of rQ there.

This excludes both low shoulders as well, and proves the claim. The result does not exclude an edge with one or two full common neighbors, or assert the existence or preservation of the stipulated component in any other sample.