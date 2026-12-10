# An exact four-band local six-color fixture around critical strips

Internal constructive checkpoint, not a record-width strip or a whole-plane coloring. This example shows the two forced complementary warped cores around a critical band can occur together. It fills their nearby holes by asymmetric domes, but cannot continue by another canonical column band over its upper wave.

Let \(s=\sqrt3/2\), \(R(t)=\sqrt{1-t^2}\), and let
\[
    f(x)=R(\max(t,1/2-t)),\qquad t=x\bmod(1/2).
\]
Thus \(s\le f\le\sqrt{15}/4\), with period \(1/2\). Use two disjoint palettes \(T,B\) of three labels each. In the original grid, successive half-open vertical columns of width \(1/2\) are assigned their palette cyclically; in the shifted grid each same-label column is shifted by \(3/4\) modulo the common period \(3/2\). Color the four consecutive vertical slices at every x as follows:
\[
\begin{array}{c|c|c}
\text{height interval}&\text{palette}&\text{x-grid}\\\hline
[-f,\,s-f)&B&\mathrm{shifted}\\
[s-f,\,s)&T&\mathrm{original}\\
[s,\,s+f)&B&\mathrm{original}\\
[s+f,\,2s+f)&T&\mathrm{shifted}
\end{array}
\]
The domain is exactly \(\{(x,y):-f(x)\le y<2s+f(x)\}\). It includes the full horizontal strip \(-s\le y<3s\), with adjacent critical subbands \(0<y<s\) and \(s<y<2s\) of distinct complementary palettes. The interfaces are half-open, so every point of this domain has one hue. The column and curved interfaces are all covered; no unit-pose exception is used.

## Exact validity

First note that for \(d=|x-x'|\le1/2\),
\[
                      |f(x)-f(x')|\le R(d)-s .
\tag{1}
\]
Let \(\delta=\min(d,1/2-d)\) be the circular distance modulo \(1/2\). The arguments of \(R\) in the definition of \(f\) differ by at most \(\delta\) and belong to \([1/4,1/2]\). By concavity of \(R\), the largest absolute such difference of \(R\)-values is at most \(R(1/2-\delta)-s\). Since \(1/2-\delta=\max(d,1/2-d)\ge d\), monotonicity of \(R\) proves (1). Thus each width-\(1/2\) column of either warped slice (first or fourth), of vertical thickness \(s\), has no internal unit edge: the vertical separation of two points there is strictly less than \(s+|f(x)-f(x')|\le R(d)\).

In either dome slice (second or third) the lower or upper end is flat, and the vertical separation of two points in one column is strictly less than \(f(x_*)\), with \(x_*\) one of their horizontal coordinates at the curved end. The horizontal difference to any point of that same original column is at most \(\max(t_*,1/2-t_*)\), so again the squared distance is strictly below 1. Across distinct columns of the same hue and slice the horizontal distance alone is strictly greater than 1 (use the half-open endpoints).

Across slices of one palette, at any point \(x'\) of a shifted column, the distance to the nearest equally labeled original column is \(\max(t',1/2-t')\) with \(t'=x'\bmod1/2\). For instance for the original interval \([0,1/2)\) and shifted interval \([3/4,5/4)\), this is \(\min(x'-1/2,3/2-x')\). The vertical gap for a cross pair of the same hue is **strictly greater** than \(f(x')\), both for \(B\) from lower warp to upper dome and for \(T\) from lower dome to upper warp. Combining the horizontal and vertical bounds gives distance strictly above 1. Different palettes cannot conflict. The domain therefore has the claimed exact six-coloring. An ordinary closed full strip of width \(4s\) also follows by taking a generic small horizontal shift of each finite graph to avoid the finitely many \(f=s\) top endpoints, then compactness.

## Why the obvious next layer fails

Suppose after the upper warp, at height \(2s+f(x)\), we add a positive vertical-thickness \(B\)-layer in half-width columns of any common horizontal shift relative to the earlier \(B\) dome. Here the assumed next-layer shape has the same fixed starting height \(2s+f(x)\) at each \(x\), and each whole column uses one \(B\) hue. The vertical gap from earlier \(B\) columns' top \(s+f(x)\) to the new start is \(s+f(x')-f(x)\le \sqrt{15}/4\). The horizontal gap of closest same-hue columns is at most \(1/4\), with equality only at relative shift \(3/4\) modulo \(3/2\). If strictly less than \(1/4\), there is a pair of strict points arbitrarily near both boundaries with distance less than 1. Keeping the new point fixed and lowering the old point inside its \(B\) dome produces distance greater than 1, and therefore an actual intermediate unit conflict.

At the only remaining shift \(3/4\), take the earlier \(B\) column \((0,1/2)\), the new same-hue column \((3/4,5/4)\), and \(x=1/2-u,\ x'=3/4+v\) for small positive \(u,v\). Avoiding the preceding conflict would require the boundary gap to be at least \(R(1/4+u+v)\), i.e.
\[
 R(1/4+v)-R(1/4+u+v)\ge R(1/2-u)-s .
\]
At \(v=0\) this fails for sufficiently small \(u>0\): the right derivative of the left side in \(u\) at 0 is \((1/4)/R(1/4)\), strictly below the derivative \((1/2)/s\) on the right. It also fails for a small positive \(v\) by continuity, providing strict column positions and a strict undershoot. The same vertical interpolation then produces an actual forbidden unit edge. Thus this exact local design does not extend through a rigid next \(B\) column layer. A different family strategy inside the next interface, or changing previous cores, remains open.

## Literature comparison and flat outer cap recovery

The four-slice profile is naturally related to the older width
\(2s+2d_*=\sqrt3+\sqrt{15}/2\approx3.6685\)
construction, \(d_*=\sqrt{15}/4\), in [Axenovich et al., Theorem 4.2 and Figure 4](https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf#page=8), illustrated in [Oostema, Martins and Heule, §5.4 and Figure 15](https://www.cs.cmu.edu/~mheule/publications/LPAR23-CNP.pdf). In fact the present coordinate analysis recovers exactly this width; it is not a wider strip.

Extend the first (bottommost) warped slice down to the flat edge \(-d_*\), and the fourth up to the flat edge \(2s+d_*\), preserving their colors and columns. Consider the fourth slice; the first is its vertical counterpart. At a given lower point of a shifted column, let \(\eta\in[0,1/4]\) be its horizontal distance to the column center (center lies at a minimum of \(f\)). The maximal horizontal displacement to a point in this column is \(1/4+\eta\) and \(f(x)=R(1/2-\eta)\). The maximum possible height gap to the flat top is less than or equal to \(s+d_*-f(x)\), and
\[
       R(1/2-\eta)+R(1/4+\eta)\ge s+d_*
\]
by concavity, with equality at the two endpoints. Hence the cap respects the same diameter constraint, strictly for point pairs in the half-open tiles where the upper boundary is excluded. For the bottom cap the curved upper edge is excluded and the analogous pair distance is again strict. Cross-slice checks use only the unchanged nearest boundaries of the outer slices and therefore are unaffected by extending away from the center. This is an analytic recovery from the maximal-strip profile, not a novelty claim about the known width.

*AI-assisted research; not peer-reviewed.*
