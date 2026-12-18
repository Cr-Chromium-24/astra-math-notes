# The h-free shared-private return forces a missing color at the other primary

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Use the same fixed dense-open proper six-hue sample without a genuine short relay, in the shared-private branch of [the corrected second high-return theorem](relay-free-outward-lens-second-high-v2.md) and [its private bearing constraint](relay-free-shared-private-bearings-v1.md). Write \(Y=0\), \(X=e_0\), \(U=e_{60}\), \(V=e_{300}\), \(W=e_\theta\) with \(60^\circ<\theta<120^\circ\), \(q=V+W\) in the original open lens, and \(P=X+W\). At \(Y\) the exact list is \(abch\), and at \(X\) it is \(abctr\); the classes of each of \(a,b,c\) at \(Y,X\) are different. Same-hue closed classes have diameter at most one, and distinct classes of any one hue are separated by at least one.

Assume \(h\) is absent at \(P\). The exact return list is then \(abct\): the second high-return theorem forces \(a,b,t\) there, and the shared-private bearing theorem excludes \(r\) at \(P\). Also \(t_P=t_X\). These input conclusions were available before any exclusion in the h-present branch.

Since \(|P-Y|=|e_0+e_\theta|=2\cos(\theta/2)>1\), for each of \(a,b,c\) its class at \(P\) differs from its class at \(Y\). Therefore all three hues are absent throughout \(B(P,1)\cap B(Y,1)\), where an occurrence would be forced into both classes by strict subunit proximity. Now \(P-U=q\), since \(U+V=X+Y=X\), so \(|P-U|=|q-Y|<1\).

The private \(r\) is absent at \(U\): its bearing from \(X\) is \(120^\circ\), outside both permitted intervals \([180^\circ,240^\circ]\) and \([0^\circ,60^\circ]\) in the shared-private bearing theorem. The closed \(r\) support is therefore absent on some neighborhood of \(U\). On the other hand \(h\) is also absent at \(U\), by the original actual h-through at \(Y\) along \(\Gamma_X\) in the corrected second high-return theorem (before any h-present split). For clarity, the actual two short arc germs of \(h\) issuing in opposite directions from \(Y\) along \(\Gamma_X\) are in \(h_Y\). The tangent line there is vertical, and \(U-Y\) has a nonzero vertical component. Thus one germ has points strictly subunit from \(U\), and the other has points strictly superunit from \(U\). A hypothetical h at \(U\) would have to be both in \(h_Y\), by the former points, and out of that class, by the latter.

Take \(z_\epsilon=U-\epsilon e_0\) for positive sufficiently small \(\epsilon\). Then
\[
|z_\epsilon-Y|^2=1-\epsilon+\epsilon^2<1,\qquad
|z_\epsilon-X|^2=1+\epsilon+\epsilon^2>1.
\]
Also \(z_\epsilon\in B(P,1)\) by \(|P-U|<1\), and \(r\) is absent there by its absence near \(U\). The open intersection \(B(P,1)\cap B(Y,1)\) excludes \(a,b,c\) as above. Hue \(t\) is impossible: subunit proximity to \(P\) forces \(t_P=t_X\), whose diameter prohibits extension strictly beyond the closed unit disk about \(X\). Hence closed support coverage forces \(h\) at every \(z_\epsilon\), and closure forces \(h\) at \(U\), a contradiction. Alternatively, since \(h\) is absent on a neighborhood of \(U\), this is already a strict uncovered patch near \(z_\epsilon\).

This excludes the exact \(abct\) return at \(P\) in the shared-private branch. Together with [the separately proved h-present exclusions](relay-free-shared-high-d-uncovered-or-arc-exclusion-v1.md) it eliminates that shared-private branch of the all-outward mixed four–five edge in the fixed relay-free sample. It neither uses the low/high-D analyses nor transfers to the distinct disjoint-private branch, where the shared-private bearing exclusion at \(U\) is unavailable. No arbitrary-plane six-colorability conclusion is claimed.
