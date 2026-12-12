# Two robust cycle sites at unit distance, with no finiteness assumption

Let $O_1,\ldots,O_6$ be disjoint open sets of dense union in the plane, each avoiding unit distance. Write $F_i=\overline O_i$ and $S(p)=\{i:p\in F_i\}$. In the [robust graph](robust-contact-cycles-closed-cover.md) $G_p$ on these labels put $ij$ precisely when every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$. Let
$$
                         Z=\{p:G_p\text{ contains a simple cycle}\}.
$$
The graphs are connected and their vertex and edge loci are closed, so $Z$ is closed.

**Theorem.** There are $p,q\in Z$ with $|p-q|=1$.

The assertion is about the robust graphs of the dense-open sample. It does not say that two genuine points can share a hue, assert any angular regularity at either endpoint, or preclude the sample's existence. No local finiteness, signed point charges or nontrivial common-contact continua through individual sites of $Z$ are assumed.

Suppose instead that $Z$ has **no** unit pair. All its sites have exactly three labels by [unrestricted gaps](unrestricted-unit-cycle-gaps.md), since each site has its unit circle clear of $Z$, and a cycle needs at least three labels. Its graph is the triangle. The triple of labels is called the site's *type*. Every two sites of $Z$ at distance below two have intersecting types, by [the unrestricted complementary gap](unrestricted-complementary-gap.md).

## 1. Proximity classes and types in a disk

For a fixed type the relation "distance strictly below one" is an equivalence relation by [the equal-type outer gap](equal-triple-outer-gap.md) and [the degree sign theorem](equal-triple-degree-sign.md). Within one class all distances are strictly below $\sqrt3-1$. A closed unit disk meets at most two classes of any given type. Each class is compact: the part of $Z$ of this type is closed, since limits still support the triple and all sites of $Z$ are trivalent; a limit of members is within distance below one of any fixed member. There are uniformly $O((R+1)^2)$ classes meeting a disk of radius $R$, by separation of representatives of each type and the twenty possible types.

Fix $p\in Z$, with $S=S(p)$ and $T$ the other triple. We need this assertion:

> For **each** pair $i,j\in T$, at least two different types containing $i,j$ occur on $Z$ in the open unit disk at $p$.

Here is the proof, keeping the distinction between an actual site and a point charge. Use a clear annulus $a\le |x-p|\le b$, $3/4<a<1<b<3/2$, as in [the three-hue annulus law, §1](unrestricted-three-hue-annulus.md). Use the clusters there in the full radius-four window and the fixed large-member threshold $\delta=(b-a)/2$. With $\epsilon$ sufficiently small, take the finite lifted cluster circulation on the unit circle; its literal projection is $d\,\partial T$ with $d\equiv3\bmod6$. For **every** edge of its nonzero support take a spanning common contact between a site of $Z$ strictly inside and another strictly outside the unit circle in the indicated two clusters. This is exactly [the annulus law, §3](unrestricted-three-hue-annulus.md), using the finite list of all nonzero edges instead of the edges of just one cycle. Indeed the mesh carrying group for that edge cannot reach the outer boundary of the radius-three disk, and must have nonzero triangle coefficients on both sides of the circle. Their shrinking chart centers limit to the two sites of $Z$. The contact has diameter at least $b-a$ and so belongs to both compact large-member families. The edge's labels are in $T$ by nonstraddling.

Perturb the center generically, keeping radius one, as in the annulus law. Each chosen contact still meets the new circle. For each edge choose its direction at such a meeting. Each incident cluster vertex has a compact large-member trace inside a shortest arc of length strictly below $60^\circ$; the unions of these arcs by label are disjoint from their respective $60^\circ$ shifts. They cover the circle with literal map of degree $d$. The same trace-midpoint walk through the selected edge directions has total angular winding one.

Thus [the torus and shift arguments for three transition groups, §§1–2](three-transition-groups.md) apply to the finite cluster data just described, without using individual point charges or the last paragraph of §2 there. Specifically, merging the horizontal label arcs and inserting vertical changes at the selected directions gives a simple cycle of odd angular winding. At a generic angular fiber it has at most two crossings, so exactly one. The resulting forward circular word has literal degree $d$ and disjoint label lists under the $60^\circ$ shift. Hence its directions of changes on any fixed pair $ij$ cannot be captured by two arcs shorter than $60^\circ$.

If the inside sites selected for the $ij$ edges all had the same type, they would belong to at most two proximity classes. Within each such class their $F_i$ components have all cross distances at most one, by [the component sign lemma](short-lifted-cycle-barrier.md) applied to the actual components containing the inside sites. These same components contain the selected contact points on the perturbed circle. The comparisons of those points are strictly below one by genericity on the large-member families. Thus the selected directions in each class fit in an arc shorter than $60^\circ$, impossible. This proves the assertion. The third label of every such type is in $S$ by the complementary gap.

## 2. Two local restrictions on *all* robust cycle sites

We first obtain the **no-fork rule**: $p$ cannot have two other sites of $Z$ in its open unit disk such that the three types are three distinct triples of a four-label set. Indeed write $S=(s_1,s_2,s_3)$, $T=(t_1,t_2,t_3)$ and take cyclic indices. For each $z$, at least two different types
$$
                         [s_a,t_{z+1},t_{z+2}]
$$
occur there by §1. Each excludes the complementary type $[t_z,s_{a+1},s_{a+2}]$ in the same disk. Hence at most one of these latter three types occurs for each $z$, as required.

Next, $p$ has a **private pair**: a pair of its labels such that all sites of $Z$ within distance below one retaining that pair have type $S$. This needs only a finite mesh computation of *literal* charges, not a definition of charges at the individual sites.

Triangulate the closed unit disk at $p$ finely with small graph charts as in [unrestricted gaps, §2](unrestricted-unit-cycle-gaps.md), using chart centers in the disk, supported vertex labels, and edge words in the unions of the graphs along the edges. For a triangle the closed boundary word lies in its center graph. Its integral circulation is zero unless the center is in $Z$, when it is a signed integer multiple of the boundary of its center type. Such centers are strictly inside since the rim is clear. The sum over triangles is $d\,\partial T$ by cancellation and the annulus law, with $d$ odd. Repeated centers are allowed. Write $L$ for the total coefficient of $S$ and write $B_{az},C_{az}$ for the totals on ordered triples
$$
            [s_a,t_{z+1},t_{z+2}],\qquad [t_z,s_{a+1},s_{a+2}].
$$
Here $\partial[i,j,k]=[i,j]+[j,k]+[k,i]$ with opposite orientations negating. There is no type $T$ in the disk. Comparing oriented edges within each triple and across the two triples gives
$$
 {\bf1}^{t}B=d{\bf1}^{t},\qquad C{\bf1}=-L{\bf1},\qquad
 BR=-RC,\qquad
 R=\begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}.
$$

If no pair were private, every $C$ row would have an occurring type, not necessarily with nonzero coefficient. At most one per column can occur by no-fork. Thus the occurring types form a permutation matrix; choose the two orders to make it diagonal, using the new orientations throughout (the new $d$ is still odd). Hence $C=-LI$; also $B_{aa}=0$ by complementary exclusion. We get $(B-LI)R=0$, so $B-LI$ has constant rows. Its diagonal forces every entry to be $-L$, giving $d=-2L$, impossible. This proves the private-pair rule without any upper bound on a mesh coefficient.

## 3. A fixed cubic-bound graph

Build a simple graph $G$ on **all** the proximity classes in §1. Join classes $P,Q$ of different types sharing two labels if some pair of their sites share an actual closed component of **one** of those two labels. Fix representatives $z_P\in P$. Edge lengths are below three.

The graph has degree at most three, by the following argument. In detail, an adjacency witness $q\in Q$ sharing an $i$ component with $p_0\in P$ is within distance strictly below one of **every** member $p'$ of $P$. Indeed the $i$ components of $p',p_0$ have all cross distances at most one by the sign lemma, and $Z$ has no unit pair. For each added external label no-fork therefore allows only one neighbor type. Two witnesses $q,q'$ for that same type are near each other by applying the sign lemma in the label in which $q'$ shares a component with a member of $P$: $q$ also supports it and is near that member. Thus they have the same class.

For a single actual component $v\subset F_i$ make its link graph on the other five labels, with $jk$ when $v$ meets a site in $Z$ of type $ijk$. It is triangle-free by no-fork since the sites there have pairwise distance below one. The classes represented on $v$ induce the line graph of this link in $G$: all representatives of an identical type on $v$ are in one class, and adjacency of two types there requires and suffices that the link edges share a label.

In this induced graph any chordless cycle of length at least four comes from a simple cycle in the link, so has length at most five. A pentagon forms an isolated finite component of $G$. In fact the link is a five-cycle since any chord makes a triangle. At a represented site of type $ijk$, the pairs $ij,ik$ are used with other types on $v$, so $jk$ is private. Every neighbor witness must then support $i$, and since near that site it is near every site on $v$ by the component sign lemma. It cannot add a chord of the link by no-fork. Thus its class is already one of the five.

## 4. Approximating the graph on finite windows

For each integer $R>30$ use the open $\epsilon$-clusters of each closed hue relative to the closed disk $D_R$ of radius $R$ about the origin. The parameter may be chosen separately at each $R$. We need two properties, valid for all sufficiently small $\epsilon$ at this fixed $R$:

* The cluster closures have diameter below two.
* For every cluster $U$ of hue $i$, the classes $P$ meeting $U\cap Z\cap F_i$ are **all represented together** on some single actual $F_i$ component, if the list is nonempty. The representing sites may differ from the points of this intersection.

For the first assertion, a Hausdorff limit of compact connected cluster closures as $\epsilon\to0$ lies in $F_i$ and thus has diameter at most one. For the second, if there are counterexamples take a sequence with fixed hue and fixed list of classes; only finitely many meet the disk. Each class is compact. The same connected limit meets every class in the list, so its actual component represents them all, a contradiction. In particular we do **not** require a globally uniform positive cluster scale, nor do we replace all true components by near-equals simultaneously.

Triangulate $D_R$ as in §2 with graph charts centered in $D_R$, of radii below $\epsilon/4$ and mesh below one, and lift every step on a triangle to the unique relevant cluster of each label. The chart center is in the same cluster whenever that label is used: the line segment to it stays in the convex disk and the chart ball. Along each mesh edge the labels of its word are supported somewhere on the edge, so its lifts agree on neighboring triangles. Thus a triangle of **odd** boundary coefficient on its center type contributes one abstract triangle on the three labeled clusters. Ignore all other triangles. Each selected triangle is assigned the class $P$ of its center.

All chains and winding counts from now on are modulo two. The boundary of the selected triangles is exactly the lifted word chain on $\partial D_R$. Choose a point $z_U$ in each used cluster. Realize the abstract triangles and the boundary by straight sides. For a generic point $x$ in the unit disk, their summed boundary winding is one: on each outer mesh edge the vertices used in its lifted word are within distance two of every point of that edge. Its straight word realization is homotopic to the corresponding boundary traversal away from $x$, by interpolation, for $R>30$. One may choose the same $x$ for all integer $R$, off all the countably many segments and vertices used here and below. Equivalently take winding modulo two by crossing a generic ray from $x$.

## 5. Transferring degree to graph faces

Cone each selected triangle to its class point $z_P$. Pair all occurrences of each unoriented cluster edge $UV$, leaving just one unpaired when the count is odd. Unpaired edges occur only at the outer boundary in the sense that the two clusters meet $\partial D_R$. Their incident site and class point are therefore within three of that boundary. For a paired occurrence with classes $P,Q$, replace
$$
                    [z_P,z_U,z_V],\quad[z_Q,z_U,z_V]
        \quad\text{by}\quad
                    [z_U,z_P,z_Q],\quad[z_V,z_P,z_Q].
$$
The boundary chains agree. Equal classes cancel outright; unequal ones are adjacent in $G$. Indeed §4 puts both classes on a single actual component of the first hue, so if of one type they would already agree. Otherwise their types share the two edge labels. Notice that this step only asks for an actual common component of **one** of the hues, not a simultaneous contact in both.

Discard unpaired cones and every remaining cone at a cluster vertex incident with an unpaired edge. These are all within six of the outer boundary: such a cluster meets the boundary, both sites assigned to a cone at it belong to the cluster, and the sites are within one of their class points. Their bounded lengths ensure zero winding about $x$. For each surviving cluster vertex $U$ the cone bases form a finite even graph on the classes represented there. Indeed each original triangle at $U$ had two incidences of its class, and discarded equal pairs change parity by zero. Decompose into simple cycles, discarding doubled steps. The apex edges cancel, so the total winding is the sum of the windings of those base cycles. All occur in induced line graphs as in §3, by the second property of §4.

Split each cycle along chords until chordless, preserving edge parity and winding. We have a finite family of triangles, chordless squares and pentagons of the fixed graph $G$ with summed winding one. Every edge with both class points in the disk of radius $R-10$ has even incidence: every swapped pair contributed its base edge twice, and only discarded boundary cones could violate this. Pentagons occur only in isolated components of five vertices. If all their edges are in that inner disk they contribute total winding zero by even edge incidence; otherwise they are far from $x$ by the bounded lengths and diameter two in the component graph. Discard them. Reduce multiplicities of all other faces modulo two.

Taking a diagonal subsequence as $R\to\infty$ gives a subset of triangles and chordless squares of $G$ with **every** edge incidence even and total winding one about $x$. In fact each edge has only finitely many possible incident faces, and just finitely many such bounded faces can wind about $x$, by the growth bound in §1. Hence neither property can be lost in the limit.

## 6. Contradiction

Apply [the short-face parity lemma](cubic-short-face-parity.md). Its hypotheses are exactly the degree bound three, bounded geometric edge lengths, polynomial spatial vertex counts, and the face family just obtained. To recall, minimizing exponentially weighted perimeter removes repeated corners by a local two-square swap. The used graph is then cubic and every edge matches the other two neighbors of its endpoints across triangles or squares at graph distance at most one. Averaging a 1-Lipschitz function over each closed star of four vertices is therefore $1/2$-Lipschitz and changes values by at most $3/4$. Applying this to graph distance gives component diameter at most three. Finite components cannot carry nonzero total winding with even edge counts. This contradiction proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
