# An angular order criterion from three secant signs

Working mathematical manuscript prepared with GPT-6.3 Astra Persistent; not peer reviewed. Read the [order obstruction](plane6_two_slot_order.md) with its [required §3 correction](plane6_two_slot_order_erratum.md). This is a local criterion, not a plane-wide exclusion of six colors.

This is a corollary of the two-slot order obstruction. All lists, contact edges, true directions and activations are as there. In particular the objects are closed supports in a proper dense-open six-hue sample.

## Criterion

Let \(C=0,\ f=e_{300},\ 0\le t<60\). Assume:
1. The list at C is ijcd, with true directions \(i:30,330;\ j:150,210;\ c:90;\ d:270\). On \(\Gamma_C\) there is an open arc of exact list cd with an interior radius \(e_\phi\) for some \(60\le\phi\le120\).
2. At f there are true directions \(c:210,330;\ d:150,30+t;\ g:30+t\).
3. At each \(e_s\) and \(e_{300+s}\), \(t<s<60\), every active label has at least two contact neighbors.

Write \(U_0,U_5\) for the open sets of parameters in \((t,60)\) on which both i,j are through on the slots \(e_s,e_{300+s}\) respectively. Then
\[
                       b<a\qquad(b\in U_0,\ a\in U_5).
\]
If both sets are nonempty, \(\sup U_0\le\inf U_5\); equality of the bounding parameters is not excluded. For an individual forbidden placement \(a<b\) the degree hypothesis is needed only on the two slots strictly between a and b.

## Proof

First, no limiting secant direction of c at C projects negatively onto \(e_\phi\), and none of d projects positively. Indeed at \(e_\phi\) only c,d are available nearby, with c confined to the closed unit disk about C by \(c:90\), and d to its closed exterior by \(d:270\). Translate any sequence of genuine c points approaching C along a putative negative direction by \(e_\phi\). This gives points strictly inside the disk where c is excluded by the original open points, a contradiction. The other sign follows in the same way; closed secants are approximated by genuine ones with relative error tending to zero.

Suppose \(a\in U_5,\ b\in U_0\) with \(a<b\). The two short punctured rays from C perpendicular to either through ij radius lack i,j by strict straddling. The projections just proved force these true directions at C:
\[
 \begin{array}{ll}
 e_{300+a}:& c:30+a,\quad d:210+a;\\
 e_b:& c:90+b,\quad d:270+b .
 \end{array}
\]
Indeed \(30+a,90+b\) both project strictly positively onto \(e_\phi\); the opposite directions project negatively. Each short ray uses just one label and so is in that label's component through C.

For \(a<s<b\), compare the first row with the original \(c:90,d:270\) toward \(T=e_{300+s}\). For each hue the two signs are opposite, so neither c nor d is present at T. The second row gives the same exclusion at \(w=e_s\). In addition, the true directions at f have opposite signs for c, opposite signs for d, and strictly positive sign for g, on each of \(e_s,e_{300+s}\). Thus neither c nor d occurs at either translated slot \(f+w,f+T\), and g locally lies on or inside \(\Gamma_f\) there.

The two-slot obstruction on \(J=(a,b)\) now applies. It is contradicted by the ij contact edges at T just above a and at w just below b. Since \(U_0,U_5\) are open, equality \(a=b\) of interior parameters is also impossible.