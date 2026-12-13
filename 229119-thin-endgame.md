# No thin signed 12 site in 229119

Use the preparation, notation, signs and word forms of [the thin word list](229119-thin-words.md) and [the marking theorem](229119-thin-marked.md). Thus \(p=0\) is a signed \(12\) site not marking 3, outside the opposite-\(45\) alternative. We have two active exact pairs \(I=hc,J=sd\), where \(h,s\) are the hubs \(1,2\) in either order and \(b,c,d\) permute \(3,4,5\). The label \(b\) is marked and hence \(b\ne3\). Write \(B\) for a slot containing \(b\).

Ordinary charts alternate \(B\) with choices of \(I,J\). The only other possible chart, up to rotations and naming the two pairs, has \(h=2,c=4,s=1,d=3,b=5\), graph mask \(149\), and alternates \(25,46\). Angles are in degrees. The proof follows the radial argument for 98303 but one sign reverses and the through-label restrictions are different.

## 1. Radial test

Let \(e_t=(\cos t,\sin t)\). Suppose \(x=e_\gamma,y=e_{\gamma+60}\) both support \(h,c,b\), with \(I\)-arcs approaching on the circle about zero: their small angular offsets have signs \(\sigma\) at \(x\) and \(-\sigma\) at \(y\). At least one of the two approaches is to give the pair on a whole one-sided interval, not just a sequence. Then \(c=3\) is impossible. Otherwise at every open \(J\) bearing \(\theta\), for \(\sin 3(\theta-\gamma)\ne0\),
\[
 \operatorname{sgn}(u\cdot e_\theta)
    =\lambda_c\,\sigma\,\operatorname{sgn}\sin 3(\theta-\gamma),
 \qquad \lambda_5=-1,\quad \lambda_4=1.                   \tag{1}
\]
Here \(u,v,w\) are as in the thin word list, from the common continua of \(hs,hd,sc\) respectively.

In fact at any simultaneously generic such bearing \(n=e_\theta\), the three translated slots at \(n,x+n,y+n\) are \(sd,hb,c6\), in either order for the last two, by [adjacent exchanges, §1](229119-thin-marked.md). If \(c=3\), one of \(b,d\) is 5. The 5 and 6 at different slots would need the third slot to contain 3, impossible by the same translated-triangle test.

For the other cases put \(T=R_{90}\), \(A=n\cdot Tx,\ C=n\cdot Ty\). The numbers \(0,A,C\) are distinct. An affine function \(l\) with signs
\[
 \operatorname{sgn}l(A)=\sigma\operatorname{sgn} A,\qquad
 \operatorname{sgn}l(C)=-\sigma\operatorname{sgn} C,\qquad
 \operatorname{sgn}l(0)=
 \begin{cases}
    \operatorname{sgn}(u\cdot n)&c=5,\\
    \operatorname{sgn}(v\cdot n)&c=4
 \end{cases}
\]
would produce a forbidden genuine unit triangle. Indeed, as in [the radial triangle test, §1](98303-radial-triangle.md), a translation and rotation have first-order radial displacements \(l(0),l(A),l(C)\) at these three vertices: use infinitesimal velocities \(l(0)n+l'Tz\) at \(z+n\), \(z=0,x,y\). When \(c=5\), the sign at zero rules out \(s\) by strict straddling on the \(hs\) continuum (compare zero and a fixed nearby point approaching along \(u\)), leaving \(d\). When \(c=4\), necessarily \(b=5,d=3\). The sign rules out \(d\) on the \(hd\) continuum instead, leaving \(s\). At either whole-side position the same comparison with the approaching arc excludes its \(h\) or \(c\), leaving \(b\) or 6. These individual exclusions are genuine conclusions by the exact two-label neighborhoods.

At a possible sequence-only end \(z\) take genuine points \(z+a_k\) of the label to exclude along the given limiting ray \(\sigma Tx\) or \(-\sigma Ty\), by approximation. Anchor its translated vertex at \(z+(1+r_k)n\), with
\[
 r_k=n\cdot a_k+\sqrt{1-|a_k|^2+(n\cdot a_k)^2}-1 .
\]
This vertex has distance one to \(z+a_k\), so the excluded label is impossible there. For large \(k\), \(t_k=r_k/l(n\cdot Tz)>0\) tends to zero. Rotate the two other difference vectors about the anchor by \(t_k l'\) radians. Their radial displacements are \(t_k\) times the prescribed values up to \(O(t_k^2)\), sufficient for the strict comparisons above. The resulting genuine palettes would be \(db6=346\) if \(c=5\), or \(sb6=s56\) if \(c=4\).

Thus the required middle sign differs from both outer signs. Ordering \(0,A,C\) gives \(\operatorname{sgn}l(0)=\sigma\operatorname{sgn}(AC(A-C))\) for this impossible prescription. Now \(4AC(A-C)=-\sin 3(\theta-\gamma)\), and on \(J\) the \(v\) projection sign is the negative of the \(u\) sign. This gives (1), extending by density to all the indicated open bearings. The test works with the pairs renamed as well.

## 2. An exceptional chart is necessary

Suppose all charts ordinary. Every generic projective axis has one active end, so \(w=-v\) by strict opposite projection signs on a dense set of axes. On applying the same argument as [the simultaneous reversal, §4](229119-thin-marked.md) at the normal to \(v\), the orientation of the active end is fixed locally across that normal. Only this tangent-disk consequence is used here.

The angle \(\alpha\) between \(u,v\) is strictly between 0 and 180 since both pairs occur. Interchanging the pairs replaces \(v\) by \(w=-v\), so take \(\alpha\le90\). Rotate and reflect to put \(u=e_{-90},v=e_{\alpha-90}\). The \(J\) axes are \(0<t<\alpha\) modulo 180, and \(I\) occupies the other open axes on generic charts.

On the dense open set of generic bearings let the bit be 1 for a \(B\) slot, 0 otherwise; it flips every 60 degrees. A maximal open interval on which the generic bit is constant has length at most 60. At each endpoint the other bit occurs arbitrarily close on the exterior side. At an endpoint away from \(0,\alpha\) modulo 60, the three projective axes have locally fixed types. Two are alike: take adjacent representatives of those axes. Their opposite bits exchange on an approaching sequence and one of the two spokes has a whole active side. Apply §1 with the repeated type called \(I\) for this application. The other type has active bearings densely on its projective interval, using either orientation, since (1) is invariant under adding 180 to \(\theta\). On that interval the \(u\) projection has constant sign on a continuous choice of representatives. No spoke of this hexagon can therefore lie in the open interval of the opposite type: the sine changes sign there. So all three axes have the same type, necessarily the original \(I\) by \(\alpha\le90\).

There is no bit endpoint at \(\alpha\) modulo 60 by the fixed orientation there. If \(\alpha\ge60\), all three axes cannot be strictly \(I\), so only position 0 modulo 60 is left. If \(\alpha<60\), an endpoint away from the normals has representative \(\gamma\in(\alpha,60)\). Use spokes \(\gamma,\gamma+60\). For \(0<\theta<\alpha\) the \(u\) projection and the sine in (1) are both negative, so \(\sigma=\lambda_c\) is the same at every such endpoint (for \(c=3\) there are none). In particular two endpoints in \((\alpha,60)\) are impossible: a maximal interval through a generic point between them would have both endpoints in the closed intervening interval but its bit would get incompatible requirements from them. This uses only the whole side at one of the two spokes and opposite approaches at the other.

There are therefore at most two endpoint positions modulo 60, including zero. Between successive endpoints the generic bit is constant, by density and maximality. It flips at each endpoint and after a shift of 60, so the number modulo 60 is odd, hence one. Each of the three bit-zero arcs then has length 60. At most two of them contain a normal axis in their interior, since exactly one end of each generic axis is active and the bit flips after 180. The remaining arc carries the same pair throughout by closedness, contradicting [strict chords](229119-strict-chords.md).

It follows that every thin site has an exceptional chart, and hence \(b=5\). In particular **every signed 12 site not marking 3 marks 5**: this holds also in the opposite-\(45\) alternative by definition. Consequently **no signed 12 site marks both 3 and 5**. Indeed it has a distinct signed partner on a common \(12\) continuum by [signed activation](229119-signed-activation.md) and [projected start, §3](229119-projected-start.md). The same partner argument applies to any [clopen endpoint block, §3](clopen-two-sided-charge.md), since the full large-component bound is available for each hub: total \(12\) over the primary block cancels, and the finite incidence pairing gives a partner for any nonzero site. The distance is strictly below one by strict chords, hence the partners cannot share any mark by the [one-mark gap](one-alternating-hue-unit-gap.md). A partner of a site marking both would thus mark neither, impossible. This argument has not yet used any exclusion of opposite-\(45\) sites.

## 3. The remaining chart

Name \(h=2,c=4,s=1,d=3,b=5\), so \(I=24,J=13\). At the thin site \(p\) the graph is \(12,14,23,34\) and the only exceptional word up to shifts is \((25,46)^3\). Since the two secants \(u,v\) share hue 2, their strict signs agree on every 2-bearing radius. The exceptional word puts these radii on all three projective axes of an open chart; hence the angle \(\alpha\) between \(u,v\) is strictly below 60. It is positive by \(J\). Again put \(u=e_{-90},v=e_{\alpha-90}\).

At offsets \(t\in(0,\alpha)\), on generic words indexed by \(t+60i\), the first axis has opposite signs, so no exceptional word is possible. One end of this axis uses \(J\), and the other two axes use \(I\) at one end each. For \(t\in(\alpha,60)\) ordinary words use three \(I\)'s. All exceptional words occur in that latter interval, up to shifts, and some open interval there is exceptional.

Both exceptional orientations cannot approach the same offset from the same side. Otherwise at each limiting spoke the four labels \(2,4,5,6\) are supported, \(25,46\) robust, and 2 and 4 share a limiting secant, the tangent from that side. Compare two adjacent such centers at a simultaneous generic open \(J\) bearing about \(p\). Their lists must be disjoint subsets of \(2,4,5,6\); neither is a singleton. The partition into two pairs cannot use the robust pairs \(25,46\), nor the unavailable \(26\). One therefore uses \(24\), impossible by the [large-component pair-cone lemma](large-component-pair-cones.md) because of the common secant. The large-component hypothesis for hue 2 is [projected start, §1](229119-projected-start.md); a nontrivial component at the center is unnecessary.

## 4. An ordinary seam end with a through-label

Write \(N_0,N_1\) for the ordinary orientations with the \(I,J\) slots in even, respectively odd, positions. A **simple boundary** here has the following properties:

* On one side the generic words are ordinary with fixed orientation and fixed \(I,J\) positions.
* Locally at each of these \(I\) positions, every generic word has that same pair or the slot of a single fixed exceptional orientation. Exceptional words approach the boundary.

At each such \(I\) position \(q\) we have a full seam end. One side carries the pair throughout by closedness, and exceptional slots arbitrarily close omit one of the labels. The full common component is confined to the circle by [literal-pair confinement](one-component-literal-pair.md). The common label of \(I\) and the exceptional slot \(a\) persists on a through-arc by closedness. In particular every generic slot on the circle about \(q\) omits that label by transverse noncontact.

We claim \(q\) marks 1. It has a signed \(24\) coefficient with primary hue 2 by [the clopen endpoint theorem](clopen-two-sided-charge.md). The last part of [the thin verifier](verify-229119-thin.js) tests the corresponding primary records (interchange 1 and 2 to use the stored family). Require port 4 and robust edge \(a=25\) or \(46\). Remove words using the through-label at any slot. If \(46\) is robust but neither \(36\) nor \(56\) is, remove all words using 6 as well: 6 is then a leaf attached only through 4, since \(16,26\) are unavailable. By the extra \(6\to4\) preparation of [the thin word list](229119-thin-words.md), the [bilateral cut, §2](229119-complementary-five.md) gives a through-arc of 6, applying the same argument with the genuine 6 points and the 4 witnesses. Thus 6 is absent from open angular slots. Require avoidance for every robust edge on the remaining family.

Use two necessary matches with \(p\), not necessarily on the same word. At each slot of equal absolute bearing require disjointness and individual completion in both orders as in [the complementary calculation, §4](229119-complementary-five.md).

1. Some retained word must match a one-\(J\), two-\(I\) ordinary word, since every generic chart for \(0<t<\alpha\) at \(p\) has that form. The stored representatives start with the least numerical slot mask, thus start with \(13\) for this form: its mask is 5, that of \(24\) is 10 and all \(B\)'s use bit 16. All relative rotations are tried.
2. Approach the exceptional bearings giving \(a\) at \(q\). On the simultaneous word about \(q\) indexed from the direction back to \(p\), the first slot must fit \(p\), using just \(1234\) and only edges of its graph mask 149 by closedness. The matching exceptional word about \(p\) in the same absolute bearings starts with the **other** exceptional slot and then alternates, since the reciprocal shift is three positions.

The remaining counts are
\[
\begin{array}{c|c|r|r}
 a&\text{through-label}&\text{records}&\text{graphs}\\\hline
 25&2&4&2\\
 46&4&20&8
\end{array}
\]
Every record already forces mark 1 or forces both 3 and 5 with a signed \(12\) coefficient in the primary block (port 1 in addition to 4). Here the marks are intersections over the through-label and leaf-trimmed word family, not a selected simultaneous word. The second case is impossible by §2. This proves the claim.

If there are three \(I\) positions, three unit neighbors of \(p\) would mark 1. This contradicts [the marked-neighbor bound](marked-unit-neighbors.md), since \(K_0\) is nondegenerate and there is an open \(J\) arc. If there are two, the two marked neighbors are \(120^\circ\) apart. But \(p\in F_1\), and \(J\) gives a one-sided 1 arc at a spoke of that same limiting hexagon, contrary to [the one-sided spoke obstruction, §1](245758-no-five-cycle.md). Thus no simple boundary is possible.

## 5. Forcing a simple boundary

On \((0,\alpha)\) the ordinary orientation is constant on generic charts. If not, take an interior endpoint of a maximal interval of fixed generic orientation, approached from outside by the other orientation. The two adjacent \(I\)-type spokes of indices 1 and 2 exchange \(I,B\), with a whole \(I\) side at one of them. Apply (1). Its left side has constant sign on the interval of \(J\) axes \(0<\theta<\alpha\), whereas the sine changes sign at the endpoint offset. Both sides flip under adding 180, so considering the active orientation of each generic \(J\) axis suffices. This is a contradiction.

There is no ordinary interval in \((\alpha,60)\). Indeed consider any maximal subinterval of fixed generic ordinary orientation there. If one endpoint is interior, the opposite ordinary orientation must occur arbitrarily close from the exterior side: otherwise by maximality exceptional words approach, in just one orientation locally by §3, giving a simple boundary with three \(I\)'s. Thus at that endpoint \(\gamma\) we may apply (1) to \(\gamma,\gamma+60\). For \(0<\theta<\alpha\) the \(u\) projection and the sine are both negative; here \(\lambda_4=1\), so the \(I\) side at the first spoke must be the **right** side. Every maximal interval of \(N_0\) therefore reaches the right boundary 60, and every one of \(N_1\) reaches the left boundary \(\alpha\). If there were an ordinary interval, it would have an interior endpoint because an exceptional interval exists. The opposite orientation approaching there would have to occupy an interval reaching the other boundary and abutting this first one. This leaves no room for the exceptional interval.

At \(\alpha\) there is now a fixed ordinary orientation with two \(I\)'s and one \(J\) on one side. On the other side there are only exceptional words, of one fixed orientation sufficiently near by §3. This is the simple boundary with two \(I\)'s, the final contradiction. The argument did not require finitely many angular charts or a finite set of their boundaries.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
