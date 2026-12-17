# The opposite signs at a second four-circle intersection

Use the definitions and elementary comparisons of [the signed intersection test](signed-four-circle-intersection.md). Keep
\[
             0<B-A<180,\qquad D=Y-e_B,\quad E=Y-e_A .
\]
This time use these data:

1. \(S(D)=igdh,\ S(E)=jgch\). At D the contact edges include id and gd, and at E they include jc and gc.
2. At D the labels i,h have true directions strictly toward Y and g,d strictly away. At E the inward labels are j,h and the outward ones g,c.
3. On the two short punctured arms of \(\Gamma_Y\) at D, only gh are allowed toward \(B-90\), only id toward \(B+90\). At E only gh are allowed toward \(A+90\), only jc toward \(A-90\).

Then at least one of the following holds:

* \(S(Y)=ijg\) exactly. At Y the true directions \(i:A-90,\ g:A+90\) exist.
* c is through on \(\Gamma_D\) immediately from Y in direction \(B-90\), and d through on \(\Gamma_E\) immediately from Y in direction \(A+90\).

No degree assumption is needed at Y.

## Proof

Write \(s=|x-D|^2-1,\ t=|x-E|^2-1\). Near Y the labels i,d require \(s\le0,s\ge0\) respectively, j,c require \(t\le0,t\ge0\) respectively, h requires both nonpositive and g both nonnegative. The arm \(s=0,\ t>0\) starts from Y in direction \(B-90\); call it the positive arm at D. The other arm has \(t<0\). Similarly the positive arm at E starts in direction \(A+90\).

If g is absent at Y, it is absent on the short positive arms. The same holds if g,h are both retained: on \(\Gamma_Y\) at D the gh side in hypothesis 3 then carries both. The new true direction \(g:B-90\) at D points strictly toward every nearby radius \(B-\epsilon\) of the positive arm, contrary to the original outward direction. Similarly at E. In either case c is compulsory on the positive arm at D: besides c only i,d are available, and id cannot occur alone throughout an open subarm because it is a contact edge at D. Similarly d is compulsory on the positive arm at E, giving the second alternative.

It remains that g occurs but h does not. The negative arm at D now permits only i,d,j, so j is through by the same id edge. Similarly i is through on the negative arm at E. If d occurs at Y, hypothesis 3 forces id together toward \(B+90\) at D. The new direction \(i:B+90\) points strictly away from the positive arm there, so i is absent on that arm. Besides c only g,d remain. Their edge at D forces c through. Symmetrically c at Y forces d through on the positive arm at E. Thus either binary c or d at Y gives both claims of the second alternative.

Otherwise Y has exactly ijg, and g is necessary on the positive arm at E: the only other possible label j cannot occur alone. Together with the negative arm at E this gives the two listed true directions.

---

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
