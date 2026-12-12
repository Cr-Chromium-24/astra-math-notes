# Two complementary rainbow palettes do not suffice for any pairing

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In every ordinary proper six-coloring of the real plane or the real-algebraic plane, for every partition of the six hues into three pairs there are two **noncomplementary**, distinct unit-equilateral palettes transversal to the three pairs. Equivalently, the allowed family of all twelve mate-pair faces together with a single complementary pair of rainbows (canonical mask 245724) is impossible. This includes any subfamily, hence also the zero- and single-rainbow cases. It does not answer the unrestricted six versus seven question.

Write the pairs as $a,A;\ b,B;\ c,C$, the two permitted rainbows as $abc,ABC$, and the three axes as $\mathcal A,\mathcal B,\mathcal C$. A transversal is a rainbow, i.e. one literal from each axis. Any two distinct transversals are complementary precisely when disjoint. If no two distinct noncomplementary ones occur, all occurring transversals lie in a single complementary pair, after arbitrary extension when there are none.

## 1. Ordinary transfer and angular constraints

Apply [ordinary-to-weak transfer](universal-six-palette-transfer.md) for this allowed family. With lower/upper case interpreted as positive/negative coordinate vectors, the three probes
$
       (1,1,-1),\quad (1,-1,1),\quad (1,-1,-1)
$
are binary NAE on every permitted face and distinguish the six literals. As in [paired-coface circle rigidity, §1](paired-rainbow-cofaces-circle-separation.md), their conull genuine opens give the conull fine genuine opens $O_i$ and closed supports $F_i=\overline{O_i}$. Put $S(p)=\{i:p\in F_i\}$. A genuine point of hue $i$ and any point of $F_i$ cannot be unit apart. In particular every connected component of $F_i$ has diameter at most one. The [robust-contact-cycle theorem](robust-contact-cycles-closed-cover.md) forces a point with a cycle in its robust graph $G(p)$: its vertices are $S(p)$, and $ij$ is an edge if **every** neighborhood of $p$ contains a nondegenerate compact continuum in $F_i\cap F_j$, not necessarily through $p$.

We use the following results of paired-coface circle rigidity for this same list: $G(p)$ is connected, no mate pair is robust, and no triple support has a nondegenerate continuum. On a dense open set of angular parameters about any given center, the six unit-circle slots spaced by $\kappa=\pi/3$ consequently have lists $W_k$ which on a short open chart are either genuine singletons or nongenuine exact nonmate pairs. Each list has a spatial upper-list margin at its point, by closedness of all absent supports. At a site of a short circular arc in $F_i$, a unit contact transverse to the arc cannot have $i$ in the other site's support: approximate that site by genuine $i$, solving the unit equation on the arc by its strict near/far brackets. Throughout, transverse means that the tangent has nonzero dot product with the unit joining vector.

For clarity the first finite screen uses exactly these tests on a support $S$ and an angular row $W$:

* Singletons avoid $S$; adjacent slots are disjoint by the transverse arc test. In each probe mixed at $S$, adjacent lists have unequal ternary signs (a common sign $+$ or $-$, or $0$ for a mixed list). Equal nonzero signs allow a tiny translation into that sign at the root and a monochromatic triangle. Equal zero signs are forbidden by the [fixed-pivot boundary rotation veto](binary-boundary-unit-pair-rotation-veto.md).
* Every $i\in S$ admits some choice of one literal in each slot with all consecutive pairs legal with root $i$. Every robust $ij$ admits a **common** such choice for both roots, by the [genuine-wheel argument on contact continua](common-star-no-genuine-support-continuum.md). For the first assertion take a nearby true root and a generic common translation preserving the six margins. For the second take a sufficiently small witnessing continuum and a chart subinterval; a fully genuine peripheral wheel exists there, and may be translated slightly into either root hue retaining that same rim. Define $E(W)$ as the nonmate pairs of $S$ passing the common-choice test, and require $E(W)$ connected.
* For the actual connected graph $G$, take the union of the nonzero probe/sign values over all lists and all retained rows with $G\subseteq E(W)$. This must include both signs for each probe. Indeed the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) gives, for each requested sign, an open subarc missing the opposite closed sign. A dense angular chart there supplies the requested value. Only coverage over potentially different rows is required.

The [exact verifier](verify_245724_full_exclusion.js), function **build** with the ring flag off, enumerates all rows using those tests, evaluating at most $2^6$ fine choices per row. It enumerates every connected subgraph $G$ of the nonmate graph on $S$ and takes the bitwise OR of the signs over its compatible rows. A connected graph is cyclic exactly when it has at least $|S|$ edges.

| Support | Rows before sign coverage | Graphs after sign coverage | Cyclic |
|---|---:|---:|---:|
| $abc$ | 102 | 3 | 0 |
| $abC$ | 4,864 | 3 | 0 |
| $aAbB$ | 1,006 | 5 | 1 |
| $aAbc$ | 112 | 2 | 0 |
| $aAbC$ | 150 | 6 | 0 |
| $aAbBc$ | 82 | 3 | 0 |
| $aAbBcC$ | 12 | 6 | 0 |

These cover all supports capable of a cycle by permuting axes and **simultaneously** reversing all signs; a three-site support containing mates cannot have a triangle. No individual mate flip is needed. The only surviving cycle is the full cross $K_{2,2}$ at exactly two full axes. The verifier also checks that **every** retained row at $aAbB$, irrespective of its graph, has every slot meeting $\mathcal C$. By density and closedness, at any exact two-full-axis point the entire unit circle thus lies in the remaining closed axis (the union of its two closed literal supports).

## 2. A mate hexad and a one-neighbor sector test

Permute axes so the forced cycle center $w$ has $S(w)=bBcC$. Its unit circle is in $\mathcal A$. It has a point supporting both $a,A$: otherwise the circle is covered by two disjoint closed sets, hence by one alone, contradicting the component diameter bound. The property propagates under angular shift by $\kappa$. Indeed a neighboring site with just one relative $\mathcal A$-literal has an open arc in its support, giving a forbidden transverse same-literal contact to the mate point. We therefore have
$
   q_j=w+u_j,\qquad u_j=(\cos(t+j\kappa),\sin(t+j\kappa)),\qquad
   a,A\in S(q_j),\qquad j\bmod 6 .
$
No actual phase switch, prescribed one-sided limit, or chart at one of the six exceptional angles is needed.

At each $q_j$, every supported hue has a unit witness in its own closed support: for $a,A$ take $q_{j+1}$, otherwise $w$. All probes are mixed at this center. This gives one further row test, using only the **preceding** slot. Let $D_k$ be the subset of $S(q_j)$ whose signs in every mixed coordinate of list $W_k$ are opposite to the corresponding nonzero signs of $W_{k-1}$. Then
$
                         |D_k|\ge 2 .
$

Here is the geometric reason, a one-neighbor form of the [ghost-sector lemma](paired-rainbow-exceptional-ghost-rotors.md). At an interior angle of slot $k$, let $u$ be its unit direction. For all $x$ in a sufficiently short punctured bilateral sector at $q_j$ about the tangent line perpendicular to $u$, the unit circle about $x$ meets this slot arc at some $z$. Indeed for $v=x-q_j$ the exact equation $v\cdot u_\theta=|v|^2/2$ has opposite strict brackets on a short angular subinterval, by choosing the cone narrow and then the radial cutoff small. The apex $x+R_{-\kappa}(z-x)$ stays in the preceding slot's spatial upper-list neighborhood, by first shortening that subinterval. In a mixed probe of slot $k$, the apex has the preceding slot's genuine sign. A true root of that same sign is impossible: translate $z$ a little into that sign keeping the root and apex genuine, giving a monochromatic triangle. Applying this for each mixed coordinate, and excluding all absent root hues spatially, leaves only $D_k$ for genuine fine sites of the sector. For no mixed coordinates the claim that only $D_k=S(q_j)$ occurs locally is immediate.

The genuine opens are dense, so $D_k$ is nonempty. If it were a singleton $i$, the bilateral sector would be contained in $F_i$ by closedness, giving a short closed segment through $q_j$ in $F_i$. Choose the interior angle so the segment is transverse to the unit witness of $i$; an open chart allows avoiding the finitely many parallel radii. This contradicts the same transverse support test as for an arc. This proves the row test without an antipodal or two-neighbor assumption.

## 3. Reciprocal slots of adjacent centers

At an ordered adjacent pair $q_j,q_{j+1}$, give the first chart $X$ the six directions $R_\delta u_{j+3+k}$, and the second chart $Y$ the directions $R_\delta u_{j+4+k}$, both indexed by $k=0,\ldots,5$. For a dense open set of sufficiently small nonzero $\delta$ these are both exact charts. Let their fixed states be $(S,G),(S',G')$ respectively. Each state has the whole set of candidate rows passing §§1–2 with its graph. Form the set of row pairs satisfying:

1. $X_0,Y_0$ miss $a,A$, since both sites approach $w$.
2. $X_5\subseteq S'$, $Y_1\subseteq S$, since these reciprocal slots approach $q_{j+1},q_j$ respectively. If $X_5$ is a pair it must be an edge of $G'$; if $Y_1$ is a pair it must be an edge of $G$.
3. $X_k\cap Y_{k-1}=\varnothing$ for all $k$ modulo six. These arcs have the same radius direction and differ by the fixed unit vector $q_{j+1}-q_j$, so their joining vector is transverse for all sufficiently small nonzero offsets, even when parallel to the radius at zero.

In item 2 the support inclusions follow from spatial upper bounds. The edge condition too is valid for all sufficiently small offsets: for any nonedge at the target, a neighborhood of the target contains no nondegenerate common support continuum of that pair. Once the reciprocal site is inside that neighborhood a two-list chart there would give a short nondegenerate compact common arc in it. There are finitely many nonedges. In particular these are conditions on exact nearby charts, not assertions about the list at the limiting angle itself.

**Key test.** The intersection of $X_5$ over the entire candidate row-pair set must be empty, and likewise the intersection of $Y_1$. The set must be nonempty. In fact a common hue $i$ in $X_5$ would, by angular density on both sides of zero and closedness, put a whole short arc through $q_{j+1}$ centered at $q_j$ in $F_i$. For $i\notin\{a,A\}$ its unit contact with $w$ is transverse; for $i\in\{a,A\}$ use the transverse unit contact with $q_{j+2}$. In both cases the witness belongs to $F_i$, impossible. The same argument for $Y_1$ uses $w$ or $q_{j-1}$. The incident unit directions in each test are nonparallel by the regular hexagon.

The verifier with the ring flag on runs over all sixteen support masks containing $a,A$. After the local sector and single-chart tests it finds 2,020 rows in total before sign coverage, and 38 states $(S,G)$ after coverage. Function **match** applies items 1–3 and the two empty-intersection tests to all $38^2=1,444$ ordered state pairs, initializing each intersection to all six literals so that an empty family fails. Exactly 50 ordered pairs pass: the five connected cross graphs at $aAbB$ paired with the five at $aAcC$, in both orders. No global synchronization of the six centers' chart choices is used.

Hence the six actual $q_j$ have exact supports alternating $aAbB$ and $aAcC$. By §1 their full unit circles alternate carriers $\mathcal C,\mathcal B$. Two same-parity centers are at distance $\sqrt3$, contradicting the [two-full-circle obstruction](two-full-axis-circles-sqrt3-veto.md). Its premises hold because mates have no common support continuum. This proves the claimed ordinary exclusion.
