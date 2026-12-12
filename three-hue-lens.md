# An inner-lens rotation bound on common three-hue continua

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Let $O_1,\ldots,O_6$ be disjoint open unit-avoiding subsets of the plane with dense union and $F_i=\overline{O_i}$. The following necessary condition is independent of which triangle palettes are allowed. As with the other dense-opening consequences, the condition applies to the resulting representatives, not to arbitrary enlargements of the original color closures.

**Theorem.** Every connected subset $C$ of three distinct common supports $F_i\cap F_j\cap F_k$ has diameter at most
$$
                     2t_0=0.6301192196\ldots,
$$
where $0.315<t_0<0.316$ is the unique root there of
$$
 \sqrt{1-t^2}+\sqrt{1-(t+1/2)^2}
        =\sqrt3\,t+\sqrt{1-(t-1/2)^2}.
$$
The left side strictly decreases, the right strictly increases, and the stated endpoint signs follow by squaring or elementary bounds. The need for a **shared** connected subset is significant: the [two-crescent bound](two-crescent-diameter.md) requires weaker hypotheses.

## 1. A possible missing bearing

Assume the contrary. Connectedness and the intermediate value property give two points $A=(-t,0), B=(t,0)$ of $C$ after rigid motion, with $t_0<t<0.316$. Put
$$
         D=\{x:\ \exists a,b\in C,\quad |x-a|<1<|x-b|\}.
$$
This is open. No site of any of the three indicated genuine hues can lie in $D$: by connectedness each such site there would be unit from its own closed support, impossible by a small translation. Thus $D$ has a proper dense-open three-coloring by the remaining hues.

Each connected component of $F_i$ has diameter at most one, as proved in the [crescent argument](three-hue-crescent-diameter.md). Consequently $|c|\le\sqrt{1-t^2}<1$ for all $c\in C$, by adding the two squared distance bounds from $A,B$. Along each ray with origin zero, $D$ is the interval between the infimum and supremum of exit radii from the unit disks centered at $c\in C$. The two endpoint exits alone are
$$
 e(\theta)\pm t\cos\theta,\qquad e(\theta)=\sqrt{1-t^2\sin^2\theta}.
$$
Only the two vertical rays might therefore miss $D$. Of the points $(0,\pm\sqrt{1-t^2})$, at least one is not unit from some $c\in C$: the intersection of the two corresponding unit circles is just $\{A,B\}$. Arrange this to hold in the south and remove the north ray from $D$, obtaining $D'$.

## 2. The radial sweeps and two edge integers

For $-1<s\le1$ use the following family of closed polar curves, provisionally including the north point:
$$
 r_s(\theta)=e(\theta)+\eta(\theta)+
 \begin{cases}
   st|\cos\theta| & (-1<s\le0),\\
   0.30s\cos^2\theta & (0\le s\le1).
 \end{cases}
$$
Here $\eta$ is a smooth bump, supported in an arbitrarily small neighborhood of south and nonzero at south. Take it nonnegative if the selected $c$ is strictly nearer than one to the south point, nonpositive if farther. For sufficiently small support and size all points other than north lie in $D'$. Away from the bump and the vertical rays, they lie strictly between the two endpoint exits. Near south, the chosen $c$ keeps its strict comparison uniformly in $s$, while a positive bump leaves the radius above the smaller endpoint exit, and a negative bump leaves it below the larger. At south itself the nonzero bump supplies the strict endpoint comparison.

The cut region $D'$ is simply connected by interpolating along interval fibers to the section $r_0$ on the cut angular interval. Every point is active, since $(\pm1,0)$ belong to $D'$, at least one is strictly farther than one from the point, and $D'$ is connected. By the [moving-edge period test](moving-edge-periods.md), in this simply connected setting there is an odd integer constant on each path component of the directed unit edges, with
$$
                    3\left|\sum q\right|\le \ell                    \tag{1}
$$
on every closed walk of $\ell$ steps. Only the dense-open necessity argument is needed.

Let $T_s(\theta)$ be the next bearing in $(\theta,\theta+180^\circ)$ at which the chord from $\theta$ has length one. It is a continuous strictly increasing lift of a circle homeomorphism, decreasing strictly in $s$ at each fixed start. We give details, also valid on the limiting inner curve $s=-1,\eta=0$.

* On the inner sweep $s\le0$, radii lie in $(0.68,1.001)$ and absolute derivatives per radian are below $0.32$ with a sufficiently small bump. Indeed without the bump the two derivative terms have opposite signs in each quadrant, of magnitudes at most $t^2/(2\sqrt{1-t^2})$ and $t$; the inner radius is at least $1-t$. On the outer sweep the corresponding bounds are $(0.94,1.301)$ and $0.40$.
* The bearing difference $\delta$ of a unit chord lies in $(55^\circ,100^\circ)$ on the inner sweep and $(40^\circ,70^\circ)$ on the outer. At each lower endpoint check the four corners of the corresponding radius square for a maximum squared distance $r^2+u^2-2ru\cos\delta<1$; at each upper endpoint use $2\sqrt{ru}\sin(\delta/2)>1$. Hence a unit root exists. For half the squared chord length the derivative in the final angle at such a root is positive and in the initial angle negative: the main terms have magnitude $ru\sin\delta$, greater than $0.37$ and $0.56$, respectively, while each radial error is bounded by the relevant derivative bound since the radial projection of the unit chord is at most one. These signs hold also for both one-sided derivatives at a corner. Thus there is exactly one root, it is continuous, and it increases strictly in the initial angle.
* At a unit root both radial partial derivatives are positive, since $1+r_{\min}^2>r_{\max}^2$ on each sweep. At least one endpoint has nonzero cosine. Thus the chord length at a unit root increases strictly with $s$, giving strict decrease of $T_s$.
* At $s=0$, $60^\circ$ chords have length below one before the bump: the two radii are at most one and not both one, with positive radial derivatives of distance in this range. At $s=1$ their radii sum to at least $2(0.94)+0.30/2>2$, using $\cos^2\theta+\cos^2(\theta+60^\circ)\ge1/2$; the chord length is at least half this sum. These strict comparisons persist under a sufficiently small bump. Thus the advances at $s=0$ are uniformly above $60^\circ$ and below $70^\circ$, and at $s=1$ uniformly below $60^\circ$.

Among these directed positive chords, excluding edges with an endpoint at north, the crossing and noncrossing families are separately path connected: in each parameter circle the two removed points are north and its unique preimage under $T_s$, varying continuously without collision. Denote their odd integers by $q'$ and $q$, respectively. Consequently a returning orbit with $\ell$ steps winding $w>0$ times, avoiding north, gives
$$
                 3|q\ell-(q-q')w|\le\ell.                            \tag{2}
$$

## 3. A nine-step test on the limiting lens

The limiting curve $r=e-t|\cos\theta|$ is precisely the boundary of the intersection of the two closed unit disks about $A,B$. For its increasing unit-chord lift $T$ we claim
$$
                       T^9(\theta)>\theta+720^\circ                 \tag{3}
$$
at **every** bearing. We first reduce this to a single corner and then calculate there.

Use increasing arclength on the lens, extended periodically as a real coordinate. Its right and left arcs have parametrizations $A+(\cos a,\sin a)$ and its negative, respectively, with $-\beta\le a\le\beta$, $\beta=\arccos t$. On one arc the arclength coordinate differs from $a$ in radians only by an additive constant. Until $a=\beta-60^\circ$ the chord advances exactly $60^\circ$ on that same arc. Thereafter it goes to the opposite arc's parameter $b$, increasing from $-\beta$ to $-\beta+60^\circ$ by monotonicity.

This crossing map $b(a)$ is concave. Indeed put $u=(a+b)/2,\ v=(a-b)/2,\ c=2t$, so $|u|\le30^\circ$ and $0<v<90^\circ$. The chord equation $|e^{ia}+e^{ib}-c|=1$ gives
$$
       2\cos v=f(u):=c\cos u+\sqrt{1-c^2\sin^2u}.
$$
For $0.63<c<0.632$, direct differentiation in radians yields $f\le1.632,\ |f'|<0.53,\ -f''>0.74$. For the last bound use
$$
  -f''=c\cos u+
       \frac{c^2\cos(2u)}{\sqrt{1-c^2\sin^2u}}+
       \frac{c^4\sin^2u\cos^2u}{(1-c^2\sin^2u)^{3/2}} .
$$
Consequently $|v'|<1$ and $v''>0$, since $-f''(4-f^2)-f(f')^2>0$. Hence $d^2b/da^2=-2v''/(1+v')^3<0$.

In arclength the increasing lift is thus piecewise concave, with breaks only when either endpoint is a corner. Its ninth iterate is concave on each closed interval between successive preimages of corners under powers $0,\ldots,9$, by composition of increasing concave functions and continuity. Subtracting the initial arclength preserves concavity, so the minimum advance occurs at such a preimage. To prove strict advance beyond two turns at any such preimage it suffices to check it at the corner itself: applying the corresponding power is strictly increasing, commutes with the ninth iterate and respects full turns. The two corners are equivalent by central symmetry. Comparison with a whole number of turns is independent of the choice of increasing coordinate.

Write $h=\sqrt{1-t^2}$, $l=\sqrt{1-(t+1/2)^2}$. Start at $P_0=(0,h)$; take $P_1,P_2$ by successive $60^\circ$ rotations about $B$. Put $P_4=(1/2,l)$, and obtain $P_3$ by rotating $P_4$ through $-60^\circ$ about $A$. Complete the list by taking $P_{9-j}$ to be the reflection of $P_j$ across the vertical axis for $0\le j\le4$. All points lie on the lens: the first two rotations stay on the left arc as $2\beta>120^\circ$, and the other rotation stays on the right arc. In order after north the first four points are in quadrants II, III, IV, I; reflection gives the same quadrant order again before the return to north. Thus this list makes two turns in positive advances of less than $180^\circ$. Chords are unit except for $P_2P_3$ and its mirror, whose squared lengths are
$$
       |P_2-P_3|^2=(h+l-\sqrt3\,t)^2+(t-1/2)^2<1
$$
by the defining equation and $t>t_0$. The unique next unit chord therefore advances at least to each listed successor, strictly farther at the two short chords. Strict monotonicity gives (3) at north and hence everywhere.

## 4. Incompatible walks

By compactness and continuity, for some fixed $s_* > -1$ sufficiently close to $-1$ and a sufficiently small nonzero bump as above, $T_{s_*}^9$ advances uniformly more than $720^\circ$. For large $j$, take $\ell=9j-1,\ w=2j$. Iterating the uniform excess $j$ times and deleting one step, of advance below $100^\circ$, gives $T_{s_*}^{\ell}(\theta)>\theta+360^\circ w$ for all starts. At $s=0$ the inequality reverses since each advance is below $70^\circ$. In the outer sweep take $\ell=6j+1,\ w=j$ for large $j$: at $s=0$ the advances exceed $60^\circ$, and at $s=1$ they are uniformly below $60^\circ$, again giving opposite strict inequalities.

In both cases continuity gives an intermediate parameter with exact lifted return. A start avoiding north throughout can be used: the return at north itself determines at most one parameter by strict monotonicity in $s$; any returning orbit hitting north must use that parameter and start among its finitely many orbit points modulo one turn. Avoid those starts.

After changing both signs if necessary assume $q\ge1$. For the outer walk, $\ell/w>6$, so (2) gives $q-q'>6q-2$, hence $q-q'\ge6q$ by evenness. For the inner walk $\ell/w<9/2$, so (2) gives $q-q'<(9q+3)/2\le6q$, a contradiction. This proves the theorem without assuming that every ray of the uncut straddling region was nonempty.
