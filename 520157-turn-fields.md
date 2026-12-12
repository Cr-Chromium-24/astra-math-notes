# Integer turn fields and marked tangent propagation in 520157

Use a dense-open proper six-label sample in the plane with the four forbidden unit-equilateral palettes
$$
                        124,\quad135,\quad236,\quad456.
$$
Every ordinary instance implies such a representative by the transfer used in the [sixteen-palette census](sixteen-palette-frontier.md); we only work in the representative. Write $O_i$ for the disjoint genuine opens of dense union and $F_i=\overline{O_i}$. A genuine $i$ point is not unit from $F_i$; distances from any point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one. In particular its connected components have diameter at most one.

This is a **necessary structural reduction**, not an exclusion of the list.

## 1. The tetrahedron and the local turns

Read the hues as edges of a tetrahedron $K_4$, in the order
$$
   1=AB,\quad2=AC,\quad3=AD,\quad4=BC,\quad5=BD,\quad6=CD.
$$
The forbidden palettes are the four triangles. Call opposite edges *mates*, denoted $k,\bar k$. By the census, the upper robust graph is the line graph: pairs are possible precisely except for $16,25,34$ at the level of this upper list. The only possible three-label continua are the stars
$T_A=123,T_B=145,T_C=246,T_D=356$, and four labels cannot share a nondegenerate continuum.

Write $S(p)=\{i:p\in F_i\}$ and $G_p$ for its connected robust graph, with edge $ij$ if every neighborhood of $p$ contains a nondegenerate compact connected subset of $F_i\cap F_j$. The edge locus $R_{ij}$ is closed. We use [local connectedness of the robust graph](robust-contact-cycles-closed-cover.md), not local connectedness of any support.

Orient the six tetrahedral edges alphabetically. For $k=vw$, $v<w$, count the steps in a hue path from $k$ to $T_v\setminus\{k\}$ minus the reverse steps; call this coefficient $c_k$. On a closed walk it is the negative of the analogous count for $T_w$. Consequently the six coefficients of a closed walk form a circulation on $K_4$: the outgoing-minus-incoming sum at vertex $v$ counts the signed steps inside $T_v$, whose contributions cancel in pairs.

Say $p$ has a **turn at $k=vw$** if some closed walk of $G_p$ has nonzero $c_k$. Equivalently, after deleting $k$ a path joins a neighbor of $k$ from $T_v$ to one from $T_w$. Indeed split a closed walk at successive visits to $k$; and conversely close such a path through $k$. This defines a closed locus $Z_k$. A cycle confined to one star need not yield a turn. Write $Z=\bigcup_k Z_k$.

**Local screen.** Every $p\in Z$ supports at least four labels and alternates **both members of some mate pair**. That is, on dense open angular charts on its unit circle each of those labels occurs in alternate slots under the $60^\circ$ shift. This implies local finiteness of $Z$ by the [alternating-hue unit gap](one-alternating-hue-unit-gap.md). In fact $Z$ is covered by three sets with minimum distance one.

Here is a [standalone exact replay](verify-520157-turn-fields.js). Symmetry of the tetrahedron permits fixing the turn at 3. Generate connected subgraphs of the line graph on their actual vertex sets with a turn at 3, i.e. a path as above from the $12$ to the $56$ side after deleting 3. At any actual center use the dense open angular charts where the exact lists $X_m$, $0\le m<6$, are constant on the six simultaneous slots. Each list is a singleton outside $S=S(p)$, a permitted pair or a star triple. Adjacent slots are disjoint by transverse unit contact. Impose:

* For every edge $ij\in G_p$, some simultaneous choices $x_m\in X_m$ have all successive pairs in $L_i\cap L_j$, where $L_i$ is the link at $i$. This follows by [genuine wheels on shrinking continua](common-star-no-genuine-support-continuum.md) and then translating to either center label.
* Define $D(X,Y)=\{a:\exists b\in Y\ \forall c\in X,\ abc\text{ legal}\}$. For adjacent $X,Y$, each $i\in X$ satisfies $S\cap D(Y,\{i\})\ne\varnothing$, and reciprocally. Indeed take a nearby genuine $i$ at $x$ and solve for a point $y$ on the $Y$ arc at unit distance by transversality. Vary the angle of $y-p$ and that of $x-y$ independently, retaining the genuine margin at $x$. The apex on the side near $p$ varies with rank two off the parallel positions, so it can be made genuine in one hue of $S$. Approximating $y$ by each of its genuine hues in turn and translating the whole triangle proves the assertion.
* For each $j=0,1,2$, require
$$
 T_j'=S\cap\bigcap_{m=j,j+3}
        \bigl(D(X_m,X_{m-1})\cap D(X_m,X_{m+1})\bigr)
$$
nonempty. If it is a singleton, that hue cannot occur in **any** generic word at $p$. These are the [bilateral tangent sectors, §1](98047-simultaneous-arc-centers.md): both small sectors about the tangent line use only $T_j'$, and a singleton yields a transverse through-segment against any unit witness.
 
Count words modulo cyclic rotation, first testing singletons against only their own word. There are 1,159 surviving graphs with 25,106 graph-word occurrences. For each graph enumerate each possible union $h$ of all labels occurring in actual generic words, by taking unions of word label sets. Keep every word using only $h$ whose tangent singleton labels avoid $h$; insist the retained words have union exactly $h$. The actual family is contained in one such superfamily. The replay checks all 3,401 graph-union choices with 31,864 graph-union-word occurrences: each support has size at least four, and the intersection of the alternator sets of the retained words contains a mate pair. A label in three slots necessarily alternates by adjacent disjointness. This proves the screen.

## 2. Canonical charges and their partners

There is a well-defined integer charge $\tau_k(p)$ at each $p\in Z$, zero off $Z_k$: integrate $c_k$ around a small positive loop enclosing only $p$. The interpretation of the integral is as follows.

At a point outside $Z$, a sufficiently small open ball has all its supports and robust graphs contained in the graph at its center, by closedness and finiteness. Every closed walk in that graph has zero coefficients, so the cost of a path between two labels there depends only on those endpoints. Subdivide a spatial path in the complement of $Z$ into such balls, label its vertices by any supported labels and use graph paths in each ball's center graph. One may take steps robust somewhere on each spatial subpath: the union of the graphs along a connected subpath is connected, as a decomposition into different components would partition it into disjoint relatively closed sets. Thus the result agrees on overlapping balls. A change of an intermediate label cancels between the two incident subpaths, by a path in the robust graph at that vertex. Subdivision does not change the result, and homotopy invariance follows by subdividing a homotopy into small cells in such balls. Hence loop integrals are defined, including around isolated sites, and the integral on any simple positive loop missing $Z$ equals the sum of the enclosed charges. One can likewise use a ball where just $c_k$ vanishes on closed walks to infer the corresponding zero charge. A sufficiently small loop about $p$ uses only steps in $G_p$, so $\tau(p)$ is a circulation and $\tau_k(p)\ne0$ implies $p\in Z_k$. Write $P=\{p:\tau(p)\ne0\}$.

For each $p$ with $\tau_k(p)\ne0$ and **each** endpoint $v$ of $k$, there is a compact connected set
$$
          K_v\ \subset\ \bigcup_{j\in T_v\setminus\{k\}}R_{kj}
            \ \subset\ F_k
$$
containing $p$ and a different site $r$ with $\tau_k(r)$ of opposite sign. Here the two choices of $v$ need not give distinct partners.

To verify this, take a square about $p$ of inradius greater than two with boundary avoiding $Z$. Use the shrinking disjoint fans at its finitely many sites of $Z$ and shrinking off-site triangle charts on the rest as in [the signed pairing construction, §4](two-paired-robust-contacts.md). Edge words can use steps robust along the edges, as above. A fan consists of triangles sharing its central site and charted there; all other triangles are charted off $Z$ with graphs containing the graphs on those triangles. The sum of the fan's positive triangle coefficients is its canonical charge by cancellation. Retain all closed triangles carrying a step counted at $k$ on side $v$ and take the connected component of their union at $p$. It contains every such triangle of its fan. A Hausdorff subsequential limit is connected, contains $p$, and lies in the displayed union by shrinking chart radii. It cannot reach the square boundary since it lies in $F_k$. Thus the components eventually miss the boundary. All internal counted steps cancel, and each contributing fan contributes its entire coefficient. Hence some other fan must contribute the opposite sign; pass to a fixed such site. The other endpoint of $k$ works identically since its coefficient on closed walks is $-c_k$.

## 3. The field in the chambers of unit circles

Define
$$
        W(x)=\sum_{\substack{p\in P\\|x-p|<1}}\tau(p).
$$
The sum is locally finite. On each open chamber cut out by the unit circles centered at $P$, this circulation is constant.

For a genuine $g$ in such a chamber, at its position $x$ one has
$$
                     W_g(x)=0,\qquad W_{\bar g}(x)\not\equiv0\pmod6.
$$
To see it, take a small genuine disk inside the chamber and within that disk choose a generic center $h$ so the rim misses $Z$ and all prescribed synchronized subdivision vertices are genuine. This is possible by local finiteness and Baire's theorem. The integral on the rim gives $W(x)$. The rim misses $F_g$, proving the first identity. By tetrahedral symmetry take $g=4$. Its link is properly projected onto three classes $12\mid56\mid3$, as its missing link edges are $12,56$. On the rim the coefficient $c_3$ counts projected steps $3\to12$ minus their reversals. It is exactly the degree of the projected trace constructed in [projected guard transition, §§1–2](projected-guard-paired-transition.md): use robust paths along sufficiently fine rim subarcs, in the synchronized charts and also in off-turn charts for the integral. The proof there that shifted traces never coincide applies to these paths; singleton charts are constant, nonconstant-edge traversals are staggered, and any short return excursions have zero cost. The lift inequality $6m<\deg<6m+6$ gives the second assertion. Only the rim argument of that reference is needed, not its literal pairing hypothesis.

It follows by genuine density that every chamber has one of just two types:

1. $W$ is supported on a triangle of $K_4$. Then throughout the chamber all supports belong to the complementary star $T_v$.
2. $W$ is supported on five edges. Then the chamber has only one supported label everywhere, the missing edge.

Indeed delete a genuine edge $g=vw$ of zero coefficient. A circulation on the remaining graph consists of the two triangle circulations sharing $\bar g$, one through $v$ and one through $w$. If both are present, the shared edge cannot cancel by the second identity; otherwise exactly one triangle remains. Every supported label at an interior point can be approximated by genuine points in this same chamber, giving the support assertions.

Equivalently express $W$ as the boundary of an integer linear combination of coherently oriented tetrahedron faces. The four face coefficients, indexed by their opposite vertices, are defined modulo adding a common constant: the three faces other than any one form an integral cycle basis. A chamber has a triple tie or exactly one pair tie. The two faces containing a genuine edge have equal coefficients, while the other two differ modulo six.

In particular $P\ne\varnothing$, and **every site of $Z$** is unit from some member of $P$, by its four or more supports. The degree condition is on the representative and does not require canonical values of $W$ along the circle boundaries.

## 4. Tangent propagation at a charged alternating hue

Suppose $p\in P$ with $\tau_k(p)\ne0$ and $k$ alternating at $p$. Both continua $K_v,K_w$ of §2 have a single common limiting secant **ray** $d$ at $p$, by [the alternating tangent lemma, §1](reciprocal-switch-single-hue.md) applied to the full $F_k$ component. In fact:

* At least one of the two points $p\pm Jd$, where $J$ is a quarter-turn and $d$ is a unit vector, is charged.
* If just one of these points $q$ is charged, then either $\tau_k(q)=0$, or a nondegenerate circular arc starting at $p$ on the unit circle of $q$ lies in $F_k\cap\bigcup_{j\in T_z\setminus\{k\}}R_{kj}$ for one endpoint $z$ of $k$.

For the first assertion, otherwise a sufficiently short and narrow open sector around the ray, with apex deleted, lies in a single chamber. Indeed only finitely many circles matter locally, and every one through $p$ is transverse to this ray. Both contacts would approach in that same chamber, which is impossible: neither a singleton nor one star contains $k$, another edge incident at $v$, and another edge incident at $w$. For the second, in this sector just the circle centered at $q$ remains. If $\tau_k(q)\ne0$, at most one of its two sides has $W_k=0$. Thus at most one of the two endpoint groups can occur as contacts with $k$ off the circle in this sector, by the same chamber test. The other group's continuum is locally confined to the circle. A nontrivial subcontinuum through $p$ then lies there by boundary bumping, yielding the claimed arc.

These constraints leave open, among other cases, the possibility that the only marked mate pair at a site is disjoint from its nonzero charge coordinates.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
