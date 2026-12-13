# Transport of the switched angular degree and strict event groups

Assume that no two robust cycle sites at unit distance share two labels. Use a site \(p=0\), its triples \(A,B\), and [the switched torus trace](switched-torus-trace.md), denoting the angular step by \(\kappa=\pi/3\). Let \(H\) have degree \(d\equiv3\bmod6\) from [the switched degree lemma](switched-three-hue-degree.md).

## 1. No event pair repeats at adjacent bearings

For distinct \(i,j\in B\),
\[
                       W_{ij}\cap (W_{ij}+\kappa)=\varnothing .
\]
Suppose instead \(ij\) occurs at \(r=u_t,s=u_{t+\kappa}\). By §2 of the degree lemma both are outside \(Z\), their comparisons in the two labels have a fixed common strict sign somewhere, and these two labels are absent together on opposite short sides at the two positions. Hence the remaining label \(k\) occurs in the horizontal levels on the two absent sides and at the two positions by closedness. By the endpoint property it has an incident event at each. No second edge can be common by the degree lemma; say the extra edges are \(ik\) at \(r\) and \(jk\) at \(s\), after renaming \(i,j\).

Let \(K,L\) be the connected witnesses through \(r,s\) respectively of these extra edges. The common sign of \(i,j\) forces one weak comparison for distances from \(s\) to \(K\) and from \(r\) to \(L\). But (2) of the degree lemma applied to the \(k\) approaches gives precisely the opposite weak comparisons. For example, if \(i,j\) have the near sign then both are absent on the left at \(r\) and right at \(s\). So \(k\) approaches from those two sides, giving the far comparisons. Thus
\[
                           K\subset\Gamma_s,\qquad L\subset\Gamma_r .
\]
Both are nondegenerate, since \(r,s\notin Z\). The only intersection of \(K\) with \(\Gamma_p\) is \(r\), because the other intersection of the two circles is at distance \(\sqrt3\) from \(r\) and \(K\) has diameter at most one. By the low and high witness endpoints of the trace it must go strictly to both radial sides: otherwise \(r\) itself would belong to \(Z\). It therefore contains a through-arc of \(\Gamma_s\) at \(r\); the circles cross transversely and \(K\) is a connected arc of diameter at most one.

Now take any point of \(L\subset\Gamma_r\) sufficiently close to \(s\) but different from it. This point is a unit witness at \(r\) transverse to the through-arc just obtained, and both carry \(k\), contradicting nonstraddling. This proves the claim.

## 2. The literal degree on finite diagrams

The following slightly flexible implementation of the trace will be useful. Use clusters of the closed hues in the whole radius-four disk, instead of components restricted to the narrow annulus, and use the same chart and switch choices as in the trace proof. The necessary facts are unchanged:

* For small \(\epsilon\) no cluster of an \(A\) label meets both \(|x|\le1-\tau\) and \(|x|\ge1+\tau\) inside the annulus, by nonstraddling and compactness. Select a cluster when it meets the former region in the annulus. Every triangle with nonzero boundary circulation there still uses precisely one \(A\) label.
* Only the bearing hull of the part of each cluster **in the annulus** is used for angular steps. Even if that part is disconnected, the diameter bound still gives an arc shorter than \(\pi/2\) containing all its bearings. Winding one follows from small-cell cancellation and inner-boundary interpolation, which need only that arc bound. There is no use here of every angle in this hull being an actual bearing. The connected limits needed for horizontal endpoints are limits of the **whole** cluster closures.
* All marked and spanning contacts and the low and high endpoints in the trace proof still follow using connected groups of carrying triangles **in the annulus**, even though the cluster labels of their edges come from the larger disk.

Triangulate the disk out to the outer annulus boundary, retaining the annular mesh. The corrected circulation \(C\) is the sum of the lifted cell circulations in the inner disk and the selected ones in the annulus. Thus for every nonzero cluster edge there is an inside terminal: a triangle center in \(Z\) carrying that edge in the prescribed clusters, of radius at most \(1+\tau\). The clusters are the same throughout the disk. When keeping nonzero support fixed along the fine-mesh subsequence at fixed \(\epsilon,\tau\), take limits of these finitely many terminals as well. The resulting terminals still lie in the indicated clusters since they lie in the two closed hues.

Take the limiting trace of this implementation. For every sufficiently late finite diagram in its subsequence, each closed integral walk with angular winding \(w\) has literal winding \(dw\). In particular the corrected circulation itself has literal projection \(d\,\partial B\). We justify this assertion to distinguish the degree of one monotone selection from the original, possibly backtracking sum.

Use the real lifted interval \(H(t+\kappa)\) as a reference for the literal values at \(t\). At each good cut angle \(t\) in the dense open set \(E\) of the degree lemma, assign each vertex label \(i\) of \(X(t)\) the unique integer \(f_t(i)\) of its residue with
\[
            y-f_t(i)\in[3m+1,3m+2]\quad
              \text{for all integer }y\in H(t+\kappa),
\]
using the fixed \(m\) of that lemma. Indeed disjointness leaves the correct residue and the consecutive choices of \(y\), if two, have exactly one remaining vertex residue for \(i\). The assignment changes by \(3d\) per angular turn.

Every angle \(t_0\) has a short neighborhood \(J\) in which all sufficiently late finite fibers lie in the fixed forest \(X(t_0)\), by closed convergence of event and level sets. Shrink \(J\) so also \(H(t+\kappa)\subseteq H(t_0+\kappa)\) there, and the same containment in \(X(t_0)\) holds for exact fibers. For any good cuts \(t,t'\) in this interval, any labels from their respective exact fibers in a single component of \(X(t_0)\) have \(f\)-values compatible with lifting the unique tree path between them. Here are details. If \(t_0\) is good, the two entire lists at \(t_0,t_0+\kappa\) are already disjoint, so the claim follows immediately. Otherwise lift the tree path between the two labels and use integer reference values in \(H(t+\kappa),H(t'+\kappa)\). Both paths have length at most two. An inconsistent lifting would give one of the bad increments of [the chamber proof, §3](switched-three-hue-degree.md). Each such pair needs a common vertical edge at the two positions: even a stationary shared label has an incident edge by the endpoint property, while the other path through it uses both incident edges. Section 1 here rules this out. This argument works even on the **same side** of \(t_0\); it needs no angular monotonicity of the tested walk.

Choose a finite circular partition at good angles so that each closed subinterval is in such a \(J\), by compactness and density. For sufficiently late finite diagrams the fibers at the finitely many actual cuts also lie in the exact fibers there. All endpoints of walk pieces at cuts can be taken at label levels, since vertical steps along cuts may be assigned to either neighboring subinterval. Within one subinterval a piece is contained in a single fixed tree component, so its literal increment is the difference of the assigned lifts at its ends. A walk confined there has zero literal winding. Thus on any closed walk the differences telescope to \(3dw\), proving the assertion.

There is no limiting convergence problem for integer coefficients of \(C\). The assertion applies to every walk in a late finite diagram. The corrected circulation gives such a walk sum via the chosen edge bearings and the horizontal intervals between them; the literal steps are exactly its cluster edges with labels projected to \(B\).

## 3. Three strict groups for each pair

For every pair \(ij\) of \(B\), the set \(W_{ij}\) cannot be covered by two arcs of length at most \(\kappa\). By §1 it suffices to treat strictly shorter arcs: each intersection with a closed arc of length \(\kappa\) is compact and cannot include both endpoints.

Orient the literal triangle so \(d>0\), and orient \(ij\) forward; with the first endpoint at residue zero, the function
\[
                        N(h)=\left\lfloor (h+2)/3\right\rfloor
\]
on integer levels counts the net forward crossings of this side relative to height zero. On any interval disjoint from \(W_{ij}\), \(N(h)\) is uniquely determined for the integer vertices \(h\in H(t)\) and locally constant: the fiber path omits the given side and nearby paths lie in that fiber. The increment of \(N\) under one turn is \(d\).

Suppose two short arcs cover \(W_{ij}\). If they overlap, split their union at an overlap point, assigning the two tails to separate intervals, each strictly shorter than \(\kappa\). Allow cut angles *inside* \(W_{ij}\) by choosing a single integer value in \(H(t)\) there and using it on both sides. Choose all cuts generic for (1) of the degree theorem at both shifts; the strict length margins permit small angular adjustments, enlarging the two intervals if necessary. In case of containment use the larger arc alone. Outside the covering intervals \(N\) is constant. Therefore one interval \([a,b]\) has net increment at least two in \(N\), giving increase at least four in the integer heights. The chamber bound gives increases at least three on **both** shifted intervals \([a,b]\pm\kappa\). Both must meet \(W_{ij}\), by the definition of \(N\).

Neither shifted interval can meet the original covering arc of the chosen interval since that arc is strictly shorter than \(\kappa\), even after the small enlargements. Both shifted intervals cannot meet the other arc since their circular distance is at least \(2\kappa-(b-a)>\kappa\). This contradiction proves the assertion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
