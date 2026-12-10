# A five-row obstruction to singleton Cartesian six-color selectors

## 1. Geometric result

Use fixed Cartesian coordinates along any two transverse unit vectors \(e_x,e_y\) in the Euclidean plane; they need not be perpendicular. Let the \(y\)-axis be divided, except for endpoints, into \(m\leq 5\) consecutive positive-length open intervals \(J_1,\dots,J_m\) per period \(Q>0\). Let \(J_j+Q\mathbb Z\) denote their periodic copies. Suppose a proposed selector is forced to use one particular hue \(g\) on
\[
G=\bigcup_{j=1}^m X_j\times(J_j+Q\mathbb Z).
\]
It is enough that this forcing is on these rectangles alone; all other lists and the actual selector need not be periodic.

**Theorem.** There is no proper selector under either of the following hypotheses.

* **Open version.** The \(x\)-charts form a consecutive two-sided chain of nonempty open intervals, with consecutive closures sharing their endpoint and right endpoints unbounded above. Every chart has at least one forced row; the corresponding entire open rectangle and all its \(y\)-period translates belong to \(G\). Some chart has a forced row of maximum \(y\)-interval length \(H=\max_j |J_j|\).
* **Measurable version.** The \(X_j\) are Lebesgue measurable, \(\bigcup_jX_j\) is conull in \(\mathbb R\), and some longest row \(J_{j_*}\) has \(|X_{j_*}|>0\). For an ordinary pointwise selector it suffices that \(G\) is forced on a.e. \(x\) (on every \(y\) interior in the associated row). For a weak measurable selector, forcing a.e. in \(G\) suffices; weak properness means no monochromatic unit edges on a set of positive two-dimensional base point times circle-direction measure.

No conditions are placed on the selector outside \(G\), or at any seams. One can replace \(m\le5\) with the exact geometric requirement that any two row types in use admit two periodic copies separated by a gap of at most \(H\), with either copy fixed in advance. With at most five cyclic intervals the shorter cyclic route goes through at most one intervening interval, whose length is at most \(H\); for equal row types simply use the same copy. This is the only combinatorial use of five.

## 2. Consecutive open charts: segment contacts

Assume \(G\) is unit-distance-free. Fix one forced open rectangle \(B=I_*\times J_*\) in a longest row. Choose one forced rectangle \(R_i\) in each \(x\)-chart, with \(R_*=B\). Use \(y\)-period lifts in succession so the vertical gap from \(R_i\) to \(R_{i+1}\) is at most \(H=|J_*|\). This is possible regardless of earlier choices by the preceding cyclic observation.

Each difference \(R_i-B\) is an open parallelogram disjoint from the unit circle. Its whole interior is therefore either *near* (norm \(<1\)) or *far* (norm \(>1\)). The \(x\)-projections of consecutive difference parallelograms overlap by the positive width of \(I_*\): subtracting the same open interval expands the projections on opposite sides of each common original endpoint. The \(y\)-projections have intersecting closures: the subtraction of \(J_*\) closes any original gap \(\le H\). Thus the two closed difference parallelograms share a nontrivial segment. They must have the same sign, since opposite signs would place that segment on the unit circle. The sign of \(B-B\) is near, whereas the \(x\)-projections go arbitrarily far right. This is a contradiction. The proof does not claim this consecutive two-sided chain for *every* dense-open decomposition; for measurable charts the next proof bypasses that issue.

## 3. Measurable charts: fixed-row comparison by short steps

First, an a.e. proper coloring permits no unit pair among the density-one points of the same hue. To see this, for any fixed \(v\in S^1\) the local Lebesgue overlap of a color and its translate by \(v\), tested in any bounded window, is continuous in \(v\) by \(L^1_{\rm loc}\)-translation continuity. It vanishes for a.e. direction and hence every direction. If two density-one points had displacement \(v\), translating them together within a sufficiently small disk would instead give a positive overlap. Every point of \(X_j^{(1)}\times(J_j+Q\mathbb Z)\) is a density-one point of \(G\) by Fubini and the positive distance of its \(y\)-coordinate from endpoints. It is thus a density-one point of hue \(g\) if \(g\) occupies \(G\) a.e. We work from now on with these points; for an ordinary selector with entire row interiors forced at a.e. \(x\), intersect the density-one sets with the conull set of exact forcing. Write the resulting \(x\)-sets as \(D_j\); their union is conull.

Fix a density point \(b_0\in D_{j_*}\). Choose a positive vertical subsegment length \(h<H\). For fixed \(x\in D_j\) and fixed copy \(J\) of its forced row, the differences to baseline points at a single \(b\in D_{j_*}\) and heights of the original \(J_*=J_{j_*}\) form the open segment
\[
S_{x,J}(b)=(x-b)e_x+(J-J_*)e_y.
\]
It avoids the unit circle, so it is all near or all far. Its vertical interval contains a closed subsegment of length \(h\), regardless of the choices. In the near case its midpoint has norm at most \(\sqrt{1-h^2/4}\), by the midpoint identity. In the far case its two endpoints and its midpoint have norm \(>1\), so at least one endpoint has norm at least \(\sqrt{1+h^2/4}\). Choose \(h<\min(H,1)\) and
\[
0<\eta<\min\{1-\sqrt{1-h^2/4},\,\sqrt{1+h^2/4}-1\}.
\]
If \(|b-b_0|<\eta\), translation of that near midpoint or far endpoint by \((b_0-b)e_x\) preserves its strict sign. Because the entire segment still avoids the circle, the sign at \(b\) equals the sign at \(b_0\). This margin is uniform in \(x,J\) and does not require differentiable boundaries.

The set \(E=D_{j_*}\cap(b_0-\eta,b_0+\eta)\) has positive finite measure. For some \(\varepsilon>0\),
\[
|E\cap(E-d)|>0\qquad (|d|<\varepsilon)
\]
by translation continuity of its indicator. Take \(x\in D_j,x'\in D_{j'}\) with \(d=x'-x\) and \(|d|<\varepsilon\). Given a chosen copy \(J\) for \(x\), choose a copy \(J'\) for \(x'\) with vertical gap at most \(H\). The closures of \(J-J_*\) and \(J'-J_*\) then overlap, possibly at just one endpoint; fix any \(y_0\) common to both closures. For each \(b\in E\cap(E-d)\) the two difference segments with baseline \(b\) and \(b+d\) have the same \(x\)-coordinate \(x-b=x'-(b+d)\). If they had opposite signs, \((x-b)e_x+y_0e_y\) would belong to the unit circle for every such \(b\). A line contains at most two points of the circle, contradicting positive measure. By uniformity in the choice of baseline, the signs at \(b_0\) therefore agree.

Start with \(x=b_0\) and row \(J_*\), whose segment at \(b_0\) contains zero. The union of the \(D_j\) is conull, hence one can take successively increasing points in it with increments in \((\varepsilon/3,2\varepsilon/3)\). Choose a forced row and a lift as above at each step. The signs remain near, but the linear \(x\)-coordinate functional of a near point cannot tend to infinity. This proves the measurable version. The argument is pointwise in the density sets, not an assertion that arbitrary nonmeasurable coordinate masks can be regularized.

## 4. Application: masks with one universal guard and five private labels

Consider periodic coordinate masks all of the form \(g\) plus exactly two members of \(\{1,2,3,4,5\}\) off seams, with each private label available on exactly one positive-length circular interval per axis. At \((x,y)\) the selector may use any element of the intersection of the two coordinate masks. If each private interval is strictly shorter than half of its axis period, no selector exists. The result does not require that the private products be unit-distance-free as wholes.

There are at most five distinct changes of row type per period: at each endpoint of a private arc the number of starts equals the number of ends, since the multiplicity is two on the open cells on both sides. Every change consumes at least one of the five starts. Two private intervals on an axis never cover its circle, even in closure, because each is shorter than half a period. Thus any \(x\)-type has an entire opposite cell with disjoint private pair, and therefore a forced-\(g\) rectangle. Symmetrically every \(y\)-cell, including a longest one, occurs in some forced rectangle. The theorem applies. In particular this includes uniform five-cell cyclic masks with each private hue occurring on two consecutive cells, for every relative matching and all positive cell widths. It also allows nonuniform privately editable cells subject to the stated interval condition and measurable nonperiodic \(x\)-masks whenever they meet the geometric hypotheses of §1.

The **prevalidated stock** subclass needs no half-period assumption in advance. Suppose each complete private product, consisting of all periodic copies of its open coordinate intervals, is independently unit-distance-free. If one interval has length \(a>0\) and period \(P\), its horizontal differences include
\[
nP+(-a,a),\qquad n\in\mathbb Z,
\]
at vertical displacement zero. Hence \(a\le \operatorname{dist}(1,P\mathbb Z)\le P/2\), using a unit coordinate vector. Equality \(a=P/2\) forces 1 to be the midpoint of two lattice values \(nP,(n+1)P\). The difference interval about the lower value contains positive numbers tending to 1 from below. Because the other coordinate interval has positive length, the full open difference parallelogram contains such differences and also differences of norm \(>1\): at the limiting horizontal vector \(e_x\), choose a small transverse displacement with sign making its dot product with \(e_x\) nonnegative. The positive quadratic term makes the norm strictly greater than 1, and this persists for horizontal displacements slightly below 1. Connectedness yields an exact interior unit pair, contradiction. Thus \(a<P/2\); the other axis is identical. This closes all scales for the prevalidated subclass, including the periods below 1, without any metric case search.

These are singleton-mask obstructions, not an assertion that a general Cartesian triple-mask coloring has a universal guard, a five-chart transverse period, or a forced guard in every column. In particular, if some columns never force the same hue or the row-transition gap condition fails, this proof does not apply.

*AI-assisted research; not peer-reviewed.*
