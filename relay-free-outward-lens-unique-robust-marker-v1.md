# One robust marker in an outward 4–5 lens

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Work in one fixed dense-open proper six-hue sample with no genuine short relay. Let \(Y=(0,0)\), \(X=(1,0)\) be unit neighbors of exact lists \(C+h,C+t+r\), with each of the three shared hues \(C\) in distinct classes at \(X,Y\). A closed short-distance class has diameter at most one; distinct classes of one hue are separated by at least one. Write \(L=B(Y,1)\cap B(X,1)\) and \(U=(1/2,\sqrt3/2),V=(1/2,-\sqrt3/2)\). A *fully robust marker* here is a point of \(L\) supporting all of \(h,t,r\), where the closed-support intersection of each pair contains a nondegenerate compact continuum in every neighborhood of the point. This need not a priori mean that the continuum contains the point. The open lens contains exactly **one** such marker. This does not exclude nonrobust triple points or any unrestricted six-coloring.

## Which markers the cap results cover

By the outward classes \(C\) is absent throughout \(L\); every occurrence there of the private hues has the anchor class \(h_Y,t_X,r_X\) respectively. Take **any** fully robust marker \(q\) in \(L\). Its complementary unit rim is covered by \(C\) (the robust-triple complementary-cover lemma), so \(\Gamma_q\) misses \(L\). By convexity every point of the *closed* lens is at distance at most one from \(q\), including both primaries. In the shared-private branch, label \(t\) the shared primary hue aligned at \(U\), remote at \(V\), using §2 of [the shared-private proof](relay-free-mixed-lens-robust-exit.md); it supplies the actual downward \(r\) arm at \(X\), independently of \(q\). Since \(t_q=t_X\) in class, \(|q-V|\ge1\); hence equality. Thus even a marker not obtained by the upper half-lens Sperner proof is on this very same upper arc about \(V\). In the disjoint-private branch, §1 of [the disjoint proof](relay-free-mixed-lens-disjoint-primaries-v1.md) supplies opposite actual one-sided arms and singleton larger-private tip memberships, aligned at \(X\), before a marker is selected. If an arbitrary \(q\) had both tip distances strictly less than one, §§3–5 there would apply unaltered: they require only membership in \(L\), these anchor classes, the complementary \(C\) rim, and those fixed tip lists and arms. Their strict-case contradiction forces equality at one tip. Equality at both tips is impossible inside \(L\), since the two unit circles centered at the primaries meet only at \(X,Y\). After reflecting the disjoint case if necessary, call the equality tip \(V\); interchange \(t,r\) along with the reflection if needed. This gives exactly the inputs of §§1–4 of [the second high neighbor proof](relay-free-outward-lens-second-high-v2.md) at this arbitrary marker. Conversely the cited Sperner arguments ensure at least one fully robust marker.

For the upper orientation let \(q=V+e_\theta\), \(60<\theta<120\), where \(e_s\) is the unit vector of bearing \(s\) degrees. Set \(P=X+q-V\), \(v=q+(X-Y)\). Rechoose the cap permutation \(a,b,c\) of \(C\) for **each marker separately**. By the second-high proof and [both-end saturation](relay-free-outward-lens-two-saturations-v1.md), we have: \(a_P\) belongs to the \(X\) class; \(b_P\) is remote from \(X\); \(v\) carries both \(a,b\) in their \(X\) classes; and at \(V\), \(b_V\) is in its \(Y\) class and \(c_V\) in its \(X\) class. We use no information about the remaining hue at \(V\). The same descriptions in the lower orientation use the same \(v=q+(X-Y)\), because reflection across \(YX\) fixes \(X-Y\).

## Comparisons between markers

Two markers \(q_i,q_j\) anchored at the same tip \(V\) satisfy \(b_i\ne c_j\). Otherwise that hue at \(V\) would lie in both its different \(X,Y\) classes. Therefore \(b_i\) occurs in its \(X\) class at \(v_j\), whichever of \(a_j,b_j\) it is. As \(b_i\) is remote from \(X\) at \(P_i\), we have \(|P_i-v_j|\ge1\). If the markers differed, order their bearings so that \(60<\theta_i<\theta_j<120\). Then
\[
 |P_i-v_j|^2-1
 =|e_{120}+e_{\theta_i}-e_{\theta_j}|^2-1
 =2(e_{120}-e_{\theta_j})\cdot(e_{\theta_i}-e_{\theta_j})<0.
\]
The two chords at the intermediate point on this short arc point in opposite angular senses: their inner angle is \(180-(120-\theta_i)/2>150\) degrees. This contradicts the distance bound. Reflection proves uniqueness per lower tip as well.

Suppose now the disjoint branch had a marker on each side, \(q_+=V+e_\theta, q_-=U+e_{-\phi}\), \(60<\theta,\phi<120\). Then
\[
 P_+-v_-=e_\theta+e_{180-\phi}-e_{60}.
\]
Its squared length minus one is \(2(e_\theta-e_{60})\cdot(e_{180-\phi}-e_{60})>0\), since the two chords start at the same endpoint of a 60-degree arc and point within 30 degrees of one another. Reflection similarly gives \(|P_--v_+|>1\). As \(P_+\) carries \(a_+\) in the \(X\) class, whereas \(v_-\) carries **both** \(a_-,b_-\) in their \(X\) classes, diameter forces \(a_+=c_-\). Reversing signs gives \(a_-=c_+\); consequently \(b_+=b_-\). The \(Y\) class of this common hue would contain both \(V,U\), distance \(\sqrt3>1\). Contradiction. This proves uniqueness over the entire open lens.

No finiteness or uniqueness of the full closed triple intersection was assumed or deduced. Neither terminality nor representative reselection is used.
