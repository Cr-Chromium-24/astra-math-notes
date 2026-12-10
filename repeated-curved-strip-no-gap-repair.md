# Repeated Axenovich-type strips: all 720 hue matchings leave an unrepairable sparse gap

The four-band curved stock here is [the coordinate recovery of the known width \(\sqrt3+\sqrt{15}/2\) construction](four-band-curved-local-six-fixture.md), not a claim to an improved strip. Its exact cores are as follows. Put \(s=\sqrt3/2\), \(d_*=\sqrt{15}/4\), \(R(t)=\sqrt{1-t^2}\), \(q(x)=\max(t,1/2-t)\), \(t=x\bmod(1/2)\), and \(f(x)=R(q(x))\). Original-grid columns have width \(1/2\) and cycle through the three names of their palette. The shifted grid moves each name horizontally by \(3/4\bmod(3/2)\). The cap-extended four slices from bottom to top are
\[
\begin{array}{c|c|c}
[-d_*,s-f(x)) & B & \text{shifted}\\
[s-f(x),s) & T & \text{original}\\
[s,s+f(x)) & B & \text{original}\\
[s+f(x),2s+d_*) & T & \text{shifted}
\end{array}
\]
with disjoint triples \(B,T\). Each outer cap contains a full open band of width \(s\), abutting its respective flat outer edge, with the indicated shifted-grid hue profile.

Place a second translated copy above the first, with flat gap \(g\ge0\), arbitrary horizontal shift \(\tau\), and any relative permutation of the six labels. Only consider cases where both preserved interiors together already form a proper partial coloring. We rule out every extension with both stocks fixed when \(0<g<d_*\). At \(g=0\) the two preserved interiors themselves cannot both be proper. The result is local to a pair of successive stocks and holds without imposing a period on any prospective selector.

## Critical cap witnesses

For a critical cap with vertical columns of width \(1/2\), fix the exterior distance \(e\in(0,e_0)\), \(e_0=d_*-s\). Unit shifts into the cap, modulo the color period \(3/2\), fill
\[
 (\alpha(e),3/2-\alpha(e)),\qquad \alpha(e)=\sqrt{1-(s+e)^2}.
\]
Indeed positive horizontal displacements run through \((\alpha,\sqrt{1-e^2})\), the negative interval maps to \((3/2-\sqrt{1-e^2},3/2-\alpha)\), and these overlap (the upper positive endpoint is \(>3/4\)). Subtract this interval from the open width-\(1/2\) interval of one hue to get its open forbidden horizontal set. The only points not blocked by this particular hue's cap sites lie in the centered interval of length \(2\alpha-1/2<1/2\) in its own column, modulo \(3/2\). In particular the meeting of two adjacent column intervals is strictly blocked for all three hues. At a point of relative column coordinate \(t\in[0,1/2]\), any unblocked hue from that cap must be the column name, and must satisfy \(e\le R(\max(t,1/2-t))-s\). These statements use exact unit witnesses with strict x and y cap membership.

For \(e_0<e<s\) every hue of the cap strictly blocks every horizontal position. One can use the three shifts \(-3/4,-1/4,1/4\) when \(e_0<e<\sqrt7/4\), or \(-1/2,0,1/2\) when \(1-s<e<s\), with ranges overlapping. Their shifts of a hue's open intervals leave only boundary residues in the three chosen positions; since each displacement range has a strict neighborhood of feasibility (including at zero in the second range by \(t=1\) being interior), perturb one of the shifts slightly to cover any such residues. This gives individual strict witnesses at all x.

## Too-close caps cannot permute the palette split

The immediate old top and new bottom caps contain width-\(s\) bands separated by gap \(g\). The [sharp overlapping-palette theorem](sharp-critical-strip-mixed-gap.md) forces their palettes disjoint if \(g<d_*\). Thus the upper copy's relabeling preserves the palette sets \(T,B\); no partial or complete exchange is possible in the scope. For \(e_0<g\le s\), take a hole height at distance \(e\in(e_0,s)\) from the old top and sufficiently small positive distance \(g-e<e_0\) below the new bottom. At a new \(B\)-grid boundary the old cap blocks every \(T\) hue and the new cap blocks every \(B\) hue. For \(s<g<d_*\), the mid-height has both cap distances in \((e_0,s)\), so all six hues are blocked regardless of horizontal phase. Every stated complete blockade holds in an open neighborhood because each individual witness lies strictly inside an open colored cell of its respective cap.

## Small gaps: all preserved phases either conflict or block a hole

Now let \(0\le g\le e_0\). In a proper arrangement the \(T\)-permutation must be cyclic, not reflective. For a reflection of the 3-slot order, the three relative center offsets of an old shifted top-\(T\) column versus its matching new original-grid \(T\) dome column run through a coset spaced \(1/2\) modulo \(3/2\). Some next column center thus lies inside or on its old same-hue interval, within horizontal separation zero up to an arbitrarily small positive perturbation. At that next column center \(f=d_*\). The vertical boundary gap between old top \(2s+d_*\) and new \(T\) dome lower bound \(L+s-f(x')\), \(L=2s+2d_*+g\), is \(s+g<1\). Hence there are strict interior points arbitrarily close to those bounds at distance below 1, and lowering the old point strictly in its full \(s\)-wide cap produces a crossing of 1. This is an exact same-hue conflict. We did not need to classify \(B\)'s within-family permutation.

A cyclic \(T\)-permutation changes only the effective shift \(\tau\) by a multiple of \(1/2\) modulo \(3/2\). Write its absolute representative as \(\theta\in[0,3/4]\); the stock shape is invariant under horizontal reflection (reverse the column-color order), so positive representative suffices. The physical new \(B\)-column boundaries, relative to old shifted \(T\) boundaries, still have offset \(\tau\equiv\pm\theta\bmod(1/2)\). For \(\theta>1/4\), the next original \(T\) column center \(x'=\theta+1/4\) is within horizontal gap strictly less than \(1/4\) of the corresponding old shifted \(T\) column \([3/4,5/4)\). Its \(f=d_*\) and vertical gap is \(s+g\le d_*\), hence again a strict below-unit proximity and an exact unit conflict by the same old-cap interpolation. Therefore proper stock has \(\theta\le1/4\).

For \(0\le\theta\le1/4\), take the next original \(T\) column at \(x'=\theta+t\) with \(t=(3/4-\theta)/2\in[1/4,3/8]\), compared to the left edge of its same-hue old shifted column \(x=3/4\). Its horizontal gap is \(t\), and \(f(x')=R(t)\). The old-cap interpolation gives the necessary condition
\[
      g\ \ge\ 2R((3/4-\theta)/2)-s-d_* .
\tag{1}
\]
An actual repair must also obey
\[
               g\ \le\ R(1/2-\theta)-s .
\tag{2}
\]
Indeed at a new \(B\)-grid boundary, the relative coordinate in the old \(T\) column has maximum distance from its two ends \(1/2-\theta\). If the right side of (2) is smaller than \(g\), take an interior hole height \(e\) between them. Both cap distances \(e,g-e\) are in \((0,e_0)\). Every \(B\) hue is strictly blocked by its critical cap at its grid boundary; the old critical \(T\) cap strictly blocks every \(T\) hue by the coordinate test above.

For \(\theta<1/4\), (1) and (2) contradict strict concavity of \(R\), since
\[
       2R((3/4-\theta)/2)>R(1/2-\theta)+R(1/4)=R(1/2-\theta)+d_* .
\]
The only remaining possibility is \(\theta=1/4,\ g=e_0\). At a new \(B\) boundary the old shifted \(T\) column is now at its center, so its physical coordinate is \(x=0\bmod(1/2)\), with \(f(x)=s\). The only possible \(T\) name from the critical cap is this old column's own hue. But for any choice \(1-d_*<e<e_0\) in the gap, the point downwards at distance 1, with the same x-coordinate, has height \(2s+d_*+e-1>2s=s+f(x)\) and belongs strictly to the old upper \(T\) cap, so it forbids that last hue too. The interval is nonempty since \(2d_*>1+s\). All other hues already have strict witnesses, so this gap point also extends to an open set of unfillable points. At \(g=0\), (1) is strictly positive for every allowed \(\theta\), so even the frozen interiors do not fit.

## The narrow frozen stock is real, but cannot be completed

For identity matching and no horizontal phase shift, repeating copies over
\[
                g_*=2R(3/8)-s-d_*>0
\]
does give a proper open-interior stock. For the only potentially close like-colored pairs across copies, one column has the original grid and the other the shifted grid. If \(q=\max(t,1/2-t)\) at the original position, the nearest horizontal distance to the same-hue shifted column is \(3/4-q\), and the boundary vertical gap is \(s+d_*+g_*-R(q)\). Concavity gives \(R(q)+R(3/4-q)\le2R(3/8)\), so the exact distance test holds (strict vertically for interior pairs). Immediate top \(T\) versus next bottom \(B\) is disjoint, other same-hue slice pairs are vertically farther than 1, and nonconsecutive copies are farther than 1. The repeated stock therefore has geometrically occupied fraction \(L_0/(L_0+g_*)\) where \(L_0=2s+2d_*\), but its gaps cannot be filled without editing the cores by the preceding result. Larger gaps at or above \(d_*\) with cross-palette relabeling and modifications to the existing strip cores are not excluded here.

*AI-assisted research; not peer-reviewed.*
