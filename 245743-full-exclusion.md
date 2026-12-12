# Exclusion of the sixteen-palette list 245743

**Theorem.** Every proper unit-distance coloring of the real or real-algebraic plane by six labels realizes at least one of
$$
                      134,\qquad246,\qquad356,\qquad456
$$
on a unit equilateral triangle. Relabeling is arbitrary. The list obtained by deleting these four palettes has mask $245743$ in increasing lexicographic order from bit zero.

We use no finite search. The main step is to find the same two endpoints in three different connected hue components. Unit distance then forces a common exterior sector devoid of all three hues.

## 1. Links and two kinds of cycles

Suppose these four palettes are absent. Use [ordinary transfer and dense opening](closed-list-palette-dense-open.md) for the same allowed list. In the real representative let $O_i$ be the disjoint genuine opens of dense union and $F_i=\overline{O_i}$. Every all-genuine pose obeys the constraints by open margins. An $O_i$-point cannot be unit from $F_i$ by a common translation. Thus distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one: the brackets would persist at a genuine approximation. In particular each component has diameter at most one. An interior point of an arc in $F_i$ cannot be unit from $F_i$ transversely at that arc.

Let $G_p$ have the supported labels at $p$ as vertices; join $i,j$ when every neighborhood of $p$ contains a nondegenerate compact continuum in $F_i\cap F_j$. Write $L_i$ for the link of allowed pairs beside $i$, and $B_{ij}=L_i\cap L_j$. Then
$$
                   G_p\subseteq H=\{12,13,14,25,26,34,35,36,46,56\}.
$$
Indeed $B_{15}=\{23,24,26\}$, $B_{16}=\{23,25\}$ are stars, so use [common-star pruning](common-star-no-genuine-support-continuum.md). For the other omitted edges $23,24,45$, the links $L_3\setminus 2,\ L_4\setminus 2,\ L_4\setminus 5$ are respectively $\{15,16,45,46\}$, $\{15,16,35,36\}$, $\{12,16,23,36\}$, all bipartite. Use [one-sided pruning](guard-global-cone-six-contacts.md).

Take the dense open angular charts of locally constant closed-support lists on the unit circle about $p$, simultaneously at all six shifts by $\kappa=\pi/3$. These are obtained by deleting the relative boundaries of the finitely many closed sets and their shifts. Each slot is a singleton, an edge of $H$, or one of $256,346$: every pair on an arc is robust, $H$ has no four-clique, and its other triangles $134,356$ have star common links $\{25\},\{12\}$, respectively.

In any consecutive row of lists $X:Y$, the slots are disjoint by transverse noncontact. Singletons avoid the supported labels at $p$ by genuine approximation. Each edge $ij\in G_p$ requires some pair of $B_{ij}$ split across $X,Y$, by [true wheels on shrinking common continua, §1](common-star-no-genuine-support-continuum.md): keep both slots' upper-list margins by closedness, then translate to either root hue with the same genuine rim labels. Different edges need not use the same completions.

The following small link table gives all calculations needed below.
$$
\begin{array}{c|l@{\quad}c|l}
ij&B_{ij}&ij&B_{ij}\\ \hline
25&13,14,16,34&26&13,14,15,34\\
34&12,15,16,25&35&12,16,24,26\\
36&12,15,25&46&12,15,23,25\\
14&23,25,35,36&&
\end{array}
$$

A simple robust cycle through 1 uses two of $12,13,14$. We have two implications, not assumed exclusive.

* **If it uses $12$, hue 1 alternates at $p$.** Otherwise some row omits 1. The cycle's other edge at 2 is $25$ or $26$, so this row must split $34$. Neither slot can then contain 2, since $23,24\notin H$. At the other neighbor of 1 on the cycle, either 3 or 4, a cycle edge from $34,35,36,46$ is required. Every pair in its link table contains 1 or 2, impossible.
* **If it uses $13,14$, hue 2 alternates at $p$.** A singleton 1 is impossible; slots $13,14$ fail the test for their own edge. Thus a row omitting 2 would omit 1 too. The other edge at 3 on the cycle again requires 1 or 2.

Here alternation means that membership on generic slots flips under $\kappa$: the stated hue occurs in every adjacent union and the slots are disjoint.

## 2. A common pair in three components

Write $Z_1$ for the through-1 cycle locus. It is locally finite by §1 and the [one-hue gap](one-alternating-hue-unit-gap.md): each set of diameter at most one has at most two centers alternating any one hue.

Take a genuine 1-site witnessing all other hues at distance one. Such a site exists by translating a finite non-five-colorable plane unit graph into the genuine opens, as in [the every-hue theorem](every-hue-robust-cycle.md). Let $C$ be its component of $F_1$.

Use the signed-fan proof of [paired contacts, §4](two-paired-robust-contacts.md). We spell out the simultaneous cancellation that is needed. Along arbitrarily fine meshes there is a nonzero total fan coefficient on some edge $1j$ at a site of $C\cap Z_1$. On a subsequence fix the signs of all incident coefficients, including zeros, at all the finitely many fans in the large square. At each $v\in C\cap Z_1$, every nonzero coefficient on $1j$ then has a partner of opposite sign on the same edge at a different fan $w\in C\cap Z_1$, joined to $v$ by a continuum of $F_1\cap F_j$. Indeed group the closed triangles with a $1j$ step by connected components, exactly as in that proof. The group at $v$ contains all its contributing fan triangles, and eventually misses the outer boundary by the diameter bound. Off-fan coefficients on $1j$ are zero, and all internal steps cancel in the group. Choose an opposite contributing fan, fixed on a subsequence. The limiting connected set lies in $F_1\cap F_j$ and contains both centers; in particular $w\in C$. This works for each nonzero incident coefficient on the fixed sign subsequence.

No coefficient on $12$ can be nonzero in $C$. It would give two different sites with simple cycles using $12$, hence two centers alternating 1 in a single $F_1$ component. This contradicts the [own-alternator theorem](own-alternator-component.md). Thus every site with nonzero incident coefficients has both $13,14$ nonzero. The fan circulation has a path from 3 to 4 avoiding 1 in its nonzero edges: otherwise summing its divergence over the component of 3 after deleting 1 gives a contradiction. Therefore each such site has a simple cycle using $13,14$, and alternates 2.

There can be at most two of these sites in $C$ by the one-hue gap. There must be two because each nonzero coefficient has a distinct partner. Denote them $p,q$. They are unit apart by that gap and the diameter bound, and **the same pair** is joined by continua in $F_1\cap F_3$ and in $F_1\cap F_4$.

## 3. Exterior sectors and the two slot types

Near $p$, every point strictly outside the closed unit disk about $q$ misses $F_1,F_3,F_4$. Indeed it is strictly closer than one to $p$ and farther than one from $q$, so for each of these hues it straddles a connected set in that hue if it has the hue itself. The same holds with $p,q$ exchanged.

Here is the resulting slot test at either center, say $p$. For any consecutive row $X:Y$, there is a label
$$
                      i\in S(p)\cap\{2,5,6\},\qquad i\notin X ,
$$
where $S(p)=\{h:p\in F_h\}$, such that each $a\in X$ makes an allowed $iab$ with some $b\in Y$. The same holds in reverse, possibly with a different $i$.

Indeed pick a direction interior to the $X$-slot whose tangent is not parallel to the tangent to the disk boundary at $p$. One tangent ray then points strictly into the exterior. Genuine points $p+z$ sufficiently close to $p$ in a small sector about that ray have labels in $S(p)\cap\{2,5,6\}$. Such a genuine point has an exact unit partner $p+d$ on the slot arc: the equation $z\cdot d=|z|^2/2$ has strict brackets at either end of a sufficiently short angular interval around the chosen direction. The corresponding equilateral apex is within the $Y$-slot's upper-list margin. Genuine-to-closed noncontact excludes $i\in X$. For any $a\in X$ translate the partner into $O_a$, retaining the true root and apex margin, then translate a little further to make the apex genuine too. This proves the test.

At both centers write $X$ for the slot containing 2 and $Y$ for its neighbor. Then
$$
                           X=2\quad\text{or}\quad12 .
$$
Indeed $Y$ omits 1 by the second bullet in §1 and the slot restrictions used there. If $X$ contains either 5 or 6, the exterior test at $X$ would require the other of these two hues, and the only allowed partners for $56$ are 1 and 2, neither in $Y$. This excludes $25,26,256$, proving the assertion.

If 2 is supported at both centers, the singleton is impossible and they both alternate 1, contradicting the own-alternator theorem on $C$. Since they both alternate 2, [reciprocal support agreement](reciprocal-switch-single-hue.md) says that 2 is in fact supported at neither.

The exterior test at $Y$ now requires a supported hue from $56$ outside $Y$, so $Y$ cannot contain both of them. Also $B_{14}$ and $X\subseteq12$ require 3 or 5 in $Y$. Hence
$$
                     Y\in\{5,34,35,36,346\}.
$$
Here a singleton 3 is impossible because 3 is supported at the center.

## 4. One exterior is pure, and the other end cannot turn

Because $p,q$ lie in a single $F_3$ component, they cannot both alternate 3 by the own-alternator theorem. Rename them so some row at $p$ omits 3. It has $Y=5$. Thus $p$ does not support 5. Its exterior near $p$ must consequently be pure 6, in the sense that an open neighborhood on that side lies in $F_6$, by the exterior exclusion of §3 and the closed cover.

In **every** row at $p$, the exterior test at $Y$ now excludes 6 in $Y$. Also $Y=34$ is impossible. In that case $34$ is not robust at $p$ by its own slot, and $36$ is not robust either since none of $B_{36}=\{12,15,25\}$ splits across $X:34$. As 2 and 5 are unsupported, no path from 3 to 4 avoiding 1 could then occur in $G_p$. Thus every $Y$ at $p$ contains 5. Since $q$ lacks 2, generic slots near the bearing $p\to q$ are all of type $Y$. By density and closedness a whole short arc of the circle about $p$ through $q$ lies in $F_5$.

Now look near the bearing $q\to p$. Its generic slots are of type $Y$ since $p$ lacks 2. Each contains 6: points on the unit circle about $q$ sufficiently near $p$ are limits of the pure exterior. Hence these slots are $36$ or $346$. For some such slot its $+\kappa$ neighbor is the singleton $2$. Otherwise these shifted slots would all be $12$, giving an arc in $F_1$ through the equilateral apex on $pq$, transverse to the unit witness $p\in F_1$. In the resulting $2:36$ or $2:346$ row, no pair of $B_{34}=\{12,15,16,25\}$ is split. Consequently $34$ is not robust at $q$. The path from 4 to 3 avoiding 1 must start with $46$, since 2 is absent at $q$. Thus $46$ is robust there.

Near $q$ every $F_4$-point lies at distance at most one from $p$ by the common component. Every $F_6$-point there lies at distance **at least** one from $p$: a short segment from $p$ directly away from $q$, including $p$, lies in $F_6$ by the pure exterior. Its far end stays strictly farther than one from all points sufficiently near $q$; use nonstraddling on this segment. Thus $F_4\cap F_6$ near $q$ lies on the circle about $p$, hence in the short $F_5$-arc proved above. Robustness of $46$ now forces a nondegenerate common continuum of $45$, contrary to $45\notin H$. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
