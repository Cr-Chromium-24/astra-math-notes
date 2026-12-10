# Dense-open preparation and exclusion of the intact 122847 palette profile

*Research note developed with GPT-6.2 Astra Ultra, independently rechecked within the project, not peer reviewed.*

**Theorem.** Let
$$
 M=\{123,124,125,134,135,136,145,146,156,234,245,246,256,345,346\}.
$$
No ordinary proper six-coloring of the plane, or weak measurable proper six-coloring, has all of its unit equilateral triangle palettes in $M$. This is the intact fifteen-face profile whose minimum mask under label permutations is $122847$ (written mask $255991$, orbit size $360$). We keep the written labels throughout. The five doubled complementary pairs are $125/346,134/256,135/246,136/245,156/234$.

The [universal ordinary-to-weak transfer](universal-six-palette-transfer.md) keeps any fixed allowed triangle palette family. The new material below is the exact same-profile dense-open preparation, followed by a checked application of the genuine one-slot reconfiguration and support-compatibility rule. No hard globally open hue is required.

## 1. Short chambers have a limited support alphabet

In a full weak $M$ sample write $A_i$ for measured hue $i$, $H_i$ for its essential closed support, and $O_i$ for the largest genuinely pure open $i$ phase. A genuine point of hue $i$ is at exact unit distance from no $H_i$ point. We use the established angular upper-trace, exact one-site score and frozen-exterior priority machinery, with their profile-specific requirements spelled out here.

Write $L_i$ for the graph of peripheral pairs permitted with root $i$, and $N(ij)$ for the co-degree allowing a third hue. An exact trial at a current site is a hue satisfying all reanchored unit and triangle tests angular-a.e. The marked odd-link theorem implies that the upper lists of old-or-trial hue, on positive area, are
$$
        T_1=124,\ T_2=12356,\ T_3=235,\ T_4=145,\
        T_5=23456,\ T_6=256 .
$$
These are obtained by excluding distinct $i,j$ whenever the common link $L_i\cap L_j$ on the other colors is bipartite. All reanchored score exceptions are null on the finite pose tests, so these are valid upper lists for angular comparisons at typical marked roots.

In a frozen chamber compare a marked actual $b$ root in $H_a$ with approaching actual $a$ roots from the same chamber. An old pair $xy\in L_b$ is retained only if there exists an **ordered** $(u,v)$ with $uv\in L_a$, $u\in T_x\cap N(by)$, $v\in T_y\cap N(bx)$. The old co-degrees here come from reanchoring the exact trial at one peripheral site with the *other original site* and original root $b$ fixed. The mark comparison transfers both peripheral sites along the same approaching sequence; no independence of the two angular slots is used. If all the possible ordered alternatives force $u=j$, then the corresponding old $x$ site must have an exact trial $j$ at a.e. such old pose. If a site is genuinely open, its actual hue is fixed in such angular upper traces by the usual open margins. In particular a required altered trial cannot occur from a frozen genuine patch.

For a universal support-null proof one may first run ordinary exact priority outside a small frozen root disk of diameter less than one. The order-truncated lists delete earlier trial hues in this particular exterior-normalized sample. The disk's actual root marks and approaching witnesses stay unchanged there and its entire unit shell is exterior. Let $K(b,a)$ denote the same retained-row test with these own-or-later exterior lists. If $K(b,a)$ is bipartite, a positive mark $A_b\cap H_a$ in the disk contradicts the marked odd-link theorem. The following checks exclude seven **undirected co-support pairs on any open chamber** (the first column is directed):
$$
\begin{array}{c|c|l}
(b,a)&\text{external priority}&K(b,a)\\\hline
(1,3)&123456&24,34,45,46\\
(1,5)&123456&24,34\\
(6,1)&213456&13,24,25,34\\
(2,4)&123456&13,14,15\\
(3,4)&123456&12,14,15,16\\
(6,3)&123456&13,14,15,24\\
(6,4)&123456&13,14,15,24,25
\end{array}
$$
Each row is bipartite. These exterior normalizations are separate hypothetical operations to prove a directed null in the original sample, not preparations that need to be installed simultaneously.

The complement of the finite union $\bigcup_i\partial H_i$ is dense open. In any small connected ball $V$ there the support list is constant; each listed hue has positive area in every subball, and unlisted hues are null there. The surviving co-support pair graph is
$$
 12,14,23,25,26,35,45,56.
$$
Its only triples are $235,256$; there is no larger clique. A singleton chamber is already genuine. Thus it suffices to open those eight pairs and two triples.

## 2. Exact local absorption in every nonpure chamber

Take $\operatorname{diam} V<1$. To absorb $b$ into a listed target $a$, mark all $A_b\cap V$ and freeze $V$ during the following exterior operations. The continuing actual $A_a$ in $V$ has full support throughout $V$, so the just-described ordered comparisons apply in each current sample. Without exterior rank restrictions use the full $T$ lists above. Every exterior operation below:
* changes one old phase only, at eligible exact score sites inside $V+S^1$;
* avoids all currently genuine open patches;
* fixes the complete mark and all of $V$.
A simultaneous edit of one old phase preserves all weak edges and palettes: at most one of its sites is in any pose-typical unit edge or triangle, and the chosen score tests that site in every role. Exterior eligibility is measurable. Required changes cannot be hidden inside frozen genuine patches because the upper trace there retains the actual label exactly.

A common final step is to clear old exterior target $a$ from the marked angular shells: incoming actual $a$ roots omit $a$ at unit distance, so any encountered old $a$ angular sample has some exact non-$a$ alternative. It cannot be $b$, as the actual central $b$ is its unit neighbor. These needed alternatives are not in frozen genuine patches (an open $a$ point cannot be unit from the marked $H_a$ site). Choose any such exact alternatives, except for the explicit preference in one case below. Once the remaining peripheral pairs fit $L_a$, fill all old $b$ sites in $V$ by $a$, a legal central simultaneous switch. No operation changes a previously genuinely pure patch.

**Four direct absorptions.** Retained old pairs and the possible final pairs after the common clear are:
$$
\begin{array}{c|l|l}
 b\to a&\text{retained old pairs}&\text{after clearing }a\\\hline
2\to1&13,15,34,45,46,56&34,45,46,56\\
6\to2&13,14,15,24,25,34&13,14,15,34\\
5\to4&12,13,16,24,26,34&12,13,16,26\\
6\to5&13,14,15,24,25,34&13,14,24,34
\end{array}
$$
For instance old edges containing $a$ are changed by replacing it with any candidate of $T_a\cap N(by)\setminus\{a\}$ for the other old neighbor $y$. All listed final pairs are in the target link.

**Absorb $2\to3$.** The only bad old edge not fixed by directly clearing 3 is $56$. Its sole ordered witness is $46$, so first sweep exterior old 5 with exact trial 4 to 4. Old $56$ changes to $46$ wherever relevant, and the only other new edge can be $14$ from $15$ (edge $45$ cannot change to a repeated $44$). No $56$ is added. Clear old 3: old $13$ becomes $15$, and old $34$ becomes $45$. The remaining peripheral list lies in $L_3$.

**Absorb $5\to3$.** The only bad old edge surviving a direct clear is $26$. Its only ordered witness is $16$, so first sweep exterior old 2 with exact trial 1 to 1. Old $26$ becomes $16$, and the only other new pair can be $14$ from $24$ (old $12$ cannot change to a repeated $11$). All old $26$ has gone; clearing old 3 changes $13$ to $12$ and $34$ to $24$. The resulting pairs fit $L_3$.

**Absorb $5\to2$.** Initial retained old pairs are $12,13,14,24,34$. First sweep exterior 1 with exact trial 4 to 4. It may create $24$ and $34$, not any unlisted edge. In the current sample a surviving old $12$ has ordered alternatives $13,43,46$: if that old 2 site has no exact non-6 exit, it cannot take 3, and the associated old 1 must have exact trial 4. This cannot happen on a positive marked pose family. A frozen genuine old 1 cannot have the required altered trace; at a still exterior old 1, eligibility for trial 4 was unchanged by that previous sweep, because it changed only old phase 1 and an old phase-1 site's original exact unit shell avoids its own phase a.e. Thus every such required old 1 would already have changed if eligible. Clear all exposed old 2 now, preferring any legal non-6 exit. At old $12$ the resulting pair is $13$; at $24$ any exit is 1 or 3 and produces $14$ or $34$. Old $13,14,34$ also fit $L_2$. This is a current-sample score preference; it does not prescribe the roofs of different roots independently.

**Absorb $4\to1$.** Initial retained old pairs are $13,15,16,23,25,26,35,36$. First sweep exterior 2 with exact trial 3 to 3. In the retained list this creates only $35,36$; a repeated $33$ on old $23$ is not legal. In the current sample a surviving old $26$ has alternatives $25,35,36$; unless the old 6 can take the exact trial 5, the old 2 must take 3. It either would already have been swept (trial 3 cannot change at an unswitched old 2 when only its own old phase was edited) or is a frozen genuine old 2 whose trace cannot change. Thus sweep exterior 6 with exact trial 5 to 5; this removes all old $26$, and also all old $16$, whose only ordered alternative is $25$. The new edges are among $15,25,35$ from $16,26,36$. Finally clear exterior 1: old $13,15$ produce $23,25$ respectively (alt 1 can only take 2 here since actual 4 is the fixed neighboring root). Every remaining pair fits $L_1$.

Use these operations as follows: target 1 in $12,14$; target 3 in $23,35,235$; target 2 in $25,26,256$; target 4 in $45$; target 5 in $56$. For a triple, apply the two stated absorptions successively; the target remains present in every subball of $V$, as it is never decreased there. The proofs use only the current palette law and that support property, so they reapply after the first absorption. We have thus opened every mixed chamber in a smaller ball.

**Dense synthesis without a triple weak-limit assumption.** Enumerate a countable open basis. If an open basis element already contains a genuine patch, keep it. Otherwise choose such a $V$ inside it of radius $r_n<2^{-n-4}$, purify it, and keep all existing genuine opens thereafter. A stage edits only $V\cup(V+S^1)$, whose area is at most $\pi r_n^2+4\pi r_n$. The sum is finite, so by Borel–Cantelli the phases stabilize at a.e. spatial point. For each tested unit/triangle template the finitely many site evaluations avoid the exceptional spatial set for pose-a.e. poses by spatial translation at each fixed angle. On those poses all their sites stabilize, so the final coloring obeys their intact weak laws (exclude also the countable union of the stages' pose-null sets). Thus the limit preserves every protected patch and has dense genuine fine opens. There is no hard-marginal hypothesis or higher-order moment continuity in this synthesis.

## 3. The true wheel screen for the intact profile

Apply the generalized local-list compatibility obstruction and two-ambiguity topology of the separate 243583/245691 full exclusions. In a dense-open sample, a genuine root hue 2 exists: translate a fixed finite planar unit graph of chromatic number at least six into the dense genuine opens; at these exact genuine sites its edges remain proper, requiring every hue. Work in a genuine root-2 ball.

At a one-slot boundary with fixed genuine adjacent rims $a,b$, the varied slot's spatial allowed list is $S=N_{L_2}(a)\cap N_{L_2}(b)$, a.e. in a whole position ball because a full angular interval retains the true triangle margins. Join two hues of $S$ unless at least one of their two pruned links $L_i\setminus j,L_j\setminus i$ is bipartite. An edit across components of this finite compatibility graph is impossible: the boundary of the regular closed union of true supports of the departing component would locally be in the union of incompatible cross-support intersections, producing a compact separator continuum; every such intersection forbids a continuum by the bipartite wide-arc veto. (For this reasoning and the topology below use the previous fully proved dense-open statements, not any conull assumption.)

For this profile
$$
 L_2=\{13,14,15,34,45,46,56\}.
$$
The following are the **only** neighbor pairs with disconnected local compatibility, and their allowed group pieces:
$$
       44:\quad \{1\}\mid\{3,5,6\},\qquad
       45:\quad \{1\}\mid\{6\},\qquad
       55:\quad \{1,4\}\mid\{6\}.
$$
The replayer below checks these rows and the exact finite word graph. Its 668 indexed cyclic walks have no state reconfiguration-connected to its one-index rotation when forbidding the displayed cross-piece edits.

Here is why the screen transfers to the plane rather than to merely frozen words. A connected root-2 ball times angles has dense wholly genuine poses. If some different word components occur, regularize the open pose set of one class by the interior of its closure. Any relative boundary pose must have two undecided rim sites: with at most one, there would be a protected one-slot edit between components, forbidden by the true support compatibility argument. The dense-topological two-ambiguity lemma now rules out such a boundary. On a Baire patch fix the two nonpure slots, reanchor at one in a position-angle box; for dense positions where that first slot is pure the connected angle fiber has a single side. The planar separation of the two sides then yields an entire compact continuum of boundary fibers, forcing the second nonpure set to contain that continuum plus a circular arc. This has interior, contradiction. Hence every genuine pose has the same component, while rotating by $60^\circ$ reindexes the same six sites to a different component. This concludes the full 122847 obstruction.

## 4. Exact replay of the allowed word and chamber data

Run `python3 verify_122847_full_exclusion.py` with the [standalone checker](verify_122847_full_exclusion.py). It verifies the relabeling, support lists, finite route tables and wheel graph with the Python standard library.
