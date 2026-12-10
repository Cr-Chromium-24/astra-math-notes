# A cut in the guarded wheel link excludes profile 241647

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

There is no ordinary proper or weak measurable planar six-coloring whose unit equilateral triangle palettes lie in
$$
 M=\{123,124,125,126,135,136,145,146,156,234,235,245,256,345,346\}.
$$
This is the intact canonical fifteen-face list 241647, with five doubled complementary pairs. The proof combines the published universal same-allowed-profile dense-open normalization, protected local-list compatibility, and a finite genuine-domain five-coloring contradiction. No hardness, conull pure union, or marked-wheel prohibition is assumed.

## 1. A general cut-and-compatibility criterion

Given any allowed six-hue profile, let $L_g$ be its rooted link at hue $g$. Two distinct residual hues $a,b$ are **support-compatible** if both $L_a\setminus b$ and $L_b\setminus a$ are nonbipartite. This is the prior [protected local-list criterion](five-pair-243583-full-exclusion.md#1-general-compatibility-rule-for-a-protected-local-list), not an assertion that any compatible pair actually contacts. If a one-slot wheel edit has two fixed genuine neighbors $x,y$ and genuine center $g$, its local list is $S=N_{L_g}(x)\cap N_{L_g}(y)$. A true limiting edit between distinct components of compatibility on $S$ is impossible. The full position-angle chart has the old genuine guard and both neighbors with open margin and gives the stated local list by the actual triangle laws and Fubini.

Suppose the residual labels of $g$ partition into nonempty arms $A,B$ and a separator $C$, with:
* no edge of $L_g$ from $A$ to $B$;
* $C$ is independent in $L_g$;
* for every $c\in C$, its $L_g$-neighbor set has no support-compatible pair across $A,B$.

Then a weak coloring with this allowed profile and dense genuine open union is impossible. This is a sufficient exclusion test after same-profile normalization.

**Finite invariant.** In a proper indexed centered rim word, call a slot a bridge if its hue is in $C$ and its two neighboring hues lie in opposite arms. In any allowed one-slot edit, each existing bridge remains a bridge. Editing the bridge hue itself cannot place it in either arm, because its two unchanged neighbors lie in opposite arms and there are no cross edges. Editing an adjacent arm slot cannot move it into $C$ because it is adjacent to the existing bridge in $C$. To move it to the other arm, its farther neighbor cannot be in its old arm by the cross-edge exclusion. That farther neighbor was not in the opposite arm either, since the old word was proper. If it is in $C$, the local list $S$ is a subset of the bridge's neighbor set, which lies wholly in $A\cup B$ and has no cross-compatible pair. There is then no compatibility path joining the two arms in $S$, ruling out that true protected edit. All other slots cannot affect that bridge. The genuine one-slot allowance is reversible: the fixed neighbors and local lists are identical before and after. Thus no bridge can disappear or be created.

Any rim using both arms has a bridge: in traversing the circle from one arm to the other, a change is possible only through a $C$ slot, and consecutive $C$'s are forbidden. Conversely a bridge uses both. When there is a bridge, record its entire index set as invariant. When there are no bridges, record which single arm occurs. This latter value is also invariant under an allowed one-slot edit: there cannot be a new bridge and hence cannot be a mixed word, while at least three old rim sites are outside $C$, at least two of which are unchanged. An all-$C$ rim is impossible by independence. A nonempty bridge set cannot equal its one-slot rotation, since this would force all six indices to be in the set and contradict the independence of $C$.

**Pass to dense genuine poses.** Within any true pure guard ball $D$, the pose space $D\times S^1$ has dense open wholly genuine wheel poses. Give each such pose the finite invariant above. Invariance under protected one-site edits and the [two-ambiguity theorem](five-pair-245691-full-exclusion.md#4-two-ambiguous-slots-cannot-separate-invariant-classes) make it constant on wholly genuine poses of this connected chart: a boundary of a regularized value class cannot have at most one non-genuine rim site by one-site invariance, and cannot have two by reanchoring the Baire-fixed pair and taking the compact continuum of angle fibers. No use of an a.e. law on a merely dense set is made. If the observed class had bridges, the exact $60^\circ$ reindexing of the same physical wheel would change that invariant, contradiction. Hence each true $g$-ball has wholly genuine wheel rims using only $C\cup A$ or only $C\cup B$, with the choice of arm fixed throughout that ball.

**Dense-domain recoloring.** Put $O=\bigcup_i O_i$, the open dense union of genuine pure phases. For every $x\in O_g$ choose a small pure guard ball $D\ni x$. Any $y\in O$ exactly unit from $x$ is an actual fine hue other than $g$. Place the standard wheel having $x,y$ as center and first rim site, then make an arbitrarily small common translation retaining the genuine hues of $x,y$ and the center in $D$. Some such translation puts the other five rim sites in $O$, because each of their good translation sets is open dense. Thus the hue of $y$ is in the single allowed arm plus $C$ for $D$. In particular each old true $g$ point misses a non-$g$ hue among *all its genuine unit neighbors*. If $O_g$ were empty we already have five labels on $O$. Otherwise recolor every point of $O_g$, independently, to a hue missing from its genuine unit neighbors. These old $g$ points are an ordinary independent set in the unit graph on $O$, by open persistence of any genuine unit conflict. Thus the simultaneous recoloring is a proper pointwise five-label coloring of the dense set $O$. No measurability of this new temporary selector or triangle preservation is needed. Translate one fixed finite unit-distance graph of chromatic number at least six entirely into $O$, possible by a finite intersection of open dense translates. It would inherit a proper five-coloring, contradiction.

One can screen the cut condition graph-theoretically. For an independent set $C$ in $L_g$, remove it, then add edges between support-compatible pairs of vertices in the remaining graph that have a common $L_g$-neighbor in $C$. If this augmented graph is disconnected with at least two nonempty parts, any split between its components supplies $A,B$ above.

## 2. The exact 241647 application

In the written canonical labels above,
$$
 L_6=\{12,13,14,15,25,34\}.
$$
Take $C=\{1\}$, $A=\{2,5\}$, $B=\{3,4\}$. The root link is exactly two triangles sharing hue 1. The four cross pairs fail support compatibility by the following bipartite prunings, each an even 4-cycle:
$$
\begin{array}{c|l}
23&L_3\setminus2=\{15,16,45,46\}\\
24&L_4\setminus2=\{15,16,35,36\}\\
35&L_3\setminus5=\{12,16,24,46\}\\
45&L_4\setminus5=\{12,16,23,36\}.
\end{array}
$$
All are direct literal computations from $M$. The criterion therefore recolors every genuine hue-6 site into a missing label from the opposite arm, yielding the contradiction just proved. Apply the [universal same-profile dense-open theorem](universal-profile-preserving-dense-open.md) to a weak $M$ input, or first the [universal palette-preserving transfer](universal-six-palette-transfer.md) for an ordinary input. These operations preserve this intact allowed list; they need not recover the exact realized palette family of an arbitrary nonmeasurable input. This establishes the claimed actual orbit exclusion.

## 3. Catalog scope and checked fixtures

The [pinned exact orbit data](verify_universal_profile_preserving_dense_open.py) has 241647 as a baseline survivor, orbit size 180. It is not in the permitted downclosure of any prior baseline exclusion nor of 261111, 122847, or 229055. Among the 61 previously unexcluded actual-family orbits, its new downclosure removes only 81918 (14 faces) and 241647 (15 faces), both still five-double before exclusion. Its immediate canonical cofaces 241663 and 245743 are not excluded by this proof. The independent-set cut screen across all 79 pinned baseline rows flags only 81883, 81918, 98171, 229055, 241647; after prior downclosures the only new maximal result is 241647. Finite screens support the scope, not the human exclusion.

The route differs from insisting every rooted state component vanish. The 241647 root-6 word graph has legal cyclically stable components; what matters is that every actual genuine pure guard ball must stay in **one wing**, permitting elimination of the old guard from the dense domain.
