# A single common neighbor forces the short path at the five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one terminal sample of [ordinary preparation, §2](nonfull-edge-preparation.md), with lists \(S\) of closed supports \(F_a\). Assume all high edges (both orders at least four) have at most three common letters. Assume **no entry**: no high site has exact pair intervals from its own list on its unit circle arbitrarily near a high neighbor. Denote by \(\Gamma_p\) the unit circle centered at \(p\), by \(e_t\) the unit vector of bearing \(t\) in degrees. The active graph at \(p\) joins two of its letters if their exact two-letter list appears on some open interval of \(\Gamma_p\).

Fix an order-five site \(O=0\) and an order-four site \(X=e_0\). Call \(Y=e_{60}, Z=e_{300}\) the primaries. A single primary retains just one letter of \(S(O)\setminus S(X)\).

**Theorem.** If there is a single primary, names can be chosen with
\[
        S(O)=ijkde,\qquad S(X)=qijk,\qquad S(Y)=S(Z)=ijd.
\]
Here \(ij\) is the sole activation at \(X\), and at \(O\) the **entire** active graph is
\[
                    e-i-d-j\qquad\text{and isolated } k.
\]
No binary-component preparation is assumed.

## 1. Common data

By [private passage](three-shared-private-passage.md), \(q\) is through on \(\Gamma_O\) at \(X\). Thus the displayed lists and the activation at \(X\) hold by [the common-neighbor rule](three-shared-five-poles.md), with exact \(id,jd\) intervals cofinal at **each** of \(Y,Z\) on \(\Gamma_O\). By [the five-site path theorem](three-shared-five-path.md) the active graph \(E\) there is a four- or five-vertex path, or a five-cycle, possibly with the one isolated vertex for the short path. Make \(ie\) active by naming the two ends \(i,j\) and the two other letters \(e,k\) accordingly. To exclude a spanning graph we need treat only

* \(jk\) active, possibly also \(ke\);
* \(ke\) active but not \(jk\).

We spell out the geometry for both.

* At \(O\) no actual arm in \(i,j,k\) points strictly east (toward \(X\)), by [the cap comparison, §1](three-shared-adjacent-exchange.md). It applies since \(q\) is missing at \(O\), passes at \(X\), and \(ij\) is active at \(X\).
* The circles \(\Gamma_Y,\Gamma_Z\) near \(O\) are covered by \(k,e\) by complementary coverage of the exact triples, since \(q\) is absent there. Their two eastward rays have bearings \(330,30\), respectively. **Both are full limiting directions in \(e\)**: otherwise a whole punctured side would carry \(k\), giving a forbidden true arm. The other two rays have bearings \(150,210\).
* The circle \(\Gamma_X\) near \(O\) is covered by \(d,e\) by no entry and [the four-center comparison](three-shared-active-entry.md). Neither can be through since both activate at \(O\), giving nonparallel witnesses. Thus each has at least one full vertical direction there. A full limiting direction allows arbitrary points of the given closed hue tending to the center.
* We use [the active sign test](three-shared-double-primary.md): for an interior normal of an exact active interval a true direction in either letter forces all full directions of the other to have the opposite strict sign of projection. Here a true direction uses points of the connected component through the center; it gives a strict comparison on that component. True directions are nontangent by bracketing against the interval, and the opposite full sign is strict by variation within it. A chosen normal may be negated, reversing both signs. On either perpendicular a small punctured sector misses the pair by the same bracketing.

Thus by [adjacent exchange, §2](three-shared-adjacent-exchange.md), even after reflecting the frame in the horizontal axis, some active pair not containing \(d\) must have an exact interval of bearings in \((0,120)\).

## 2. When \(jk\) is active

There are genuine sectors at \(O\) in both \(i,j\). For \(i\), delete \(jk\) by [active-pair deletion](active-pair-deletion.md); among \(i,d,e\) the vertex \(i\) is isolated in the robust graph since \(id,ie\) activate. Thus some tangent sector has just \(i\). Deleting \(ie\) similarly gives \(j\).

Reflect if needed so direction 90 is a full \(d\) direction. Applying the sign test with the true \(i\) direction to the \(id\) intervals approaching \(Y\), all full \(d\) directions have nonnegative projection on \(Y\); at \(Z\) nonpositive, using the same \(90\) direction to select signs. Thus \(d\) directions are confined to \([30,150]\). In particular \(e\) has a true arm at bearing 270 on \(\Gamma_X\).

At an interior radius of an \(ie\) interval all full \(e\) directions have the same strict sign, by the \(i\) sector. As these directions include \(30,330\), neither \(210\) nor \(150\) is possible. The covering arcs of \(\Gamma_Y,\Gamma_Z\) therefore give true \(k\) arms at \(150,210\). Now use the \(j\) sector on an interior \(jk\) radius: the full \(k\) directions exclude \(330,30\) in the same way. Hence there are actual \(e\) arms in both those directions.

No exact pair involving \(e\) is possible at a bearing in \((0,120)\), since its true directions \(270,30\) give opposite strict projections. For \(jk\), the true \(k\) directions \(150,210\) rule out \((60,120)\). Take a direction from the \(j\) sector. Its horizontal projection is nonpositive by the cap comparison, and so is its projection onto \(Y\), by the \(jd\) intervals near \(Y\) and the full direction 90 in \(d\). Thus it projects strictly negatively on each intermediate bearing in \((0,60)\). But so does the true \(k\) direction 150, precluding \(jk\) there by the sign test. This contradicts adjacent exchange.

## 3. When \(ke\) is active but not \(jk\)

First the pair \(ke\) cannot occur in any sufficiently close punctured list at \(O\). We give the short argument to avoid any extra preparation hypothesis. Nearby sites retaining an active pair still have that activation, by testing on the same two-label ball, and must have order at least four. A four-site has activations forming a matching, by activated robust degree. In the path \(k,e,i,d,j\) the only four-subset inducing a matching is \(k,e,d,j\). Thus every sufficiently close site retaining \(ke\) also retains \(dj\).

Delete \(dj\) at \(O\); the two incident activations of \(e\) isolate it among \(k,e,i\) in the robust graph. There is therefore a singleton \(e\) sector about a perpendicular \(v\) to an interior \(dj\) radius. For any such nearby site \(z\) retaining \(ke,dj\), the whole segment \(z+sv\), \(0<s<\eta\), has just \(e\), uniformly for small enough fixed \(\eta\) and \(z\) close enough to \(O\). Indeed bracketing using a fixed short interval of \(dj\) radii, also valid after shifting the center to \(z\), excludes \(d,j\) there uniformly. In their absence \(e\) cannot coexist with \(i,k\) by persistence of the activations and the order bound. The segment at one fixed \(s\) in the range has just \(e\) by the original sector and closedness; connectedness gives the assertion.

Choose an interior \(ke\) radius \(n\) with \(n\cdot v\ne0\). By [the projection comparison, §2](five-cusp-projections.md), nearby \(k,e\) points cannot have equal projections on \(n\) unless identical. If \(z\ne O\) as above, the two base projections differ. From one of the two bases \(O,z\) take the positive \(v\)-step matching the other projection; the step is arbitrarily small as \(z\to O\). The singleton \(e\) point then violates the comparison against the other base's \(k\), proving the punctured assertion.

Consequently each short punctured side of \(\Gamma_Y,\Gamma_Z\) at \(O\) has exactly one of \(k,e\) throughout. The eastward ones have \(e\) by the cap comparison; the westward ones must have \(k\), since \(e\) cannot pass through against witnesses from \(ie\).

Reflect now so that direction 270 is a full \(e\) direction. Orient an arbitrary interior \(ke\) normal at bearing \(\beta\) so that all full \(e\) directions have positive projection, using the true \(k\) arms. Testing \(30,330,270\) gives
\[
                              -60<\beta<0 .
\]
In particular no \(ke\) interval occurs in \((0,120)\), and on \(\Gamma_X\) at \(O\) the upper side must have \(d\), a true arm at 90. As in §2 no \(e\) can occur on \((60,120)\) by the two eastward \(e\) arms.

The remaining possibility required by adjacent exchange is an interior \(ie\) radius of bearing \(0<\alpha<60\). Its perpendicular at \(270+\alpha\) gives a punctured sector missing \(i,e\). This direction projects strictly positively on the chosen \(ke\) normal since \(\sin(\alpha-\beta)>0\). Thus the sector also misses \(k\) after narrowing, by the true \(e\) arms and the sign test. Only \(d,j\) remain and they cannot coexist by activation, so one fills the sector. It cannot be \(j\) by the cap comparison. It cannot be \(d\) either: the direction \(270+\alpha\) projects strictly positively on \(Z=e_{300}\), while the true \(d\) arm at 90 projects strictly negatively. This is the last contradiction.
