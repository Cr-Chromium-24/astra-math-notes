# Profile 245691 forces an exclusive marked core-mono wheel

*Research note developed with GPT-6.2 Astra Ultra; independently checked within the project and not peer reviewed.*

This strengthens [the marked core-mono theorem](five-pair-245691-core-mono-circle-product-exclusion.md). In any ordinary proper coloring with allowed unit triangle palettes
$$
 M=\{123,124,126,134,135,145,146,156,234,235,236,245,256,345,346\},
$$
there is a wheel centered at 6 with a monochromatic $\sqrt3$-side rim parity of hue 1 or 2, and with **one or two actual 5's, not three**, in the opposite rim parity. Thus a statement that only perfectly alternating $5,b,5,b,5,b$ wheels realize marked core-mono is impossible. No profile exclusion is asserted.

Write $N_\ast$ for avoidance of this **exclusive** marked core-mono law (allowing all double-mono $5/b$ wheels), globally or at centers in a fixed genuinely pure 6-ball $B$. Use weak pose-a.e. convention as in the core-mono theorem. Essential supports and genuine pure open phases are denoted by $H_i$, $O_i$. The core graph is
$$
 L_6=\{12,14,15,23,25,34\},\quad N_{L_6}(5)=\{1,2\},
 \quad N_{L_6}(1)\cap N_{L_6}(2)=\{5\}.
$$

## 1. Pair-product selection and true 6

The same singleton-first selector, with a supported $\{1,2,3,4\}$ choice at every nonsingleton, is available by the fractional 5/6 common-link veto. It picks 5 and 6 only when hard (deterministic) and preserves edges and the whole palette law $M$ as in the core-mono theorem §2. This selector also preserves $N_\ast$; no particular tie order or maximum within $\{1,2,3,4\}$ is needed here.

Indeed at a purported selected exclusive wheel write slot 0 as a selected 5, $b\in\{1,2\}$ for its odd monochromatic hue, and choose one of the selected non5 flanks, say slot 2 by reflection. The root6 and slot0 hue5 are hard. The selected non5 flank supports its chosen $k\in\{1,2,3,4\}$. For every such $k$, $N_{L_6}(k)\cap\{1,2\}$ is a singleton. Since the primary slot 1 has support in $\{1,2\}$, pair-product adjacency with the $k$ support makes slot 1 deterministically $b$. If slot 2 has no 5 in support, the two positive $b$ marginals of slots 3 and 5 occur jointly by pair independence and give an exclusive original mono with active slot0. Otherwise slot 3 has support in both $N_{L_6}(5)=\{1,2\}$ and $N_{L_6}(k)$, so slot 3 too is deterministically $b$. Pair independence of slot 2 non5 and slot 5 actual $b$ again gives positive original exclusive mono. Both contradict the original law.

Consequently the weighted-circle joint-law weak compactness, and the conditional algebraic factor to real extension, work with precisely $N_\ast$ in place of the previous forbidden words. Also global $N_\ast$ allows the complete priority rank opening of a genuine $O_6$ exactly as in the core-mono theorem §2: demands are tested in every wheel role, and any profile-legal old6 exit is safe because it creates no 6 centers and changes no old6 rim site at a surviving 6 center. The retained triangle rows under full-score priority only shrink; actual 6 has positive area by the five-color exclusion. Fix (or, for the weak local statement, assume) a genuine ball $B=B(o,r)$ with $0<r\le1/40$. The smallness used in the new repair is essential in this proof. A larger genuine ball contains one of this size.

## 2. Variational opening of five with a remote simultaneous repair

Assume a full $M$ weak sample with this fixed genuine $B$ and $N_\ast$ on $B$. Minimize positive integrable weighted $A_5$ mass in the class by the selector of §1; the selected hue5 indicator is at most the limiting marginal and the hard fixed ball is retained.

Use the profile-directed exclusions $A_5\cap H_3,A_5\cap H_4$ null, and $H_6\cap(B+S^1)=\varnothing$, from the earlier marked proof. We prove $A_5\cap H_1\cap(B+S^1)$ null, with the mirrored $1\leftrightarrow2,3\leftrightarrow4$ then giving actual5 open a.e. on the shadow. If the mark has positive area, take a disk $D=B(d,\delta)$ contained in the shadow, $\delta\le1/40$, such that $C=A_5\cap H_1\cap D$ has positive area. Freeze $D$, let only old1 exterior sites descend to 2 or 3, and terminalize their exact full trial scores for the new law, as in the marked variational proof, without changing 5/6 or the mark and its $H_1$-witnesses inside $D$. That proof of exterior clearance applies verbatim: for a.e. marked $h$ choose typical nearby frozen actual1 $h_n\to h$. Every actual1 in its unit exposure has a non1 full trial by angular upper trace; possibilities are 2,3,5 by the triangle common-link test, the first two disallowed by terminality and the last disallowed by the old actual5 neighbor $h$. Thus almost every relevant pose sees no unit1 at a marked $h$.

We spell out the two alterations to the earlier antipodal argument. For $g\in B$ and $h=g+u\in C$, take $R=R_{\pi/3}$, $s_j=g+R^j u$, $y=s_3=2g-h$. Work at the same angular variable with moving anchors $h_n$, moving $g_n=h_n-u$ and $s_{j,n}=h_n-u+R^j u$; the genuine $B$-margin keeps $g_n\in B$ except on a vanishing angular set by dominated convergence. The two primary roofs $s_1,s_5$ are both old literal2 because $h$'s unit1 exposure is gone and $N(56)=\{1,2\}$. **Their moving angular traces are hard2** on the relevant pose set: full trace candidates must lie in $\{1,2\}$ by the original 65 triangle at each roof, and the moved old1 $h_n$ precludes hue1 at its unit roofs. The co-degree restrictions on full trial sites are pose-a.e., by reanchoring the original triangles. The one-sequence angular convergence, marginal bad-set union and all-role full trial upper traces are exactly those of the prior marked proof, with the modified forbidden words; none assume joint product on one circle.

**Exclude actual antipodal 5 on the mark.** If the old $y$ is 5, its roofs $s_2,s_4$ must be 1 by the neighboring primary rails2. Both are outside $D$, as their distance from $h$ is $\sqrt3$. Their traces are hard1: trials 2/3 are excluded by old1 exterior terminality, trial 5 by unit contact to the original $y=5$, and no other trial is possible. If moved $y_n$ stayed 5 on positive limiting angular mass, its even parity $h_n,s_{2,n},s_{4,n}$ would be mono1, and the odd parity **not** all5 because the primary roofs are now hard2. This is forbidden by $N_\ast$. Thus $y$ must have a non5 full trial, only 1 or 2 by the common-link test. Trial1 conflicts with its original flank1 and trial2 would create an exclusive odd mono2 (unchanged $h=5$ activates it and old flanks are 1). Both are impossible. This excludes actual antipodal 5 pose-a.e. on the mark. The argument is local at the same $h$, as in the old proof: at regular marked centers, a positive-measure angular set of original bad configurations would give the incompatible trace alternatives, and Fubini handles the centers.

**Repair every old double-mono2 affected by the prospective central switch.** The marked poses capable of becoming exclusive odd mono2 on changing $h\to1$ were old alternating $5,2,5,2,5,2$ wheels. At either old flank5 $s_2,s_4$, the only non5 possible full trials are 1 and 2. Trial2 conflicts with an adjacent original primary roof2; trial1 makes the original odd mono2 exclusive while the old marked $h=5$ remains. Hence the two moved flank traces are hard5 on this pose family. Together with hard moving primary2 rails as above, the $N_\ast$ law forces the moving antipode $y_n$ to be 1 in angular trace: hard5 flanks and true6 require $y_n$ in $\{1,2\}$, while $y_n=2$ would give odd mono2 whose opposite parity has the two 5 flanks and the moved actual1 $h_n$, hence is exclusive. Thus almost every original double-mono pose of this family has an exact full $2\to1$ trial at $y$, by the full upper trace at radius 2. A single trial there is compatible with its old double wheel; upper trace asserts compatibility with **all** other old motifs too.

All corresponding $y=2g-h$ lie in
$$
 T=B(2o-d,\,2r+\delta).
$$
Both $D,T$ have diameter less than one, and they are separated by more than $\sqrt3$: since $D$ meets the unit shadow of $B$, $|d-o|\ge 1-r-\delta$, whence
$$
 \operatorname{dist}(D,T)\ \ge\ 2|d-o|-2r-2\delta\ \ge\ 2-4(r+\delta)\ \ge\ 9/5>\sqrt3 .
$$
Switch **simultaneously** every actual old2 in $T$ with an exact full trial1 to 1, and the whole marked old5 set $C$ to 1. The first set is measurable by the exact reanchored law scores. This is legitimate globally for unit edges and triangle palettes: a motif of diameter one hits at most one changed site, exact outside trial scores apply to the $T$ change, and the central mark has no unit1 plus $L_5\setminus1\subset L_1$, so central changes are profile-legal. The two changed sets are disjoint by spatial separation, and no 5 or 6 is added.

Check an affected wheel centered in $B$. It sees at most one changed site in each disk. With a change only in $T$, the full old score suffices. With a central change, write its slot as 0; both its primary rails remain old2, since they cannot meet $T$, and its antipode was not actual5 by the prior exclusion. If a wheel has both changes their separation $>\sqrt3$ makes them opposite rim sites (the only other wheel pair distances are $1,\sqrt3$); the additional change is thus its old $y=2$ to 1. Odd core mono can only be 2, because the two primary rails are 2. If it was such and a rim5 survives, the old $N_\ast$ law forces the old even parity to be all5 (otherwise the old wheel was already exclusive). This is exactly the repaired double-mono family, so $y$ changes to 1 and there is no odd core mono. If no rim5 survives, the wheel is unmarked. A new even core mono can only be hue1, but any surviving rim5 must be on one of its even flanks (neither primary2 nor old non5 antipode can be 5), which excludes even mono. This exhausts all one- and two-site cases. All positive full-score and classification statements used here are pose-a.e.; reanchoring a modified site's role is an angle shift and a spatial translation at each angle, so there are no exceptional angle substitutions in the simultaneous argument.

The switch decreases weighted 5 mass strictly on $C$ with no added 5, a contradiction. This proves the support null and its mirror, and therefore $A_5=O_5$ a.e. on $B+S^1$ in the minimizer.

## 3. Circle product and ordinary conclusion

On a genuine 65 chart use the same equation (2) of the core-mono manuscript:
$$
 1_{\{c(s_3)\notin\{1,2\}\}}
 =(1-1_{\{c(s_2)=5\}})(1-1_{\{c(s_4)=5\}}).
$$
A flank 5 still forces the adjacent antipode into the two bits. If no flank is 5 and the antipode is one of the bits, the even-length bipartite paths give odd core mono, which is **exclusive** because neither flank is 5. Thus this identity uses only $N_\ast$. Everything after the identity in that manuscript §3 uses genuine 65 charts, hard five on the one shadow, bipartite link and the localized no-opposite-antipode theorem; it does not use a prohibition of double-mono or any further mono veto. Apply its measurable circle-product rigidity, clustered true-five flag, and three-freezing-flow contradiction to this same profile sample. Hence $N_\ast$ is impossible on the fixed ball in any weak sample. The selector of §1 gives, in the same way, a uniform positive local exclusive-mono pose mass depending only on the radius of a fixed genuinely pure 6-ball (shrink it to radius at most $1/40$ if necessary).

Finally if an ordinary full $M$ coloring were globally $N_\ast$, the existing algebraic continuous-factor transfer with the selector in §1 would yield a weak sample with that precise marked law; monotone full-law guard opening in §1 and §§2–3 contradict it. As before the equivalent finite exact system is unsatisfiable by finite-coordinate compactness, so some finite configuration forces the stated exclusive marked mono, without an explicit size bound.
