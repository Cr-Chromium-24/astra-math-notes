# A transverse switch on the five-site circle row

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [ordinary terminality](nonfull-edge-preparation.md), (T3) bounding high-edge overlap by three, and (R4) prohibiting entry from a four-site on a three-shared high edge. Entry means exact intervals of central pairs on the emitter's circle arbitrarily near the receiver. Work in the notation of [one-dual sign, §1](three-shared-five-one-sign.md) but with **both** four-sites single: \(Y=0\) has order five, \(C=e_0,X=e_{60}\) in degrees have order four, and each activates just one pair, mixed on their shared two labels.

That section's normalization up to the arc claims requiring duality applies verbatim: write
\[
 S(C)=ijcd,\quad S(X)=ijhg,\quad S(Y)=zcdhg,\qquad
 \{z,q\}=\{i,j\},\qquad S(D)=ich,\quad D=C+X .
\]
Indeed [mixed pinning, §2](mixed-activation-pinning.md) precludes a transverse \(ij\) cover on \(\Gamma_Y\) at either end. Hence exact \(cd,hg\) intervals approach \(C,X\) respectively. They translate by \(X,C\) to exact mixed pairs approaching \(D\) on \(\Gamma_X,\Gamma_C\), since they exclude the exterior pair and exact central pairs are dense there by [the four-site test, §1](three-shared-active-entry.md). A high \(D\) could share only two with each by (R4), hence would have to miss \(i,j\), impossible. This gives the indicated naming, with \(ic\) active at \(C\) and \(ih\) at \(X\).

By (R4) and those same four-site tests we have \(c,d\) coverage on \(\Gamma_X\) near \(Y,C\), and \(h,g\) coverage on \(\Gamma_C\) near \(Y,X\). The [prepared triple rule](prepared-triple-rule.md) gives \(j,d\) coverage on \(\Gamma_D\) near \(C\), and \(j,g\) near \(X\).

**Switch rule.** At any point \(y\ne Y\) sufficiently near \(Y\) on \(\Gamma_X\), if \(c,d\) are both present then
\[
                     z=i,\qquad S(y)=icdh .
\]
The analogous rule on \(\Gamma_C\) for the presence of \(h,g\) retains \(ihgc\).

## 1. Two projection exclusions

A point \(y\ne Y\) sufficiently close on \(\Gamma_X\) cannot retain **both \(h,g\)**, even without the \(cd\) hypothesis. At \(X\) on \(\Gamma_y\) an \(ij\) cover is impossible by mixed pinning on \(C,X\), since the circle is transverse to \(\Gamma_C\). Thus on open intervals arbitrarily near \(X\) only \(h,g\) remain, both compulsory against \(y\) if both are present there. For any sufficiently close compact subarc project its points \(w\) to the crossings of \(\Gamma_w\) with \(\Gamma_C\) near \(Y\). The \(h,g\) cover here makes the projection constant: an intermediate value of a nonconstant projection strictly straddles distance one to the subarc in both labels by transverse monotonicity. The constant must be \(y\), since a nondegenerate subarc has a unique circle center. As these subarcs approach \(X\) the projected values tend to \(Y\), proving the exclusion.

Suppose now \(c,d\) are present at \(y\). Their activation at \(Y\) persists there, since a short exact interval has a neighborhood allowing only the pair and the nearby circle keeps both by the singleton test. So \(y\) is high by the prepared triple rule. Let \(a\) be the point near \(C\) on \(\Gamma_X\) separated by 60 degrees from \(y\) on this circle. By \(c,d\) coverage near \(C\), \(a\) too carries both: a sole one would pass through against the transverse witness \(y\).

By the first exclusion, \(S(y)\) must be \(zcdt\), with \(t=h\) or \(g\). On \(\Gamma_a\) near \(y\) we have \(z,t\) coverage, since an open gap would force a common \(cd\) arc against \(a\), impossible by local nonrobustness of the active \(cd\) at \(y\). If \(zt\) is a cross of the \(ih\) activation at \(X\), there can be at most one such \(y\) for this pair. Indeed common \(zt\) continua approach \(X\) by [mixed pinning, §1](mixed-activation-pinning.md). Project sufficiently close continua to each such covering arc near \(y\), transverse to \(\Gamma_X\) since \(a,X,y\) form a unit triangle. For two such \(y\)'s use the same continua; both projections are constant by the same strict-straddling comparison, and their constants are equal by uniqueness of the supporting unit circle. Passing to the limit makes the two \(y\)'s equal. Thus we can shrink away these finitely many exceptional points. This rules out \(jh\) and \(ig\).

## 2. The remaining private possibility

If \(zt=jg\), the edge \(y,X\) has shared pair \(jg\) and opposite private pairs \(cd,ih\). They cannot travel together on any open interval of unit displacements \(u\), meaning \(cd\) at \(y+u\) and \(ih\) at \(X+u\). Here is the local proof, to make the scope of [private translation](two-shared-private-pairs.md) precise.

Take a component of the interior of this simultaneous closed condition. It has length at most 60 by transverse unit chords. At an endpoint not parallel to \(y-X\), the two limiting lists retain their respective pairs, and their exact pair intervals approach them: off parallel radii, transversality against the opposite intervals excludes both exterior letters, and use the central-only test. Each limit must have a member of the opposite private pair. Otherwise on its row in a neighborhood only central pairs occur densely, and a change would require four shared labels at the limit by matching. Thus the pair persists. Transversality then gives the same persistence on the other row, contrary to the endpoint. If a limit is high it shares just two with its own four-site by (T3),(R4). Therefore each list is its own private pair plus one or both of the opposite private pair. A triple forces the remaining opposite letter through at the other limit against its own transverse center, impossible; two four-lists share all four labels.

But choose a fixed short exact \(cd\) interval of \(\Gamma_Y\) sufficiently near \(C\). Its translates by \(X\) have exact \(ih\) near \(D\): \(c,d\) are barred by transversality, and only \(i,h\) then remain. Shrink to a compact subinterval of positive length. All sufficiently near \(y\) retaining \(cd\) give exact \(cd\) there on their own circles. This is the forbidden simultaneous condition, eliminating \(jg\). The switch rule follows.

## 3. When the common tip uses the five-site's missing label

For \(q=i\) the exceptions in the switch rule cannot occur. Thus \(c,d\) occupy distinct actual arms on \(\Gamma_X\) at \(Y\), one per side by closedness, coverage and the transverse witness \(C\). Likewise \(h,g\) split on \(\Gamma_C\) at \(Y\). In fact whenever both splits hold, for either value of \(q\), we get the full common sign as follows.

The strict comparisons at \(Y\) confine \(c,d\) near \(C\) to opposite closed radial sides relative to \(Y\); these force actual arms on \(\Gamma_X\) at \(C\), and likewise \(h,g\) at \(X\). Name the sign positive when \(c\) is inside, negative when outside; similarly at \(X\) using \(h\). On \(\Gamma_D\) the \(j,d\) cover at \(C\) forces \(j\) toward 150 for positive or 330 for negative; at \(X\) it forces \(j\) toward 270 for positive or 90 for negative. These comparisons toward the opposite vertex agree by nonstraddling. Thus all five entries and their reflections are actual in the row
\[
\begin{array}{c|cc|cc|c}
 &Y:c\ (\Gamma_X)&Y:d\ (\Gamma_X)&C:c\ (\Gamma_X)&C:d\ (\Gamma_X)&C:j\ (\Gamma_D)\\\hline
 +&330&150&210&30&150\\
 -&150&330&30&210&330
\end{array}
\]
Reflections send \(t\mapsto60-t,\ c,d\leftrightarrow h,g,\ C\leftrightarrow X\).

At \(D\), \(c,h\) are confined to the closed exterior of \(C,X\) respectively for positive sign, to the closed disks for negative, by the 210 or 30 arms. Thus we have a genuine \(i\) sector strictly inside both disks for positive, outside both for negative. This confines \(i\) near \(C,X\) to the closed disk of \(D\) for positive, to its closed exterior for negative. At \(C\) the \(j\) comparison from \(X\) puts \(j\) on that same type of side relative to \(X\). Therefore \(cd\) is exact on \(\Gamma_Y\) at \(C\) toward 270 for positive, 90 for negative, excluding \(i,j\). Similarly \(hg\) is exact at \(X\) toward 150 for positive, 330 for negative. We make no claim about the other two arms of \(\Gamma_Y\).