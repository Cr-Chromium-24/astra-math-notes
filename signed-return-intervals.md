# Limiting the number of return intervals on a signed unit circle

This is a conditional corollary of the two-window degree obstruction. It counts **all** relevant open components; it assumes neither a first loss nor a last switch nor the behavior of intervening arcs. Angles are in degrees. Use the six closed supports, contact edges, true directions and notation \(e_s,\Gamma_p\) of that obstruction. A through pair means the two labels are both present on the stated arc; extra labels are allowed. An exact pair excludes extra labels.

## Statement

Write \(C=0,\ x=e_0,\ f=e_{300}\). Let \(p,r\) be the two other labels besides \(i,j,h,g\), in either order. Take \(0<a,t<60\), and put
\[
 Q=e_{60+a},\quad N=x+Q,\quad m(s)=x-e_{60+s},\quad B(s)=x+e_{60+s}.
\]
Make the following local assumptions.

* At C there is a true \(j:210\). At x the list is \(ijhg\), the contacts ig,hg are edges and the following directions are true:
\[
 i:90,\quad j:90,330+a,\quad h:330,\quad g:210-\eta
\]
for arbitrarily small positive \(\eta\).
* At f the list is \(prg\), every point of \(\Gamma_f\) carries at least one of i,j,h, and the following directions are true:
\[
 p:210,330,\qquad r:150,30+t,\qquad g:30+t .
\]
* \(S(N)=jhgr\), where \(j:330+a,270\) and \(h:90\) are true at N. At Q there is a true \(r:330+a\). Put \(\sigma\) equal to the supremum of the projected angles of **exact** jh open arcs on \(\Gamma_N\) (reduce each interior radius modulo 180 into \([0,180)\), using supremum 0 for an empty set).
* At the tested m sites, any supported hue that participates in a central exact pair on an open arc of that site's unit circle has at least two contact neighbors at that site.

Put
\[
 D=(\max(a,t),\ \min(60,\sigma-60)),\qquad
 T=\operatorname{int}_D\{s\in D:i,h\in S(m(s))\}.
\]
Here an interval written with the right endpoint below the left is empty.

**First conclusion.** At any left endpoint \(b\in D\) of a component of T, if any earlier through ih interval on either m or B has a parameter \(\ell\in(0,b)\), then
\[
                         S(m(b))=ihr
\]
exactly. The earlier interval need not lie in D.

**Counting conclusion.** Suppose also there is a site \(A=x+e_u\), \(0<u<60\), with the edge gp and true \(j:270,90+u\). Assume any exact ihr site of the form \(x+e_\xi\) with \(\xi\bmod180\in(u,180)\) has its unit circle covered by j,g,p. Then T has **at most two components**. It has at most one if **every** component has its left endpoint strictly in D and has such an earlier ih interval. If a qualifying exact ihr site **outside** \(m(D)\) is already present, for example at \(B(\beta)\), \(0<\beta<60\), then no new left endpoint as in the first conclusion is possible; in particular T has at most one component and has no restart strictly inside D after any earlier ih interval on either row.

The auxiliary coverage assumption on exact triples is stated separately; it follows, for example, for a triple with all three contact edges. For the counting conclusion no exact triple at A is needed.

## Why the two windows recur

Fix such a left endpoint b and \(\ell<b\) interior to an earlier interval. The ray from x toward \(150+\ell\) is perpendicular to an interior ih radius, so it excludes both i,h close to x by strict straddling, whether the radius was on B or on m. This ray enters the disk about C, excluding j by C's away direction. Thus \(g:150+\ell\) is true at x. Together with \(g:210-\eta\), with \(\eta<60-b\), it excludes g at \(m(b)\) by opposite projections. Likewise \(j:90,330+a\) exclude j there.

Write \(m=m(b)\). Since T is open, this component contains \((b,b+\epsilon)\) for some \(\epsilon>0\), so the upper arm gives i,h at m by closedness. The point b itself is not interior to T, independently of other components accumulating below. An exact ih list would continue on both sides on \(\Gamma_x\) since a singleton cannot be unit from its own hue. Thus m has at least one of p,r.

For the extra window put \(I=m+Q=N-e_{60+b}\). Choose an exact jh radius at N with projected angle \(\rho>60+b\). Every limiting secant of the full closed j support at N projects negatively on \(e_\rho\), every h secant positively. Indeed \(j:270\) and \(h:90\) have these signs. The extension to full secants follows by translating a genuine j point near N by the actual radius, forcing h in its two-label ball, and using the true h direction to confine that translate to its allowed closed radial side. This gives the weak sign, and neighboring radii make it strict. The h statement is symmetric; if the actual radius is opposite \(e_\rho\), reverse both signs in the argument.

On \(\Gamma_I\) at N in direction \(150+b\), the interior of the disk about x removes h,g by the away directions at x. The full j sign removes j since \(e_{150+b}\cdot e_\rho>0\). Hence r is compulsory on this arm and r is absent at I. In direction \(330+b\) the exterior of x removes j; the full h sign removes h; the exterior of Q removes r. Hence g is compulsory and g absent at I. These are open-arm comparisons, not deductions from a lone tangent vector.

Now on \(\Gamma_m\) at I in direction \(330+a\) the exterior of N removes j by N's true \(j:330+a\) toward I. Thus just below radius \(60+a\) only i,h,p remain. This gives precisely the first window of the two-window degree obstruction with \(\theta=60+a-b\in(0,60)\). The second window there is automatic from x. If m retained p, apply that obstruction with \((c,d)=(p,r)\): it gives an exact pair involving p and at most one contact neighbor of p, a contradiction. The proof there uses f's three contact edges only for the asserted complementary coverage, and x's true \(j:30\) only to oppose \(j:90\) toward \(x+e_{300+b}\); the given \(j:330+a\) has the same required strict positive projection. This proves the first conclusion.

## Counting by the additional site

For any indicated exact ihr site \(P=x+e_\xi\) the circles about P and A meet transversely at \(M=A+e_\xi\). At M, j is absent by A's two opposite strict projections. Hence \(\Gamma_P\) near M is covered by g,p. Such a point M is unique for fixed A: take nondegenerate compact connected common gp sets approaching A. For each such set K sufficiently close, project its points z to the intersection of \(\Gamma_z\) with \(\Gamma_P\) near M. The projection must be constant, since two different intersections give an intervening point on \(\Gamma_P\) strictly inside one circle and outside the other by transversality, excluding both g,p by connectedness. So K lies on a unit circle centered at that projection. The same K works for two proposed P sites, and a nondegenerate continuum determines its unit circle uniquely. Passing to the limit makes the two proposed M points identical, hence also the P sites.

Each counted m start above has \(\xi\bmod180=60+b>u\). There can therefore be at most one counted start. Among **any** three distinct components ordered left to right, the latter two have left endpoints strictly in D, and both can use a single \(\ell\) interior to the first. No immediate predecessor or lower one-sided gap is used. This proves the counting conclusions even in the presence of accumulating components. A component touching the left boundary of D need not itself have a counted start.

## Scope

In particular, a one-sided exact jh arc arbitrarily near 120 on the N circle gives \(\sigma\ge120\), enough for the whole range \(\max(a,t)<s<60\). No two-sided jh contact is needed at that radius, and no terminal letters are assumed at either end of this range. If the additional site has already spent its unique partner at B, even a single later gap within D followed by an ih interval on m within D now gives a contradiction. The degree hypothesis, unlike the underlying two-window degree bound, is an extra condition on the sample.

---

**Publication note.** AI-assisted hand proof, not peer reviewed. The imported lemma is [the two-window degree obstruction](two-window-degree.md). The counting conclusion additionally requires the partner site and exact-triple coverage.
