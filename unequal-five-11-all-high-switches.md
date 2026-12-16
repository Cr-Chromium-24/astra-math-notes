# All four high positions force a detached five-site

Working mathematical manuscript. Hand proof; not peer reviewed.

Keep [the return families of Part 7](unequal-five-7-four-returns.md) in the fixed terminal sample, including the passage of h at Y on Γ_X and no order four on Γ_Y. Put

                 Y=0,   Wᵢ=e_(60i),   (W₀,…,W₅)=(X,U,L,Z,M,V).

The center has list C+h with |C|=4, and X,U,L,M,V have list C+k. The high site Z has h,k and at least three of C. Fix the matching of active pairs in C at Y. It is unique by [Part 8 §1](unequal-five-8-mixed-row.md), which only used that U,V are high in addition to the passage hypotheses. Write A* for C∖A when A is a pair. Use uⱼ=e_(60j+t), yⱼ=S(uⱼ) at generic small offsets t as in [Part 1](unequal-five-1-axial.md). Sending means carrying k.

**For the switch and component conclusion assume in addition that Γ_L and Γ_M contain no order-four sites.** Indeed such a four would already give a four–five edge in this component. Sections 1 and 2 do not use this additional restriction.

**Claim.** On each side of X there are arbitrarily close switches of the sending status on Γ_Y. At each sufficiently close switch w, all three sites

                            w,    L+w,    M+w

have list C+k. In particular at X **every closed-hue component through the site is a singleton**. Neither isolation of X in the individual supports nor an exclusion of the case is asserted.

## 1. Two adjacent returns

Consider for the same t

                  b=M+u₁,     a=V+u₂,     z=M+u₂,     v=V+u₁.

Here b,a are near Y, z near Z and v near X. A visit of R₄ means that b lacks h and has a particular list B in R₄. We use small enough offsets that every generic h-free list belongs to its cofinal family; similarly for R₅ at a. We will use the following consequences.

* At a visit of R₄ we have y₁=k by Part 7. Thus y₂ is a nonsender and cannot be B: it would be an exact active pair at Y and B is robust there. Therefore B∪y₂ uses at least three members of C. Also a carries h, else y₂=k. The slot z misses h by its column with a; it avoids B by its row at M and y₂ by translation. Against M it needs at least two labels among C+k, so is k plus one member of B*.
* At a visit of R₅ with list A we have y₂=k. The slot b therefore carries h, excluding h at z by their adjacency on Γ_M. Now z avoids k and A, and again needs two of C+k. Thus z=A*. Also **v carries k**: v avoids A by its row at V and avoids y₁ by translation, and y₁ is a nonsender different from A, exactly as in the preceding argument. Here h is already absent near X.

It follows that at M the following are active:

1. every B in R₄;
2. every A* for A in R₅;
3. for each such B, at least one pair consisting of k and a letter of B*.

Also Z contains all those A* pairs and they are robust there. Reflecting gives the analogous conclusions at L with R₂,R₁ respectively. If Z misses some c in C, then c is in every member of R₁∪R₅. As usual, for a robust or active pair inferred from generic visits, the lists are locally constant on nondegenerate subarcs. We include all finitely many positions and comparisons when taking generic offsets.

## 2. Translations of a nonsender

Write

                      N(t)=L+u₀,   T(t)=M+u₀,   b₀=Z+u₀.

These are near U,V,Y respectively. Suppose y₀ is a nonsender D. It uses at least two of C. The slot b₀ carries at least one member q of C since k is absent near Y and a singleton h is impossible against Z. It avoids D. Both N(t) and T(t) must each use at least two of C+k against L and M, and avoid D and q by their columns. Consequently D is exactly a pair, b₀ has exactly one member of C, and

                     S(N(t))=S(T(t))=k+f,   {f,q}=C∖D.             (1)

There are cofinal nonsenders on the positive side of zero. Indeed R₄ is visited on that side by [Part 6 §1](unequal-five-6-synchronization.md): the tangent of b pointing toward Z occurs for positive t. At such a visit y₁=k forces y₀ not to send. Similarly R₅ is visited on the positive side. There must be cofinal senders y₀ on this side as well. Otherwise (1) gives an actual k arm through U in direction 90° from the arc N(t). This direction projects strictly negatively toward X, confining k near X to the exterior including the boundary of the disk of U. But the R₅ visits give k points v near X approaching in direction 150°, strictly inside this disk. Reflection proves both cofinalities on the negative side.

Hence switches occur arbitrarily close on both sides. Indeed in every sufficiently short one-sided interval both generic statuses occur; their two relative closures cover the interval by density and therefore meet. This does not require isolated switches.

## 3. No low switch near X

Suppose w=u₀(s) is a sufficiently near low switch. Then it has list k+D, with D and E=C∖D the two matching pairs by Part 1 §1, and with all near nonsenders equal to D. Put N=L+w and T=M+w. Each contains k and some f∈E by (1), taking a common subsequence.

Both N and T must be low. Otherwise say N is high, so C+k by proximity to U and absence of fours on Γ_L. On Γ_N near w the available labels are k+D and each faces N. Each D member has the transverse witness Y and k has the transverse witness T. Therefore none can pass through, and omitting each in turn forces the other two on exact arcs. This activates the triangle k+D at N. But at U a cross pair is active by R₁. The same pair remains active at N when s is small, by the two-label ball at a fixed interior radius and the singleton test, since both labels are retained at N. A cross pair in addition to the triangle violates the degree bound at its endpoint in D. The proof for T is reflected.

On the cofinal samples with y₀ sending, N(t) lacks k and needs two from C. Thus S(N) has k,f and one more letter j in C. This j cannot be in D. Indeed then w,N would share k,j. If kj is robust at w, on Γ_w near N the third letter f is forced through by the singleton and two-label ball tests, against its transverse witness L. If kj is not robust at w it is locally absent as a robust edge there; hence the third letter of S(w) is forced through on Γ_N at w by the singleton and local robust connectedness tests, against Y. This is the same two-label comparison as in Part 1. So S(N)=k+E, and similarly S(T)=k+E.

The sending samples now activate E at L and M. Both also activate kf by (1). At L, f is therefore saturated. Each cross pair in R₂ or the complements of R₁ must use the other letter q of E. Since q is already incident to E, at most one such cross pair is possible. Thus R₂ and R₁ are singleton families of mutually complementary pairs. The same holds for R₄ and R₅ by the test at M.

This is impossible by [Part 7 §2](unequal-five-7-four-returns.md). Some c in C is a robust neighbor of h at Z; at most one of the four families can consist entirely of pairs containing c. Yet each of the two complementary couplings just found supplies one such family.

## 4. A high switch forces two more fives

Thus at a sufficiently close switch w its list is C+k, by the original no-four assumption on Γ_Y. Again N=L+w and T=M+w carry k by (1). If N is low, all its labels face both L and w, with transverse radii, since only C+k occurs near U. As before they cannot pass through N on Γ_L; a singleton or two-site is impossible and an exact triple activates all three pairs at L. This triangle contains k. Write J for its pair in C. Since U activates each A in R₁, the low list at N cannot contain any such A for s sufficiently small by [the prepared triple rule, corollary](prepared-triple-rule.md).

Take an A in R₁. The cross pair A* is active at L by §1. It cannot meet J in exactly one member, by the degree bound there. Nor can A* be disjoint from J, since then J=A. Therefore J=A*. Similarly an active B in R₂ must be J or its complement A. The latter is impossible since R₂ and R₁ are disjoint. But B=J would force an active k edge at L going outside the triangle, by §1, exceeding degree two at k. This rules out low N. By the additional no-four condition it has list C+k. The same argument applies to T.

## 5. Components at X

Take switches approaching zero from both sides by §2. The corresponding N,T approach U,V with limiting displacement directions 90° and 270° for each site. They carry all five labels of X. For any one such hue i, if its component through X had a point at distance different from one from U, all i points sufficiently near U would have to stay on one fixed closed side of Γ_X by nonstraddling. But the N sequences lie strictly on opposite sides, by the nonzero vertical projection of U−X. The same argument at V uses the T sequences. The component is therefore contained in the intersection of the two circles Γ_U and Γ_V, proving the claim.
