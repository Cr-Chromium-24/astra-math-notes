# A countable four-hue contact is forced in triangle profile 90111

Research note. Assume a weak measurable proper six-coloring of the Euclidean plane with the allowed unit-equilateral triangle palettes consisting of all ten triples containing hue 1 and the five residual triples
\[
                      234,\quad235,\quad236,\quad246,\quad345 .
\]
The integer 90111 is the bit mask in lexicographic order on the 20 triples, with the least significant bit first. Allowed means no other triple occurs on a positive-measure set of poses; it does not require every listed triple to occur. For an ordinary proper coloring with the same palette restriction, the [palette-preserving transfer](universal-six-palette-transfer.md) supplies this weak hypothesis.

**Theorem.** The weak coloring can be replaced by one with the same allowed palettes for which the union of its genuinely monochromatic open sets is dense. In any such dense-open sample there is a compact connected component \(C\) of the closed pure-open support of hue 1. The outer frontier of the filled component contains a point in the closed pure-open supports of hues \(1,2,3\) and at least one of \(4,5,6\). The set of these four-hue contacts on that frontier is nonempty, compact and countable, so it has a relatively isolated point. At every point \(x\) of \(C\) in a pure-open closure of hue \(h\in\{4,5,6\}\), the limiting secant directions of \(C\) at \(x\) lie in an arc of width at most \(120^\circ\). Every limiting approach direction from the actual open hue \(h\) is at angular distance at least \(60^\circ\) from each of those secant directions.

This is conditional structure, **not** an exclusion of profile 90111. In particular it does not identify four positive-density phases at one point.

## 1. Conventions and prior inputs

Write \(A_i\) for the measurable hue sets, \(H_i\) for their closed essential supports (every ball at a support point meets \(A_i\) in positive area), \(O_i\) for the largest open set pure in hue \(i\) modulo null sets, and \(F_i=\overline{O_i}\). The \(O_i\) are pairwise disjoint. They are the genuine pure opens: if the three actual vertices of an exact unit triangle lie in such open sets, continuity of the pose gives a positive-measure set of triangles with their colors. The analogous fact holds for any two genuinely open unit neighbors. In fact \(O_i\) has no exact unit pair with \(H_i\) (hence with \(F_i\)): if \(p\in O_i\), \(x\in H_i\) and \(|p-x|=1\), a small disk around \(x\) has positive \(A_i\) area and its translates by a small interval of directions about \(p-x\) land inside \(O_i\), violating weak propriety. Density of the union of the \(O_i\), when assumed, gives the closed cover \(\bigcup_iF_i=\mathbb R^2\), not an a.e. covering by the \(O_i\).

A rooted link \(L_g\) consists of the pairs \(ij\) with \(gij\) allowed. Off the wildcard hue, the pruned links are
\[
\begin{array}{c|l}
g&R_g=L_g\setminus\{1\}\\\hline
2&34,35,36,46\\
3&24,25,26,45\\
4&23,26,35\\
5&23,34\\
6&23,24
\end{array}
\]
Only \(R_2,R_3\) are nonbipartite. The common pruned link \(C_{23}=(L_2\setminus\{3\})\cap(L_3\setminus\{2\})\) is the star \(14,15,16\).

We use four prior results.
1. The [marked odd-link theorem](density-root-chord-links.md) at angle \(\pi/3\) says that a positive-area fixed mark of one old hue has a nonbipartite rooted triangle link. [Ghost avoidance](three-essential-supports.md) says that if a positive mark of hue \(g\) lies in rival supports \(H_h\) for \(h\in S\), its **original** rooted link with \(S\) deleted must still contain an odd cycle. In particular at most three essential supports occur simultaneously almost everywhere, and in a positive chart with support list \(S\), every \(g\in S\) has a triangle in \(L_g\) outside \(S\).
2. The [exact candidate upper trace](fixed-support-exact-wheel-lists.md#1-exact-upper-traces-with-old-support-admission) means that along any sequence of typical roots tending to a marked center, every positive limiting angular weight is an exact candidate at that shell site in the current sample. A trial is exact at a site when substituting it while reading every other site in the old partition fails on zero reanchored unit or equilateral angle measure. Fixed marked laws and closed unary support admission can be included. Typical roots have all the required tests at once. Single-old-source switches preserve the laws by reanchoring, since no unit edge can contain two changed sites except on a pose-null set. A [monotone exact priority](profile-preserving-monotone-priority.md) can be applied off a prescribed measurable freeze: earlier exact choices are unavailable at unfrozen actual sites.
3. The [common-star transition bound](three-complementary-palette-pairs.md) makes \(\Lambda_{23}\) locally finite. Here the [direct-transition locus](guarded-transition-cuts.md#1-direct-transitions-and-exact-single-guard-slices) is defined by positive \(\limsup_{d\to0}\operatorname{area}/|d|\) of unordered \(2,3\) crossings in every small ball, over all directions of \(d\). Away from this locus the crossing area from a compact first-endpoint set is \(o(|d|)\).
4. The [topological wide-arc veto and its partial version](five-pair-242687-wide-arc-veto.md) apply after same-profile dense-open purification: a pure-open \(h\) root with bipartite \(L_h\setminus\{G\}\) cannot see a unit arc of width \(>120^\circ\) contained in a \(G\)-free **open region** (meaning no genuine pure-open \(G\) there). Partial pruning gives \(\partial F_1\subset F_2\cup F_3\) in this profile. No agreement a.e. between \(A_i\) and \(O_i\) is implied.

For a useful exact candidate table, at an old \(a\) site any alternative \(b\) on a positive-area mark implies that the old rooted link (no \(a\) or \(b\) at the peripheral sites) has an odd cycle in the common graph \((L_a\setminus\{b\})\cap(L_b\setminus\{a\})\). The only unordered pairs passing this test are \(12,13,24,25,34,36,45,46,56\). These are upper bounds, not candidates assumed realized. The test propagates to angular poses by reanchoring and Fubini. Likewise if an old site sees another hue on a positive angular family of unit poses, that hue is not an exact alternative there. Reanchoring ensures this latter restriction holds for pose-a.e. sampled neighbor, not necessarily every exact pose.

In the comparisons below, the two angular roof samples are taken along the **same** approaching root sequence (at angles displaced by \(\pm\pi/3\), as applicable). If \(E\) is the old positive angular family of interest, then every color outside a computed upper list has limiting integral zero on \(E\) for the corresponding slot. Therefore the total angular mass on \(E\) of failures of either list tends to zero, by the union bound. Every sufficiently late typical incoming root obeys the allowed triangle laws there. If only one ordered pair from the upper lists is compatible with the incoming root, its two colors must be exact candidates at the old shell sites almost everywhere on \(E\). This uses neither a product law nor a choice of unrelated radial traces.

## 2. The two exception hues cannot mix in a binary open collar

### 2.1 Directed support nulls

In any same-profile sample, \(|A_2\cap H_3|=|A_3\cap H_2|=0\). For the first direction the sole residual pair in \(L_2\setminus3\) is \(46\); a positive mark must show it by single-rival ghost avoidance (without it the retained graph is a guard star). In a \(246\) witness each roof's exact candidates lie in \(\{1,3,\text{its actual hue}\}\). Proposed 1 at actual4 or6 is unavailable a.e. by the exact-overlap graph, and incoming typical3 excludes 3, so approaching actual3 would yield forbidden 346. For the reverse, the sole retained residual pair in \(L_3\setminus2\) is 45. In an old345 witness the same ordered comparison with actual2 makes roofs4,5 persist (candidate options \(\{1,2,\text{old}\}\); trial1 infeasible from overlap). This would yield forbidden245. The exact candidate restriction and comparison use the same current sample; a two-marginal union bound couples only the two common angles, not two independent laws.

Also \(|A_6\cap H_2|=0\) and \(|A_5\cap H_3|=0\), since deleting the respective rival leaves only a guard star (original \(R_6=\{23,24\}\), \(R_5=\{23,34\}\)). It is already known \(|A_h\cap H_1|=0\) for \(h=4,5,6\), since their links excluding 1 are bipartite. No actual absence of options 2/3 in \(H_1\) is presumed.

### 2.2 Local hardening of hue 2

Take any open disk \(D\) with diameter \(<1\). Freeze its entire actual coloring, plus every original genuine pure open patch. Normalize by exact monotone priority on the exterior with order
\[
                         1,\ 3,\ 5,\ 4,\ 6,\ 2
\]
(earlier exact choices unavailable at unfrozen actual sites). Actual 2 has no competing candidate at unfrozen sites, since it is last, and exact criteria are those of this normalized partition. The support lists within \(D\) are unchanged. For every current actual non-2 mark in \(D\cap H_2\) compare typical actual2 centers approaching it inside the frozen disk. Any exposed actual2 mate would need a different exact trial from the upper trace, impossible at an unfrozen actual2 site. An exposed actual2 mate cannot be in \(D\) by the small diameter nor in an actual pure open2 patch since the mark lies in \(H_2\); other pure patches contain no actual2 up to a pose-null set. We conclude zero actual2 angular exposure a.e. over these marks. This remains valid after the repair below, which never adds nor removes hue2 anywhere before the final fill.

For actual4 marks in \(D\cap H_2\), absence of 2 on the shell leaves only residual pair35, accepted at trial root2. For actual5 marks it leaves only residual pair34, also accepted. Actual3 and actual6 are null on the target support by §2.1. All wildcard triangles remain allowed at a replacement of actual4 or5 by2. It remains to repair for the actual1 marks in \(D\cap H_2\); their shell avoids 1 by propriety and 2 by the preceding trace. The only old roof pairs private to root1 versus trial root2 are \(45,56\), since all other pairs among \(\{3,4,5,6\}\) lie in \(R_2\).

Use the upper trace from typical actual2 centers at each positive angular family of either orientation (hold the listed roof ordering). The static site overlap options are
\[
        12,13,24,25,34,36,45,46,56.
\]
Remove earlier-priority destinations and any destination equal to the *other actual roof* (its old exact angular exposure to this color is positive on pose-a.e. inspected edge, by reanchoring). Apply these restrictions before the incoming actual2 exclusion. A frozen open roof stays its old hue; no roof can be in \(D\). The literal possibilities at private pairs are:
\[
\begin{array}{c|c|c|c}
\text{old pair}&\text{first incoming options}&\text{second incoming options}&
        \text{unique ordered pair in }R_2\\\hline
(4,5)&\{4,6\}&\{5,6\}&(4,6)\\
(5,6)&\{4,5\}&\{6\}&(4,6).
\end{array}
\]
Thus the required exact move is at the **same old source hue 5** in both cases, to 6 or to 4, respectively. If a particular old5 site is exposed in both types on positive parametrized angle, neither proposed trial is possible because each would equal one of its actual roof-neighbor colors; such conflicting addresses are null by the forced exact alternatives. A source in a frozen pure5 margin cannot appear in either required repair on positive pose mass because its trace would keep 5, contrary to the row. Consequently sweep unfrozen old5 sites with one of the exact trials 4,6 (first in a fixed order; the wrong one is infeasible on required poses), restricted to \(D+S^1\) if desired. As this is one old source, it preserves all profile laws. It cannot create a new private pair 45/56 at an old1 marked root: both private pairs contain hue5, and each changed vertex was old5, so there is no second old5 in its triangle and the changed site does not become 5. It does not change hue2. All actual1 marks in the target disk now have exact trial2. This repair does not affect the validity of the actual 4/5 marks' trial2, since every surviving residual triangle at those old roots still uses the original profile and still has no hue2 neighbor.

Finally change all old non2 root sites in \(D\cap H_2\) to 2. All changed sites are in the unit-independent \(D\) (its diameter is \(<1\)), so unlike old sources can be changed simultaneously without meeting in any tested pose. This makes \(A_2^{\rm new}=H_2^{\rm old}\) a.e. in \(D\), keeps the old \(H_2,H_3\) **exactly unchanged inside \(D\)**, and preserves all previously genuine pure open patches everywhere. For the support assertion: old2 sites in \(D\) were retained and all additions lie in its old support; no actual old3 site in \(D\cap H_2\) was removed up to null sets by §1, and no hue3 added there. The exterior priority/repair does not alter local support inside an open disk where all colours were frozen. No claimed exact support preservation outside \(D\).

### 2.3 Mirror hardening and collar rigidity

To harden 3 instead, freeze \(D\) and the pure open patches and use priority
\[
                         1,\ 2,\ 6,\ 4,\ 5,\ 3 .
\]
Actual3 is singleton outside the freeze. Actual4/6 in \(H_3\) can switch to3 after angular 3 exposure is shown absent (their only residual roof pairs are respectively 26 and24 without3); old2/5 are null there by §1. Old1 root's private pairs are \(46,56\). The mirror literal rows for incoming3 are
\[
\begin{array}{c|c|c|c}
(4,6)&\{4,5\}&\{5,6\}&(4,5)\\
(5,6)&\{5\}&\{4,6\}&(5,4).
\end{array}
\]
Sweep old6 to the exact destination 5 or 4, in one old source sweep. Wrong destination is barred by old other-roof exposure; no new private pair containing 6 can arise. Then change the old non3 sites in \(D\cap H_3\) to3, preserving original \(H_2,H_3\) inside \(D\) and all old true pure opens. This is the same argument with an explicit independent table, not an assumption that the entire profile is color-symmetric.

Apply the first hardening on arbitrary \(D\). The resulting sample still obeys universal \(A_2\cap H_3\) nullity by §1, yet \(A_2\) now covers the unchanged old \(H_2\) almost everywhere in \(D\) and the old \(H_3\) is unchanged there. Hence \(|H_2\cap H_3\cap D|=0\) in the **original input sample**, for each such disk. A countable cover gives the global original-support nullity. Applying both hardenings in successive exterior normalizations to one disk gives a single same-profile sample in which \(A_2,A_3\) cover their respective original supports a.e. within \(D\), with both preserved. The second hardening does not remove the first filled phase (the intersection is null); the priority outside \(D\) leaves its interior states unchanged before each final in-disk move. This result is local: an arbitrary globally frozen nonopen region can obstruct later singleton comparisons, so no countable hardening of all disks is claimed.

Assume now the input is a same-profile dense-open sample, and \(W\) is open with original true pure opens using only 2 and 3 there. Then \(W\subset F_2\cup F_3\subset H_2\cup H_3\) by the density assumption. For each small disk \(D\subset W\), harden both exception supports there in a new same-profile sample, keeping all old pure opens. Now \(D\) uses solely actual 2/3 a.e. Their true common-star transition locus \(\Lambda_{23}\) is locally finite. On \(D\setminus\Lambda_{23}\), test a compactly supported spatial derivative through translation differences: locally away from the locus the area of unordered 2/3 crossings is \(o(|d|)\) uniformly in small displacement, by the finite-cover estimate, and in the interior of \(D\) these are exactly all indicator changes. Thus the phase-2 indicator has both distributional derivatives zero on this punctured disk. The disk minus a locally finite set is connected, so its indicator is constant a.e. Each such \(D\) in the **input** therefore could not contain both genuine pure open 2 and pure open 3 points (they would survive the surgery). It follows by local overlaps and dense openings that each connected component of \(W\) has only a single original genuinely open exception hue. Also for nearest guard-ball collars, \(F_2\cap F_3\) misses each open exterior collar region \(W\) where no other pure opens occur; a boundary point inside the open \(W\) would have both pure exceptions nearby.


## 3. A secant restriction at guard-continuum contacts

Consider a same-profile weak proper sample with dense genuinely pure-open union \(O\), and \(F_i=\overline{O_i}\). Let the profile at colour \(h\ne G\) have bipartite pruned link \(L_h\setminus\{G\}\). Let \(C\subset F_G\) be a nontrivial compact connected set and \(x\in C\cap F_h\). Define
\[
   V_C(x)=\{\lim_n(p_n-x)/|p_n-x|:p_n\in C\setminus\{x\},\ p_n\to x\},
\]
and analogously \(W_h(x)\) using actual \(q_n\in O_h\) approaching \(x\). These sets are nonempty and compact. Then:

1. \(V_C(x)\) is contained in a closed angular arc of width at most \(120^\circ\).
2. Every \(v\in V_C(x)\) has angular distance at least \(60^\circ\) from every \(w\in W_h(x)\).
3. For any fixed compact connected \(C\subset F_G\), its intersection with the union of all the \(F_h\) of bipartite-pruned outsider hues is countable.

These are geometric necessary conditions at actual support contacts. They do not imply actual tangent cones, positive spatial densities or discreteness of all the support intersections.

### 3.1 Straddling around the outsider

If a compact connected set \(C\subset F_G\) has points strictly nearer and farther than 1 from \(z\), connectedness supplies an exact unit contact with \(F_G\). Thus its open strict-straddle region \(\Delta(C)\) is disjoint from **actual** \(O_G\), by exact open-to-closure noncontact. The published topological wide-arc veto rules out any actual \(h\) root whose unit circle has an open arc of width \(>120^\circ\) within this region (choose it of width \(<180^\circ\), or restrict to such a subarc). Only the absence of actual open \(G\) in that open region is required; no measurable absence of \(G\) ghosts.

If \(v\in V_C(x)\) and \(w\in W_h(x)\) have angular separation less than \(60^\circ\), choose a compact angular arc \(I\) of width strictly between \(120^\circ\) and \(180^\circ\) on which both \(u_t\cdot v\) and \(u_t\cdot w\) are uniformly positive. Fix \(p\in C\) sufficiently close to \(x\) along \(v\) so that \(|x+u_t-p|<1\) uniformly for \(t\in I\); this follows by expanding \(1-2u_t\cdot(p-x)+|p-x|^2\). Next choose \(q\in O_h\) much closer to \(x\) along \(w\). The strict first inequality persists at \(q+u_t\), while \(|q+u_t-x|>1\) throughout \(I\) by the second positive projection. Since \(x,p\in C\), the arc is entirely in \(\Delta(C)\). The wide-arc veto at actual pure outsider root \(q\) gives a contradiction. The smallness of \(q\) relative to \(p\) is freely chosen from an approach sequence. No assumption that \(O_h\) has a connected germ or radial interval is used.

If two guard secant directions \(v,v'\) have angular separation \(>120^\circ\), choose an arc of width \(>120^\circ\), \(<180^\circ\), of strict opposite projection signs on \(v,v'\). Fix two sufficiently small corresponding secants \(p,p'\in C\) (possibly at different radii); the circle points \(x+u_t\) strictly straddle their distance-one sets on the chosen compact arc. This still holds uniformly at any outsider center \(q\in O_h\) sufficiently close to \(x\), without restrictions on its approach angle. Contradiction as above. Thus the angular-diameter bound is at most \(120^\circ\).

If the directions of \(V_C(x)\) **positively span the plane**, meaning their convex hull contains the origin in its interior, choose a finite set of them with a uniform strictly positive and a uniform strictly negative projection witness in every direction by compactness. Choose sufficiently small actual secants of \(C\) for each. The \(S(x,1)\) circle then has a strict near/far witness in \(C\) at every angle, and the whole circle remains within the open \(\Delta(C)\) for sufficiently nearby outsider centers. Contradiction. Hence \(V_C(x)\) is contained in a closed semicircle by planar separation. Within that semicircle, its occupied angular range has width \(\le120^\circ\) by the angular-diameter bound. This proves the first assertion. It excludes antipodal guard secants and does not require the guard component near \(x\) be locally connected or actual-open.

### 3.2 Countability

Fix a countable dense family of directions \(d\). For every \(x\in C\) with one of the above outsider contacts, the \(\le120^\circ\) aperture lets us choose one \(d\) strictly positive on all its contingent guard secants, with a uniform positive margin for that \(x\). Compactness of possible secant limits implies \(d\cdot(p-x)>0\) for every sufficiently close \(p\in C\setminus\{x\}\) (otherwise take a violating convergent normalized secant). Thus \(x\) is a strict local minimum of a linear projection on \(C\). The strict local minima for a fixed \(d\) are countable: assign any isolating basis neighborhood containing each minimum; two distinct strict minima of the same function cannot use the same basis neighborhood. The countable union proves countability. In particular no nontrivial continuum of \(C\) can lie in this outsider-contact set.


## 4. The mixed outer frontier and its four-hue contact

In the same-profile dense-open sample, there is a point in \(F_1\cap F_2\cap F_3\cap F_h\) for some \(h\in\{4,5,6\}\). This is an exceptional **pointwise** overlap and does not contradict the a.e. essential-support bound. Let \(F_T=F_4\cup F_5\cup F_6\). By §2.3, any \(x\notin F_1\) in \(F_2\cap F_3\) must belong to \(F_T\): otherwise a small open disk around it lies outside \(F_1\cup F_T\), pure opens there are solely 2/3, and §2.3 rules out the simultaneous closures.

Take a finite unit-distance graph that is not five-colorable, available by [the no-five theorem and compactness](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf). Translate it into the dense union of actual pure opens (a finite intersection of dense open translates). In its actual proper coloring there is a hue-1 vertex \(x\) seeing every other hue on a neighbor. Otherwise the independent hue-1 class can be recolored vertexwise to absent neighbor hues and one obtains a five-coloring. In particular choose actual open neighbors \(y_2,y_3\) at unit distance from \(x\). Let \(C\) be the connected component of \(F_1\) containing \(x\). It is compact and contained in \(B(x,R)\) for some \(R<1\): connectedness of the distance image from \(x\) and open-to-\(F_1\) noncontact rule out distance \(\ge1\), then closedness and boundedness give a strict maximum. Fill its bounded complementary components to obtain compact \(K\subset B(x,R)\) with outer frontier \(\Gamma=\partial K\). It contains \(x\) in its interior and \(\Gamma\subset C\cap\partial F_1\): a point of \(K\setminus C\) lies in an open filled complementary component and is not on \(\partial K\). Also a small ball in \(\operatorname{int}F_1\) containing a point of \(C\) lies inside \(C\) by connectedness, and thus cannot contain a boundary point of \(K\).

Each \(S(y_i,1)\) contains \(x\) in the interior of \(K\), and some point outside \(K\) (the point of the circle antipodal to \(x\) is distance 2 from \(x\)). So it meets \(\Gamma\). It misses \(F_i\), by open-to-closure unit noncontact, hence \(\Gamma\subset F_2\cup F_3\) supplies a point in \(F_3\setminus F_2\) for \(i=2\) and a point in \(F_2\setminus F_3\) for \(i=3\).

Here are the needed exact contour details. Intersect \(F_1\) with a large fixed closed square containing \(C\) well inside; the component of this compact clipped set through \(x\) is still exactly \(C\). Mark the closed dyadic squares meeting this compact set and take the connected component \(C_n\) of their finite union containing \(C\), with mesh tending dyadically to zero. These are nested compact connected sets and their intersection is \(C\): the limit lies in the clipped set by the mesh bound, remains connected, and contains \(C\). For late \(n\), \(C_n\) lies well inside the fixed square. Its boundary then misses all of \(F_1\), since if a boundary point were in \(F_1\) every mesh square incident there would be marked and share that point with \(C_n\), making it interior. Fill \(C_n\) to \(K_n\). Its outer frontier \(\Gamma_n\subset\partial C_n\) is path-connected, being the unbounded-face boundary walk of a finite connected plane grid graph (vertex contacts allowed), and lies outside \(F_1\). The \(K_n\) are nested, with intersection \(K\): any point in the unbounded complement of \(C\) can be joined to outside the large square along a compact path avoiding \(C\), hence eventually avoiding \(C_n\). The boundaries \(\Gamma_n\) converge to \(\Gamma\) in the Hausdorff metric. A limit point cannot be interior to \(K\subset K_n\) or outside \(K\) by nested compact convergence. Conversely for each point of \(\Gamma\) choose an arbitrarily near point outside \(K\), eventually outside \(K_n\), and cross along the intervening segment. In particular \(\Gamma\) is connected.

If infinitely many \(\Gamma_n\) meet both \(F_2\) and \(F_3\), take a path in each such \(\Gamma_n\) from one to the other. Let \(t_3\) be the first visit to \(F_3\), and \(t_2\le t_3\) the last visit to \(F_2\) before or at it. If \(t_2=t_3\), the common point outside \(F_1\) is in \(F_T\) by §2.3. Otherwise \((t_2,t_3)\) avoids \(F_1,F_2,F_3\), so lies in \(F_T\) (all closures cover the plane); its endpoints lie there by closedness. Thus each such contour gives a compact connected subpath in \(F_T\) joining \(F_2,F_3\). Take a Hausdorff subsequential limit to obtain a continuum \(J\subset\Gamma\cap F_T\) meeting both \(F_2,F_3\). As \(\Gamma\subset F_2\cup F_3\), connectedness gives a point of their intersection in \(J\).

There must in fact be such paths for all sufficiently late contours. If \(F_3\) were wholly absent on infinitely many contours, those contours also miss \(F_1\), so their limit satisfies \(\Gamma\subset F_2\cup F_T\). Then the nonempty relatively open part \(\Gamma\cap(F_3\setminus F_2)\) lies in \(F_T\). A nonempty relatively open part of a nontrivial compact continuum contains a nontrivial subcontinuum: take a point in it, a small closed ball contained there relative to the continuum, and a point of the continuum outside the ball. For each \(\epsilon>0\) take a finite \(\epsilon\)-chain of vertices in the continuum joining the points, and truncate at its first exit from the ball. A Hausdorff subsequence of the polygonal interpolants gives a connected compact set in the continuum inside the closed ball, joining its center to its boundary. This contradicts the countability of \(C\cap F_T\) proved in §3, since \(\Gamma\subset C\). The case of omitting \(F_2\) is identical.

Moreover every subsequential \(J\) from the outsider bridges above is a singleton by that same countability, and the diameters of the bridges therefore tend to zero. The four-way contact set \(\Gamma\cap F_2\cap F_3\cap F_T\) is a nonempty closed subset of \(\Gamma\), hence compact, and is countable. In a nonempty countable compact metric space some point is isolated relative to that space, by the Baire category theorem. This does not give an isolated guard boundary point, an open mantle, or positive density for any overlapping hue.

## 5. Same-profile dense-open purification

### 5.1 Possible chart lists

The complement of the finite union of the boundaries of the closed \(H_i\) is dense open. Around any of its points there is an open support chart, a ball with constant support list. Its list \(S\) has at most three hues and for each \(g\in S\) the link \(L_g\) on the complement of all \(S\) has a triangle. This holds because every listed hue is an actual positive-area mark in a subball and all the others in \(S\) are its essential supports. Applying the displayed exact palette list gives mixed chart candidates
\[
             12,13,23,24,25,34,36,45,46,56,\quad456 .
\]
It suffices that this is an upper list; none of those types is assumed to occur. The exact alternative table from §1 applies at every stage.

### 5.2 All two-chart orientations except 56

Take a small ball \(V\) of diameter \(<1\) in a two-chart, freeze its original coloring through exterior steps, and freeze every true open pure patch previously obtained anywhere. Choose the indicated orientation \(a\to b\). At actual \(a\) roots in \(V\) compare approaching typical actual \(b\) roots, available inside the unchanged \(V\) since both colors are essentially dense there. Every angular actual \(b\) mate must admit a non-\(b\) exact candidate; the alternative cannot be \(a\) at pose-a.e. exposed mates by reanchoring their actual \(a\) exposure. No exposed mate in \(V\) or a frozen true open \(b\) patch can need to move: the former by the small diameter, the latter since a true open \(b\) point cannot be unit from \(H_b\). Ot

*AI-assisted research; not peer-reviewed.*
