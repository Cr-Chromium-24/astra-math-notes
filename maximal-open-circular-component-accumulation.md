# Circular macroscopic accumulation and a sharp single-hue obstruction

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Companion to `maximal-open-cover-rectifiable-jordan-domains.md`. The theorem concerns one individually maximal OPEN unit-independent set and applies to each hue of the overlapping cover normal form. The counterexample is one hue only, not a six-color cover or evidence of a full six-color solution.

## 1. Statements

Let U be an inclusion-maximal open unit-distance independent subset of R², H=cl U. Suppose distinct entire connected components C_n of H converge in compact Hausdorff distance to a nondegenerate compact K (e.g. diameter≥δ>0 and each C_n meets a fixed bounded window; after subsequence by compactness). Then K is a nondegenerate closed arc contained in a unit circumference, angular extent≤π/3. In particular any Hausdorff limit of distinct macroscopic closed support components is circular; no arbitrary noncircular continuum can occur as such a limit. The conclusion concerns the limit, not each approximating component or the entire containing component.

The circular exception is real. There is an explicit single-hue open unit-independent seed U_0 such that EVERY open unit-independent enlargement U⊃U_0 (including a maximal one) has uncountably many distinct whole connected components of H=cl U meeting a bounded window, each with diameter≥1/10. Uncountably many of these contain no actual open component. Also infinitely many other distinct whole components there contain actual open domains each of diameter≥1/10. No such enlargement has locally finite perimeter. Thus individual-hue maximality, even with the proven componentwise Jordan/exterior-ball regularity, cannot imply a bound on the count/diameter sum of macroscopic parent components or finite local perimeter. Further progress needs the other hues' coverage/geometry or a selection/modification argument, not an unconditional per-class result.

## 2. Preliminaries used for the limit theorem

From the prior maximal-open cover proof, U=int H=R²\(H+S¹). For every y∈H, every connected subset C⊂H has distances to y all weakly ≤1 or all weakly ≥1. Reason: strict straddle would persist for an actual U point approximating y, and connectedness yields forbidden unit pair to a point of C (open-to-closure exclusion). Connected support components compact diam≤1. Every boundary point of such a component is outside U, has same-hue support contact at unit distance, and an exterior tangent unit ball relative to its whole component. Hence H¹(∂C)≤16 diam C by finite cone/Lipschitz projection proof. These assertions need no disjointness or local regularity of other hues.

## 3. Macroscopic limit is circular

Hausdorff limit K of compact connected C_n is compact connected, subset H since H closed, diameter≤1 and >0 by hypothesis. If only positive lower diameter and common bounded-window intersection given initially, diam≤1 confines all components to one compact window; Blaschke compactness gives subsequence, limit nondegenerate. K lies in one whole component C_0 of H. Remove the at most one member equal to C_0. Then K⊂∂C_0: if x∈K∩int C_0, a ball around x contained in C_0 meets C_n for large n by Hausdorff convergence, contradicting distinct components disjoint. So H¹(K) finite.

Choose horizontal coordinate axis so projection of K has nonzero length. It is a compact interval by connectedness. The compact finite-length continuum K has a Lipschitz surjection γ:[0,1]→K (Alberti–Ottolini Theorem 4.4 cited in predecessor). Write g(s)=γ_x(s) for horizontal coordinate. By 1D area formula for Lipschitz real g, for a.e. t in the interior of the projection interval, preimage g^{-1}(t) finite, since ∫ #g^{-1}(t) dt = ∫|g'|<∞. Also exclude the g-images of the null set where γ or g not differentiable, the derivative-zero set of g (its image has measure zero by the same area formula restricted to that set), and endpoint values g(0),g(1). Choose such a t. Thus vertical fiber K∩{X=t} finite nonempty, and every one of its points has a parameter s∈(0,1) with γ differentiable and horizontal coordinate of γ'(s) nonzero.

For all large n, projection interval of C_n crosses t by Hausdorff convergence and strict interior choice. Pick x_n∈C_n∩{X=t}. By compactness some subsequence x_n→x_0 in that fiber of K. (Finiteness of fiber isn't strictly needed after the generic condition; in either case x_0 good.) None C_n contains x_0, which belongs C_0. On vertical segment from x_0 to x_n pick first point p_n of C_n (compactness). This point belongs ∂C_n, lies on vertical line, p_n≠x_0, and p_n→x_0. Distinct p_n belong disjoint components. After retaining one side of x_0 and a strictly monotone subsequence of vertical coordinates toward x_0, each p_n from the second onward is strictly bracketed vertically by p_{n−1},p_{n+1}. The Hausdorff convergence C_n→K persists along all thinnings.

Since p_n∈∂C_n, p_n∉U; maximal-open contact identity supplies y_n∈H with |p_n−y_n|=1. Pass to a subsequence y_n→y∈H (bounded, closed H), relabeling the strictly monotone p_n sequence, so bracketing remains valid. Clearly |x_0−y|=1. From weak sign of each connected C_n wrt y_n, pass to K: any two points of K with strict opposite signs wrt y would have their approximants in C_n with opposite signs wrt y_n, impossible. Hence all distances from y to K weakly ≤1 or all weakly ≥1.

Now x_0=γ(s_0) at interior good parameter, with v=γ'(s_0) having v_x≠0. Since |γ(s)−y|² is everywhere ≤1 or everywhere ≥1 and equals 1 at s_0, its derivative there vanishes:
      2(x_0−y)·v=0.
The vector y−x_0 nonzero unit and orthogonal to v, so its VERTICAL component is nonzero (a horizontal vector perpendicular to v would imply v_x=0). Thus for some c>0 the vertical component of y_n−p_n is of fixed sign and magnitude≥c for large n.

For adjacent p_{n−1},p_{n+1}, let Δ denote their signed vertical displacement from p_n. Both Δ nonzero, opposite signs and |Δ|→0. Exact squared-distance identity:
      |p_n+(0,Δ)−y_n|²−1 = Δ²−2Δ(y_n−p_n)_y.
For |Δ|<2c this is strictly negative for one of the neighboring p's and strictly positive for the other. By connected support no-straddle property, ALL of the corresponding neighboring C_{n−1}, C_{n+1} lie on opposite weak sides of S(y_n,1).

If any z∈K satisfies |z−y|≠1, choose approximants of z in BOTH neighbors C_{n−1},C_{n+1}; they converge z, and y_n→y, so for large n both have same strict sign relative to S(y_n,1), impossible. Thus all K⊂S(y,1). A nonempty compact connected proper subset of a circumference is a point or a closed circular arc (remove a missing point and identify the circle-minus-point with a line). K nondegenerate and diameter≤1, cannot be whole circle, nor contain an arc of angle>π/3 (it would contain two points separated by central angle strictly between π/3 and π). Therefore it is as claimed.

Generic parameter details use only standard scalar Lipschitz area formula and differentiability, not rectifiability of an arbitrary unknown interface or any choice of coherent tangent between different C_n. The nonzero horizontal derivative of a parameter at the chosen limit point is essential. The adjacent components are relabeled after taking the y_n convergence subsequence; bracketing and approximants remain true. No finite-window packing conclusion follows in the circular case below.

## 4. Explicit Cantor-banded circular seed

Set ε=a=1/20. Let Z⊂[-ε,ε] be the linearly scaled standard middle-thirds Cantor set. Split the open removed middle gaps into A (those at even deletion levels) and B (odd levels); either parity convention works. A,B disjoint open subsets of (-ε,ε). Every neighborhood of every point of Z contains removed gaps of both parities: arbitrarily short basic intervals containing/abutting that point, with sufficiently deep descendants inside the neighborhood, give gaps at either parity. This applies also to gap endpoints and extreme endpoints by approximation from within the Cantor set.

Define open seed near the origin
      U_c={ (s,z): s∈B, |z|<min(a/10, dist(s,∂I_s)/2) },
where I_s is the particular B-gap interval containing s. Define open seed arc bands
      P(t,y)=(t+sqrt(1−y²), y),
      U_a={P(t,y): t∈A, |y|<a}.
Both open: gap-by-gap continuous strict inequalities, and arc coordinate map is a smooth diffeomorphism on the indicated y strip with inverse t=x−sqrt(1−y²). Let U_0=U_c∪U_a.

Each cluster individually has diameter<1. Center cluster horizontal width≤2ε=0.1 and vertical width≤2a/10=0.01. Arc cluster horizontal width≤2ε+1−sqrt(1−a²)<0.103 and vertical width≤2a=0.1. Their rectangular diagonals <1.

Cross distance from center (s,z) to P(t,y) equal one could only use positive horizontal branch, because t+sqrt(1−y²)−s≥sqrt(1−a²)−2ε>0.89>0. Thus equality requires
      t = s + sqrt(1−(y−z)²) − sqrt(1−y²).
On the full interval between y,y−z, absolute argument ≤a+a/10=11/200<1/√2, so the absolute derivative of v↦sqrt(1−v²) is |v|/sqrt(1−v²)<1. By mean value bound the absolute shift is ≤|z| (strict if z≠0), <dist(s,∂I_s)/2 if z≠0 and likewise 0 if z=0. Hence t remains in B gap I_s, contradicting t∈A. Thus U_0 open unit-independent.

Let U any open unit-independent enlargement, H=cl U (maximality NOT needed for the obstructions following). For every s∈Z, center (s,0)∈H by B-gap accumulation along axis, and the entire compact nondegenerate unit arc
      J_s={P(s,y): -a≤y≤a}
is contained in H by A-gap accumulation and closure (endpoints obtained by y limit). Every point of J_s has unit distance to (s,0)∈H, so no point of J_s is in U by open-to-closure. Its endpoints differ by vertical 2a=1/10, same horizontal coordinate, giving diameter≥1/10.

For any t∈B, center (t,0)∈U and its entire unit circumference misses H. For s∈[-ε,ε], all |y|≤a, squared distance from P(s,y) to (t,0) minus one is
      (s−t)(2sqrt(1−y²)+(s−t)).
The second factor ≥2sqrt(1−a²)−2ε>0, so exact sign of s−t. Thus for s<t<s', J_s and J_s' lie strictly opposite sides of the unit circumference of the actual center (t,0), and cannot belong to the same connected component of H (connectedness + forbidden unit distance to actual center).

Remove the countable set of endpoints of all removed gaps and extreme endpoints from Z, leaving uncountably many points Z'. Between any distinct s<s' in Z' lies a point of Z in the open interval (otherwise they'd be endpoints of a removed gap), hence some B gap by the two-parity accumulation property. So J_s for s∈Z' belong to uncountably many distinct closed components of H, all meeting the fixed bounded arc window, all diameter≥1/10. At most countably many connected components of H can contain a nonempty actual open domain (those disjoint nonempty open domains contain distinct rational points). Thus uncountably many of these components have no actual open interior (ghost components; int H may be larger than U if enlargement not maximal, but for maximal U=int H, empty int component). In a maximal enlargement the earlier limit theorem explains why these macroscopically accumulating components can accumulate only along unit arcs; this seed displays that exceptional geometry exactly.

## 5. Infinitely many macroscopic ACTUAL domains, and no local finite perimeter

For each A gap I, the open band {P(t,y): t∈I, |y|<a} is connected open subset of U_a⊂U, hence inside one actual connected component of U and one whole H component. Its diameter≥2a by vertical endpoints approached at fixed t. Any two distinct A gaps are separated by a B gap: their distinct closures are separated by a positive interval containing Cantor points (perfect Cantor set, no isolated points and each complementary interval maximal); within that interval some B gap by parity accumulation. The same unit circumference separator argument in §4 applies to points of bands on either side, so their whole H components distinct and actual U components distinct. There are infinitely many A gaps. All these macroscopic components meet fixed bounded arc window, and connected support components of diameter≤1 lie in its one-neighborhood. No finite sum of diameters over all such components, even over parents with actual domains, is possible in that bounded window.

Local infinite perimeter can be proved directly without even a BV slicing import. On every slice |y|<a, using t=x−sqrt(1−y²), indicator χ_U at P(t,y) is identically 1 on A gaps (seed) and 0 on B gaps (actual center(t,0)∈U at unit distance). Choose arbitrarily many alternating A and B gaps in increasing t order: pick alternating gaps tending to extreme endpoint −ε in a strictly shrinking ordered sequence (both parities accumulate), then reverse a sufficiently long finite prefix and discard one endpoint if needed to get N ordered A,B pairs. In these gaps choose smooth compact switching profile φ_N(t)∈[0,1], starting/ending zero, monotonically increasing 0→1 strictly inside each selected A gap, decreasing 1→0 strictly inside subsequent selected B gap, otherwise constant. Derivative supports all inside the indicated gaps; existence by smooth bump primitives. On every such horizontal slice,
      ∫ χ_U(P(t,y)) φ_N'(t) dt = N
since every upward ramp contributes 1 and every downward ramp contributes 0. Pick fixed smooth nonnegative ψ(y)≤1, compact support inside (-a,a), with ∫ψ>0. In plane define the smooth compactly supported test function
      F_N(x,y)=φ_N(x−sqrt(1−y²)) ψ(y)
on |y|<a, extended by zero outside the strip (smooth since ψ supported away from boundary). Its absolute value≤1, all support in one fixed bounded rectangle around arc sheet, and ∂_x F_N=φ_N'(t) ψ(y). Since t↔x on each horizontal line is a translation, Fubini gives
      ∫ χ_U(x,y) ∂_x F_N(x,y) dxdy = N∫ψ(y)dy →∞.
Hence distributional x-variation of χ_U in that one fixed rectangle is infinite by defining supremum over such bounded smooth test functions; not locally BV or locally finite perimeter. This holds for EVERY open independent enlargement, not merely a selected maximal one. No claim about perimeter sum cancellation among accumulating components needed.

## 6. Prior art, exact failure, and honest scope

The maximal-open component Jordan/length theorem gives uniform regularity per parent, but not uniform count/total diameter/local BV across parents. This example shows such an unconditional per-class bound is FALSE even for maximal open enlargements. It strengthens this calibration at the level of entire closed support components and macroscopic actual domains, with circular rather than straight Cantor-band accumulation. Kooshi's FS111-M3-HC and M3-FIN-U in https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS111-derivation.md construct regular MUA sets with Cantor pinches and infinitely many interior components per bounded window, and M3-IRREG treats fat Cantor irregularity; credit those antecedents. Their listed HC_K uses a band whose thickness vanishes on a Cantor set, with many interior gaps; the present exact seed instead forces uncountably many distinct entire macroscopic closed components, infinitely many macroscopic actual components in distinct parents, and infinite local distributional perimeter for every enlargement. Not claiming a priority survey beyond this direct comparison. One-hue construction has not been embedded into a dense six-hue cover or asserted compatible with other hues' joint saturation. Any global regularity proof must use cross-hue coverage or actual modification/selection, not individual maximality alone. Nor does theorem show circular accumulation necessary in arbitrary nonmaximal disjoint samples.

No full six-color construction or proof of impossibility.
