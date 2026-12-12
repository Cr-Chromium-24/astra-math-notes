# The fourteen-face profile 241503 is impossible

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** No ordinary proper six-label coloring of the real plane or of the plane of real-algebraic coordinates can restrict its unit-equilateral palettes to the fourteen faces obtained by forbidding
$
                 135,\ 145,\ 236,\ 246,\ 356,\ 456.
$
The same exclusion holds for weak measurable input. With mate pairs $16,25,34$, the allowed faces are the twelve containing a full pair and the transversals $123,124$. These transversals agree in two hues, unlike those in the [241534 exclusion](241534-full-exclusion.md).

The [standalone verifier](verify_241503_full_exclusion.js) checks the canonical mask $241503$ (bit zero for $123$, increasing lexicographic order), 180 distinct labeled copies, and noncontainment under all 720 relabelings in its explicitly listed earlier comparison masks. This comparison is separate from the proof. All geometric marks below are derived, not prescribed.

## 1. Global states on two adjacent slots

We use the same preparation and initial two-slot tests as in [241534, §1](241534-full-exclusion.md#1-the-geometric-inputs-and-the-two-slot-screen), changing the binary probes and the pruned links. Here are the inputs precisely.

By [ordinary-to-weak transfer](universal-six-palette-transfer.md) and [same-list dense opening](universal-profile-preserving-dense-open.md), take a measurable weak representative respecting this allowed list with dense genuine fine opens $O_i$. For weak input use just the second step. Put $F_i=\overline{O_i}$, $S(p)=\{i:p\in F_i\}$. A genuine $i$-site cannot be unit from $F_i$. A singleton-support site also cannot be unit from its own closed support, by approximating the other point by a genuine site and translating the singleton within its open singleton-support region. A unit contact from an interior point of an arc in $F_i$, transverse there, forbids $i$ in the target support: approximate the target by genuine $i$ and solve the exact unit equation on the arc using strict brackets. Transversality means its tangent has nonzero dot product with the unit joining vector.

The two omitted balanced splits have positive sides $135,145$. They give binary NAE probes on the actual weak sample with [conull genuine binary opens](arbitrary-measurable-binary-nae-genuine-opens.md). The fine opens are only required to be dense. Missing fine supports of the opposite sign give a genuine binary margin; mixed fine supports give a binary boundary point, as in [the fourteen-palette argument, §1](at-least-fourteen-triangle-palettes.md#1-dense-fine-opens-and-conull-binary-opens).

The robust graph $G(p)$ on $S(p)$ joins $i,j$ if every neighborhood of $p$ contains a nondegenerate compact continuum in $F_i\cap F_j$, not necessarily through $p$. It is connected by the local zero-dimensional detour argument; some $w$ has a cyclic robust graph by the [closed-cover cycle theorem](robust-contact-cycles-closed-cover.md), since fine support components have diameter at most one by genuine-to-closed unit noncontact and the connected distance image.

For each mate pair, **at least one** pruned rooted link is bipartite. Explicitly, the link of 6 after deleting 1 has edges $25,34$; that of 5 after deleting 2 has $16,34$; that of 3 after deleting 4 has $12,16,25$. Thus mates have no common support continuum by the [one-sided pruning theorem](guard-global-cone-six-contacts.md). No triple has a common support continuum either: the verifier checks that every triple's common link omits an edge on the three remaining vertices, so it lies in a star; apply the [common-star theorem](common-star-no-genuine-support-continuum.md).

At any center, on a dense open set of angles, the six slots spaced by $\kappa=\pi/3$ have locally constant support lists, each a singleton or a nonmate pair. Indeed remove the closed nowhere dense triple and mate angular loci, the boundaries of the six closed supports restricted to the circle, and their six shifts. Each list has a spatial upper-list margin from closedness of absent supports. Use the following finite necessary conditions for a state $t=(S_t,G_t)$, with at least two supported hues and connected nonmate graph. Write $R(t)$ for its ordered adjacent list pairs $(x,y)$, allowing either orientation.

1. Singletons avoid $S_t$, and $x,y$ are disjoint by transverse unit contact. In each probe mixed at $S_t$, the two ternary signs of $x,y$ are unequal. The signs are $+,-$ for pure and $0$ for mixed. Equal nonzero signs allow a monochromatic triangle by a tiny translation into the matching root sign; adjacent zeros violate the [fixed-pivot rotation veto](binary-boundary-unit-pair-rotation-veto.md).
2. For every root hue $i\in S_t$ some choice $a\in x,b\in y$ gives an allowed $iab$; for every edge $ij\in G_t$ some **one** choice works with both $i$ and $j$. Use a nearby genuine root and generic translations for the first test. For an edge, use a small contact continuum and [genuine peripheral wheels](common-star-no-genuine-support-continuum.md) within the angular window, translating separately into each root hue and retaining the same genuine rim. Different edges may use different choices.
3. Across all rows, each probe must show both nonzero values. The [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) gives an open angular interval missing each opposite closed sign, and hence charts of the required sign.

The verifier finds 1,085 states, 589 cyclic. For a row family $R$ put
$
                 A(R)=\bigcap_{(x,y)\in R}(x\cup y).
$
Each hue in this set alternates in membership between consecutive lists, by disjointness. For **every cyclic** $t$, $A(R(t))\ne\varnothing$.

## 2. Switch and sector restrictions

At the cyclic center $w$ in state $t$, let $b$ be the least element of $A(R(t))$. The two phases of a list $x$ are membership and nonmembership of $b$. Put
$
 M=\left(\bigcap_{(x,y)\in R(t),\ b\in x}x\right)
       \cup\left(\bigcap_{(x,y)\in R(t),\ b\notin x}x\right).
$
The second intersection is allowed to be empty. On dense chart angles the phases are locally constant and reverse upon shifting by $\kappa$. Their closures cover the circle and intersect. Choose an angle $\theta$ in both closures. Then
$
 d_j=(\cos(\theta+j\kappa),\sin(\theta+j\kappa)),\qquad
 q_j=w+d_j,\quad j\bmod 6
$
are approached by **both** phases. Thus $M\subseteq S(q_j)$ for all $j$. Also $S(q_j)$ has at least two hues even if $M$ is a singleton: each $q_j$ supports $b$ and at least one hue from a recurring non-$b$ list.

At each of these six centers, every hue of $J=S_t\cup M$ has a unit witness in its own closed support: $w$ for $S_t$, and a neighboring $q$ for $M$. This strengthens the two-slot test on its **entire** circle, not merely near the bearing of $w$. For a state $u$ there and any ordered pair $(x,y)\in R(u)$, start with $S_u\setminus x$. In every binary coordinate mixed at $x$ and pure at $y$, remove all hues of the sign at $y$. Call the result $D(x,y)$. Require
$
             D(x,y)\ne\varnothing,\qquad
             D(x,y)\ne\{i\}\quad(i\in J).
$
Apply this also with the slots exchanged, yielding the filtered row family $R_t(u)$. Recheck the two-probe sign coverage on this family. Set $C_u=A(R_t(u))$.

To justify the strengthening, choose an interior direction $d$ of the $x$-slot at the center $p=q_j$. Every sufficiently close point $p+v$ of a narrow bilateral punctured sector about the tangent line perpendicular to $d$ has a unit neighbor $z=p+d'$ on that slot arc. Indeed $v\cdot d'=|v|^2/2$ has strict opposite brackets at the two ends of a suitably shortened interval. All such $z$ belong to the closed supports of **every** hue in $x$. Thus no genuine fine point of the sector has a hue in $x$. The equilateral apex corresponding to the $y$-slot keeps its upper-list margin. In a probe mixed at $x$ and pure at $y$, a genuine point of the sector having the apex sign would permit translating $z$ into that same sign, preserving the genuine root and apex signs, a contradiction. This is the [one-neighbor sector argument](paired-rainbow-exceptional-ghost-rotors.md) with the extra exclusion of the slot hues themselves. Absence of all other root hues holds spatially near $p$. Density of genuine fine opens forces $D$ nonempty; if $D=\{i\}$, the closed support $F_i$ contains a short line segment through $p$ by closure. For $i\in J$ choose the interior bearing so that this segment is transverse to its unit witness, impossible by the strict-bracket argument.

## 3. Consecutive centers

For a list to **fit** a state means it is contained in the support and, if double, is an edge of the robust graph. This is necessary on all sufficiently close chart slots approaching that target: take spatial upper margins and, for each nonedge, a neighborhood containing no nondegenerate common continuum. A nearby pair list would give such a compact common subarc. These are finite simultaneous requirements.

For every cyclic $t$ test ordered adjacent states $u,v$ at $q_0,q_1$; arbitrary consecutive centers can be reindexed in this way. Both must contain $M$ and pass §2. Each phase must occur in the first slot of rows of $R(t)$ whose first and second lists fit $u,v$ respectively. Indeed each phase approaches the chosen angle on open intervals with charts.

Use the translated contacts of [241534, §3](241534-full-exclusion.md#3-two-translated-triangles-and-reciprocal-arcs) with the following precise choices. At common small offset $\delta$, let $W_m,X_m,Y_m$ be the lists at absolute direction $R_\delta d_m$ about $w,q_0,q_1$, respectively. The simultaneous charts occur on a dense open set. Require
$
 (W_4,W_3)\in R(t),\quad
 (X_3,X_2)\in R_t(u),\quad (Y_4,Y_5)\in R_t(v).
$
Here $X_3,Y_4$ must fit $t$, $X_2$ must fit $v$ and $Y_5$ must fit $u$, by the limiting sites $w,w,q_1,q_0$.

Also require some $(X_3,X_4)\in R_t(u)$ and $(Y_4,Y_3)\in R_t(v)$ for which each of the two triples
$
                 (W_4,X_4,Y_4),\qquad(W_3,X_3,Y_3)
$
permits every choice from any two lists to extend to an allowed triangle with some hue of the third list. These triples are translates of the actual triangle of centers. For sufficiently small nonzero offsets each base is transverse at its two circle arcs, since parallelism between a fixed side and the rotating radius occurs at isolated offsets. Approximate one selected endpoint genuinely, solve the exact distance on the other support arc, then translate to make the latter genuine with the first retained. The corresponding apex remains in the third upper-list margin. Translate generically to make it genuine too. This proves the necessary pair-extension test, not joint independence of all three slots.

Over **all** passing row choices the phases of $W_4$ must cover both values, and the four intersections
$
 S_v\cap\bigcap X_3,\qquad S_u\cap\bigcap Y_4,\qquad
 J\cap\bigcap X_2,\qquad J\cap\bigcap Y_5
$
must be empty. Phase coverage follows from the switch at $q_4$ and simultaneous dense charts. A common hue would give a short arc in its support **through** the nominal site by density on both sides and closedness. The transverse unit witnesses are $q_1,q_0$ respectively for $X_3,Y_4$ at $w$; for $X_2$ at $q_1$ use $w$ or $q_2$, and for $Y_5$ at $q_0$ use $w$ or $q_5$. The regular hexagon gives nonparallel joining vectors and radii.

## 4. Parity propagation and the three-circle contradiction

Let $H_t$ be the resulting undirected adjacency relation on states of the six neighbors. The tests are symmetric by interchanging the two centers and reversing the two slots of the $W$ row, which also exchanges phases. The verifier counts a loop once and any other adjacency in both orders. Only 33 of the original cyclic states have any possible adjacency:

| Mandatory set $M$ | Locally surviving cyclic states | Ordered matches |
|---|---:|---:|
| 1 | 3 | 8 |
| 2 | 2 | 4 |
| 12 | 18 | 1,116 |
| 16 | 5 | 302 |
| 25 | 4 | 294 |
| 34 | 1 | 794 |
| Total | 33 | 2,518 |

For any three consecutive actual neighbor states $p,u,v$, the following test is necessary:
$
                         (S_p\mathbin{\triangle}S_v)\cap C_u=\varnothing,
$
where $\triangle$ means symmetric difference. Indeed, suppose $i\in C_u$ is absent at one neighboring center. In every sufficiently close chart about the middle center, the slot pointing toward that neighbor lacks $i$. The adjacent slot pointing toward $w$ must therefore contain $i$, by alternation. This gives a through-arc in $F_i$ at $w$ transverse to its unit contact with the **other** neighbor. So $i$ is absent there too. Either orientation works.

The verifier's function **certify** finds, for each fixed surviving $t$, a hue $i$ satisfying both of these conditions:

* Whenever $p,u,v$ is a two-edge walk in $H_t$ passing the symmetric-difference test, membership of $i$ in $C_p$ and $C_v$ agrees.
* Either $i$ belongs to at least one of $C_u,C_v$ on every edge, or some fixed $j$ has the property that every incident state has $i$ or $j$ in its set $C$.

The first condition makes the $i$-flag constant on each parity of the actual hexad. If present on one parity, all three of its circles alternate $i$ on dense charts. If absent on both, edge coverage by $i$ is impossible, so all six circles alternate $j$. In either case three centers forming an equilateral triangle of side $\sqrt3$ alternate one common hue in their chart lists. The dense chart set may be intersected with its six shifts to be rotation-invariant. Its indicator of list membership of that hue is locally constant, reverses under $\kappa$, and the 1 sites belong to that hue's closed support. This contradicts the [three-circle alternating-hue obstruction](three-circles-one-alternating-hue.md).

This exclusion does not assume that any of the fourteen allowed faces occurs. A coloring admitting all fourteen of these faces would have to admit at least a fifteenth; this single-profile proof is not by itself a universal bound.
