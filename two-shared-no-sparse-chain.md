# An infinite sparse transmitter chain is impossible

**Mandatory correction:** Read the [SSF+F frame and endpoint erratum](two-shared-fourth-reversal-errata.md) with this argument.

Working mathematical manuscript. Hand proof, not peer reviewed.

In one [simultaneously prepared sample](nonfull-edge-preparation.md), assume (T), that every high edge shares exactly two labels. Use [the transmitter relation](two-shared-predecessor.md), \(O\to X\) meaning that O is dual and X is a high opposed primary at O. Call such a step **sparse** if O has just one predecessor and its primary type opposite the step consists precisely of two nondegenerate closed intervals with low endpoints. This is a condition on the entire opposite state, not a bound on the total number of primary intervals at O.

**Theorem.** There is no backwards infinite walk of transmitters whose steps are all sparse. Consequently, if a high edge exists, every backwards infinite walk supplied by the predecessor theorem contains infinitely many steps whose sources have multiple predecessors or whose opposite primary state fails the two-interval condition.

## 1. Inheritance forces the last two transition patterns

Suppose such a walk exists. Use [growth](two-shared-turn-growth.md), [limiting cells](two-shared-limiting-cells.md), [the no-third-step theorem](two-shared-no-third-step.md), and [inheritance](two-shared-inheritance.md), numbering sites forward, with indices tending to \(-\infty\) at the infinite end. Only numerical subsequences are taken, not limits of translated colorings.

By inheritance §1, an occurrence \(\alpha_2=-1,\alpha_3=+1\) in a block numbered locally from 0 gives a reversed fourth-step recurrence of the selected partition. The [fourth-step theorem](two-shared-fourth-reversal.md) excludes arbitrarily deep occurrences. Hence sufficiently far backwards \(\alpha_i\) is constant: there can be at most one change in a binary sequence forbidding a minus immediately followed by a plus.

If all \(\alpha_i=-1\) on that tail, both partitions recur at displacement four, and the F,S transition signs obey \(f_{i+2}=-f_i\) by inheritance §2. In particular there are arbitrarily deep FSS blocks. In their limits the fourth successor is at e, by [the fourth-step table](two-shared-fourth-reversal.md). The old \(A+g\) first endpoint also tends to e. Thus the two complementary endpoints at the fourth successor would both be strictly within distance 2 of this old endpoint for sufficiently deep blocks, which violates [cell separation](two-shared-limiting-cells.md). The centers are distinct, as in the table proof.

We are left with \(\alpha_i=+1,\ \beta_i=-1\) on the tail. In the three pairs A, B, H order the members of each pair by their inheritance: in A and B take the member from the preceding A first; in H use the inherited order of the preceding B. Then a step has the form
\[
                (a,b;\ c,d;\ l,n)\longmapsto
                (a,n;\ b,l;\ c,d).
\]
This fixes a and cycles the other five positions. Both partitions recur after five steps with the same pair roles. By inheritance §2 the transitions are constant or alternating. Constant S is excluded by [growth §3](two-shared-turn-growth.md).

## 2. Alternating changes of frame

Take deep blocks FSFSF with the notation \(e=e_0,\ k=e_{60},\ R=e_M\) of [the fourth-step table](two-shared-fourth-reversal.md). The fourth successor tends to \(k-R\) with upright frame at 0, so the fifth successor tends to \(Z=e+k-R\), nonzero since \(|e+k|=\sqrt3\). The first old B interval starts at \(e_r\) in the limit, where \(0\le r\le60\). We have
\[
                        |Z-e_r|=|(e-R)+(k-e_r)|<1 .
\]
Indeed the first summand has norm strictly less than 1 and the other at most 1. Their bearings when nonzero are \(-90+M/2,\ 120+r/2\), with angle at least 120. For \(r=0\) and \(M>0\) the first norm is strictly positive and below 1, so the inequality is strict even with the second norm equal to 1. The remaining equality possibility \(r=M=0\) is excluded by [limiting cells §2](two-shared-limiting-cells.md) at an F source.

The recurrence at step five is impossible: the old B endpoint already has two partners, and both new A endpoints of the complementary type would be strictly within distance 2. Here and below the nonzero limiting position ensures distinct actual centers sufficiently far back.

## 3. Constant changes of frame

In an all-F tail, the [flip bound](two-shared-flip-bound.md) gives \(20\le M<60\) and we have \(U\le M\). Put \(p=e_{-60+M},\ D=e-p,\ d=|D|=2\sin((60-M)/2)\). The fifth successor tends to \(e+2D\ne0\) with reversed frame at \(120+M\). The member of H entering the next A is always h, so h and g maintain their names in the five-step return.

The first \(A+g\) endpoint at the new site therefore tends to \(e+2D-p=3D\) by the frame orientation and the vanishing limiting v. Its type is complementary to the old B endpoint at \(e_r\). But
\[
               \max(M,60-M)\le r\le60 ,
\]
by \(a\ge t,\ a\ge60-U,\ a\le r\), with limiting \(t=M\). The angle from \(e_r\) to D, of bearing \(60+M/2\), lies between 0 and 45. Hence
\[
               |3D-e_r|^2\le 1+(3d)^2-\sqrt2(3d)<4,
\]
since \(0\le 3d\le6\sin20<2.1\) and the quadratic is convex. This last contradiction to cell separation proves the theorem.

*Independently checked AI-assisted working proof; not peer reviewed.*
