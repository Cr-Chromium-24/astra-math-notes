# Exclusion of the sixteen-palette list 131067

**Theorem.** Every proper unit-distance coloring of the real plane or the plane of real-algebraic coordinates by labels $1,\ldots,6$ realizes at least one of
$$
                        125,\quad346,\quad356,\quad456
$$
on a unit equilateral triangle. Relabeling is arbitrary.

Assume these four palettes absent. Use the dense-open representative, notation, [terminal dichotomy](131067-terminal-types.md) and [finite check](verify-131067-terminal-types.js) of the first part. In particular $p,q$ are two charged terminals, connected in $F_1\cap F_2$, with
$$
                             0<|p-q|<1.
$$
They cannot share an alternating hue. We will use the term *slot* for the exact support list on a generic angular chart. The two symmetries exchange $1,2$ independently of $3,4$.

## 1. A circle-cover obstruction

If $S(h,1)\subset F_i\cup F_j$, then no nondegenerate continuum $K\subset F_i\cap F_j$ has a point $y$ with $0<|h-y|<2$. Indeed the two transverse intersections of $S(h,1)$ with $S(y,1)$ cannot both be centers of unit circles containing $K$, since two distinct circles have finite intersection. At one of them, $z$, choose $y'\in K$ at distance different from one. An arbitrarily small move of $z$ along $S(h,1)$ makes the distances to $y,y'$ strictly bracket one. Neither hue is then possible, by nonstraddling.

Likewise $S(h,1)$ cannot be covered by these two hues if for $y$ as above the two components of $F_i,F_j$ through $y$ each have limiting secant directions arbitrarily close to a common direction $v$. At least one of the two intersection radii $z-y$ is not perpendicular to $v$. Thus there is a point of each component on the same strict side of $S(z,1)$, by using short secants. Move $z$ as before to straddle both components.

Neither terminal can be the triangle $73$. It alternates $3,4$ and has circle covered by $F_3\cup F_4$. The opposite terminal could only have state $149$ or $163$, by the first table. These unicyclic states give a nontrivial $K_{34}$ through that terminal, contrary to the preceding argument. Both terminals cannot alternate $5$. Hence at least one is the pentagon $1305$ up to symmetry, and we name it $p$. Its support is $12356$ and its graph is
$$
                        12,\ 15,\ 23,\ 36,\ 56 .
$$

## 2. Four sectors at a pentagon

At $p$ the slots alternate between **short** slots $13,25$ (both types occur) and **other** slots containing $4$ and contained in $346$. Thus every generic antipodal pair has exactly one short slot. The tangent sets of [the first part, §§3–4](131067-terminal-types.md) for the $13,25$ axes are respectively $25,13$. Write $u(t)=(\cos t,\sin t)$.

Choose unit limiting secant directions $d,f,g$ from $K_{12},K_{15},K_{23}$ respectively at $p$, available by the charged unicyclic conclusion. On a $13$ axis the projections of $d,f$ have the same sign and $g$ the opposite sign, by the exact-pair cones. On a $25$ axis the projections of $d,g$ agree in sign and $f$ is opposite. Thus $g=-f$, since the two rays have opposite projection signs on a dense set of axes. The directions $d,f$ are neither equal nor opposite as both short slots occur.

Call a direction $u$ (and its axis) **regular** if $u\cdot d,u\cdot f$ are nonzero. Call it type $E$ if they have equal signs, type $D$ if different. On generic axes these give respectively the short slot $13,25$. The possible limiting rays of each closed hue lie in the following closed cones, where $[a,b]$ denotes the nonnegative span:
$$
\begin{array}{c|c}
\text{hue}&\text{cone}\\ \hline
1 &[d,f]\\
2 &[d,-f]\\
3 &[-d,-f]\\
5 &[-d,f]
\end{array}
$$
Indeed the $13$ signs test every generic direction positive on both $d,f$, forcing all limiting $1$-rays into their nonnegative span by separation, and the $3$-rays into its negative. The $25$ test gives the other two cones. These cones partition the plane up to their boundaries.

**Each cone has a dense set of interior ray directions along which a short segment from $p$ is in its hue.** For a generic axis of type $E$, its perpendicular rays lie in the interiors of the $2,5$ cones, one in each. On a sufficiently small sector about each such ray, only $2,5$ are possible genuine hues by the tangent test. The limiting-ray restriction excludes the other one there after narrowing and shortening. Density gives a segment of the asserted hue. Type $D$ gives $1,3$ the same way. This proves the statement without any uniform assertion on the radii of the sectors.

In particular the components of $3$ and $5$ through $p$ have the common limiting direction $-d$. If $q$ alternated $5$, it could have no table mark $4$, since $p$ alternates $4$. A table mark $3$ at $q$ would give $S(q,1)\subset F_3\cup F_5$, since $35$ cannot occur together in a slot. This is impossible by §1. Without a table mark $3$ or $4$, $q$ has state $149$ or $163$ and circle covered by $F_5\cup F_6$; use $K_{56}$ through $p$ in §1. Thus $q$ does not alternate $5$. It too is a pentagon, missing $3$ rather than $4$ by the mark restriction. Its short slots are either $14,25$ or $24,15$; every other slot contains $3$ and is contained in $346$.

Here is the local translation of the cone table used below. In the vicinity of $z=p+u$, if the connected rays of a hue at $p$ have points projecting strictly positively on $u$, then that hue is prohibited **outside** the closed disk about $p$ there. Use the near point with positive projection, which is strictly nearer than one to $z$, and compare with $p$. A negative projection similarly prohibits the hue on the strict **inside**. Therefore when $u\cdot d>0$:
* At a regular $E$ direction, $2,5$ are absent in a neighborhood of $z$, while $1$ is possible only on or inside and $3$ only on or outside.
* At a regular $D$ direction, $1,3$ are absent, while $2$ is possible only on or inside and $5$ only on or outside.

These claims use segments in cone interiors, not the presence of the boundary directions themselves. When $u\cdot d<0$ the absent labels are unchanged and the sides reverse.

## 3. Short slots of type 25 occupy at most sixty degrees of axes

We first give the local seam fact needed here. At either pentagon an exact short pair arc is contained in a full common component which is a closed circular arc of length at most $\kappa$, and each end is a robust cycle site using the literal pair.

Indeed both center components of the two labels $i,j$ are nontrivial. By the opposite cone signs of the first part, take a center point of each hue approaching along its component. On the arc itself one of these points is strictly nearer than one to a fixed interior arc point, and the other strictly farther. Nonstraddling against each corresponding connected component **containing the arc**, then passage to the limit, puts these latter components in opposite closed radial sides. Their common component is circular and has length at most $\kappa$ by the diameter bound. Each open subarc contains an exact piece, since the only possible triple continuum is $346$, which contains no short pair here.

The endpoint assertion follows by the local [literal endpoint argument, §§2–3](double-arc-literal-endpoints.md); we give the details to specify the hypotheses. At an exact interior piece close to an end, both short radial collars are singleton-support by the two connected center components and opposite signs. Use a short transverse radial segment between the two pure sides as one edge of a polar rectangle extending past that end; its three other sides miss the common component. If the edge $ij$ is not on a cycle at the end, choose the rectangle in a neighborhood where it is on no cycle, by closedness. Use shrinking [mesh charts](every-hue-robust-cycle.md) and compatible edge paths. On the transverse segment use only the two labels and simple paths, fixing genuine ends in the two collars; one may perturb the segment ends within the collars if necessary. The signed net $ij$ count along it is one up to orientation. Group the closed triangles carrying an $ij$ step by connected components. Each group has net zero $ij$ count on its boundary, by off-cycle cancellation. Some group therefore meets both the transverse segment and the remaining boundary. A Hausdorff limit lies in $F_i\cap F_j$, meeting the segment at its unique common point and the remaining boundary. This contradicts the choice of rectangle.

Now let $\delta\in(0,\pi)$ be the angle between $d,f$. On the circle of unoriented axes, the regular $D$ set is a single interval of length $\delta$: its ends are the normals to $d,f$. On the two opposite lifts of this interval, generically one slot of each antipodal pair is $25$ and the other contains $4$ and omits $2,5$.

There cannot be any $25$ seam endpoint $h=p+u$ in these lifts. Otherwise it is a cycle-through-$25$ site, and the regular $D$ rule excludes $1,3$ there. In $H[2456]$ the only such cycle is the square $24,25,46,56$, so this is the whole graph. Its row test in the [verifier](verify-131067-terminal-types.js) has 32 ordered rows, every slot containing exactly one of $1,3$. Thus $S(h,1)\subset F_1\cup F_3$, impossible by §1 and a nondegenerate subarc of the $13$ slot about $p$. A point of that subarc can be chosen at distance strictly between zero and two from $h$.

A lift containing an exact $25$ slot must consequently lie in the same closed circular $25$ seam throughout: otherwise the component would end inside that lift. At least one lift contains such a slot. We have proved
$$
                               \delta\le\kappa.
$$

## 4. Both crossing radii are exceptional

Use $p=0,\ q=(r,0)$, $0<r<1$, and put
$$
                   \theta=\arccos(r/2)\in(\kappa,\pi/2),\qquad
                   \lambda=\pi/2-\theta\in(0,\kappa/2).
$$
The two intersections of $S(p,1),S(q,1)$ have bearings $\pm\theta$ at $p$. If $d=u(\beta)$, choose $\beta$ with
$$
                                  |\beta|\le\lambda .
$$
To see why this is necessary, for $|t|<\theta$ the point $p+u(t)$ is strictly inside the disk about $q$; $p-u(t)$ is outside. If $u(t)\cdot d<0$, then $p+u(t)$ strictly straddles $K_{12}$ using $q$ and a small secant in direction near $d$. Its antipode does also, with reversed signs. This would exclude both $1,2$ at both antipodes throughout a small angular interval, contrary to the short slots. Hence $u(t)\cdot d\ge0$ throughout, as asserted.

Suppose the upper intersection $z=p+u(\theta)$ is regular at $p$. Then $d\cdot u(\theta)>0$.

* In type $D$, adjacent to $z$ on the outside of the disk about $p$ all $1,2,3$ are prohibited. But every slot about $q$ contains one of these, and its circle crosses transversely.
* In type $E$, $2,5$ are absent near $z$. Hence on the inside side of the crossing the $q$-slots must be $14$: all other slots contain $3$, and of the two possible short-slot families only $14$ avoids $2,5$. On the outside side these $14$ slots are impossible. Thus $z$ is an endpoint of a $14$ seam about $q$ and is a cycle-through-$14$ site by §3. Here the dense generic slots give the full closed $14$ arc up to the crossing, and arbitrarily close generic slots on the other side miss $1$. As $2,5$ are absent, the cycle must also use $13$ and join $3$ to $4$ through $34$ or $36,46$.

  The tangent axis of $S(z,1)$ at $p$ has one ray in the interior of the $5$ cone at $p$. Along this side sufficiently close to $p$, slots of the circle about $z$ are contained in $56$: the limiting-ray table excludes $1,2,3$ and $4$ is missing at $p$. For any such slot $X$, **each** neighbor $Y$ must contain $2$. Indeed the common links for $13,14$ are $24,26,45$ and $23,26,35$. If $2$ is omitted, $Y$ must contain $4,3$ respectively. The remaining required edge $34$ or $36$ has all common-link pairs meeting $12$, so $Y$ would contain $1$ as well. No slot contains $134$.

  Passing to limits, both equilateral apices on $pz$ support $2$. Yet the nearer-to-horizontal bearing $\theta-\kappa$ at $p$ is regular $E$. In fact $\theta-\beta\in(\kappa/2,3\kappa/2)$ by the angle bounds and regularity. Thus $\theta-\kappa$ differs from the direction of $d$ by strictly less than $\kappa/2$, and from that of $f$ by strictly less than $3\kappa/2=\pi/2$ by §3. This prohibits $2$ at that apex, a contradiction.

Reflection treats the lower intersection. Thus both radii at $p$ are exceptional. The argument is symmetric at $q$, using its own canonical names.

## 5. The two exceptional radii are incompatible

The two intersection axes are distinct, so one is normal to $d$, the other to $f$. Reflect so the lower intersection is normal to $d$. Then $d=u(\lambda)$. Necessarily $f=u(-\lambda)$: the other choice on its axis differs from $d$ by $\pi-2\lambda>\kappa$, contrary to §3.

Consider bearings $t$ just below $-\theta$. Then $u(t)\cdot d<0,\ u(t)\cdot f>0$, so the axis is type $D$. Its short slot is $25$. It must be at $p+u(t)$, not at its antipode. Indeed the antipode is strictly farther than one from $q$ and strictly nearer than one to some small $K_{12}$ secant at $p$; it cannot have $2$. Consequently $p+u(t)$ has $2,5$ on generic bearings and lies strictly outside the disk about $q$.

But at the lower intersection the radius from $q$ is either normal to its own $f_q$ or normal to its own $d_q$. In the first case its projection on $d_q$ is strictly positive, by the inward angle bound at $q$; the nearby exterior cannot contain $2$, using $K_{12}$. In the second its projection on $f_q$ is strictly positive by the same two-normal description just proved, in coordinates facing $p$. The nearby exterior cannot contain $5$, using the connected secants defining $f_q$, of hue $5$ in either labeling. Both cases contradict the preceding paragraph. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
