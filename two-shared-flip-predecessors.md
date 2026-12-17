# An incoming flip rules out predecessors on both sides

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a backwards infinite transmitter walk in one prepared sample satisfying (T). Throughout work at sites far enough back that the selected outgoing receiver also transmits and has a subsequent outgoing step to a transmitter. At every such site, **every** predecessor, not just the selected one, enters with a back turn by [the back-turn theorem](two-shared-back-turn.md), applied with that predecessor as first site. The same is true one or more sites further back along any incoming branch by [the predecessor theorem](two-shared-predecessor.md). Nothing here supposes the sites distinct along a walk.

Put a site O at the origin with outgoing receiver \(X=e_0\), using [the four-window notation](two-shared-four-windows.md). In degrees the possible predecessor bearings now reduce to
\[
                     -60+t,\quad c<t\le a,\qquad
                          p,\quad b\le p<r .
\]
Call these the negative and positive sides. They lie respectively below and above **every** point of \(A^+\) in the chosen lift: each direction avoids the interior of the projected A range and cannot itself be A because it shares a cross. Every predecessor has an anchor in the negative A lift, at projection t or \(p-60\), respectively. Thus \(A^-=[180+u',180+v']\) is a single nondegenerate interval. Its end colors, always different, are g and h in that order. Indeed otherwise the exterior gaps
\[
                      (60+a,180+u'),\qquad (180+v',240+b)
\]
have equal exterior colors at their respective ends. Neither gap contains a predecessor, so no repeated exterior double occurs within either gap. Their lengths must be at most 60 by the usual comparison at spacing 60. This would give \(u'\le a-60,\ v'\ge b\), contradicting \(v'-u'<60\).

## 1. Negative predecessor

Assume there is at least one negative predecessor and choose the one with least t. There are only finitely many: each pins one true cross at O to its circle by the opposed radial restrictions, and one fixed nondegenerate continuum of that cross through O determines at most one such circle locally. See also [the split-extreme argument §1](two-shared-split-extreme.md). The exterior immediately after \(300+t\) is h. In fact for \(c<z<t\) the two positions \(240+z,300+z\) are off both primaries. The first is between the negative A end and the B start \(240+b\), and the second lies before the whole positive A lift. No repeated exterior double occurs there by the choice of t. The second thus has g throughout from the B end at \(300+c\), and the switch at the predecessor gives h on the other side.

## 2. The flip

Let Y be the next outgoing receiver at X. Suppose \(Y-X\) has physical bearing \(120+t_1\), \(0<t_1<60\), in this same frame. At X use local angles s corresponding to physical \(120+t_1-s\), and use subscripts 1 there. This is the changed-handedness case. The selected incoming O has local bearing \(-60+t_1\).

**Claim.** X has no positive predecessor in that frame.

The outgoing type at X is \(I=ih\) from [the back-turn proof](two-shared-back-turn.md); the other type is \(J=jg\), with \(A=ij\) at O. The J shift at local bearing 300 has physical bearing \(180+t_1\). We have \(t_1\ge v'\). For \(0<t_1<u'\) that bearing at O is through in g: it lies in the terminal part of the first displayed gap, above \(120+a\), where comparison with the position 60 earlier gives the constant terminal choice g. For \(u'<t_1<v'\) the A interval there gives through j. Either through arc precludes J on the circle of X at the same physical bearing by transversality. For \(t_1=u'\), at one side g is through and at the other j, preventing J from approaching there on either side. This too is impossible since the shift is primary.

The old lower B interval translates to I at X, in particular at physical bearing 300, or local bearing \(180+t_1\). Thus the negative A lift in the new chart has I on the entire physical interval from 300 up to \(300+t_1-u'_1\). Were \(u'_1<t_1-t\), it would conflict with the through h of §1 immediately after \(300+t\). Hence
\[
                         u'_1\ge t_1-t\ge v'-t\ge0 .
\]
A positive predecessor at X would force the negative A lift there to contain its anchor of negative projection, a contradiction.

**Consequence.** If X has predecessors on both sides, every predecessor O of X has predecessors on just one side relative to its outgoing X. Otherwise choose the handedness at O so \(Y-X\) has the positive back bearing \(120+t_1\); this is possible by the strict back-turn theorem. O would have a negative predecessor too, contradicting the claim.

*Independently checked AI-assisted working proof; not peer reviewed.*
