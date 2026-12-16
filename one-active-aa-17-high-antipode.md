# Repeated low singles: high antipode and aligned shoulders

> **Required:** Read §1 with the [order clarification](one-active-aa-17a-orders.md).

Continue [Part 1](one-active-aa-1-partners.md) with m not passing through X on Γ_Y. Use [Part 10](one-active-aa-10-fixed-shoulder.md), [Part 13](one-active-aa-13-low-shoulders.md) and [Part 16](one-active-aa-16-second-triple.md). In particular all the pairs of K and the pair Q are active at X, and pm is robust at X for each p∈P.

## 1. The possible orders

C is high and at least one shoulder A or B is high. Reflect to take A high. They cannot both be four by the triangle with X. They cannot both be full either: the generic slots x₃,a₃,c₃ are disjoint by the translated columns, so would partition the six labels into pairs. As x₃,a₃ are near Y,U they both lack m. Thus m would pass through X on Γ_C against A. Similarly for B in place of A.

If C is full, B cannot be low. Otherwise by [Part 11 §1](one-active-aa-11-gates.md) it carries just one K letter and two L letters. Its transverse full witnesses X,C make all three pairs active at X, giving that K letter four active partners. This is impossible.

Thus the alternatives are:

* C four, at least one full shoulder, the other low or full;
* C full, both shoulders four.

We study the latter alternative below. Relative to the edges AX,BX, the low primaries U,V are each single or double as in [the primary tests, §2](dual-four-six-1-rules.md).

## 2. Columns when C is full

In every small generic column j the lists xⱼ,cⱼ are disjoint, both with at least two letters. Each of aⱼ,bⱼ is a nonempty subset of the leftovers. Each must contain an outsider to its own center unless it is that center's sole active pair. In column 3 the four slots x₃,c₃,a₃,b₃ are near Y,X,U,V respectively. Thus x₃⊆P∪Q and avoids P as a subset by local nonrobustness of P at Y; c₃ avoids every pair of K as well as Q as a subset by local nonrobustness at X; and a₃,b₃⊆K.

If c₃ lacks m, then for some p∈P and λ∈Q,

       x₃=pq,   Q=qλ,   c₃=jλ, j∈K∖{p},
       a₃=b₃=d  with K=pjd,      x₂=x₄=K∖{p}.             (1)

Indeed c₃ must use both a K and a Q letter, x₃ avoids those and requires two, leaving the sole possible K letter d for both singleton slots a₃,b₃. Thus d must be an outsider to both A and B. For x₂,x₄ use adjacency to x₃ and their low neighborhoods at U,V.

## 3. A single

Suppose U single relative to A. Write S(A)=(K∖{i})R with R=L∖{ν}; the sole active pair at A is K∖{i}. We claim ν=m. Otherwise R=mq with q∈Q. At x₁ near A, omit q against C full, i.e. take a cofinal choice omitting it. Local nonrobustness of the active pair at A forces x₁=hm, h∈K∖{i}. Since pm is robust at X for each p∈P, this requires h=k, so i∈P.

Take now x₂=K∖{i}, cofinal by the two k-pair requirement at U. Then c₂ near A can only be mq. Thus c₃ lacks m, and (1) forces p=i. But the outsider d at a₃ must be i and differs from p. Contradiction. The same proof works at B.

## 4. A double

Suppose U double relative to A. Write S(A)=aL. At D=2U the sole active pair of A is cofinal on Γ_A by the double-primary test. It must contain a. Otherwise write it as R⊂L and L=Rg. If x₂ uses a, then c₂ near A must include g, since it cannot contain R on an interval. If x₂ lacks a, it carries both outsiders of A so a₂=R and c₂=ag. Thus g passes through A on Γ_C against X, impossible.

Write the active pair as aℓ. It cannot pass through D against U. A four-site D would have A's list, forcing this passage. A low D requires an outsider to A besides aℓ, else again the pair would pass through. Thus the only L letter at such a low D would be ℓ. The L coverage of Γ_U would make it pass through D against A. Hence D is full. In particular the two transverse full witnesses X,D of U require **all three K pairs cofinal in x₂**.

On c₂ near A only L letters occur: if x₂ uses a this follows directly, and otherwise x₂=K∖{a} so a₂ has to be aℓ. No L triple arc is possible near A by Part 1 §2 and the low shift. All three L pairs occur cofinally in c₂ since no letter can pass through against X. Thus c₃ always has one K and the unique L letter missing from c₂. In particular both λ choices in (1) occur cofinally.

These require both p choices with different Q partners: each p has room for at most one extra active link at X besides its two K partners. The j in (1) must be k, since otherwise j would be the other P letter and jλ active at X from the other choice in (1). This contradicts the occurrence of jλ in c₃ near X. Thus both P letters occur as d, forcing both outside A and B. So

                           S(A)=S(B)=kL.

By reflection c₄ is also the pair in L complementary to the L member of c₃. Now x₂=P forces x₃=Q and thus c₃=jm and c₂=Q. Hence a₂=b₂=km since neither contains an outsider. In particular km is the sole active pair at both A,B. At C there are active links comprising all L pairs and both links of k to Q. As c₃ must omit k against A, some pm is active at C. By degree this p is unique and km is not active at C. Thus c₃ has just three choices, all cofinal:

                         kq, kg, pm    (Q=qg).                 (2)

## 5. Summary

For C full either A and B both have a single primary relative to K, each with outsiders m and one K letter; or both are double with the agreement and choices of §4. No finite enumeration is required.