# A singleton-bearing Cartesian grid that still cannot be completed

An exact test, not a classification of arbitrary singleton-bearing Cartesian masks. The [general Cartesian obstruction](cartesian-triple-masks-need-singletons.md) only rules out masks with no singleton choices, so the example here tests a natural escape.

Let columns \(j\) have common width \(a>0\), and rows \(k\) common height \(b>0\). With indices modulo 3, prescribe
\[
 V_j=\{T_j,B_j,B_{j+1}\},\qquad H_k=\{B_k,T_k,T_{k+1}\}.
\]
Here \(T_0,T_1,T_2,B_0,B_1,B_2\) are all distinct labels. For \(j-k\equiv0\) the intersection is the two choices \(T_j,B_j\); for \(j-k\equiv1\) it is the forced single hue \(T_j\); for \(j-k\equiv-1\) it is the forced hue \(B_k\). All rectangular cells are open in this analysis, so no choice at row or column cuts can change the conclusion.

**Theorem.** No selection respecting these masks is a proper six-coloring, for any positive \(a,b\), even when selections on the two-choice cells are entirely arbitrary.

Take the two-choice cell \((0,a)\times(0,b)\) with \(j=k=0\). The forced \(T_0\) rectangles in the same vertical column below it include
\((0,a)\times(-(3n+1)b,-3nb)\) for all integers \(n\ge0\). If their coloring is already improper we are done. In a proper frozen pattern \(b<1\) (a positive-width rectangle reaching height one has interior unit pairs). For every \(n\ge1\), vertical separations between the base and its \(n\)-step repeat span the open interval \(((3n-1)b,(3n+1)b)\). If the lower endpoint is below one, the upper endpoint must be strictly below one: an interval straddling one is immediately bad, and even an upper endpoint of exactly one gives distance above one by choosing a nonzero horizontal separation and approaching the vertical endpoint, while distances below one are also attained. Connectedness of the same-hue rectangles gives an exact unit pair in either case.

Choose the largest \(n\ge0\) with \((3n+1)b<1\); the next repeat forces
\[
                      (3n+1)b<1\le(3n+2)b .
\]
Test the limit point \((a,b)\) against the lower forced \(T_0\) rectangle at index \(n\). Its vertical differences range from \((3n+1)b\) to \((3n+2)b\). Strict points of the rectangle give a distance below one (take horizontal position near \(a\)) and a distance above one (use a nonzero horizontal separation if the upper endpoint equals one). These strict tests persist in a full neighborhood of \((a,b)\), and inside the connected forced rectangle interpolate to an exact unit witness. Thus \(T_0\) is impossible near the top-right corner of the two-choice cell. Interchange horizontal and vertical in this argument, using the repeated forced \(B_0\) rectangles to the left, to forbid \(B_0\) near the same corner. Their open forbidden neighborhoods intersect the two-choice cell, so the selection cannot be completed.

The forced-only pattern itself can be proper: take \(a=1/2,\ b=1/5\). Each hue's forced rectangles repeat by \((3a,0)\) and \((0,3b)\). Across nonzero horizontal shifts the horizontal infimum is at least one (strict at interior sites); for the single nearest purely vertical repeat the maximum distance is at most \(\sqrt{(1/2)^2+(4/5)^2}<1\); further vertical repeats have vertical infimum at least one. A single forced rectangle also has diameter below one. Thus the genuine obstruction here concerns selecting the remaining one-third of cells, not a trivial failure of the initial mask stock.

## General tool for any singleton Cartesian cell

If a hue is forced on a product \(X\times Y\) in orthogonal unit-scale Cartesian axes, its coordinate product mean is at most \(2/9\) whenever this product is unit-free, even without regularity or density of \(X,Y\). This does not by itself rule out many small singleton cells.

Take invariant means \(p=M_x(X)\), \(q=M_y(Y)\). Each is at most \(1/2\) (unit horizontal or vertical disjoint translates). A set avoiding both distances \(1,3/4\) has mean at most \(3/7\), from an odd closed walk with steps 4,3 after scaling by 4. A set avoiding \(1,1/8\) has mean at most \(4/9\), from steps 8,1. These bounds follow by averaging translates of a fixed odd cycle (or the indicated odd simple walk). Thus if \(p>4/9\), \(X\) realizes both \(3/4\) and \(1/8\). The exact Pythagorean pairs
\[
 (3/4,\sqrt7/4),\qquad(1/8,3\sqrt7/8)
\]
then force \(Y\) to avoid both vertical distances, in ratio 2:3. The corresponding odd five-walk gives \(q\le2/5\). Either \(p\le4/9,\ q\le1/2\), or \(p\le1/2,\ q\le2/5\), proving \(pq\le2/9\). This is a standalone finite-test bound on an actually forced monochromatic product, not on an arbitrary color subset of a product.

*AI-assisted research; not peer-reviewed.*
