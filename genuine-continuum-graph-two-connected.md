# The global continuum-contact graph of genuine six hues is 2-vertex-connected

Let $c$ be a weak proper measurable six-label coloring of the plane whose genuine pure open sets $O_i$ have dense union. Put $F_i=\overline{O_i}$. Let $G$ be the graph on the six labels in which $ij$ is an edge precisely when $F_i\cap F_j$ contains a nontrivial compact continuum, anywhere in the plane.

**Theorem.** $G$ is 2-vertex-connected. The genuine union need not be conull and $F_i$ need not equal the measured essential support. No BV, locally finite boundary, constant palette count, or rectifiability hypothesis is made. The graph is about continua in the genuine closures, not about $\Lambda_{ij}$.

## 1. The genuine palette list has connected rooted links on all five other hues

Let $\mathcal M_{\rm gen}$ consist of exactly the unordered palettes of unit equilateral triangles all three of whose sites lie in genuine opens. An exact all-genuine unit edge cannot have repeated hue: this would persist on a nonempty open set of rigid poses, contradicting weak propriety. Likewise an exact all-genuine triangle is an interior positive-measure witness to its palette, so $\mathcal M_{\rm gen}$ is contained in the original allowed list.

There exists an ordinary proper coloring of the real plane admitting only $\mathcal M_{\rm gen}$. For every finite system of unit-edge and triangle-palette constraints, translate its finitely many sites simultaneously into $O=\bigcup_i O_i$. The acceptable translations for each site are open dense, so a common translation exists, even arbitrarily small. Pull back the genuine colors there, and apply finite-coordinate compactness to all constraints.

By [universal six-palette transfer](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/universal-six-palette-transfer.md), there is therefore a weak six-label sample all of whose positive-pose palettes belong to $\mathcal M_{\rm gen}$. It is used only to infer a fact about this list; it need not preserve the original geometry. In a weak six-label sample every label has positive area and every unordered pair of distinct labels has positive unit-pair pose measure: otherwise omit the absent hue or merge the unrealized pair to obtain a weak five-coloring, contrary to the [no-five theorem](https://openai.com/index/the-euclidean-plane-is-not-five-colorable/). Completing a positive-measure unit pair to an equilateral triangle gives positive measure of some actual palette containing it; the other two edge tests fail on null sets since their rigid pose coordinates are measure-preserving changes of the original pose. Thus no vertex in any global rooted link is isolated. By the [density-root odd-link theorem, §1](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/density-root-odd-triangle-links.md#1-statement), every edge-containing component of an actual rooted link is nonbipartite. On the five other labels two disjoint such components cannot fit. Hence each actual link is connected on all five, and its supergraph, the rooted link of the genuine list $\mathcal M_{\rm gen}$, is connected on all five as well. The pair-shadow statement also ensures that every label occurs in a genuine palette and has a nonempty $O_i$.

## 2. A topological split across incompatible macro groups

Let $E,F$ be disjoint nonempty sets of hues. Assume that every cross intersection $F_i\cap F_j$, $i\in E,j\in F$, contains no nontrivial compact continuum. Write
$$
K_E=\bigcup_{i\in E}F_i,\qquad K_F=\bigcup_{j\in F}F_j,\qquad X=K_E\cap K_F.
$$
If $V$ is an open connected set covered by $K_E\cup K_F$, it cannot contain a genuine $E$ point and a genuine $F$ point. To prove this suppose there are such points $a,b$. A genuine open of one label misses the closures of all other pure opens, so $a,b\notin X$. Take an initial polygonal path in $V$ joining them, and a large closed disk $D$ with that path in its interior. Let $V'$ be the component of $V\cap\operatorname{int}D$ containing the path; it is open and connected. Each
$$
                         D\cap F_i\cap F_j \quad (i\in E,\ j\in F)
$$
is compact totally disconnected, since a nonsingleton connected component of this compact set would itself be a nontrivial compact continuum. Remove these finitely many sets successively using the compact-zero-dimensional detour lemma for an open connected planar set (the lemma and proof appear in [Robust contact cycles for closed covers](robust-contact-cycles-closed-cover.md), §1(B)). At each step the new domain is open and path connected and the endpoints remain. Thus there is a path from $a$ to $b$ in $V'\setminus X$, which is impossible since the two macro sets give a disjoint closed cover of this path with each side met. This uses no assertion that the untruncated sets are compact, nor any bound on the number of their connected components.

## 3. Exclude both a disconnected graph and a cut vertex

If $G$ is disconnected, split all six labels into nonempty groups $E,F$ with no cross edge. Their two macro unions cover the plane since the genuine union is dense and there are finitely many hues. By §1 each group has a genuine point. Apply §2 with $V=\mathbb R^2$, contradiction.

If deleting $r$ disconnects $G$, split the other five labels into nonempty $E,F$ with no cross edge. Every open connected component $V$ of $\mathbb R^2\setminus F_r$ is covered by $K_E\cup K_F$, so §2 applies to it. For each genuine $r$ root $x\in O_r$, its **whole exact unit circle** is disjoint from $F_r$: given a putative closure unit endpoint, approximate it by points of $O_r$ and move $x$ by the same small displacement, producing an exact unit edge with both endpoints genuinely $r$. The circle is connected and hence lies in one component $V$ of $\mathbb R^2\setminus F_r$. All genuine peripheral sites on that circle therefore come from at most one of $E$ and $F$. In particular no all-genuine $r$-rooted triangle has one peripheral hue in each group. As this holds for every genuine $r$ root, the rooted link at $r$ for $\mathcal M_{\rm gen}$ lacks every cross edge of this partition of its five vertices. This contradicts §1.

Thus $G$ is connected and remains connected after deleting every single hue. In particular **any upper graph** obtained by forbidding continuum contacts from a given allowed palette family must pass the same 2-connectivity test, since it contains the actual $G$. For ordinary or weak six-colorings with a prescribed homogeneous triangle palette family, the [universal same-profile dense-open theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/universal-profile-preserving-dense-open.md) gives the required dense genuine sample using only that family. Apply any existing justified continuum-pair pruning, such as single-deletion bipartiteness, common star, or recursive matching, to that allowed family. The theorem does not assert that those particular tests yield a new surviving-profile elimination; the numerical catalogue assessment is separate.


## 4. Exact frontier neighbors and a degree-two shell consequence

More generally, for a nonempty proper macro group $E$, write $K_E=\bigcup_{i\in E}F_i$ and let $N_G(E)$ be the set of labels outside $E$ joined in $G$ to at least one label of $E$. Then
$$
                       \partial K_E \subseteq \bigcup_{j\in N_G(E)}F_j .
$$
Otherwise a small ball at the offending boundary point avoids all neighbor closures. The ball is covered by $K_E$ and the closures of the other nonneighbor labels. It contains a true $E$ point because $K_E$ is the closure of the union of its own pure opens, and a true outside point by openness of the exterior of $K_E$ and dense genuine union. All cross intersections available in the ball are totally disconnected after compact truncation, contradicting §2. This statement applies as well with a certified upper graph in place of $G$.

In particular if a hue $r$ has only two possible continuum neighbors $s,t$, then $\partial F_r\subset F_s\cup F_t$. At a genuine $s$ root the unit circle avoids $F_s$, so every $F_r$-boundary contact on that circle lies in $F_t$. If the circle contains a true $r$ site, the connected component of its intersection with the **closed** $F_r$ through this site is a nontrivial proper closed arc: the site has an angular neighborhood in $O_r$, and the entire unit circle cannot lie in one $F_r$ component of diameter at most $1$ (by the open-to-closure straddle argument). Both arc endpoints necessarily belong to $\partial F_r\cap F_t$, since otherwise an interior point of $F_r$ would extend the arc. This concerns the maximal closed support arc around the true site, not the endpoints of every smaller genuine angular window, and does not force either endpoint to be genuinely $t$.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
