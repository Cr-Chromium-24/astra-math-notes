# The two angular defects of a signed windmill square are on opposite sides

This lemma concerns [the signed 241663 opening](241663-component-lifts.md) only. At $p=0$ suppose the support is $1256$, the robust graph is exactly the square $12,15,26,56$, and **all four** edges have nondegenerate common continua $K_{ij}\subset R_{ij}$ through zero. These hypotheses hold at either of the selected signed sites with this square. Generic slots mean exact constant support lists on open angular charts at the six consecutive unit bearings. The guard link is $125,134$ as two triangles.

**Conclusion.** Away from a set of defective generic bearings, the labels 3 and 4 alternate complementarily. Each defective slot is $25$; the whole generic word centered there is, for $\{c,d\}=\{3,4\}$,
$$
                      (25,\ 1c,\ d,\ c,\ d,\ 1c).                 \tag{1}
$$
Replacing the $25$ slot with $d$ makes two complementary alternating bits. **All slots repaired to 3 are confined to a single open sector of length $60^\circ$**, and all slots repaired to 4 are confined to the antipodal sector. Thus each actual hue is present at every one of its repaired positive bits outside a single such sector. There need not be any defects of one or both kinds. We do not conclude a full alternator in either hue.

## 1. Slot restrictions

Singletons can only be 3 or 4; exact pairs cannot be the four edges of the square, since the edge would have no common peripheral choice using the slot. Edge $16$ is not in the upper graph. Triple $256$ cannot occur: the bilateral tangent set for its axis lies in $S_p\setminus256=\{1\}$, impossible by the hub-cycle witnesses of [the active start, §§2–3](241663-active-start.md). For $346$ or $34$, its neighboring slot is disjoint and supported in $1256$, so could only be $25$ by these rules. But the common choice for edge $26$ must then take 5 from that neighbor and 1 from the original slot, impossible. The only generic slot not containing exactly one of 3,4 is therefore $25$.

If $Y=25$ occurs, the common choice for $26$ requires 1 at either neighboring slot $X_\pm$, so each is $13$ or $14$. We next derive the signs before using the other three slots.

## 2. Four ordered continua

Choose a limiting unit secant from each $K_{12},K_{15},K_{26},K_{56}$ and denote these by $a,b,d_0,c_0$, respectively. Orient the axis of $Y$ by the unit vector $u$ for which $a\cdot u>0$; the actual $Y$ may be $u$ or $-u$. By [one-component isolation](one-component-literal-pair.md) with both central components nontrivial, $a,d_0$ have strictly positive projections onto $u$ and $b,c_0$ strictly negative. This also shows that neither 1 nor 6 can occur at either of $\pm u$, by nonstraddling on $K_{12}\cup K_{15}$ and $K_{26}\cup K_{56}$, respectively. Thus $W$ lacks 1 and neither $Z_\pm$ can be $25$.

On each of the two **actual** flank arcs $X_\pm$, the projections of $a,b$ have the same strict sign by their common 1 component and the open 1 arc, again by nonstraddling. Those of $c_0,d_0$ have the opposite sign. To see this take any small $z\in K_{26}$ or $K_{56}$ near zero. At the translated slot $z+X_\pm$, meaning the translate of an interior unit vector on that flank, the label 1 is supported: on a genuine wheel approaching the translated angular triple, the $Y$-slot uses only $25$, and the unique common flank choice for edge $26$ or $56$ at $z$ is 1. This holds for each vector on a small open subarc with the same near-zero margin. Nonstraddling on the 1 component through zero, against $z+X_\pm$ and a fixed short point of $K_{12}$ as in the one-component proof, gives the opposite weak sign. It is strict because a zero would give a sign change on the open subarc. In particular at the two flanks **and their antipodes**, 2 and 5 are forbidden by the two opposite projections within each of their components.

Now the two $X_\pm$ must agree: each $Z_\pm$ contains the complementary leaf of $34$ to its neighboring $X_\pm$, so different $X_\pm$ would leave $W=25$, forcing 1 on both $Z_\pm$ and thus contradicting adjacent disjointness with the $X_\pm$. Write the flanks $1c$. Each $Z_\pm$ is $d$ or $6d$, since 1 is prohibited next to the flank. The latter is impossible by [the second-apex test](outside-apex-row.md): $D(1c,\{6\})=\{d\}$ would have to meet the complement of $1cd6$. The slot $W$ is $c,2c$ or $5c$ (neither 1 nor 6 is possible there). The last two choices make the $Y,W$ tangent set a subset of $\{1\}$: $Y=25$ already excludes 2 and 5, and $D(2c,\{d\}),D(5c,\{d\})$ both exclude 6. This proves (1).

Use degrees, with $u=e(0)$ for one normalized defect. The projection signs of $a,b$ on $e(60),e(-60)$ are opposite, since these vectors sum to $u$ and $a,b$ have opposite projections onto $u$. Reflect if necessary to make the first sign positive. The strict direction ranges are
$$
 a\in(30,90),\quad b\in(90,150),\quad
 d_0\in(-90,-30),\quad c_0\in(-150,-90).
$$
For another normalized defect $u'=e(t)$, the same ranges hold relative to $t$ with **the same** orientation: $b-a$ is strictly between $0,120^\circ$ modulo $360^\circ$, and a reflected choice would make it between $-120^\circ,0$. Thus all normalized defect directions lie in the single open interval $(\arg a-90,\arg a-30)$, of length $60^\circ$.

## 3. Order in the guard shadow

Take any two normalized defect directions and the closed angular interval between them in this last sector. Throughout it all strict projection signs of §2 persist, because each is a fixed strict half-plane condition and the interval is shorter than a semicircle. Thus at $Y=e(t),W=-e(t)$ neither 1 nor 6 occurs, and at $X=e(t+60),Z=e(t+120)$ neither 2 nor 5 occurs, **whether or not $Y$ is an actual defect there**.

Take a genuine 6 center $h$ sufficiently near zero. The exclusions just stated persist by compactness on the translates by $h$. Its unit circle misses $F_6$. On the two translated tracks $X,Z$ the graphs therefore have vertices only among 1,3,4. Moreover no robust edge 34 is possible there: the common guard-link neighbor is only 1, which would be forced at the respective adjacent $Y$ or $W$ by genuine wheels. Thus each track is charted in the **line** $3-1-4$.

These two simultaneous traces cannot swap their order on the line. Here are details in case of singular supports. Their charts at each same parameter have no common edge by [adjacent guard charts](projected-guard-paired-transition.md), using the projection $1\mid23\mid45$, injective on $134$. A singleton chart's vertex is absent in the adjacent chart. Choose $h$ generic so that prescribed dense subdivision vertices on both tracks are genuine, by countably many open dense translation conditions. Use a sufficiently fine common subdivision in synchronized charts, with actual graph paths in each chart. A constant path in a nonsingleton chart can make a tiny excursion and return along one incident edge. Stagger interior vertex times on the two paths: the different edge interiors cannot meet, a singleton position cannot be visited by the other, and the subdivision endpoints are distinct by propriety. The traces are thus continuous into the line and disjoint at every same parameter, proving the order assertion.

At an endpoint of the parameter interval with **actual** defect $Y$, (1) forces $X(h)=1,\ Z(h)=d$ for $h$ sufficiently close to zero. In fact $Z$ was already a genuine $d$ slot. At $X$, only $1,c$ are possible, and $c$ cannot be supported on the translated track because the adjacent $Y$ allows only $25$ and the center is genuinely 6. Translate a putative $c$ point into its genuine open while retaining those margins, then make the $Y$ vertex genuine, contradicting the guard link. For an actual defect at $-Y$ the endpoint order is instead $X(h)=d,\ Z(h)=1$. Since the order cannot swap, two actual defects on the same normalized side have the same $d$, and on different sides have opposite $d$. This proves the conclusion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
