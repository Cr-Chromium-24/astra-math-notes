# Excluding profile 120831 with a boundary-circle argument

Research note, 10 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed. Exact intact lex mask120831:
\[
123,124,125,126,134,135,136,145,146,156,234,236,246,256,345.
\]
Hue 1 is a wildcard: all ten triples containing it are allowed. The residual rooted links \(R_i=L_i\setminus\{1\}\) are
\[
\begin{array}{c|c}
2&34,36,46,56\\
3&24,26,45\\
4&23,26,35\\
5&26,34\\
6&23,24,25 .
\end{array}
\]
Thus only \(R_2\) is nonbipartite (triangle 346 plus a leaf 5 at 6). We use [exact upper traces with closed support admission](fixed-support-exact-wheel-lists.md), [marked odd links](density-root-chord-links.md), [simultaneous ghost avoidance](three-essential-supports.md), and the [wide-arc guard veto](five-pair-242687-wide-arc-veto.md).

## 1. First exact hardening: \(A_1=H_1\) a.e.

For each \(h\notin\{1,2\}\), \(A_h\cap H_1\) has zero area by the single-rival ghost theorem and bipartite \(R_h\). Likewise an actual 1 site has no exact candidate \(h\notin\{1,2\}\) on any positive-area mark: if it did, its old rooted link would lie in \(R_h\), because actual 1 does not appear on its own angular shell. The marked odd theorem gives a contradiction.

Now on the actual \(A_2\cap H_1\) mark approach each typical root \(x\) by typical actual 1 sites. Any exposed old actual 1 angular neighbor must have a different exact candidate by the upper trace, necessarily 2 by the preceding fact for actual 1. But exact 2 is disallowed for pose-a.e. actual exposed 1 neighbor since it sees actual 2 at its marked edge (reanchor). Thus a.e. actual \(A_2\cap H_1\) root has zero 1 angular exposure. Trial 1 at such a root is exact: its unit score is zero and all properly colored triangles using 1 are admitted. Switch all such actual 2 to 1 in one simultaneous single-source operation. The old support \(H_1\) stays exactly the same and now agrees with \(A_1\) a.e., because all residual hues have been removed from it a.e. Every original genuinely pure open region remains pure (an actual pure 2 open region misses old \(H_1\) exactly). Subsequent operations freeze the whole actual 1 hue and obey the original closed support restriction for it.

## 2. Second hardening: \(A_2=H_2\setminus H_1\) a.e. in the new sample

Use the actual sample after §1 throughout. At residual actual sites trial 1 is disallowed when old support admission is imposed, because \(A_1=H_1\) a.e. A positive-area \(A_3\cap H_2\) mark must have positive actual 345 triangles: on the old 3-rooted link without 2, the only retained residual edge is 45, with all other edges forming the star at 1, and deleting 45 would contradict single-rival ghost avoidance. On such a witness, roof4 exact candidates (from the 35 pair) are confined to \(\{4,1\}\), hence 4 in the support-constrained trace. Roof5 exact candidates (from the 34 pair) are in \(\{2,5,1\}\), hence 5 in the incoming actual 2 trace. Their fixed same-angle comparison along typical actual 2 centers approaching the marked root makes forbidden 245 on positive angle. Thus \(A_3\cap H_2\) is null. Similarly on an \(A_4\cap H_2\) mark the old triangle 345 is mandatory, and trial 3 from pair45 is fixed at 3 while trial 5 from pair34 is fixed at 5 under the incoming 2 trace. Forbidden 235 gives the null result. These are same-partition candidate comparisons; all scores and links are in the post-§1 current sample. Finally \(A_6\cap H_2\) is null by the single-rival ghost theorem since \(L_6\setminus2\) is only the guard star at 1.

At actual 2, a different residual exact candidate other than 5 is impossible on any positive-area mark: for 3,4,6 the relevant common link is contained in a star at 1 (their common residual edge after excluding the two root hues is empty). Thus use a mark of actual \(A_5\cap H_2\). Compare incoming typical 2 centers at each marked root. At an exposed actual 2 mate the only possible different exact candidate is 5, since 1 is disallowed by unary old \(H_1\) admission at residual sites, but 5 is disallowed by its old actual marked edge. So no actual 2 angular exposure occurs on this mark a.e. The only residual triangle at these actual 5 roots is 345 (526 would expose 2); it remains allowed when their proposed root hue is 2 because 234 is allowed. All former triangles through 1 still work. Therefore exact 2 is a legal alternative a.e. on the mark. Switch all these old 5 sites to 2 simultaneously. This keeps \(H_2\) unchanged and the whole \(A_1=H_1\) phase unchanged. The established absence of all other residual phases from \(H_2\) gives \(A_2=H_2\setminus H_1\) a.e. Every prior genuine pure open patch is preserved, since a pure open 5 patch cannot meet the old \(H_2\).

Fix both macro phases \(A_1,A_2\) throughout all further moves. Admitting only their closed support lists in roofs guarantees no trial 1 or 2 at any actual hue outside the pair, a.e., since the two old hard phases fill \(H_1\cup H_2\) a.e.

## 3. All open support chart types and actual profile-preserving surgery

Every nonlisted hue is a.e. absent on any open chamber of constant essential support, and every listed hue occurs with positive area in every subball. The simultaneous ghost theorem restricts a list \(S\) to \(\#S\le3\) and each \(g\in S\) requires a triangle in \(L_g\) outside all of \(S\). Applying this to the table (edges of every \(L_g\) through 1 supplied by the wildcard law, and \(L_1=K_5\)), and using the hard macros, the only possible nonsingleton open chart lists are
\[
                    34,\ 35,\ 36,\ 45,\ 46,\ 56,\quad 345.
\]
Indeed no mixed chart can include 1 or 2 by hardening. Among triples of \(\{3,4,5,6\}\) only 345 has the three required palettes \(236,246,256\) using the two other residual ground-set hues. The pair 56 is in fact impossible. At an actual 5 mark approached by 6, old ghost necessity forces 345 (the sole residual edge left after excluding6). Both roots 3 and4 of this roof pair have unique admitted residual candidates 3 and4, via original pairs 54 and53 respectively, excluding guard candidates by their fixed supports. Incoming6 would see forbidden345 with root6, i.e. 346, contradiction. All of these arguments apply after prior same-profile surgeries with the two macros fixed.

For each remaining two-chart choose a small ball \(V\) of diameter \(<1\), freeze it and all earlier pure open patches, and make it pure in the destination \(b\); the old source \(a\) is indicated below. First clear all \(b\) neighbors of actual \(a\) roots in \(V\) by approaching these roots from actual \(b\) sites (dense in the fixed ball), as in the 242687 opening argument: upper trace gives an exact non-\(b\) candidate, actual \(a\) edge exposure excludes trial \(a\), and the two fixed hard macros exclude trial 1 and 2 by their closed support admission. No touched mate is in \(V\) or an old pure \(b\) patch unit from \(H_b\); all exterior switches are restricted to \(V+S^1\). Single-source switching exact candidates preserves the full current profile.
\[
\begin{array}{c|c|c|c}
S&a\to b &\text{residual a-roof pairs after b clearing}&\text{needed repair}\\
34&3\to4&26&\text{none}\\
35&5\to3&26&\text{none}\\
45&5\to4&26&\text{none}\\
36&6\to3&24,25&25\to24\text{ by }5\to4\\
46&6\to4&23,25&25\to23\text{ by }5\to3 .
\end{array}
\]
For each final-row private pair 25, its roof2 stays 2 under the incoming trace since the old pair 65 has only residual completion 2. (No candidate elsewhere can put it in 1; 2 here is already the fixed hard hue.) Its old roof5 candidate list from the old pair 62 is residual \(\{3,4,5\}\), intersected with the incoming \(b\) palette using roof2 and with the incoming absence of \(b\). This forces exactly 4 (for \(b=3\)) or 3 (for \(b=4\)). Thus the required different exact trial is available at product-a.e. exposed 5 roof. Otherwise trace mass would give a forbidden incoming triangle; a genuinely pure frozen old 5 point would be kept by its open margin and leads to the same contradiction, so the roofs to change are unfrozen. Perform the single-source exterior roof sweep at current exact scores, still in \(V+S^1\), then fill \(V\) by switching \(a\to b\). All residual \(a\)-triangles are now also allowed for \(b\), all guard 1 palettes are automatic, and no \(b\) mate remains.

For triple chart 345, freeze the full small ball \(V\) and earlier pure patches, and apply the fixed-mark one-pass support sweep to remove all of \(\{3,4,5\}\) from \(V+S^1\). Each source has current actual support in every root neighborhood inside the frozen ball, and exact old-support admission excludes 1 or2 trials at every such source (they are the fixed hard phases). Enforce each previous no-source-on-the-\(V\)-shell test at the next stage. In the final annulus only 1,2,6 remain. Each of the three possible roots 3,4,5 allows all complementary rooted pairs on 1,2,6: palettes through 1 are automatic, and every required non-1 palette \(236,246,256\) is in the table. The proposed fill of \(V\) with one of its original hues is exact after no same-hue neighbors remain on its shell, and \(V\) itself is unit-free.

Every operation changes only \(V\cup(V+S^1)\), area \(\le\pi r^2+4\pi r\) at its radius \(r<1/2\). Iterate the standard countable basis with summable radii, leaving all created genuine pure patches fixed and using new chart lists in the current partition. The eventual coloring a.e. exists by Borel–Cantelli, remains weakly proper with all original profile laws by Fubini and eventual pointwise agreement on all sites of a motif, and shares the hard original-normalized phases \(A_1,A_2\) and their exact supports. It has dense genuine pure open union.

## 4. The exact boundary condition

Let \(F_i=\overline{O_i}\) in this one dense-open profile sample. Only 2 among residual hues has a nonbipartite pruned link after removing guard1. The partial topological guard veto gives \(\partial F_1\subset F_2\): at nearest exterior boundary points of a ball inside \(\operatorname{int}F_1\), a whole exterior neighborhood has only open residual hue2, by the persistent \(>120^\circ\) guard-free arc; those nearest boundary points approximate every boundary point. In fact the same arc argument works for all roots in a small radial collar of the distance \(r\) from that ball center, because the arc estimates are rotationally invariant in center radius; in that collar all original actual open hues are 1 or2. The actual collar is a.e. a 1/2 host as well: its dense open union of 1/2 patches implies the closed \(F_1\cup F_2\) covers the collar, it is contained in \(H_1\cup H_2\), and the two hard phases fill \(H_1\cup H_2\) a.e. No equality \(F_i=H_i\) is presumed.


## 5. The boundary-circle contradiction

In any dense-open proper minimum \(k\)-color sample, **every two distinct hues have a genuine open unit edge**. For if \(i\) and \(j\) had no such edge, merge them on the dense union of originally pure open regions. All unit edges there are still proper with \(k-1\) colors (exact old same-hue unit edges between two genuine pure-open regions are impossible). A finite \(k\)-chromatic planar unit graph can be translated entirely into this dense open set by the nonempty intersection of finitely many translates of it, contradiction. For six use the already known finite non-5 graph by ordinary lower bound and finite graph compactness. This argument needs neither an explicit graph size nor a phase support equality.

In this very same dense-open m120831 sample, choose \(x\in O_1,\ z\in O_2\) with \(|x-z|=1\). The open-to-closure unit exclusion for actual open 2 gives
\[
             S(z,1)\cap F_2=\varnothing.
\]
Since \(\partial F_1\subset F_2\) by partial pruning (§4), \(S(z,1)\) misses \(\partial F_1\). The circle is connected and contains \(x\in\operatorname{int}F_1\), so the whole circle lies in \(\operatorname{int}F_1\). But \(\operatorname{int}F_1\) has **no exact unit pair** (the general open-phase closure observation in the guard veto: would approximate one endpoint by \(O_1\) and shift the other endpoint inside that interior by the same displacement). The circle has \(60^\circ\) unit chords, contradiction.

This proves full exclusion of intact profile 120831 in weak six-colorings, hence also ordinary ones by [palette-preserving transfer](universal-six-palette-transfer.md). More generally in a dense-open minimum sample no omitted hue can have exactly one exceptional remaining hue whose pruned link is nonbipartite, by the same arguments. No local finiteness, equality \(F_i=H_i\), actual 346 triangle construction, or continuum extraction is needed. 
