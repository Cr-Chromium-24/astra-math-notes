# Central triple arcs are impossible for any five-vertex active path

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Take one sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including the binary-component moves. All claims below concern that sample, not the transport of a prescribed configuration.

**Theorem.** If Y has order five with the active path 12,23,34,45, then no open arc on its unit circle has constant exact list a triple of its central labels. Thus every generic slot on that circle either contains the sixth label or is an exact active pair. The statement allows 15 active too. It needs no assumption about the other sites of the high component.

## 1. Reduction without attachment of the middle label

Use [Part 1](five-path-1-projection.md) with Y=0. There we obtained actual components for 1,2,4,5, one full sign of 2 and 4 at any interior radius carrying the respective letter, and the direction arcs Iᵢ in §3. If 3 is also attached, [the attached path theorem](attached-five-path-triples.md) applies. Suppose therefore that 3 is not attached and there is a constant central triple T on an open arc. Take any interior radius n.

Near Y in open sectors about the two directions perpendicular to n all three members of T are absent, by bracketing points on the arc. Each sector must be covered by the two remaining central labels. They have direction arcs shorter than 180°, so neither label can occur as a limiting direction on both perpendiculars. Thus one perpendicular for each, with a genuine sector of that letter by compactness. Both are attached, so 3 belongs to T.

We record a fact about 1, and by reversal about 5. If 1 is in T and its full directions have both signs on n, one of the two perpendiculars is in I₁, and **it cannot be in I₄**. Indeed take the tail from that perpendicular to the endpoint of I₁ on the side opposite its true sign as in [the attached argument, §§1 and 3](attached-five-path-triples.md). This use does not require attachment of 3: 1 alone has the true sign, nontangency and a full direction on the wrong side. The interval I₁ meets I₄ at one end, separated by a genuine 1 sector from all meetings with I₃ or I₅. A tail through the I₄ part cannot reach that genuine sector, and so would allow only 1,4 on a slight enlargement at its terminal end. Neither bounding ray carries 1. This contradicts [the binary sector lemma](binary-sector-extremes.md). The same argument rules out any tail meeting I₄.

## 2. The three possible forms of T

Use [the triple sign test](two-sided-triple-test.md) only for the two attached members of T. They cannot both have a single full sign on n.

* If T=234 this is already impossible by Part 1 §2.
* If T=135 then 1 cannot have both signs. Indeed the corresponding perpendicular in I₁ would have to carry 2 or 4 by the sectors of §1. It cannot carry 2 since I₁,I₂ are disjoint, or 4 by the tail fact. Similarly 5 has only one sign, a contradiction.
* Otherwise write T=13b with b=2 or 4, reversing the path if necessary. The label b has one full sign by Part 1 §2. Thus 1 must have both full signs, and its true sign must be opposite to that of b by the same triple sign test.

In this last case the tail for 1, enlarged slightly at its terminal end, misses I₄ by §1 and I₂ by disjointness. Thus there only 1,3,5 can occur near Y off Y. In fact no sufficiently close point z of the punctured sector can carry both 1 and 3. Otherwise along a sequence of such points the normalized displacement has projection on n of strictly opposite sign to the true 1 sign, bounded away from zero by nontangency. The point z+n then lies strictly on the radial side near n forbidden to b: inside the disk of Y if the 1 sign is positive and outside if negative. Only 1 and 3 are possible there, and on a short arc of Γ_z about it. Both would be compulsory against z, activating 13 at a point of order at most three, impossible by [the prepared triple rule](prepared-triple-rule.md) and robust connectedness.

It follows that in this sector at sufficiently near 1 points off Y only 5 can accompany 1. The [binary sector lemma](binary-sector-extremes.md) contradicts the wrong sign, finishing the last case. Generic slots are low by [total disconnection of the high locus](high-link-cuts.md), and no central singleton is possible against Y. This proves the theorem.
