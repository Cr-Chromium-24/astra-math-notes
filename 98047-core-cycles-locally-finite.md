# Local finiteness of all robust cycles through core hues in 98047

Use the finally minimized representative and the [exclusion of circular triple arcs](98047-no-circular-triple-arc.md). The argument does **not** need exclusion of all triple continua. Write $Z_i$ for the locus of simple robust cycles through $i$ and $Z_* = Z_1\cup Z_2\cup Z_3$.

**Theorem.** $Z_*$ is locally finite in the entire plane, without any lower bound on the size of a component. Thus in a bounded window the only possible infinitely repeated robust cycle is the literal $456$. On the open unit shadow of any open set using only $456$, even this exception is absent.

## 1. A limit screen

Suppose distinct sites $z_m\in Z_*$ approach a center $q$. On a subsequence the exact supported set $S$ and connected local robust graph $g$ at $z_m$ are fixed. All the supports in $S$ and all these robust edges occur at $q$, by closedness. The latter point may have more supports and edges.

Use [the standalone replay](verify-98047-core-cycles-locally-finite.js) with the [angular tests in the pure-collar proof, §1](98047-coincident-pure-collar.md). In detail:

1. Generate all connected robust graphs on their supported sets, with edges among the pairs on $12345$ and $46,56$, having a simple cycle through a core hue $1,2,3$. Testing all core-incident edges for nonbridges detects exactly these graphs.
2. Make the full ordinary row table at $(S,g)$. Adjacent angular lists $X,Y$ are disjoint and each is a singleton or one of the globally possible robust pairs. Triple lists are absent by the circular exclusion and common-star. Neither singleton may be a supported hue in $S$. For each $ij\in g$ there must be $x\in X,y\in Y$ such that both $ixy,jxy$ are legal. These necessary tests follow from transverse nonstraddling, genuine-to-closed noncontact and true wheels on the continua for each robust edge. Reject an empty table or one where all row unions contain a common hue: in the latter case every $z_m$ would be alternating in that hue, contrary to the [unit gap](one-alternating-hue-unit-gap.md).
3. For generic adjacent rows at the **limit** $q$, start from that table but reject every row containing a double slot lying in $S$ and including a core hue. Indeed it supplies an exact common double arc about $q$, so [double-arc center isolation](98047-double-arc-center-isolation.md) precludes the sequence $z_m$ supporting both its hues. The ordinary tests apply also to $q$ because only the smaller $S,g$ were required.
4. For each remaining possible limit row $(X,Y)$, require an ordinary row $(X',Y')$ with $X'\subseteq X,Y'\subseteq Y$ in a fragment passing the bilateral tangent test. This is necessary: over any compact interior subinterval of the row at $q$, the slot restrictions $X,Y$ still hold as **upper** lists on the circles at $z_m$ for late $m$. Use any generic nearby chart on these circles. Explicitly require ordinary rows $(X',Z),(W,Z)$ on slots $0,5$ and $4,5$ respectively besides $(X',Y')$ at $0,1$, with
$$
       T=S\cap D(Y',X')\cap D(W,Z),\qquad
       D(L,M)=\{i:\exists b\in M\ \forall a\in L,\ iab\ \mathrm{legal}\},
$$
nonempty and not a singleton from the four slots, nor singleton 3 when $6\in S$, by the [common-apex test](98047-simultaneous-arc-centers.md). Impose the existence test also on the reversed limit row by reversing angular traversal; no equality of the two witnesses is imposed. This test uses $S$ **at the approaching sites**. The limit rows themselves need not pass a tangent test with this smaller $S$.

Successive nonempty state counts are $2947,111,9,5$. The final graphs are complete bipartite with the two parts indicated in the table. The last column is an **ordinary**, not a limiting, row test: it lists all possibilities omitting the unique missing non-6 hue in $S$, up to order.
$$
\begin{array}{c|l|c}
\text{parts of }g &\text{possible limit rows up to order}&\text{missing-hue row}\\\hline
13,\ 24 &25:46 &13:24\\
23,\ 15 &14:56 &23:15\\
12,\ 45 &3:45,\ 13:45,\ 23:45 &12:45\\
13,\ 45 &2:45,\ 2:46,\ 12:45,\ 12:46,\ 23:45,\ 23:46,\ 25:46&13:45\\
23,\ 45 &1:45,\ 1:56,\ 12:45,\ 12:56,\ 13:45,\ 13:56,\ 14:56&23:45
\end{array}
$$
For each displayed limit row $X:Y$, every ordinary row restricted to $X,Y$ retains the **entire second slot $Y$**. This is checked directly in the replay.

## 2. A fixed leaf in a whole punctured neighborhood

Choose any actual generic adjacent row at $q$ and, reversing traversal if necessary, write it in the displayed order $X:Y$. Fix a small open interval of its second-slot unit directions $u$ with closure in the chart. Thus $Y=45,46$ or $56$. Choose $h=4$ if $4\in Y$, otherwise $h=5$. In a small disk about $q$, all translates of these two restricted slots still have upper lists $X,Y$.

In a sufficiently small **punctured** disk every site in $Z_*$ has a graph from the table with this particular limit row. Otherwise an approaching sequence of exceptions with one fixed graph would pass all the limit tests for this row, a contradiction. There is no robust $45$ in the disk: a nearby common continuum with a true wheel taking the slot restricted to $Y\subseteq456$ would require a genuine 6 there, contradicting $F_{45}\cap(O_6+S^1)=\varnothing$. Thus each through-leaf cycle in the disk uses a core and is counted by $Z_*$. This same argument gives the exception-free assertion of the theorem anywhere in the open unit shadow of a $456$-only open region.

Each site $z\in Z_*$ in this punctured disk supports $h$, has a cycle through it, and satisfies
$$
                        z+u\in F_h
$$
on the fixed interval, by the full second-slot property, angular chart density and closedness. Also the two neighbors of $h$ in its graph are the two core hues in the **first** displayed part of the graph. By decreasing the punctured disk to avoid all six alternating centers, every such site has the actual missing-hue row in the last column, i.e. exact double arcs for the two parts at bearings $60^\circ$ apart.

## 3. Two forced fluxes

At each of these sites, write $ij$ for the first part and $hk$ for the other part of its graph. Both pairs are locally nonrobust near the site. The [four-ray and annular flux proof, §2](98047-coincident-pure-collar.md) applies unchanged: the two exact double arcs make opposite short rays perpendicular to their respective bearings genuinely the two different hues of the other part. Nonstraddling then separates each pair to its two strict sides; this uses only the two double arcs and the paired rays, not that $k$ be a leaf. Each of the four edges therefore has nonzero oriented flux on a small diamond, and isolation in $F_{ij}$ forbids other sites of the same type from approaching that particular site. Different types have different four-element support sets, so are absent locally by closedness. If the $F_h$ component is compactly inside the punctured disk, for each of $i,j$ the annular argument forces a second distinct site in that component connected back by a continuum of $F_h\cap F_i$ or $F_h\cap F_j$, respectively. All these partner sites belong to $Z_*$.

The fixed arc in §2 also holds at $q$ by passage to the limit. The single-type order and confinement argument now works even across different rows. Namely for a fixed interior direction $u_0$ the differences of any two sites, allowing $q$ as well, satisfy $|(z-r)\cdot u_0|\ge c|z-r|$ in a sufficiently small disk. Otherwise a limiting perpendicular direction gives strict brackets from one site against the other's fixed $F_h$ arc. Thus the sign of $|z+u_0-r|^2-1$ is that of $(z-r)\cdot u_0$. In this disk no $F_h$ component has three sites, by strict straddling from the middle site's translated arc point against the extremes in this projection order.

Pass to a subsequence on one signed side of $q$ in this order. Genuine $h$ approaches $q+u_0$ on the same radial side, by genuine approximations of $z_m+u_0$. The [two-test confinement proof, §3](98047-coincident-pure-collar.md), with center $q$ and its fixed arc in $F_h$, shows that the $F_h$ components of $z_m$ shrink to $q$ without containing it, hence lie compactly in this punctured disk. The two required partners at any late $z_m$ must be the **same** second site, since each component has at most two sites. It therefore shares both core components $F_i,F_j$ with $z_m$. On the exact $ij$ arc about $z_m$, choose a point not unit from that partner and move it slightly radially so that the two distances strictly straddle one. Only $i,j$ can occur locally, neither possible by the shared components. This contradiction proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
