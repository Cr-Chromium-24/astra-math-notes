# Repeated low singles: both shoulders must be full

Continue [Part 20](one-active-aa-20-low-mixed.md) under [Part 1](one-active-aa-1-partners.md) and m nonpassage. Thus C four, A full and B low provisionally. The list of B is jR, its generic x₅ choices are R,jτ,jR with τ passing through, and in particular τ∉S(C). The low primary B at CX ensures a sole active pair at C. We use the mixed binary test of [the shoulder argument, §1](one-active-bb-1-shoulders.md) also with four-site C and full X: the relevant tangent axes are not vertical.

## 1. Column 3

At any generic sample where a₃=K∖{d}, the two full row slots x₃,a₃ and the four-site slot c₃ are pairwise disjoint, since X,A,C form a unit triangle. The x₃ options and matching leftovers available to c₃ are

                  x₃                     leftovers
                   Q                        md
                   dλ (λ∈Q)                 m and the other Q letter
                   dQ                       m

where the last two require d∈P. Indeed x₃ near Y cannot have the only P pair as a subset, by its local nonrobustness at Y. If a₃=K, the only possibility is x₃=Q with m left.

Thus if m,d both belong to S(C) but md is not its active pair, taking a cofinal omission d at a₃ forces d∈P and x₃=dλ with the other Q letter outside S(C). This follows because a c₃ with only central letters must be the active pair.

Also if S(C)=K∪{g} with Q=qg, then m cannot pass through X on Γ_C against full A. At a c₃ sample omitting m, only one letter is available. It must be the other outsider q; hence x₃=dg, d∈P, with c₃=q.

## 2. A low list with m

If R=mq, write Q=qg. By Part 20 we have P=jp, and α=k whenever x₅ contains mq. Necessarily τ=q since jm is robust at X by [Part 13 §1](one-active-aa-13-low-shoulders.md). Therefore x₃ never contains p, since then x₂=x₄=K∖{p} would give α=p but also x₅=mq by adjacency to x₄.

Take α=p, cofinal by full A. Then x₂=jk and x₅=jq, hence x₄=kp. Thus y₅ needs k (the central-only choice P is barred by the j in x₅), forcing m in y₀ since a central-only P there is locally impossible at X. Therefore x₀⊆pkg.

If x₀ contains g then x₁⊆pmq by adjacency to x₂ and x₀. It cannot be pm, by robustness at X. It cannot be pq either: q already activates with g,m,j. So x₁ contains mq. Opposite x₄=kp this leaves just j,g in the tangent sectors, forcing jg active at X by the mixed binary test. This contradicts the spare degree of j already used by jq. Thus x₀=pk and p,k belong to S(C).

If C carries m then both mp,mk must activate there by §1, since neither p nor k occurs in x₃. This is impossible. Hence S(C)=K∪{g} since it lacks q. Now §1 requires x₃=dg for d∈P, so d=j as x₃ cannot contain p. Again this would activate jg at X. This excludes the case.

## 3. A low list without m

It remains that R=Q. Name τ=q, Q=qg. Suppose m∈S(C). If j,g are both there then B is single relative to C, with active pair jg at C. At omission d=j the test of §1 therefore requires x₃=jg, since among Q only q is outside S(C). This contradicts the active jq at X and the degree bound.

Otherwise B is double and S(C) is either Km or (K∖{j})∪{m,g}. We choose p∈P different from j, retained at C, such that m,p are on opposite sides of the partition of S(C) into its active pair and the remaining two labels.

* For Km, the activation must be mk by the test with d=k. Take any p∈P different from j.
* For (K∖{j})∪{m,g} with j∈P, again the activation is mk. Take the other P letter.
* For (K∖{k})∪{m,g} with j=k, one of the two P letters necessarily lies across from m.

In each case mp is not active at C. By §1 there is x₃=pλ, yielding x₂=x₄=K∖{p}. Since j≠p this forces x₅=Q. Opposite x₂ it leaves just p,m in tangent sectors at X. The mixed binary test on CX forces pm active at X, contrary to Part 13 §1.

Finally if m∉S(C), then S(C)=K∪{g} and B is single relative to C with active pair jg there. Take the sample of §1 with c₃=q and x₃=dg. Here d≠j by jq active at X. Thus x₄=K∖{d} includes j. But c₄ near B can now use neither q (by c₃) nor j (by x₄), leaving at most g. This central singleton cannot face C.

So B cannot be low. By [Part 17 §1](one-active-aa-17a-orders.md) and [Part 19](one-active-aa-19-single-gates.md), this proves the promised necessary order pattern: **C four, A and B both full**. The pattern itself remains to be examined.