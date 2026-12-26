# Triangle-supported extensions of the relation-flatness criterion

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by separate mathematical reviewers; not peer reviewed.

This is a companion strengthening of the weighted relation criterion in [the direction-relation flatness note](direction-relation-flatness.md), not a distinct full-plane result. It incorporates a geometric tightening also identified independently by the two independent mathematical reviewers.

**Theorem.** For any finite menu of distinct unoriented planar unit directions, let s be its integer relation rank, t the number of distinct equilateral direction-triple relations (necessarily disjoint), and T the subgroup they span. The menu admits a proper six-coloring in either of the following additional situations:

1. s≤4 and t≥2.
2. s≤4 and there exists no length-five relation outside T (in the case t=0 this says simply no relation of L1 length five).

The cases s≤3 are already five-colorable by the companion theorem. The rank-four cases of this extension use symmetric flatness only through residual dimension at most four (Wang–Xue arXiv:2612.28987v1, Theorem 1.1), with the recent-preprint dependence clearly inherited. For the t≥2 assertion the required residual dimension is at most two, so classical flatness alone suffices.

**Proof.** Use notation A(b)=sum of coefficient ranges on triangle triples and B(b)=L1 norm outside all triples. Orient the vectors in each triangle so they sum to zero. For each triangle subtract the median of its three coefficients from every coefficient in that triple. This replaces the relation b by an equivalent relation b' in b+T; its L1 norm is A+B. For every b∉T, b' has length at least five, by the length-three and length-four geometry proved in the companion note.

Let A_i be the individual triangle range. Its contribution to the vector sum after subtracting the median is x u−y v, x,y≥0 and x+y=A_i. Distinct members u,v of the oriented triangle make angle 120 degrees. Thus

    (√3/2)A_i ≤ |x u−y v| = √(x²+xy+y²) ≤ A_i.

This also holds with zero coefficients, since the expression is then on an endpoint. In particular for t=1, summing the relation and using the outside part of norm≤B gives (√3/2)A≤B. If B≤2 then A≤2 by integrality, contradicting A+B≥5. Hence B≥3 whenever t=1.

At k=6 the width contribution of the quotient class of b in the companion criterion is (A+2B)/3. If t=0 and s≤4 and no length-five relation exists, then A=0 and B≥6, giving width≥4≥s. If t=1 and no length-five relation outside T exists, then A+B≥6 and B≥3 by the preceding geometric argument, so width≥(6+3)/3=3≥s−1.

For t=2 and s≤4, the threshold s−t≤2 is met as soon as A+2B≥6. Because A+B≥5, the only potentially failing case is B=0,A=5. Then A_1+A_2=5. If one A_i=0, cancellation of the other nonzero contribution is impossible. Otherwise their sizes are unordered (1,4) or (2,3). In the first case the triangle contributions have norm respectively ≤1 and ≥2√3>1; in the second they have norm ≤2 and ≥3√3/2>2. Again they cannot cancel. This rules out the sole exceptional case.

For t≥3 and s≤4 the residual dimension s−t≤1; width≥(A+B)/3≥5/3 is more than sufficient if it is positive. At s=t all triangle equations are independent and solved by phases 1/3.

Every case follows by the companion weighted flatness theorem. Note the additional observation B≥3 for one triangle now strengthens the earlier B≥2 bound; it is also used in the [separate rank-two three-coloring theorem](five-unit-directions.md).

**Credit.** The short-relation flatness antecedent is Matthias Beck and Samuel Everett, *Lonely Runner Relations*, arXiv:2609.06259v3, Theorem 5, https://arxiv.org/html/2609.06259v3. The present extension's triangle norm interval argument was independently identified by the companion proof reviewers. No claim for arbitrary relation rank four without the additional conditions, or for any full-plane coloring.
