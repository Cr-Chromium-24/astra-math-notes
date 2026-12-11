# Every measurable unit-triangle-avoiding binary macro has genuine opens

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Let $A_0,A_1$ be a measurable partition of $\mathbb R^2$ with no monochromatic unit equilateral triangle at almost every rigid pose. **Up to null sets these classes are disjoint regular-open sets with dense, conull union.** No period, shape, fine-color refinement, finite perimeter or initial interiors are assumed. This is an exact topological regularization of the measurable binary NAE problem; it does not assert that the resulting boundary is a zebra.

We use the [positive marked alternating four-return lemma](pair-product-binary-macro-hardness.md#2-four-returns-at-a-density-one-soft-root). Its proof only needs the following hypothesis on a marked set $S$: for almost every rooted pose with root in $S$, the two adjacent unit-rim sites have opposite binary labels. Fixed-marker angular $L^1$ continuity upgrades this to each fixed angle, and the four-return density argument prohibits positive measure of $S$. There is no need for $S$ to come from fractional soft marginals.

## 1. Opposite singleton poses occur at almost every root

At almost every root $p$, fixed by Fubini, the two peripheral sites on its angular family cannot both have the root's label at almost every angle. Let $S$ be the exceptional set of roots where they also fail to be both opposite the root at almost every angle, that is, the angular measure of their being both opposite is zero. Then on $S$ adjacent rim sites have opposite labels at almost every pose. The marked alternating lemma gives $|S|=0$. Thus almost every $p$ has a positive angular measure of **singleton poses**: the root has one label and the two peripherals have the other.

Take a simultaneous conull set $G$ of roots with that property and with density one of their own label. For almost every $p\in G$, almost every angular pair of peripheral sites lies in $G$, by translation in the base variable at each fixed angle. Shrink $G$ further if needed to obtain this latter assertion at each $p\in G$; the target density and positive singleton properties only require membership of the starting conull set. For almost every $p$ we can choose one singleton pose $p,p+a_1,p+a_2$ with both peripheral sites typical also for choosing density-one children. If $p$'s label is $b$, these two sites have label $1-b$.

## 2. Two independent rotations give an entire pure ball

For each $j\in\{1,2\}$, choose another singleton triangle about $p+a_j$ with offsets $b_{j,1},b_{j,2}$. Its two leaves are density-one sites of label $b$. The choice has a positive angular family, so exclude the finitely many directions in which either $b_{j,k}$ is parallel to $a_j$. The two child triangles need not have the same nominal angle. (For precision, take as initial generic set the roots with density, positive singleton mass and a.e. peripheral density, then the parent angle with both children in that conull set.)

Rotate the parent triangle about a variable center $x$ by a small angle $t$, and rotate both child triangles about their moving centers by a common independent angle $s$ relative to their chosen nominal directions. The four leaves take the form
$
                 x+R_t a_j+R_s b_{j,k},\qquad j,k\in\{1,2\}.
$
Each separate map $(t,s)\mapsto R_t a_j+R_s b_{j,k}$ has nonzero determinant at $(0,0)$. On a common sufficiently small parameter box they are injective with Jacobians bounded away from zero. If $x\in B(p,r)$, $|t|,|s|<r$, each image lies in an $O(r)$-ball about its nominal density-one leaf. Thus each leaf's loss of label $b$ costs parameter area $o(r^2)$, uniformly in $x$, by change of variables. The four combined losses still leave positive parameter area for small $r$.

For a.e. $x$, the three triangle laws hold at a.e. $(t,s)$: the parent uses $(x,t)$ as its ordinary pose; for each child, fix $t$ and use the spatial translation from $x$ to its center $x+R_t a_j$, with ordinary child angle $s$. Fubini applies to both levels. Intersect these legal angles with the positive area where all four leaves are $b$. The two child centers must then be $1-b$ and the parent center $b$. Therefore $B(p,r)$ is filled by $A_b$ a.e. This argument uses a family of exact legal poses, not an assertion of the weak law at an exceptional nominal point.

## 3. Representatives and consequences

Let $O_b$ be the union of all balls essentially filled by $A_b$. The preceding argument makes $O_0\cup O_1$ conull. Each $O_b$ agrees with $A_b$ a.e. (a countable open subcover suffices). They are individually regular-open: in $\operatorname{int}\overline{O_b}$ the other open is absent, and the complement of the two opens is null, so each point has an essentially $b$ neighborhood and belongs to $O_b$. There is no exact monochromatic unit triangle in either true open, since it would survive in an open pose patch of positive measure.

This closes regularization for the macro classes of any weak six-coloring missing a complementary pair of unit triangle palettes. Using the [six-palette transfer](universal-six-palette-transfer.md), **existence** of an ordinary fine six-coloring with such omissions likewise implies existence of a weak fine coloring with the omissions and with genuinely open conull macro representatives. This does not assert that the macro sets of the original arbitrary fine coloring were themselves measurable or that an originally specified unit period survives.

For the remaining topology the pertinent gap is an arbitrary dense-open binary NAE boundary, rather than merely a measurable coloring. Compare the polygonal classification and broader-coloring question of [Jelínek, Kynčl, Stolař and Valla, Theorem 3.3 and §4](https://arxiv.org/abs/math/0701940). The regularization above makes no finite-length, local-arc, orientation or periodicity claim about the boundary.
