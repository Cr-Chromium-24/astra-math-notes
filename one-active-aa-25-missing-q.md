# Repeated low singles: C cannot contain all of K

Continue [Part 24](one-active-aa-24-equal-gates.md) with its notation and assumptions. We show that S(C)=K∪{g}, Q=qg, is impossible. The other outsider at C besides m is q.

## 1. Two vertical directions

The slots y₀,c₃ both approach X. The first is covered by k,m by nonrobustness of P at X. The second is covered by q,m: in column 3, x₃ and a₃ are disjoint, each has at least two letters, and neither can have m. Thus if c₃ omits m it is a singleton, necessarily the other outsider q. In that case the [column table of Part 21 §1](one-active-aa-21-low-column.md) requires x₃=pg for some p∈P.

By hypothesis m does not pass through X on Γ_Y. Nor can it pass on Γ_C against full A. Hence k occurs cofinally in y₀ and q in c₃. In particular each of D(k),D(q), the limiting directions of the corresponding closed supports at X, contains a vertical direction.

If mq is active at X then these two sets must intersect. Otherwise k and q have opposite vertical directions and each is absent sufficiently close to X on the other half of its arc. Thus m has two opposite true vertical rays there, using the circles Γ_Y and Γ_C. These are impossible by the active-pair sign law at any interior mq radius with nonzero vertical projection.

## 2. The shoulders of a mixed pair

We prove that whenever x₃=pg, both x₁,x₅ must belong to

                             Q, pg.                         (1)

Indeed x₂=x₄=K∖{p}, so x₁,x₅ each have an exact pair in pL by adjacency and opposite union. A p choice is pg by degree and robustness of pm at X. The choice mg would yield just p,q in the opposite tangent sectors, forcing pq active at X by the [mixed binary test, §1](one-active-bb-1-shoulders.md), impossible by degree. A choice mq would yield opposite true p,g rays by the same test. As in [Part 22 §1](one-active-aa-22-alignment.md) it requires t>0 at x₅ or t<0 at x₁ by Part 1 §3.

Reflect if necessary and suppose x₅=mq cofinally on these samples at positive offsets. Then x₁=Q or pg. The latter cannot occur cofinally: the pg activations at x₃ and the positive x₁ offsets exclude 330 from both D(p),D(g), exactly as in Part 22 §1, and a₄ approaching X at 330 would be confined to mq by the x₄ column, impossible by local nonrobustness of mq at X. This use of that direction argument needs only the indicated pg and mq choices, not the separation hypothesis of the alignment rule.

Hence Q is cofinal at x₁ on positive offsets. Now [the comparison of Part 20 §2](one-active-aa-20-low-mixed.md) gives D(k)∩D(q)=∅. To spell it out, take one of the opposite true p,g ray pairs at 30+t,210+t with t>0 small. In the first orientation (p at 30+t) we have D(k)⊆[210,330] by kp activation near U,V; D(q) lies in the right semicircle by Q activation near Y and has strictly positive projection on a positive-offset Q radius near A, excluding the overlap [270,330]. In reverse D(k)⊆[30,150], D(q) lies on the left with strictly negative projection on such a radius, excluding [90,150]. This contradicts §1 since mq is active. Thus (1) holds.

## 3. The two ends

By §1 there are cofinal choices x₃=pg; fix p occurring cofinally. Consider any maximal open interval of this choice in a small window at zero. By Part 24 §§2–3 the two shoulders are individually fixed on this interval and cannot both be Q. Hence at least one carries pg by (1), and x₀ must be K∖{p} since S(C)=K∪{g}.

At an interior end s the actual Y_s cannot be high by Part 24 §4. Thus it is low and robust pQ by variation and the low shift. Indeed a change to a choice using the other P letter would give either four letters or robust P, impossible by local nonrobustness near Y. Therefore the K∖{p} gate at x₀ supplies a true m arm through X at the end. Two interior ends would give opposite strict comparisons to A from the bearings 90+s or 270+s, impossible.

So every such interval reaches a window boundary. As the choice occurs cofinally but Q is also cofinal in x₃, some interval has zero as an end. This is impossible since Y itself is high.

Consequently the only lists remaining at C are Q together with two members of K.