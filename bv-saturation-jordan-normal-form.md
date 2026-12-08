# Saturating weak BV colorings to rectifiable Jordan-domain partitions

Independently audited research note. This is a global reduction **within** the locally finite-perimeter class: it preserves exact weak avoidance and turns arbitrary indecomposable carriers into simple Jordan domains without increasing local perimeter. It neither takes a general weak measurable coloring to BV nor rules out six colors.

## Statement

Suppose a weak measurable \(k\)-coloring of the Euclidean plane has locally finite perimeter in every color class \(A_i\). There is another such coloring whose color phases, up to null sets, are unions of a countable family of pairwise disjoint bounded open rectifiable Jordan domains. Their interiors cover almost all the plane, each closure has diameter at most 1, and there is no exact same-label unit pair anywhere in their interiors. The domains are exactly the actual indecomposable carriers of the new color phases, up to null sets. For the new phases \(B_i\), the corresponding labelwise perimeter measures satisfy
\[
 |D\mathbf1_{B_i}|\ \le\ |D\mathbf1_{A_i}| \qquad\text{as local measures on the plane for every }i.
\]
Furthermore the full boundary lengths of all the domains meeting a fixed compact window (even by their closures) have finite sum. We do not claim locally finitely many domains, a finite seam graph, smooth arcs, or closed-domain coverage at every exceptional point. Conversely any conull family of such Jordan domains with locally summable lengths and proper labeled interiors defines a weak measurable BV coloring (assign the leftover null set arbitrarily).

We use the [BV signed component decomposition](bv-component-signed-supports.md) for bounded carriers, near/far signs, local additive perimeter, and local summability of diameters. The finite-perimeter tools for saturation itself are classical: [Ambrosio, Caselles, Masnou and Morel, JEMS 3 (2001), Theorem 1, Proposition 3, Proposition 6, Proposition 9 and Theorem 7](https://math.univ-lyon1.fr/homes-www/masnou/fichiers/publications/connected.pdf). In particular they prove that a saturation is indecomposable and has indecomposable complement, and in the plane such a bounded positive-volume set agrees a.e. with the interior of a rectifiable Jordan curve (Theorem 7 and its last proof step, via Proposition 7). The new use is that the Euclidean distance signs survive this hole filling, allowing a simultaneous multicolor global selection.

## 1. Saturation respects both distance signs

Let \(U\) be an original actual carrier, i.e. one of the global indecomposable components of a label. Denote its closed essential support by \(H_U\); it is compact with diameter at most 1, and \(U\) has finite perimeter. Write \(\operatorname{ext}(U)\) for the unique infinite-measure indecomposable component of \(U^c\), and \(S_U=\mathbb R^2\setminus\operatorname{ext}(U)\) for its saturation (equal modulo null sets to \(U\) and all bounded holes of \(U^c\)). All inclusions and decompositions of measurable sets in this argument are up to planar null sets unless they are stated for their closed supports.

The connected open exterior of the compact convex set \(\operatorname{conv} H_U\) is a finite-perimeter indecomposable subset of \(U^c\) of infinite measure. Hence it is contained in \(\operatorname{ext}(U)\) by component maximality. In particular
\[
 H_{S_U}\ \subseteq\ \operatorname{conv}H_U,\qquad
 \operatorname{diam}(H_{S_U})\le1. \tag{1}
\]
Every bounded hole of \(U\) is contained a.e. in that same hull; we need no topological openness or connectedness from the hole itself. For clarity, the convex hull is full dimensional since \(H_U\) has positive area, its exterior is an unbounded connected open set and has finite perimeter because the convex compact boundary has finite length. Connected open finite-perimeter sets, including this exterior, are indecomposable (e.g. any purported perimeter-additive split has separator variation zero on the open set, and is constant on it).

For two original carriers \(U,V\) of the same label, use their uniform sign on \(H_U\times H_V\).
* If near, the weak bound \(|p-q|\le1\) is preserved on \(\operatorname{conv}H_U\times\operatorname{conv}H_V\) by convexity of the norm (take successive convex combinations). Apply (1) to the two saturations.
* If far, fix \(q\in H_V\). The open unit disk \(B(q,1)\) avoids \(H_U\), so it is contained up to null sets in one indecomposable component of \(U^c\), by connectedness, finite perimeter, and maximality. If that component were a hole it would be supported inside \(\operatorname{conv}H_U\) of diameter at most 1, impossible for an open unit disk of diameter 2 even modulo null sets. Thus \(B(q,1)\subseteq\operatorname{ext}(U)\) a.e. and it misses \(H_{S_U}\) as an open disk. This proves \(|p-q|\ge1\) for every \(p\in H_{S_U},q\in H_V\). Now fix any such \(p\) and repeat with \(V\) and \(B(p,1)\), showing \(|p-q|\ge1\) on \(H_{S_U}\times H_{S_V}\).

The saturation's internal comparison is near by (1); it therefore also strictly avoids unit distance among its actual open interior points. More generally any two open interiors whose closed supports satisfy either weak sign cannot have an interior unit pair: a small displacement of one endpoint in its own open interior would violate the weak sign.

## 2. The saturated carriers form one laminar family across all labels

For original distinct carriers \(U,V\), their positive-volume sets are a.e. disjoint, even if their colors differ. By indecomposable maximality \(V\) is contained in one component of \(U^c\). If it lies in a bounded hole \(Y\), that hole is saturated by Proposition 6(i) above, and \(S_V\subseteq Y\) by its monotonicity assertion (iii). Thus \(S_V\subsetneq S_U\); the difference has positive area since \(U\subseteq S_U\) but \(U\cap Y\) is null.

If instead \(V\subseteq\operatorname{ext}(U)\), then \(S_U\) is disjoint a.e. from \(V\). Since \(S_U\) is itself indecomposable, it lies in a single component of \(V^c\). If exterior, \(S_U,S_V\) are disjoint a.e. If it is a hole, it lies in that hole and hence is strictly contained in \(S_V\), with the positive-volume \(V\) in the difference. This proves strict laminarity, using only measurable component inclusion, not a fictitious topological Jordan curve in the original carrier.

Every \(S_U\) is contained in a maximal saturation in this full family. Indeed fix one \(z\in H_U\). If \(S_U\subseteq S_V\) then \(z\in H_{S_V}\) (support inclusion under a.e. inclusion), \(H_V\subseteq H_{S_V}\subseteq\overline B(z,1)\), and
\[
 \operatorname{diam}H_V=\operatorname{diam}(\operatorname{conv}H_V)
 \ge \operatorname{diam}H_{S_V}
 \ge \operatorname{diam}H_U>0 .
\]
Only finitely many \(V\) can meet these constraints by the local diameter summability of the original carriers. This proves existence of maxima even though the plane has infinite total perimeter in general. The maximal saturations are pairwise a.e. disjoint and their union is conull, because it includes each original actual carrier up to null sets. Give each maximal \(S_U\) the original label of \(U\); Section 1 preserves all their same-label signs.

## 3. Perimeter does not increase, and maximal saturations do not merge

The perimeter measure of \(S_U\) is that of \(\operatorname{ext}(U)\), which is one component of \(U^c\). Exact perimeter additivity for the globally finite-perimeter set \(U^c\) gives
\[
 |D\mathbf1_{S_U}|=|D\mathbf1_{\operatorname{ext}(U)}|
 \ \le\ |D\mathbf1_{U^c}|=|D\mathbf1_U|
\]
as measures, not merely total masses. For retained carriers of any fixed original label \(i\), the measures \(|D\mathbf1_U|\) are pairwise mutually singular (their reduced boundaries are disjoint up to \(\mathcal H^1\)-null sets by component decomposition). Their saturations inherit this mutual singularity. Since \(B_i\) is the a.e. disjoint union of its labeled maximal saturations, the sum of their indicators converges in \(L^1_{\rm loc}\), their local variation measures are summable by the original component additivity, and their vector derivatives sum to \(D\mathbf1_{B_i}\). Mutual singularity gives
\[
 |D\mathbf1_{B_i}|=\sum_{U\ {\rm retained,\ label}\ i}|D\mathbf1_{S_U}|
 \ \le\ \sum_{U\ {\rm of\ label}\ i}|D\mathbf1_U|=|D\mathbf1_{A_i}|.
\]
The same additivity holds for any subfamily of the retained components.

By the planar simple-set theorem, replace each maximal \(S_U\) by its bounded open rectifiable Jordan domain \(\Omega_U\) a.e.; \(H_{S_U}=\overline{\Omega_U}\) because the representative is open. Distinct interiors are disjoint outright by a.e. disjointness and openness. Same-label interior unit pairs are excluded by Section 1 and openness. The union is conull, so assigning labels arbitrarily on its planar-null complement preserves weak properness (Fubini and translation invariance at both endpoints). The length of each Jordan boundary equals its perimeter. If the closure of the domain meets a compact \(K\), its entire boundary is in a fixed larger bounded neighborhood of \(K\) by the diameter bound, and exact local measure additivity then gives the claimed summed-length finiteness.

Finally each maximal \(S_U\) remains a true component of its new label, not merely a component proxy. Apply the weak BV carrier decomposition to the new coloring, which is now verified. Every \(S_U\) is indecomposable and bounded and belongs a.e. to one of the new same-label components by maximality in sufficiently large clipping disks. Each new component is therefore the a.e. union of the retained sets assigned to it. If it contained more than one, the exact additivity established for their subfamilies would decompose it into two positive-measure parts with additive perimeter, a contradiction. The converse in the statement follows from perimeter subadditivity on bounded windows and the conull proper interior labeling.

## 4. Consequence and remaining geometric gap

This normal form rules out a purely *enclosed-island* mechanism in a representative one chooses without loss of existence. If a small component is surrounded by another phase's **one actual carrier** in the sense that it lies in a bounded indecomposable component of that carrier's complement, the saturation would swallow it. Such bounded holes are absent in the new partition. The same conclusion holds for positive area of complement enclosed by a bounded smooth Jordan curve consisting of density-one points of the carrier at arclength-a.e. point: cutting its indecomposable complement at that curve would add no perimeter and split it into two positive parts, one containing the exterior of a large disk. The bounded-complement part must therefore have zero area.

This removes the enclosed droplets in the prior local support-mismatch illustration if they are filled by a host genuinely surrounding them. It does not show every double-escaping mismatch is enclosed in this way, nor that an alternative protected cover can always identify the true limiting sign. Small domains adjacent to multiple other Jordan domains, or accumulating at boundaries through open routes outside one fixed host, are still allowed by the normal form. Regular locally finite Jordan tiling results require further assumptions absent here. In particular the local sums of lengths do not imply local finiteness of tiles or a piecewise smooth seam graph. No exclusion of weak BV six-colorings is claimed.


AI-assisted research and independent mathematical cross-checks with GPT‑6.2 Astra; not peer reviewed. The unrestricted Euclidean six-color question remains open.
