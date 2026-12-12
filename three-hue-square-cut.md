# A square and a cut improve the common three-color continuum bound

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Use disjoint unit-avoiding genuine opens $O_i$ of dense union in a six-color sample and $F_i=\overline{O_i}$. Every **connected subset** of three distinct common supports has diameter at most
$$
                                  \sqrt3-1 .
$$
The distinction from [the crescent bound](three-hue-crescent-diameter.md) matters: for this improvement the connecting set must be shared by the three hues. It is independent of the list of allowed palettes. As with the crescent result, dense opening gives necessary conditions on representatives of hypothetical ordinary six-colorings, not on arbitrary enlarged closures of the initial sample.

## 1. A three-colored region with a possible pinch

Suppose such a connected set $C$ contains two points $A=(-t,0),B=(t,0)$ with
$$
                  \frac{\sqrt3-1}{2}<t<0.4 .
$$
Coordinates may be chosen by a rigid motion. The upper bound is available by the crescent result, or by choosing an intermediate distance by connectedness. Write $o=0$. Define
$$
           D=\{x:\ \exists u,v\in C,\quad |x-u|<1<|x-v|\}.
$$
This open set admits a dense-open proper three-coloring, because the omitted three genuine hues cannot be unit from their respective closed supports and distances on $C$ are connected. All $c\in C$ satisfy $|c|\le\sqrt{1-t^2}<1$ by the two diameter bounds from $A,B$. Hence each ray from $o$ meets $D$ in an open interval, possibly empty: it is the set of radii strictly between the infimum and supremum of positive exit radii for the disks $B(c,1)$.

Use degrees for angles. On the bearing $\theta$, the exit radii for $A,B$ alone are
$$
       e(\theta)\pm t\cos\theta,\qquad
       e(\theta)=\sqrt{1-t^2\sin^2\theta}.
$$
Consequently only the two vertical bearings could fail to meet $D$. At least one of the points $(0,\pm\sqrt{1-t^2})$ is not unit from some $c\in C$, because the intersection of the two corresponding unit circles is just $\{A,B\}$. Choose coordinates so this holds in the south. Cut by deleting the north ray from $D$, and denote the resulting open set by $D'$.

## 2. Two radial sweeps

For $0\le s\le1$ use
$$
              r_s(\theta)=e(\theta)+0.30s\cos^2\theta+\eta(\theta),
$$
where $\eta$ is one arbitrarily small smooth signed bump supported within ten degrees of the south bearing and nonzero there. Take it positive when the chosen $c$ is strictly nearer than one to the south point, negative when farther. Then, for sufficiently small support and size, every displayed point other than the north one lies in $D'$, for all $s$. Indeed away from the bump and the vertical rays the radius is strictly between the two exit radii since $t>0.30$. In the bump, the chosen $c$ retains its strict sign. In the positive case at least one of the two endpoint disks is exited strictly, since the radius exceeds the lower exit radius; in the negative case it lies strictly inside at least one endpoint disk since the radius is below the upper one. These assertions hold at the south bearing too.

The cut region $D'$ is simply connected, by interpolating along its interval fibers to the continuous section $r_0$ over the cut angular interval. Its whole area is active: each site has a unit neighbor in $D'$, since at least one of $(1,0),(-1,0)$ is strictly farther than one and both belong to $D'$. Thus [the moving-edge period test](moving-edge-periods.md) gives an odd integer $q$ constant on each path component of the directed unit-edge space of $D'$, with
$$
                       3\left|\sum q\right|\le \ell
$$
on every closed walk of $\ell$ steps. In particular there are no spatial periods on this cut region.

For each $s$ consider the **full** polar curve $r_s$, provisionally including the north point, whether admissible or not. Write $T_s(\theta)$ for the next bearing in $(\theta,\theta+180^\circ)$ giving a unit chord. We need the following elementary properties:
* The bearing exists uniquely, varies continuously, and $T_s$ is a strictly increasing lift of a circle homeomorphism.
* For every $\theta$, $T_s(\theta)$ decreases strictly with $s$.
* Uniformly in $\theta$, $T_0(\theta)-\theta>60^\circ$ whereas $T_1(\theta)-\theta<60^\circ$.

Here are the checks. Take the bump small enough that the radii lie in $(0.915,1.301)$ and the absolute angular derivatives, taken **per radian**, are below $0.40$; before the bump they are at most $0.30+0.16/(2\sqrt{0.84})$. A unit chord has bearing difference $\delta$ in $(40^\circ,70^\circ)$: at the low end check the four corners of the radius square for the maximum of $r^2+u^2-2ru\cos40^\circ<1$, and at the high end use $4(0.915)^2\sin^235^\circ>1$. For half the squared distance at a root, the derivative in the final angle is strictly positive and in the initial angle strictly negative: the main terms have magnitude $ru\sin\delta>0.915^2\sin40^\circ>0.53$, and each radial error has magnitude below $0.40$ since the corresponding radial projection of the unit chord is at most one. This proves uniqueness, existence and monotonicity in the initial angle. The radial partial derivatives $r-u\cos\delta$ and $u-r\cos\delta$ at a root are both positive since $1+0.915^2>1.301^2$. At least one endpoint has nonzero cosine, so the chord distance increases strictly with $s$ at its unit root and $T_s$ decreases strictly.

Before adding the bump, at $s=0$ a $60^\circ$ chord has length below one, as both radii are at most one and not both equal to one; each radial derivative is positive in this range. At $s=1$, the two radii have sum at least
$$
           2(0.916)+(0.084+0.30)\cdot\tfrac12>2 ,
$$
using $e(\theta)\ge 1-0.084\sin^2\theta$ and $\cos^2\theta+\cos^2(\theta+60^\circ)\ge1/2$. A $60^\circ$ chord has length at least half that sum. These strict comparisons persist under a sufficiently small bump by compactness. This proves all the stated properties.

## 3. A square versus a longer walk

On the directed family $\theta\mapsto T_s(\theta)$, omit edges with an endpoint at the cut bearing. There are two connected parameter families: chords crossing the cut in the positive bearing interval, and those not crossing it. Indeed the two deleted points in each parameter circle are north and its unique preimage by $T_s$, varying continuously without collision. Their two complementary open intervals vary continuously over $0\le s\le1$. Thus the edge integers are constant on each family, say $q'$ on crossings and $q$ otherwise; the integers could coincide.

The counterclockwise square with vertices $(\pm1/2,\pm1/2)$ has one edge of type $q'$ and three of type $q$. To justify membership by continued motion, move each side separately away from the origin, keeping unit length and its perpendicular bisector on the same cardinal axis. Its endpoints move from $(1/2,\pm1/2)$ to $(u,\pm1/2)$ for the right side, or to the corresponding rotations, with $1/2\le u\le\sqrt3/2$. They remain strictly between the two exit radii: for the right or left side the two squared distances are $(u\pm t)^2+1/4$; for top or bottom they are $u^2+(1/2\pm t)^2$. Both pairs straddle one since $t>(\sqrt3-1)/2$ and $t<0.4$. The two radii meet the $s=0$ curve simultaneously by reflection symmetry away from the bump: they start below $e$ and end above it, their bearings at least $30^\circ$ from the nearest vertical direction. No endpoint meets the north ray. Therefore
$$
                         3|3q+q'|\le4 .
$$
The sum inside the absolute value is even, so $q'=-3q$.

For a sufficiently large integer $w>0$, put $\ell=6w+1$. The uniform advances in §2 imply that for **every** initial bearing $\theta$,
$$
             T_0^\ell(\theta)>\theta+360w,\qquad
             T_1^\ell(\theta)<\theta+360w .
$$
By continuity choose an intermediate $s$ with equality in the lifted return. The initial bearing may be chosen so that no iterate occurs at north. Indeed each iterate increases strictly with initial bearing and decreases strictly with $s$. For a fixed start at north there is at most one parameter with that specified return; any returning orbit hitting north must use this same parameter and start among its finitely many orbit points modulo a turn. Avoid those starts.

We have a legitimate closed walk with $w$ crossings and $\ell-w$ noncrossings. Its inequality becomes
$$
                   3|q|(\ell-4w)\le\ell ,
$$
impossible since $q$ is odd and $\ell=6w+1$. This proves the bound, including for a continuum lying on a single unit circle: the potentially missing north point was never needed.
