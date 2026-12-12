# The fourteen-face profile 241534 is impossible

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** There is no ordinary proper six-label coloring of the Euclidean plane or the plane of real-algebraic coordinates with all unit-equilateral palettes in the fourteen-face list obtained by forbidding
$
                   123,\ 145,\ 236,\ 246,\ 356,\ 456 .
$
Nor is there a weak measurable coloring with this allowed list. Thus with mate pairs $16,25,34$, the twelve mate-pair faces together with only the two transversals $124,135$ do not suffice. The transversals agree in one hue; this is distinct from the [complementary-transversal exclusion](245724-full-exclusion.md). No unrestricted fifteen-palette lower bound follows here.

The [standalone verifier](verify_241534_full_exclusion.js) uses exact finite sets. In increasing lexicographic triple order, bit zero for $123$, this is canonical mask $241534$. There are 180 labeled copies. As a separate comparison, none of its 720 relabelings is a subset of any of the masks $241500,241501,245724,131064,245691,243583,261111,122847,229055,241647,245739,122873,243708,90111$. This named comparison, not needed in the proof, is not a claim about all other possible excluded masks.

## 1. The geometric inputs and the two-slot screen

Use [same-list ordinary-to-weak transfer](universal-six-palette-transfer.md) and the [same-list dense-open normal form](universal-profile-preserving-dense-open.md) on the proposed allowed list. For weak input only the second step is necessary. Take genuine fine opens $O_i$ with dense union, $F_i=\overline{O_i}$, and $S(p)=\{i:p\in F_i\}$. We use the binary and fine preparations of [the fourteen-palette argument, §1](at-least-fourteen-triangle-palettes.md#1-dense-fine-opens-and-conull-binary-opens). In brief:

* A genuine fine point cannot be unit from its own $F_i$, by approximating the latter by genuine points and translating the former within its true open. Components of $F_i$ have diameter at most one by the connected distance-image argument. An open region of singleton support $i$ also cannot be unit from $F_i$: translate its site a little within $F_i$ while bringing the other into $O_i$.
* An arc in $F_i$ cannot have a unit contact from its interior to another $F_i$ point transverse at the arc. Transverse means its tangent has nonzero dot product with the joining vector. Approximate the other point by genuine $i$ sites and solve the exact unit equation on the arc by strict bracketing.
* The absent splits $123\mid456$ and $145\mid236$ give two binary NAE probes of the measurable sample. Each has [conull genuine binary opens](arbitrary-measurable-binary-nae-genuine-opens.md); the fine opens need **only be dense**. A fixed-sign fine support list implies a genuine binary margin by absence of opposite fine supports locally and density of fine opens; a mixed fine list is on the binary boundary. The [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) applies to each probe.
* A pair $ij$ is robust at $p$ if every neighborhood contains a nondegenerate compact continuum in $F_i\cap F_j$, not necessarily through $p$. The graph $G(p)$ on $S(p)$ is connected by the local zero-dimensional detour argument, and the [closed-cover cycle theorem](robust-contact-cycles-closed-cover.md) supplies some $w$ with a cycle.

The three mate pairs $16,25,34$ have no common support continuum, by [bipartite link pruning](guard-global-cone-six-contacts.md): deleting the other mate in either rooted link leaves a triangle-free graph on four vertices. No triple supports a nondegenerate continuum either: its common residual rooted link is supported on the other three labels and omits at least one edge, hence lies in a star. Use the [common-star theorem](common-star-no-genuine-support-continuum.md). The verifier checks these finite premises directly. Consequently at any fixed center, on a dense open set of angles the six circle slots spaced by $\kappa=\pi/3$ have locally constant support lists, each a singleton or a nonmate pair. Indeed a closed triple-support locus or mate locus on that circle contains no arc, and the boundaries of the closed $F_i$ restricted to the circle are nowhere dense. Each list has a spatial upper-list margin by closedness of the absent supports.

A **state** $t=(S,G)$ consists of a support of size at least two and a connected nonmate graph on it. For our initial screen we need only ordered adjacent lists $(x,y)$, in either orientation. Each actual angular chart supplies a row satisfying all these tests:

1. Singleton lists avoid $S$. The lists are disjoint by transverse unit contact. In each binary probe mixed at $S$, the two ternary signs of the lists must differ, where $0$ denotes mixed and $\pm$ denote the pure signs. Equal nonzero signs permit a monochromatic triangle by a tiny translation into that sign at the center; two zeros violate the [fixed-pivot boundary rotation veto](binary-boundary-unit-pair-rotation-veto.md).
2. For each root $i\in S$ some choice $a\in x,b\in y$ has allowed palette $iab$. For each robust edge $ij\in G$ some **one** choice works for both roots. For individuals, use nearby genuine roots and generic tiny translations into dense fine opens retaining the upper margins. For a robust edge use a small witness continuum and [genuine peripheral wheels](common-star-no-genuine-support-continuum.md) on it in the prescribed angular interval, then translate into each root hue retaining the two genuine rim sites. Witnesses for different edges may differ.
3. Across all retained rows for $t$, both nonzero values of each probe must occur. Indeed the circle is not contained in the opposite closed sign, so the requested pure sign has an open angular window with dense charts.

Write $R(t)$ for the row set, symmetric in slot order. This is a necessary screen; no gluing of separate witness choices is presumed. It gives **857 states, of which 503 are cyclic**. Define
$
 D(t)=\{P: |P|=2,\ \forall (x,y)\in R(t),\ P\cap x\ne\varnothing,\ P\cap y\ne\varnothing\},
 \qquad M(t)=\bigcup_{P\in D(t)}P .
$
Every $P\in D(t)$ carries the **whole** unit circle of a center in state $t$ in the union of its two fine closed supports, by angular density and closedness.

## 2. A shared switch for six actual neighbors

Fix a cyclic state $t$ of the forced center $w$, and write $M=M(t)$. The verifier checks that the sets $x\cap M$ for rows $(x,y)\in R(t)$ have just two distinct values, nonempty and disjoint, with union $M$; each row gives opposite values. Call these two values phases. On dense chart angles of the circle about $w$, a shift by $\kappa$ reverses phase. The closures of the two phase sets cover the circle and meet by connectedness. At an angle in both closures put
$
 u_j=(\cos(\theta+j\kappa),\sin(\theta+j\kappa)),\qquad q_j=w+u_j .
$
All six $q_j$ are approached by both phases, each has $M\subseteq S(q_j)$, and consecutive ones are unit apart. No chart is required at the limiting angle or on a prescribed side of it.

A slot list $z$ approaching a fixed target of state $s$ is said to **fit** $s$ if $z\subseteq S_s$ and, when double, the pair $z$ is an edge of $G_s$. For all sufficiently small offsets a true chart slot approaching that target must fit. Upper-list margins give the inclusion. A nonedge has some neighborhood with no nondegenerate common continuum, whereas a nearby pair list would give a short compact common subarc there. Take the common margins over finitely many nonedges and targets.

Choose any ordered consecutive $q_j,q_{j+1}$, reindex them $q_0,q_1$, and let their states be $u,v$. For each phase there must be some row of $R(t)$ whose first slot has that phase and fits $u$, with second slot fitting $v$. This follows by approaching the switch in that phase; simultaneous dense charts of finitely many centers can still be used because each phase occurs on open angular intervals arbitrarily near the switch.

## 3. Two translated triangles and reciprocal arcs

For a common small offset $\delta$, write $W_m,X_m,Y_m$ for the lists on the three circles about $w,q_0,q_1$ at the **same absolute direction** $R_\delta u_m$. Simultaneous charts exist on a dense open set near zero. For either $m=3,4$ the three sites are a translate of the actual unit triangle $w,q_0,q_1$. Each contact is transverse at both arcs for sufficiently small nonzero offsets: their tangents are identical and a fixed side is parallel to the radius only at isolated offsets.

For three such lists require that **every Cartesian choice on any two lists extend to some choice in the third** forming an allowed triangle. To prove this, approximate one chosen site by a genuinely fine site of its chosen hue; solve the exact unit equation on the second chosen support arc by transversality. Translate the pair a little to make the second site genuine in its chosen hue, keeping the first genuine. The corresponding continuous choice of equilateral apex remains within the third upper-list neighborhood. A final tiny common translation into the dense genuine set at that apex preserves the genuine base. This proves the pair-extension test, not unrestricted three-way independence.

The following tests use only necessary information from these charts. Let $N(u)$ consist of rows of $R(u)$ whose first slot fits $t$, and define $N(v)$ similarly. Require the following rows:
$
 r=(W_4,W_3)\in R(t),\quad x=(X_3,X_2)\in N(u),\quad y=(Y_4,Y_5)\in N(v).
$
Here $X_3,Y_4$ approach $w$; $X_2$ approaches $q_1$ and must fit $v$, and $Y_5$ approaches $q_0$ and must fit $u$, since $q_1-q_0=u_2$. Additionally there must exist

* $(X_3,X_4)\in N(u)$ permitting the pair-extension test on $(W_4,X_4,Y_4)$;
* $(Y_4,Y_3)\in N(v)$ permitting it on $(W_3,X_3,Y_3)$.

Take all candidates $(r,x,y)$ passing these conditions. Their $W_4$ phases must cover both phases, by the switch property at $q_4$. Finally require
$
 S_v\cap\bigcap X_3=S_u\cap\bigcap Y_4=
 (S_t\cup M)\cap\bigcap X_2=(S_t\cup M)\cap\bigcap Y_5=\varnothing ,
$
where each intersection is over all candidates. A common hue would give a full short arc **through** the nominal target in that closed support, by angular density on both sides of zero. For $X_3$ at $w$ the transverse unit witness is $q_1$; for $Y_4$ it is $q_0$. For $X_2$ at $q_1$ use $w$ for a hue in $S_t$ or $q_2$ for a hue in $M$. For $Y_5$ at $q_0$ use $w$ or $q_5$ respectively. In every case the indicated witness is in the same closed support and the regular hexagon gives a nonparallel joining vector and radius. The verifier first applies these intersection tests to a larger pool to save time, then repeats them after the translated triangle tests.

## 4. The alternating carriers

Of the 503 cyclic states, only 13 admit any locally surviving pair. The table counts ordered triples of states $(t,u,v)$, not chart choices. The tests are symmetric in $u,v$ after reversing the two slots of $r$; phase coverage is invariant under reversal. The verifier therefore evaluates one order, counting both when the states differ.

| $M(t)$ | Cyclic states still live | Ordered matches | Fixed mate pairs alternating at adjacent centers |
|---|---:|---:|---|
| 35 | 3 | 32 | 16 |
| 24 | 3 | 32 | 16 |
| 16 | 1 | 274 | 25, 34 |
| 25 | 3 | 242 | 16, 34 |
| 34 | 3 | 242 | 16, 25 |

Precisely, for each fixed surviving $t$ the verifier finds a mate pair $P$ for which **every** surviving adjacency $u,v$ has $P$ in exactly one of $D(u),D(v)$. Keep that same $P$ around all six edges. Membership alternates, so two centers at distance $\sqrt3$ have complete unit circles in the same two closed literal supports. Those mates have no common arc by §1. This contradicts the [two-full-circle obstruction](two-full-axis-circles-sqrt3-veto.md), completing the proof.

By compactness some finite real-algebraic host forces a palette outside the given list in every proper six-coloring. The argument gives no explicit size, prescribes no geometric marks, and does not force all fourteen allowed palettes to occur.
