# The intact sixteen-face profile 261111 is impossible

*Research note developed with GPT-6.2 Astra Ultra, independently rechecked within the project, not peer reviewed.*

Let $M$ contain all distinct-label triangle palettes on six names except
$$
                     126,\quad234,\quad356,\quad456.
$$
There is no ordinary proper or weak measurable six-coloring whose unit triangle palettes are contained in $M$. This excludes the canonical six-complement-pair orbit $261111$, not general six-colorings. The decisive preparation is a palette-preserving dense-open normalization for this sixteen-face profile; no additional wheel avoidance, pure-phase regularity, or inherited subprofile restriction is assumed. It is a strict coface, up to relabeling, of the earlier fifteen-face profiles [245691](five-pair-245691-full-exclusion.md) and [243583](five-pair-243583-full-exclusion.md). The known exclusions of those profiles do not imply this exclusion of their larger allowed family.

All weak tests are pose-a.e. Let $A_i$ be the measurable phase, $H_i$ its closed essential support, and $O_i$ its genuine pure open set. Write $L_i$ for the rooted palette link and $N(ij)=\{k:ijk\in M\}$. An exact trial at a spatial position is a replacement passing all reanchored unit-edge and triangle tests in almost every angle. We use the earlier [243583 dense-open normalization](five-pair-243583-dense-open-genuine-exclusive-witness.md) for the exact upper traces, marked common-link overlap and frozen exterior score mechanism, not for any of its own profile-specific table assertions.

## 1. Pure guard and admissible chamber lists

The full possible trial upper lists, including the old hue, are
$$
\begin{array}{c|rrrrrr}
a&1&2&3&4&5&6\\\hline
U_a&1256&1234&2345&2345&13456&156 .
\end{array}
$$
Indeed a distinct pair $a,b$ can occur as old hue and admissible trial on positive area only if $L_a\cap L_b$ is nonbipartite, by the marked odd-rooted-link theorem. Use priority $2<1<3<4<5<6$, freezing all old genuine pure patches. For a mark of actual hue $b$ in $H_a$, compare with nearby typical actual $a$ through the simultaneous ordered upper-trace test. Each old edge $xy\in L_b$ is retained in $K(b,a)$ only if $pq\in L_a$ for some $p\in U_x\cap N(by)$, $q\in U_y\cap N(bx)$, with own-or-later priority at each old site. Frozen genuine angular sites have singleton upper traces, so do not enlarge these rows. Exact trial priority itself is obtained by the usual weighted descending cones: a single small patch would decrease the rank if an earlier full trial remained on positive area, and a monotone finite label sequence preserves pose laws by Fubini.

For $b=6$ in that priority the rows are
$$
\begin{array}{c|l}
a&K(6,a)\\\hline
1&23,24,25,34\\
2,3,4&13,14,15,23,24,25\\
5&13,14,23,24,34.
\end{array}
$$
Rows for $a=2,3,4$ are bipartite; those for $1,5$ are in $L_1,L_5$, respectively. The first three marks are impossible by the marked odd-link theorem. The remaining marks would admit the earlier $a$ exactly, since the row omits $a$ and is contained in $L_a$; the whole almost-everywhere angular link test includes the unit-neighbor veto. This contradicts terminality on those nonpure sites. Thus $A_6=O_6$ a.e. Preserve all current pure patches when repeating this rank step later.

There are the additional unconditional directed support nulls
$$
       |A_3\cap H_1|=|A_4\cap H_1|=|A_2\cap H_5|=0 .
$$
For these, freeze an arbitrary disk of diameter $<1$ at the mark, normalize its exterior, and use the respective bipartite $K$ rows
$$
\begin{array}{c|c|l}
(b,a)&{\rm exterior~order}&K(b,a)\\\hline
(3,1)&213456&12,14,25,26,45,46\\
(4,1)&213456&12,13,25,26,35,36\\
(2,5)&123456&13,14 .
\end{array}
$$
The first two are bipartite (for the first, sides $156\mid24$ on its incident labels; mirror $3,4$ for the second). The small-disk frozen mark is untouched, and its unit shell lies outside, so the marked odd-link theorem yields nulls in the original sample by a countable cover. These comparisons do not require phase6 already hard.

Inside a small connected ball $V$ avoiding all essential-support boundaries, the present support list is constant and each listed hue has positive mass in every subball. Such balls exist inside every nonempty open set by finite nowhere dense exclusion. If support6 occurs, its hardness makes the chamber pure. Otherwise simultaneous support pairs $13,14,25$ are forbidden by the directed nulls above. The maximal cliques of the remaining support graph on $\{1,\ldots,5\}$ are
$$
                     12,\qquad15,\qquad234,\qquad345 .
$$

## 2. Exact local chamber repairs

Take $\operatorname{diam} V<1$. To absorb $b$ into a present $a$, freeze $V$ while working outside, and keep every currently genuine pure open patch protected. All marked $b$ sites are in $H_a$, and their angular upper traces of approaching actual $a$ centers give a retained row. In this row use the nonordered $U_x$ above except $U_6=\{6\}$, justified by the current hard6. At actual old-edge $xy$ a feasible ordered pair satisfies
$$
 p\in U_x\cap N(by),\qquad q\in U_y\cap N(bx),\qquad pq\in L_a.
$$
This respects individual old co-degrees at the original other endpoint. A required new alternative at an old angular site is genuine as an *exact trial*, not just allowed by an isolated palette: when all possible projected retained pairs force that alternative, the upper trace makes it admissible at the old site pose-a.e. If the slot is a genuine protected open, the trace is singleton, so a forced different alternative is never assigned there. The old $a$ exposed to the mark always has some exact non-$a$ exit, because the approaching $a$ roots omit $a$ on their unit shells, and old actual $b$ blocks trial $b$ by unit propriety. No such old $a$ site can be genuinely open $a$ at exact unit distance from $H_a$. These statements use the same angular upper-trace and reanchoring quantifiers as the cited preparation.

Each exterior operation sweeps one old source phase, restricted to $V+S^1$ and outside protected opens; the measurable exact trial scores specify eligibility and any priority preference. A pose-a.e. edge or triangle sees at most one changed site from one old phase, so this is a valid global simultaneous switch. After each auxiliary sweep use the refreshed actual local link bound at the same frozen mark. If no $a$ is left on its shell and the resulting root rows fit $L_a$, fill the whole old $b$ set in $V$ by $a$. This also preserves all laws and protected opens (a genuinely pure old $b$ patch cannot occur in the mixed constant-support chamber).

The precise route table is:
$$
\begin{array}{c|l|l}
b\to a& \text{old retained edges before repair}
       &\text{bound after all exterior repairs}\\\hline
2\to1&13,14,15,35,36,45,46,56&35,36,45,46,56\\
5\to1&12,13,14,23,24,34&23,24,34\\
3\to2&12,14,15,25,26,45,46&14,15,45,46\\
4\to2&12,13,15,25,26,35,36&13,15,35,36\\
4\to3&12,13,15,16,25,26,35,36&12,15,16,25,26\\
5\to3&12,13,14,16,23,24,26&12,14,16,26.
\end{array}
$$
All final rows are in the intended $L_a$. Here is the full route description.

* **$2\to1$.** Clear old1 to any exact exit. At old13,14,15 the available exits are within 5/6, with equality exclusions; they create only 35,36,45,46,56. The already safe old edges are unchanged. This one operation can add 6, only *after* the last hard6 comparison, and this route is used only in the pair chamber $12$. Then run rank opening again outside all genuine opens including the new chamber, so the previously hard genuine $O_6$ is retained and the newly sampled 6 becomes hard again.
* **$5\to1$.** For old12 the only possible ordered alternatives are 63,64, so its old2 must have exact3 or4. First sweep eligible old2 to 3/4. Old12 changes to 13/14; old23/24 if altered become 34; no new12 appears. Now old1 exposures are only on 13/14; their only possible non-1 exit is 2. Clear them, yielding the stated row. In particular this operation never adds old1 trial6.
* **$3\to2$** (mirror $4\to2$). At old26 the sole ordered alternative is 46 (mirror 36), so the old2 has exact4 (mirror 3). Clear all exposed old2, preferring this special destination when legal. At the other $2$-edges all possible non-2 exits allowed by the old co-degree are safe; at 26 the preferred exit is guaranteed and resolves its only potential bad route. The table uses no 6 addition.
* **$4\to3$.** Clear old3 to any exact non-3 exit. Old13 and35 become 12/15 or25 as permitted by their co-degrees, and old36 must become 26 (the old3 exit to 2 is the only non-3 alternative in $N(46)$); all edges not containing 3 already fit $L_3$. No 6 is added.
* **$5\to3$** (mirror $5\to4$). At old23 and24 the only ordered retained alternative is 14 (mirror 13), so first sweep eligible old2 with exact trial1. The changed old edges can only add 13,14,16; 23 and24 are all removed. No new34 appears. Remaining old3 exposure is only at edge13 (mirror old4 at14); exact exits are 2/4 (mirror 2/3). Clear them to get the displayed final row (mirror $12,13,16,26$). No 6 is added.

For lists within $234$ that include 2, target 2 and fill each of 3 and4 that is present; for the pair $34$, use $4\to3$. For lists within $345$ with 3 present, target 3 and fill each unwanted hue; for the pair $45$, target 4 by the mirror. The separate $12,15$ routes target 1. Under each central fill a target present throughout $V$ stays so, and all non-target supports not yet absorbed stay present there. Thus earlier shell corrections can be recalculated in the actual current sample, without pretending that sequential sweeps preserve old candidate lists. Only the $12$ operation may add guard6, and then no remaining comparison in that chamber needs old hard6.

## 3. Countable synthesis and exclusion

Enumerate a countable ball basis and fill a smaller chamber in every basis window not yet containing a genuine pure patch. Pay no changes to previously genuine pure opens; after each stage, the sixth phase is genuinely hard a.e. and the open sixth phase increases. In the local weak-* limit its indicator is the indicator of this increasing union. Preserve the joint unit-triangle law and recover pair products by weighted-circle compactness. At a triangle the three support lists are pairwise disjoint by unit properness. If 6 is present it has a singleton support, and otherwise the three nonempty lists use at most five labels, so some list is again a singleton. Pair independence of the two other sites then makes every support transversal legal for $M$. Any measurable support selection retains every earlier genuine pure patch, and yields a weak $M$ sample with dense genuine open union. One can instead use the [universal priority-max weak-limit selector](universal-six-palette-transfer.md#3-the-two-transfer-directions); it also keeps all frozen singletons and does not require the limiting guard hard *for this synthesis step*. The hard phase here is needed to justify the local repairs.

For the contradiction, use the [protected local-list compatibility and wheel reconfiguration theorem](five-pair-243583-full-exclusion.md). In a dense-open sample the [finite no-five witness](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex) ensures a genuine hue2 ball by one tiny generic translation of its sites into the dense pure union. At root2, $L_2=\{13,14,15,35,36,45,46,56\}$ is complete tripartite with parts $A=\{1,6\}$, $B=\{3,4\}$, $C=\{5\}$. In a protected one-slot edit with two $C$ neighbors, the local list is $A\cup B$, and **all four** cross pairs are support-incompatible. Exact bipartite deletions are
$$
\begin{array}{c|l}
13 &L_3\setminus1=\{25,26,45,46\}\\
14 &L_4\setminus1=\{25,26,35,36\}\\
36 &L_6\setminus3=\{14,15,24,25\}\\
46 &L_6\setminus4=\{13,15,23,25\}.
\end{array}
$$
Therefore no protected $A\leftrightarrow B$ single-slot edit occurs with two $C$ neighbors. All other legal edits may conservatively be allowed. On proper indexed six-wheel words the old switch-index/sign invariant consequently changes under a one-slot cyclic shift but cannot change through any permitted true one-slot edit. The two-ambiguity topological separator of the cited proof prohibits shifting its value in the connected rotation chart of the pure hue2 ball. Contradiction. The ordinary case follows by the universal palette-preserving transfer for this intact $M$, followed by the proven same-profile normalization.

## 4. A reusable finite sufficient normalization criterion

This construction applies whenever a six-hue profile admits the following finite, symbolic data.

1. **Optional working guards.** A protected priority proves that a selected guard hue (or a simultaneously checked collection) is genuinely hard. Its frozen K rows may have bipartite marked links or fit an earlier candidate. A guard can be used at its singleton upper list during local surgery, but if a stage creates such a hue without certifying new hardness, subsequent actions must not assume hardness until it is restored. Original true patches are always protected.
2. **Chamber screen.** Directed frozen-exterior bipartite K rows omit support pairs. The resulting support compatibility graph bounds each actual constant-support chamber by one of its cliques. A chamber containing a hard hue is already pure.
3. **Certified absorptions.** For each possible residual clique there is a finite elimination sequence toward a surviving present hue, using exact one-source exterior operations certified by upper lists and current rooted co-degrees, followed by short-disk central fills. One sufficient finite format is a directed rooted merge tree in each clique: erase leaf labels toward their next neighbors in turn, all guards still valid. In an auxiliary priority sweep the retained ordered alternatives can certify an *available exact destination* (not simultaneous independence of labels). At an old edge, a proposed destination is safe only if the successor link bound fits after considering every exit the score priority may actually choose. Recompute bounds after auxiliary sweeps; never use an obsolete trial to justify a new switch.
4. **Synthesis.** Provided every round freezes existing genuine opens, the universal fixed priority-max weak-limit selector recovers a dense-open representative for the **same** allowed palette list, regardless of hard phases in the limit. A single hard surviving phase is an alternative simpler packing proof, not required by this last step.

This is a sufficient procedure, not an assertion that every profile has such a locally certified absorption tree. In particular if no exact transition/priority bounds control a needed edge, an arbitrary palette-preserving selector at the limit cannot repair that earlier local step.

## Exact replay

Run `python3 verify_261111_full_exclusion.py` with the [standalone checker](verify_261111_full_exclusion.py). It verifies the palette identity, coface relabelings, chamber calculations and wheel graph.
