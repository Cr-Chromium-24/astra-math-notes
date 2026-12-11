# A finite odd unit walk on two circles, and elementary shadow-center separation

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Private standalone supplement to the full 241500 proof. The finite marked result is separate from exclusion of the whole ordinary palette. No search, no publication.

## 1. Odd unit walks on two unit circles

**Theorem.** If $p,q\in\mathbb R^2$ and $0<d=|p-q|\le1+\sqrt3$, the graph of actual unit edges on $S(p,1)\cup S(q,1)$ contains a finite odd cycle. If $p,q$ are algebraic, it has a finite real-algebraic witness.

For $\sqrt3-1\le d\le\sqrt3+1$, choose $x\in S(p,1)\cap S(q,\sqrt3)$; the standard two-circle intersection condition is exactly this closed interval. The two common unit neighbors $y,z$ of $q,x$ lie in $S(q,1)$, and lie at distance $\sqrt{4-3}=1$ from each other. Hence $x,y,z$ form a unit triangle. This works when $d=1$ as well as at both tangency endpoints: even if the first choice of $x$ is unique, the next two points $y,z$ are distinct because $|x-q|=\sqrt3\in(0,2)$.

For $0<d<1$, work in an oriented unit frame $p=0,q=d$ in the complex plane, and put $u_t=e^{it}$, $\kappa=\pi/3$. Set
$
 r(t)=|u_t-d|,\quad
 \alpha(t)=t+\arg(1-de^{-it}),\quad
 \theta(t)=\arccos(r(t)/2),
$
where the argument has values in $(-\pi/2,\pi/2)$. In particular $0<1-d\le r(t)\le1+d<2$. The two true cross-edge branches have target angle $\Phi_\pm(t)=\alpha(t)\pm\theta(t)$ on $S(q,1)$, because $|u_s-(u_t-d)|=1$ is equivalent to $\cos(s-\alpha)=r/2$. The maps
$
 T_\pm(t)=\Phi_\pm(t)\mp\kappa
$
are realized by this cross unit edge followed by a same-circle unit chord on $S(q,1)$.

Both $\Phi_\pm$, hence $T_\pm$, are increasing circle diffeomorphisms with increasing lifts. In fact the equation $|d+u_s-u_t|^2=1$ has both endpoint derivatives nonzero on these contacts. For example, a zero $s$-derivative forces $u_t$ onto the radial line of the target point $d+u_s$ about $q$, then $|u_t-q|=0$ or 2, which is excluded. The $t$-derivative is checked in the other circle in the same way. The derivatives vary continuously from $\frac{d\Phi_\pm}{dt}=1$ at $d=0$, and the specified lifts have degree one.

Thus $H=T_+^{-1}T_-$ is increasing, with each move $t\mapsto H(t)$ realized by a four-edge ordinary unit walk back to $S(p,1)$. For $t\in[-\kappa,0]$,
$
 r(t)^2=1+d^2-2d\cos t\le1+d^2-d<1,
$
so $\theta(t)>\kappa$, $T_-(t)<T_+(t)$, and $H(t)<t$. At $t=\pi$ the inequalities reverse, because $r(\pi)=1+d>1$, so $H(\pi)>\pi$. Some $t_*\in(0,\pi)$ is a fixed point of the lift. By strict negativity on the compact interval $[-\kappa,0]$, some finite $n\ge1$ has $H^n(0)\le-\kappa$. The continuous function $H^n(t)-t$ between $0$ and $t_*$ takes the value $-\kappa$ at some $s$. The associated $4n$-edge move from $s$ to $s-\kappa$ closes by one same-circle unit chord. An odd closed graph walk contains an odd simple cycle.

The length can be bounded explicitly near contact. For $0<d\le1/2$, $1-r(t)\ge d/4$ throughout $[-\kappa,0]$, so $2(\theta(t)-\kappa)\ge (1-r(t))\ge d/4$. Also
$
 |\alpha'(t)|=\frac{1-d\cos t}{r^2}\le6,\qquad
 |\theta'(t)|\le \frac{d}{r\sqrt{4-r^2}}<1.
$
The mean-value theorem applied to $T_+$ between $H(t)$ and $t$ gives $t-H(t)\ge d/28$ on this interval. One may use $n=\lceil28\kappa/d\rceil$, since $H^k(0)$ is nonincreasing and each step before the first crossing has that lower decrement. For any algebraic $p,q$, an exact construction is to take this finite signed cross-branch walk (or the triangle in the other range), impose the closing chord, and work over the real algebraic numbers. All conditions are polynomial equalities/inequalities with algebraic data: the cross branch is the sign of the oriented determinant of $u_t-d$ and $u_s$; the rotations by $\kappa$ have algebraic matrices. After extracting an odd simple cycle, impose its finitely many distinctness inequalities. Existence over the reals yields an algebraic realization with the same anchors by real closed field transfer; no numerical tolerance is used.

## 2. A finite ordinary four-availability obstruction for 241500

Here 241500 means that every proper unit triangle must contain a mate pair from the partition of six labels into three pairs. At a site of a fixed proper palette-respecting coloring of a **finite** host, call a label available if this site's label alone can be changed to it, leaving every other site unchanged and satisfying every actual edge and unit-triangle condition of that host. This is a test on the same background coloring, not separate colorings of the host, and not simultaneous relabeling of two centers.

Fix algebraic $p,q$ with $0<d\le2$. Form an exact finite host by adjoining both centers, one incident unit triangle at each center, one common unit neighbor of the centers, and a finite odd cycle on their two circles as in §1. Common unit neighbors exist throughout $0<d\le2$, including the tangent midpoint for $d=2$. Further coincident roles use the same site and all incidental actual contacts may be retained. Then no proper 241500 coloring of this host can have four or more available labels **at each** of $p,q$.

Indeed at a four-available center every actual rim neighbor must use a label outside those four. The incident unit triangle contains two different rim labels, so there are exactly two excluded (and exactly four available) labels. The excluded ones must be a mate pair: if two rim labels belong to distinct axes, only their two individual mates can complete an allowed triangle, not four choices. Let the mate pairs available to the two rims be $P,Q$. If $P\ne Q$, their common unit neighbor would have to lie in $P\cap Q=\varnothing$. If $P=Q$, the odd cycle must all be colored with that pair, also impossible. This is a finite marked obstruction, **not** a claim that an arbitrary ordinary coloring supplies two such centers, or that all original ordinary colors have closure support. The algebraic configurations merely encode the local availability law.

## 3. Elementary replacement for the commutator separation step

Assume the closed-support setting of the full 241500 argument. Thus $F_h=\overline{O_h}$ with $O_h$ genuine open, a true same-hue unit edge cannot join $O_h$ to $F_h$, $A_i=F_{+i}\cup F_{-i}$, $M_i=F_{+i}\cap F_{-i}$, $P_i=\{p:S(p,1)\subset A_i\}$. From the preceding part of that argument take the two inputs: every $y\in M_i$ lies in some $P_j,\ j\ne i$; and one common binary boundary $\Gamma$ contains all $M_i$ and misses a genuine open radius-$\rho$ ball in every open unit disk. The claimed separation follows without a commutator or any two-parameter asymptotic.

Suppose $p,q\in P_i$ are distinct with $d\le1/2$. On either closed-axis circle, a nonmate point is relative-open in its unique literal support along that circle. At a unit edge transverse at both carrying-circle endpoints, a nonmate endpoint of literal $h$ makes the other avoid $F_h$: perturb that other endpoint into $O_h$ if it is in $F_h$, solve the unit equation on the first relative arc by its nonzero derivative, and contradict open-to-support noncontact. Hence such an edge preserves mate-status, swapping the relative pure names when applicable. These exact transverse incidences include both branches and the same-circle chords of §1, including the closing chord. Thus all the sites on its odd walk are mates, since otherwise a two-name alternation would follow the odd walk.

For $d\le1/2$, the same explicit lifts give $|T_\pm(t)-t|\le3d$ uniformly: $|\arg(1-de^{-it})|\le d/(1-d)\le2d$, and $|\arccos(r/2)-\kappa|\le d$ by the derivative bound on $r\in[1/2,3/2]$. The inverse lift has the same bound, so $|H(t)-t|\le6d$. Since $H$ is increasing and $H^n(s)=s-\kappa<s$, its iterates from $s$ to $s-\kappa$ strictly decrease. These mate points on the first circle give an angular $6d$-net on a full interval of length $\kappa$. The six same-circle $\kappa$-rotations preserve mate-status by the transverse chord test and cover the full circle. Hence $M_i\cap S(p,1)$ is a $6d$-net in both angular distance and Euclidean distance. (The original commutator route gave a finer quadratic bound; only convergence to zero is needed.)

Write $r_0=6d$, and assume $0<d<\min(1/120,\rho/390)$. For any $z\in B(p,1)$, choose $y\in S(p,1)$ at unit distance from $z$ (if $z=p$, any $y$ works). Take three mate points in the angular windows of radius $r_0$ around the angle of $y$ and that angle shifted by $\pm4r_0$. They are distinct because these windows are disjoint modulo $2\pi$, and all are within $5r_0$ of $y$. Two points $y_1,y_2$ have a common shadow axis $j\ne i$, so both lie in $P_j$, with distinct distance $d'\le10r_0=60d<1/2$. The new circle $S(y_1,1)$ has a $6d'$-net of $M_j$ by the same lemma. Apply it at $z+y_1-y$ on that circle. Then some point of $\Gamma$ is within $5r_0+6d'\le65r_0=390d<\rho$ of $z$, uniformly for **every** $z$ in the disk. This contradicts the genuine radius-$\rho$ ball. Thus every $P_i$ is uniformly separated by $\min(1/120,\rho/390)$. This substitutes for the previous separation proof; to obtain the full ordinary 241500 exclusion one still uses the separate shadow-axis theorem, two-axis junction, and the incommensurate-lattice argument.

## 4. A seven-site literal example at the geometric $\sqrt3$ scale

Take $p=(0,0)$, $q=(\sqrt3,0)$, $u_\pm=(\sqrt3/2,\pm1/2)$, and
$
 x=(\sqrt3/6,-\sqrt{33}/6),\qquad
 y,z=\frac{x+q}{2}\ \pm\ \frac{J(x-q)}{2\sqrt3},
$
where $J$ is the positive quarter turn. The two common unit neighbors $u_\pm$ satisfy $|u_+-u_-|=1$, so give the incident triangles at both centers, and either is the common-neighbor test. The other three sites give the odd triangle $x,y,z$ by $|x-q|=\sqrt3$. They are all distinct: $x$ differs from the centers and $u_\pm$; $y,z$ are distinct unit neighbors of $q$, so cannot equal either center or $x$; and $|x-u_\pm|\ne1$ since $x\cdot u_\pm=1/4\mp\sqrt{33}/12\ne1/2$, so $y,z\notin\{u_+,u_-\}$. This seven-site host therefore forbids simultaneous four-availability at its two pinned centers using only genuine exact unit edges/triangles. It does not forbid every palette-respecting coloring of the seven sites. The exact induced graph has 11 unit edges and four triangles: $pu_+u_-$, $qu_+u_-$, $qyz$, $xyz$. The only unit edge not in those triangles is $px$. This census follows by squaring the coordinates in the independent basis $1,\sqrt3,\sqrt{11},\sqrt{33}$.

This supplies an alternative to §2 of the [complete 241500 exclusion](241500-full-exclusion-circle-lattices.md). The availability-marked seven-site host is not an unmarked non-six-colourable graph.
