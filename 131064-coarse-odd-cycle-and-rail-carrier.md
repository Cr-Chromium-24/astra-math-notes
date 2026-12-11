# Coarse odd-cycle triggers for 131064 and a closed straight-rail carrier

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

This marked result does not force the hue-6 anchors in arbitrary finite colouring and does not provide an unmarked finite obstruction. The main profile's 21-site coarse triangle veto and its ordinary straight-rail consequence are separate previously audited inputs.

Write $G=\{1,2\}$, $B=\{3,4,5\}$, $\lambda=e^{i\pi/3}$, $t=1+\lambda$, $\Lambda=\mathbb Z[\lambda]$, $z=(5+i\sqrt{11})/6$. Use the fixed palette $M=131064$.

## 1. A finite co-rotated wheel test rules out the no-12 bypass on a pinned odd cycle

Let $A$ be a finite set of literal-6 sites in one translate of $t\Lambda$. Its coarse graph joins pairs at distance $\sqrt3$. Adjoin the six unit neighbours $a+z\lambda^j$ for each $a\in A$. If the coarse graph has an odd cycle, the resulting finite graph must contain an actual literal $12$ edge.

Indeed, assume no $12$ occurs. Around each pivot the six rim sites then strictly alternate $G,B$: a $BB$ rim edge forms a forbidden $6BB$ triangle, while a $GG$ rim edge would itself be $12$. The bit $\beta(a)$ indicating the guard residue of its spoke offset is thus defined using $d(m+n\lambda)=m+2n\bmod3$, since the six triangular units alternate residues $\pm1$. If $a,b\in A$ have distance $\sqrt3$, their two old common unit neighbours $c_\pm$ are in the same lattice and have opposite nonzero residues relative to either pivot. There are two **true** cross edges
$
 [a+z(c_+-a),\,b+z(c_+-b)],\qquad
 [a+z(c_--a),\,b+z(c_--b)] :
$
each has displacement $(1-z)(b-a)$ of length one. The two offsets on each cross edge have equal residue since $b-a\in t\Lambda$. Therefore if $\beta(a)=\beta(b)$, one of the two cross edges is $GG$, contradiction. Thus $\beta$ would two-colour the coarse graph.

An exact test case is the induced nine-cycle of coefficient pairs
$
 (0,0),(1,0),(2,0),(2,1),(1,2),(0,3),(-1,3),(-1,2),(-1,1)
$
multiplied by $t$ in Eisenstein coordinates. Its six shifted spokes per center yield **63 distinct vertices, 126 true unit edges, 54 true triangles**. Replay: [verify_131064_coarse_odd_cycle_trigger.js](verify_131064_coarse_odd_cycle_trigger.js). In particular there is no monochromatic coarse triangle among just the nine designated pivots. The same pins admit a no-12 colouring of the entire unrotated $\Lambda$: assign the two nonzero residue classes literal 1 and 3; assign residue zero to 6 on the pinned sites and 4 elsewhere. Triangles are $136$ or $134$. Thus the cross-wheel trigger adds a restriction this base host alone lacks.

For an arbitrary exact core, this can be used as follows. Conditional on no12, merge $G$ into one name; the four names $G,3,4,5$ and the name 6 are each independent in the unit graph. The name-6 vertices must additionally induce a bipartite subgraph of each tested coarse-direction component, using one consistently referenced spoke-bit frame within each tested component (otherwise apply the criterion separately to each frame). For example, if a finite host $F$ with positive weights $w$ and tested coarse graph $H$ satisfies
$
 4\alpha_w(F)+\beta_w(F,H)<w(V(F)),
$
where $\alpha_w$ is maximum independent weight and $\beta_w$ is maximum independent weight with $H$-bipartite support, this alone eliminates the no12 bypass. No eligible non-four-colourable source or satisfying weights were established here; an ordinary cap-4 source cannot satisfy this criterion.

## 2. Exact unbounded role propagation of one active edge, for finite compilation

If an actual edge $(p,p+d)$ is $12$, $|d|=1$, its roofs are 6. By the [previous 21-site veto](131064-coarse-triangle-21-site-veto.md), every activated 6 wheel is straight: no adjacent $BB$, no $GGG$ run (it would create a full coarse 6 triangle), and an existing $GG$ force $GG B GG B$. This propagates in both directions. With $v=i\sqrt3 d$, the following entire arithmetic rows are forced (add $n v$, $n\in\mathbb Z$, to every displayed base point):
$
\begin{array}{c|l}
\text{literal }6 & p+\lambda d\\
G & p,\quad p+d\\
B & p+(\lambda-1)d,\quad p+(\lambda+1)d,\quad p-d,\quad p+2d .
\end{array}
$
The first two $B$ rows are the antipodal flanks of a straight 6 wheel. For the other two, at a guard root with a mate at displacement $d$, its regular rim reads $(h,6,B,B,B,6)$ where $h$ is the mate. The opposite spoke cannot have hue 6 (it and the two roofs form a coarse triangle). Nor can it be a second mate: the opposite 12 edge would give two roofs at unit offset from the existing ones. A second mate at $\pm120^\circ$ instead makes an active bend, already forbidden. The remaining spokes avoid 6 by a unit edge to a roof and avoid the root hue by their root edge. This proves the extra $B$ marks.

Any such finite-certificate consequence can be compiled on a source graph rather than pre-expanding long rails. For two prospective activated source edges, tests between corresponding affine rows of either trigger reduce to exact algebraic coordinates. In the nonparallel case solve $p+n_0v=q+m_0w$ over the reals. Any unit contact of points of the two integer rows has $n,m$ in finite intervals about $n_0,m_0$ of radius at most $1/(\sqrt3|\sin\angle(v,w)|)$, by projection normally to the other line. Intersections of disjoint roles are checked directly. In the parallel case $v=\pm w$, so one integer difference suffices. If the coordinates lie in $\Lambda+z\Lambda$, the actual unit shift menu consists of the 18 oriented steps $(u,0),(0,u),(tu,-tu)$ for the six Eisenstein units $u$. Thus one can solve two-variable integer *linear* relations with these shifts instead, with no arbitrary radius cutoff. Finite conflicts use only finitely many steps and can be unfolded into actual finite rail stencils, each including the same local coarse-triangle veto as needed.

Together this suggests: choose a non-four-colourable algebraic finite source graph, record its full unit and triangle constraints, add forced-role incompatibilities for all potential $12$ edges, and add no12 coarse-bipartite cuts where available. A resulting contradiction would be a finite ordinary $M$-unsat certificate after unfolding. This is a recipe for necessary constraints, not a sufficiency assertion or a successful unmarked test.

## 3. Exact strong limitation of straight-rail propagation on the 63-site test

A solver-free replay in [verify_131064_coarse9_rail_carrier.js](verify_131064_coarse9_rail_carrier.js) gives one ordinary $M$-colouring of the **entire infinite union of forced rows** for the 63-site pinned nine-cycle. It is not just a macro assignment or finite truncation: whichever points in the carrier are unit neighbours, every edge and every actual triangle is checked using the exact step menu and linear arithmetic. The nine pinned sites remain 6. At each pivot the following strings specify whether each of its six rotated spokes is $B$ (digit 1) or $G$ (digit 0), in geometric order:
$
 100100,\ 100100,\ 101010,\ 101010,\ 001001,\ 010101,\ 101010,\ 010010,\ 101010 .
$
There are exactly eleven actual $12$ edges on the 63-site core. Add their seven forced rows per edge as in §2. The replay assigns literal hue 6 on the 6 role, a proper B label via the integer character $(1,0,2,1)\bmod3$ on the four Eisenstein coordinates, and an affine bit in the integer row parameter on each G row. These binary formulas agree on overlaps and alternate on every actual guard-to-guard unit edge: exactly 185 row equality/edge conditions are verified, with both the offset and slope checked for parallel infinite families. Role collisions, unit $66$, and all actual $6BB$ and $GGB$ triangles are checked absent. These facts suffice for every actual palette in $M$.

More strongly, **every** literal $12$ edge anywhere in this coloured infinite carrier, not merely the original eleven, has all seven of its forced rows already in the carrier. The exact check covers 164 ordered nonempty guard-row unit families. For a parallel family, shifting the edge along its source row shifts the seven required lines by their own period; for a single contact, row equality is checked directly. This is precisely a closed ordinary straight-rail-propagation survivor, not a model of every other finite implication of $M$ on the full plane.

## 4. A separate exact failure after the diameter bridge

Apply the independently justified diameter-2 implication to that selected survivor: any diameter pair of 6 sites forces its midpoint into $G$ and its four nonaxial flanks into $B$. It produces a new $B$ site with four-coordinate tuple $(-1,2,0,3)$, using $(x_1,x_2,y_1,y_2)$ for $x+zy$. This site, the already forced $B$ site $(0,0,-1,5)$, and the already forced 6 site $(1,1,-2,4)$ form an actual unit equilateral triangle; their three differences are checked against the genuine unit menu. This is a $6BB$ contradiction. The same solver-free replay verifies the exact provenance of the first new mark from an actual diameter pair in the carrier.

This rejects that selected survivor when adding the diameter bridges. It does **not** reject all possible assignments on the pinned odd cycle. There is no claimed explicit finite pinned-C9 contradiction or unmarked contradiction from this test. The actual results are the finite pinned no12 trigger, the ordinary complete closed straight-rail carrier, and its exact incompatibility with the additional diameter rule.
