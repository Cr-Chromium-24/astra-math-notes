# The two crossed pairs at a signed 12 site in 229119

Work in the relabeling of [the projected start](229119-projected-start.md), with forbidden palettes \(156,256,346,456\). Use [the nine sweeps](229119-complementary-five.md) first and then **one more sweep from 6 to 4**, before all signed constructions: switch the open portion of genuine 6 with no closed 4 at unit distance, as in §1 there. This is legal since a changed triangle is entirely nonguard. The witnesses already acquired by \(4,5,6\) in \(1,2,3\) persist: every new 4 point was a 6 point with those witnesses, and the three target hues are unchanged. Thus the results of the previous preparation continue to apply, and every point of \(F_6\) now sees \(F_4\) at distance one. As before, take the interiors of the resulting closures.

A **thin** site here means a signed \(12\) site not marking 3 whose generic slots do not all contain precisely one of \(4,5\). The two hub charges, local transfer and nondegenerate common continua are as in [the signed families](229119-signed-activation.md) and [the clopen endpoint result](clopen-two-sided-charge.md), including the case with 2 primary. By [the contracted alternative](229119-contracted-alternative.md), choose the two extra nonzero incident edges \(hd,sc\), where \(h,s\) are the hubs \(1,2\) in either order and \(b,c,d\) are the leaves \(3,4,5\) in some order. There are **both** active exact pairs
\[
                       I=hc,\qquad J=sd .
\]
Use \(B\) for any slot containing \(b\), and \(p=0\) for the thin center. Let \(u,v,w\) be limiting unit secants of the nondegenerate compact common continua
\[
       p\in K_0\subset F_h\cap F_s,\quad
       p\in K_v\subset F_h\cap F_d,\quad
       p\in K_w\subset F_s\cap F_c .
\]
By [the component comparison](one-component-literal-pair.md), projections onto any interior \(I\) radius have signs \(+,+,-\) up to common reversal, and onto \(J\) have signs \(+,-,+\) up to common reversal. All limiting secants of both hues in each of those exact pairs have strict opposite projection signs by the same lemma since their two components are nontrivial. For a continuum meeting a radius in the sense that one of its hues is supported at the rim point, a strictly positive projection of its limiting direction puts the whole continuum within distance one of the rim point; a negative one puts the whole continuum at distance at least one. Indeed a point sufficiently close to zero on the approach gives a strict comparison, and nonstraddling extends it. A limiting secant of a hue cannot project to zero on an interior radius of an open arc of that hue, since perturbed radii would straddle one against sufficiently short secants.

## 1. A word list and the exceptional charts

Use [the verifier](verify-229119-thin.js). Its first part produces the unpruned families of [the signed angular calculation, §1](229119-signed-activation.md). Take the signed \(12\) records with no forced mark, both exact pairs available and at least one word not alternating \(4,5\) oppositely. The first restriction follows from [the contracted alternative, §2](229119-contracted-alternative.md): any record with a forced mark other than the excluded 3, and without forced 3, would have only opposite-\(45\) words. There are 128 records on 32 graphs.

For this check alone write \(h=1,s=2,c<d\) by exchanging hubs and the names of the pairs as necessary. All words are of one of the following forms, up to rotation and reversal:

* **Ordinary:** alternate \(B\) with choices of \(I,J\); or have a form
\[
              I,J,B,I,J,B;\qquad I,J,I,B,J,B;\qquad J,I,J,B,I,B.
\]
* **Exceptional:** the only possibilities outside those forms are
\[
\begin{array}{c|c|c|l}
 I&J&G_p\ \text{mask}&\text{word}\\ \hline
 13&24&149&(25,46)^3\\
 14&25&6185&3,14,23,Y,13,25,\quad Y=45\ \text{or }456 .
\end{array}
\]
Here a string of digits in a slot is its exact support. In particular the first graph is \(\{12,14,23,34\}\) on \(1234\), and the second is \(\{12,15,24,46,56\}\) on \(12456\). The numerical masks use the edge order of the verifier. Exchanging the hubs gives the symmetric assertions.

## 2. The second exceptional row is impossible

Let \(e_j\) be the vector of angle \(60j\) degrees and \(t_j\) its counterclockwise quarter-turn, after orienting this row as displayed. At \(p\), the narrow sectors of both tangents to axes \(0,1,2\) can carry only
\[
              T_0=12,\qquad T_1=25,\qquad T_2=14
\]
respectively, by [the bilateral tangent test](98047-simultaneous-arc-centers.md). To see the lists directly, a tangent at axis \(i\) avoids the labels of slots \(i,i+3\) by transversality. At axis 0 the remaining 6 in the case \(Y=45\) is impossible: for the slot \(Y=45\) and neighbor \(23\) a 6 would require a common guard-link neighbor of \(4,5\), which does not exist. At axis 1 the slot \(13\) opposite \(14\) has neighbor \(Y\) and needs a common guard-link neighbor of \(1,3\), namely 2, absent in \(Y\). At the \(25\) axis the corresponding \(23\) slot needs 1, absent in \(Y\). These exclusions give the stated upper lists.

Write \(\epsilon\) for the strict projection sign of \(F_1\) secants on \(e_1\), and \(\eta\) for that of \(F_2\) on \(e_5\), using the active slots \(14,25\). The signs of \(F_4,F_5\) there are \(-\epsilon,-\eta\) respectively. Necessarily \(\epsilon=\eta\), for otherwise one of the two rays \(\pm t_0\) forbids both labels in \(T_0\). Now sufficiently short positive multiples of \(\epsilon t_1\) are genuine 5, since the projection on \(e_5\) has sign \(-\epsilon\), excluding 2 in \(T_1\); sufficiently short positive multiples of \(\epsilon t_2\) are genuine 4 by the projection on \(e_1\), excluding 1 in \(T_2\). The sectors may be shrunk to impose the strict signs, since otherwise a contrary limiting direction would exist. Both rays thus lie in the respective components through zero.

These genuine inclusions hold also on sufficiently narrow sectors about the two rays. Choose a direction \(a\) in the 4 sector, as close as needed to \(\epsilon t_2\), with \(a\cdot e_2\) of sign \(-\epsilon\). This is possible since \(t_2\perp e_2\). Let \(y\) be a sufficiently short positive multiple of \(a\). At \(y+e_2\) only 2 or 3 is available. Its distance excess over one from zero has sign \(-\epsilon\). A fixed small point of \(K_0\) close to zero gives the **opposite** comparison for all sufficiently small \(y\), because its projection on \(e_2=-e_5\) has sign \(-\epsilon\). So 2 is impossible there, and the point is genuine 3. At \(y+e_3\), 4 is excluded by genuine 4 at \(y\), while 6 is excluded by \(346\) on the triangle with \(y,y+e_2\), using a small translation if necessary. Thus \(y+e_3\) is genuine 5. But \(a,\epsilon t_1\) both project with sign \(\epsilon\) onto \(e_3\). Its translate \(y+e_3\) therefore has opposite distance comparisons to zero and to a fixed sufficiently small point on the 5 ray \(\epsilon t_1\) when \(y\) is sufficiently small. This contradicts nonstraddling on the 5 component.

Hence only the first exceptional form need be retained. When discussing that form we use \(h=2,c=4,s=1,d=3,b=5\), so \(I=24,J=13\) and the exceptional word is \((hb,c6)^3\). The letter \(J\) denotes the pair, not the quarter-turn.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
