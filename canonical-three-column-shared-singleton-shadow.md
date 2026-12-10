# Three canonical columns cannot support Cartesian triple masks

Partition each horizontal period \(P=3/2\) into three open columns of width \(1/2\). The columns are full vertical bands, repeated exactly; their widths, their period, and their orthogonal coordinate axes are called *canonical* here. Each of the three column types has an arbitrary prescribed triple \(T_i\) from six hues. Each row height has a measurable prescribed triple \(B_y\), with no periodicity required. A selector must use a hue in \(T_i\cap B_y\) off the column seams.

**Theorem.** There is no ordinary proper selector, even if height-mask adherence is required only off a null set of heights and the selector itself is arbitrary. Nor is there a weak measurable proper selector with a.e. adherence. The same holds on some open neighborhood of the canonical widths and axes, with no explicit size claimed for the neighborhood.

The inputs beyond the arguments below are the [ordinary measurable height-only disjoint \(3+3\) obstruction](height-only-palette-split-and-alternating-strips.md) and the [periodic-band duty-cycle consequence](three-column-universal-guard-no-six.md#1-each-prescribed-column-type-has-duty-cycle-below-one-half). The two local geometric ingredients have strict margins.

## 1. A shared singleton creates a non-bipartite shadow

Suppose a hue \(c\) is forced throughout one complete column type at some height \(z\). Assume another of the three column types also offers \(c\). Normalize \(z=0\) and translate/reflect so that a target column is \(0<x<1/2\), and the forced source heights are the open horizontal segments
\[
J=((1/2,1)+(3/2)\mathbb Z)\times\{0\}.
\]
Any point of the target column a unit from \(J\) must avoid \(c\). Its open shadow \(E\) is described by \(r=\sqrt{1-y^2}\) at \(|y|<1\), and \(s=\sqrt3/2\):
\[
E_y=
\begin{cases}
 (0,\max(1-r,r-1/2)), & |y|\le s,\\
 (1/2-r,1/2),& s<|y|<1.
\end{cases}
\]
There are no shadow points at \(|y|\ge1\). Indeed either \(x+r\in(1/2,1)\) or \(x-r\in(-1,-1/2)\), giving the two intervals. At \(y=0\) and \(y=\pm s\), each claimed source still lies strictly inside an open source interval; the formulas do not use unattainable endpoints. Openness also follows by continuity of the branch used where \(|y|<1\).

Call \(p\in E\) active if it has a unit neighbor in \(E\). In any proper 2-coloring of an open set, the color on its active set is locally constant. For an active \(p\), two outgoing unit directions \(u,v\) with nonparallel tangents exist by openness at a neighbor. In the four-step out-and-back walk \(u,-u,v,-v\), vary the second and fourth angles independently, leaving the other two steps fixed. Endpoint displacement has rank two at the initial walk, and all intermediates remain in the set for small changes. Hence every sufficiently close point can be reached from \(p\) by an even walk and must have its hue. The argument applies to arbitrary ordinary 2-colorings.

Take
\[
p=(1/10,0), \qquad q=(2/5,\sqrt{91}/10).
\]
They are exactly unit apart. They lie in the same connected component of the active set, via the polyline
\[
p\longrightarrow(1/10,s)\longrightarrow(2/5,s)\longrightarrow q.
\]
Here is a direct check of activity at every point on the path.

* The first segment is strictly in \(E\), as the central width is at least \(1/4\). At height \(y\in[1-s,s]\), the point one unit straight down is again in the central part of \(E\).
* For \(0\le y<1-s\) on that first segment, put \(h=\sqrt{1-(s+y)^2}\). If \(1/10+h<1/2\), take the unit neighbor \((1/10+h,-s)\); that slice is the full open target interval. Otherwise take \(u<1/2\) sufficiently close to \(1/2\), with \(u>1/10\), and the unit neighbor \((u,y-\sqrt{1-(u-1/10)^2})\). Its second coordinate is strictly in \((-1,-s)\) since \(u-1/10<h\). As \(u\to1/2\) it tends to a value in \((-1,-s]\), so its positive \(r\) margin makes \(u>1/2-r\) for all sufficiently close \(u<1/2\). This also handles the equality case \(1/10+h=1/2\).
* The second segment is in the full \(|y|=s\) slice. The last segment stays strictly inside the right wing: \(r\ge3/10\) there and \(2/5>1/2-3/10\). At horizontal coordinates on the second segment and for the entirety of the last segment, the unit neighbor straight down lies in central \(E\), because its height is in \([s-1,0)\) and the central width there is at least \(\sqrt{1-(1-s)^2}-1/2>2/5\). All inequalities are strict as needed for membership.

The path would force \(p\) and \(q\) to have the same hue under any 2-coloring of \(E\), contradicting their unit edge. Thus \(E\) is not ordinarily 2-colorable, and forcing \(c\) in a shared source column at one good height is impossible. We call this the *shared singleton veto*.

For a weak measurable proper selector, a same-hue pair of density-one points cannot be exactly unit apart: local overlap is continuous in the unit direction by \(L^1_{\rm loc}\)-translation continuity, hence zero in every fixed unit direction, whereas a pair of density-one sites would give positive local overlap by common translations. If a positive-measure set of heights forces \(c\) in its source type, choose \(z\) a density-one height of that set. Every point of its open source intervals at \(z\) is density-one hue \(c\) by the product geometry. Thus no point of \(E+z\) can be density-one hue \(c\). A.e. points there are density-one in one of the other two admissible hues. Since \(E+z\) is open, any finite test graph lying there can be translated slightly into its conull density-one subset while remaining in \(E+z\). Finite graph compactness would give an ordinary 2-coloring, again impossible. In the ordinary case just choose an actual forcing height outside the null exceptions. In particular no positive-measure height-mask type may create a singleton whose hue occurs in two column masks.

## 2. Palette classification

All six hues must occur in the union of the column masks, and each good height must meet every column mask. Otherwise the selector is already impossible, either by coverage or by the known ordinary six-color lower bound after translating each finite graph off the null exceptions. A weak selector transfers to ordinary on all such finite tests via its conull density-one set as above.

### A universal column hue, allowed to be missing in some rows

If a guard hue \(g\) occurs in every column triple, the six private positions cover five hues, so the column-private pairs are, up to relabeling, \(12,34,15\). The three column types occur cyclically; the two outer types \(12,15\) abut through some column seam. At every good row containing \(g\), no column may see \(g\) alone by the veto. Its other two labels must therefore meet all three private pairs, giving \(N_3=\{g,1,3\}\) or \(N_4=\{g,1,4\}\). If a row lacks \(g\) yet contains 1, it must contain both 2 and 5 to avoid the shared singleton 1 in either outer column; but then the middle column is empty. A row lacking \(g\) thus lacks 1 too and must be \(F_3=\{2,3,5\}\) or \(F_4=\{2,4,5\}\). There is no assumption that the universal column hue is in every row. For the two classes of good heights write \(N\) and \(F\).

In an \(N\) row, the two abutting outer column types offer only the common pair \(\{g,1\}\). In an \(F\) row, they force their exclusive private hues 2 and 5, respectively. Use the fixed difference interval \(D=(22/25,49/50)\subset(s,1)\). The density-one points of \(F\) have no pair at separation in \(D\): at the same outer column, two such heights admit an exact unit pair because the required horizontal displacement \(\sqrt{1-d^2}\) is positive and strictly less than \(1/2\). For ordinary selectors with null height exceptions, approximate any such pair of density heights by actual good forcing heights, retaining the open condition \(d\in D\). In the weak case the strict open-column positions at density-one \(F\) heights are already density-one private sites. This prohibition is stable near the canonical geometry: for a row difference \(d\) in oblique coordinates with unit axis vectors at angle \(\phi\), a unit displacement with horizontal step
\[
t=-d\cos\phi+\sqrt{1-d^2\sin^2\phi}
\]
works. At \(\phi=\pi/2\), \(0<t<1/2\) uniformly for \(d\in\overline D\), so for nearby angles and widths \(t\) is still positive and smaller than the outer column width.

For any density-one \(F\) height \(z\), it follows that both \(z+D\) and \(z-D\) are \(N\) a.e. We propagate this into a contradiction by a two-list unit triangle. Take a fixed equilateral unit triangle with its apex at \((0,0)\), and base points
\[
(-s\sin\theta,s\cos\theta)\ \pm\ \tfrac12(\cos\theta,\sin\theta),\qquad \sin\theta=1/50,\quad 0<\theta<\pi/2.
\]
Its horizontal span is \(\cos\theta<1\), as the apex falls strictly between the two base abscissae. Its two positive base height offsets \(h_-<h_+\) differ by \(1/50<|D|\). These strict conditions persist in oblique coordinates close to orthogonal: the horizontal span is still less than the total widths of the abutting outer columns, and the difference of the two row offsets is less than \(|D|\). One can therefore translate the triangle horizontally within the two adjoining columns, avoiding all seams.

The open increment interval
\[
I=(22/25-h_-,\,49/50-h_+)
\]
is nonempty. For any target apex height \(u\in z+I\), both base heights are strictly in \(z+D\). This excludes \(u\) from the density-one set of \(N\): if it were there, all three vertices could simultaneously be translated by a sufficiently small common vector into actual \(N\) heights (the base conditions hold a.e. in an open interval, the apex condition has density one), staying in the two outer columns and avoiding all exceptions. For a weak selector further avoid the bad monochromatic tests for the three fixed exact unit directions, which are null in base-point measure. The triangle would then have only the two options \(\{g,1\}\), impossible. The reflected triangle likewise excludes the density-one set of \(N\) from \(z-I\). Thus every point of the two open intervals \(z\pm I\) is itself a density-one \(F\) point.

Write \(F^{(1)}\) for the density-one set. We have proved \(F^{(1)}\pm I\subset F^{(1)}\), hence \(F^{(1)}+(I-I)\subset F^{(1)}\). The interval \(I-I\) is an open neighborhood of zero, so if \(F\) has positive measure, iterating from one density point makes \(F^{(1)}\) the whole line. This contradicts its prohibition of differences in \(D\). If \(F\) is null, the exclusive private hues 2 and 5 are absent at good heights and the plane lower bound already says no. This completes the shared-guard case, including its stability.

### No universal column hue

No hue is in all three column triples. The total of nine label positions on six distinct labels forces exactly three labels to occur twice and three to occur once. The numbers of overlaps between the three unordered column pairs are therefore, up to symmetry, one of \((3,0,0),(2,1,0),(1,1,1)\).

* **\((3,0,0)\).** Two masks coincide and are disjoint from the third. Their two cyclically consecutive columns combine to a periodic open band family (up to the seam), with duty cycle \(2/3>1/2\). Fill that seam for this triple alone by translating finite graphs off all exceptional lines and compactness. The ordinary three-band duty-cycle consequence rules out this family.
* **\((2,1,0)\).** Write \(T_0=\{a,b,c\}, T_1=\{a,b,d\}, T_2=\{c,e,f\}\). The complementary triples \(T_1,T_2\) both meet \(B_y\), so one has a singleton intersection. If \(T_1\) is the singleton, its hue must be the private \(d\) by the veto. But then either \(T_0\cap B_y\) is empty or it is the shared singleton \(c\). Thus \(T_2\) is the singleton, necessarily \(e\) or \(f\) by the same veto. The other two elements of \(B_y\) must be both \(a,b\): otherwise \(T_0\) is empty or has another shared singleton. This omits \(c,d\) entirely at good heights, contrary to the plane lower bound.
* **\((1,1,1)\).** Name the private hue of column \(i\) by \(d_i\), and the shared hue absent from column \(i\) by \(s_i\). Thus \(T_i=\{d_i,s_j,s_k\}\) for distinct \(i,j,k\). If a row triple has exactly one shared hue \(s_i\), it must include \(d_i\) to meet column \(i\); its one other private hue can protect only one of the other columns from singleton \(s_i\). If a row triple has two shared hues \(s_i,s_j\), the columns \(i,j\) each see one of those hues, and the one private hue can protect at most one of them from a shared singleton. Both cases are forbidden. Every good row is consequently either the all-private triple or the all-shared triple. The earlier ordinary height-only \(3+3\) theorem, allowing arbitrary actual hues with a measurable height split, excludes it; the weak transfer used in that theorem is recalled next.

For the last weak case, restrict each height family to its density-one heights. Given any finite plane graph, prescribe the corresponding family at each vertex whose height is one of these density-one heights. A sufficiently small common translation lands all prescribed vertices in their correct height families on a set of translations of positive planar measure: each individual family requirement has density one at zero. Avoid also the null spatial adherence exceptions and the finitely many bad edge translations (zero local overlap for each fixed unit vector). This gives a proper coloring of the finite graph respecting its family prescriptions. Compactness produces an ordinary proper coloring respecting them simultaneously, hence the height-only split on a conull set of heights. The earlier ordinary theorem excludes this.
## 3. Stability of the whole obstruction

The open non-bipartite shadow contains a finite odd cycle. For each of its vertices choose a fixed exact unit partner in an open forced source interval. There are finitely many target vertices and partner positions; all coordinate memberships are strict. They persist under sufficiently small perturbations of the three \(x\)-widths and of the oblique coordinate angle around \(90^\circ\), after normalizing the relevant source height and origin by translation. One can retain the same physical points and partners: the source partners lie on the \(x\)-axis and the target memberships are inequalities of the continuously varying oblique coordinate function. Use one witness or its reflection for each of the finitely many ordered pairs of distinct column types (with the widths and period varied together). This gives a nonzero common neighborhood in which the shared-singleton veto still holds.

The shared-guard case above has its own strict stable triangle and difference intervals. The remaining palette reduction is combinatorial, and the height-only split is simply reparametrized by Euclidean height perpendicular to the rows. The pair of merged bands in \((3,0,0)\) still has duty cycle strictly greater than \(1/2\) throughout a sufficiently small neighborhood. Thus the full theorem holds near the canonical geometry, not only at equality. This proof supplies no numerical lower bound on the size of that neighborhood, no claim for arbitrary widths without a universal guard, and no general six-color exclusion.

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
