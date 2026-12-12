# A complementary-triple gap without through-contacts

Use the proper dense-open six-hue sample, robust graphs and closed cycle locus $Z$ of [the unrestricted gap proof](unrestricted-unit-cycle-gaps.md). Here $S(p)$ denotes the labels supported at $p$, $F_i$ the closed individual supports, and $\Gamma_p$ the unit circle about $p$. No local finiteness is assumed.

**Theorem.** Suppose $p,q\in Z$ have exactly three supported labels each, the two triples $A=S(p)$ and $B=S(q)$ are complementary, and
$$
                  (\Gamma_p\cup\Gamma_q)\cap Z=\varnothing.
$$
Then $|p-q|\ge 2$.

In particular if $Z$ has no unit pair, all its sites are trivalent by [unrestricted gaps](unrestricted-unit-cycle-gaps.md), and the set of their types in **any open unit disk** is pairwise intersecting. The statement makes no assumption that the three edges of either robust triangle have nontrivial common-contact continua *through* its center.

## 1. The other triple covers the circle

The circle $\Gamma_q$ is covered by the three $F_i$ with $i\in A$. Otherwise a neighborhood of a point there uses only $B$. On some subarc the exact supported list is constant, by removing the relative boundaries of the finitely many closed support traces. If it is the full triple, this arc belongs to $Z$, impossible. A singleton $i\in B$ is impossible too: near such a point only $i$ occurs, so a genuine $i$ point near $q$ would have a unit neighbor in $F_i$.

For a remaining pair $i,j\in B$, take a ball about one point $q+u$ of that arc using only $i,j$. The robust graph at $q$ contains $ij$, since a cycle on three labels is the full triangle. In a sufficiently small neighborhood of $q$ choose a nondegenerate compact continuum $K\subset F_i\cap F_j$. Choose distinct $x,y\in K$. A unit vector $v$ arbitrarily close to $u$ has $|x+v-y|\ne1$. Move $x+v$ slightly radially from $x$ in the appropriate sense, still in the ball, to get strict distances on opposite sides of one from $x,y$. This contradicts nonstraddling on $K$ for either possible label in the ball.

Consequently no nondegenerate connected subset of $\Gamma_q$ lies in $F_i\cap F_j$ for distinct $i,j\in B$. Indeed it would contain an arc, and a subarc carries one fixed additional label in $A$ by closedness, giving a robust triangle there.

## 2. Clustering *within* an annulus

Suppose $D=|p-q|<2$, necessarily positive. Choose $0<\delta<1/10$ so small that
$$
 K=\{1-\delta\le |x-p|\le 1+\delta\}
$$
misses $Z$ and $\delta<\min(D,2-D)$. In global coordinates with $p=0,\ q=(D,0)$, every point of $K$ on the positive horizontal ray has distance strictly below one to $q$, and every point on the negative ray has distance strictly above one.

Use clusters of a given hue $i$ that are the connected components of the relatively open set
$$
                 V_i^\epsilon=\{x\in K:\operatorname{dist}(x,F_i)<\epsilon\}
$$
**in this annulus**, not in the whole plane. Closure hereafter is in $K$. The closures are compact connected, uniformly of diameter at most $1+o(1)$ as $\epsilon\downarrow0$, by the same Hausdorff limit argument as in [unrestricted gaps, §1](unrestricted-unit-cycle-gaps.md). Every cluster meeting $F_i$ belongs to a finite family for fixed $\epsilon$: $K\cap F_i$ is compact and the clusters are relatively open since the annulus is locally path connected.

For each sufficiently small fixed $\epsilon$, there is a finite cycle of such clusters, carrying angular winding about $p$ different from zero, with every two consecutive clusters of different hues sharing a compact connected contact in those two closed hues joining the two boundary circles of $K$. In particular the two hues must be in $B$, by nonstraddling against $p$. Here are the details to make the restriction to $K$ precise.

Use subdivisions of the annulus into closed curvilinear triangles of arbitrarily small mesh, keeping $\Gamma_p$ as edges and using charts of radii tending uniformly to zero, centered in $K$, with every graph on a triangle contained in the center tree. Take all radii below $\epsilon/4$. As in [unrestricted gaps, §§2–3](unrestricted-unit-cycle-gaps.md), use supported vertex labels and words in the union of the graphs along the mesh edges. For each triangle a label actually used on its boundary has a supporting point on that boundary. The **whole triangle** is contained in a single cluster for that label, by its diameter and connectedness, and the same cluster works for adjacent triangles sharing a step. This requires neither a straight segment inside $K$ to a chart center nor a global cluster. Signed coefficients on each triangle are zero for the lifted steps, by the center tree.

Take the induced circulation on $\Gamma_p$, representing each used cluster by the midpoint of its shortest trace arc on that circle. Interpolating by short arcs gives winding one, as the points of each mesh edge and the midpoints used along it have strictly positive radial scalar products. Indeed all bearings in one cluster closure lie in a single arc of length strictly below $90^\circ$ by the diameter and radius bounds. Select a simple cycle of nonzero angular winding in the signed support.

For each nonzero step some connected group of carrying triangles has nonzero net count on $\Gamma_p$. As every triangle has count zero, the group must meet both boundary circles by cancellation separately on the two sides. Along sufficiently fine meshes each nonzero cluster edge admits a spanning contact: otherwise take a fixed offending pair along a subsequence, using the finiteness above. The Hausdorff limit of its carrying groups is a compact connected set joining both boundaries in both closed hues since every carrying triangle meets both supports. It lies in both cluster closures and hence in the clusters, as a component is relatively closed in its open set. This is the required contact.

## 3. The entire cycle would be on one side

Every spanning contact from §2 is on one weak side of $\Gamma_q$ by nonstraddling, and has a strict point there by §1. Its side is thus unambiguous. Uniformly for all sufficiently small $\epsilon$, a cluster incident with a spanning contact on the **inside** has its whole closure in
$$
                             |x-q|\le1+o(1);
$$
for an outside contact the reverse inequality holds with $1-o(1)$. Indeed a violating sequence would yield a Hausdorff limit of the cluster closures, connected in a single $F_i,\ i\in B$, containing the limiting spanning contact in two fixed labels of $B$. The contact still joins the two boundary circles, so has a strict point of the indicated side by §1, and the opposite strict comparison anywhere in this connected limit is impossible. The same compactness argument proves that no cluster is incident with spanning contacts of opposite signs for sufficiently small $\epsilon$: their limits would give **both** strict signs.

It follows by connectivity that all clusters in the selected cycle lie on the same side up to $o(1)$. Their union must, however, meet both horizontal rays. Indeed the bearing arc hull of each individual cluster closure is its **actual** bearing image by connectedness and the $90^\circ$ bound. The chosen angular walk from midpoint to midpoint can be routed through a common contact bearing on every edge, preserving winding since two such short increments total less than $180^\circ$ in absolute length. The resulting walk is in the union of these actual bearing images, and nonzero winding covers the circle. Thus the cluster closures meet both rays. The two opposite strict comparisons there have a fixed margin by compactness of $K$, contradicting the same-side conclusion. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
