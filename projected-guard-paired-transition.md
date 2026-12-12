# A projected guard forces a paired literal transition

Consider pairwise disjoint genuine open sets $O_i$ of dense union in the plane, with $F_i=\overline{O_i}$. Assume all genuine unit pairs have unequal labels and all genuine unit-equilateral triangles obey a fixed allowed palette list. Let $G_p$ be the robust graph on the labels supported at $p$: an edge $ij$ requires a nondegenerate compact continuum in $F_i\cap F_j$ in every neighborhood of $p$, not necessarily containing $p$. Let $R_{ij}$ be its closed edge locus, and $Z_{ij}$ the closed locus where $G_p$ has a simple cycle using $ij$. Write $L_g$ for the graph of pairs extending a guard label $g$ to an allowed triple.

Suppose $O_g\ne\varnothing$ and there is a proper map
$$
                 \pi:L_g\longrightarrow K_3
$$
with symbols $A,B,C$. Fix the projected edge $AB$. For a nonempty open disk $H\subset O_g$ write $U=H+S^1$ for its open unit shadow. Let $E$ be any list of literal pairs containing all robust pairs occurring on $U$ whose projections cross $AB$. It need not contain pairs that occur only off $U$.

**Theorem.** If $\bigcup_{ij\in E} Z_{ij}$ is locally finite, then for some $ij\in E$ there is a compact connected subset of $R_{ij}$ meeting a unit circle about a point of $H$ and containing **two distinct points of $Z_{ij}$**. In particular the same conclusion holds with both points on one component of each of $F_i,F_j$.

**Own-mark obstruction.** Such a sample cannot exist if for every $ij\in E$ there is a choice $a(ij)\in\{i,j\}$ such that every point of $Z_{ij}$ alternates that chosen hue on its unit circle. The choice may depend on the edge but is fixed across its cycle locus. Indeed the [one-hue gap](one-alternating-hue-unit-gap.md) gives local finiteness, and the [own-alternator theorem](own-alternator-component.md) prohibits the resulting pair.

The theorem also applies if just one rim in the disk has positive clearance from the selected cycle loci and a sequence of arbitrarily fine synchronized subdivisions with genuine endpoints; for this variant local finiteness is unnecessary. No assumption about the labels' behavior at a nongenuine point or about the preservation of actual palettes under a preparation is made.

## 1. Adjacent projected charts

The shadow $U$ misses $F_g$, by translating into the genuine guard margin. Project each $G_y$, $y\in U$, by $\pi$, keeping all supported projected vertices and the noncollapsed edges. This is a connected graph (possibly a singleton), by [local robust connectedness](robust-contact-cycles-closed-cover.md). We only need the following two properties, extending the [projected chart argument, §1](guard-disk-02627.md). Take $y,z$ unit apart having a common unit-equilateral apex $h\in H$.

* If the projected graph at $y$ is a singleton, its label is absent at $z$. Otherwise translate $z$ slightly into a genuine point of that projected label, keeping $y$ in a neighborhood with only this projection and keeping the apex genuine. One further tiny translation makes $y$ genuine too, contradicting properness of the link projection.
* A projected edge at $y$ forces the third projected label at $z$. Indeed use a literal robust edge realizing it; genuine wheels on shrinking witnessing continua can be taken with the two relevant rim sites approaching $h,z$, by [true-wheel density](common-star-no-genuine-support-continuum.md). Their first label is the guard. Realize each of the two literal center labels separately by small translations preserving both genuine rim sites' labels. The second rim site must avoid the two projections, proving the claim by closedness of the finite union of supports of the third label.

Two adjacent projected graphs have **no common edge**. Otherwise the missing projected label is forced along an open arc about $y$ through $z$, and an open arc about $z$ through $y$, by the open guard margin. Normalize $y=0,\ z=u$, $|u|=1$, and denote rotation through $s$ by $R_s$. These two arcs have parameterizations $z(t)=R_tu,\ y(s)=u-R_su$. Fix a sufficiently small nonzero $t$. At $s=0$, the distance from $z(t)$ to $y(s)$ equals one and the derivative of its square is $2\sin t\ne0$. Approximate $z(t)$ by a genuine point of the forced projection; solve for a nearby $y(s)$ at distance one by the strict brackets. The corresponding apex remains in $H$. Translating to make the second point genuine of the same projection, while preserving both other open margins, is impossible. This excludes a common projected edge even when the forced projected class has several literal labels.

## 2. Projected winding

Choose $h\in H$ whose unit circle misses the selected cycle loci and has all subdivision vertices genuine in a prescribed sequence of sixfold refinements. The first condition excludes only finitely many circles in any relatively compact subdisk, by local finiteness. The second is a countable intersection of dense open conditions on the center, by translation. The rim has positive clearance from the closed union of selected cycle loci.

Use the [synchronized meshes and trace, §2](81919-ordinary-exclusion.md). For precision, use a radius-four disk about $h$, with the rim a common chain of edges. One can radially map concentric regular hexagons on a refining triangular grid to these circles. The $60^\circ$ shift on the rim respects the subdivision. Assign shrinking literal ball charts to every triangle, and additional charts to rim edges in synchronized sextuples centered at actual hexagon slots of the rim. A finite cover and Lebesgue number give sufficiently fine cyclic subdivisions with those choices. Use genuine vertex witnesses, fixed at the genuine rim vertices. On every edge choose a single literal path valid in all its incident charts, reversing it on reversal, by the [mesh and planar detour construction](every-hue-robust-cycle.md). Thus on the rim each noncollapsed projected step is an edge of its projected chart.

Put the symbols in cyclic order $A,B,C$ on a circle and realize the projected rim walk continuously by the short edges. Within each synchronized sextuple delete consecutive repetitions. A constant path in a nonsingleton graph makes a short excursion along one incident edge and back; the others traverse their steps without pauses. Stagger all interior vertex visits of the nonsingleton paths. By §1, neighboring shifted paths have disjoint edge interiors, and a singleton label cannot occur on its neighbor. At the subdivision vertices the actual projected labels already differ by the genuine guard triangle law. This produces a continuous trace $f$ with
$$
                 f(t+\pi/3)\ne f(t)
$$
at every angle. A lift in turns therefore has shift difference lying in one fixed interval $(m,m+1)$, $m$ an integer. Summing six shifts gives $6m<\deg f<6m+6$; the degree is nonzero.

The degree equals the sum, over the literal edges projecting across $AB$, of their signed net counts, oriented from $A$ to $B$. This follows by counting signed crossings of an interior point of $AB$; the short return excursions contribute zero. Only edges in $E$ can contribute. Consequently one fixed literal edge $ij\in E$ has nonzero net count on a subsequence of these meshes.

## 3. Opposite literal charges

On each selected mesh retain the closed triangles whose boundary walks use an $ij$ step in either orientation. Group them by connected components of their union, allowing vertex contacts. Both triangles incident with a rim $ij$ step belong to the same group. Choose a group with nonzero net rim count. Its chart centers lie in $R_{ij}$, and a Hausdorff subsequential limit of the group is compact connected, meets the rim, and lies in $R_{ij}$. In particular it lies in a component of $F_i$ of diameter at most one, by connectedness and genuine-to-closed unit noncontact. Hence the groups eventually miss the outer boundary.

Sum the positively oriented triangle counts separately inside and outside the rim within the selected group. Internal steps cancel; any triangle across an $ij$ step is retained in this same group. The sums are therefore the nonzero net rim count and its negative. On each side some triangle has nonzero $ij$ coefficient, so its closed walk in the chart graph yields a simple cycle using that edge. Its chart center belongs to $Z_{ij}$. Since chart radii tend to zero, positive clearance of the rim separates the two limiting centers strictly on opposite sides. Both belong to the limiting group. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
