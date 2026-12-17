# A signed intersection test for two four-label circles

This is a local result for six disjoint open hues with dense union in the plane, each avoiding distance one. Use their closures as supports. Write \(S(P)\) for the list at P, \(\Gamma_P\) for the unit circle about P, and \(e_\theta\) for unit vectors in degrees. A contact edge at P means common nondegenerate compact connected sets of the two closed hues in every neighborhood of P. A pair at P is active if both labels occur at P and are the exact list on an open arc of \(\Gamma_P\). A true direction is a limiting secant direction of the component in the given hue through the point.

## Geometry

Let \(0<B-A<180\), and
\[
 D=Y-e_B,\qquad E=Y-e_A .
\]
Use six distinct labels \(i,j,c,d,g,h\). Suppose:

1. \(S(D)=jchg,\ S(E)=idhg\). At D the pairs jc, jh, gc, gh are contact edges. At E the pairs id, ih, gd, gh are contact edges.
2. At D both j,c have true directions strictly toward Y, both h,g have true directions strictly away. At E the corresponding inward labels are i,d, outward h,g.
3. The two short punctured arms of \(\Gamma_Y\) near D allow only the following labels, and likewise near E. Directions refer to tangent rays at the indicated point.
\[
\begin{array}{c|cc}
 &\text{first side}&\text{opposite side}\\\hline
 D & (gc,\ B-90)&(jh,\ B+90)\\
 E & (gd,\ A+90)&(ih,\ A-90).
\end{array}
\]
An allowed pair here bounds the list from above; neither label is presumed to occur.

Then one of the following holds:
* \(S(Y)=ijg\) exactly;
* \(cdh\subseteq S(Y)\subseteq ijcdh\), and \(\Gamma_D\) has ch through immediately from Y in direction \(B-90\), while \(\Gamma_E\) has dh through in direction \(A+90\);
* g is active at Y and has **at most one** contact neighbor there.

In particular the third alternative is impossible under the active degree-two rule at Y. No hypothesis bounding the order of Y is required.

## Proof

A point of a closed hue cannot straddle unit distance strictly on a connected subset of the same hue: approximate the point genuinely, keeping both comparisons, and apply continuity. A genuine point cannot be unit from the same closed hue by translating the point by the displacement used to approximate the closed neighbor. This also holds at a singleton list by local density. Thus an inward true direction at D confines the corresponding support near Y to the closed disk of D, and an outward direction to its closed exterior. The analogous implications hold with E.

An active pair cannot be a contact edge. Indeed a small ball about an interior point of the exact arc allows only the pair. Take a common continuum sufficiently close to the center. Choose two distinct points in it, and a point on the unit circle of the first in that ball but off the unit circle of the second. Perturb slightly to give strict opposite comparisons on an open subball. This would exclude both hues there.

Use the two signed coordinates \(s=|x-D|^2-1,\ t=|x-E|^2-1\) near Y. They are independent. The three open quadrants
\[
              (-,+),\quad (+,-),\quad (+,+)
\]
admit only jc, id, hg respectively. Thus at least one label from each pair belongs to \(S(Y)\).

Here is the key comparison. If g and c both occur at Y, the first arm at D in hypothesis 3 must carry both, since a singleton there is impossible. Thus gc activates at Y and g has a true direction \(B-90\) at D. On \(s=0,\ t>0\) close to Y the radius from D is \(B-\epsilon\) for a small positive \(\epsilon\). The new g direction points strictly toward this radius, while the old outward g direction points away. So g is absent there. In particular gj is not a contact edge at Y: any common point nearby would require \(s=0,\ t\ge0\) by the signed roles. If h were absent at Y, only j,c would remain on this arm of \(\Gamma_D\). Both would be necessary, contradicting their contact edge at D. Likewise if g,d occur at Y, gd activates, gi is not a contact edge, and h is compulsory at Y.

If h is absent at Y, these implications forbid c,d and leave just ijg by the quadrant test. Suppose instead h occurs. We show that c and d are then compulsory. If c were absent, j would occur. The opposite arm at D of hypothesis 3 gives jh active at Y and true \(j:B+90\) at D. This new direction points away from the radii \(B-\epsilon\), contrary to the old strict inward direction. Thus on \(s=0,\ t>0\) j is absent. Only g,h remain since c is absent. This contradicts their contact edge at D. Similarly d is compulsory.

When g and h both occur, the key comparison now removes c,d,i,j as possible contact neighbors of g, proving the last alternative. Otherwise g is absent, so on \(s=0,\ t>0\) only j,c,h are possible. To see that ch is through here, note that if j occurs at Y it is excluded on the arm by the same \(B+90\) comparison just used. Thus only c,h remain, both necessary against D. Similarly dh is through on \(t=0,\ s>0\). This proves the second alternative.

---

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
