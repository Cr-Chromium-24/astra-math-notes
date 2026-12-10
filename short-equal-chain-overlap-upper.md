# The upper short-width chain-overlap case

*AI-assisted research note; not peer reviewed.*

Companion to the [lower chain proof](short-equal-chain-overlap-lower.md). Use the same orthogonal equal-width column model with presets
\[
 T_0=\{A,B,C\},\quad T_1=\{A,B,D\},\quad T_2=\{C,E,F\}
\]
and an arbitrary measurable row triple mask. The widths in this note satisfy
\[
 3/14\le a\le\sqrt3/8,\qquad P=3a,\qquad \varepsilon=5a-1 .
\]
**Theorem.** There is no proper selector in this range. Hence, in combination with the lower proof and the exact short-window reduction, the chain-overlap pattern is excluded throughout the short equal-width regime. No claim is made about universal-guard overlaps or unrestricted plane colorings.

Use the same weak-to-ordinary finite-list transfer on density heights, exact horizontal core transport, and row-mode catalog as in the lower proof. Explicitly, \(I_{X,U},J_U,K_X,L_{X,U}\) are the four rigid forms described there for \(X=A,B\) and \(U=E,F\), and \(G_V=\{A,B,V\}\) is flexible with \(V=C,E,F\). Here \(G_E,G_F\) are *wide*: at each row their full open types 0 and 1 offer only \(A,B\). The \(G_C\) mode has the narrower, common binary interval \((\varepsilon,2a)\) per period, except its seam at \(a\). At good heights it offers only \(A,B\) there as well. This follows from the \(C\) singleton in type 2 knocking \(C\) out of type 0 on the right core. All row labels considered below can be required at their respective density-one heights after the finite common-translation transfer; a.e. statements about unions of good modes equivalently use translations into their conull actual chart lists.

## 1. Exact odd circuit between two flexible rows, one wide

Put
\[
 r_*=1/10,\qquad d_*=\sqrt{99}/10,\qquad t=1-P .
\]
Consider two flexible rows at vertical separation \(d_*\), one wide. Use coordinates \((k,x)\) to mean horizontal position \(kP+x\) for \(k\in\mathbb Z\), with the open binary interval in the wide row \(0<x<2a\), and the one in the other row \(\varepsilon<x<2a\) (the other row could also be wide). Choose
\[
              11a-23/10<u<\varepsilon .
\]
This is nonempty, since \(a\le\sqrt3/8<13/60\). Consider the 13 vertices in the following order, closing back to the first. \(W\) denotes the wide row, \(N\) the other flex row; \(W,N\) here are not palette names.
\[
\begin{array}{c|r|l}
\text{row}& k & x\\ \hline
W&0&u\\
W&1&u+t\\
N&1&u+t-1/10\\
W&1&u+t-2/10\\
N&1&u+t-3/10\\
W&1&u+t-4/10\\
W&2&u+2t-4/10\\
N&2&u+2t-5/10\\
W&2&u+2t-6/10\\
N&2&u+2t-7/10\\
N&0&u+3/10\\
W&0&u+2/10\\
N&0&u+1/10
\end{array}
\]
All same-row steps have signed horizontal length \(1,1,-1\) in order, using \(P+t=1\); row-changing steps have horizontal displacement \(-1/10\) and vertical magnitude \(d_*\), hence exact unit length. The vertices are distinct, since within a given row and period block the listed coordinates are distinct, and different blocks have disjoint coordinate intervals.

Membership is strict. In block 1 the top local coordinate \(u+t<2a\), the lowest wide coordinate \(u+t-4/10>0\) since \(11a-23/10>3a-6/10\) throughout the range. Its lowest narrow coordinate \(u+t-3/10>\varepsilon\) since \(11a-23/10>8a-17/10\). In block 2 the first coordinate is \(<6/10-a<2a\), and the last is \(>\varepsilon\) by the choice \(u>11a-23/10\). In block 0 the largest coordinate \(u+3/10<2a\) since \(a<7/30\); the narrow coordinates are all \(>\varepsilon\) since \(u>0\) and \(\varepsilon<1/10\). Choose \(u\) generically in its open interval to avoid all finitely many type seams. Hence the circuit is a strict odd unit-distance circuit in the common \(A,B\) lists, impossible. It applies to good density heights as well, with arbitrary masks elsewhere. In particular **a wide flex density height has no flex density height exactly \(d_*\) away**.

## 2. Relations on an open interval of almost vertical offsets

Let
\[
 \mathcal H=\big\{\sqrt{1-r^2}:\varepsilon<r<a/2\big\}.
\]
It is an open interval that contains \(d_*\), since \(\varepsilon\le5\sqrt3/8-1<1/10<a/2\). In the following exact pair tests the vertical separation is in \(\mathcal H\), so its required horizontal magnitude is \(r\) in the above range.

**Rigid against rigid.** As in the lower proof's mode table, the two palettes must be disjoint. The rigid–rigid comparison there needs only \(\varepsilon<r<a/2\). To check this precisely: repeated shared \(A,B,C\) in the same type have full or one-hop cores of length at least \(a-\varepsilon>a/2\). In different types at least one core is full, and the two chosen adjacent copies' minimum gap is at most \(\varepsilon\), with maximum greater than \(r\). For repeated private \(D\) the nested same-side cores are the full interval, the right one-hop, or the right two-hop. A pair using at least one full/one-hop core admits all \(r<a-\varepsilon\); if both are two-hop, both modes are \(K\) and \(C\) repeats in full type 2 instead. Repeated \(E,F\) use left cores; if both are two-hop the two \(I\) modes instead repeat \(C\) in the same one-hop core of type 0. This proves the claimed disjointness in all rigid cases.

**Rigid against wide \(G_U\) (\(U=E,F\)).** Again the palettes must be disjoint. If \(U\) is in the rigid palette, its forced core in type 2 has an endpoint at a column seam and can meet the full wide \(U\) column at horizontal magnitude \(r<a\). For common \(X\in\{A,B\}\), let \(\overline X\) be the other of these hues. The rigid \(X\) occurs either in type 0 on a full or right one-hop core, or in type 1 on a full core. 
* For source type 0, choose \(0<\xi_0<r-\varepsilon\) in wide type 0. Its mate at rigid type 0 coordinate \(\xi_0+r\) lies in the right core (\(\varepsilon<\xi_0+r<2r<a\)), forbidding \(X\) and making \(\overline X\) there. A horizontal \(-1\) edge to wide type 1 at \(\xi_1=\xi_0+\varepsilon<r\) forces \(X\), contradicting its vertical mate in rigid type 0 at \(a+\xi_1-r\) (again in the right core).
* For source type 1, choose \(\xi_0\in(a-r,a-\varepsilon)\) in wide type 0. In wide type 1 at \(\xi_1=\xi_0+\varepsilon>r\), the rigid same-type unit mate at \(\xi_1-r>0\) excludes \(X\), making \(\overline X\). A horizontal \(+1\) edge back to wide type 0 at \(\xi_0\) forces \(X\); its mate in rigid type 1 at \(\xi_0+r-a>0\) contradicts this. 
These tests require both wide types to have only the two names \(A,B\); this is why no identical claim is made about arbitrary narrow flex sites.

**Rigid \(J_U\) against narrow \(G_C\).** \(J_U=\{D,C,U\}\) forces \(C\) on all of type 0; \(G_C\) forces \(C\) on all of type 2. Their adjacent copies have a strict near-vertical unit pair across their seam for any \(0<r<a\). Similarly \(K_X\) repeats the full \(C\) type 2 of \(G_C\); and \(I_{X,U}\) repeats it across a seam, using \(C\) on type 0's left one-hop core in \(I\) adjacent to the full type 2 in \(G_C\). Two \(G_C\) rows repeat their full \(C\) type 2 and so cannot have a separation in \(\mathcal H\).

## 3. Eliminate \(J\), wide \(G\), and \(K\)

A \(J_U\) density height \(z\), at every positive or negative offset in \(\mathcal H\), must see the complementary wide mode \(G_{U'}\), where \(\{U,U'\}=\{E,F\}\): no rigid palette is its complement, and the narrow flex repeats \(C\) as shown above. The whole open offset interval is a.e. of that wide mode, hence every point of it is a density-one \(G_{U'}\) height.

At a wide \(G_{U'}\) density height \(y\), the exact offsets \(\pm d_*\) can meet no flex height of positive density by §1, and any compatible rigid density height must be exactly the complement \(J_U\) by §2. In particular the wide and rigid tests combine: every point in the interval \(z+\mathcal H\) has density-one wide type, hence \(z+\mathcal H-d_*\) is a.e. of type \(J_U\). This last open interval contains a fixed neighborhood of \(z\), since \(d_*\in\mathcal H\). It follows that the density-one \(J_U\) set, if nonempty, fills the line by iterations, contradicting the original forced-wide interval. Thus all \(J_U\) heights are null. The same exact-\(d_*\) rule then excludes wide modes on positive measure: their density heights would force \(J\) after translation on all points except possible null exceptions. In the exact-offset arguments use the strict finite witnesses with common small translations if original selectors had null exceptions; density-one at both involved heights suffices.

For \(K_X=\{X,D,C\}\), the remaining narrow flex target is incompatible via repeated full \(C\) in type 2. A rigid target would have to be the complement \(\{\overline X,E,F\}\), but that is not an admissible mode (types 0 and 1 would both be singleton \(\overline X\), giving a horizontal unit edge). Therefore \(K_X\) is null as well.

## 4. Remaining two families must flip under an open interval of shifts

Only \(I,L,G_C\) can now occur a.e. Let \(U_L\) be the union of the \(L\)-height sets and \(U_{\rm other}\) the union of \(I,G_C\). At separation in \(\mathcal H\):
* Two \(L\) rows always repeat \(D\) on type 1's right one-hop core, whose length is \(a-\varepsilon>r\). They conflict.
* Two \(I\) rows repeat \(C\) on type 0's left one-hop core. They conflict.
* A pair of narrow flex rows repeats full \(C\) in type 2, while a pair of \(I\) and narrow flex repeats \(C\) across the common type 0/2 seam, exactly as in §2. They also conflict.

Thus good heights at those offsets must belong to different families. For a density point of a union of modes, approximate it by good density-one points of individual modes of that family. Openness of the offset condition then prohibits any good height of the same family in the relevant open translate. The translates by both signs of \(\mathcal H\) belong to the other family a.e., and each point of those open translates is density-one for that other family. Composing the two moves shows that either nonempty density-one set is stable under the interval \(\mathcal H-\mathcal H\) about zero and hence fills the line. This contradicts the required flips. The upper-range proof is complete.
