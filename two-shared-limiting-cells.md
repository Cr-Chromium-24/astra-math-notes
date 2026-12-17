# Complementary-cell separation and limiting charts

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the growth theorem](two-shared-turn-growth.md) for a backwards infinite chain, indexing forward as \(O_i\to O_{i+1}\) with \(i\to-\infty\) at the infinite end. At every site assume the sparse hypotheses of that result: one predecessor and exactly two intervals, with low ends, of the primary type opposite the outgoing step. We may discard a bounded number of sites at the forward end. Use the chart notation there, with \(U=-u\) and angles in degrees.

## 1. Cells of a chart

The chart consumes two unordered partitions of the six labels into complementary triples:
\[
              A+h\mid B+g,\qquad A+g\mid B+h .
\]
Each is realized by two low primary endpoints of each type:
\[
\begin{array}{c|c|c}
 &\text{A endpoints }q,q' &\text{B endpoints }p,p'\\\hline
 A+h & -U,180+v' &240+b,300+c\\
 A+g & v,180+u' &r,60+a .
\end{array}
\]
The entries are bearings, with c in the table an angle. Call the four endpoints of each partition a cell. They are robust triples, and any A endpoint partners both B endpoints. By [the midpoint obstruction](two-shared-midpoint-cell.md) both B endpoints have degree two and both A endpoints have degree three. Indeed the B endpoints are opposite ends of one interval of length below 60, of opposite effective signs. At origin \(O_i=0\), treating p and q as unit vectors, the complete set of partners of q is
\[
                              p,\quad p',\quad q+p+p'.
\]
The analogous formula holds for \(q'\).

**Separation.** Between cells for one unordered partition with **distinct centers**, all endpoints are distinct. Endpoints of complementary types from different cells are at distance at least 2 if at least one is a B endpoint. If both are A endpoints the only exception at distance below 2 is the listed supplementary partner \(q+p+p'\) (in the old frame).

To check this, B and A endpoints differ in degree. A B endpoint cannot be repeated: its only partners are the two indicated A endpoints, so three distinct points would lie on both circles. If q were an A endpoint in both cells, the two partners in the second cell would include at least one of \(p,p'\). This would repeat a B endpoint. The distance assertions now follow from the definition of partners and the complete lists above.

## 2. Deep backward limits

Use S for a same-handed step of the growth theorem and F for a changed-handed step. In the old coordinates the new frame bearing and the orientation for interpreting its angles are
\[
\begin{array}{c|cc}
&\text{bearing of next forward direction}&\text{orientation}\\\hline
 S&240-t_1&+\\
 F&120+t_1&- .
\end{array}
\]
Here and below subscript 1 means the next site. These are frame transitions: the step itself starts at 0 and ends at \(e_0\). In S the next outgoing primary pair is J (containing g), in F it is I (containing h).

By the growth theorem \(m_i=\min(a_i,v'_i)\) has a limit \(M\in[0,60)\) backwards. In any fixed finite block moving arbitrarily far backwards, pass to a subsequence with step types and label choices fixed, and all angular parameters convergent. Use rigid frames based at the start of each block. We take limits only of **coordinates and closed numerical inequalities**, not of the sample or its supports. The following statements about parameters in such blocks refer to their limits.

* All v and c are zero. At an S transition \(t_1=0\). At an F transition \(t_1=v'=M\).
* At an F transition with \(M=0\) we have \(a=b=r=60\) and \(U=0\) at its source.
* At two consecutive F transitions, \(b=60,\ U\le M\) at the first source. At the destination of the second transition, \(0\le u'\le M\).

Indeed S gives \(m_1\ge m+t_1\), and F gives \(m_1\ge t_1\ge v'+c_1\ge m+c_1\), before taking limits. Thus \(0<v_1<c_1<t_1\) gives the first assertion, also for the first member of a block by extending it one step backwards.

From the first cell in §1 the midpoint obstruction gives
\[
                             v'-U>b+c-60
\]
in each actual chart: the two directions of \(p+p'\) and \(q-q'\) modulo 180 are \(90+(b+c)/2\) and \((v'-U)/2\), with difference strictly between 0 and 180 and projective separation above 60. At F with \(M=0\), in the limit \(U\le60-b\), whereas \(60-U\le a\le b\). Thus \(a=b=60-U\). The lengths of the two vectors in that midpoint test both tend to \(2\cos(U/2)\), and their limiting projective separation is 60. The smaller norm of their sum and difference must be at least 2 by that same test, so \(2\cos(U/2)\ge2\), forcing \(U=0\) and then \(r=60\).

For consecutive F transitions, \(v'_1\ge t_1+60-b\) gives \(b=60\) at the first source. The displayed midpoint inequality yields \(U\le M\) there. Finally at **any** actual F transition
\[
                                  u'_1\ge t_1-t .
\]
Indeed the new opposite A interval is I, containing h. In old coordinates it includes bearing 300 and extends up to \(300+t_1-u'_1\). On the old circle, immediately above the predecessor direction \(300+t\), h is through by [growth §1](two-shared-turn-growth.md), hence forbidden by transverse comparison at the corresponding bearings on the new circle. This proves the inequality. Passing to the limit for the second of two F transitions gives \(u'_1\ge0\) in its destination, while always \(u'_1\le t_1\).

*Independently checked AI-assisted working proof; not peer reviewed.*
