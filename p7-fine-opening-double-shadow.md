# Fine phase opening throughout the P7 guard-tip shadow

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. In an arbitrary hypothetical weak proper P7 coloring, let \(O_3,O_4\) be the open guard representatives and \(W\) the open union of the two equilateral tips of every actual unit edge between them. Then \(W\) is not only an open \(T=\{1,2\}\)-filled region: **both fine phases \(1,2\) restricted to \(W\) have relatively open representatives modulo planar null sets**. No A-free or B-free diamond rule, no finite-perimeter assumption, and no unit edge within \(W\) is needed. The complement of \(W\) and the boundaries of the fine open regions are not classified.

The inputs are [P7 guard opening](p7-open-guard-phases.md), [macro shell rigidity](p7-open-guard-phases.md#1-two-forms-of-shell-continuity), and the [density-root link theorem](density-root-odd-triangle-links.md). Put \(S=\{1,2,5,6\}\), the nonsingleton overlap component of P7; 3 and 4 are singleton components. Thus the indicator of the union \(S\) on a unit shell converges strongly in angular \(L^1\) along typical nearby centers into a planar-generic root.

## 1. Guarded residual edges exist at almost every T-tip root

Use a conull Borel set of centers for all the required typicality and macro-shell continuity properties. At almost every \(x\in W\) the actual fine phase is \(a\in T\), and the corresponding rooted \(134\) or \(234\) type has positive angular mass: by definition of \(W\), a genuine open 34 edge has \(x\) as tip; the two guard neighborhoods give an angular witness interval, and Fubini equates the open and original guard indicators in rooted pose measure.

Let \(b\) be the other fine T label. At a.e. phase-\(a\) root the shell sees \(b\) on positive angular mass. Otherwise mark the violating positive-area subset of that phase and use the marked density-root odd-link theorem with the bipartite pruned link. For \(a=1\) the pruned edges on \(\{3,4,5,6\}\) are \(34,36,45,56\); for \(a=2\) they are \(34,35,46,56\); each is a four-cycle. The marked root theorem follows from the same two-edge density proof: take a spatial density-one point of the marked subset and require each perturbed root to lie in that subset. The proof uses no open domain for the mark.

For almost every \(x\in W\), there is then positive angular measure of a rooted triangle with one peripheral site in \(S\) and the other in an open guard \(O_g\), \(g\in\{3,4\}\). To see this, suppose instead a positive-area set of \(x\)'s has no such angular mass. Fix one fine root type \(a\) and mark that subset. Its rooted link, on the five other labels, has an edge \(34\) by the positive guard score. It has some edge incident to \(b\in S\) by positive angular occurrence of \(b\) and completing each unit neighbor to a unit triangle. Marked roots have no \(S\)-to-guard link edge by hypothesis. This is impossible by the marked root-link conclusion: every edge-containing component is nonbipartite, and on at most five vertices two such components cannot fit. Indeed the same root-density proof works for the measurable mark, as just described, and a positive-pose edge chooses a marked density-one root with phase density-one peripheral sites by Fubini. Equivalently the two-edge theorem supplies a unique nonbipartite component covering all used labels. Null modifications from the guards to open representatives do not change the pose statements.

Consequently at each such generic \(x\), for some fixed \(g\in\{3,4\}\) and fixed signed orientation \(\sigma\in\{+1,-1\}\) the set
\[
 \{u\in S^1:\ x+u\text{ has fine label in }S,\quad x+R_{\sigma\pi/3}u\in O_g\}
\]
has positive angular measure. In the next step fix this particular \(g,\sigma\). It is important that both angle windows use the **same** guard label.

## 2. Four guarded edges between independently prescribed nearby endpoints

Use the fine S bits
\[
             1=(0,0),\qquad2=(1,1),\qquad
             5=(0,1),\qquad6=(1,0).
\]
Every exact S-to-S unit edge with an equilateral apex of label 3 reverses the first bit: \(L_3\setminus4\) has S edges \(12,16,25,56\). Every such edge with apex 4 reverses the second bit: \(L_4\setminus3\) has S edges \(12,15,26,56\). This is a direct P7 palette check. For the fine labels in \(T\) either bit distinguishes 1 from 2.

Choose two nonparallel angular density points \(e_1,e_2\) of the positive direction set in §1. They may be chosen distinct and nonantipodal because that set has positive measure. At the exact configurations \(x,x+e_j\) the selected third apex \(x+R_{\sigma\pi/3}e_j\) is interior to \(O_g\). Choose fixed small angular intervals \(I_j\) about \(e_j\) and a small disk \(B(x,\delta)\subset W\). By density of the chosen angular points, the exact shell of \(x\) meets \(S\) on positive angular mass in both intervals. Strong macro \(S\) shell continuity at this typical \(x\) ensures that every sufficiently nearby typical center has positive S angular mass in each of these fixed intervals. Shrink the disk accordingly. This uses the strong continuity of the single union \(S\), *not* fine trace continuity outside \(W\).

Take two independently varying endpoints \(p,q\) in that disk and directions \(e(t_j)\in I_j\). Set \(s_1=p+e(t_1)\), \(s_2=q+e(t_2)\). At the baseline \(p=q=x,t_j=e_j\), the two unit circles about \(s_1,s_2\) have an intersection at \(x\), nondegenerate because their center distance lies strictly between 0 and 2. The corresponding intersection branch \(w\) varies smoothly and remains in \(W\) when the disk and intervals are sufficiently small. The four edges
\[
                              p\,s_1,\quad s_1w,\quad w s_2,\quad s_2q
\]
each has a designated apex staying in \(O_g\). Indeed the first two edge pairs are near the same baseline pair \(x,x+e_1\), and the latter two near \(x,x+e_2\); choose the equilateral apex on each unordered pair near its corresponding open guard solution. Strict openness and finitely many edges allow a common product parameter neighborhood.

For a.e. qualifying \(p,q\) we can choose actual \(t_1,t_2\) with \(s_1,s_2\) in the phase density-one representatives of \(S\), while every other site is also a density-one site of its assigned phase. Each angle set separately has positive measure by the scope of the selected disk; their product is positive before any exclusions. To justify the exclusions rigorously, change the two endpoint variables to \((p,q-p)\). Holding \(q-p,t_1,t_2\) fixed, all sites of this construction, including the smoothly chosen \(w\), are translates of \(p\). Thus preimages of the planar-null representative failures are product-null. Fubini over \(p,q\), then over the positive product angular sets, gives a valid choice for a.e. pair. The apex sites are within the open guard and the other three sites \(p,q,w\) lie in \(W\), hence are \(T\)-colored at their typical points. Every fixed exact triangle of phase density-one sites obeys the palette profile, by fixed-orientation weak pose legality and a common small translation (or by positive-volume pose jitter). Thus all four edges reverse the same indicated S bit. Their endpoints \(p,q\) have the same bit, hence the same fine T label.

This establishes equality for a.e. independent pair \(p,q\) in the disk. One fine T phase fills the disk a.e., since otherwise the unequal-label pairs have strictly positive product area. Taking the union of the resulting disks over the corresponding conull set in \(W\), and using second countability for their null exceptions, gives disjoint relatively open representatives of \(A_1\cap W,A_2\cap W\), covering \(W\) up to null sets. No claim is made that the surviving boundaries are rectifiable, that every individual exceptional tip is a fine-open site, or that either T phase is open outside \(W\).


## 3. All four residual fine labels are open on the double guard shadow

Let
\[
 U=\{x:\exists y\in O_3,\ |x-y|=1\}
       \cap \{x:\exists z\in O_4,\ |x-z|=1\}.
\]
Each open guard has open unit shadow (translate its interior source by the displacement of the target), so \(U\) is open and contains \(W\). Every ball sufficiently small about a point in this intersection excludes both original guard phases modulo null: if \(x\) has a unit witness in \(O_g\), each nearby point has a translated unit witness still in \(O_g\), and a \(g\)-density-one point cannot form such an exact unit pair. Hence \(U\) uses \(S\) almost everywhere.

At almost every \(x\in U\setminus W\) the exact angular guard-3 and guard-4 shell masses are both positive: an open witness persists on an angular interval, and the replacement of each guard by its open representative preserves the rooted angular statement by Fubini. The rooted 34 score at such an \(x\) is zero, since an actual ordered pair of opposite open guard neighbors at adjacent angular directions would place \(x\) in \(W\). For each \(g=3,4\) take a positive angular set of directions where one peripheral unit neighbor has label \(g\). The \(60^\circ\) angular neighbor is then in \(S\) almost everywhere on that set: it cannot be \(g\) by weak propriety along the peripheral unit chord, and cannot be the opposite guard by zero 34 score. Thus there is a positive angular family of guarded S edges of each guard type. All these statements can be restricted to the fixed planar conull set of pose-typical and macro-shell-continuous roots.

Apply §2 twice, once for each \(g\), using a small disk in the open residual \(U\) instead of a disk in \(W\). The construction continues to hold: both endpoints and the intervening circle intersection need only be in an S-only region. For \(g=3\) it gives the same first bit at almost every pair of disk endpoints; for \(g=4\) it gives the same second bit at almost every pair. Shrink to the smaller disk. Both bits thus pin a single actual fine S label throughout it modulo nulls. At \(x\in W\) the preceding argument already supplies fine purity. Consequently the four fine residual phases have disjoint relatively open representatives in \(U\), whose union has full area in \(U\). No claim that this double shadow meets the two V phases or contains every residual site is made.

The bit-only statement has a one-guard version: in any open S-only neighborhood, whenever a typical root has positive angular mass of actual S edges with one equilateral apex in a fixed \(O_g\), the corresponding S bit is constant almost everywhere in a smaller neighborhood. This includes residual-interior points seeing only that guard and having zero 34 score; it does not by itself resolve the other bit there.
