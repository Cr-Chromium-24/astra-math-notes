# Excluding all of profile 243583 by local support compatibility

*Research note developed with GPT-6.2 Astra Ultra, independently rechecked within the project, not peer reviewed.* It gives a general rule for protected single-site edits and applies it to an intact fifteen-face profile.

**Theorem.** There is no ordinary proper or weak measurable six-coloring of the plane whose unit equilateral triangle palettes are contained in
$$
 M=\{123,124,125,126,134,135,136,146,156,234,236,245,256,345,346\}.
$$
This is canonical mask $243583$, not the distinct profile $245691$.

Use the [universal palette-preserving ordinary-to-weak transfer](universal-six-palette-transfer.md) and the [same-profile dense-open preparation for 243583](five-pair-243583-dense-open-genuine-exclusive-witness.md). These apply to the intact allowed list above. The resulting single weak sample has a dense union of genuine pure opens $O_i$, not necessarily conull. Write $F_i=\overline{O_i}$. Exact unit and triangle tests at wholly genuine sites follow from open margins and the weak laws; an $O_i$ point is at exact unit distance from no $F_i$ point. There is a truly pure hue-5 ball $B$ in this sample; equivalently, to ensure a given named hue, generically translate a finite planar unit-distance graph of [chromatic number at least six](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex) into the dense pure opens and use all six names. No paired guard hardness, same-mate theorem, forbidden wheel assumption, anchored transfer, or local variational operation is used in the contradiction below.

## 1. General compatibility rule for a protected local list

Let $L_i$ be the rooted triangle link associated to an allowed palette family. Call a pair of distinct labels $i,j$ **support-incompatible** if at least one of $L_i\setminus j$ and $L_j\setminus i$ is bipartite. The dense-open wide-arc argument (reproduced in [§1 of the full 245691 proof](five-pair-245691-full-exclusion.md#1-a-bipartite-deletion-prohibits-a-shared-continuum-of-true-supports)) gives
$$
                      F_i\cap F_j
       \text{ contains no nondegenerate compact continuum}        \tag{1}
$$
for such a pair. This is a statement about true supports, not about arbitrary measurable ghost phases. Briefly, a genuine $i$ root with bipartite pruned link cannot see an arc of width $>120^\circ$ wholly missing $F_j$: inside the arc every direction has a $60^\circ$ partner and the genuine rooted chords complement the bipartition, so the dense-topological two-site rigidity makes the bit constant along the arc, an exact chord contradiction. Tiny translations give nearby actual $i$ roots simultaneously seeing two actual $j$ sites at unit distance in nonparallel directions. On a putative common connected continuum, each true $j$ witness has one strict near/far sign for its entire unit circle. Passing to limits of the two witnesses along actual $i$ roots forces a pointed contingent wedge at every common point. Consequently each point of the continuum is a strict local minimum of one of countably many fixed linear projections (choose a direction strictly positive on the wedge). Such minima are countable, contradicting a nondegenerate continuum. All of this works with dense genuine opens as in 245691 §1; no phase-by-phase openness a.e. is presumed.

Suppose on some full product position-angle chart a site $q$ is allowed only the hues in a finite set $S$ a.e. throughout its spatial ball; for example its adjacent protected true rim neighbors and a true center give a finite list of rooted $L_g$ neighbors. Form the compatibility graph on $S$ by joining $i,j$ unless they are support-incompatible. A protected limiting pose cannot have two nearby completely genuine branches differing at $q$ by hues in different connected components of that graph, with the same remaining genuine labels and margins.

To see this, let $P$ be the component of the first label and write $F_P=\bigcup_{i\in P}F_i$, a regular closed set since it is the closure of the union of those genuine opens. The limit position $q$ lies in $\partial F_P$; the first branch approaches through genuine $P$ and the second through a genuine open hue disjoint from $F_P$. On the spatial chart, the exterior of $F_P$ has densely many genuine sites with hues in $S\setminus P$, by the local list and dense opens. Thus every relative boundary point is in
$$
 F_P\cap F_{S\setminus P}
   = \bigcup_{\substack{i\in P\\ j\in S\setminus P}}(F_i\cap F_j).
$$
A small closed rectangle between genuine $P$ and exterior patches is separated by this boundary, giving a nondegenerate compact separator continuum (ordinary planar rectangle separation, e.g. side/corner grid followed by Hausdorff limit). The right side is a finite union of closed sets each forbidden by (1). By Baire one of the intersections contains a relatively open portion of the separator, which contains a nondegenerate compact subcontinuum by local boundary bumping. Contradiction.

In particular this applies to an edited rim slot of a genuine-center wheel whose other five rim slots are genuine and fixed. If the two adjacent rim hues are $a,b$, the local list is
$$
                    S=N_{L_g}(a)\cap N_{L_g}(b).
$$
This is an a.e. list throughout a full small spatial ball of the edited site, including any measurable ghost points: reanchor the exact wheel there, retain all genuine margins on a full angle interval, and use the two rooted triangle laws and Fubini. The listed graph test only ever compares connected components on that precise $S$; replacing it by a pairwise comparison that ignores alternate hues of $S$ would not suffice.

## 2. Exact literal switch forbidden in 243583

At the chosen hue 5 root the full allowed link is
$$
                 L_5=\{12,13,16,24,26,34\}.
$$
Use coarse blocks $\mathsf A=\{1,4\},\ \mathsf B=\{2,3\},\ \mathsf C=\{6\}$. Its core is the complete bipartite square between $\mathsf A,\mathsf B$, and $\mathsf C$'s only neighbors are literals 1 and 2. Thus every exact genuine rooted rim is a proper three-block cyclic word. When the two protected neighbors of a varying slot are both $\mathsf C$ (both genuine 6), the local list is exactly $S=\{1,2\}$. The pruned link
$$
                 L_2\setminus1=\{34,36,45,56\}
$$
is an even cycle. So 1 and 2 are support-incompatible, and §1 forbids a protected one-slot change between them. In every other case we may conservatively allow all one-slot edits compatible with $L_5$. The exact finite invariance below survives allowing this extra freedom.

## 3. Human word invariant and dense-open topological conclusion

The same invariant as for root 1 in 245691 applies to any proper indexed even rim word in blocks $\mathsf A,\mathsf B,\mathsf C$ when an $\mathsf A\leftrightarrow\mathsf B$ edit with two $\mathsf C$ neighbors is deleted. Recall its proof.

A switch index is a site $\mathsf C$ between an $\mathsf A$ and a $\mathsf B$. It cannot change itself (its neighbors differ) nor can either neighbor change blocks: it cannot become $\mathsf C$, and the opposite residual block is forbidden either by its other non-$\mathsf C$ neighbor or by the deleted edit if the other neighbor is also $\mathsf C$. Thus any switch persists. Reversal shows no new switch appears. A nonempty switch set is not invariant under a one-position cyclic shift (that would require every site to be a switch). If there are no switches, all non-$\mathsf C$ sites share the signed bit $(-1)^j s(w_j)$, with $s(\mathsf A)=1,s(\mathsf B)=-1$. Adjacent non-$\mathsf C$'s alternate their names, and across an isolated nonswitch $\mathsf C$ the residual names agree. With no switches introduced or removed, at least one unchanged residual site remains under a one-slot edit, so the common sign stays fixed. A one-position cyclic shift flips it. Consequently for every word its invariant differs after a one-index shift, while a permitted single edit preserves it.

For completeness, the actual word invariant is forced locally constant on the connected pose space $B\times S^1$ in the following sense. At every completely genuine pose the invariant is defined and its value has an open pose margin. Choose one seen value, let $U$ be its completely genuine poses, and $A=\operatorname{int}\overline U$ relative to the pose space. Genuine poses are open dense since each finite site map is open by translation. Every boundary pose of $A$ has nearby genuine poses of both this value and its complement. If at most one site is nonpure there, those two words differ only in that slot. A permitted edit preserves the invariant and a deleted edge is the protected change of §2, impossible. Hence at least two sites are nonpure at every relative boundary pose.

On a Baire patch of this boundary fix a pair $i\ne j$ of nonpure rim sites. Reanchor at the first, with coordinates $(z,t)$, and work on a small product ball-angle box $D\times I$ where that boundary label applies. Write $G=\mathbb R^2\setminus\bigcup O_i$, closed nowhere dense. All boundary points in this box have $z\in G$; for each $z$ outside $G$, the connected full angle fiber is entirely on one side (inside $A$ or in the open exterior of its closure). These two open planar sign sets have dense union in $D$ and both occur by the chosen boundary patch. A compact nondegenerate planar separator $K$ exists in their common closure by the rectangle alternative. For each $z\in K$, the entire $I$ fiber lies in the boundary, by approaching at the same fixed angle from both planar sides. The second nonpure slot therefore puts $K+\{R_t(v_j-v_i):t\in I\}\subset G$, where $v_j-v_i\ne0$. This is impossible: a small nondegenerate subcontinuum plus a circular arc with nonzero radius has interior by strict near/far circle straddling and connectedness (take a sufficiently short secant with positive projection on an interior subarc, and a small outward move preserving the opposite signs). This proves the boundary empty. By connectedness every genuine pose has the one invariant value, but rotating $60^\circ$ merely reindexes the same genuine rim sites and changes that value. Contradiction.

## Exact replay of the protected link and wheel graph

Run `python3 verify_243583_wheel_reconfiguration.py` with the [standalone checker](verify_243583_wheel_reconfiguration.py). It uses only the Python standard library and confirms that no shifted word lies in the same component. The proof above does not depend on this enumeration.
