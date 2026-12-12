# The unit pair can be required to share a supported hue

Use the notation and hypotheses of [the unrestricted unit-pair theorem](unrestricted-unit-pair.md): $F_i$ are the six closed supports of a proper dense-open sample and $Z$ consists of the robust cycle sites.

**Theorem.** Some $p,q\in Z$ satisfy
$$
                        |p-q|=1,\qquad S(p)\cap S(q)\ne\varnothing .
$$
The common hue is a closed-support label. The statement is not a monochromatic edge of the original open sets.

Suppose otherwise, so all unit pairs in $Z$ have disjoint supports. Every $p\in Z$ has exactly three supported labels: a site with at least four has a unit neighbor in $Z$ by [unrestricted gaps](unrestricted-unit-cycle-gaps.md), whose at least three labels would overlap its own. Pick a unit pair $p,q\in Z$ by the unrestricted unit-pair theorem. Its triples $A=S(p), B=S(q)$ are complementary.

The unit circle $\Gamma_q$ is covered by the three $A$ labels. Indeed the argument of [the complementary gap, §1](unrestricted-complementary-gap.md) still works: an open subarc with the exact triple $B$ would give a site of $Z$ sharing a hue with $q$, now forbidden directly. In particular **no** point of $\Gamma_q$ having a robust triangle on $B$ is possible, and no nondegenerate continuum on it can support two distinct $B$ labels, since a subarc would have both and a fixed further $A$ label.

Use a thin closed annulus $K$ of radii $1\pm\delta$, $\delta<1/10$, about $p$. Every site of $Z\cap\Gamma_p$ has type $B$ by disjointness from $A$. By compactness and closedness, choose $\delta$ so small that **every** site of $Z\cap K$ has type $B$: failure would give a limiting site on $\Gamma_p$ supporting a label of $A$. In particular $Z\cap K$ is compact and disjoint from $\Gamma_q$.

Use the clusters restricted to $K$ and the winding mesh of [the complementary gap, §2](unrestricted-complementary-gap.md). This time a chart center may be in $Z$; all signs of oriented steps are still retained. For each nonzero cluster edge of the winding cycle there are two possibilities, as in [the mark-or-span proof](unrestricted-unit-cycle-gaps.md):

* a **mark**, a site of $Z\cap K$ containing the two cluster labels and belonging to the two clusters;
* or a **span**, a nondegenerate compact connected contact of these two hues in the two clusters joining the two boundary circles.

For precision, the chart centers may be chosen in $K$, with radii tending uniformly to zero. Centers and triangles in one chart then lie in the same cluster for every used label. Indeed nearby points in the compact annulus can be joined there by a path of arbitrarily small diameter uniformly as their distance tends to zero (use a short radial segment and a short circular arc), and the center is in the closed hue. Work with chart radii small enough for this diameter to be below the fixed cluster parameter $\epsilon$. Only finitely many clusters meeting a closed hue are involved, by relative openness and compactness. A nonzero triangle coefficient on the indicated edge gives a mark at its chart center. If none supplies a mark, the carrying groups on the two sides give the span, exactly as in the cited proofs.

In both cases the two labels are in $B$: for marks by the choice of $K$, for spans by nonstraddling against $p$. Either witness lies on one weak side of $\Gamma_q$ and has a strict point there. This is immediate for a mark, and follows for a span by nonstraddling against $q$ and the impossibility of a two-label $B$ continuum on $\Gamma_q$. These properties persist in subsequential limits as $\epsilon\to0$: a limiting mark is still in the compact set $Z\cap K$ disjoint from $\Gamma_q$; a limiting span still joins both boundaries in two fixed labels.

Consequently [the same-side argument, §3](unrestricted-complementary-gap.md) applies without change. As $\epsilon\to0$, all cluster closures on a connected winding cycle must lie on the same side of $\Gamma_q$ up to $o(1)$. Their connected bearing images must however meet both opposite rays from $p$ through and away from $q$, on which $K$ has strictly opposite comparisons to that circle with fixed margins. This contradiction proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
