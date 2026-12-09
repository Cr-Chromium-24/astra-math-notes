# Profile-preserving monotone priority for weak colorings

AI-assisted working note, not peer reviewed. It does not exclude any of the seven exactly-four profiles. The construction uses no weak-* closure of the full triangle-pose condition; it avoids precisely that difficulty by pointwise monotonicity. See the [primary transition proof](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex) for the prior unrestricted priority construction.

Fix any allowed unordered triple set \(M\). Suppose a measurable weak proper coloring by finitely many ordered labels satisfies \(M\) for product-a.e. pose of unit equilateral triangles. If desired, freeze its a.e. values on any measurable spatial set \(B\). Fix an integrable weight \(w>0\) almost everywhere.

**Normalization.** There is another weak proper measurable \(M\)-coloring, equal to the original a.e. on \(B\), and nowhere larger in the almost-everywhere order, such that for a.e. \(x\notin B\) its color is the least \(i\) with
\[
   G_i(x):=\int_{S^1}
   1_{\{\{i,c(x+u),c(x+Ru)\}\notin M\}}\,d\sigma(u)=0,
                     \qquad R=R_{\pi/3}.                     \tag{1}
\]
A candidate repeated among the two peripheral labels is forbidden in \(M\), since it is not a three-element set. Consequently \(G_i=0\) includes absence of \(i\) from the exact unit shell angularly a.e., as well as the requested rooted triangle condition. The other orientation uses the same integral by permuting the two peripheral directions.

## 1. Monotone minimization, not fractional compactness

Let \(\mathcal S\) be the class of all weak proper \(M\)-colorings with the specified frozen values. Use \(J(c)=\int w(x)c(x)\,dx\), where the ordered labels are numbered \(1,\ldots,q\). Start with the given \(c_0\). Inductively select \(c_n\le c_{n-1}\) a.e. from \(\mathcal S\) with
\[
 J(c_n)<\inf\{J(g):g\in\mathcal S,\ g\le c_{n-1}\ \text{a.e.}\}+1/n.
\]
The cone is nonempty, containing the current iterate; no minimizer or compactness is being assumed. Take a common conull spatial set on which all these inequalities are literal. Because the range is finite, the monotone sequence of labels is eventually constant at each point of that set. Let \(c\) be the measurable limit.

The limit still lies in \(\mathcal S\). In the position-by-direction pose space, the finite list of sites of a unit edge or triangle all avoid a given spatial null set for almost every pose: for every fixed direction each indexed site is a translation of the free root variable. Use Fubini and the countably many iterate exceptional sets. Almost every pose is therefore eventually pointwise constant on all its sites along the sequence. The properness and palette rules persist in the limit, and the frozen labels persist a.e. Dominated convergence gives \(J(c_n)\to J(c)\).

If \(g\in\mathcal S\), \(g\le c\) a.e., then \(g\le c_{n-1}\) for every \(n\). Hence \(J(c_n)\le J(g)+1/n\), so \(J(c)\le J(g)\). Strict decrease on any positive-area subset would violate this inequality, since \(w>0\) a.e. Thus \(c\) is order-minimal under downward changes. This reasoning needs no invariance of pose filters and permits frozen regions of arbitrary shape.

## 2. The local selection characterization

With Borel representatives the functions \(G_i\) are measurable by Fubini. From the \(M\)-property, \(G_{c(x)}(x)=0\) a.e. Suppose, for some fixed earlier label \(i\), the set \(E=\{x\notin B:c(x)>i,\ G_i(x)=0\}\) has positive measure. Take a positive-measure part \(E'\) inside a ball of diameter strictly less than one, using a countable cover. Recolor all of \(E'\) by \(i\).

The new coloring is proper: no two altered sites can be unit apart, and an altered site almost never has an old \(i\)-neighbor in the angle-position unit test by (1). If it is the second endpoint, reverse the orientation of the unit-edge pose. An exact unit triangle can likewise have at most one altered vertex. Rewrite the pose with that vertex distinguished and the other two peripheral; changing the distinguished vertex preserves the pose measure up to fixed rotations of the direction and translations of the spatial parameter, and reversing orientation merely exchanges the unordered peripheral names. The palette condition is precisely \(G_i=0\) at that vertex, outside a null set of poses. A union over the three choices of distinguished vertex proves preservation of \(M\). The frozen labels were not changed. This is a strictly smaller proper feasible coloring, contradicting minimality. Finitely many earlier labels finish (1).

For example, say that \(b\) dominates \(a\) if \(L_a(M)\setminus\{b\}\subseteq L_b(M)\), where \(L_a\) is the permitted link at \(a\). If \(b<a\), then at almost every unfrozen \(a\)-root the actual unit shell has **positive** angular \(b\)-mass: without it all actual peripheral pairs belong to the pruned link and hence make \(G_b=0\), contradicting (1). This gives ordinary angular positivity, not a uniform positive bound and not an exact statement about exceptional fixed roots.

If a proper weak six-coloring obeys an allowed profile with exactly four complementary pair IDs, this normalization still obeys that same list. The global weak-four theorem hence forces both members of all four IDs still to occur with positive pose measure. It is not necessary that arbitrary individual triangle palettes outside those IDs remain realized.

## Limit

The test \(G_i=0\) is genuine pointwise (up to spatial null sets); masses merely tending to zero in a sequence do not permit a reallocation at any finite stage. In particular a common transition trace or common angular marginal law can suppress a rare illegal pair in the limit without yielding an exactly permissible new label on its actual crossing roots. The monotone proof does not provide a substitute for such an estimate and does not rule out a four-pair profile.

