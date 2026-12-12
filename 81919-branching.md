# Branching within one step in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Work with the [nodes of the recursive proof](81919-recursive-successor.md) and a purified dense-open $81919$ sample, without minima. At a center $z$ call an angular slot **active** if its exact locally constant list is $1k$ and $z$ supports both 1 and $k$. Call a center **branching** if on some common six-slot angular chart at least two slots are active.

**Theorem.** For every node $(p,j,L)$, either $p$ is branching or at least one of the two endpoints of $L$ is branching.

At a branching center occurring here, two active slots are at least $120^\circ$ apart since adjacent lists are disjoint. Each belongs to a node there: the current center and both endpoints have a simple robust cycle through 1 and nontrivial $F_1$ component. By [strict seam length](81919-strict-seam-length.md) each full arc has length strictly below $60^\circ$, so these are distinct arcs. In fact their **entire closed arcs have mutual distance at least one**. On the product of their open interiors the directed angular difference starts at $120^\circ,180^\circ$ or $240^\circ$ and cannot pass through $60^\circ$ or $300^\circ$: either value gives a transverse unit contact between two $F_1$ arcs. Use connectedness, then closure. By [indefinite succession](81919-square-exit-impossible.md), each such arc gives at least one successor center. Thus at a branching location one can choose two successor locations at least one apart. From any nonbranching node one can first move to a branching endpoint. Iteration permits a binary tree of choices with one or two unit steps per branch, **not necessarily a tree of distinct sites**: coalescence or recurrence has not been excluded.

## 1. States under no branching

Suppose $p$ and both endpoints are nonbranching. Write $I=1j$; as usual take $I=12$ or $14$. We give an exact [standalone replay](verify-81919-branching.js).

Use all possible local states: a support $S$ and connected robust graph $g\subseteq K_5+\{46,56\}$ with a simple cycle through 1. At an endpoint require a cycle using the literal edge $I$. In all cases use the ordered row rules and the bilateral tangent test of [the recursive proof, §2](81919-recursive-successor.md), **without** that proof's no-successor exclusions. In detail:

* Lists are singletons outside $S$, edges of $H=K_5+\{46,56\}$, or $456$. Adjacent lists are disjoint. The $14,15$ slots cannot be adjacent to a list containing 6, by [the guard rule](81919-double-arc-terminals.md). A $456$ slot is impossible at $145$ or $1456$, since each center has a unit witness in $F_1$ at one of the other centers.
* Every robust edge $ab$ requires a common choice $x,y$ from the adjacent slots completing both $axy,bxy$ legally. The allowed rainbow triples are the non-6 ones and those with 6 and a pair in $12,13,23,14,15$.
* For a word $W$ put $D(X,Y)=\{c:\exists y\in Y\ \forall x\in X,\ cxy\text{ legal}\}$. On narrow bilateral tangent sectors at axis $m$, the genuine center hues must lie in
$$
 C_m=S\cap\bigcap_{r=m,m+3}\left[D(W_r,W_{r-1})\cap D(W_r,W_{r+1})\right].
$$
Reject empty sets. A singleton forces a short through-line of its hue, so that hue has **no unit witness** at this center. Reject the word if it contains that hue; later reject it as well if the other known unit center supports the hue.
* Retain all cyclic words with at most one active slot, including every rotation. For the same $S$ one may merge graphs with identical row sets and again with identical word sets, using the union graph. This retains all cycle requirements and only relaxes subsequent edge-fitting tests. The resulting table has 155 states, of which 13 admit an active $12$ slot and 21 an active $14$.

## 2. Joint pruning across a unit spoke

Pair a proposed center $p$ and one endpoint $t$. Orient the picture so $p=0,t=e(0)$, with $e(\theta)=(\cos\theta,\sin\theta)$, and $L$ approaches $t$ at positive angles. Denote the two current word families by $\mathcal P,\mathcal T$. Reject singleton tangent hues supported at the other center. In paired charts index $W\in\mathcal P$ from the bearing $p\to t$, and $V\in\mathcal T$ from the reciprocal bearing, at the same angular offset. At **all generic offsets**, not just near zero, require
$$
                            W_m\cap V_{m+3}=\varnothing
$$
for all indices. Indeed the sites are translates by a unit vector and the incidence is transverse except at finitely many parallel directions. Delete any word without any compatible partner, since each actually occurring word holds on an open interval and admits simultaneous charts. This global test does not require the local fits below.

For a word family $\mathcal A$ record
$$
           B(\mathcal A)=\bigcap_{W\in\mathcal A}\bigcap_{m=0}^5(W_m\cup W_{m+1}).
$$
These are guaranteed alternators. For every $b$ common to the two such sets, both centers must agree on supporting $b$, by the [reciprocal switch](reciprocal-switch-single-hue.md).

Now consider also the **local** pairs at sufficiently small nonzero offsets. Start with all compatible word pairs and apply the following further tests.

1. $W_0$ must fit $t$, and $V_0$ must fit $p$: their labels and all contained pair edges belong to the opposite support and graph, by closedness along the approaching subarcs. The reciprocal membership flags for common alternators agree, i.e. $W_0,V_0$ have the same intersection with $B(\mathcal P)\cap B(\mathcal T)$.
2. There is one $h\in I$ such that on the **inside** (positive offsets), $W_0=I$ and $h\notin V_0$; on the **outside** (negative offsets) the other member of $I$ is absent from $V_0$. This follows from the [opposite center cones](double-arc-center-isolation.md), since $t-R_\delta t$ has negative projection onto any fixed interior direction of $L$ for small $\delta>0$, and positive for $\delta<0$. On the inside any constant chart has exact $I$ by density of exact pieces. Keep the union of the two possibilities. Require an inside pair and an outside pair with $W_0\ne I$; absence of the latter would extend the full seam through $t$.
3. For each common alternator supported at the centers, both reciprocal values must be possible in those surviving pairs, again by the reciprocal switch.

For each index $m=0,1,5$ intersect $W_m$ over the surviving local pairs, and do the same for $V_m$. Each resulting hue occurs on an entire **through-arc** at that bearing by simultaneous chart density and closedness. A hue forced in $W_1$ or $W_5$ must be absent at $t$, since the corresponding equilateral apex arc about $p$ is transverse to its unit incidence with $t$. A hue forced in $W_0$ has a regular through-arc at $t$, so it cannot be in **any** word at $t$: a unit witness from an open slot could be chosen transverse to that through-arc. Apply the symmetric tests for $V$.

Repeat all the word pruning and tests until the two sets stabilize or a contradiction is reached. Deletions only remove impossible words; the procedure terminates because the tables are finite.

## 3. Both endpoints

For each possible $p$ state and each $h\in I$ run the test separately for all endpoint states $t$. The same $h$ works at the other endpoint when the picture is reflected, since the sign of the projection onto the fixed interior direction is preserved. The resulting two endpoint alternator sets must be disjoint: the [strict length theorem](81919-strict-seam-length.md) puts their two locations strictly less than one apart, and a [shared alternator](one-alternating-hue-unit-gap.md) forbids this. Using the independently pruned sets for the two ends only weakens the test. Repeated endpoint-state indices are allowed.

| $I$ | $h$ | center states | candidate center–endpoint pairs | viable pairs | disjoint-mark endpoint pairs at one center |
|---|---:|---:|---:|---:|---:|
| 12 | 1 | 13 | 1,066 | 50 | 0 |
| 12 | 2 | 13 | 1,066 | 72 | 0 |
| 14 | 1 | 21 | 2,058 | 170 | 0 |
| 14 | 4 | 21 | 2,058 | 200 | 0 |

No choice survives. This proves the stated branching property. In the unminimized transfer, the positive incidences, distinct children of a given branching site, angular separations of their two slots, common arcs and robust-cycle witnesses survive enlargement to original closures; exactness, the pruning rules and identification of full components need not.
