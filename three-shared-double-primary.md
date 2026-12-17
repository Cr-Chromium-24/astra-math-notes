# A nonpassing four–five edge must have a double primary

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one terminal sample under [ordinary preparation, §2](nonfull-edge-preparation.md). Write \(S\) for the lists of closed supports, \(\Gamma\) for unit circles and \(e_t\) for unit vectors in degrees. Assume every high edge (both endpoints of order at least four) shares at most three labels. Assume **no entry**: no high site has exact intervals of a pair of its own labels on its circle arbitrarily near a high neighbor.

Let \(O=0\) have order five and \(X=e_0\) order four. Let \(q\) be the label missing at \(O\); it is present at \(X\). Suppose \(q\) does **not** occur throughout a relative neighborhood of \(X\) on \(\Gamma_O\).

**Theorem.** At least one of the two common unit neighbors of \(O,X\) has **both** labels outside \(S(X)\). Thus their pair is active at \(O\) by the [four–five common-neighbor rule](three-shared-five-poles.md). The theorem does not apply when \(q\) passes through \(X\).

By [the equal-single exclusion](three-shared-equal-singles.md) and the common-neighbor rule it remains to exclude
\[
 S(O)=ijd\ell e,\quad S(X)=qij\ell,\quad
 S(Y)=qid,\quad S(Z)=qie,\qquad Y=e_{60},\quad Z=e_{300}.
\]
Here \(qi\) is active at \(X\). Put \(A=e_{120}, B=e_{240}\); subscripts shift the bearings by the given angle. We write a slot equal to its list for brevity.

## 1. Two phases and one pin

Use the generic comparisons of [the path proof, §1](three-shared-five-path.md). On a dense open set of small shifts \(s\) all the slot lists are locally constant, adjacent slots are disjoint and opposite slots together use at most three labels of \(O\), called central. There are two generic phases near zero:

* \(T\): \(X_s=ij\ell\). Both \(Y_s,Z_s\) carry \(q\), and \(A_s,B_s\) are central only.
* \(K\): \(X_s\) carries \(q\). Then \(Y_s=id,\ Z_s=ie\).

Indeed central singletons are impossible, and central pairs are excluded near \(X\) by no entry. Both phases accumulate by nonpassage and the obstruction to \(i\) passing through against \(Y\). Choose an endpoint of a gap in the closure of \(K\), as in [the equal-single proof, §1](three-shared-equal-singles.md). Renormalizing preserves the displayed lists at \(X,Y,Z\) by closedness, since both phases approach the endpoint. Thus for some \(\sigma\in\{1,-1\}\) we have the \(T\) phase generically on a whole short arm of shifts of sign \(-\sigma\), and open \(K\) intervals cofinal with shifts of sign \(\sigma\). In particular at \(X\) there is a true \(i\) arm with direction \(\sigma e_{270}\). The sign is retained so that we may still reflect the configuration.

Near \(O\), every site with robust \(j\ell\) is on \(\Gamma_X\). Indeed the circles of the exact triples \(Y,Z\) are both covered by \(j,\ell\) near \(X\), by complementary coverage and absence of \(d,e\) at \(X\). Projecting a close common continuum to these two crossings gives the pin of [the path proof, §4](three-shared-five-path.md). Hence those sites must carry \(d\) or \(e\) as well, by no entry from \(X\): the two exterior labels cover \(\Gamma_X\) near \(O\).

Suppose at an interior \(K\) parameter \(s\) the slot \(A_s\) is central only. Its list is disjoint from \(id\) by adjacency to \(Y_s\), and uses at most three letters together with \(ie\) at \(Z_s\). So the list is exactly \(ej\), naming \(j,\ell\) as needed. Now near \(O\) every list missing \(i,d\) belongs wholly to \(\{j\}\) or \(\{\ell,e\}\). Indeed \(j,e\) together are impossible at order at most three by their activation and the [prepared triple rule](prepared-triple-rule.md), and an exact \(j\ell\) list is impossible by the pin. Thus by [list deletion](active-pair-list-deletion.md) for \(id\) there is a **genuine \(j\) sector** about one of
\[
                      e_{150+s},\quad e_{330+s}.
\]
These are the perpendiculars to \(Y_s\).

## 2. At least one of \(A,B\) carries \(q\)

If both lack \(q\), choose such a generic \(K\) shift sufficiently close to zero. The analogous comparison at \(B_s\) gives \(dj\) or \(d\ell\). But \(B_s=-Y_s\), so \(j\) cannot pass on an arc at \(B_s\) by the \(j\) sector just obtained: bracket that tangent displacement by two points of the arc. Thus \(B_s=d\ell\). Applying the same deletion argument to \(ie\) at \(Z_s\) gives a genuine \(\ell\) sector at one of \(e_{30+s},e_{210+s}\), now using the \(d\ell\) activation.

The two sector directions must have opposite horizontal signs. Otherwise near \(X\) both \(j,\ell\) are confined to the same closed radial side of \(\Gamma_O\) by nonstraddling against their arms at \(O\). This contradicts the \(j,\ell\) cover on \(\Gamma_Y\) transverse to \(\Gamma_O\) at \(X\).

Recall the elementary sign test. If \(ab\) is active on an exact arc about a radius \(n\), and a true arm of \(a\) at the center projects strictly positively on \(n\), all limiting directions of \(b\) there have nonpositive projection. In fact the \(a\) support near the arc point lies in the closed unit disk of the center, making the open exterior there singleton \(b\). A positive \(b\) direction translated by \(n\) would hit that singleton region. Reverse for a negative arm.

If the \(j,\ell\) directions are \(150+s,30+s\), their projections on \(A_s,B_s\) respectively are positive and negative. Hence the full supports of \(e,d\) at \(O\) have limiting projections respectively nonpositive on \(A_s\) and nonnegative on \(B_s\), excluding direction 90 for both. In the other choice \(330+s,210+s\), direction 270 is excluded for both. Either conclusion violates the \(d,e\) cover of \(\Gamma_X\) through \(O\).

## 3. A slot retaining \(q\)

Reflect if necessary, exchanging \(d,e\) and changing \(\sigma\) if appropriate, so \(B\) carries \(q\). Then on \(\Gamma_B\) at \(Z\) the arm toward \(\sigma e_{270}\) carries \(e\). Here are the details. If \(B\) is low it has \(q\) and two central letters by the \(T\) phase. Those two are disjoint from \(ie\) by the low-low comparison with \(Z\). Thus \(\Gamma_B\) near \(Z\) is covered by \(i,e\). If \(B\) is high, its central triple occurs cofinally by the \(T\) phase and no entry, so \(Z\) is a single primary relative to \(B,O\) by the common-neighbor rule. Consequently \(B\) retains just one of \(i,e\). The exact \(qi\) intervals on \(\Gamma_X\) cofinal at \(Z\) translate by \(-X\) to intervals near \(B\) missing \(q,i\), which generically must use all three central labels of \(B\). Therefore \(B\) retains \(e\). In both cases the \(i\) arm at \(X\) excludes \(i\) on the indicated test: for \(\sigma=1\) the arm at \(X\) points toward \(Z\) and the test leaves the disk of \(X\); for \(\sigma=-1\) both comparisons reverse. In the high case the remaining \(q,e\) are both central at \(B\), so both are compulsory. This proves the assertion.

It follows that \(e\) near \(O\) lacks direction \(\sigma e_{270}\), by the arm at \(Z\) (pointing away from \(O\) when \(\sigma=1\), toward it otherwise). Thus \(\Gamma_X\) at \(O\) has a \(d\) arm in this direction. By reflection of this argument if \(A\) also carries \(q\), the \(d\) arm at \(Y\) toward \(\sigma e_{270}\) similarly forbids \(d\) near \(O\) in that direction. Hence \(A\) lacks \(q\). Moreover \(e\) has the limiting direction \(\sigma e_{90}\) at \(O\): otherwise \(d\) would be through on \(\Gamma_X\) against \(Y\).

## 4. The final perpendicular

Choose a sufficiently small generic \(K\) shift \(s\) as in §1. Since \(A\) lacks \(q\), we have \(A_s=ej\) and the \(j\) sector, renaming \(j,\ell\) if needed. Its direction must be \(\sigma e_{330+s}\). Indeed the known \(e\) direction \(\sigma e_{90}\) has projection of sign \(\sigma\) on \(A_s\). By the sign test \(j\) must have the opposite projection, and \(\sigma e_{330+s}\) is the corresponding perpendicular to \(Y_s\).

Thus the \(j\) arm at \(O\) projects with sign \(\sigma\) toward \(X\). On \(\Gamma_Y\) at \(X\), the tangent \(\sigma e_{30}\) is therefore barred to \(j\), forcing an actual \(\ell\) arm. This projects with sign \(-\sigma\) toward \(O\), so every full limiting direction \(v\) of \(\ell\) at \(O\) satisfies \(\sigma v\cdot e_0\le0\).

Finally \(A_s\) and \(Z_s\) are antipodes carrying \(ej\) and \(ie\) on open intervals. Small tangent sectors at \(O\) perpendicular to that diameter lack all of \(i,e,j\) by strict bracketing. In particular on \(\sigma e_{30+s}\) we also lack \(\ell\) by the last inequality. This gives a \(d\) arm. But \(\sigma e_{30+s}\) and the earlier \(\sigma e_{270}\) have opposite strict projections toward \(Y\), a \(d\) witness. This contradicts nonstraddling and proves the theorem.
