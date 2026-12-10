# Chain-overlap masks in the lower short equal-width range

*AI-assisted research note; not peer reviewed.*

Use three equal open columns of width \(a\) per horizontal period \(P=3a\), and orthogonal Euclidean coordinates. The three column palettes are
\[
T_0=\{A,B,C\},\qquad T_1=\{A,B,D\},\qquad T_2=\{C,E,F\}.
\]
These are the \((2,1,0)\) pair-overlap pattern. The cyclic order can be taken as displayed by reflecting/translating the horizontal axis. Each height has an arbitrary measurable triple mask, and only the intersection with the column palette is offered. Colorings may be ordinary arbitrary or weak measurable with a.e. adherence; coordinate seams and null height exceptions may be discarded.

**Theorem.** No selector exists for \(1/5\le a<3/14\). We do not claim that this proof covers the remaining small short interval \(3/14\le a\le\sqrt3/8\), universal-guard column palettes, or all plane six-colorings.

We use the exact finite-list transfer of [the triangular-overlap proof, §1](short-equal-triangular-overlap-full.md#1-transfer-to-exact-good-height-lists): the unit conflicts can be tested at ordinary proper good-height lists, using finite common translations and compactness in the weak case. This preserves the original measurable height masks at all their density-one heights. Further a.e. statements on unions of several modes can also be tested via small common translations into these conull chart lists.

## 1. Mode table and exact core transport

Let \(\varepsilon=5a-1\). The local horizontal coordinate \(\xi\) of a column is in \((0,a)\). The exact shift \(-1\) has residue \(a+\varepsilon\) mod \(P\): from a source with \(\xi<a-\varepsilon\) it advances one type and adds \(\varepsilon\) to the local coordinate. The exact \(+1\) shift from \(\xi>\varepsilon\) goes backward one type and subtracts \(\varepsilon\). Thus a hue forced on the full source column forbids itself in the following type on \(R_1=(\varepsilon,a)\) and in the previous type on \(L_1=(0,a-\varepsilon)\). Two such hops in the same cyclic direction give \(R_2=(2\varepsilon,a)\), \(L_2=(0,a-2\varepsilon)\). All statements are over all column copies with that local coordinate. Use \(W=(0,a)\) for the full core; the symbol \(F\) remains a hue.

The row must meet both disjoint triples \(T_1,T_2\). Write \(X\in\{A,B\}\), \(U\in\{E,F\}\). All possible good-row modes and their forced regions are:
\[
\begin{array}{c|c|c|c|c}
\text{mode}&\text{row names}&\text{type 0}&\text{type 1}&\text{type 2}\\ \hline
I_{X,U}&X,C,U&C\text{ on }L_1&X\text{ on }W&U\text{ on }L_2\\
J_U&D,C,U&C\text{ on }W&D\text{ on }W&U\text{ on }L_1\\
K_X&X,D,C&X\text{ on }R_1&D\text{ on }R_2&C\text{ on }W\\
L_{X,U}&X,D,U&X\text{ on }W&D\text{ on }R_1&U\text{ on }W\\
G_V&A,B,V&A/B\text{ on }R_1&A/B\text{ on }W&V\text{ on }W
\end{array}
\]
Here \(V\in\{C,E,F\}\) in the last row, and if \(V\ne C\) the type 0 binary list is on all of \(W\). Call the first four forms *rigid modes* (the table does not claim that a whole column is forced where it specifies only a core) and \(G\) *flex modes*.

For exhaustiveness, if \(T_1\) has a singleton, it is \(X\) or \(D\). An \(X\) singleton accompanied by both \(E,F\) would make \(X\) a second singleton in type 0, impossible along a horizontal unit edge on its nonempty core. A \(D\) singleton accompanied by \(E,F\) leaves type 0 empty. The remaining choices with a \(T_1\) singleton are \(I,J\): in \(I\), \(X\) in type 1 excludes itself in type 0, whose ensuing \(C\) excludes \(C\) in type 2 by a second backward hop. In \(J\), \(C\) is initially singleton in type 0 and eliminates itself in type 2. If \(T_2\) has a singleton, the pair from \(T_1\) is either \(\{A,B\}\), giving \(G\), or \(\{X,D\}\). With singleton \(C\) in type 2, \(C\)-exclusion on type 0's \(R_1\) forces \(X\) and then \(D\) in type 1's \(R_2\) (mode \(K\)). With singleton \(U\in\{E,F\}\), \(X\) is initially singleton in type 0 and forces \(D\) in type 1's \(R_1\) (mode \(L\)). In \(G_C\), \(C\) is initially fixed in type 2 and removes itself from type 0's \(R_1\).

## 2. Exact complement rule at near-vertical offsets

Set
\[
\mathcal I=(2\varepsilon,a-\varepsilon),\qquad \mathcal H=\{\sqrt{1-r^2}: r\in\mathcal I\}.
\]
This open interval of projections is nonempty precisely when \(3\varepsilon<a\), i.e. \(a<3/14\). In particular \(r<a\), \(2\varepsilon<a\) and \(r>\varepsilon\) for every \(r\in\mathcal I\). If two good heights are at separation \(\sqrt{1-r^2}\) for \(r\in\mathcal I\) and **at least one height is rigid**, their row palettes must be disjoint. We verify all cases.

### Two rigid heights

For repeated shared \(A,B,C\), two forced cores in the **same** type are full or one-hop, hence can realize horizontal magnitude \(r<a-\varepsilon\). If the repeated shared hue is forced in **different** types, at least one of the two cores is full: \(A,B\) are always full when forced in type 1, and \(C\) is always full when forced in type 2. Take the occurrences at a common seam. The distance interval between the two cores starts at most \(\varepsilon\) and extends beyond \(r\), so there is an exact horizontal difference of magnitude \(r\).

For repeated private \(D\), its possible cores are \(W,R_1,R_2\), all on the same side. Any pair involving one of \(W,R_1\) admits horizontal magnitude \(r<a-\varepsilon\), by taking one position toward the far end of the larger core. If both cores are the two-hop \(R_2\), both modes are \(K\), and the repeated shared \(C\) is actually full in type 2. For repeated \(U=E,F\), similarly the possible cores are \(W,L_1,L_2\); the only pair with two occurrences of \(L_2\) consists of two \(I\) modes, which also repeat \(C\) on all of a one-hop \(L_1\). This finishes the rigid–rigid comparison.

### One rigid height and one flex height

In a \(G_V\) row, \(V\) is full in type 2. If it occurs in the rigid palette, its indicated forcing creates a unit pair. For \(E,F\), its rigid core is in the same type, with an endpoint at a column seam; \(W\) paired with any such nonempty core can realize \(r<a\). For \(C\), either the rigid carrier is again type 2 and full, or it is type 0 with full or one-hop core, giving a cross-seam contact since \(r>\varepsilon\).

It remains to exclude a shared \(X\in\{A,B\}\) from a rigid palette facing a flex row. In a rigid row \(X\) lies either in type 0 on \(W\) or \(R_1\), or in type 1 on \(W\). On the flex row types 0 and 1 form a binary pair on type 0's \(R_1\) and all of type 1. Let \(\bar X\) be the other hue of this pair.

* **Rigid \(X\) in type 0.** At the flex row choose
  \(\xi_0\in(\varepsilon,\min(r-\varepsilon,a-r))\) in type 0. The interval is nonempty. A near-vertical unit edge to its own type at rigid coordinate \(\xi_0+r\in R_1\) forbids \(X\), forcing \(\bar X\) (the possible \(C\) in \(G_C\) is already excluded on \(R_1\)). The exact horizontal \(-1\) edge to type 1 at \(\xi_1=\xi_0+\varepsilon<r\) then forces \(X\) at that target. Its near-vertical unit mate in the adjacent rigid type 0 has coordinate \(a+\xi_1-r\in R_1\), again hue \(X\); contradiction.
* **Rigid \(X\) in type 1.** In the flex row choose \(\xi_0\in(\max(a-r,r-\varepsilon,\varepsilon),a-\varepsilon)\) in type 0, a nonempty interval since \(r>\varepsilon\), \(r<a\), and \(2\varepsilon<a\). At flex type 1 coordinate \(\xi_1=\xi_0+\varepsilon>r\), its own-type rigid mate at \(\xi_1-r>0\) excludes \(X\), forcing \(\bar X\). The exact \(+1\) reverse edge to flex type 0 at \(\xi_0\) then forces \(X\), since \(\xi_0>\varepsilon\) excludes \(C\) even for \(G_C\). But \(\xi_0>a-r\) gives a near-vertical mate in the adjacent rigid type 1 of color \(X\); contradiction.

All same-type and adjacent-type contacts use strictly interior positions. This proves that at the specified offsets a rigid source and any good target must use complementary row palettes.

## 3. Density propagation leaves only \(J\) and flex modes

Any rigid mode other than \(J_U\) contains \(A\) or \(B\), so its complement cannot be a flex mode. From a density-one occurrence of such a rigid \(B\), both offset intervals \(+\mathcal H,-\mathcal H\) force the complementary rigid mode a.e. (if it is inadmissible this is already impossible). They lie in that mode's density-one set. Applying the reverse implication from that set forces the original \(B\) set to be stable under \(\mathcal H-\mathcal H\), which contains a neighborhood of zero. Iterating from one site would make \(B\) conull on the line, contradicting its required complementary intervals. For ordinary selectors with null row exceptions, replace any density source by good occurrences arbitrarily close to it when applying the pair test, using the openness of \(\mathcal H\). Thus these modes are null.

Only \(J_E,J_F\) and the flex modes \(G_C,G_E,G_F\) remain. Let \(Y\) be the union of the \(J\) height sets and \(Z\) the union of the flex height sets. If \(Y\) is null, the hue \(D\) is absent and a five-coloring follows by finite-graph common translations, contrary to the known lower bound six.

## 4. A \(J\) height forces more \(J\) heights around itself

Any \(J\) height forces \(C\) throughout type 0. The horizontal difference between adjacent copies of that type includes \((2a,4a)\), hence \(Y\) density heights cannot have a separation in the open interval
\[
\mathcal D=(R(4a),R(2a)),\qquad R(u)=\sqrt{1-u^2}.
\]
The interval contains \(s=\sqrt3/2\) since \(2a<1/2<4a\).

At any flex row, the contiguous horizontal interval \((\varepsilon,2a)\) per period, except the type seam at \(a\), offers only \(A,B\); even \(G_C\) has exactly this common two-list core. A unit equilateral triangle with horizontal base, horizontal projections \(0,1/2,1\), can be translated into those periodic intervals and off their seams. Indeed the residues modulo \(P=3a\) are \(0,1-P,1/2\) in increasing order. Their largest gap is \(1-P\) (here \(3/5\le P<9/14<2/3\)), whereas the omitted interval per period has length \(P-(2a-\varepsilon)=2P-1<1-P\). Thus strict translation is possible. Its two base heights coincide and its apex height differs by \(s\). So \(Z\) density heights cannot be separated by exactly \(s\): if they were, such a triangle could be commonly translated a small amount into actual flex heights, retaining its strict horizontal column memberships and avoiding all null exceptions (including exact weak unit failures if using the original weak selector), giving a two-list triangle.

Choose a density \(Y\) height \(z\). The interval \(z+\mathcal D\) is a.e. \(Z\) and hence made up of density-one \(Z\) points. Their exact separation-\(s\) prohibition implies \(z+\mathcal D-s\) is a.e. \(Y\), and thus consists of density-one \(Y\) points. This last open interval is a neighborhood of \(z\) with a fixed nonzero radius independent of \(z\). Iterating forces all heights to be density-one \(Y\), contrary to the separation prohibition in \(\mathcal D\). This finishes the proof.
