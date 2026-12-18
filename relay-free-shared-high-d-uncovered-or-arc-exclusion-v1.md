# The high-D alternative also fails in the shared-private h-present return

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Use the same fixed dense-open proper six-hue sample without a genuine short relay, in the shared-private h-present branch of [the order-four return](relay-free-shared-return-four-and-robust-primary-v1.md) and [the third-return dichotomy](relay-free-shared-third-high-or-robust-return-v1.md). The high-D alternative is the exact list \(acht\) at \(D\). In the notation of these results, with all angles in degrees and \(e_s=(\cos s,\sin s)\),
\[
Y=0,\quad X=e_0,\quad U=e_{60},\quad V=e_{300},\quad
R=e_\theta,\quad q=V+R,\quad P=X+R,\quad
G=e_{\theta+60},\quad D=X+G,\qquad 60<\theta<120.
\]
We use the following facts in this sample, none of which require low D:

* The exact robust lists \(bct\) at \(U\) and \(htr\) at \(q\) give complementary covers \(\{a,h,r\}\) on \(\Gamma_U\) and \(\{a,b,c\}\) on \(\Gamma_q\). These are union coverage, not exclusive memberships. The open \(Y\)-cap on \(\Gamma_q\) has bearings \((120,\theta+180)\), with endpoints \(R,V\).
* \(b_V=b_Y,\ c_U=c_Y,\ h_q=h_D=h_Y\), and \(a_D=a_Y\). The last is by the high-D list and strict subunit proximity to \(Y\). Subscript equality denotes equality of closed short-distance classes: each has diameter at most one, and different classes of the same hue are separated by at least one.
* The whole actual arc \(D\) to \(q\) on \(\Gamma_P\) is in \(t_X\). In \(P+e_s\) coordinates this is \([\theta+120,240]\), traversed with increasing angle from \(D\) to \(q\). In particular the outgoing tangent at \(D\) has bearing \(\theta+210\).

In this proof \(G\) is just a coordinate vector; no membership at \(G\) from the low-D branch is used.

## An actual remote \(r\) arc on the other primary's circle

Put \(N=U+e_{\theta+60}=D+e_{120}\) and \(J=U+e_{180}=-V\). The open \(D\)-cap of \(\Gamma_U\) has bearings \((\theta+60,300)\): \(D-U=G+V\) has bearing \(\theta/2+180\), and the endpoint positions \(U+G\) and \(U+V\) are both unit from \(D\). The open \(Y\)-cap of \(\Gamma_U\) is \((180,300)\). Thus on \(\Gamma_U\) with \(\theta+60<s<180\), a point is strictly inside the \(D\) disk but outside the closed \(Y\) disk. Membership of a or h would require its class from \(D\), equal to its \(Y\) class, and is impossible. Coverage forces the full closed arc in r. Its length in angle is \(120-\theta<60\), so \(N,J\) belong to one r class. This class is remote from \(r_X\) because \(|J-X|>1\); only the equality of the classes of \(J,N\) is needed below.

Define the critical angle
\[
\theta_* =60^\circ+2\arcsin(1/(2\sqrt3)).
\]
It lies strictly between \(90^\circ\) and \(120^\circ\): \(\sin^2 15^\circ=(2-\sqrt3)/4<1/12\), since \(\sqrt3>5/3\), and \(1/(2\sqrt3)<1/2\).

## For the smaller bearings: a hole in plane coverage

Put \(L=D+e_{\theta+120}=X+\sqrt3 e_{\theta+90}\). The four strict distance tests
\[
\begin{aligned}
 |L-Y|^2&=4-2\sqrt3\sin\theta<1, & |L-X|&=\sqrt3>1,\\
 |L-V|^2&=4+2\sqrt3\cos(\theta+30)>1, &
 |L-U|^2&=4+2\sqrt3\cos(\theta-210)>1
\end{aligned}
\]
hold for every \(60<\theta<120\). Also \(L-q=U+2e_{\theta+120}\), so \(|L-q|^2=5+4\cos(\theta+60)>1\). The points \(N,L\) on \(\Gamma_D\) have bearing separation \(\theta\), hence \(|L-N|>1\). Finally
\[
|L-J|=\sqrt3\,|e_{\theta+90}+e_{330}|=2\sqrt3\sin((\theta-60)/2).
\]
For \(\theta<\theta_*\), this is strictly less than one, so \(J\) is a close witness in the r class that also contains the distant \(N\). For the equality case below, allow any alternative witness \(J'\) in that same class strictly subunit from \(L\).

Increase the \(D\)-bearing of \(L\) slightly: take \(Z_0=D+e_s\) with \(s>\theta+120\) sufficiently close. All specified strict tests persist, including the test to the close r witness. The \(t_X\) arc starting at \(D\) has an actual point \(T_*\) strictly subunit from \(Z_0\): its tangent from \(D\) has bearing \(\theta+210\), so its projection onto \(Z_0-D=e_s\) is now strictly positive. Equivalently, squared distance to \(Z_0\) decreases at the start of that arc. Finally move \(Z_0\) a sufficiently small positive distance radially away from \(D\), putting \(Z\) strictly outside the closed \(D\) disk while retaining all strict tests, including \(|Z-T_*|<1\).

At \(Z\), the strict proximity to \(Y\) anchors a,b,c,h in their \(Y\) classes if present; the strict superunit distances to \(D,V,U,q\), respectively, exclude them. Proximity to \(T_*\) and superunit distance to \(X\) exclude t. Proximity to the close r witness and superunit distance to \(N\) exclude r. Thus no closed hue support covers \(Z\); the strict inequalities in fact give a whole open hole. This contradicts plane coverage.

## For the larger bearings: a forced arc longer than the diameter permits

Consider \(Z_s=q+e_s\) for \(\theta+60\le s\le\theta+120\), which is strictly in the \(Y\)-cap of \(\Gamma_q\). For \(s<\theta+120\) in this interval, \(b_Y\) is unavailable by distance strictly greater than one from \(V=q+e_{\theta+180}\). At the two endpoints the distances to the \(c_Y\) witness \(U\) are
\[
|Z_{\theta+60}-U|=2\sqrt3\sin((\theta-60)/2),\qquad
|Z_{\theta+120}-U|^2=4-2\sqrt3\sin(\theta+60)>1.
\]
Indeed the displacement at the first endpoint is \(\sqrt3(e_{\theta+30}-e_{90})\), and at the second it is \(G-\sqrt3 e_{90}\). For \(\theta\ge\theta_*>90\), the vector \(U-q=\sqrt3 e_{90}-R\) has bearing \(\beta\in(0,90)\). On the stated angular interval, \(s-\beta\in(60,240)\); squared distance to \(U\) has only a possible interior maximum, at \(s-\beta=180\), and is strictly monotone on each side of that maximum. If \(\theta>\theta_*\), both endpoint distances exceed one, so c is unavailable throughout. This remains true upon slightly extending the interval below \(\theta+60\); its points stay inside the \(Y\)-cap, and the b exclusion likewise extends. Consequently the complementary cover forces \(a_Y\) along an arc of angular length strictly greater than \(60^\circ\) (including the upper endpoint by closure), contradicting class diameter at most one.

## The critical equality: a second actual r witness

When \(\theta=\theta_*\), the lower endpoint of this \(q\)-arc is exactly unit from \(U\), but all its interior points are strictly superunit from \(U\) by the same strict endpoint/maximum analysis. Hence the entire closed \(q\)-arc from \(\theta+60\) to \(\theta+120\) belongs to \(a_Y\). In particular its endpoint \(B=q+e_{\theta+120}=D-U\) belongs to \(a_Y\).

Now
\[
|J-B|^2=|-2V-G|^2=5+4\cos(\theta+120)>1,\qquad
|J-q|^2=|-2V-R|^2=5+4\cos(\theta+60)>1 .
\]
Along \(\Gamma_U\) just after bearing \(180\) the points are strictly inside \(Y\), still far from \(B\) and \(q\) by continuity; thus a and h are both excluded. The complementary cover forces an actual short extension of the r arc past \(J\), in the same r class as \(N,J\) by subunit proximity to \(J\). At equality \(|L-J|=1\), but the extension has downward tangent at \(J\). Since \(L_y=\sqrt3\cos\theta<\sqrt3/2=J_y\), this tangent has strictly positive projection onto \(L-J\). Hence there is a fixed actual closed-support circle-arc membership \(J'\) of that r class strictly subunit from \(L\). Using \(J'\) as the close witness in the plane-hole construction gives the contradiction also at equality. The witness is a point of the closed support, not a claim of an open-hue point on the circle.

Thus the high-D alternative is impossible in this same shared-private h-present branch. Together with [the independent low-D exclusion](relay-free-shared-low-d-uncovered-point-exclusion-v2.md) this removes the exact list \(abth\) at \(P\) in the shared-private return. It does not transfer to the h-free shared-private alternative, the disjoint-private branch, or the arbitrary-plane six-color problem.
