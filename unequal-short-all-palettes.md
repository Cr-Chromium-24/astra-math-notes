# An obstruction for unequal three-column periods below \(1/2+\sqrt{13}/4\)

*AI-assisted research note; not peer reviewed.*

**Main theorem.** For three consecutive column types of arbitrary positive widths, repeated with horizontal period \(P\), the Cartesian triple-list template has no ordinary proper selector if \(P<1/2+\sqrt{13}/4\). The first four sections handle \(P<3/4\); §5 handles the remaining interval up to the strict threshold. Neither equality at the threshold nor unrestricted plane six-colorings are decided. This is a prescribed list constraint on the entire plane, not the problem of coloring a single finite-height strip (see [Oostema, Martins, and Heule, *Coloring Unit-Distance Strips using SAT*](https://www.cs.cmu.edu/~mheule/publications/LPAR23-CNP.pdf)).

Use orthogonal Euclidean coordinates. Per horizontal period \(P<3/4\) there are three consecutive open columns of positive, possibly unequal widths \(w_0,w_1,w_2\). Each type has a fixed triple \(T_i\) of the same six hues, and each physical height has an arbitrary triple of allowed hues. A selector must use a hue in the intersection at every strict-column site and separate the endpoints of each exact unit edge. The row triples and all actual hues may be nonmeasurable, and actual colors need not be periodic.

**Theorem.** No such selector exists. This is an extension from equal widths to the whole short-period class, not to all unequal periods and not to the unrestricted plane. Via finite strict extraction, it also excludes weak-a.e. selectors with the same masks, and gives a local open geometry obstruction at each covered width triple. There is no stated uniform margin or explicit finite vertex list.

By the [sharp short individual-family geometry](unequal-short-geometry.md), it suffices to work in its exact feasible simplex:
\[
3/5\le P\le3s/4,\quad s=\sqrt3/2,\qquad
w_i\le W(P)=\min(2P-1,s-P).
\]
Use the same notation
\[
P_*=(1+s)/3,\quad q=2P-1,\quad t=1-P,\quad L=P-2q=2-3P,\quad
\eta_i=q-w_i\ge0.
\]
In particular \(\min w\ge1-s,\ \max w\le(2s-1)/3<1/4,\ \max\eta\le(5s-4)/3<1-s\), and each one-hop core has length \(t-w_k\ge1-s\). Exact moves \(-1\) advancing a type or \(+1\) reversing a type give, respectively, a right or left core in the target strip; the former starts at \(\eta_{\rm source}\), the latter ends at \(w_{\rm target}-\eta_{\rm source}\). Every two-hop core touches an end of its strip and has length \(L\); the middle core from one exclusion on each side also has length \(L\).

If fewer than six names occur in the column lists, generic finite graph translations off seams and the ordinary lower bound six suffice. Otherwise the triple incidence count gives a universal column guard, or no universal guard and overlap pattern \((3,0,0),(2,1,0),(1,1,1)\). The repeated triple in \((3,0,0)\) has duty cycle \(1-w_k/P>1/2\), since \(w_k<P/2\); generic finite translation fills its internal seam before applying the ordinary band duty obstruction. The other three patterns are below. All height propagation here is **pointwise**: if a mode forces its complement at both signs of every offset in an open interval \(D\), and the complement forces it back, the mode's height set is stable by \(D-D\) and so is empty. No density or measurability is required.

## 1. Triangular overlaps

Use \(T_i=\{d_i,s_{i+1},s_{i+2}\}\) as in [the equal short triangular mode tables](short-equal-triangular-overlap-full.md). The same \(Q,U,C,V,N\) table applies, interpreting every right/left one-hop core with its actual source width via \(\eta_{\rm source}\), and every two-hop or middle core as above. The forcing paths are precisely the same horizontal steps; their cores are nonempty.

Choose any \(r\) in the nonempty interval
\[
\big(\max(0,5P-3-\min w),\ \tfrac12\min w\big).
\tag{2}
\]
For \(P\le P_*\), \(5P-3-\min w\le8P-5<0\). For \(P\ge P_*\), \(\min w\ge3P-2s\), and \(2P+2s-3< (3P-2s)/2\), since \(P\le3s/4<6-6s\). Thus (2) is valid. Compare rows at vertical separation \(R(r)=\sqrt{1-r^2}\).

A shared initial singleton \(s_j\) in one of its two carrier types forbids it throughout that same type in the other row (choose a same-column step by \(\pm r\), possible since \(r<w_i/2\)). It also forbids itself on the cap of width \(r\) in the other carrier facing the common seam. The [shared-label case table](short-equal-triangular-overlap-full.md#3-a-shared-singleton-excludes-its-hue-at-a-near-vertical-target-height) is unchanged: in the all-shared \(N\) target two horizontal hops force the initial hue in a two-hop core facing the forbidden cap; a mixed target containing that hue either forces it in the same carrier, at the opposite carrier's entire column, or in the one-hop core facing the same seam. All the cores have positive width. A shared name propagated in both mixed rows (rather than initial in either) is either accompanied by a common initial singleton, or forced in the two seam-facing one-hop cores. The latter realize magnitude \(r\) because each one-hop length is \(\ge1-s>\frac12\min w\).

For a common private, the [full G/S matrix](short-equal-triangular-overlap-full.md#4-full-collision-matrix-at-one-common-interval-of-projections) has the same entries. The “S” entries rely only on initial shared names, just proved. Full-core comparisons work because \(r<w_i/2\). Same-side comparisons with a one-hop core work because that core has length at least \(1-s\). Opposite one-hop cores within one type overlap by \(L\), with maximal possible separation \(w_i>r\). The only potentially positive gap is an opposite two-hop/one-hop pair: its gap is at most \(\eta_j-L=5P-3-w_j\) for the one-hop source \(j\), and maximum separation is \(w_i\). Condition (2) strictly bridges the gap. This proves every rigid/rigid repeated-name conflict for all \(r\) in (2).

Hence any mixed row forces its complement at both signs of an open interval of offsets (the all-shared target is forbidden as above). The complement is mixed or inadmissible. Iteration eliminates all mixed rows. For the remaining all-private \(Q\) and all-shared \(N\), the [pointwise regular-open residual argument](equal-three-columns-pointwise-finite-stability.md#2-the-arbitrary-triangular-nq-residual) works at these unequal widths too: replace \(Q\) by \(\operatorname{int}\overline Q\) using its fixed private assignment, and keep \(N\) on the open complement of \(\overline Q\). Approximation to actual \(Q\) heights inside this interior, adjusting horizontal displacement within open columns, preserves properness. The two resulting three-colorable open height charts have dense union, contrary to the ordinary dense-open height split theorem. No assumption on measurability of \(Q\) enters.

## 2. Chain overlaps

Use cyclic \(T_0=\{A,B,C\},T_1=\{A,B,D\},T_2=\{C,E,F\}\). The [complete \(I,J,K,L,G\) mode table](short-equal-chain-overlap-lower.md#1-mode-table-and-exact-core-transport) still applies with the transported one-/two-hop cores. To avoid confusion in this section, \(L\) with a subscript refers to a rigid row mode, whereas the scalar \(L=2-3P\) is the common two-hop length.

The two rigid rows have a repeated-name unit collision whenever their projection \(r\) satisfies
\[
             \max\eta<r<\min\big(\min w,\ \min\{\text{one-hop lengths}\}\big).
\tag{3}
\]
Indeed repeated shared names in the same type have full or one-hop cores. Across types at least one core is full, and the gap between facing copies is at most \(\max\eta\). Private events use one carrier: \(D\) lies in nested same-side full/right one-hop/right two-hop cores; \(E,F\) in nested full/left one-hop/left two-hop cores. If both repeats are on two-hop cores, the two \(K\)'s or two \(I\)'s also repeat \(C\) on a full or one-hop core. These are exactly the same mode checks as in the equal proof.

### 2a. Lower short periods

When \(P<3/2-s\), choose \(r\) satisfying (3) and \(r>\eta_0+\eta_2=w_1-L\). Such an open interval exists. Below \(P_*\), both lower bounds are at most \(5P-3\) and both upper bounds at least \(L>5P-3\) since \(P\le P_*<5/8\). Above \(P_*\), the lower bounds are at most \(2s-1-P\) and \(s+2P-2\), each \(<1-s\) in this range, and both upper bounds at least \(1-s\).

A rigid row and a flex row cannot share a palette name at these offsets. For the flex singleton \(U=C,E,\) or \(F\) in type 2 use its full core: if the rigid carrier is the same type, the full core and its nonempty seam-touching rigid core realize \(r<w_2\); for \(C\) in rigid type 0 use adjacent copies (gap \(\le\max\eta\)). For a repeated \(X=A\) or \(B\), we spell the two exact binary forcing tests, including the narrow flex \(G_C\).
* If rigid \(X\) is in type 0 (full or right one-hop starting at \(\eta_2\)), choose local flex type-0 coordinate
\[
          \xi_0\in\big(\eta_2,\min(r-\eta_0,w_0-r)\big).
\]
This is nonempty by \(r>\eta_0+\eta_2,\ r<w_0-\eta_2\). A same-type mate at \(\xi_0+r\) forbids \(X\); the flex site only offers \(A,B\) there, so uses the other name. The exact horizontal \(-1\) hop forces \(X\) in flex type 1 at \(\xi_1=\xi_0+\eta_0<r\). Its rigid type-0 mate across the seam has coordinate \(q+\xi_0-r\), which is \(<w_0\) by \(\xi_1<r\) and \(>\eta_2\) since \(r<w_2\). That mate has hue \(X\), contradiction.
* If rigid \(X\) is in type 1 (full), choose flex type-0 coordinate
\[
          \xi_0\in\big(\max(\eta_2,w_0-r,r-\eta_0),\,w_1-\eta_0\big).
\]
The endpoint is larger than each lower bound since \(L>0,\ r>\eta_1,\ r<w_1\), respectively. At flex type 1 coordinate \(\xi_1=\xi_0+\eta_0>r\), a mate at \(\xi_1-r\) forbids \(X\), forcing the other name. The horizontal \(+1\) hop back forces \(X\) at \(\xi_0\) (the possible flex \(C\) is excluded because \(\xi_0>\eta_2\)). Its adjacent rigid type-1 mate at \(\xi_0+r-w_0>0\) repeats \(X\), contradiction.

Thus every rigid \(B\) forces a complementary palette on an open interval of offsets, and every non-\(J\) rigid mode complements to another rigid mode or an inadmissible palette. Iteration leaves only \(J_U=\{C,D,U\}\) and flex \(G_V=\{A,B,V\}\). All \(J\) share \(C\) on full type 0, so their heights avoid the open distance interval \(D=(R(P+w_0),R(P-w_0))\) from adjacent copies. This contains \(s\), since \(P+w_0>1/2>P-w_0\) (the latter is \(\le2W<1/2\)). All flex modes have the same binary block on \((\eta_2,w_0+w_1)\) modulo \(P\) off its inner seam, of length \(t=1-P\). A horizontal-base unit triangle fits this periodic x-core: its projected residues \(0,1-P,1/2\) have largest gap \(t\), greater than the omitted width \(q\). Therefore two flex heights cannot differ by \(s\). From a \(J\) height \(z\), the entire \(z+D\) is flex, and then \(z+D-s\) is \(J\), an open neighborhood of \(z\). Iteration contradicts the \(J\) prohibition. If \(J\) is absent, so is hue \(D\), impossible.

### 2b. Upper short periods

When \(P>(s+2/5)/2\), choose an open interval about \(r_*=1/10\) satisfying (3): \(\max\eta\le2s-1-P<1/10\), and both upper bounds in (3) exceed \(1/10\). In rigid–**wide flex** \(G_E,G_F\) comparisons, the tests above need no \(\xi_0>\eta_2\), because all of type 0 is binary. For the first test use \(0<\xi_0<\min(r-\eta_0,w_0-r)\) and then \(\xi_0+r>\eta_2\) because \(r>\max\eta\). In the second test omit \(\eta_2\) from the maximum. Thus the exact rigid–wide disjointness rule holds around \(r_*\), though not asserted against \(G_C\).

The [13-cycle of the upper chain proof, §1](short-equal-chain-overlap-upper.md#1-exact-odd-circuit-between-two-flexible-rows-one-wide) works with the same physical spacings and exact table when one flex row is wide, at height gap \(d_*=\sqrt{99}/10\). The new wide block has length \(M=w_0+w_1=P-w_2\), and the other flex row's common binary block is \((\eta_2,M)\) with \(M=\eta_2+t\). In that table take
\[
                  \max(P-3/5,\,\eta_2+7/10-2t)<u<\eta_2.
\]
It is nonempty because \(M\ge2P-s>2/5\) and \(P<13/20\), equivalently \(P-3/5<\eta_2\) and \(7/10-2t<0\). The first wide block-1 entry \(u+t<M\) and its last wide entry \(u+t-4/10>0\); its lowest narrow entry \(u+t-3/10>\eta_2\) since the chosen lower bound exceeds \(\eta_2+3/10-t\) by \(P-3/5>0\). The block-2 first coordinate is \(<\eta_2+2t-4/10<M\) since \(t<2/5\); its last narrow entry \(u+2t-7/10>\eta_2\) by construction. Finally block 0's top \(u+3/10<M\) since \(t>3/10\), and its lowest narrow entry \(u+1/10>\eta_2\) since \(7/10-2t>-1/10\) follows from \(t<2/5\). Other memberships lie between these strict extrema. A generic \(u\) avoids all seams. Therefore a wide flex at height \(y\) forbids any flex at \(y\pm d_*\).

The final rules in the equal upper proof now apply verbatim. In more detail, every \(J_U\) height forces its complementary wide flex near \(\pm d_*\): all rigid repetitions are excluded by (3), and narrow \(G_C\) repeats \(C\) between full adjacent carriers. A wide flex at exact offset \(d_*\) in turn requires its complementary \(J_U\), by the odd cycle and the rigid–wide rule. Thus a \(J_U\) height creates a neighborhood of itself in \(J_U\) by an open-offset move followed by the exact \(d_*\) move; no \(J\) can occur, and then neither can wide flex. A \(K_X\) has an inadmissible complement \(\{\overline X,E,F\}\) and cannot be at those open offsets from narrow \(G_C\) because their full \(C\) repeats in type 2; hence no \(K\) occurs. The remaining \(L\) vs \(I/G_C\) families must flip under all offsets in the open interval near \(d_*\): two \(L\) repeat \(D\) on a one-hop core; two \(I\) repeat \(C\) on a one-hop core; two \(G_C\) repeat full \(C\); \(I,G_C\) also repeat \(C\) across the type 0/2 seam using \(I\)'s left-facing \(C\) core. Composing flips gives an impossible neighborhood of zero.

The ranges 2a and 2b overlap, since \((s+2/5)/2<3/2-s\). Thus the entire short simplex is closed in the chain pattern.

## 3. Universal column guard

Take cyclic \(T_0=\{g,1,2\},T_1=\{g,3,4\},T_2=\{g,1,5\}\). The [common-guard row mode table](short-equal-common-guard-full.md#2-exhaustive-admissible-row-mode-table) remains exact with the transported cores: an inadmissible row either misses a column or forces a common singleton in two columns linked by a horizontal unit edge on a nonempty one-hop core. The names \(N_j,F_j,H^2_j,H^5_j,G_{12},G_{15},G_{25},G_{2j},G_{5j}\) are as in that table.

Choose initially an open interval of \(r\)'s such that
\[
 \max(\max\eta,L/2)<r<\min(\min w,\min\{\text{one-hop lengths}\}).
\]
It exists by the margins in (2) (also \(L/2\le1/10<1-s\)). The associated vertical offsets are \(R(r)\).

A \(G\) row cannot meet any other guard-singleton row at such an offset: their same-type or adjacent-type full cores give exact contact. It also excludes any neutral \(N_j\) row. If the initial guard is in the middle, its direct near-vertical shadows force 1 in both outer caps of width \(r\) facing the middle. Their horizontal difference ranges in \((w_1,w_1+2r)\). If \(w_1<q\), this interval contains \(q\) since \(r>\eta_1/2\); if \(w_1=q\), it instead contains \(t=q+L\). The appropriate signed horizontal unit displacement has the named residue, causing a conflict.

For a guard forced in an **outer** type \(i\) at the source row, let its other outer type be \(j\). The same geometric test also applies to hue 1 forced in an outer type of a source \(H\) row and a neutral target. Write \(h\) for the fixed source hue, the alternative being the other of \(g,1\). If \(j\) is the cyclic successor of \(i\), choose local target \(j\) coordinate
\[
          \xi_j\in(\eta_i,\min(r,w_j,\eta_i+w_i-r)).
\]
This is nonempty since \(\eta_i<r<w_i\) and the one-hop length \(w_j-\eta_i>0\). The corresponding target site in type \(i\) at \(\xi_j-\eta_i\) is forced to the alternative by its same-type unit mate to the right at the source height. Its horizontal unit edge forces \(h\) at the specified target in \(j\), but that site lies in the direct exclusion cap of \(h\) facing the source type. If \(j\) is instead the predecessor, choose
\[
          \xi_j\in(\max(w_j-r,r-\eta_j,0),\,w_i-\eta_j).
\]
The inequalities follow from \(r>\eta_i,\ r<w_i\) and the positive one-hop length. The target mate in type \(i\) at \(\xi_j+\eta_j\) is forced to the alternative by its left source mate; the same horizontal contradiction occurs in the direct exclusion cap facing the source. In both cases all contacts are exact and strict.

Consequently any \(G\) source forces the target to omit \(g\). Any \(H\) source forces the target to omit 1: the neutral case was just proved; a second \(H\) already has a full 1 singleton; and \(G_{12},G_{15}\) force 1 on a one-hop core facing the outer/outer seam, so the direct cap (or same-type full-to-core contact) excludes them. Now the same complement table in [the equal proof, §4](short-equal-common-guard-full.md#4-rigid-complement-pairs-then-an-odd-horizontal-path) applies: \(G_{25}\) has no g-free target, \(G_{2j}\) pairs exactly with \(H^5_k\) for the other middle label, and \(G_{5j}\) pairs exactly with \(H^2_k\). The repeated-private comparisons are full or one-hop cores in the same type. Two opposite one-hop cores overlap by \(L>0\) and have maximum separation \(w_i>r\); same-side one-hop cores realize \(r\) by their lengths. Thus all these modes disappear by open-offset iteration.

Only \(G_{12},G_{15}\) still contain a singleton guard, now in the middle type. In a \(G_{12}\) row the private 2 must occur somewhere. Otherwise the row uses only \(g,1\), and an odd horizontal path with both endpoints in the middle type, forced \(g\), is impossible. Such a path exists strictly off all seams: if \(P\le5/8\) use length 3 since \(|3-5P|\le1/8<w_1\); if \(P\ge5/8\) use length 5 since \(8P-5<3P-2s\le w_1\) (use \(P\le3s/4\) and \(23s<20\)). A generic choice in the open set of starting abscissae avoids the finitely many seam conditions. Similarly \(G_{15}\) must use its private 5.

For this last elimination choose the projection separately. If \(\eta_1>0\), take
\[
 \eta_1/2<r<\min(\min w,\ w_i/2),
\]
where \(i=0\) or \(2\) is the private carrier. Nonemptiness follows from \(\eta_1<\min w\). The middle cap argument still forbids neutral modes, and a \(G\) target shares a full guard singleton, so the only target is \(F_j\). Its private hue 2 or 5 is full in the required column type. Either signed horizontal step of magnitude \(r<w_i/2\) can be chosen to remain in that column from the parity-produced actual private site, giving a unit conflict. If \(\eta_1=0\), the guard at the middle source row is excluded throughout both outer columns there by exact horizontal propagation (the middle width is \(q\)). Thus \(G_{12}\) forces 1 throughout type 2 and then 2 on a seam-touching one-hop core of type 0; \(G_{15}\) symmetrically forces 5 on a seam-touching core of type 2. Take \(L/2<r<\min w\), so the middle cap test uses residue \(t\), and choose a forced private site near its seam so that its signed step of length \(r<w_i\) stays in the full target \(F_j\) column. This proves both final \(G\)-mode exclusions, with no premise of a forced full private column at nonaxial widths.

Only \(N_j,F_j\) remain. The two outer column types in \(N\) form a periodic two-list block, with omitted width \(w_1<t=1-P\); the horizontal-base equilateral triangle projections \(0,1/2,1\) have maximum residue gap \(t\), so their abscissae can all fit strictly in this block. Thus neutral heights cannot have separation \(s\). The \(F\) heights have a fixed private in each outer type, whose adjacent copies give horizontal differences \((P-w_i,P+w_i)\) containing \(1/2\), since \(P-w_i\le2W<1/2\). Their forbidden vertical differences thus contain an interval \(D\) about \(s\). Any \(F\) height forces \(N\) on its translate of \(D\), then \(F\) on its translate of \(D-s\), a neighborhood. This is impossible by iteration. Without \(F\), the palette omits 2 and 5, also impossible. This closes the universal-column-guard pattern, including rows in which the guard was omitted.

## 4. Strict extraction and scope

Each argument above is pointwise over the entire set of actual heights, with physical edges between strict-column sites and arbitrary per-height row triples. Therefore the joint list/row-variable compactness argument of [the pointwise stability note, §4](equal-three-columns-pointwise-finite-stability.md#4-finite-strict-extraction-and-perturbation-of-the-axes) supplies some finite strict witness at each fixed short triple of widths. Generic common translations then exclude weak measurable selectors with only a.e. adherence as well, since all its edge directions are fixed and only finitely many null events need be avoided. The same witnesses persist under small changes of geometry preserving physical row equalities (in particular small column-axis shear). No explicit vertex budget or neighborhood radius is asserted.

All of this concerns the prescribed Cartesian triple-mask architecture. In particular, the unrestricted plane question is not resolved by this proof. The following separate one-family estimate also covers an explicit medium-period range.

## 5. A medium-period extension by single-family geometry

The same three-column template is impossible for all \(P<P_0=1/2+\sqrt{13}/4\). It remains to treat \(3/4\le P<P_0<3/2\). Write \(a=P/3\). The largest column contains an equal sub-family of width \(a\), so its adjacent subset bands of total span \(4a\ge1\) and gap \(2a<1\) must be ordinarily three-colorable. The [two-band special case](exact-horizontal-three-band-criterion.md#exact-special-case-two-bands-whose-total-span-reaches-one) requires \(2a\ge\frac12\sqrt{3+a^2}\), or \(P\ge3/\sqrt5\). This already excludes the lower part of the medium range.

For any remaining \(P\), let \(w=\max_i w_i\ge P/3\). Adjacent copies of its actual column family have total span \(P+w>1\) and gap \(P-w\le2P/3<1\). By the same exact two-band criterion,
\[
P-w\ \ge\ \frac12\sqrt{3+w^2}.
\]
The left-minus-right side is strictly decreasing in \(w\ge0\). At \(w=1/2\) it is \(P-1/2-\sqrt{13}/4<0\), so \(w<1/2\). Therefore every width \(w_i\) satisfies
\[
w_i\ >\ P-1
\]
since the other two widths are both \(<1/2\). Adjacent copies of each type then admit horizontal displacement \(1\) in the strict difference interval \(P+(-w_i,w_i)\). This forbids every singleton of every row palette in the ordinary pointwise problem. The earlier product-mean obstruction to all nonempty intersections of size \(\ge2\) gives the contradiction. Hence, along with the short proof, all \(P<P_0\) are ruled out. Equality \(P=P_0\) is not asserted by this medium-period argument. It uses no measurability of row masks and also has finite strict extraction as in §4.
