# Private support lists on finite carriers force original open patches

Research note, 10 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed. This uses the [global old-support sweep](universal-dense-open-normal-form.md#2-global-one-pass-sweep). Let \(k=\chi(\mathbb R^2)\) and suppose \(c\) is any weak proper measurable \(k\)-coloring. It may obey an arbitrary permitted unit-triangle family and no changes to \(c\) are required for the claimed original patches. Let \(H_i\) be its original closed essential supports, \(S(y)=\{i:y\in H_i\}\), and \(O_i\) its original maximal genuinely a.e.-pure open region. Fix one finite unit-distance graph \(F\subset B(0,r)\) with chromatic number \(k\), with \(N\) vertices. Such a graph exists by finite graph compactness at the ordinary chromatic number. In the presently relevant hypothetical weak six-coloring, ordinary-to-weak equality and [OpenAI’s five-color exclusion](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex) give \(k=6\).

## 1. Old supports give private labels on almost every exact carrier

Take the actual swept coloring \(c'\), before any free chamber choice, from the global old-support sweep. It satisfies \(A'_i\subset H_i\) a.e., and its current \(i\)-sites almost never have any unit pose into the original \(H_i\). If desired it still obeys the original specified palette law. For any fixed direction \(u\in S^1\), its forbidden incidence
\[
        \int \phi(y)\,1_{A'_i}(y)\,1_{H_i}(y+u)\,dy
\]
vanishes for every nonnegative bounded compactly supported spatial cutoff \(\phi\). It vanishes for angular-a.e. \(u\) by the swept law, and is continuous in direction by spatial local \(L^1\) translation continuity of \(1_{H_i}\) and boundedness of other factors. Exhausting spatial windows yields zero failure for a.e. translate at **every fixed direction**. A fixed equilateral motif law, when used, has the same fixed-orientation extension by the product estimate for finitely many local \(L^1\) factors.

Take any fixed rigid orientation of \(F\), and any fixed center shift coordinates for it. On almost every translation \(z\), all vertex unary admissions and all directed edge old-support exclusions hold simultaneously. Write \(S_v=S(z+v)\) and \(p_v=c'(z+v)\). Then
\[
                 p_v\in S_v\setminus\bigcup_{w:\,vw\in E(F)}S_w .
\tag{P}
\]
In particular \(p\) is a proper \(k\)-coloring of \(F\). If triangle palettes are tracked, any actual exact unit triangles of this finite carrier additionally obey the original allowed palette law in \(p\), by the same finite union of null sets. The subsequent finite graph argument needs only (P). The selected labels \(p_v\) generally need not be the old actual labels except where the old support list is a singleton.

## 2. Quantitative open patches in the original coloring

In any proper \(k\)-coloring of a \(k\)-chromatic graph, for every hue \(i\) there is an \(i\)-vertex seeing all other \(k-1\) hues among its neighbors: otherwise recolor each vertex of the independent \(i\)-class to a missing neighbor hue and eliminate \(i\). This vacuously catches an absent \(i\)-class as well. At such a vertex \(v\) of (P), all those neighbor hues are excluded from its old \(S_v\), so \(S_v=\{i\}\). For any point with this singleton support, finitely many other closed supports miss a neighborhood, and the original actual color is a.e. \(i\) on that neighborhood. Thus \(z+v\in O_i\) of **the input sample**. This holds simultaneously for all hues in almost every translate of the very same finite carrier.

In particular for every \(q\in\mathbb R^2\), every \(\delta>0\), and every hue \(i\), integrate
\[
 1\le\sum_{v\in V(F)}1_{O_i}(z+v)
\]
over \(z\in B(q,\delta)\). Since each translated disk is contained in \(B(q,r+\delta)\),
\[
              \boxed{\quad |O_i\cap B(q,r+\delta)|\ \ge\ \pi\delta^2/N .\quad}
\]
The sum over hues similarly bounds the original pure-open union below by \(k\pi\delta^2/N\). In particular, as the disk radius tends to infinity, the lower area fraction is at least \(1/N\) for every original pure phase and at least \(k/N\) for their union, uniformly in the disk center. No positive lower bound on the radius of any individual original pure component is supplied. As a topological corollary the finitely many closed translates \(\overline{O_i}-v\) cover the plane for each rigid orientation of \(F\), since their union contains a conull set and is closed. These statements concern every original **measurable weak** minimum-color sample, not geometric open regions of an arbitrary nonmeasurable ordinary coloring.

## 3. Every hue pair is connected inside the same finite carrier

For any distinct \(i,j\), some connected component of the subgraph of \(F\) induced by the \(p\)-hues \(i,j\) contains both an old singleton \(i\) and an old singleton \(j\). Otherwise each such component has no singleton \(i\) or no singleton \(j\). Use the first branch whenever there is no singleton \(i\), even if both types of singleton are missing. In that branch switch all its \(i\)-vertices to an arbitrary different hue in their own old support list, keeping the \(j\)-vertices. Those alternatives never equal \(j\) at a nonisolated vertex of the component by (P), and no two switched \(i\)-vertices are adjacent; at an isolated \(i\)-vertex using alternate \(j\) is also safe. In the remaining branch there is at least one singleton \(i\) and no singleton \(j\); switch all its \(j\)-vertices to different hues in their own lists first. At any such vertex adjacent to an \(i\)-vertex \(i\) is not in its old list by (P), so the new hue is outside \(\{i,j\}\). Now recolor every \(i\)-vertex of this component to \(j\) (including an isolated singleton \(i\), if any). No edge joins different components of this induced graph. An unchanged vertex of any other hue never conflicts with a switched old-list hue by (P); the only switches that may be outside their list are the final \(i\to j\) moves in a component, and outside that component no unchanged vertex has hue \(j\) at a neighbor. Thus these changes make a proper \((k-1)\)-coloring of \(F\), contradiction.

A shortest such path between opposite old pure endpoints within their component is an odd alternating \(p\)-colored unit path in the exact finite carrier, with all intermediate vertices old genuinely mixed support (not singleton); an intermediate singleton of either endpoint type would shorten it. The endpoints are in the original open \(O_i,O_j\). This is a bounded true unit-edge path in the **swept** coloring, not a claim of original alternating labels at the interior vertices, a direct pure-to-pure unit edge, or profile preservation of the temporary \((k-1)\) recoloring used only for graph contradiction.

## 4. Companion exact multi-root obstruction

Independently of minimality, the same global sweep gives closed supports \(K_i\subset H_i\) of \(c'\) covering the whole plane, with no exact unit between \(K_i\) and \(\operatorname{int}H_i\). Thus for **every** \(z\), the old frozen-shadow list
\[
        I(z)=\{i:\ S(z,1)\cap\operatorname{int}H_i\ne\varnothing\}
\]
is a proper subset of the hues, and the entire \(K\)-list at \(z\) avoids \(I(z)\). If exactly one hue is outside \(I(z)\), it is genuinely open pure in \(c'\) near \(z\): the finitely many open witness shadows persist on a neighborhood and rule out every rival \(K_i\) there. In particular two old constant-support open chambers with complementary support lists cannot have points at distance \(0<d\le2\), since their two circles would have a common exact point whose \(K\)-list was empty. Their closures are at distance at least 2. More generally the old interior support labels of any finite collection of unit neighbors of one exact target cannot cover all \(k\) hues. No rectifiability or original actual-shell deficiency is needed; this also does not assert that all old closed-support contacts from exceptional noninterior points can be counted.

The constant \(N\) comes from any finite witness with \(\chi(F)=k\), not necessarily a smallest one. In the hypothetical six-color case the existence of a suitable witness follows from the five-color exclusion and compactness; no explicit non-five-colorable finite carrier or numerical value of \(N\) is claimed here.


For comparison, the [open-piece lemma and regularity program in Kooshi/Ferrous, ROADMAP §A](https://github.com/kooshi/hadwiger-nelson/blob/main/ROADMAP.md) analyze consequences starting from a genuine open piece or from additional regularity. The density-point completion in [Koshelev, Kupavskii and Voronov](https://arxiv.org/html/2610.18907v1#S7) freezes existing density-one colors. The conclusion here quantifies the open pure regions of the original sample without assuming such regions at the start.

