# Four alternating triple switches in an open semicircle

Use six disjoint open hues with dense union, each avoiding unit distance, and the closed supports, contact edges and activities of the [signed intersection test](signed-four-circle-intersection.md). The other input is its [opposite-sign counterpart](opposite-four-circle-intersection.md). All arcs and comparisons below concern closed supports; no local finiteness is required.

Let
\[
     \alpha<\beta<A<B<\alpha+180,
     \qquad q=e_\alpha,\quad q'=e_\beta,\quad p=e_A,\quad p'=e_B .
\]
The displayed order is literal, not just projective. Assume the following.

* At the origin the exact list is ijcd. At q and q' the exact list is cdh, and every point of each one's unit circle carries at least one of i,j,g. At p and p' the exact list is ijg, and their unit circles are covered by c,d,h. All six letters are different.
* On the unit circle of the origin the following one-sided arms are present, in the order of increasing angle. A pair means both labels through on the indicated side, and a singleton notation requires that label through. Other labels need not be excluded.
\[
\begin{array}{c|cccc}
 &q&q'&p&p'\\\hline
 \text{before}&cd&h&ij&g\\
 \text{after}&h&cd&g&ij
\end{array}
\]
* In suitable neighborhoods of q and q' the c support is on or inside the unit circle of the origin, d on or outside it. At p and p' the corresponding inward and outward labels are j and i.

**Conclusion.** At one of
\[
                    Y=q+p+p',\qquad Y^*=q+q'+p'
\]
an active label has contact degree at most one. Thus the four switches are impossible if at each of these two sites every label in an active pair has at least two contact neighbors. There is **no** assumed bound on the orders of any further intersections.

## 1. Elementary tools

We use the nonstraddling, direction and contact comparisons in the signed intersection test. Three further details follow.

**Crossing.** If a closed rectangle is covered by two closed sets and each of two opposite sides belongs to its prescribed set, their intersection contains a continuum joining the other two sides. On finer and finer triangular grids, assign the prescribed colors on those opposite sides and any permitted color elsewhere. Segments between midpoints of mixed edges in each mixed triangle form paths and loops. The endpoint count on each of the other two sides is odd, so a path joins them. A Hausdorff limit gives the continuum. This applies also in a quadrant of independent local coordinates s,t at a point. If two labels cover the quadrant and each bordering ray belongs to its prescribed label, use the quadrilaterals \(\epsilon\le |s|+|t|\le 2\epsilon\) there. The two labels then have a contact edge at the point.

**Three-label circles.** If an exact triple has all three contact edges, its unit circle is covered by the three complementary labels. Otherwise on a short open subarc only the central labels are possible. A shorter open subarc has constant exact list by finiteness and closedness. Singletons and pairs are impossible by the elementary comparisons. All three cannot be through either: a small punctured ray at the center perpendicular to an interior radius strictly straddles against the subarc, excluding all three labels.

**Pinning.** Let x be a point of an actual common two-label arc on \(\Gamma_z\), possibly its endpoint. Let \(u\in\Gamma_x\cap\Gamma_y\) be a transverse intersection. Suppose \(\Gamma_y\) locally at u is covered by the two labels (one suffices at each point). Then \(z=u\). Indeed for v on a sufficiently short initial piece of the common arc at x project v to the intersection of \(\Gamma_v\) and \(\Gamma_y\) near u. The projection must be constant: at a point strictly between two different projection values the distances to their preimages straddle one. Here the signed distance comparison along \(\Gamma_y\) is locally strictly monotone with the same orientation for all these v, by transversality. This would exclude both labels, contrary to coverage. Thus the piece lies on \(\Gamma_u\) as well, proving the claim.

## 2. The four translated corners

Put
\[
   D=q+p,\quad E=q+p',\quad D'=q'+p,\quad E'=q'+p'.
\]
A corner is a transverse intersection, for example of \(\Gamma_q,\Gamma_p\) at D. Each carries at least two labels from cdh and two from ijg: otherwise one label on the corresponding covering circle would be through against the other center. Each retains h and g, since otherwise pinning using the cd or ij arm at the original point would identify the corner with the origin.

At q the arms of \(\Gamma_D\) toward \(A-90,A+90\) have d,c respectively. Indeed they go outside and inside the original unit disk, removing c,d respectively; h alone is impossible since D retains h. Similarly \(\Gamma_E\) uses directions \(B-90,B+90\), and the primed versions at q' are identical. At p the arms of \(\Gamma_D\) toward \(\alpha+90,\alpha-90\) have i,j respectively, and \(\Gamma_{D'}\) uses \(\beta+90,\beta-90\). The analogous assertions hold at p'.

These true directions with the original one-sided arms give the exact lists
\[
           S(D)=jchg,\quad S(E)=idhg,\quad
           S(D')=idhg,\quad S(E')=jchg .
\]
For example at q the lower cd direction \(\alpha-90\) points away from D and E. But the d direction \(B-90\) points toward D, and the c direction \(A+90\) toward E. Therefore D lacks d and E lacks c. At q' the upper cd direction points toward both corners, reversing the exclusions. At p the lower ij direction \(A-90\) points toward D and D', but \(i:\beta+90\) points away from D and \(j:\alpha-90\) away from D'. At p' the upper ij arm reverses these exclusions.

Here is explicit bookkeeping for all further signs. Near each corner use the signed circle coordinates of the two summands, with − for interior and + for exterior. In the table q denotes the q or q' summand (cdh group), p the p or p' summand (ijg group). For a row and column of the table, an entry labels the only possible member of the indicated two-label group on that strict side. Thus for example at D, h is the only possible cdh label on the inner side of \(\Gamma_q\).
\[
\begin{array}{c|cc|cc}
 & q_- & q_+ & p_- & p_+ \\\hline
 D & h&c&j&g\\
 E & h&d&g&i\\
 D'& d&h&i&g\\
 E'& c&h&g&j
\end{array}
\]
These restrictions follow from the original before and after tangents at the two summands. Each bordering arm in a quadrant carries the indicated label of the other coordinate by complementary coverage. Hence by crossing all four mixed pairs are contact edges at the corner. In addition the two indicated labels from the first group occur on the two arms through the corner of the circle of the p summand, and the other two on the circle of the q summand. Explicitly the following tangent directions are true, in order of the column headings:
\[
\begin{array}{c|rrrr}
 &i\text{ or }j &g & c\text{ or }d & h\\\hline
 D&A+90&A-90&\alpha+90&\alpha-90\\
 E&B-90&B+90&\alpha+90&\alpha-90\\
 D'&A+90&A-90&\beta-90&\beta+90\\
 E'&B-90&B+90&\beta-90&\beta+90 .
\end{array}
\]

## 3. The outer and inner translated pairs

Put \(X=p+p'\), \(Y=q+X\), \(Y'=q'+X\). The vector from D to Y is p', from E to Y is p; likewise with primes. At D the directions of j,c in the last table point toward Y and those of h,g away. At E the inward labels are i,d and the outward h,g. At D' the inward labels toward Y' are i,h and the outward g,d; at E' the inward are j,h and the outward g,c.

For clarity, on \(\Gamma_Y\) near D the direction \(B-90\) increases both signed coordinates of §2 and its opposite decreases both. Near E the direction \(A+90\) increases the q coordinate and decreases the p' coordinate. The same signs apply at the primed corners for \(\Gamma_{Y'}\). This gives precisely
\[
\begin{array}{c|cc}
 & B-90 & B+90\\\hline
 D & gc & jh\\
 D'& gh & id\\\hline
 & A+90 & A-90\\\hline
 E & gd & ih\\
 E'& gh & jc
\end{array}
\]
as allowed lists. Thus the signed intersection test applies at Y and its opposite-sign counterpart at Y'.

Suppose the active degree rule holds at Y. We claim the exact ijg alternative of the first test is impossible. If Y has that list, it has all three contact edges: in the signs of the two circle comparisons at Y with D and E, the quadrants \((-,+),(+,-),(+,+)\) are purely j,i,g. This gives jg and ig on their common rays, and crossing the remaining quadrant gives ij. Its unit circle is therefore covered by c,d,h by §1.

But Y is within strictly positive distance less than two of q'. To see this put \(u=(B-A)/2,\ v=(\beta-\alpha)/2,\ L=(A+B-\alpha-\beta)/2\). Then \(u+v<L<180-u-v\), so
\[
 \frac{|Y-q'|^2}4 =\cos^2u+\sin^2v-2\cos u\sin v\sin L <1
\]
by \(\cos u\sin L>\cos u\sin(u+v)=\sin v+\sin u\cos(u+v)\). Positivity follows from \(\cos u>\sin v\).

Every transverse intersection of \(\Gamma_{q'}\) with \(\Gamma_Y\) must be one of \(0,D',E'\). Indeed, at q' the pairs cd,dh,ch have actual common arcs on the three circles centered there, respectively. For dh and ch this follows from the two-arm computation in §2: on the arm with that binary it and h are both compulsory against the corner retaining them. If an intersection carries just two of c,d,h, apply pinning. It cannot carry just one by transversality and the coverage of \(\Gamma_Y\). If it carries all three, the circle about this intersection near q' admits no singleton or open triple arm. Thus it has exact pair subarcs arbitrarily near q'. Project each subarc onto the corresponding covering circle used for that pair: use \(\Gamma_p\) near D', \(\Gamma_{p'}\) near E', and \(\Gamma_p\) near the origin for cd. On each such covering circle only that pair among cdh is available near the stated pole. The projection argument of §1 makes each short common subarc lie on a unit circle whose center tends to the corresponding pole. Its circle center was the intersection, so the latter is that pole. This bounds the possibilities in every case.

The two intersections give Y by reflection of q' in their midpoint. They allow only \(p,p',Y'\), none equal to Y. This proves the claim.

## 4. The common-slot obstruction

We therefore have \(cdh\subseteq S(Y)\subseteq ijcdh\), and true \(c,h:B-90\) and \(d,h:A+90\) at Y. The two h directions point respectively away from and toward X, so X lacks h. At p the true \(i,j:A-90\) point away from X, while \(i:\beta+90\) points toward it. Similarly \(g:A+90\) points toward X and \(g:\alpha-90\) away: the latter holds since at p on \(\Gamma_D\) the arm toward \(\alpha-90\) needs j and g together. Consequently X admits only j,c,d.

On \(\Gamma_Y\) near X toward \(\alpha-90\), the interior of the p disk excludes j. Only c,d remain, both required. Now the second alternative of the opposite-sign test at Y' would give true \(c:B-90,\ d:A+90\) there. Their strict opposite projections toward X would confine c,d near X to opposite closed sides of \(\Gamma_{Y'}\), impossible for their common arc on \(\Gamma_Y\).

Thus Y' has exactly ijg, with \(i:A-90,\ g:A+90\) true, by the opposite-sign test. It also has all three contact edges: use the same quadrant argument as for Y, with D' and E' in place of D,E and i,j interchanged.

## 5. Reflection and the contradiction

Assume the active degree rule also at \(Y^*=q+q'+p'\). Reflect the plane and use in the order of the four original points the reversed order \(p',p,q',q\). In the roles \(c,d,h,i,j,g\) put \(j,i,g,d,c,h\) respectively. The order, arms, covers and radial roles are exactly as required. The first translated site of this reflected configuration is \(Y^*\), so §§1–4 give the other site
\[
                        V=q+q'+p
\]
with exact list cdh and all three contact edges. Its circle is ijg-covered.

This fails near \(D'=q'+p\). Both at p and at \(Y'\) there are true \(i:A-90,\ g:A+90\). These point respectively toward D' and away, using \(D'-p=q'\) and \(D'-Y'=-p'\). Consequently near D' the label i requires the closed interiors of **both** unit circles about p and \(Y'\), and g requires the closed exteriors of both. On \(\Gamma_V\) near D' the tangent \(\alpha+90\) goes outside the p disk and inside the \(Y'\) disk, since its dot products with \(q'\) and \(-p'\) are strictly positive and negative respectively. Neither label is possible, and D' lacks j. This contradicts the cover and proves the conclusion.

---

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
