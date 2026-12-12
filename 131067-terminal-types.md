# A charged terminal dichotomy for the sixteen-palette list 131067

Suppose a proper unit-distance coloring of the real or real-algebraic plane by labels $1,\ldots,6$ avoids
$$
                         125,\quad346,\quad356,\quad456 .
$$
These are the four omitted triples of mask $131067$, lexicographic order from bit zero. By [ordinary transfer and dense opening](closed-list-palette-dense-open.md), work in a real weak sample with disjoint genuine opens $O_i$ of dense union and $F_i=\overline{O_i}$, with the same allowed list. All-genuine edges and triangles obey the laws. By translation a genuine point cannot be unit from its own closed hue. Thus distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one: strict brackets persist at a genuine approximation. In particular components have diameter at most one and a transverse unit contact to the interior of a same-hue arc is impossible.

We find two distinct points $p,q$ connected in $F_1\cap F_2$, with $|p-q|<1$, whose possible local geometries have very short descriptions. The [second part](131067-full-exclusion.md) rules them out. The [standalone verifier](verify-131067-terminal-types.js) checks only finite list calculations in this note.

## 1. Robust graphs and the first table

Let $S_p$ be the supported labels at $p$. In the [connected robust graph](robust-contact-cycles-closed-cover.md) $G_p$ on $S_p$, the edge $ij$ means that every neighborhood of $p$ contains a nondegenerate compact continuum of $F_i\cap F_j$, not necessarily through $p$. Write $Z_{ij}$ for the locus where a simple cycle uses this edge. Edge and cycle loci are closed.

The upper graph in the order used to number edge masks from bit zero is
$$
                H=(12,13,14,15,23,24,25,34,36,46,56).
$$
Indeed the common links of $16,26$ are respectively $23,24$ and $13,14$, both stars; the links of $5$ with $3,4$ deleted one at a time are $14,16,24,26$ and $13,16,23,26$, both bipartite. Use [common-star](common-star-no-genuine-support-continuum.md) and [bipartite pruning](guard-global-cone-six-contacts.md). The only possible triple continuum is $346$. The other triangles of $H$, namely $123,124,125,134,234$, have common links consisting respectively of the single pair $45,35,34,26,16$. Four labels would leave at most two outside them, again a star-contained common link.

On the unit circle about a center take the dense open charts on which the exact closed-support lists are locally constant at all six shifts of an angle by $\kappa=\pi/3$. Remove the finitely many relative boundaries and their shifts to obtain these charts. For consecutive lists $X,Y$, in either order, use these row conditions:

* Each list is a singleton outside the center support, an edge of $H$, or $346$. The lists are disjoint by transversality.
* For every $ij\in G_p$ some $x\in X,y\in Y$ make both $ixy,jxy$ legal. Take [genuine wheels on shrinking witnessing continua, §1](common-star-no-genuine-support-continuum.md), keeping the slot upper lists by closedness; translate to realize either root hue with the same genuine rim hues.
* Apply the [absent-split tests, §1](five-fifteen-clique-exclusions.md) for $125\mid346$. Call a slot positive if contained in $125$, negative if contained in $346$, and mixed otherwise. At a center supporting both signs the two slot signs must differ, counting mixed as a third symbol, and both pure signs must occur among the slots somewhere. This is exactly the binary rotation veto and no-closed-sign-circle application there, with the same split hypothesis; each genuine fine open lies in the corresponding genuine sign open. No such tests are applied at a pure center.

Enumerate connected edge masks containing $12$ and still connected after removing $12$. The vertices are the endpoints of their edges. Retain a nonempty row family satisfying the preceding conditions. Call a label a **table mark** if it belongs to $X\cup Y$ on every retained row for the state. Such a label alternates on the actual circle: its membership flips under $\kappa$, by disjointness. The converse is not used.

The first table has **409** states, all with at least one table mark. In particular $Z_{12}$ is locally finite by the [one-alternator gap](one-alternating-hue-unit-gap.md). We need the following entries:

1. The only states with neither $3$ nor $4$ marked are $149,163$. Their graphs are the four-cycles $12,14,23,34$ and $12,13,24,34$. Every slot contains exactly one of $5,6$.
2. The **21** states without table mark $5$ are the triangle $12,15,25$ (mask $73$) and the orbits of the following five graphs under the independent exchanges $1\leftrightarrow2,\ 3\leftrightarrow4$. At the triangle all slots contain exactly one of $3,4$.

| Mask | Edges |
|---:|---|
| 1305 | $12,15,23,36,56$ |
| 1337 | $12,15,23,24,36,56$ |
| 1433 | $12,15,23,34,36,56$ |
| 1449 | $12,15,24,34,36,56$ |
| 1465 | $12,15,23,24,34,36,56$ |

In these five displayed orientations every row lacking $5$ has a slot $13$; the only possible pure positive slot is $25$.

## 2. A pair with actual incident continua

There is a genuine $6$-disk: translate a finite non-five-colorable unit graph into the genuine union, as in the [every-hue result](every-hue-robust-cycle.md). The link of $6$ is $12,13,14,15,23,24,25$, properly projected onto the three classes $1\mid2\mid345$. Apply [projected guard winding](projected-guard-paired-transition.md) across the first two classes, with the single literal edge $12$. Its cycle locus is locally finite by §1.

We will use the two resulting sites as **charged terminals**. Here are details ensuring the needed refinement. In the winding proof choose the guard center so both rim and outer circle avoid $Z_{12}$, possible by local finiteness. Give each of the finitely many $Z_{12}$ sites within the outer circle a shrinking polygonal star with a common central vertex, as in the [signed-fan construction, §4](two-paired-robust-contacts.md). These disjoint stars miss the rim and outer boundary. Subdivide their boundaries as needed for the fine triangulation of the complement, then fan to the centers. The synchronized rim refinements can be kept: prescribe the star charts and an open cover on their complement first, then choose the rim subdivision sufficiently fine also for that cover. Off the stars choose charts centered away from $Z_{12}$; on each star use its center as the chart center. Use one compatible graph path per mesh edge as in the cited proofs.

A retained group of triangles with nonzero rim count on $12$ then has opposite nonzero total $12$ coefficients inside and outside. Off-fan coefficients vanish. All $12$-carrying triangles of any one fan are in a single group by their common vertex. Thus on each side there is a fan with nonzero total $12$ coefficient on its boundary circulation. Fix two such centers $p,q$ on a subsequence. As in the winding proof the Hausdorff limit of the group gives a compact connected
$$
                        K_{12}\subset F_1\cap F_2
$$
containing both. They are distinct, on opposite sides of a rim of positive cycle clearance. The diameter bound gives $|p-q|\le1$, and equality is impossible by the [unit crescent obstruction](unit-crescent-obstruction.md), since the sole allowed palette avoiding $12$ is $345$. Thus
$$
                              0<|p-q|<1 .
$$
In particular the terminals cannot share **any** alternating hue.

At either terminal, if an edge $ij$ has nonzero fan coefficient and every simple cycle of the local graph using $ij$ also uses $12$, there is a nondegenerate compact connected $K_{ij}\subset F_i\cap F_j$ **through the terminal**. Indeed choose a fixed small ball whose other points miss $Z_{12}$ and whose graphs are subgraphs of the terminal graph, by local finiteness and closedness. No other point in the ball has a cycle using $ij$. The connected group of closed triangles carrying $ij$ steps and containing the contributing fan triangles must reach out of a smaller fixed ball. Otherwise internal cancellation in that group, with all other coefficients zero, contradicts the nonzero coefficient. A Hausdorff limit gives the assertion, since chart radii tend to zero. Consequently at a unicyclic terminal this holds for every cycle edge, by conservation. In all five displayed states $K_{15}$ exists too, since at vertex $1$ the only incident edges are $12,15$.

## 3. Center cones and tangent sectors

Call a limiting direction of secants of $F_i$ from a supported center an $i$-ray, using all points tending to the center, not just points connected to it. If an open arc about the center supports $i$, every $i$-ray has nonzero scalar product with every interior direction $u$ of that arc. Otherwise nearby arc directions give opposite signs, hence strict straddling for near nonzero secants.

For an **exact** pair arc $ij$ with both center hues on nontrivial components, the $i$-rays all have one strict sign on $u$, and the $j$-rays the opposite sign. To see this, put the center at zero and take a limiting ray from the connected $i$-component. If its projection on $u$ is positive, a point of that component is strictly closer than one to $u$; the short outer radial collar there therefore misses $F_i$ by nonstraddling against the center and that point. Hence this open collar is pure $j$ in the sense of singleton support. A $j$-ray of positive projection would give a unit incidence with the collar: for a small approaching point $v$ use the radius
$$
                u\cdot v+\sqrt{1-|v|^2+(u\cdot v)^2}>1 .
$$
A singleton-support point cannot be unit from its closed hue, by translation and genuine approximation. This proves negativity for all $j$-rays. Reverse the argument using the connected $j$-component. Negative initial projection interchanges inside and outside. Only a local collar is required.

Take now a displayed state in which $5$ does **not** actually alternate. By §1 an exact $13$ slot occurs and so does $25$, the latter by the pure-positive test. The $25$ cone signs apply by §2. Consequently a $14$ slot antipodal to $25$ is impossible: the connected $F_1$-component contains $K_{12}$ and $K_{15}$, giving secants with strictly opposite signs on that axis. A unit witness in $1$ on it would strictly straddle this component.

Use the [common-apex tangent test, §1](98047-simultaneous-arc-centers.md), which is independent of the particular allowed list. For a chart word $X_0,\ldots,X_5$ of consecutive slots, set
$$
 D(X,Y)=\{i:\exists b\in Y\ \forall a\in X,\ iab\text{ legal}\},
 \qquad
 T_j=S_p\cap\bigcap_{m=j,j+3}\bigl(D(X_m,X_{m-1})\cap D(X_m,X_{m+1})\bigr).
$$
Indices are modulo six. In short bilateral sectors at $p$ about the tangent axis of slot $j$, genuine labels must lie in $T_j$. Indeed each such genuine point has an exact unit contact with an interior subarc of each of the two opposite slots, by the strict brackets for the tangent equation. The two angles of the contact point and of the direction back to the genuine point can be perturbed independently, making the chosen equilateral apex genuine by the rank-two map in the cited proof. Translate to realize each slot label while retaining the other two genuine colors. This gives one common apex hue, not a separate hue for each possible slot label.

Reject an empty $T_j$. A singleton $T_j=\{i\}$ forces a through-line in $F_i$ by density. This is impossible if $i$ occurs in the word, or belongs to $1235$ by the two known slots: choose the line transverse to a unit witness, contradicting nonstraddling.

## 4. The word table

Enumerate all ordered six-slot words with cyclically valid rows, the antipodal exclusion and the tangent tests of §3. The counts for the five masks in their displayed order are
$$
                         176,\quad2,\quad22,\quad4,\quad2 .
$$
For $1337,1465$ no word has a pure positive slot. For $1449$ every word alternates $1$. This too is impossible: the $25$ cone signs give two different limiting directions in the same connected $F_1$-component, from $K_{12}$ and $K_{15}$, whereas at a center alternating its own hue all such directions must coincide. Indeed two different rays have opposite scalar-product signs on an open set of axes, and every generic axis has a unit witness of that hue at one end.

For $1305,1433$ every word alternates **short slots**, meaning $13$ or $25$, with slots containing $4$ and contained in $346$. The tangent set on an axis with short slot $13$ is exactly $25$, and that for $25$ is exactly $13$. In $1433$ every other slot also contains $6$.

To exclude $1433$, note that it is unicyclic with an additional pendant edge $34$. Let $d$ be a limiting ray from $K_{12}$. The connected $F_6$-component through the terminal has a unique limiting ray $v$, since $6$ alternates. This ray is obtained from both $K_{36}$ and $K_{56}$. On every generic axis, $d,v$ have opposite projection signs: use the $13$ cones with $K_{36}$, or the $25$ cones with $K_{56}$. Thus $v=-d$.

On every such axis the other slot is $46$ or $346$. All $4$-rays must project oppositely to $v$. Indeed the one-sided collar argument of §3 excludes $6$ there by its component and, in case of $346$, simultaneously excludes $3$ on the same side using $K_{36}$. Only $4$ remains on that side. Hence every $4$-ray equals $-v=d$. But the robust edge $34$ supplies approaching common points with a limiting ray of both hues. The $13$ cone excludes $d$ as a $3$-ray. This is the contradiction.

**Conclusion.** At either charged terminal either $5$ alternates, or the graph is the triangle $73$, or up to the two exchanges the graph is precisely the pentagon $1305$ with the short-slot and tangent rules above. These are assertions about the charged terminals in §2, not about arbitrary supports.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
