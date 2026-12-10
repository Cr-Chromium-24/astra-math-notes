# Beyond the canonical three-column geometry

Coordinates here are orthogonal in the stated theorems. Take three positive-width open columns per period \(P=a_0+a_1+a_2\), each with a prescribed triple \(T_i\) of six labels. The row triple masks can be arbitrary measurable functions of height. Selectors may be ordinary and nonmeasurable, or weak measurable with a.e. adherence. Coordinate seams and null row exceptions are allowed. The common-translation and compactness reductions used in [the canonical proof](canonical-three-column-shared-singleton-shadow.md) apply unchanged; weak measurable hue sets are first replaced by their density-one points, which are exactly independent by fixed-direction local-overlap continuity.

## 1. Full obstruction for a large-width cone

**Theorem 1.** All row palettes and all column triples are excluded if every pair of column widths has sum at least 1 and \(\min_i a_i>\frac12\max_i a_i\). In particular this includes every width triple in \([1/2,\infty)^3\). More generally, for equal widths \(a_0=a_1=a_2=a\), all palettes are excluded for every \(a\ge1/4\).

First discard widths \(>s=\sqrt3/2\) and widths at least \(P/2\) by the [ordinary three-band criterion and its duty-cycle consequence](three-column-universal-guard-no-six.md#1-each-prescribed-column-type-has-duty-cycle-below-one-half), rotating each single column family to horizontal bands. Thus remaining widths are \(\le s\) and every width \(c\) is less than the sum of the other two.

The new geometric step is an open shared-singleton shadow for each **ordered** pair of column types, under the large-width hypotheses. Translate or reflect so the target is \(0<x<a\), the periodic source is \(((a,a+b)+P\mathbb Z)\times\{0\}\), and \(c=P-a-b\) is the third width. Put \(s_a=\sqrt{1-a^2}\ge1/2\). At height \(y\) with \(r=\sqrt{1-y^2}\) (\(|y|<1\)), admitting the signed source shifts \(\pm r\) makes the target shadow contain
\[
\big((a-r,a+b-r)\ \cup\ (r-b-c,r-c)\big)\ \cap\ (0,a).
\]
These conditions are sufficient even if more distant periodic copies could also be used. Take \(x_0>0\) small with
\[
x_0<\min(a,b,2b-a),\qquad 2x_0<a+b-c .
\]
For this fixed \(x_0\), the shadow includes every \(|y|\le s_a\): then \(r\in[a,1]\), which is covered by the two overlapping open intervals \((a-x_0,a+b-x_0)\) and \((c+x_0,c+b+x_0)\), since \(b+c\ge1\) and the first starts below \(a\). At \(y=s_a\) every \(x\in(0,\min(a,b))\) is also in the shadow.

Choose \(u\) with \((a+x_0)/2<u<\min(a,b)\). Then \(p=(x_0,0)\) and \(q=(u,\sqrt{1-(u-x_0)^2})\) are unit apart. Connect \(p\) to \(q\) inside the shadow by the polyline through \((x_0,s_a)\) and \((u,s_a)\). The last vertical segment lies in the shadow because \(a<u+r<a+b\) throughout: its endpoint values are \(2u-x_0>a\) and \(u+a<a+b\). All points of the path at heights \(y\ge1-s_a\) are active: take a unit neighbor at horizontal coordinate \(x_0\) and height \(y-\sqrt{1-(x-x_0)^2}\in[-s_a,s_a]\), within the strict central shadow there. This uses \(0\le y<1\), \(s_a\ge1/2\), and \(|x-x_0|<a\).

For the remaining part \(x=x_0\), \(0\le y<1-s_a\), put \(h=\sqrt{1-(s_a+y)^2}\). At an abscissa \(u'\in[x_0,\min(a,x_0+h)]\), define the candidate neighbor height \(v=y-\sqrt{1-(u'-x_0)^2}\), which lies in \([-1,-s_a]\). The continuous function \(u'+\sqrt{1-v^2}\) starts below \(a+b\), since at \(u'=x_0\) its value is at most \(x_0+a<a+b\). It ends above \(a\): if \(u'=x_0+h\), then \(v=-s_a\) and the value is \(u'+a\); if \(u'=a\), then \(v>-1\), so its value exceeds \(a\). Therefore some \(u'\) strictly between the endpoints has \(a<u'+\sqrt{1-v^2}<a+b\). Its \(v>-1\) and strict horizontal condition place that unit neighbor in the shadow. This completes the activity proof.

A proper 2-coloring is locally constant on active points of an open set, by the two independent unit out-and-back perturbations in the [canonical proof, §1](canonical-three-column-shared-singleton-shadow.md#1-a-shared-singleton-creates-a-non-bipartite-shadow). The path would therefore equate the colors of an exact unit pair. Hence no shared hue can be forced on any positive-measure set of rows in this large-width geometry. For weak selectors use a density-one forcing height and the exact unit partners strictly in the source intervals; the target shadow then has only two hues a.e., which would give an ordinary two-coloring by small common translations of finite tests within it.

The palette classification of the [canonical proof, §2](canonical-three-column-shared-singleton-shadow.md#2-palette-classification) now applies. With no universal hue, the \((3,0,0)\) repeated-triple case violates duty bound, the \((2,1,0)\) case omits hues once shared singletons are forbidden, and the \((1,1,1)\) case leaves only the two disjoint all-private/all-shared row palettes, already impossible. With a universal column hue, the canonical proof's \(F/N\) reduction and fixed tilted-triangle propagation apply unmodified: the joined outer widths sum to at least 1 and one outer width is at least \(1/2\), so the fixed interval \(D=(22/25,49/50)\) is forbidden between \(F\) heights in that outer column. The physical tilted triangle has horizontal span strictly less than 1. No assumption that the universal hue appears in every row is used. Strict shadow and triangle conditions also give local stability near each fixed width triple satisfying the theorem.

Finally, if all widths equal \(a\in[1/4,1/2)\), the horizontal difference interval between consecutive occurrences of the same type is \((2a,4a)\). For \(a>1/4\) it contains 1, so no singleton at all can occur at any good height; for \(a=1/4\) it ends at 1, and any positive-measure singleton height set yields two arbitrarily close heights whose unit horizontal projection lies just below 1, also impossible. The same statements hold for a.e. weak adherence via density points. Thus all intersections must have at least two labels, forbidden by the [product-mean triple-mask theorem](cartesian-triple-masks-need-singletons.md). For equal \(a\ge1/2\) the large-width hypothesis applies (or the width bound already excludes). This proves the second claim of Theorem 1.

## 2. A viable short geometry where the one-column shadow is 2-colorable

Let \(a=1/5,P=3/5\). Each separate prescribed triple truly can color its repeated open column family. Use \(\lfloor 5y/3\rfloor\bmod3\), independent of which occurrence of the column. Within a column, any unit vertical magnitude lies in \((\sqrt{1-a^2},1]\); between consecutive occurrences the magnitude lies in \((3/5,\sqrt{21}/5)\), because horizontal separations are in \((2/5,4/5)\). Multiplying the magnitudes by \(5/3\) puts them inside \([1,2]\). Nonconsecutive occurrences have gap \(\ge1\), so have no unit edges. This exact coloring is only for one column type, not a six-coloring of all types.

For this geometry a shared hue forced in one source row does **not** give a non-bipartite shadow in the neighboring column. Normalize source and target as above with \(a=b=c=1/5\). Let \(E\) be the open unit shadow anywhere in the target column. Put
\[
s_a=\sqrt{24}/5,\quad \delta=1-s_a,\quad H=4/5,\quad L(x)=H-\sqrt{1-(a-x)^2}.
\]
Color \(E\) by one hue if \(L(x)<y<H\), and by the other otherwise. This is a proper 2-coloring.

Indeed \(E\) is contained in \(0<x<a, -1<y<1\). The slice \(y=H\) is empty in \(E\) because \(\sqrt{1-H^2}=P\), a horizontal period. On \(|y-H|\le\delta\), the exact shadow is the right cap
\[
x>a-\big|\sqrt{1-y^2}-P\big|.
\]
To verify this, the horizontal projection modulo \(P\), after possible sign reversal, is \(\rho=|\sqrt{1-y^2}-P|<a\). The right source starts at \(a\), so \(x+\rho\) enters it exactly when \(x>a-\rho\); the other sign cannot enter any source copy in this range. All inequalities used below are strict. On \([H-\delta,H+\delta]\subset(.77,.83)\), the derivative magnitude of \(R(y)=\sqrt{1-y^2}\) is less than \(3/2\), and \((3/2)a/s_a<1\).

Suppose \(p=(x,y),q=(u,v)\in E\) are unit apart, \(y>v\). Then \(s_a<y-v\le1\). If both are in the middle-colored band then \(v>L(u)\), \(y<H\), and \(y>H-\delta\). If both are in the outer color, one must be above \(H\) and the other at or below its \(L\) curve: the vertical spans of either individual outer piece are at most \(1-H\) and \(1+H-s_a\), each \(<s_a\). In this case \(H<y\le H+\delta\). In either same-color case,
\[
|[v+R(a-u)]-y|
 =|R(a-u)-R(x-u)|
 \le (a/s_a)(a-x)
 < (a/s_a)(3/2)|y-H| <|y-H|,
\]
using \(R(x-u)\) as the positive vertical unit displacement and the cap estimate. Therefore the sign of \(v+R(a-u)-H\) must equal the sign of \(y-H\). The signs disagree in both same-color cases, with equality at the lower curve also impossible. This proves properness. Reflection handles a source on the other side. Hence the simple one-column shadow obstruction cannot hold for every geometrically viable three-column parameter.

## 3. Full triangular-overlap exclusion at equal axial resonances

The shorter geometry above can nevertheless be ruled out for a broad choice of palettes by coupling the two columns that share a label. Suppose all column widths equal \(a\), \(P=3a\), and \(1\bmod P\) equals \(a\) or \(2a\). Suppose the three column triples are in the triangular pattern
\[
T_i=\{d_i,s_{i+1},s_{i+2}\},\qquad i\bmod3,
\]
where the \(d_i\) are private and \(s_i\) shared. **Theorem 2.** There is no selector for any measurable row triple mask. This includes \(a=1/5\) notwithstanding §2.

At a fixed good row, the signed horizontal unit translations send each column type to either other type, preserving its local coordinate in the interval. If a shared hue is forced by a singleton in one column, it is excluded everywhere in its other column at that row. Elementary propagation shows that every allowable row palette except \(N=\{s_0,s_1,s_2\}\) is **rigid**, meaning each of the three column types forces one definite distinct hue of its row palette. In detail:
* With zero shared labels the three privates are forced.
* With one shared label \(s_i\), column \(i\) needs \(d_i\); the one other private label leaves one endpoint of \(s_i\) singleton, and then its other endpoint is forced private by the horizontal unit.
* With two shared labels \(s_i,s_j\) and private \(d_k\) where \(k\) is the remaining column, the two shared singletons force the private in its column. If the private is instead \(d_i\), column \(j\) forces \(s_i\), eliminating it in column \(k\); column \(k\) then forces \(s_j\), eliminating it in column \(i\) and forcing \(d_i\). The case \(d_j\) is symmetric.
Empty intersections are not admissible. Every mixed row has a singleton already before this propagation. It can therefore occur on no positive-measure height set when \(1\bmod P=a\): arbitrarily small positive differences between the good heights force an exact same-column unit pair of that singleton, since the horizontal projection dips just below 1 into \(P\mathbb Z+(-a,a)\). This leaves the two disjoint private/shared palettes, which the earlier height-only result excludes.

We now assume \(1\bmod P=2a\), so \(-1\) advances the column type by one. Reduce to ordinary proper coloring on the union of the full good rows with their masks off the column seams. In the weak case take density-one height sets of the finitely many row types; prescribe the corresponding lists at all sites of those heights away from seams. For any finite test graph with some such prescriptions, a small common translation hits all prescribed row types with positive planar measure (each height requirement has density one). Strict column memberships persist; avoid all remaining null conditions including fixed unit-edge failures. Compactness preserves all these lists simultaneously. This also allows discarding any initial null row exceptions in the ordinary case.

On the \(N\) rows define a bit in column \(i\), \(0\) for \(s_{i+1}\) and \(1\) for \(s_{i+2}\). Across an edge advancing \(i\) to \(i+1\), the common hue is the first bit 1 and the next bit 0, so bits cannot decrease in that direction. Translate a proposed ordinary selector by \(-3n\) in \(x\); these shifts preserve masks and all column seams because \(3/P=1/a\) is integral. At every fixed \(N\) site the bits monotonically converge (after at most one change). Between the \(-3n\) and \(-3(n+1)\) values lie the bits at shifts \(-3n-1\) and \(-3n-2\). Hence the limit \(N\)-bit is exactly 1-periodic in \(x\). On rigid rows all translations leave the forced hues unchanged. This pointwise eventually constant limit satisfies every unit constraint, even if actual colors were nonmeasurable. In particular no periodicity assumption on actual selectors was made. Copies of two neighboring column types at corresponding local coordinate can now be matched by the signed unit horizontal translation, with equal \(N\)-bits.

Fix a mixed rigid mode at a good density height \(z\). Choose a nonempty open interval \(J\subset(0,1)\) of offsets \(d\) such that
\[
0<\rho(d)=\operatorname{dist}\big(\sqrt{1-d^2},\,P\mathbb Z\big)<a .
\]
Such intervals exist near \(d=1\), where the projection is small and positive. Choose one shared hue \(c=s_j\) in the mixed mode and its forced endpoint column. At a target height \(y=z\pm d\) for \(d\in J\), if the target is \(N\), consider both columns carrying \(c\). Within the same source column type, the \(c\)-exclusion in local horizontal coordinate includes both \((0,a-\rho)\) and \((\rho,a)\), by taking either signed residual displacement \(\rho\). In the other endpoint column, \(c\)-exclusion includes a left or right cap of width \(\rho\), according to which side is adjacent. A cap overlaps a same-type interval in a nonempty open interval of local coordinates, because \(0<\rho<a\). Choose copies of these two types related by the signed horizontal unit translation. At matching local coordinate they have equal normalized bits, yet \(c=s_j\) corresponds to opposite bits in the two endpoint types. Both exclusions therefore contradict that \(N\) row.

If instead the target height is rigid, its three distinct realized hues must all be different from the three realized at \(z\). A common hue in the same column type would produce a unit edge since \(\rho<a\). A common hue in different column types would also produce a unit edge: for two neighboring equal-width types, the two signs of the horizontal difference modulo \(P\) give \(\pm(0,2a)\), covering every nonzero residue, and \(\rho>0\). Thus the target row palette must be the exact complement of the palette at \(z\), or there is no allowed row there. Because the original was mixed, its complement is mixed too (it may fail the elementary admissibility test, in which case there is already a contradiction).

For a surviving mixed mode \(B\) with positive height measure, from every density-one \(B\) height \(z\), the open intervals \(z\pm J\) have a.e. the complementary mode \(B^c\). They lie in its density-one set. Applying the reverse conclusion at those heights forces the density-one \(B\) set to contain all translates by increments from \(J-J\), an open neighborhood of zero. Iterating makes \(B\) conull on the whole line, contradicting the forced complementary intervals. All mixed modes are consequently null, leaving only the disjoint private/shared three-name families and violating the earlier height-only split theorem.

This algebraic coupling, not the one-column shadow, is what closes the short triangular case. The other possible column overlap patterns at short periods, and non-axial periods with no exact horizontal permutation of the columns, are not asserted to be closed by this argument.

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
