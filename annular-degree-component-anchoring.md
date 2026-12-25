# Annular winding and genuine common-support component anchoring for six-colorings

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a conditional geometric/topological bridge, not a solution of planar six-colorability. The main result replaces a part of the regular-map circle/interface counting argument by an actual compact connected-component statement for the closed supports of a dense-open regularization. It applies to smooth one-sided substitute loops and, in particular, to every nondegenerate common triple-support continuum not contained in a unit circle.

## 1. Inputs and precise setup

Suppose \(V_1,\ldots,V_6\) are disjoint open unit-distance independent sets with dense union in the plane, and \(H_i=\overline{V_i}\). An arbitrary proper six-coloring, if it exists, admits this setup and a closure-respecting weak measurable extension whose exact essential supports are these \(H_i\), by the independently audited dense-open and closure-respecting transfer results (circle-richness-dense-open-transfer.md and prescribed-closure-respecting-transfer.md). Write \(a_i\) for its measurable color indicators, defined modulo null sets.

We use two elementary consequences:
* No point of \(V_i\) is at unit distance from a point of \(H_i\): approximate the latter by points of \(V_i\) and translate the former by the same small displacements.
* Every connected subset of \(H_i\) has diameter at most one. Indeed if \(x,y\) in it had distance greater than one, a point of \(V_i\) sufficiently near \(x\) would have distances to \(x,y\) strictly straddling one. Connectedness gives a unit partner in \(H_i\), contradicting the first statement.

If \(C\subset H_i\) is connected, put
\[
W(C)=\{z:\exists x,y\in C,\ |z-x|<1<|z-y|\}.
\]
This set is open and disjoint from \(H_i\), by connectedness and the preceding exclusion. The same holds simultaneously for all hues whose supports contain \(C\). These facts hold also for boundary-only continua.

Fix a triple of hues \(B=\{b,c,a\}\), and an open domain \(D\) disjoint from the other three closed supports. The restricted measurable coloring of \(D\) is weak proper with three hues. We use the following previously independently audited local results (three-hue-rectifiable-complementarity.md, Sections 2–5). At any \(x\in D\) with a visible unit neighbor in \(D\), the local transition graph \(\Gamma_x\) on \(B\) is a forest. For unit pairs \(x,y\in D\), \(\Gamma_x\) and \(\Gamma_y\) have no common edge. Each edge occurrence locus is relatively closed, and an edge \(bc\in\Gamma_x\) implies \(x\in H_b\cap H_c\). For a compact rectifiable loop in the visible portion of \(D\), continuous maps to \(\partial\Delta^2\) are obtained from the disk averages \(p_i^\epsilon\) by threshold projection, avoiding the missing-edge small disks via a common arbitrarily small translation of the loop. These maps exactly separate all unit pairs of points on the original loop.

For completeness the specific strengthened selection features needed here are proved in Section 3 of this manuscript. The earlier forest and same-edge unit-separation proofs use the arc-averaging and transition method of OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), and were already checked. We do not treat an intersection \(H_b\cap H_c\) itself as a proper color class, or assume its unit pairs are forbidden. At exceptional endpoints below, exclusion instead comes from the transition-edge theorem.

## 2. Geometry of a near-unit radial loop

Let \(\gamma(t)=p+R(t)e^{it}\), \(t\in\mathbb R/(2\pi\mathbb Z)\), be a smooth radial Jordan loop with \(R>0\) and \(\|R-1\|_{C^1}\) sufficiently small. Denote its closed bounded interior disk by \(Q\) (the word disk here includes its boundary and denotes the region bounded by \(\gamma\), not necessarily a round disk). Suppose \(\gamma\subset D\).

For sufficiently small absolute C¹ tolerance, each point \(\gamma(t)\) has exactly two unit partners on \(\gamma\), at the forward and backward angular parameters \(T(t)\) and \(T^{-1}(t)\). Here \(T\) denotes an increasing degree-one lift with
\[
0<T(t)-t<a_0<2\pi/3
\]
uniformly, for a constant \(a_0\) chosen strictly between \(\pi/3\) and \(2\pi/3\).

To verify this, set \(G(t,s)=|\gamma(t)-\gamma(s)|^2-1\). For the unit circle, the only zero differences modulo \(2\pi\) are \(s-t=\pm\kappa\), where \(\kappa=\pi/3\), with \(\partial_sG=\pm 2\sin\kappa\) nonzero and \(\partial_tG=-\partial_sG\). Uniform C¹ closeness keeps \(\partial_sG\) of strict fixed sign in sufficiently small neighborhoods of these differences, with opposite endpoint signs of \(G\); outside them the unperturbed nonzero sign is preserved by compactness. There are exactly two roots. The implicit derivative \(-\partial_tG/\partial_sG\) at the forward root stays positive. Symmetry of \(G\) identifies the backward root as the inverse forward map modulo \(2\pi\). Thus this defines an orientation-preserving circle diffeomorphism with the prescribed lift. For \(t<s<t+2\pi\), the distance is strictly less than one exactly on
\[
(t,T(t))\ \cup\ (T^{-1}(t)+2\pi,t+2\pi)
\]
and strictly greater than one between those two intervals. Every point of \(\gamma\) is visible in \(D\).

Let \(\mu\) be any invariant Borel probability for the circle homeomorphism \(T\) (existence follows by a weak subsequential limit of empirical orbit measures on the compact circle). Define
\[
\rho=\frac{1}{2\pi}\int(T(t)-t)\,d\mu(t).
\]
The integrand is periodic, so this is well-defined for our forward lift. We only need \(0<\rho<1/3\) from the above bound, and when available the stronger condition \(\rho<1/6\). No uniqueness of invariant measure or absolute continuity is required. For a round circle of radius \(r>1\) sufficiently close to one, the successor is \(T(t)=t+2\arcsin(1/(2r))\), so \(\rho<1/6\) for every invariant measure.

## 3. Continuous circular projections with refined support control and small nonvertex mass

Fix a compact plane neighborhood \(L\) of \(\gamma\) contained in the visible part of \(D\), with positive margin from its complement. Let \(p_i^\epsilon\) be averages of \(a_i\) over radius-\(\epsilon\) disks. On \(L\) for small \(\epsilon\) they sum to one over \(B\); unit pairs satisfy \(p_i^\epsilon(x)+p_i^\epsilon(y)\le1\), by averaging over the same common translation into the conull proper coloring. Choose a fixed \(0<\alpha<1/4\). The threshold map is
\[
g_i^\epsilon(x)=\frac{(p_i^\epsilon(x)-\alpha)_+}{\sum_{j\in B}(p_j^\epsilon(x)-\alpha)_+}.
\]

At stage \(n\), use the previous missing-edge small-disk construction on a finite cover of \(L\) by balls with radii less than \(1/n\), also sufficiently small for the following uniform edge-separation condition. The compact edge occurrence sets in \(L\) have no pair at distance one within a common edge locus, so their self-pair distances have a uniform positive gap \(\eta\) from one (ignore empty loci); take each ball radius less than \(\eta/4\). As before, for any missing edge in a selected center's transition graph the disk-average products have integral \(o(\epsilon)\) in the appropriate ball. The set where both corresponding averages exceed \(\alpha\) is covered by disks with sum of radii \(o(1)\) for this fixed finite cover. Outside their union, the positive labels of \(g^\epsilon\) form a clique in the forest of every selected ball containing that point. Thus the map lies on the triangular boundary. If two unit points had a common vertex value, both corresponding averages exceed \(1/2\), impossible by the disk inequality. If their values lie in the relative interior of the same edge, the ball-center transition separation with margin \(\eta\) is violated. In particular the map exactly separates unit pairs, and two such pairs cannot both map into the same edge interior. These are the earlier proved estimates, with the ball-radius refinement now made explicit.

Choose translation allowances \(0<\delta_n\downarrow0\) within the margin of \(L\). For each fixed \(n\), the bad translations \(v\in B(0,\delta_n)\) for which \(\gamma+v\) meets any of the small disks have total area \(o(1)\) as \(\epsilon\downarrow0\). Indeed the area of an \(h\)-neighborhood of a fixed rectifiable loop is \(O(h+h^2)\), and sum of disk radii tends to zero. The translated loop remains in \(L\).

We also require that the map is a vertex at a fixed base parameter \(t_0\) and at \(\mu\)-almost all parameters except a proportion tending to zero. This is possible even when \(\mu\) is atomic or singular. For a fixed \(n\), by Fubini over the two-dimensional translation variable and the probability \(\mu\),
\[
\begin{split}
&\int_{B(0,\delta_n)}\int
\sum_{i\in B}|p_i^\epsilon(\gamma(t)+v)-a_i(\gamma(t)+v)|\,d\mu(t)\,dv\\
&\hspace{2cm}\le \sum_{i\in B}\int_L|p_i^\epsilon(x)-a_i(x)|\,dx
\longrightarrow0 .
\end{split}
\]
For each \(t\) the inner translated ball sits in \(L\); the integrals are meaningful also on arbitrary null modifications of the indicators since the translation is absolutely continuous. Where the true hue's average exceeds \(1-\alpha\), the threshold map is a vertex. By Markov's inequality, after shrinking \(\epsilon\) the area of translations with \(\mu\)-nonvertex mass exceeding \(1/n\) is arbitrarily small. The same L¹ estimate over translations at the single designated \(t_0\) ensures vertex value there except on a set of area tending to zero. Choose \(\epsilon_n\downarrow0\) sufficiently small relative to the fixed stage-\(n\) cover and \(\delta_n\) that the union of all these exceptional translation sets has area smaller than \(|B(0,\delta_n)|\). Choose one \(v_n\) outside them.

This gives continuous
\[
f_n(t)=g^{\epsilon_n}(\gamma(t)+v_n)\in\partial\Delta^2
\]
with every exact unit pair separated, \(f_n(t_0)\) a vertex, and \(\mu\{t:f_n(t)\text{ not a vertex}\}\to0\). Also \(v_n\to0\).

The refined cover proves two needed limiting properties. If \(t_n\to t\) and \(f_n(t_n)\) lies in the relative interior of the edge \(bc\), then \(bc\in\Gamma_{\gamma(t)}\). In fact the selected cover center within \(1/n\) of \(\gamma(t_n)+v_n\) has this edge, and the occurrence locus is relatively closed. In particular any such limit point belongs to \(H_b\cap H_c\). Conversely if \(bc\notin\Gamma_{\gamma(t)}\), then for all large \(n\) no midpoint (nor relative interior) of that edge occurs on a fixed sufficiently small angular neighborhood of \(t\), by the closed edge locus and the refined cover. Finally, throughout a fixed sufficiently small angular neighborhood of each \(t\), for all large \(n\) the map lies in the geometric forest \(\Gamma_{\gamma(t)}\) (including all three vertices). Indeed each edge missing at the center is missing in a neighborhood by closedness; apply the finite edge intersection and refined cover. In particular a lift on that neighborhood cannot traverse a full triangular circuit.

## 4. Nonzero winding, with a lower bound

Identify the triangular boundary with \(\mathbb R/(3\mathbb Z)\), assigning vertices the integers in cyclic order. Lift \(f_n\) to \(F_n:\mathbb R\to\mathbb R\), so \(F_n(t+2\pi)=F_n(t)+3d_n\) with integer winding \(d_n\). Exact unit-pair separation on \(\gamma\) implies
\[
\Delta_n(t)=F_n(T(t))-F_n(t)\in(3j_n,3j_n+3)
\]
for some single integer \(j_n\), by continuity and avoidance of multiples of three. In particular \(\Delta_n\) has one strict sign. By changing the target orientation if needed, we may assume it is positive, so \(j_n\ge0\). With this orientation, invariance of \(\mu\) and the decomposition \(F_n(t)=3d_n t/(2\pi)+P_n(t)\), with \(P_n\) periodic, give
\[
\int\Delta_n\,d\mu=3d_n\rho .
\]
Thus \(d_n>0\). For \(\mu\)-all but \(o(1)\) of the parameters, both \(f_n(t)\) and \(f_n(T(t))\) are vertices (invariance and the previous nonvertex estimate). There \(\Delta_n(t)\) is a positive integer, at least one. Consequently \(3d_n\rho\ge1-o(1)\).

Since \(\rho<1/3\) is fixed, for all sufficiently large \(n\) we have \(|d_n|\ge2\) in the original orientation. If \(\rho<1/6\), then similarly \(|d_n|\ge3\). We always use the positive target orientation per map in the sequel. The proof requires no bound on the size of \(d_n\), and the possible change of orientation only reverses crossing signs, not the geometric preimage sets.

## 5. Distinct lift-levels cannot accumulate on the same compact common-pair component

Fix the pair \(b,c\) and its edge midpoint, with a representative coordinate \(m\in\mathbb R\) on the target circle. (If the target orientation is reversed for some \(n\), take the corresponding midpoint coordinate; one may pass to the fixed-orientation subsequence whenever needed.) Define compact sets
\[
K=H_b\cap H_c\cap Q,\qquad
A=K\cap\bigcup_{i\notin\{b,c\}}H_i.
\]
The connected components here are those of the clipped compact set \(K\), not necessarily components of the full planar intersection. Every component has diameter at most one. The set \(A\) consists of actual triple-or-higher closed support points.

A midpoint preimage for \(f_n\) has a lift-level integer \(\ell\) defined by \(F_n(t)=m+3\ell\). As the parameter goes around one full turn, \(\ell\) changes by \(d_n\); hence its residue modulo \(d_n\) is intrinsically defined at each midpoint preimage on the loop. The choice of overall real lift changes all residues by the same constant, which is immaterial.

**Key claim.** If two sequences of midpoint preimages (for the same maps indexed by a subsequence of \(n\)) have different residues modulo \(d_n\), and their plane limit points \(x,y\) lie on the loop, then \(x,y\) cannot belong to the same connected component \(C\) of \(K\).

First, if \(x=y\), use the fixed local transition forest from Section 3. On a small angular interval containing both preimages for large \(n\), the map lies in that forest. Any lift range in one connected component of a proper subgraph of the triangular circuit has length at most two. Thus two preimages of the same edge midpoint on it have the same real level (and hence residue). This is a contradiction.

Otherwise \(x,y\in C\) have distance at most one. Their angular representatives can be ordered, possibly swapping the two, as \(t_1<t_2<t_1+a_0\) or with endpoint equality, since the unit threshold corresponds to the forward/backward successor near \(\kappa\). More precisely choose the shorter angular order of the two, so \(t_2\le T(t_1)\) and \(t_2-t_1<a_0\), as follows directly from the sign description of distances in Section 2 and the bound on the forward and backward increments. Equality \(t_2=T(t_1)\) is impossible: both limiting points have transition edge \(bc\) by Section 3, while the same-edge unit theorem forbids this at unit distance. Thus \(t_2<T(t_1)\). Allowing copies of the parameters modulo \(2\pi\) changes lift integers only by multiples of \(d_n\).

For every parameter \(s\in(T(t_1),T(t_2))\), distances from \(\gamma(s)\) to \(x,y\) strictly straddle one. Indeed \(s>T(t_1)\), and \(s<T(t_2)<t_2+a_0<t_1+2a_0<t_1+2\pi-a_0<T^{-1}(t_1)+2\pi\), so its distance to \(x\) is greater than one. Also \(t_2<T(t_1)<s<T(t_2)\), so its distance to \(y\) is less than one. These strict inequalities use \(3a_0<2\pi\). By connectedness \(C\) has a unit point for every such \(\gamma(s)\), so the open straddling set \(W(C)\) contains this entire shifted open angular arc. Since \(C\subset H_b\cap H_c\), \(W(C)\cap(H_b\cup H_c)=\varnothing\).

It follows that for all sufficiently large \(n\), on a compact inner subarc the map \(f_n\) has no midpoint \(bc\) (indeed all disk averages of \(b,c\) are zero there, by the positive distance margin to their supports). Near the two endpoints \(T(t_1),T(t_2)\), their transition graphs lack \(bc\) by the same-edge unit theorem at each limiting endpoint and its original unit neighbor. The refined projection property of Section 3 therefore excludes the midpoint on fixed neighborhoods of both shifted endpoints for all sufficiently large \(n\). Taking the compact middle remainder gives exclusion along the entire shifted arc, and on a slightly extended angular interval covering the perturbed endpoints \(T(t_{1,n}), T(t_{2,n})\).

On this connected shifted interval \(F_n\) stays between two consecutive midpoint levels \(m+3k\) and \(m+3(k+1)\). At each original midpoint preimage \(F_n(t_{i,n})=m+3\ell_i\), Section 4 puts its forward lift in the interval
\[
(m+3(\ell_i+j_n),\,m+3(\ell_i+j_n+1)).
\]
The two forward levels thus belong to the same such interval only if \(\ell_1=\ell_2\). This contradicts distinct residues. This proves the key claim, with both exceptional endpoints dealt with by transition separation rather than any regularity or generic angular-support assumption.

## 6. Compact topology and isolating all possible connecting components

We show that if fewer than \(h\) connected components of \(K\) meet both \(A\) and \(\gamma\), where \(h=2\) or \(3\) is the lower bound from Section 4, then for all sufficiently large \(n\) at most that many distinct lift-residues can have nonzero signed crossing counts among anchored blocks.

Use the standard elementary compact-space fact that connected components of a compact metric space equal its quasi-components (intersections of clopen neighborhoods). One proof: if a quasi-component had a separation into two disjoint compact nonempty sets, disjoint open neighborhoods of them and finitely many clopen complements covering the remaining compact set would yield a clopen neighborhood of the original point inside just one side, a contradiction. In particular any open neighborhood of a component in \(K\) contains a clopen neighborhood of that component, by taking finite intersections of clopen neighborhoods excluding the compact complement. The clopen subsets of a compact metric space form a countable family: each clopen is compact open, hence a finite union of sets from a fixed countable base.

Suppose there are \(s<h\) actual connecting components \(C_1,\ldots,C_s\). For each choose a decreasing sequence of clopen neighborhoods in \(K\) containing it, shrinking to that component, with corresponding shrinking ambient open neighborhoods whose limit points lie in the component. These can be pairwise disjoint for different \(C_i\), by compact separation. The key claim implies that for each \(i\) some one of these ambient neighborhoods contains midpoint preimages of at most one distinct residue for all sufficiently large \(n\). Otherwise choose increasingly small neighborhoods with conflicts for increasing \(n\), extract plane limit points in \(C_i\), contradict the key claim. Choose and fix those disjoint clopen component neighborhoods \(U_i\) and ambient neighborhoods. We call these the anchored blocks (the argument only uses that they are a possible location of anchors). Each has the one-residue property.

The remaining compact clopen subspace \(K'=K\setminus\bigcup U_i\) has no component meeting both \(A\) and the loop, since its components are exactly the original components remaining in it. For each \(x\in K'\cap\gamma\), its component misses the compact set \(A\cap K'\). The quasi-component fact gives a clopen neighborhood of \(x\) in \(K'\) disjoint from that compact set. Finitely many cover the compact \(K'\cap\gamma\). Their union \(P\) is clopen in \(K\), contains the remaining boundary support, and is disjoint from \(A\).

We now partition \(P\) into finitely many clopen blocks, each with the one-residue property in a corresponding ambient neighborhood for all sufficiently large \(n\). Enumerate its clopen sets and at step \(j\) partition by membership of the first \(j\), discarding empty parts. These finite partitions refine and distinguish any two distinct components. Choose disjoint ambient neighborhoods of the compact blocks at each step within distance \(1/j\) of their blocks. They may be chosen inside previous ambient neighborhoods, and disjoint from the fixed anchored neighborhoods. If no step eventually had the one-residue property for all its blocks, select an increasing sequence of \(n\), one for each increasing step, with two midpoint preimages of distinct residues in one such neighborhood. Passing to limit points \(x,y\in P\), they must belong to the same block of every fixed earlier partition, by positive separation of those finitely many compact blocks and refinement. Thus they belong to the same component, contrary to Section 5. Some finite partition works. Its blocks, called unanchored blocks, are all disjoint from \(A\).

The anchored and unanchored blocks now form a finite pairwise disjoint family of compact subsets of \(K\), covering \(K\cap\gamma\), with disjoint ambient neighborhoods and the asserted one-residue property for all large \(n\). Any midpoint preimage lies in their ambient neighborhoods for large \(n\): otherwise a subsequential limit would be on \(\gamma\) in \(H_b\cap H_c=K\) by Section 3, but outside their open cover. Neighborhoods may be shrunk around their entire compact blocks without losing the one-residue property, and this last coverage still holds eventually.

This construction does NOT assert local finiteness of actual components, does not replace isolated triple points by connected sets, and does not confuse different clipped components with globally disconnected color regions.

## 7. Signed crossing counts and excision of an unanchored block

For a continuous lifted circle map \(F_n\), on an angular interval \([u,v]\) whose endpoints are not midpoint preimages, the signed crossing index at the real midpoint level \(m+3\ell\) is simply
\[
I_\ell([u,v])=\mathbf1_{\{F_n(v)>m+3\ell\}}-\mathbf1_{\{F_n(u)>m+3\ell\}}.
\]
It vanishes if the interval contains no preimage of that level. This definition does not assume any finite or regular zero crossings, and is additive on subdivisions with non-midpoint endpoints. For a residue \(r\pmod{d_n}\), sum over all integers \(\ell\equiv r\pmod{d_n}\). Only finitely many terms can be nonzero on a compact parameter interval. Over a full turn starting at the designated non-midpoint \(t_0\), this sum is exactly \(+1\) for every residue: the lift increases by \(3d_n\) at the two endpoints, and the open interval between their values contains exactly one level of each residue class.

Let \(U\) be one of the unanchored compact clopen blocks, disjoint from \(A\). Because \(U\subset K\) and \(A=K\cap\bigcup_{i\ne b,c}H_i\), it has positive distance from all the other closed supports (ignore empty supports). It also has positive distance from \(K\setminus U\), if nonempty. Select an open planar neighborhood \(N\) of \(U\), whose closure is contained in its fixed ambient one-residue neighborhood, disjoint from the other supports and from \(K\setminus U\), and such that \(\partial N\cap Q\) avoids \(K\). This can be made a finite grid neighborhood: take union of sufficiently small closed rectangles with \(U\) in its interior and contained with margin in the required open neighborhood, and use the interior of their union. Choose generic vertical and horizontal grid lines transverse to the smooth loop, avoiding grid vertices on it. Each grid line then meets the loop finitely (regular preimages on a compact smooth parameter circle are discrete and finite). Such choices are possible by the elementary one-dimensional Sard theorem for smooth functions and finite generic shifts, with small mesh preserving all required margins. Thus \(N\cap\gamma\) is a finite union of angular intervals, possibly empty; if it were the entire loop, its closure would use only two hues, already incompatible with the three-hue degree lower bound and exact unit pairing. The argument below can equivalently sum over the clipped grid cells, so possible grid-corner contacts between cells cause no issue.

On a neighborhood of \(\overline N\cap Q\), only the two hues \(b,c\) occur, and for all sufficiently large \(n\) the shifted disk averages there sum to one for these two. Define the scalar continuous function
\[
h_n(z)=p_b^{\epsilon_n}(z+v_n)-p_c^{\epsilon_n}(z+v_n).
\]
On compact \(\partial N\cap Q\) this scalar is nonzero for large \(n\): the boundary avoids \(K\) and is in the two-hue neighborhood, so at each point at least one of \(H_b,H_c\) is absent in a neighborhood. A finite compact cover gives a uniform margin under the small disk averages and translations; there \(h_n=\pm1\). The same holds at the endpoints of the angular intervals \(N\cap\gamma\). In those intervals \(f_n\) lies on the closed edge \(bc\), with midpoint exactly when \(h_n=0\), since both averages are \(1/2\) at zeros and \(\alpha<1/4\). On each connected interval a real lift in that edge has range of length one, and its signed midpoint crossing index equals one fixed sign (depending only on edge orientation) times
\[
\tfrac12\big(\operatorname{sgn} h_n(\gamma(v))-\operatorname{sgn} h_n(\gamma(u))\big).
\]

The sum of these half-sign differences over all oriented boundary arcs \(N\cap\gamma\) is zero. Traverse the boundary of \(N\cap Q\) with interior on the left; every arc lying on \(\gamma\) is in its same positive orientation, and every remaining boundary segment lies on \(\partial N\cap Q\), where the sign is constant along it. Telescoping the sign differences around each finite boundary chain gives zero. To avoid any assumptions about boundary components of a grid union, one can instead sum the same telescoping identity for each clipped elementary grid cell: its boundary, after finitely many transverse intersections with the smooth loop, is a finite union of oriented piecewise-smooth boundary chains. (The disk is a Jordan domain, and the finite transverse cuts and absence of grid vertices on the loop give the ordinary finite planar subdivision.) Internal grid segments cancel with their oppositely oriented neighbors. Define \(\operatorname{sgn}0=0\) on internal endpoints if necessary; the algebraic cancellation is unaffected. External segments have no sign changes, yielding the asserted sum. This is an elementary scalar excision identity, with no assumption on the zero set of \(h_n\) in the interior.

All midpoint preimages in these angular intervals have the same single residue, if any, by the ambient one-residue property of the block \(U\). The preceding net crossing index zero therefore holds in that residue and trivially in all others, even if different arcs use different integer lifts of that same residue. Thus an unanchored block contributes zero to every residue.

For the finitely many anchored blocks choose sufficiently small open neighborhoods with loop intersection a finite union of intervals, disjoint from the chosen unanchored neighborhoods and with endpoints outside all midpoint preimages for large \(n\). One way is the same finite grid neighborhood within the ambient neighborhood, with boundary in \(Q\) avoiding \(K\); midpoint accumulation only on \(K\) guarantees eventual endpoint avoidance. Every block remains contained in its neighborhood. Their complement on \(\gamma\) has no midpoint preimages eventually. Subdividing the angular circle at the interval endpoints (and the non-midpoint base point as needed), the global crossing indices therefore sum the block contributions. Each anchored block can contribute only in one residue; unanchored blocks contribute in none. But the full-turn index is \(+1\) in each of \(d_n\ge h\) distinct residues. With \(s<h\) anchored blocks this is impossible.

**Component anchoring theorem.** In the setup of Sections 1–2, for every pair \(b,c\) of the three hues of the open region containing \(\gamma\), at least two distinct connected components of \(H_b\cap H_c\cap Q\) meet both \(\gamma\) and a third-or-higher-hue closed-support point in the interior of \(Q\) or on its boundary. If the successor admits an invariant probability with \(\rho<1/6\), at least three distinct components do. The proof in fact gives at least one such component per required winding residue, but the unconditional uniform conclusions here are two and three. A linking component is nondegenerate unless a boundary triple point itself is the only intersection; the theorem as stated does not rule out such singleton components. If the loop lies in a region with no common triple point of the three allowed hues on it, then every anchor is strictly inside \(Q\) and every linking component is nondegenerate. This last qualification is important: Section 5 ruled out distinct residues on one singleton by the transition forest, but does not itself exclude an isolated third-hue intersection at a boundary midpoint. No triple-star existence is concluded solely from one anchor.

## 8. A genuine one-sided radial deformation with mean successor step less than sixty degrees

The previous theorem applies to one-sided loop neighborhoods, not just full round annuli. Here is a sufficient geometric condition for the stronger three-component conclusion.

Suppose an open three-hue region \(D\) has, at every direction of the unit circle about \(p\), an open angular patch and a strictly positive one-sided radial strip abutting the unit circle, either \(1<r<1+h\) or \(1-h<r<1\). Assume the patches come with strict straddling witnesses so that wherever both radial signs are available from active patches, the exact circle point itself belongs to \(D\). This holds if each patch's side is supplied by two fixed points of a connected common-exclusion set: at radius one one of them has a fixed strict sign and the point \(p\) has distance one; opposite signs of such witnesses give a strict straddle at radius one. For triangle edge witnesses, two distinct edge continua of the same sign suffice to exclude all three source hues; if two opposite majority signs coexist at a direction, each of the three source hues is excluded at radius one: among the two edge pairs for either side, a hull edge belonging to both gives a strict straddle for its two labels, but care is needed for the remaining label. In that case one must require the exact circle point to be in the three-hue open region, as in the independently audited cut-free loop construction (or choose patches under its hypotheses). The application to a SINGLE shared triple continuum below satisfies the condition directly with no such issue.

Assume also there is an open angular interval of length strictly greater than \(\kappa=\pi/3\) on which outward strips are available with positive widths locally. Choose a finite subcover of the circle with assigned signs \(s_j\in\{-1,+1\}\) and radial widths \(h_j>0\), and a smooth nonnegative partition of unity subordinate to it. Let \(f_0(t)=\sum_js_j\psi_j(t)\). Choose a smooth nonnegative bump \(b(t)\) supported compactly inside the extra outward interval, bounded below by \(b_0>0\) on a closed inner subinterval of length greater than \(\kappa\). Every six-orbit \(t+j\kappa\) hits this inner interval (six equally spaced points leave gaps exactly \(\kappa\)). Choose \(M>6/b_0\) and put
\[
f(t)=f_0(t)+M b(t).
\]
Since \(|f_0|\le1\), we have \(\sum_{j=0}^5 f(t+j\kappa)>0\) uniformly. On the support of \(b\), outward strip widths are bounded positively on that compact support by finitely many witness patches. If \(f(t)>0\), an active outward patch exists (the bump patch or a positive member of \(f_0\)); if \(f(t)<0\), an active inward member of \(f_0\) exists. If \(f(t)=0\) with \(b(t)>0\), \(f_0(t)<0\) gives an inward patch and the bump gives an outward patch, and the condition on both signs gives the exact circle point in \(D\). If \(f(t)=b(t)=0\), both signs are active in the partition. Taking \(\epsilon>0\) small relative to all the fixed positive widths and \(\|f\|_\infty\), this proves
\[
\gamma_\epsilon(t)=p+(1+\epsilon f(t))e^{it}\in D
\]
at all directions. It is smooth and C¹-close to the unit circle.

For this fixed smooth \(f\), the forward unit partner satisfies uniformly
\[
T_\epsilon(t)=t+\kappa-\frac{\epsilon}{\sqrt3}\big(f(t)+f(t+\kappa)\big)+O(\epsilon^2).
\]
Indeed expanding the squared distance at angular step \(\tau\) gives
\[
2-2\cos\tau+2\epsilon(1-\cos\tau)(f(t)+f(t+\tau))+O(\epsilon^2);
\]
the derivative in \(\tau\) at \(\epsilon=0,\tau=\kappa\) is \(\sqrt3\), and \(2(1-\cos\kappa)=1\). The uniform implicit expansion follows on the compact parameter circle, with smooth \(f\). Iterating six times, using \(T_\epsilon^j(t)=t+j\kappa+O(\epsilon)\) for fixed \(j\), yields
\[
T_\epsilon^6(t)=t+2\pi-\frac{2\epsilon}{\sqrt3}\sum_{j=0}^5 f(t+j\kappa)+O(\epsilon^2)<t+2\pi
\]
uniformly for all sufficiently small positive \(\epsilon\). For any invariant probability \(\mu\), the mean of the six-step angular displacement is six times the mean of the one-step displacement (sum the periodic one-step displacement along the iterates and use invariance). Hence \(\rho<1/6\). All the component anchoring conclusions with \(h=3\) therefore hold on this one-sided substitute loop.

**Application to actual common triple continua.** Let \(A_0\) be a triple of hues and \(C\subset\bigcap_{i\in A_0}H_i\) any nondegenerate connected set not contained in any unit circle; fix \(p\in C\). Its diameter is at most one. Set \(B=[6]\setminus A_0\) and \(D=W(C)\), an open region disjoint from the three source supports. For every direction \(u\), not all of \(C\) lies on the unit circle centered at \(p+u\), so choose \(c\in C\) with \(|p+u-c|\ne1\). Its strict sign is preserved on a patch and gives the opposite radial side of \(W(C)\) using \(p\) itself as the other point. When both signs are active their strict witnesses straddle radius one, so the exact circle point is in \(W(C)\). To obtain the extra outward interval, choose any \(c\ne p\) in \(C\), put \(d=|c-p|\in(0,1]\), and measure angles from \(c-p\). The condition \(|p+e^{it}-c|<1\) holds whenever \(\cos t>d/2\), an angular interval of width \(2\arccos(d/2)\ge2\pi/3>\pi/3\). These strict inside witnesses give outward radial strips across that interval. Thus the preceding construction applies, yielding arbitrarily close smooth one-sided loops about every \(p\in C\) with the stronger winding bound. For EACH pair of the complementary hues, at least three distinct connected components of its common closed support clipped to the bounded radial disk meet both the loop and an actual triple-or-higher closed support point in the disk. No locally finite interfaces are assumed.

The same deformation applies to any cut-free triangle-witness annulus satisfying the explicit two-sign gluing condition and having an outward interval of width \(>\pi/3\). For instance where two edge-exclusion continua have limiting rays with mutual angle \(<2\pi/3\), their positive scalar-product half-circle overlap has length \(>\pi/3\), giving strict outward strips for the union of their three labels on a slightly smaller interval, by choosing sufficiently near points along the rays. This outward condition alone does not prove gluing on the rest of the circle. No claim is made for balanced 120-degree ray arrangements or arbitrary true cuts. The two-component anchoring theorem still holds for any actual smooth substitute loop already established by other means.

## 9. Scope, literature, and remaining obstacle

Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958, Section 7 and Appendix Propositions 18–19, Lemma 4, uses cyclic circle pseudo-color transitions and regular bichromatic boundary arcs to find many trichromatic points. The present winding and compact-excision argument is a different replacement for part of that step, without finite transitions, regular interfaces, or counting vertex degrees. Their full regular-map proof is not invoked. The local circular projection and edge separation derive from the earlier independently proved three-hue transfer, adapting OpenAI's transition and missing-edge arguments; these dependencies are essential. Standard compact continuum and Jordan subdivision facts are used explicitly.

The new conclusion is about distinct compact connected components of actual shared support intersections clipped to the disk, each meeting a third-or-higher support. It does NOT imply all the resulting anchor points are distinct across different complementary pairs, that their hues are prescribed outside the common pair, that every anchor is a genuine three-edge star, or that their same-triple distances lie in the forbidden range \((1,2)\). Some anchors can lie on the loop itself or have singleton clipped component unless separately excluded. In a hypothetical coloring the actual shared triple continuum used in the application may not exist at all; isolated triple junctions remain a major possibility. Thus the result establishes a substantial topological bridge but not the global six-color contradiction. Completing the step from these anchored components to enough genuine separated triangle witnesses (or handling circular/common-triple-free topology) is still open.

**Section 8 gluing clarification.** For the closure-respecting setup, if overlapping angular patches give B-only open strips on BOTH radial sides of the exact circle, then the exact circle is in the B-only open region as well: the union of the two strips is a punctured angular neighborhood of that point, and no excluded open hue V_i can occur on the remaining one-dimensional arc alone. Hence that full open neighborhood misses V_i, and the circle point is outside H_i=closure V_i. This suffices for the usual cut-free triangle-witness gluing when both majority-side pair exclusions occur on an open angular overlap. The earlier caveat is unnecessary in this closure-respecting case.
