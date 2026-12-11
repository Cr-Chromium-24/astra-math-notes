# Strong macro compactness and a stable obstacle to unit periodicity

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Fix a split $I\sqcup J=[6]$ into complementary triples. For a measurable six-label partition $c$ on a disk $B$, write $m_c=1_{\{c\in I\}}$. Define the three nonnegative defects:
* $D_B(c)$: area-times-normalized-angle measure of monochromatic **fine** unit pairs with both sites in $B$.
* $T_B(c)$: the corresponding measure of unit equilateral triangles, all sites in $B$, whose sites all belong to one of the two macro triples (whether or not fine labels repeat).
* $P_{B,e}(c)=\int_{\{x:\ x,x+e\in B\}} |m_c(x+e)-m_c(x)|\,dx$, for a specified unit vector $e$.

**Stable obstruction.** There are constants $R,\eta>0$ such that for every disk $B$ of radius $R$, every unit vector $e$, and every measurable six-label partition on $B$,
$
                      D_B(c)+T_B(c)+P_{B,e}(c)\ \ge\ \eta.      \tag{1}
$
In particular for actual weak proper colorings omitting $I,J$ as palettes, the aggregate must differ from every unit translate by at least $\eta$ on every such window. Constants can be universal over the ten splits by fine-label permutation. No explicit numerical constants are asserted.

## 1. Strong local aggregate compactness

Suppose $c_n$ are measurable six-way partitions on centered disks of radii tending to infinity, and both $D$ and $T$ tend to zero on each fixed window. Use diagonal local weak-* extraction of all six indicator marginals. Also extract the finite actual pose laws of a unit triangle, or of the triangle with its reflected tips if additional palette lists are desired. By [weighted circle compactness](uniform-complementary-triangle-windows.md#1-concentrated-pair-tests-remain-products-in-weak-limits), every pair of distinct template sites has product marginals in the pose limit. The limiting joint face law forbids a monochromatic aggregate by $T\to0$. The polynomial cancellation in [binary macro hardness](pair-product-binary-macro-hardness.md) consequently forces its two possible monochromatic macro products to vanish at almost every pose. The spatial marginal $m=\sum_{i\in I} f_i$ is deterministic a.e. by that theorem.

This entails **strong** local $L^1$ convergence $m_{c_n}\to m$, not merely weak convergence of the indicator. On bounded windows,
$
                     |m_{c_n}-m|=m_{c_n}+m-2m_{c_n}m
$
a.e. since both are indicators, and integrate using weak-* convergence. In fact the hardness and this strong aggregate compactness use $T\to0$ alone, without unit propriety; one can state it for binary measurable NAE limits. Diagonal subsequences are legitimate by $L^1$ separability on bounded windows. No compactness of three-site products is assumed.

In the six-color application $D\to0$ gives disjoint positive fine supports at a.e. unit pair, by the product law for pair tests. Select, for example, the least positive fine label everywhere (apart from an arbitrary exceptional planar-null set). The hard macro support at each site means its aggregate is precisely $m$, and the face's macro prohibition holds because the macro products for $m$ vanish. Hence this is a weak proper six-coloring omitting $I,J$, with no fine priority needed in this particular case. With extra specified palette restrictions the separate palette-preserving priority can still be used as before.

## 2. Compactness contradicts an approximate period

If (1) failed for every pair $R,\eta$, take a sequence with $R_n=n,\eta_n=1/n$; rebase the disks and rotate each indicated $e_n$ to the same $e$. On any fixed window the three defects tend to zero. By §1 there is a weak proper six-coloring omitting the two macro palettes and with aggregate $m$, and the extracted aggregates converge strongly in every fixed spatial $L^1$ window. Since the last defect tested both $x$ and $x+e$ in the large disk, on each fixed bounded window this strong convergence gives $m(x+e)=m(x)$ a.e. (both the window and its unit translate are eventually in the disk). This contradicts the [measurable unit-period macro theorem](measurable-unit-period-macro-genuine-opens.md) and exact zebra nonrefinement. Thus (1) holds.

For an ordinary fine coloring of the full plane whose aggregate classes are already measurable, the [unary mask transfer](ordinary-unit-period-measurable-macro-masks.md) can freeze those masks without any period assumption, giving the same $P_{B,e}$ for a true weak proper six-coloring; the uniform lower bound consequently applies there as well. This does not convert arbitrary nonmeasurable absolute periods into masks, derive a genuinely missing complementary split for every six-coloring, or by itself exclude every six-coloring. It excludes a concrete regularization strategy: one cannot make a unit period arbitrarily accurate on expanding windows while keeping fine unit defects and the two macro-triangle defects vanishing.
