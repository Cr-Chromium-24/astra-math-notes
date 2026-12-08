# Two tangent terminal circles: the only oddness is in an eleven-point sector

This note concerns the ordinary unit-distance graph, with exact Euclidean distances and no field, periodicity, or measurability hypothesis. Set \(C_p=\{x:|x-p|=1\}\) and similarly for \(q\), with \(|p-q|=2\). All graphs on point sets below are induced unit-distance graphs unless stated otherwise.

## 1. The circle decomposition

After an isometry put \(p=0,q=2\) in the complex plane. Write
\[
a(\theta)=e^{i\theta},\qquad b(t)=2-e^{-it},\qquad h=\pi/3.
\]
Thus the facing direction is angle zero on both circles; the respective angles increase along the upper semicircles. Let \(S\) contain the points \(a(jh)\) and \(b(jh)\) for \(j\in\mathbb Z\). The two copies share only the midpoint \(m=1\), so \(|S|=11\).

**Proposition.** There is no edge from \(S\) to its complement \(U=(C_p\cup C_q)\setminus S\). The graph on \(U\) is bipartite, with colour on either circle equal to the parity of \(\lfloor\theta/h\rfloor\) or \(\lfloor t/h\rfloor\), respectively. The graph on \(S\) consists of two six-cycles sharing \(m\), and two extra rungs \(a(h)b(h)\) and \(a(-h)b(-h)\). In particular \(S\setminus\{m\}\) induces a ten-cycle, while \(m,a(h),b(h)\) is a triangle. Consequently the full two-circle graph is exactly three-chromatic, and deletion of \(m\) makes it bipartite.

**Proof.** On either single unit circle, the unit neighbours of a point are obtained by rotating its radius by \(\pm h\); this also proves the asserted parity for same-circle edges. For the cross neighbours of marked left points, direct coordinates give
\[
\begin{array}{c|l}
 a(0) &b(h),b(-h)\\
 a(h) &b(0),b(h)\\
 a(-h)&b(0),b(-h).
\end{array}
\]
These lists are exhaustive since two distinct unit circles meet at most twice; the two centres here are \(q\) and the marked point \(a(jh)\), which are distinct. For \(j=\pm2,3\), \(|a(jh)-q|^2=5-4\cos(jh)>4\), so there is no cross neighbour. Reflection about \(x=1\) gives the same statements with sides interchanged. This proves isolation of \(S\), includes the shared point \(a(0)=b(0)=m\), and gives the claimed description of its finite graph.

For the remaining cross edges choose \(t\) in \((-\pi,\pi]\). A point \(b(t)\) has such neighbours only if \(|b(t)|\le2\), equivalently \(|t|\le\beta=\arccos(1/4)\), where \(h<\beta<\pi/2\). For \(0\le t\le\beta\) the left neighbour angles are the continuous branches
\[
\theta_\pm(t)=\arg b(t)\pm\arccos\bigl(|b(t)|/2\bigr).
\]
Indeed \(|e^{i\theta}-b|=1\) is equivalent to \(\cos(\theta-\arg b)=|b|/2\). The argument is continuous because \(\Re b(t)\ge1\). Since \(S\) has no edges to \(U\), these branches cannot cross any multiple of \(h\) at a nonmarked \(t\).

At \(t=0\) the two branches start at \(-h\) and \(h\) with derivatives both equal to 1: \((\arg b)'(0)=1\) and \(|b|'(0)=0\). For \(0<t<h\) the corresponding angles therefore stay in \((-h,0)\) and \((h,2h)\), both odd parity opposite the even parity of \(t\). At \(t=\beta\), both branches equal the argument of \(7/4+i\sqrt{15}/4\), which is strictly between \(0\) and \(h\). For \(h<t\le\beta\) both thus stay in the even sector \((0,h)\), opposite the odd parity of \(t\). Negative angles follow by reflection in the real axis: replacing an angle \(t\) not a multiple of \(h\) by \(-t\) flips the parity of its sector, and does the same to its neighbour angle. This finishes the bipartition, including the tangent endpoint \(t=\beta\) of the cross-neighbour branches. \(\square\)

## 2. A five-chromatic residue in any six-colour inequality gadget

Let \(G\) be any finite genuine unit-distance graph with terminals \(p,q\) at distance 2 (it may omit unit edges). Put
\[
N=V(G)\cap(C_p\cup C_q),\qquad O=V(G)\setminus(N\cup\{p,q\}).
\]
Test membership in \(N\) by genuine Euclidean distance, not merely by selected adjacent edges. If there is no proper six-colouring of \(G\) with \(p,q\) of the same colour, the subgraph of \(G\) induced by
\[
 O\cup(\{m\}\cap V(G))
\]
must itself have chromatic number at least five. This is an ordinary true-plane induced subgraph; no terminal identification or auxiliary non-unit edge is used in its definition. In particular if the midpoint is absent, \(G[O]\) itself is at least five-chromatic.

If that subgraph had a four-colouring, colour \(N\setminus\{m\}\) with two disjoint new colours using §1. The terminals then get the same colour from the first palette, different from the midpoint's if present. They have no neighbours in \(O\), and any edges to the other two-coloured vertices cross the palettes. The resulting six-colouring contradicts forced inequality. The argument with \(k-2\) and \(2\) colours also works for any palette size \(k\ge4\), giving the lower bound \(k-1\) on the displayed subgraph.

There are four other pruning subgraphs. Set \(U_+=\{a(h),b(h)\}\), \(U_-=\{a(-h),b(-h)\}\). For every \(u\in U_+\), \(v\in U_-\), the graph
\[
G[\,O\cup(\{u,v\}\cap V(G))\,]
\]
is at least five-chromatic if merged six is impossible. Removing one vertex from each rung leaves a bipartite graph on both circles: the two residual hexagon paths can be given alternating labels with all their surviving endpoints opposite \(m\). The complement \(U\) was already bipartite and edge-disjoint from this finite component. If the displayed subgraph has a four-colouring, give the remainder of \(N\) two new labels, and give both terminals a label in the first palette unused by the at most two removed sites. This also works when sites are absent, and for \(k\ge5\) using \(k-2\) instead of four.

In particular, if \(G[O]\) is four-colourable, every proper four-colouring of it must **saturate** \(m\) and all of one of \(U_+,U_-\): a site is saturated if it is present and its neighbours in \(O\) include every colour. For \(m\) this follows from the first subgraph test. Any chosen \(u\in U_+\) and \(v\in U_-\) are nonadjacent (their distance is either \(\sqrt3\) or 2), so if neither is saturated one can extend the four-colouring to both when present, violating the corresponding test. Thus either all upper sites or all lower sites are saturated. The \(O\)-neighbourhood of \(m\) is disjoint from the \(O\)-neighbourhood of each of the four sites: the two common geometric unit neighbours of \(m,a(h)\), for instance, are \(p,b(h)\), neither in \(O\); use reflections for the others. The upper pair's common \(O\)-neighbours are contained in the single point \(1+i\sqrt3\), since its two geometric common neighbours are that point and \(m\). The lower case is reflected. In this four-colourable-\(O\) case the three simultaneous saturations therefore use at least eleven distinct vertices of \(O\).

These are necessary constraints, not a construction of an inequality gadget. They upgrade the earlier condition “\(O\) contains an odd cycle” for distance 2, and specify exact sites at which to attach a future forcing carrier rather than chasing individual solver models.

## 3. A simultaneous extension to any set of centres in a doubled triangular lattice

Let \(\Lambda=\mathbb Z+\mathbb Z e^{ih}\) and \(T\subseteq 2\Lambda\). On \(D=\bigcup_{p\in T}C_p\), the nongrid part \(D\setminus\Lambda\) is bipartite; it has no edges to \(D\cap\Lambda\), which is three-colourable as a subgraph of the triangular lattice. Thus the entire circle union is three-colourable, for any finite or infinite \(T\). The proof also gives the explicit graph separation.

Indeed, distinct centres of \(2\Lambda\) have either distance 2 or distance at least \(2\sqrt3>3\), by the lattice norm \(a^2+ab+b^2\), which is never 2 mod 3. At distances above 3 there are no cross unit edges (and no shared points); at distance 2 one can use §1. On any one circle the grid sites are exactly the six marked points (the lattice norm is 1 precisely in its six unit directions). Use absolute counterclockwise angular sector parity on every nongrid circle, relative to a fixed horizontal lattice direction. For a distance-2 pair making angle \(jh\) to the horizontal, the absolute angle on the first circle is \(jh+\theta\), and on the second it is \(jh+\pi-t\). Their parities are respectively \(j+\lfloor\theta/h\rfloor\) and \(j+\lfloor t/h\rfloor\) modulo 2, since \(\lfloor(\pi-t)/h\rfloor=2-\lfloor t/h\rfloor\) for nonmarked \(t\). This is the same parity comparison as §1. Any shared point is the midpoint of a distance-2 pair and belongs to the grid, so the nongrid labels are unambiguous. For the grid use \(a+b e^{ih}\mapsto a-b\bmod3\).

As a consequence, a finite unit-distance graph with a designated terminal set in a doubled triangular lattice can make all those terminals monochromatic in six colours whenever the induced subgraph on all other vertices outside their unit circles is three-colourable: use three labels on the circle union, three other labels outside, and give all terminals any one of the latter labels. The terminals are independent and have no neighbours outside the circle union by definition.

## Context

The target length 2 comes from [Galán's multi-distance transfer](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/forbidden_distances.md), under which a finite six-colour inequality gadget at this distance would yield a seven-chromatic unit-distance graph. A terminology collision is [Hughes, _Fractional Chromatic Numbers of Planar and Algebraic Unit-Distance Graphs_, §3.2](https://mathdiscoveries.org/static/papers/hadwiger-nelson-fractional/2026-12-06-v3/hadwiger-nelson-fractional-2026-12-06-v3-paper.pdf): its “two-circle colour-class size obstruction” is a fractional-dual theorem, not the tangent-circle decomposition here. Targeted exact-phrase searches found no stated match for the latter; no novelty or priority claim is made.


AI-assisted research and independent cross-checks with GPT‑6.2 Astra; not peer reviewed. These are necessary conditions only; no non-six-colourable graph is claimed.
