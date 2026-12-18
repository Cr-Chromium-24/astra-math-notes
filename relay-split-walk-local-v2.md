# A three-step split transmitter walk contradicts relay-free block geometry

Use the [closed unit-gap blocks](short-relay-unit-blocks.md) of a proper dense-open sample with no genuine relay. The lemma below is entirely about four stated four-lists and three directed split steps; it does not use the former sparse-tail limit argument.

**Local obstruction.** Four high sites \(O,X,Y,Z\) (no distinctness assumption needed) cannot have consecutive unit transmitter steps \(O\to X\to Y\to Z\), with both turns of angle strictly greater than \(120^\circ\), if the list and pair inheritance is as on the published all-two split walk. Explicitly write
\[
\begin{array}{c|c|c}
 \text{site}&\text{list}&\text{outgoing pair}\\
 O&\{a,b,c,d\}&ab\\
 X&\{a,b,h,g\}&ah\\
 Y&\{a,h,c,d\}&tc\\
 Z&\{t,c,b,g\}&-
\end{array}
\qquad t\in\{a,h\}.
\]
Here \(c\) names whichever of the two \(O\)-private labels is used at the last step, independently of the other choices. The indicated pairs are the respective cofinal exact pairs on the first three edges. The “split” inheritance gives precisely these lists: the receiving four-list is its shared pair plus the two old exteriors, and the two possible new outgoing diagonals each use one shared and one exterior. Relabeling covers either choice of outgoing diagonal at \(X\).

### Geometry and block signs

By the two strict back-turns, \(|O-Y|<1\) and \(|X-Z|<1\) (the sum of two unit vectors with angle greater than \(120^\circ\)). Also \(|O-Z|\ne1\). To check the latter exactly, take the three unit displacement vectors in order to be
\[
                     1,\quad -e^{i\epsilon},\quad
                            e^{i(\epsilon+\delta)},
             \qquad |\epsilon|,|\delta|<60^\circ .
\]
The local lists alone exclude zero errors. If \(\epsilon=0\), then \(Y=O\), although \(b\) is in \(S(O)\setminus S(Y)\). If \(\delta=0\), then \(Z=X\), although \(c\) is in \(S(Z)\setminus S(X)\). Hence both errors are nonzero, even without an open direction-window hypothesis. Expanding the squared norm gives
\[
 |O-Z|^2-1=-8\sin(\epsilon/2)\sin(\delta/2)
                                  \cos((\epsilon+\delta)/2)\ne0 .
\]

For any shared hue on a named pair of sites, let its role be “same” or “different” according as the two blocks coincide or differ. For a cofinal exact entering pair the roles of its two labels must be opposite: near its receiver block identities are fixed, and at an exact pair point on the emitter's circle its two hues must cover opposite radial sides. If both roles agreed, the two-color neighborhood could cover only one side. In addition, at a pair of sites at strict distance below one any shared hue has role same. At a pair whose distance is not one *all* shared hues have the same role: they are all same below one, all different above one.

Let \(r\) be the role of \(a\) on \(O,X\). The role of \(b\) on \(O,X\) is opposite \(r\). The hue \(b\) at \(Z\) belongs to its block at \(X\) by \(|X-Z|<1\). Thus the role of \(b\) on \(O,Z\) is opposite \(r\).

* If \(t=a\), then \(a\) is also at \(Z\) and has its \(X\)-block there. So \(a\) has role \(r\) on \(O,Z\), contradicting the opposite role of \(b\) on this nonunit pair.
* If \(t=h\), then \(a\) at \(Y\) has its \(O\)-block by \(|O-Y|<1\). Hence \(a\) on \(X,Y\) has role \(r\), and \(h\), its entering companion there, has opposite role. At \(Z\) the hue \(h\) has its \(X\)-block, so its role on \(Y,Z\) is still opposite \(r\). Its entering companion \(c\) on \(Y,Z\) has role \(r\). Since \(c\) at \(Y\) has its block at \(O\) (again by \(|O-Y|<1\)), the role of \(c\) on \(O,Z\) is \(r\). This contradicts the role of \(b\) just as before.


This freezes the local statement only. Whether an older global preparation supplies these lists and two strict back-turn inequalities in the required common representative is a separate dependency check; nothing in this local proof claims it.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
