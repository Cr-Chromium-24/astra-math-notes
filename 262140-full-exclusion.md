# Excluding 262140 by two sign projections and a pentagon switch

**Theorem.** No proper six-label unit-distance coloring of the real plane or its real-algebraic points can omit all four unit-equilateral palettes
\[
                      123,\quad124,\quad356,\quad456 .
\]
These are the omissions of mask \(262140\) in [the sixteen-palette census](sixteen-palette-frontier.md). We keep its labeling. The permutations interchanging \(1,2\), interchanging \(3,4\), interchanging \(5,6\), and exchanging \(12\) with \(56\) by \((15)(26)\) preserve the list.

## 1. Two simultaneous cuts and local finiteness

Take one same-allowed-list weak representative with dense genuine opens, as in [the split-list setup](245758-local.md). In this **same** sample use the [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) for **each** of
\[
                      123\mid456,\qquad124\mid356 .
\]
Each binary projection is measurable and satisfies its almost-everywhere nonmonochromatic unit-triangle constraint. The regularization of its two macro signs is intrinsic to that projection; it requires no change of the given fine sample. The genuine fine closures \(F_i\) lie in the corresponding closed signs for both projections. For each cut the genuine macro opens have conull union; this is not asserted of the fine genuine opens.

Use the support \(S_p\) and connected robust graph \(G_p\) as usual: \(ij\) is robust when every neighborhood contains a nondegenerate compact continuum of \(F_i\cap F_j\). A cycle site has a simple cycle in this graph. By the census, §3, no triple has a nondegenerate continuum, and the robust upper graph consists of all pairs except \(34\). The [standalone verifier](verify-262140-full-exclusion.js) uses this order of graph bits from the least significant:
\[
             12,\ 13,\ 14,\ 15,\ 16,\ 23,\ 24,\ 25,\ 26,\ 35,\ 36,\ 45,\ 46,\ 56 .
\]

Take simultaneous generic angular charts on the circle at \(p\), with six locally constant exact lists at bearings \(t+k\kappa\), \(\kappa=60^\circ\). They exist on a dense open set of \(t\). Each slot is a singleton outside \(S_p\) or a pair in the robust upper graph. A pair cannot be a central robust edge: on a consecutive row a central edge needs a common completing choice avoiding that edge by [genuine wheels](common-star-no-genuine-support-continuum.md). For **each** cut some pure slot of each sign occurs somewhere by [no closed sign circle](binary-nae-no-closed-sign-circle.md). Consequently a cycle site is mixed for both cuts: a cycle using only one side would have the whole triangle of its three labels, leaving no possible pure slot of that sign. At this doubly mixed center, the two slots of every consecutive row have different signs for each cut, counting mixed as a third sign, by [the split-list tests, §1](245758-local.md) including [the binary rotation veto](binary-boundary-unit-pair-rotation-veto.md).

Use the row tests of [245727 local finiteness, §1](245727-local.md) with the present list and both sign conditions. To specify the tests unambiguously: for a row \(X,Y\) require disjointness and put
\[
 D(X,Y)=\{h:\exists y\in Y\ \forall x\in X,\ hxy\ \text{allowed}\},\qquad
 U=(D(X,Y)\cap D(Y,X))\setminus(X\cup Y).
\]
Require \(U\ne\varnothing\). For each \(x\in X\) require \(D(Y,\{x\})\) to meet \(S_p\) and also to meet \(U\), and reciprocally. For each robust central edge separately require \(x\in X,y\in Y\) completing both its labels and also completing some label in \(U\). These use [the outside-apex row](outside-apex-row.md).

There are 3,410 connected cyclic graphs on their incident labels passing these tests, including occurrence somewhere of both pure signs for both cuts. If a label occurs in every retained row union it is a **mark**, meaning its membership on generic slots alternates under \(\kappa\). All such sites together are locally finite by the [one-hue gap](one-alternating-hue-unit-gap.md). Among the 47 graphs left without a guaranteed mark, **neither** \(12\) nor \(56\) lies on any simple cycle. Thus the cycle loci for these two edges are locally finite. By [pair-local isolation](pair-local-bootstrap.md), the centers with an active \(12\) or \(56\) slot are locally finite too. Active means the slot is a pair with both labels supported at the center. Delete those active slots in the remaining row test. Only one graph still has all required pure signs, and it now has a mark. This proves local finiteness of **all** robust cycle sites. This argument discards sets of sites to prove local finiteness, not graph types from subsequent tests.

## 2. The charged alternatives

Use the angular family and cone tests of [245727, §1](245727-no-six.md) on the original 3,410 graphs. In brief:

* Require the common completing choice for each edge to go around the whole wheel consistently. Use the same witnessed-label and bilateral tangent tests with \(D\) and the present list. Both pure signs of both cuts are required somewhere in the family (a four-bit test). Require some slot avoiding each central edge, and the projected guard tests below. Remove words with a bilateral singleton witnessed by the occurrence of that hue in every family word; repeat to stability.
* The two guarded projections are now \(12\mid56\mid4\) at \(3\), and \(12\mid56\mid3\) at \(4\). These are proper on their respective links. For a supported guard and each pair of its classes require some avoided central-rim pair crossing between those classes. More precisely the pair must be a possible robust edge between the two classes, and some slot must avoid both endpoints of that edge. This is the same projected winding and adjacent-unit avoidance test as in the cited angular reduction.
* By local finiteness, [the strict pair signs](pair-local-bootstrap.md) now apply at every active slot. Use the three-axis sign feasibility and trimming of the normal sectors as in the cited angular reduction, and repeat the family checks.

The counts are 1,586 before the sign feasibility test and 772 after it. Write \(Q_p\) for the edges of \(G_p\) lying on simple cycles. A **charged** edge has a nonzero signed coefficient about the site, as in [the two-circle bypass, §1](two-circle-bypass.md). A charged edge belongs to \(Q_p\) and has an oppositely charged partner in a common continuum of its two closures. All the nonzero coefficients of one site form a circulation on \(G_p\), by counting a small common loop. In particular, on a graph consisting of a single cycle, one charge implies that every edge is charged.

The following are the only classification outputs needed. A **pentagon** here is any of the four graphs
\[
         2597,\quad2627,\quad5157,\quad5187,
\]
equivalent by the within-pair permutations. The first consists of \(12,14,23,35,45\).

1. There are 20 graphs with \(12\in Q_p\). Except for the pentagons, all guarantee marks \(3,4\).
2. There are 23 graphs with \(13\in Q_p\) not guaranteeing mark \(2\). Except for the pentagons in this set, each has \(1,2\) supported, some exact \(12\) slot, and every word containing \(12\) repeats this pair at all three positions of one parity. Necessity of an occurrence follows by deleting all words containing it and reapplying the family tests.
3. On the normalized pentagon 2597 every word alternates slots from the first and second columns below:
\[
              \{I=13,\ J=24\}\qquad\{6,\ 56\}.
\]
Both \(I,J\) occur somewhere, again by the deletion test.

Here and below any active \(ij\) arc extends to a full closed seam on this circle: its common component lies on the circle by the pair-local signs, and its width is at most \(60^\circ\) by the diameter bound. Both ends are charged for \(ij\) by [two-sided literal endpoints](two-sided-literal-endpoints.md). There are only finitely many such seams on each circle by local finiteness, with exact interiors dense since triple continua are impossible.

In output 2, a full \(12\) seam gives three such seams rotated by \(120^\circ\). Indeed the repeated-slot property on dense generic charts gives containment after the rotation by closedness, and the inverse rotation gives equality of the maximal arcs. Their corresponding ends are an equilateral triple of side \(\sqrt3\), all charged on \(12\). They cannot all mark \(3\) by [the equilateral alternator gap](equilateral-alternator-gap.md). By output 1, some end is therefore a charged pentagon.

## 3. The twelve possible signs of one ray

We prove that no pentagon can be charged. Suppose otherwise and take the normalized one, centered at \(p=0\). Choose limiting unit secants \(u,v\) at \(p\) from nondegenerate common continua of \(12,14\), respectively, furnished by the charges. On an interior exact bearing of \(I=13\), the projections of \(u,v\) have the same strict sign by pair-local isolation, since both are limiting secants of \(1\). On an interior exact bearing of \(J=24\) their signs are strictly opposite, since they are respectively secants of \(2,4\).

The first column in output 3 consists of active slots and the second of inactive ones. Since the full seams are finite, these column assignments and the active pairs are constant on the generic subset of each of finitely many open intervals of offsets. There must be an orientation change of the columns: the assignment reverses under a \(60^\circ\) shift. Rotate coordinates and reindex so this happens at zero, with even positions active for small negative offsets, odd positions active for small positive offsets. Write \(e_t=(\cos t,\sin t)\), \(r_k=e_{k\kappa}\), and let \(X_k\) be the active pair on the active side at spoke \(k\). Thus \(r_k\) is the end of its \(X_k\) seam, since the other side has neither label. In particular \(X_k\in Q_{r_k}\).

For a nonzero direction \(d\), use the six signs
\[
        D_k(d)=\operatorname{sgn}\big(d\cdot e_{k\kappa+\epsilon_k t}\big),
         \qquad \epsilon_k=\begin{cases}-1& k\ \text{even},\\1& k\ \text{odd},\end{cases}
\]
where \(t>0\) is sufficiently small. There are at most twelve vectors. If no limiting bearing is perpendicular, three consecutive signs are positive and the rest negative, giving six rotations. Otherwise \(d\) is parallel to \(T r_i\), where \(T\) is counterclockwise rotation through \(90^\circ\), for one of six choices of \(i\) with positive proportionality. Its signs are
\[
 L_{ki}=D_k(T r_i)=
  \begin{cases}
   \operatorname{sgn}\sin((k-i)\kappa),& k\notin\{i,i+3\},\\
   \epsilon_k,&k=i,\\
   -\epsilon_k,&k=i+3
  \end{cases}
\]
with indices modulo six. In particular one uses **one-sided** signs also at the two limiting zeros. Set \(D=D(u),\ E=D(v)\). Then \(X_k=13\) when \(D_k=E_k\), and \(X_k=24\) otherwise.

## 4. A reply at a terminal must respect all six signs

Test the 144 pairs of vectors from §3. Fix a spoke \(i\). On each side \(h=0,1\) (negative, positive respectively), take a limiting sequence of simultaneous generic offsets \(\delta\to0\) on that side. Pass to a fixed word \(Y\) at \(r_i\) with position zero facing back towards \(p\), that is,
\[
               Y_j=S(r_i+e_{(i+3+j)\kappa+\delta}).
\]
The two sides may use different words but must use one graph at \(r_i\). Use any graph from the 772 with \(X_i\in Q_{r_i}\); the union of the pools for \(13\) and \(24\) has 497 graphs. Impose just these conditions:

* \(6\notin Y_0\) since \(p\) lacks 6.
* If \(k=i+3+j\) has parity \(h\), then \(Y_j\cap X_k=\varnothing\) by equal-absolute-bearing disjointness: the two arcs at \(p,r_i\) have a transverse unit contact in that direction. Offsets may avoid the parallel directions.
* Every hue of \(Y_0\) has the limiting unit secant \((-1)^h T r_i\) at \(p\), by differentiating the reciprocal spoke. Test this direction against **all six** active sides, not just the side giving \(Y\). On \(X_k\) the hue in \(12\) must have projection sign \(D_k\) and the hue in \(34\) must have sign \(-D_k\), by the same strict pair signs as above. Therefore remove from \(Y_0\) the hue in \(X_k\cap34\) if \((-1)^h L_{ki}=D_k\), and the hue in \(X_k\cap12\) otherwise. Here removal means rejecting any word containing such a hue at position zero. Even when the limiting projection vanishes this comparison is valid: the limiting secant is tested at interior exact bearings on the active side, where the required projection is strict.

For each spoke intersect the guaranteed marks over the graphs allowing a reply on **both** sides. No extra mark is inferred by trimming their other words. The code caches permitted zero lists before the projection test by the parity \((i+3+h)\bmod 2\) of the three tested positions of \(Y\) and three bits indicating which of the corresponding \(X_k\)'s are \(24\).

Of the 144 patterns, 120 leave some spoke empty. In the other 24 patterns two consecutive spoke ends necessarily both mark the same hue from \(1234\). This is impossible. The two ends are one unit apart and give opposite membership bits at every common generic absolute bearing by [reciprocal alternation](reciprocal-switch-single-hue.md). But \(p\) has an open arc of this hue by output 3. A generic bearing in it, avoiding parallels for each terminal, excludes the hue in that bearing about both ends by transverse contact. This proves the pentagon exclusion.

## 5. The forced edge

Suppose there is a genuine guard of hue \(4\). The projection \(12\mid56\mid3\) of its link is proper. By [projected guard winding, §§1–2](projected-guard-paired-transition.md) and local finiteness, some nearby guard has a unit rim missing all cycle sites with nonzero degree in this projection. In particular the net signed counts across the classes \(12\) and \(3\) sum to a nonzero integer. These are the loop counts of the two-circle bypass: the rim avoids all cycle loci, so each sufficiently small edge chart has path-independent signed counts for fixed endpoint labels. Thus some site in the disk has nonzero \(13\) or \(23\) charge by punctured-disk cancellation. By symmetry take \(13\).

By §2 and the pentagon exclusion, every such charged site marks \(2\). A pair of opposite-charge partners is therefore exactly one apart, by the one-hue gap and the diameter of their common components. Every palette avoiding \(13\) contains \(2\), since \(456\) is forbidden. The [single-role crescent proof](98303-bridge.md) (§5, using [the explicit sectors, §1](241663-crescent.md)) now forces a sector of hue \(2\) at a partner, impossible by [the alternating tangent restriction, §1](reciprocal-switch-single-hue.md). To recall, the crescent at one partner inside its unit disk and exterior to the other's avoids \(1,3\) by nonstraddling. In the indicated triangle family the vertex of the forced hue is locally fixed by the genuine-wheel argument. It cannot occupy the far role tracing an arc of angular length \(120^\circ\), hence occupies one of the two sectors meeting the partner. This uses only the one forced hue, not uniqueness of the residual palette.

The same argument applies with a genuine \(3\) guard by symmetry. If \(3,4\) are both absent, only the four labels \(1256\) remain. Choose any genuine guard among them and use the other three as singleton projected classes (unused symbols allowed). The same rim argument forces a charge across the opposite pair \(12\) or \(56\). Output 1 and symmetry make this impossible, since the pentagons support \(3,4\) and the other graphs would mark these absent labels. This completes the proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
