# A matching nine-cell coloring for the lens obstruction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $C_t=[-t,t]\times\{0\}$, $t>0$, with endpoints $A_t,B_t$. Let
$$
 \begin{split}
 D_t&=\{x:\ \exists a,b\in C_t,\quad |x-a|<1<|x-b|\},\\
 H_t&=\overline B(0,1+t)\ \setminus\
                       \big(B(A_t,1)\cap B(B_t,1)\big).
 \end{split}
$$
Here $B$ denotes an open disk. Thus $D_t\subset H_t$ by convexity of the distance function on the segment. Let $t_0=0.3150596098\ldots$ be the algebraic constant of the [inner-lens rotation theorem](three-hue-lens.md).

**Theorem.** The full unit-distance graphs on $D_t$ and on $H_t$ both have chromatic number three for $0<t\le t_0$, and both require at least four colors for $t>t_0$.

In particular the diameter bound $2t_0$ on a connected common three-hue locus cannot be improved just by requiring three-colorability of the strict straddling region. This sharpness statement concerns an auxiliary graph, not realizability as a locus in a six-color plane.

## 1. Reduction to the endpoint

For every $t>0$, all unit vectors of bearings in $[-60^\circ,60^\circ]$ lie in $D_t$: moving a small distance either way from zero on $C_t$ gives both strict signs. Every site of the subarc $[0^\circ,60^\circ]$ has a unit neighbor in this region, by subtracting $60^\circ$ from its bearing. Since the region is open, sites reachable by even-length unit walks form a relative neighborhood of each such site. Indeed take two nonparallel admissible outward unit steps $a,b$ from a site and follow $a,-a,b,-b$. Rotating the two reverse steps independently and slightly keeps all vertices in the region and sweeps out a neighborhood of the initial point by the inverse function theorem. Thus the even-walk classes are relatively open on the connected subarc, hence there is just one there. Its endpoints are also unit apart, giving an odd closed walk. Two colors are impossible.

For $t>t_0$, take a subsegment $C_s$ with $t_0<s<\min(t,0.316)$. The argument of the inner-lens theorem directly rules out a dense-open proper three-coloring of $D_s$: the only facts about $C_s$ used after the reduction are connectedness, the endpoint distance bounds, and this coloring assumption. An ordinary three-coloring of $D_t$ would give one on $D_s$, hence the moving-edge period test used there, a contradiction.

It remains to color $H_{t_0}$. This suffices by monotonicity: the intersection of the two open disks shrinks with increasing $t$, since the larger squared endpoint distance at $(x,y)$ is $(|x|+t)^2+y^2$.

## 2. Nine cells with exact inner contacts

Set $t=t_0$, $h=\sqrt{1-t^2}$, $l=\sqrt{1-(t+1/2)^2}$, $k=\sqrt3/2$, and $\sigma(x,y)=(-x,y)$. Put
$$
 N=(0,h),\quad A=(t/2-kh,h/2-kt),\quad
 B=(3t/2-kh,-h/2-kt),\quad
 C=(1/4-t/2+kl,l/2-k(t+1/2)),\quad E=(1/2,l).
$$
In cyclic order write
$$
 (p_0,\ldots,p_8)=(\sigma A,E,N,\sigma E,A,\sigma C,B,\sigma B,C).
$$
These are exactly the nine lens points in the corner calculation of [§3 of the lens theorem](three-hue-lens.md), now at equality. They lie on the closed lens and satisfy $|p_{i+2}-p_i|=1$ for every $i$ modulo nine. The sequence of unit chords there visits indices $2,4,6,8,1,3,5,7,0,2$.

Use the following table, all entries divided by 1000. Only the first column of pairs is approximate; $u_i,v_i$ are **exact**.
 
| $i$ | $\widehat p_i$ | $u_i$ | $v_i$ |
|---|---|---|---|
|0| (664,202) | (1300,229) | (1217,702) |
|1| (500,579) | (848,1011) | (480,1320) |
|2| (0,949) | (0,1320) | (-480,1320) |
|3| (-500,579) | (-848,1011) | (-1217,702) |
|4| (-664,202) | (-1300,229) | (-1383,-244) |
|5| (-594,-416) | (-1143,-660) | (-903,-1076) |
|6| (-349,-747) | (-451,-1240) | (0,-1405) |
|7| (349,-747) | (451,-1240) | (903,-1076) |
|8| (594,-416) | (1143,-660) | (1383,-244) |

Let $V_i=\{p_i,p_{i+1},u_i,v_i,u_{i+1}\}$ and $K_i=\operatorname{conv} V_i$. The following three elementary checks will give the coloring.

1. The outer chain $u_0,v_0,u_1,v_1,\ldots,u_8,v_8,u_0$ winds once about every point of the disk of radius $1.316$. For each successive pair $a,b$, direct integer substitution gives $\det(a,b)>1.319|a-b|$, tested by positivity and squaring. The bearing advances are therefore positive below $180^\circ$; the quadrant order shows exactly one turn. Each supporting line avoids the smaller disk, so the winding there is unchanged from the origin.
2. Every $K_i$ has diameter below one.
3. For $d_i=p_{i+2}-p_i$, the following strict half-plane comparisons hold:
$$
 \begin{split}
   d_i\cdot(x-p_i)&<0&& (x\in V_{i-1}\setminus\{p_i\}),\\
   d_i\cdot(y-p_{i+2})&>0&& (y\in V_{i+2}\setminus\{p_{i+2}\}).
 \end{split}
$$
For transparent arithmetic in checks 2 and 3, temporarily replace $p$ by $\widehat p$ everywhere. In each row, the ten squared pair distances of its five vertices are below $0.987^2$. For the eight signed comparisons at each index the negative ones are below $-0.055$, the positive ones above $0.055$, all by integer substitution. Returning to exact $p$ moves each vertex less than $0.001$, by $0.31505<t_0<0.31507$ and the displayed formulas. Hence each distance changes by at most $0.002$, and each dot product by less than $0.005$ since the exact $d_i$ has norm one and the approximate other vector has norm below one. The diameter check extends to the convex hull, and each strict half-plane comparison to that hull except its unique contact vertex.

## 3. Coverage and coloring

For $x$ in the disk of radius $1.316$ outside the **closed** lens, the winding of the inner chain through $p_i$ is zero by convexity. Subtract it from the outer winding: the difference is the sum of windings of the nine loops
$$
                 u_i,v_i,u_{i+1},p_{i+1},p_i,u_i
$$
since the joining edges cancel. A point outside every $K_i$ has zero winding for every such loop, impossible. The union of the $K_i$ is closed, so coverage extends by limits to the lens boundary inside this disk. In particular it covers $H_{t_0}$.

Assign a point of $H_{t_0}$ to any containing $K_i$, with the rule that $p_i$ itself is assigned to $K_i$. Use color $i\bmod 3$. Within a cell the diameter is below one. Two different cells of equal color are, in one of the two orders, $K_{i-1},K_{i+2}$. By check 3 the projection of their point difference along the unit vector $d_i$ is at least one, strictly greater unless the points are $p_i,p_{i+2}$. The former is never assigned to $K_{i-1}$. This proves the required coloring, including the critical boundary.
