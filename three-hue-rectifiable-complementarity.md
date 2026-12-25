# Three-hue open domains: transition separation and a rectifiable complementary-path theorem
This is a local theorem for weak measurable colorings, without map regularity. It does not solve the planar six-color problem. 

## 1. Statement and scope

Let \(D\subset\mathbb R^2\) be open with a weak proper measurable three-coloring: there are measurable color classes \(A_1,A_2,A_3\) partitioning \(D\) up to null sets, and a conull subset \(T\subset D\) on which the restrictions of the classes A_i give a proper unit-distance coloring (equivalently, one may assume zero local monochromatic incidence and take density-one cores). Define
\[
U=\{x\in D:\exists e\in S^1,\ x+e\in D\}.
\]
This is open. In particular any point on a path equipped with a unit-distance partner path in \(D\) belongs to \(U\).

**Theorem.** For any finite union \(C\) of rectifiable paths in \(U\), and any finite designated subset \(P\subset C\), there is a continuous map
\[
f:C\longrightarrow \partial\Delta^2
\]
into the boundary of the three-label simplex such that

* every exact unit-distance pair of points in \(C\) has distinct images;
* every designated point in \(P\) maps to a simplex vertex.

The map is constructed from disk averages after one common arbitrarily small translation of \(C\), with the translation then pulled back. It need not give a continuous proper three-coloring by discrete labels; the target is a continuous circle. It is not a claim for arbitrary nonrectifiable compact sets or for the entire open domain simultaneously.

The resulting index obstruction from Sokolov–Voronov applies to arbitrary weak measurable three-colorings of open sets: if continuous rectifiable paths with endpoints at unit distance are joined in sequence by continuous exact unit-edge correspondences, their lifted circular indices must have the same sign. In particular three paths from a common point \(p\) to points \(q_1,q_2,q_3\) at unit distance from \(p\) cannot be pairwise complementary with opposing orientations.

We also prove that the open locus of vertices of equilateral unit triangles lying entirely in \(D\) is locally monochromatic almost everywhere; every connected component of this locus is monochromatic and contains no unit-distance pair.

### Prior work and contribution

OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), transition and interface sections:
https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026
Source files:
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex
https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/interfaces.tex

We use their transition graph, the circle-averaging avoiding-trace argument, and the disk-average missing-edge small-overlap method, restating and proving the needed local forms. The substantive point here is that restricting visibility to open three-hue domains forces both absence of transition triangles and absence of a common transition edge at any unit pair. Together with a common translation avoiding the small disks, this yields an exactly unit-pair-separating continuous circle map on a prescribed finite rectifiable path family.

G. Sokolov and V. Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958, https://arxiv.org/pdf/2502.01958; Discrete Mathematics 349 (2026), 115321, DOI 10.1016/j.disc.2026.115321. Section 6.1, Proposition 12 and Corollary 4 give the complementary-curve index method in the map-type setting. Section 6.2, Lemma 3 applies it to same-multicolor trichromatic points in that setting. Our result transfers the path-level index mechanism beyond map-type colorings, when the specified paths lie in a three-hue open domain. We independently establish one exact concrete arc configuration; we do not invoke their general near-circle path construction or assert its hypotheses for arbitrary weak colorings. Initial literature search on local three-color domains and complementary curves found these direct precedents, not this rectifiable approximation result. This is not a conclusive priority claim. The phrase circular map here is topological and does not mean a circular chromatic number bound.

## 2. Local avoiding samples, with partially visible arcs

Write \(a_i=1_{A_i}\), extended by zero off \(D\). For \(x\in D\), define its transition graph \(\Gamma_x\) on labels \(\{1,2,3\}\) exactly as in OpenAI: \(ij\) is an edge if for each sufficiently small ball \(B\) centered at \(x\),
\[
\limsup_{h\to0,h\ne0}D_{ij}(B,h)/|h|>0,\quad
D_{ij}(B,h)=|\{v\in B:\{c(v),c(v+h)\}=\{i,j\}\}|.
\]
Use sufficiently small shifts so both endpoints belong to \(D\). Null values can be assigned arbitrarily. The edge locus \(\{x\in D:ij\in\Gamma_x\}\) is relatively closed: a ball around a limit point contains a smaller ball around a sequence point, and the transition count is monotone in the root ball.

Suppose \(ij\in\Gamma_x\), let \(k\) be the remaining hue, and let \(J\) be an open unit-direction arc whose closure satisfies \(x+\overline J\subset D\). There exist roots \(v_n\to x\) for which the exact circle sample on \(J\) has \(k\)-mass tending to \(\sigma(J)\). The roots may be chosen simultaneously for finitely many such arcs.

Proof: Choose a sequence of sufficiently small root balls \(B_n\) shrinking to \(x\). For each fixed ball \(B\) of this kind, for small \(h\), \(B+J\) and \(B+h+J\) are inside \(D\). Define \(S_Jg(v)=\int_Jg(v+e)\,d\sigma(e)\) where \(\sigma\) is normalized angular measure. For one bounded root ball, fixed compactly supported cutoff of \(a_s\), and all small \(h\),
\[
\|S_J(a_s-a_s(\cdot+h))\|_{L^2(B)}=o(\sqrt{|h|}).
\]
Indeed the Fourier multiplier of arc measure is \(O((1+|\xi|)^{-1/2})\). For large frequency \(r\), rotate coordinates and integrate \(e^{ir\cos t}\) over the arc interval. Removing \(|\sin t|\le r^{-1/2}\) costs \(O(r^{-1/2})\); integration by parts on the remaining finitely many subintervals gives endpoint terms \(O(r^{-1/2})\) and integral of \(|\cos t|/(r\sin^2t)\) of the same order. Arc endpoints cause only additional boundedly many boundary terms. Plancherel's multiplier for the squared translation difference divided by \(|h|\) is bounded by a constant times
\[
(1+|\xi|)^{-1}\min(|h|^2|\xi|^2,4)/|h|.
\]
This is uniformly bounded, by splitting at \(|\xi|=1/|h|\), and converges pointwise to zero. Dominated convergence proves the estimate.

For a fixed \(h\), almost every root \(v\in B\) has \(v,v+h\in T\) and almost every directions on the specified arcs has \(v+e,v+h+e\in T\) (Fubini over root translations). At a transition \(i\leftrightarrow j\), the circle at one endpoint excludes its own hue, as does the other circle at the other endpoint. Hence the \(i,j\)-mass of the first circle on \(J\) is bounded by
\[
|S_J(a_i-a_i(\cdot+h))(v)|+|S_J(a_j-a_j(\cdot+h))(v)|.
\]
On a sequence of shifts with transition volume at least \(c_B|h|\), Cauchy–Schwarz bounds the average of this expression over the transition roots by \(o(\sqrt{|h|})/\sqrt{c_B|h|}=o(1)\). On finitely many arcs sum the bounds. For each \(B_n\), choose one sufficiently small shift and then a good typical root with total \(i,j\) arc mass less than \(1/n\). Constants \(c_{B_n}\) need not be uniform. As the arcs lie inside \(D\) for these samples, the remaining hue \(k\) has mass tending to full arc measure. This proves the assertion. It uses no constraints outside \(D\).

## 3. Open sum exclusion

Suppose roots \(v_n\to x\) as above have \(k\)-mass tending to full measure on an open arc \(J\), with samples typical almost everywhere. Then \(A_k\) is null on the open set
\[
\mathcal O(x,J)=D\cap\{x+a+b:a\in J,\ b\in S^1,\ a,b\text{ nonparallel}\}.
\]
"Nonparallel" excludes both equality and antipodality.

For any \((a_0,b_0)\) with \(a_0\in J\) nonparallel to \(b_0\) and \(x+a_0+b_0\in D\), take small arcs \(I\subset J\) about \(a_0\), \(I'\subset S^1\) about \(b_0\) whose closures have nonparallel directions, whose sum image plus \(x\) stays inside \(D\), and on which the angular sum map is a diffeomorphism with Jacobian bounded above and away from zero. The same sum image plus \(v_n\) lies in \(D\) for all large \(n\). For a.e. pair \((a,b)\in I\times I'\), both \(v_n+a\in T\) (choice of root) and \(v_n+a+b\in T\) (change of variables in the sum map); if the first point has hue \(k\), the second cannot. Thus the integral of \(a_k(v_n+a+b)\) over \(I\times I'\) tends to zero. By the Jacobian bound and local \(L^1\) continuity under translations, the same integral at \(x\) is zero. Hence \(A_k\) is null in this open sum image. Taking the union gives the result (use a countable subcover of the open images). It follows that every point in this set has an open neighborhood in \(D\) where hue \(k\) is null. No arbitrary circle trace representative or density passage at a single prescribed point is needed.

## 4. Two local transition restrictions

**Forest lemma.** For every \(x\in U\), \(\Gamma_x\) is a forest. Indeed choose \(a_0\) with \(x+a_0\in D\) and an arc \(J\ni a_0\) as in Section 2. If all three edges occur in \(\Gamma_x\), each of the three remaining hues has its own sequence of avoiding samples, with full mass on the same arc \(J\). Section 3 excludes all three hues on the common open sum image inside \(D\). It is nonempty: choose \(b_0\) very near \(-a_0\), but not parallel to \(a_0\), so \(x+a_0+b_0\) lies near \(x\) inside \(D\). This contradicts the partition.

**Same-edge unit separation lemma.** If \(p,q\in D\), \(|p-q|=1\), then \(\Gamma_p\) and \(\Gamma_q\) have no common edge. Suppose both contain \(ij\), and let \(u=q-p\). Choose small visible arcs \(J_q\ni -u\) at center \(q\), \(J_p\ni u\) at center \(p\). The avoiding sequence at \(q\) and Section 3 imply \(A_k\) null on \(\mathcal O(q,J_q)\). Every point \(p+e=q-u+e\), for \(e\in J_p\) not parallel to \(u\), belongs to this open exclusion set. Choose a closed positive-length subarc \(I\subset J_p\) avoiding the exceptional parallel directions. Its translate \(p+I\) is compactly contained in the open exclusion set. Thus all sufficiently nearby root circles sample it in a region where hue \(k\) is null. More precisely, the roots for \(p\)'s avoiding sequence can be required to have a.e. sample outside that null subset by Fubini over roots, just as for \(T\). The \(k\)-mass on \(I\) is then zero, contradicting the full-mass conclusion of Section 2 on \(J_p\). Here the auxiliary exclusion set from \(q\) is fixed before choosing \(p\)'s roots.

**Equilateral corollary.** Let \(p\) be a vertex of an equilateral side-one triangle \(p,q,r\subset D\). If any \(ij\in\Gamma_p\), choose two small visible arcs \(J,J'\) about \(q-p,r-p\) with \(J'=R J\), where \(R\) rotates by the signed angle \(\pi/3\). One common avoiding sequence at \(p\) has the third hue \(k\) on an asymptotically full measure of each arc. For each root its angular pairs \((e,Re)\) represent exact unit edges, with both points in \(T\) for a.e. \(e\), so the two samples cannot both be \(k\). This contradicts their masses. Hence \(\Gamma_p\) has no edges.

Absence of all edges gives one sufficiently small ball \(B\) around \(p\) with \(D_{ij}(B,h)=o(|h|)\) for all pairs \(ij\), by taking a smaller ball than each of the finitely many witness balls for missing edges. Consequently \(\int_B|a_i(v+h)-a_i(v)|\,dv=o(|h|)\) for each \(i\). Testing the two coordinate difference quotients against a smooth test function compactly supported in \(B\) shows that both distributional derivatives of \(a_i\) vanish there. By mollification on nested smaller balls, \(a_i\) is constant a.e. on \(B\). Exactly one hue has constant one. The equilateral-vertex locus is open (translate the whole triangle by a small vector), and on each connected component the locally unique hue is constant. It is a.e. monochromatic, by countably many local balls. Such a component contains no unit pair: a small common translation of a hypothetical pair into the conull monochromatic typical subset would contradict properness.

## 5. Continuous projection on finite rectifiable path families

Let \(C\) be as in the theorem, necessarily compact because paths have compact parameter intervals. For any sufficiently small \(\delta>0\), put \(K=C+\overline{B(0,\delta)}\subset U\), compact. All sufficiently small disk averages at this compact set use only \(D\). For each \(ij\), the edge-occurrence set \(L_{ij}=\{z\in K:ij\in\Gamma_z\}\) is compact, and the same-edge unit separation lemma implies that its set of self-pair distances avoids one. Thus some \(\eta>0\) satisfies
\[
|\,|z-w|-1\,|\ge\eta
\quad\text{for all }z,w\in L_{ij},\quad\text{all }ij.
\]
Ignore empty loci in taking the finite minimum; when all are empty choose any positive \(\eta\).

For small \(\epsilon>0\), let \(p_i^\epsilon(z)\) be the average of \(a_i\) in the radius-\(\epsilon\) disk about \(z\). These are continuous, with Lipschitz bound \(O(1/\epsilon)\) by the symmetric-difference area of disks. They sum to one near \(K\). If \(z,w\in K\) are at unit distance, then
\[
p_i^\epsilon(z)+p_i^\epsilon(w)\le 1,
\]
by averaging over the same translation into \(T\); there are no exceptional unit pairs in this inequality.

For each \(z\in K\), take a small ball \(B(z,s_z)\), radius less than \(\eta/4\), such that all missing edges \(ij\notin\Gamma_z\) have \(D_{ij}(B(z,3s_z),h)=o(|h|)\). Use also \(B(z,4s_z)\subset D\), possible after shrinking. Select a finite subcover of \(K\). The OpenAI missing-edge estimate, in this local setting, is
\[
\int_{B(z,2s_z)}p_i^\epsilon p_j^\epsilon=o(\epsilon)\qquad(ij\notin\Gamma_z).
\]
To see it, expand the two averages as independent shifts \(h_1,h_2\) of size at most \(\epsilon\). Changing the integration root to \(v+h_1\) bounds the simultaneous \(i,j\) area by \(D_{ij}(B(z,3s_z),h_2-h_1)=o(\epsilon)\), uniformly in the shifts, and then use Fubini. More explicitly, the supremum of \(D_{ij}(B,h)/|h|\) for \(0<|h|\le 2\epsilon\) tends to zero when the edge is missing. The zero shift event is empty.

Fix \(0<\alpha<1/4\). In \(B(z,s_z)\), all points with \(p_i^\epsilon,p_j^\epsilon>\alpha\) for a missing edge can be covered by finitely many open disks with sum of radii \(o(1)\). Indeed select squares of side \(c_\alpha\epsilon\) touching those violations; the constant is small enough that both averages are at least \(\alpha/2\) everywhere in each selected square. Each square is in \(B(z,2s_z)\) for small \(\epsilon\). Their disjoint interiors and the preceding integral imply their count times \(\epsilon\) is \(o(1)\). Disks strictly enclosing the closed squares have radii \(O(\epsilon)\). Across the finite ball cover and finitely many nonedges, obtain a family \(\mathcal H_\epsilon\) of open disks with \(\sum_{B\in\mathcal H_\epsilon}r_B=o(1)\). Disks need not be disjoint, and no filling is required.

At points of \(K\setminus\bigcup\mathcal H_\epsilon\), the continuous threshold map
\[
g_i^\epsilon(v)=
\frac{(p_i^\epsilon(v)-\alpha)_+}
{\sum_j(p_j^\epsilon(v)-\alpha)_+}
\]
takes values in \(\partial\Delta^2\), since its positive-label set lies in a clique of each selected forest \(\Gamma_z\) whose ball contains \(v\). Every clique has size at most two. The denominator is nonzero as the probabilities sum to one and \(\alpha<1/3\).

We now avoid these disks on the whole path family by one common translation. Write \(C\) as the union of \(m\) rectifiable paths of total finite length \(L\). For any radius \(r>0\), the area of the \(r\)-neighborhood of \(C\) is at most \(4\pi(Lr+2mr^2)\): partition each path into at most \(\lceil L_j/r\rceil+1\) subpaths of length at most \(r\), cover their images by radius-\(r\) disks, and enlarge to radius \(2r\). (Constant paths are included.) The translates \(t\) for which \(C+t\) meets a specified disk of radius \(r\) are contained in a translate of the \(r\)-neighborhood of \(-C\). Therefore the total area of bad translation vectors for any disks in \(\mathcal H_\epsilon\) tends to zero, since both \(\sum r_B=o(1)\) and \(\sum r_B^2=o(1)\).

Additionally, at each of the finitely many designated points \(v\in P\), for almost all translations \(t\in B(0,\delta/2)\), the local color is defined at \(v+t\). The exceptional area where no disk average \(p_i^\epsilon(v+t)>1-\alpha\) tends to zero by \(L^1_{\rm loc}\) convergence of these disk averages to the indicators. More formally, the set where the true-color average is at most \(1-\alpha\) has measure bounded by the sum of three \(L^1\) errors divided by \(\alpha\). Union over the finite \(P\). Thus for all sufficiently small \(\epsilon\) there exists a single \(t\in B(0,\delta/2)\) avoiding every hole for all of \(C\) and satisfying the high-average condition at all designated points.

Define \(f(v)=g^\epsilon(v+t)\) for \(v\in C\); this is continuous into the simplex boundary, with designated vertex values. To verify exact unit-pair separation, take any \(|v-w|=1\) within \(C\), so also \(|v+t-(w+t)|=1\).

* If the common value were a simplex vertex \(i\), then both other averages at each point would be \(\le\alpha\), hence both \(p_i^\epsilon\ge1-2\alpha>1/2\), contradicting the disk inequality.
* If the common value were interior to an edge \(ij\), its two positive coordinates mean both corresponding averages exceed \(\alpha\). Choose selected forest balls centered at \(z,z'\in K\) containing \(v+t,w+t\), respectively. Avoidance of all holes implies \(ij\in\Gamma_z\cap\Gamma_{z'}\). Their distance differs from one by less than \(s_z+s_{z'}<\eta/2\), contradicting the definition of \(\eta\).

These exhaust the boundary. This proves the theorem for every chosen small translation allowance \(\delta\).

## 6. Index obstruction and an explicit geometric application

Identify the simplex boundary with \(\mathbb R/(3\mathbb Z)\) continuously by assigning vertices coordinates \(0,1,2\) and mapping edges linearly in cyclic order. For a path \(\gamma:[0,1]\to C\) whose endpoints are designated, lift \(f\circ\gamma\) to a real-valued function \(F_\gamma(t)\). Its index \(I_\gamma=F_\gamma(1)-F_\gamma(0)\) is an integer independent of choice of lift; reversing a path negates the index. If the endpoints are at unit distance then their vertex values differ, so \(I_\gamma\ne0\).

If two oriented paths \(\gamma,\gamma'\) admit continuous parameterizations for which \(|\gamma(t)-\gamma'(t)|=1\) for every \(t\), the difference of real lifts avoids all multiples of three by exact unit-pair separation. It is continuous so lies in one interval \((3j,3j+3)\). Its endpoint values are integers, hence their difference has absolute value at most one. This is \(|I_\gamma-I_{\gamma'}|\le1\). In a chain of such complementary paths, if each has unit-distance endpoints, the nonzero integer indices must all have the same sign. This is the Sokolov–Voronov index argument, now applicable to the constructed continuous map, with no regularity assumptions on the measurable coloring.

Here is one exact three-path geometry to which the argument applies. All angles are in radians. Put \(c=\sqrt3/2\), centers \(o=(0,0)\), \(o'=(2c,0)\), \(p=(c,1/2)\), and \(\theta=\pi/6,\ \kappa=\pi/3\). Define the compact smooth arcs, each from \(p\), for \(0\le t\le\kappa\):
\[
\begin{aligned}
A(t)&=(\cos(\theta+t),\sin(\theta+t)),\\
B(t)&=(\cos(\theta-t),\sin(\theta-t)),\\
C_0(t)&=(2c-\cos(\theta+t),\sin(\theta+t)).
\end{aligned}
\]
Their far endpoints are \(q_1=(0,1)\), \(q_2=(c,-1/2)\), \(q_3=(2c,1)=2p\), each at unit distance from \(p\). The first two arcs lie on the unit circle centered at \(o\), and the third on that centered at \(o'\).

Every point of each arc has exactly one unit-distance partner on either of the other two arcs, and the matching is continuous, reversing endpoints. For \(A(t),B(s)\) the chord length is \(2\sin((t+s)/2)\), so the unit relation is exactly \(s+t=\kappa\).

For \(x=A(t)\) or \(B(t)\) with \(0<t<\kappa\), \(|x-p|<1\) and \(|x-q_3|^2=5-4\cos t>1\). Along \(C_0\) there is at least one unit-distance point by continuity. There are at most two intersections of the two distinct unit circles centered at \(x\) and \(o'\), since \(x\ne o'\). If there were two distinct intersections inside the arc, both would be transverse, giving two simple sign changes, inconsistent with opposite endpoint signs. Thus there is exactly one. At \(t=0\), the unit partner on \(C_0\) is uniquely its far endpoint by the chord formula on its own circle. At \(t=\kappa\) for \(A\), the unit circles about \(q_1\) and \(o'\) are externally tangent at \(p\), since \(|q_1-o'|=2\). At \(t=\kappa\) for \(B\), every \(C_0(s)\) with \(s>0\) has vertical coordinate \(>1/2\), placing it at distance \(>1\) from \(q_2\); the unique partner is \(p\).

Reverse uniqueness for \(C_0\) against \(A\) follows by reflection across \(x=c\). For \(C_0(s)\) against \(B\), its distance to \(p\) is \(<1\) for \(0<s<\kappa\) and its distance to \(q_2\) is \(>1\) by the vertical-coordinate inequality. Its unit circle and the unit circle about \(o\) are distinct. The same intersection/sign-change reasoning gives unique partner in the interior, and endpoint uniqueness follows from the chord formula at \(s=0\), and the formula \(|x-q_3|^2=5-4\cos t\) at \(s=\kappa\). Thus each matching is a bijection between the compact parameter intervals, continuous by compactness and uniqueness, and reverses endpoints, as asserted.

If an open \(D\) contains all three arcs, they lie in \(U\) because each point has an indicated unit-distance partner in \(D\). Apply the theorem to their union with designated \(p,q_1,q_2,q_3\). Orient them as
\[
A^{-1}\ \sim\ B\ \sim\ C_0^{-1}\ \sim\ A,
\]
where \(\sim\) denotes complementary paths (using the continuous endpoint-reversing matchings). Each path has nonzero index. They must all have the same sign, yet \(I_{A^{-1}}=-I_A\), a contradiction.

**Concrete corollary.** No open neighborhood of the union of two unit circumferences with center distance \(\sqrt3\) has a weak proper measurable three-coloring. In fact it suffices to contain the three specified arcs. This statement is about open neighborhoods, not merely about the exact one-dimensional circumferences, and does not claim a finite four-chromatic witness on those circumferences or an arbitrary-coloring local nonlinear transfer.

## 7. Direct six-color use, remaining bridge

In a hypothetical weak six-coloring of the plane, fix any three hues \(B\). The maximal open set on which only these hues occur a.e. is the complement of the union of the closed essential supports of the other three hues. It inherits a weak proper measurable three-coloring, so cannot contain the three-arc configuration, or any finite rectifiable complementary-path contradiction as above.

For example, the common-exclusion triangle witness formalism from the earlier incidence manuscript gives a sufficient, explicitly checkable condition. Suppose two centers have the same witness hue triple \(A\), with their three per-pair continua. If their center distance is \(\sqrt3\), and on each of the specified arcs belonging to its respective center at least two distinct witness continua strictly straddle the unit-distance threshold, the points of those arcs lie in the two corresponding open exclusion regions. The union of the two distinct pairs from a triangle covers all three hues \(A\), so the arcs belong to the open complementary-hue set \(D\). The corollary excludes this branch. Rotation/translation of this geometry causes no change.

One-sided forced strips from a general common-exclusion witness do not themselves imply that the exact circumference or these exact arcs belong to \(D\). True cuts may cause missing portions. Nor has occurrence of any two such triangle witnesses been established for all hypothetical six-colorings. Thus the remaining substantial route is to derive adequate complementary-path geometry, or a sufficient connectedness substitute, from unrestricted six-color transition structure. The present proof only solves the local measurable/topological transfer issue; it does not claim the full six-vs-seven problem, nor the entire regular-map theorem without its other hypotheses.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
