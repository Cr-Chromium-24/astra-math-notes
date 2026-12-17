# A five-site and two mixed dual neighbors: the common sign

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Lists record closed supports. High means at least four labels. Entry \(V\to W\) means open intervals on the unit circle \(\Gamma_V\) with exact list a pair of its center's labels occur arbitrarily near the unit neighbor \(W\). Assume

* (T3) every high edge has at most three labels in common;
* (R4) on each high edge sharing three, **no four-site end** has entry to the other end.

A five-site may emit to a four-site. Two-shared edges may have entry.

Use angles in degrees, \(Y=0,\ C=e_0,\ X=e_{60}\). Suppose \(Y\) has order five and \(C,X\) each have order four with two active pairs (dual). Each activation is an exact pair of central labels on an open arc of the site's unit circle. The shared pair of \(C,X\) is to be a **cross** at each, meaning not active, so each end is mixed relative to that edge.

We first check that the shared pair has size two. Under (T3),(R4) there is no high triangle containing two four-sites sharing three labels. Indeed on their edge the unique private letter at each four-end passes through it on the other's circle, by (R4) and the [central-only test, §1](three-shared-active-entry.md). The third site can carry neither of these letters. It must then have exactly the remaining four, so the private letter passes at its own end on two transverse circles, impossible by high-label witnessing. This argument also applies to later triangles of four-sites.

Thus, after naming, the lists are
\[
     S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=zcdhg,\qquad
                 \{z,q\}=\{i,j\}.
\]
Here \(q\) is missing at \(Y\); both four-sites must have it. Put
\[
   D=C+X,\quad E=C-X=e_{300},\quad F=X-C=e_{120}.
\]
Say \(E\) is a **low single** if low and carrying just one of \(h,g\), and similarly at \(F\) using \(c,d\). Each has at least one of the designated letters by [one-way saturation, §3](three-shared-dual-saturation.md), since (R4) on \(Y,C\) and \(Y,X\) supplies its no-reverse-entry assumption.

## 1. The common tip and the two splits

On \(\Gamma_Y\) at \(C\) there must be exact \(cd\) intervals arbitrarily close. Indeed a transverse cover there by \(i,j\) is impossible by [mixed pinning, §2](mixed-activation-pinning.md) on the edge \(C,X\). An open gap uses only \(c,d\), both compulsory against \(Y\). Similarly \(hg\) intervals approach \(X\). By [dual sides, §1](three-shared-dual-sides.md) each is an actual full arm, with \(q\) on the opposite arm.

Translate the first intervals by \(X\). On \(\Gamma_X\) near \(D\) these intervals lose \(c,d\) by transversality, so the central-only test gives exact active pairs there, one shared letter with one of \(h,g\). Likewise translating the second intervals by \(C\) gives exact mixed pairs on \(\Gamma_C\) approaching \(D\). If \(D\) were high, it could retain only two labels of each of \(C,X\) by (T3),(R4); thus it cannot be high (it would have to have \(cdhg\), missing both shared labels). As \(D\) retains both mixed pairs, name them \(ic,ih\), respectively at \(C,X\). Hence
\[
   S(D)=ich,\qquad C:\ ic,jd\ \text{active},\qquad X:\ ih,jg\ \text{active}.
\]
This names \(i\) before deciding whether \(i=q\).

Near \(Y\), the full supports of \(c,d\) are on opposite closed sides of \(\Gamma_C\) by dual sides §2: they form the incoming arm at \(C\), each in a different active pair there. Near \(Y\) on \(\Gamma_X\), the letters \(c,d\) cover by (R4) and the central-only test. Thus on opposite short punctured sides at \(Y\) there are actual \(c,d\) arms, by transversality. Testing back against \(C\), these give opposite closed radial sides relative to \(Y\) near \(C\) for \(c,d\). On \(\Gamma_X\) near \(C\) the letters \(c,d\) again cover, since neither activation of \(X\) is available in \(ijcd\). They therefore give opposite actual arms there too. Interchange \(C,X\) and \(c,d\) with \(h,g\).

## 2. Arm table

Call the sign at \(C\) positive when \(c\) has the inner role relative to \(Y\) near \(C\), negative when outer. Similarly name the sign at \(X\) using \(h\). On \(\Gamma_D\) near \(C\), [complementary coverage](prepared-triple-rule.md) of \(ich\) requires \(j,d\) coverage; near \(X\) it requires \(j,g\). At \(C\) the side entering the disk of \(Y\) forces \(j\) for positive sign and the side exiting it forces \(j\) for negative sign. These give actual tangents 150 for positive, 330 for negative, and at \(X\) by reflection 270 for positive, 90 for negative. The projections toward the other vertex \(X,C\) respectively have the named signs, so these agree by [nonstraddling](equal-four-1-contacts.md): a strict comparison at one end confines the label near the other end to that same closed radial side.

Write \(\tau\) for the common sign. Here and below the actual arm directions at \(X\) and corresponding reflected sites follow by \(t\mapsto60-t\), interchanging \(c,d\) with \(h,g\). From the splits obtained so far,
\[
\begin{array}{c|cc|cc|c}
 &Y:c\ (\Gamma_X)&Y:d\ (\Gamma_X)&
   C:c\ (\Gamma_X)&C:d\ (\Gamma_X)& C:j\ (\Gamma_D)\\\hline
 +&330&150&210&30&150\\
 -&150&330&30&210&330
\end{array}
\]
The \(c,h\) arms at \(C,X\) point away from \(D\) for positive sign, toward it for negative. Thus near \(D\) the letters \(c,h\) are confined respectively to the closed exteriors of \(\Gamma_C,\Gamma_X\) for positive sign, to the closed disks for negative. The short sector at \(D\) strictly inside both in the former case, outside both in the latter, has \(i\) alone. This actual sector confines \(i\) near \(C\) to the closed disk of \(D\) for positive sign, to its closed exterior for negative. The \(j\) arm at \(X\) gives the same side relative to \(X\). Therefore, on \(\Gamma_Y\) at \(C\), both \(i,j\) are absent on the decreasing side (direction 270) for positive sign, or on the increasing side (direction 90) for negative. The exact \(cd\) arm of §1 is this side, the other carries \(q\).

## 3. Consequence at a low single

The label \(d\) is absent at \(E\). Indeed \(C\to E\) has bearing 240. In either row of the table the \(d\) arm of \(\Gamma_X\) at \(C\) and the just-proved \(cd\) arm of \(\Gamma_Y\) have opposite strict comparisons to \(E\).

Suppose \(E\) is a low single. By [one-way saturation, §3](three-shared-dual-saturation.md) it must retain the active mate of \(q\) at \(C\), as well as \(q\) itself. Hence
\[
                         q=i,\qquad S(E)=icr,\quad r\in\{h,g\}.
\]
On \(\Gamma_Y\) at \(E\), the \(i\) arm at \(C\) excludes \(i\) on the increasing side for \(\tau=+\), the decreasing side for \(\tau=-\). Indeed at \(C\) this arm points away from \(E\) for positive sign and toward it for negative, while at \(E\) the increasing side points toward \(C\). So \(cr\) holds exactly there. Its two labels at \(Y\) have opposite signs toward any interior radius sufficiently near \(E\) by the actual arms and the two-label ball test: equal strict signs would exclude both on an open radial side. The \(c,g\) arms in the table and its reflection have the same strict signs on \(e_{300}\), so \(r=h\).

Consequently at a low single \(E\) the conclusion is \(S(Y)=jcdhg,\ S(E)=ich\), with an exact \(ch\) arm of \(\Gamma_Y\) at \(E\) in direction 30 for positive sign or 210 for negative. The full reflected statement holds for \(F\). This proof does not use a two-shared classification or any prohibition of entry from the five-site.