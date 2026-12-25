# An ordinary three-color phase characterization of open horizontal-line domains, and exclusion of every open horizontal 3+3 palette split

**Status and scope.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. For any open subset \(Y\subseteq\mathbb R\), this result characterizes ordinary proper three-colorability of the Euclidean unit-distance graph on \(\mathbb R\times Y\) by a row-phase model with a real horizontal slope on each row-connected component. There is no hypothesis that the original coloring is measurable, periodic, open, or a character factor. As a consequence, two such open horizontal-line domains cannot both be three-colorable if their union is dense in the plane, even for aperiodic row sets and allowing overlap. This excludes the horizontal macro-band 3+3 construction for six colors, not unrestricted position-dependent 3+3 splits or arbitrary six-colorings of the plane.

The proof is self-contained apart from standard amenability of the additive group of reals (an invariant mean, which we construct via the Markov–Kakutani fixed-point theorem) and ordinary finite-color compactness for the final corollary. The elementary integer sign around a three-colored square is the same principle used in the known abelian Cayley three-color band-character criterion, but here the graph is not ordinarily Cayley in the vertical coordinate. We give the full local horizontal-loop argument rather than assuming that criterion applies.

## 1. Statement

On an open row set \(Y\), call two rows \(y,z\) adjacent in the row graph when \(y\ne z\) and \(|y-z|\le1\). Components mean finite-path connected components of this abstract graph, not the topological connected components of \(Y\).

Write \(\mathbb T=\mathbb R/\mathbb Z\), with the closed circular band
\[
 \mathcal B=[1/3,2/3]\pmod1.
\]
The distance on \(\mathbb T\) is \(\|a\|_{\mathbb T}=\min_{n\in\mathbb Z}|a-n|\) for any real representative.

**Theorem 1 (phase characterization).** The ordinary unit-distance graph on \(\mathbb R\times Y\) admits a proper coloring with labels in \(\mathbb Z/3\mathbb Z\) if and only if, for each row-connected component \(C\) of \(Y\), there exist a real number \(\alpha_C\) and a map \(\phi:C\to\mathbb T\) such that
\[
  \alpha_C s+\phi(z)-\phi(y)\in\mathcal B                        \tag{1}
\]
for all \(y,z\in C\) with \(|y-z|\le1\) and each
\[
 s=\pm\sqrt{1-(z-y)^2}.
\]
This includes \(y=z,\ s=\pm1\) and the vertical edge case \(|y-z|=1,\ s=0\).

In particular a necessary condition is
\[
 \alpha_C\pmod1\in\mathcal B,\qquad
 \big\|2\alpha_C\sqrt{1-(z-y)^2}\big\|_{\mathbb T}\le1/3
       \quad(y,z\in C,\ |y-z|\le1).                            \tag{2}
\]
Thus the theorem is a reduction of the existence of an arbitrary coloring to a specific phase construction; it does NOT assert that the given coloring itself has that form, nor that \(\phi\) is continuous or measurable.

**Theorem 2 (no horizontal 3+3 split).** Let \(Y_0,Y_1\subseteq\mathbb R\) be open (not necessarily disjoint) and suppose \(Y_0\cup Y_1\) is dense in \(\mathbb R\). It is impossible that both \(\mathbb R\times Y_0\) and \(\mathbb R\times Y_1\) are ordinarily three-colorable.

Consequently there is no six-coloring of any dense union of full horizontal lines that assigns a single one of two disjoint three-hue palettes to each line, when the two sets of row coordinates are open. This includes all alternating equal-width horizontal strips, all aperiodic open macro-band splits, and the familiar triangle-free stripe partition of width \(\sqrt3/2\). In that last case avoiding monochromatic equilateral unit triangles by a binary stripe grouping does not make either of its two induced unit graphs three-colorable.

The conclusion also holds if each of the two palettes colors only a dense open subset of every horizontal line in its assigned open row set, rather than the entire line (see §8).

## 2. Signed edge sums and horizontal invariant averaging

Let \(c:\mathbb R\times Y\to\mathbb Z/3\mathbb Z\) be a proper coloring. Along any oriented unit edge from \(p\) to \(q\) use the integer sign
\[
 \sigma(p,q)\in\{-1,1\},\qquad
 \sigma(p,q)\equiv c(q)-c(p)\pmod3.
\]
This is well-defined because the edge is proper; its reversal is the negative sign. The sum around any four-edge closed walk is zero as an integer: it telescopes modulo 3, is even, and belongs to \([-4,4]\). The only even multiple of 3 in that interval is 0. Repeated vertices or edges do not affect this conclusion.

A horizontal-row path type is a finite list of unit displacement vectors with a specified starting row \(y\), all of whose successive vertical coordinates lie in \(Y\). It can be run with any starting horizontal coordinate \(x\). Write \(S_P(x)\) for the sum of all signs on that translated path, \(t(P)\) for its total horizontal displacement, and \(\ell(P)\) for its number of edges. If the path starts and ends on the same row call it a row loop; it need not end at the same horizontal coordinate.

Fix a translation-invariant mean \(M\) on the bounded real functions on the additive group \(\mathbb R\) treated as a discrete group. In detail, the positive linear functionals on \(\ell^\infty(\mathbb R)\) with value 1 at the constant function 1 form a nonempty weak-star compact convex subset of the dual unit ball (point evaluation is an example; weak-star compactness follows from Banach–Alaoglu). The translations of the argument give commuting weak-star continuous affine self-maps of this set. Markov–Kakutani provides a common fixed point. Thus \(M\) is linear, positive, normalized and translation invariant. We never integrate a potentially nonmeasurable coloring using Lebesgue measure.

Set \(H(P)=M[S_P]\). Then
\[
 |H(P)|\le\ell(P).
\]
For concatenated paths the sign sums add, with the later path's argument shifted by the displacement of the former; hence their means add. For a reversed path the mean changes sign. In particular an individual row-labelled unit edge \(e=(y,z,s)\) has a mean \(H(e)\in[-1,1]\), and \(H(z,y,-s)=-H(y,z,s)\). The path mean is the sum of these edge means.

Here is the commuting-rectangle fact we use repeatedly. Given a row loop \(P\) and another row loop \(L\) on the same row, form the rectangular grid of all partial sums of their two displacement lists. Suppose the vertical coordinate of every grid vertex belongs to \(Y\). Every grid edge is a unit edge (a translate of one of the original steps). Summing the zero sign curl of all elementary four-edge squares gives
\[
 S_P(x)+S_L(x+t(P))=S_L(x)+S_P(x+t(L)).                \tag{3}
\]
This argument is valid even if different grid vertices coincide in the plane. There is no need for its drawing to be planar or embedded injectively. We will explicitly ensure the grid stays in the prescribed row domain.

## 3. Local loops generate all horizontal shifts

Fix \(y\in Y\). Choose \(0<\epsilon<1\) small enough that \([y-2\epsilon,y+2\epsilon]\subset Y\). Use the following finite-length row loops, and permit their reversed paths:
* the horizontal unit right step \(E=(1,0)\), of length one and displacement 1;
* for every \(d\in(0,\epsilon)\), the two steps
\[
 A_d=(\sqrt{1-d^2},d),\qquad B_d=(\sqrt{1-d^2},-d),
\]
in that order. Their loop \(L_d\) has length two and horizontal displacement
\[
 t_d=2\sqrt{1-d^2}.
\]

Both a loop \(L_d\) and its reversed path have vertical partial increments in \(\{0,d\}\). The horizontal step and its reverse have increment 0. Consequently any two of the listed loops and their reverses satisfy the grid hypothesis of (3): all vertical partial sums lie between \(y\) and \(y+2\epsilon\). A path concatenating any finite number of such loops still has vertical increments between \(y\) and \(y+\epsilon\) (each constituent returns to its starting row), so it also commutes in the sense of (3) with every listed loop.

The real additive subgroup \(G_y\) generated by these horizontal displacements is all of \(\mathbb R\). Indeed the values \(t_d\) fill the entire open interval \((2\sqrt{1-\epsilon^2},2)\). Their differences fill a neighborhood of zero. An additive subgroup of the reals containing a neighborhood of zero is the whole of \(\mathbb R\), since every real number is an integer multiple of a sufficiently small one.

Assign to the listed forward loop \(L\) the phase
\[
 b(L)=\frac{\ell(L)}2+\frac{H(L)}6\pmod1.                 \tag{4}
\]
We next show that this gives a well-defined additive character \(\theta_y:\mathbb R\to\mathbb T\) on their horizontal displacements.

Take any integer relation between finitely many generator displacements, say \(\sum_i n_i t(L_i)=0\). Form the path \(P\) by concatenating \(n_i\) copies of \(L_i\) if positive, or \(|n_i|\) copies of the reversed loop if negative. Its displacement is zero. By (3) with every local loop \(L\), the function \(S_P(x)\) is invariant under translation by all their displacements: in (3) the two \(S_L\) terms cancel. These displacements generate the whole of \(\mathbb R\), so \(S_P\) is a constant integer, say \(\lambda\). The path is spatially closed, so \(\lambda\in3\mathbb Z\). Also \(\lambda\) has the parity of the path length \(\ell(P)=\sum_i |n_i|\ell(L_i)\), which has the same parity as \(R=\sum_i n_i\ell(L_i)\). By linearity and translation invariance, \(H(P)=\sum_i n_i H(L_i)=\lambda\). Therefore
\[
 \sum_i n_i b(L_i)=\frac{R}2+\frac{\lambda}6=0\pmod1,
\]
because \(\lambda/3\) has the same parity as \(R\). Every relation is annihilated; the generator assignment descends uniquely to an additive character \(\theta_y\) on their generated real group.

In particular
\[
 \theta_y(1)\in[1/3,2/3],\qquad
 \theta_y(t_d)\in[-1/3,1/3]\pmod1                       \tag{5}
\]
by (4) and \(|H(L)|\le\ell(L)\).

This construction is independent of the sufficiently small choice of \(\epsilon\). Two choices share all the generators with a still smaller positive range for \(d\). The means and phases of those shared paths are identical (we fixed \(M\) once), and they generate \(\mathbb R\). Thus the characters agree.

## 4. The horizontal character is automatically continuous

We include the topological step because the original three-coloring and the additive character before this step have no regularity assumption.

**Lemma.** An additive map \(\theta:\mathbb R\to\mathbb T\) whose image on some nonempty open interval is contained in a proper closed circular arc is a continuous additive character.

**Proof.** Take the closure \(D\) of the graph of \(\theta\) in the usual topological group \(\mathbb R\times\mathbb T\). It is a closed subgroup. Its vertical subgroup
\[
 K=\{u\in\mathbb T:(0,u)\in D\}
\]
is closed in \(\mathbb T\), hence either all of \(\mathbb T\), or a finite cyclic subgroup (including the trivial group). If \(K=\mathbb T\), for every \(a\in\mathbb R\) and every \(u\in\mathbb T\) we have \((a,\theta(a)+u)\in D\). At any \(a\) interior to the stated interval this says all target phases are limits along points inside that interval (the spaces are metrizable). This contradicts its image being contained in a proper closed arc. So \(K\) has a finite order \(n\ge1\).

For any sequence \(x_j\to0\), every convergent subsequence of \(\theta(x_j)\) has its limit in \(K\); compactness of \(\mathbb T\) then implies \(n\theta(x_j)\to0\). Thus \(n\theta\) is continuous at 0 and everywhere. The usual classification of continuous additive circle characters on \(\mathbb R\) gives \(n\theta(x)=a x\pmod1\) for some real \(a\). (It follows, for example, by choosing a continuous small real lift near zero, using local additivity there, and extending by subdivision.) Subtracting the continuous character \(a x/n\) from \(\theta\) leaves a homomorphism into the finite \(n\)-torsion subgroup. Any such homomorphism is zero: every real \(x\) equals \(n\) times a real \(x/n\). Therefore \(\theta\) is continuous. ■

Apply the lemma to (5), since the \(t_d\) range over an open interval. We obtain
\[
 \theta_y(x)=\alpha_y x\pmod1
\]
for some real number \(\alpha_y\), with \(\alpha_y\pmod1\in\mathcal B\).

## 5. Arbitrary row loops have the same phase identity

Let \(P\) be any finite row loop on \(y\), with total horizontal displacement \(t\), including when the loop visits other, possibly widely separated, components of the open subset \(Y\). Every one of its finitely many row coordinates lies in the open set \(Y\). Choose the local loop range \(\epsilon\) of §3 small enough that each of these coordinates can be shifted upward by any amount in \([0,\epsilon]\) and remain in \(Y\). The chosen loops therefore commute with \(P\) by the exact grid argument for (3), since at a grid vertex the vertical coordinate is a row of \(P\) shifted by 0 or by \(d\in(0,\epsilon)\).

By generation of \(\mathbb R\), construct a path \(P'\) of the small local loops and their reversals with the same total displacement \(t\). Its start and endpoint agree with those of \(P\) for every starting \(x\). For any of the small local loops \(L\), both \(P\) and \(P'\) satisfy (3). Subtract the two equations. The difference \(S_P(x)-S_{P'}(x)\) is invariant under translation by \(t(L)\). The local displacements generate \(\mathbb R\), so this difference is a constant integer \(\lambda\). Agreement of the endpoints implies \(\lambda\in3\mathbb Z\); the signs are each odd integers, so it has the same parity as \(\ell(P)-\ell(P')\). Averaging gives \(H(P)-H(P')=\lambda\). Consequently
\[
 \frac{\ell(P)}2+\frac{H(P)}6
 \equiv \frac{\ell(P')}2+\frac{H(P')}6
 \equiv \theta_y(t)\pmod1.                              \tag{6}
\]

For the second congruence, concatenate the small-loop phases (4). Means add exactly and reversing a loop negates the phase modulo 1: the length term under reversal agrees with its negative modulo 1 because its length is an integer. Thus equation (6) also covers reversed edges and paths, and loops of zero horizontal displacement. For the first congruence, explicitly put \(m=\ell(P)-\ell(P')\); then \((3m+\lambda)/6\) is an integer since \(\lambda/3\equiv m\bmod2\). Independence of the local range \(\epsilon\) means that (6) holds for the character already constructed at \(y\); no varying choice changes it.

## 6. A common slope and the phase potentials

### 6.1. The same character on every linked row

Consider any unit displacement \(e=(s,z-y)\) from row \(y\) to row \(z\), including a vertical edge when \(s=0\). Choose the local loops of §3 with a range small enough for both open row neighborhoods. A local loop \(L\) can be run on each of these rows with the identical displacement list. Compare running \(L\) on row \(y\) then the edge \(e\), with running \(e\) first then \(L\) on row \(z\). The same grid of commuting unit steps is valid: its rows are \(y,z\) and their small vertical shifts. Therefore the signed sums of the two paths are equal pointwise. In symbols,
\[
 S_{L,y}(x)+\sigma_e(x+t(L))
 =\sigma_e(x)+S_{L,z}(x+s).
\]
Here \(\sigma_e(x)\) denotes the sign on the edge starting at \((x,y)\). Applying \(M\) and horizontal translation invariance yields \(H(L,y)=H(L,z)\). The two characters agree on the local displacements, hence on \(\mathbb R\). Finite row paths now show the character is common to each row-connected component \(C\); denote it by \(\theta_C(x)=\alpha_C x\pmod1\).

In particular, for two rows at separation \(d\le1\), run the two steps
\[
 (\sqrt{1-d^2},z-y),\qquad(\sqrt{1-d^2},y-z).
\]
This is a length-two row loop, regardless of the sign or vanishing of \(z-y\). For \(d=1\) it travels vertically out and back, and for \(d=0\) it consists of two horizontal steps. Formula (6) and the length-two mean bound give exactly (2). The assertion at displacement 1 is already (5).

### 6.2. Phase characterization, necessity

For each row-labelled oriented unit edge \(e=(y,z,s)\) within \(C\), put
\[
 b(e)=\tfrac12+H(e)/6\pmod1\in\mathcal B,\qquad
 w(e)=b(e)-\theta_C(s).
\]
On the reversed edge \(w(z,y,-s)=-w(y,z,s)\) modulo 1 (the original signs negate in the mean, and \(1/2\equiv-1/2\bmod1\)). Any finite closed row path \(e_1,\ldots,e_\ell\) returns to its original row; the horizontal displacement may be arbitrary. By (6), additivity of \(\theta_C\), and the sum of edge means,
\[
 \sum_i w(e_i)=\frac{\ell}2+\frac{H(P)}6
                   -\theta_C\left(\sum_i s_i\right)=0\pmod1.  \tag{7}
\]
This includes closed row paths using different horizontal shift choices between the same pair of rows, loops within one row, and paths reversing direction.

Fix a reference row in \(C\). Define \(\phi(z)\) to be the sum of \(w(e)\) along any finite row path from that reference to \(z\), choosing any available horizontal shift for each row edge. Equation (7), applied to one path followed by the reversal of another, proves well-definedness, including independence of the shift choices. Appending any one edge from \(y\) to \(z\) proves \(\phi(z)-\phi(y)=w(y,z,s)\). This holds also for edges with \(y=z\), which are closed row loops. Hence
\[
 \theta_C(s)+\phi(z)-\phi(y)=b(y,z,s)\in\mathcal B.
\]
This is (1). No measurability of the means as functions of \(y,z\) or of \(\phi\) is needed.

### 6.3. Sufficiency

Conversely, for a slope and row phases satisfying (1) on each component, define
\[
 c'(x,y)=\left\lfloor3\{\alpha_C x+\phi(y)\}\right\rfloor,
 \qquad y\in C,
\]
using the unique representative in \([0,1)\) of the circle argument. Two points with the same label lie in the same half-open interval of length \(1/3\); their phase difference has circular distance strictly less than \(1/3\). Thus (1), which gives circular distance at least \(1/3\), ensures different labels for every actual unit edge, including all endpoints of the band. Distinct row components have no unit edge between them by definition. This is a proper coloring, completing Theorem 1.

## 7. The all-open horizontal 3+3 exclusion

We first record two consequences of (2).

**(a)** No three-colorable row-connected component can have its pairwise nonnegative row differences dense in \([0,1]\). Otherwise the continuous function \(d\mapsto 2\alpha_C\sqrt{1-d^2}\pmod1\) and the second condition of (2) give
\[
 \|2\alpha_C s\|_{\mathbb T}\le1/3 \quad\text{for every }s\in[0,1].
\]
The real segment from 0 to \(2\alpha_C\) must stay in the union of closed disjoint intervals \([m-1/3,m+1/3]\), \(m\in\mathbb Z\). Since it begins in the interval centered at 0 and is connected, \(|2\alpha_C|\le1/3\). Hence \(|\alpha_C|\le1/6\), contradicting the first condition of (2).

**(b)** Every three-colorable row-connected component forbids some nonempty open interval of positive vertical distances contained in \((0,1)\). In fact let \(A=2|\alpha_C|\), so \(A\ge2/3\) by the horizontal band in (2). For \(s\in(1/(3A),2/(3A))\), which is a nonempty interval in \((0,1)\), we have \(As\in(1/3,2/3)\), and thus \(\|2\alpha_C s\|_{\mathbb T}>1/3\). Substitution \(d=\sqrt{1-s^2}\) gives a nonempty open interval \(J_C\subset(0,1)\) forbidden by the second condition of (2). No two rows of \(C\) can differ in absolute value by a member of \(J_C\).

Now suppose open \(Y_0,Y_1\) with dense union both have three-colorable horizontal-line domains. Neither can omit an open interval of length at least one: if \(Y_i\) misses such an interval, \(Y_{1-i}\) is dense on that interval. Take a length-one open subinterval. All its \(Y_{1-i}\) rows have pairwise separations less than one, so lie in a single row-connected component. Their pairwise differences are dense in \([0,1]\) (approximate any two interior points, then approximate the limiting endpoints). This contradicts (a). In particular neither row set is empty.

Both row graphs are connected. To see this rigorously, if two rows belong to different components, take a row \(x\) in one and a row \(y>x\) in the other (swap the component labels if necessary). Let \(a\) be the supremum of the rows in the first component in \([x,y]\). Every such row is at distance strictly greater than 1 from \(y\), so \(a\le y-1\). For any \(z\in (a,a+1)\), there is a row in the first component approaching \(a\) from below (or equal to \(a\) if attained) at distance strictly less than 1 from \(z\). If \(z\) belonged to the row set it would lie in that first component. But \(z\le y\) and \(z>a\), contradicting the definition of \(a\). Hence the entire open interval \((a,a+1)\) would be missing. This was just excluded. The argument works with unbounded components as well, since the supremum here is taken in the bounded interval \([x,y]\).

It follows from (b) that \(Y_i\) avoids a single nonempty open interval \(J_i\subset(0,1)\) of absolute differences, for each \(i=0,1\).

We finish with a one-dimensional fact that applies even when the two forbidden intervals differ.

**Lemma.** Two open subsets of \(\mathbb R\) with dense union cannot each avoid a respective nonempty open interval of positive differences.

**Proof.** Suppose such sets \(Y_0,Y_1\) and intervals \(J_0,J_1\) exist. For any finite subset \(V\subset\mathbb R\), because the union is dense open, the finite intersection
\[
 \bigcap_{v\in V}((Y_0\cup Y_1)-v)
\]
is dense open and in particular nonempty. Translate \(V\) by an element of this intersection, and assign each point one of the two labels according to a containing \(Y_i\) (choose either on overlap). The resulting two-coloring of \(V\) has no pair of label \(i\) whose absolute difference lies in \(J_i\). The finite color-constraint compactness theorem now supplies a coloring of the whole real line with these two typed restrictions. Explicitly, the product of the compact finite sets \(\{0,1\}\) over the real points is compact; for each pair the forbidden-label constraint is clopen, and the just-proved finite satisfiability gives their finite intersection property.

Write \(D_0\) for the points of label zero in this full coloring. Neither color can be absent, because each \(J_i\) is nonempty and that color alone would violate its own restriction. For any \(d_0\in J_0,d_1\in J_1\), and every \(x\in D_0\), the points \(x\pm d_0\) have label one. Therefore \(x\pm(d_0+d_1)\) have label zero (respectively take the second step \(+d_1\) or \(-d_1\)). Thus \(D_0\) is invariant under the positive and negative shift \(d_0+d_1\). More precisely each of the two shifts maps \(D_0\) into itself, so together they give equality. Fix any \(d_1\in J_1\) and vary \(d_0\) over \(J_0\). The subgroup of periods of \(D_0\) contains that nonempty open interval of shifts and thus contains a neighborhood of zero by taking differences. Any such additive subgroup is all of \(\mathbb R\). Since \(D_0\) is nonempty, this would make \(D_0=\mathbb R\), contradiction. ■

The lemma contradicts the two forbidden intervals obtained from (b), proving Theorem 2. It also makes clear why no special comparison of \(\alpha_0,\alpha_1\), nor any periodicity of the two row sets, is required.

## 8. Equal bands, partial rows, and scope

For the particular alternating width-\(h\) bands, with \(h>0\), the two open row sets are
\[
 Y_0=\bigcup_{n\in\mathbb Z}(2nh,(2n+1)h),\qquad
 Y_1=Y_0+h .
\]
Their union is dense, so Theorem 2 excludes every width, including \(h=\sqrt3/2\). There is also a direct proof for one palette without using the two-set lemma: for \(h<1\) the gaps between adjacent bands are \(h<1\) so all rows of \(Y_0\) belong to one row-connected component, and \(Y_0-Y_0=\bigcup_n(2nh-h,2nh+h)\) is dense in the real line. This contradicts (a). For \(h=1\) the distinct bands are separated by open gaps of length 1 and need not connect, but one open band of width 1 has difference set dense in \([0,1]\), still contradicting (a). For \(h>1\) a single band has every difference in \([0,1]\) and similarly fails.

The argument permits more than full rows. Suppose the palette assigned to \(Y_i\) has an ordinary proper three-coloring on some subset of \(\mathbb R\times Y_i\) whose intersection with every row \(y\in Y_i\) is dense and open **within that row**. Every finite set of vertices of the full horizontal-line domain can be shifted horizontally into this partially colored domain: intersect the finitely many translated rowwise dense open sets. It follows by ordinary finite-color compactness that \(\mathbb R\times Y_i\) is itself three-colorable, so Theorem 2 again excludes dense union of the two open row sets. We do not assert that arbitrary non-open sets of row coordinates satisfy Theorem 1, nor that arbitrary sparse or merely dense non-open subsets within a row give this extension.

There is a classical related benchmark: an infinite strip is three-colorable exactly up to width \(\sqrt3/2\), attributed to Bauslaugh. This threshold is not claimed as new, and is compatible with our characterization (the standard three-color vertical rectangles correspond to slope \(2/3\), constant row phase). The primary-context source Peter Oostema, Ruben Martins, and Marijn J. H. Heule, [*Coloring Unit-Distance Strips using SAT*, §5.1](https://www.cs.cmu.edu/~mheule/publications/LPAR23-CNP.pdf) credits Bauslaugh's exact strip width. The related classical two-color stripe construction avoiding only unit equilateral triangles of width \(\sqrt3/2\) is recalled, for example, in Mundinger et al., [*Neural Discovery in Mathematics: Do Machines Dream of Colored Planes?*, Variant 4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/mundinger25a/mundinger25a.pdf). We distinguish avoiding unit equilateral triangles from a proper trinary coloring of each of those two triangle-free parts.

The signed-square method is related to the publicly reported abelian Cayley three-color band-character theorem (see [kooshi/hadwiger-nelson, RESULTS.md](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md)), and we do not claim novelty of that basic square-height identity. The new argument above uses local open-row loops, horizontal invariant means and closed-path potentials across a possibly non-Cayley, nonperiodic vertical row graph. It does not rely on an external character theorem or any unverified extension of it.

No unrestricted proper six-coloring or seven-color lower bound for the real plane is proved. The excluded palette split is a horizontal macro-decomposition into triples, even in its aperiodic, overlapping-open and row-partial-dense variants. Position-dependent palette assignments that change along a row, and arbitrary nonregular row sets, lie outside the theorem's hypotheses.
