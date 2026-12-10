# The distinct five-pair profile 243583 forces an exclusive marked core mono

*Research note developed with GPT-6.2 Astra Ultra; independently checked within the project and not peer reviewed.*

Let the allowed triangles be exactly contained in
$$
 M=\{123,124,125,126,134,135,136,146,156,234,236,245,256,345,346\}.
$$
Equivalently the omitted palettes are $145,235,246,356,456$. Using zero-based bit indices of lexicographic triples, its mask and minimum under all hue permutations is $243583$. Its five doubled complementary pairs are $125/346,\ 126/345,\ 134/256,\ 136/245,\ 156/234$. The distinct 245691 result used missing $125,136,246,356,456$ and interchanged the center/mate hues.

**Theorem.** Every ordinary proper coloring using only the above allowed triangle palettes has a unit wheel centered at actual 5 with one parity monochromatic in literal hue 1 or 2, and with **one or two actual 6 sites** in the other parity. This includes a finite exact ordinary consequence by compactness. It does not exclude the full profile.

Let $N_\ast$ mean avoidance of this exclusive marked core-mono motif, globally or on a fixed ball, with the usual pose-a.e. interpretation for a weak sample. Set $g=5$ (guard) and $h=6$ (mate). The rooted link is $L_5=\{12,13,16,24,26,34\}$: a square $12,13,24,34$ on four labels plus $6$ joined to the endpoints $1,2$ of one edge. The proofs of the selector, the circle-product law, and the clustered-mate contradiction in [245691 exclusive core mono](five-pair-245691-exclusive-core-mono-remote-repair.md) §§1,3 use only that graph shape after exchanging the names of $g,h$ and potentially exchanging the two other core hues. For the selector also use the full core triangles $123,124,134,234$ and the bipartite $C_{56}=\{12,13,34\}$. Thus the conditional algebraic pair law gives ordinary-to-weak transfer of $M+N_\ast$; weak product compactness and its hard-only guard and mate indicators hold as in that note. No transfer of openness is assumed.

## 1. General priority opens guard 5; two directed support nulls

Run full-law rank $1<2<3<4<5<6$ in a hypothetical global $N_\ast$ sample. The complete common-link overlap upper lists (all labels, not just later) are
$$
\begin{array}{c|rrrrrr}
 i&1&2&3&4&5&6\\\hline
 {\rm allowed\ trial\ labels\ upper\ bound}&134&2346&1235&1246&35&246
\end{array}
$$
where actual plus rivals is written as a digit string. A nonactual trial pairing not in the row has a bipartite common link and is impossible outside a planar null set by the marked odd-link test. In particular $C_{12}=\{34,36,56\}$ is bipartite, so literal1 and 2 never serve as distinct trial alternatives to each other on a positive planar set. All wheel-role scores include $N_\ast$; finite rank closure in descending cones and a single small-diameter patch make earlier full alternatives unavailable almost everywhere. The open-guard retained rows $K(5,i)$ under this order are
$$
\begin{array}{c|l}
1&12,13,24,26,34\\
2&12,13,16,24,34\\
3&12,16,24,26\\
4&12,13,16,24\\
6&12,13,24,34 .
\end{array}
$$
Each row except $i=3$ is bipartite. The $i=3$ row is in $L_3$, making $3$ a triangle-legal trial at an actual5 ghost mark in $H_3$. Every old-guard-5 exit is safe for $N_\ast$: no new guard center, and old hue5 cannot have been a rim hue around an unchanged 5 center. Thus priority excludes this ghost too. The retained row mechanism is [the full-score guard opening](five-pair-245691-global-marked-mono-wheel.md) §2, with all co-degrees recomputed from the current $M$, not a palette-preserving recoloring assumed to respect $N_\ast$. We obtain a hard guard $A_5=O_5$ modulo null sets, and a genuine small pure-5 ball $B=B(o,r)$, $0<r\le1/40$, by weak no-five.

Two other directed support facts hold **for every weak full $M$ sample**, without a higher law or priority assumption on the starting partition. Indeed freeze any disk of diameter less than one and use the stated exterior-only order; the retained rows $K(6,1)$ under $231456$, and $K(6,3)$ under $124536$, are respectively $13,23,25,34$ and $12,14,15$, both bipartite. This is the frozen-disk marked odd-link argument from the 245691 guard prerequisite. A countable disk cover yields
$$
             |A_6\cap H_1|=|A_6\cap H_3|=0.
$$
These rows are reproducible as follows: for each old edge $ab\in L_g$, retain it in $K(g,i)$ just when some $a'b'\in L_i$ has $a'$ in the table's own-or-later list at $a$ and $N(gb)$, and $b'$ in the corresponding list at $b$ and $N(ga)$, where $N(xy)=\{z:xyz\in M\}$. The two slots use marginals of the same approaching-root sequence; no independence of angular samples is used.

## 2. Common marked opening preparation

Minimize strictly positive integrable weighted $A_6$ mass in all weak $M+N_\ast$ samples on $B$ while freezing the **entire hard guard phase $A_5$** from §1, not merely the ball. The selector gives attainment as in the other orbit: it retains the deterministic guard indicator, and its selected 6 indicator is at most the limiting marginal. The two directed support nulls of §1 and exact $H_5\cap(B+S^1)=\varnothing$ leave only competing supports 2 and 4 at actual6 mates in the shadow.

Fix $i=2$ or $i=4$. Suppose there is positive $C=A_6\cap H_i\cap D$ in a disk $D=B(d,\delta)\subset B+S^1$, $\delta\le1/40$. Freeze $D$ and terminalize only old $i$ outside $D$ via exact full trials among its allowable non-$i$, non-6 destinations: $3,4$ for $i=2$, and $1,2$ for $i=4$. These choices preserve the entire guard phase and all mate6 mass. The exterior score descent is the one in the prior variational proof; $C$ and the original approaching $i$ witnesses in $D$ are unchanged. At typical $x\in C$ the angular upper traces of nearby typical actual $i$ roots $x_n\to x$ omit $i$ at unit radius. An old $i$ unit neighbor of $x$ thus needs a non-$i$ exact full trial; 6 is vetoed by the old unit mate6 at $x$, the only other trials by exterior terminality. Consequently $x$ has zero unit-$i$ exposure pose-a.e. on $C$.

Take a tested genuine guard $p\in B$ with $x=p+u$, set $R=R_{\pi/3}$, $s_j=p+R^j u$, $y=s_3=2p-x$. The two primary rails $s_1,s_5$ must be **the same literal bit**
$$
                 b_i=1\text{ if }i=2,\qquad b_i=2\text{ if }i=4 .
$$
Indeed old $56$ forces each into $\{1,2\}$, and their full retained alternatives are kept in the same pair by the original triangles at the old 56 hinge. The bipartite $C_{12}$ makes either old literal bit hard in the full upper traces. For the moved $i$ root near $x$, the true guard, fixed in its open margin anglewise, requires the roofs in $N(25)=\{1,4,6\}$ for $i=2$, or $N(45)=\{2,3\}$ for $i=4$. Their intersections with $\{1,2\}$ are exactly the singleton displayed. This argument also works for **all the actual 5 neighbors of the mark**, not just those in $B$, because the frozen 5 phase is hard globally. Pose reanchoring ensures no exceptional-site interpretation of a weak forbidden direction.

**There is no double-mono involving marked $x$ and $p\in B$.** Otherwise even slots are all old6 and odd slots all $b_i$. Each old flank6 is hard6 in the moved angular traces: its only non-6 trials 2 or 4 would make the original odd mono exclusive, with the same old marked $x=6$ surviving. The odd antipode $s_3$ has only $\{1,2\}$ candidates by the old guard and old adjacent flank6, and cannot change its literal bit by $C_{12}$. Both primary rails are already hard $b_i$. At moved $x_n=i$, the two flank6 sites would still trigger the law while odd slots would all stay $b_i$, now exclusive. This contradiction excludes the original double-mono poses. In all these upper-trace uses finitely many component angular failures tend to zero along one sequence, the true-guard margin persists anglewise, and null sets for full score tests are pulled back by the usual reanchors; see the earlier marked variational proof.

## 3. The two directed clearances are not the same operation

**Rival 4.** The exact link has $L_6\setminus4=\{12,13,15,23,25\}$; the only edge not in $L_4$ is 15. This edge is absent pose-a.e. at the marked $x$: it would be an old genuine 5-neighbor with a roof1, whereas on the mark every such roof is hard literal2 by §2. All 5 sites were frozen, so this also applies after the exterior old4 changes. Along with zero unit4 exposure this makes $x:6\to4$ a triangle-legal trial throughout the mark. Switch the whole mark in $D$. A wheel sees at most one such change, adds no guard or mate and cannot create a core mono of any hue by placing 4. It could only unmask an existing **double** mono by changing a 6 to 4; that possibility was just excluded for the marked $x$ at centers in $B$. Thus the switch is safe and decreases weighted 6 mass, contradiction.

**Rival 2.** Here $L_6\setminus2\subset L_2$, and exposure to 2 was cleared. A central $6\to2$ could create a fresh even core mono when the old antipode $y$ was another 6, so first prepare the following remote trial. If $y=6$, then $s_2,s_4$ are literal2: they must be 1/2 as roofs from the other old 56 base, and are each adjacent to a primary rail1. Their traces stay hard2 because they are exterior to $D$, old2 trials 3/4 are terminally disallowed, and trial6 conflicts with the original $y=6$. Along the same moved $x_n=2$ sequence the old primary rails stay hard1. Moved $y_n=6$ would therefore realize exclusive even mono2 (the sole odd 6, with two primary1 rails), in violation of the law on $B$. Full angular upper trace at radius 2 gives a non-6 trial at the old $y=6$. Of its only rivals 2 and 4, 2 conflicts with the original flank2, leaving the **exact full trial4**. Thus almost every marked old antipodal-6 pose has an eligible old $y=6\to4$. There is no claim that antipodal 6 is absent before this repair.

Let $T=B(2o-d,\,2r+\delta)$. It contains every such antipode. Both $D,T$ have diameter $<1$ and are separated by at least $2-4(r+\delta)\ge9/5>\sqrt3$. Simultaneously switch all actual6 sites of $T$ admitting exact full trial4 to 4, and all of $C$ to 2. Edges and unit triangles see at most one change and obey exact old trial scores, as does any tested wheel with only a remote change. A wheel with a central change and any remote change has the two changes at opposite rim sites (only possible distance $>\sqrt3$); the primary rails stay 1, since they are not changed. If its old antipode was 6 it is repaired to 4 pose-a.e. by the preceding argument. Any surviving 6 is therefore at an even flank, precluding new even mono2. An odd core mono cannot be newly created by a remote 4; if it is unchanged and marked, it would already have been exclusive or it would have been an old double mono, both excluded at the original central mark. This also checks wheels with just a central change. Thus the simultaneous switch is safe, strictly decreasing weighted 6 mass. Neither clearance assumes equality of support sets and actual phase sets beyond the already hardened guard and the eventual resulting mate.

The two contradictions prove the required support nulls, hence $A_6=O_6$ a.e. on $B+S^1$ in the variational minimizer.

## 4. Finish and scope

With both true-open phases on this shadow, apply the circle-product/cluster argument of the exclusive 245691 theorem with $5,6$ exchanged and the core square $12,13,24,34$. Its equation on a true hinge is still “antipode outside literal 1/2” equals “both flanks not a mate”: if neither flank is a mate and the antipode is a bit, the bipartite even-length residual paths give an exclusive core mono. The localized no-opposite-antipode input uses only the square-plus-mate link, the two binary roofs, and hard mate on the same ball's shell. The opposite-style and rotor flags thus give the impossible no-singleton open mate class by the same three site-freezing fields. The hypothetical weak global $M+N_\ast$ sample therefore does not exist. Transfer in §1 and finite-coordinate compactness give the claimed ordinary and finite statements.

The two profiles share the local square-plus-mate link, hard-only selection and terminal two-disk method. Their clearance proofs are genuinely different: 245691 excludes actual antipodal mates and repairs double mono by an old core switch; 243583 excludes marked double mono and repairs potentially surviving antipodal mates by a second old-mate exit. No universality over the other completed profiles is claimed.
