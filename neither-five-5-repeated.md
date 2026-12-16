# A matching from a triangle with a repeated five-list

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 1](neither-five-1-primaries.md), with the no-four–five condition on the fixed component. Suppose a unit triangle Y,X,U has lists

                 S(Y)=S(U)=C+h,     S(X)=C+k,     |C|=4.

**Claim.** At Y or U the active graph contains two disjoint edges.

Write Y=0, X=e₀, U=e₆₀. Let yⱼ, xⱼ, pⱼ denote the lists at the translates of these centers respectively by e_(60j+t). Work at sufficiently small simultaneous generic offsets t. The three lists in each column are disjoint by transverse unit comparisons. So are adjacent lists in a row. A list on the rim of one of the five-sites is a sender if it carries that center's missing label; a nonsender has size two or three. Assuming neither Y nor U has a matching, any two adjacent nonsenders in either of these two rows must then be a pair and a triple partitioning its center list.

Take a nonsending y₀. Such samples exist arbitrarily close to X: otherwise k passes through X on Γ_Y, which by [the repeated row](unequal-five-repeated-row.md) forces both common unit neighbors of Y,X low, whereas U is high. That theorem's no-four hypotheses hold because of our component assumption. The same argument will apply at X on Γ_U.

The list y₁ near U always misses k, and y₀⊆C near X. If y₀ were a pair P then y₁ would be the complementary triple in C+h. In column 1 the lists x₁ and p₁ therefore lie in P+k. The first needs at least two labels against X, so the second must be a singleton, necessarily k against U. This gives x₁=P, activating P at X. But the pair on generic arcs y₀ arbitrarily close to X would give its robust edge at X, impossible. Here and below, whenever an activation is opposed to such a nearby pair, take the offset range sufficiently small in advance to exclude every robust edge absent at the limit; there are only finitely many labels.

Thus y₀ is a triple C minus one letter i. The other two lists in column 0 must use only i,h,k. Then x₀ must carry h: if not, it would need i,k and force a singleton h against U. Likewise p₀ carries k. Hence p₅, near X, is nonsending against U. By the same argument with Y,U interchanged, it too must be a triple of C. More explicitly p₄ near Y misses k, so the pair possibility for p₅ would force x₄=p₅ by column 4, against robustness at X. Column 5 now forces h at x₅, by the same three-letter count. This contradicts the adjacent h at x₀.

No assumption on the active graph at X or on the common neighbors outside the triangle was needed. In the no-low-primary component alternative this gives a matching at an endpoint of an edge of different five-lists.