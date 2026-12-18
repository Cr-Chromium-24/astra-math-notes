# Both ends of the complementary cap saturate

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Use either the shared- or the disjoint-private branch of [the corrected second high neighbor theorem](relay-free-outward-lens-second-high-v2.md), with its exact \(X\)-cap order \(a,b,c\) from \(P\) to \(V\). The proof of that theorem gives \(b\) at \(V\) in the \(Y\)-class (the two possible cap orders at \(Y\) both start with \(b\) at \(V\)). This is a different class from \(b_X\). Also \(r_V\) and \(t_U\) are in the classes of \(X\). All statements below concern the **same** sample. Write \(e_s=(\cos s,\sin s)\) for degree arguments, \(W=q-V=e_\theta\), \(60<\theta<120\); parameterize \(\Gamma_q\) by \(z=q+e_s\). Use \(\theta-180\le s\le60\) on the \(X\)-cap. Its endpoints in increasing angle are \(V\) and \(P\). Set
\[
w=q+e_{\theta-120}=V+e_{\theta-60},\qquad v=q+e_0.
\]

The saturation argument of the preceding theorem at \(P\) applies **also at \(V\)** because the middle hue \(b\) is remote there. Thus the closed supports among the three common hues on the open intervals in the cap are *exactly* as follows:
* \(\theta-180<s<\theta-120\): only \(c\);
* \(\theta-120<s<0\): only \(b\);
* \(0<s<60\): only \(a\).
At \(w\) both \(c,b\) occur, at \(v\) both \(b,a\) occur. These memberships are in the \(X\)-classes since both points are strictly in \(B(X,1)\). For detail, within the open cap all occurrences of the common hues are anchored at \(X\). For the 60 degrees adjacent to either end, its middle hue is impossible at strict subunit distance from the remote \(b\) endpoint and its opposite end hue is unavailable by diameter. The interior between these two arcs can have neither \(a_X\) nor \(c_X\) by diameter from \(P\) and \(V\), respectively. The three common hues cover \(\Gamma_q\). Limit at the two switches, and use the strict diameter to the far endpoint to exclude the third hue. The central interval has strictly positive length \(120-\theta\); \(v,w\) are strictly subunit apart. Endpoints \(P,V\) themselves need not have unique membership.

There are useful exclusions for other hues. On the whole central closed interval \(\theta-120\le s\le0\), the aligned \(t\) cannot occur: the interval is inside \(B(X,1)\), but \(|z-U|>1\) throughout. At \(v\), \(v-U=W+2V\), of length strictly greater than one because \(W\ne -V\). At \(w\), \(|w-U|^2=4-2\sqrt3\sin(\theta-60)>1\). The minimum of \(|q-U+e_s|\) on this interval is at an endpoint, since \(q-U\) has strictly negative vertical component and the direction of its negative (the unique minimum direction on the full circle) is not in this interval in \((-60,0]\). Also \(|z-V|=|W+e_s|>1\) throughout the interval except at its left endpoint \(w\), where equality holds. Hence \(r\) cannot occur except possibly at \(w\). In particular
\[
 \{a,b\}\subseteq S(v)\subseteq\{a,b,h\},\qquad
 \{c,b\}\subseteq S(w)\subseteq\{c,b,r,h\}.
\]
On the **open** central arc the full list is either \(b\) or \(b,h\). Every point there is strictly outside the disk of \(Y\) (the interior of the \(X\)-cap is disjoint from the closed \(Y\)-cap). Therefore any \(h\) at that point is in a different class from \(h_q=h_Y\), with its full nearby support outside the open unit disk about \(q\). This proves that near each interior point of the arc, on the inward side of \(\Gamma_q\), only \(b\) is supported; compact subarcs admit a uniform collar on this side by a finite subcover. The open hue of \(b\) is dense in this collar; the statement is about unique closed support, not the assumption that genuine open hues fill all points.

Thus one of the nonlocal equilateral returns (\(q,v,P\)) is intrinsically low at \(v\); the other (\(q,w,V\)) has rank at most four at \(w\) and cannot be called a third high point without proving simultaneous \(h,r\) there. No claim of a global obstruction or third high neighbor follows.