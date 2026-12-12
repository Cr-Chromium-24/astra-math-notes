# No circular triple arc in the finally minimized 98047 representative

**Proof dependency.** This argument uses the [pure-collar theorem](98047-coincident-pure-collar.md), including its independent finite screen and the absence of punctured leaf-cycle accumulation at the center. The representative and closed supports $F_i=\overline{O_i}$, with $O_i=\operatorname{int}F_i$, are the same throughout.

**Theorem.** In this representative there is no nondegenerate arc of any unit circle in $F_{456}$. This does not, on its own, rule out a nonsmooth continuum there or eliminate the profile.

Suppose there is such an arc, centered at $q=0$. Restrict to a small open angular interval on which
$$
   u(t)=(\cos t,\sin t)\in F_{456}, \qquad
   r_\pm(t)=R^{\pm1}u(t)\in F_{12}, \qquad R=R_{\pi/3},
$$
with neighborhoods of these arcs using only the indicated lists and radial collars as follows:
$$
\begin{array}{c|c}
\text{side of }u(t)&\text{support restriction}\\\hline
\alpha & \text{genuine }6\\
\beta=-\alpha &45\text{ only, both genuine hues approaching each arc point}.
\end{array}
$$
Here positive means exterior, negative interior. Such an interval exists by [opposite-pin exclusion](98047-opposite-arc-exclusion.md) and the pure-collar theorem. At every interior parameter both genuine leaf partners in joint pins of approaching genuine guards must tend to zero; $0\in F_{345}$. The punctured disk $0<|z|<\delta$ has no $Z_4$ or $Z_5$, where $Z_h$ is the locus of simple robust cycles through $h$, hence no $Z_6$ either since the only robust neighbors of 6 are the two leaves.

Fix interior $t_0$, write $u_0=u(t_0)$, and decrease $\delta$ and the compactly contained angular interval about $t_0$ as needed (always keeping positive angular length). Nonstraddling against the triple arc gives a fixed $c>0$ with
$$
          |u_0\cdot z|\ge c|z|
       \quad (z\in F_4\cup F_5\cup F_6,\quad 0<|z|<\delta).
$$
For all small $z$ on a signed cone $\gamma u_0\cdot z\ge c|z|/2$, $\gamma=\alpha,\beta$, the translated $z+u(t)$ are in the collar on side $\gamma$; this follows from $2z\cdot u(t)+|z|^2$. In particular the $\alpha$ cone has no $F_6$ by genuine-to-closed noncontact.

## 1. Long arms and their swept sectors

We give the two elementary devices used below.

**Arm extraction.** Suppose $y_j\to0$ are nonzero points of $F_h$ in an open angular sector at zero, all sufficiently close nonzero $F_h$ points missing its two boundary rays. Suppose also that the $F_h$ components through $y_j$ reach beyond a fixed radius $\rho>0$. Then some nondegenerate compact connected $K\subset F_h$ joins zero to a nonzero point, with $K\setminus\{0\}$ in that sector and the whole set in an arbitrarily prescribed small closed disk about zero. Indeed choose the disk radius less than $\rho$ and within the radius of boundary-ray absence. In each compact component (diameter at most one), intersect with the closed truncated sector and take the component through $y_j$. Boundary bumping forces it to meet zero or the outer circular rim. Equivalently, if it missed both, by component/quasicomponent equality in compact spaces it would have a relatively clopen neighborhood in the intersection avoiding its boundary in the full component, contradicting connectedness of the latter. Meeting zero already suffices. Otherwise pass to a Hausdorff limit reaching both zero and the chosen rim. Closedness keeps the limit in $F_h$ and off the punctured boundary rays. The argument does not assume paths, distinct components or a priori local connectedness.

**Sweeping.** Let $p(t)$ be any one of $u(t),r_+(t),r_-(t)$. Suppose an arm $K$ as above is sufficiently small and $z+p(t)\in F_k$ for all $z\in K\setminus\{0\}$ and all $t$ on an open reference interval about $t_0$. Suppose $\sigma p(t)\cdot z\ge c'|z|$ there for some fixed $\sigma=\pm1,c'>0$. Then $F_k$ fills an open radial half-collar of $p(t)$ on side $\sigma$, making that collar genuine $k$. In fact take a fixed nonzero $z_*\in K$, with $|z_*|<c'$. At $x=(1+s)p(t)$ with small nonzero $s$ of sign $\sigma$, the values of $|x-z|^2-1$ at $0,z_*$ have opposite signs, uniformly for sufficiently small $s$. A zero occurs at a nonzero $z\in K$, so $x=z+p(t')$. Taking $K$ and $|s|$ small compared to the angular margin and restricting $t$ to a smaller interval ensures $t'$ is in the reference interval. Thus the indicated open collar is contained in $F_k$. We need only translated **closed** supports along the arm.

## 2. The two reflected arcs have pure opposite collars, in reverse orders

By [the two core rays in the circular analysis, §6](98047-circular-arc-shrinking-components.md), near zero a punctured sector spanning the directions
$$
                 \alpha R_{\pm\pi/6}u_0
$$
and a small enlargement on both sides excludes $F_4,F_5,F_6$. Recall the reason: the genuine guard collar reflected via the exact $12$ arcs supplies genuine 3 on rays at these angles, also with a small angular margin. The two rays together with zero are connected in $F_3$. Each nearby leaf or guard has a closed 3 unit witness. A limiting witness from a direction strictly between the enlarged rays must have one common weak projection sign on the two rays with at least one strict, hence that strict sign on the approaching direction. The actual witnesses then strictly straddle against zero and one of the two rays, impossible.

Thus any nonzero leaf point sufficiently near zero in the $\alpha$ cone lies in one of two separated wings. In coordinates writing the unit direction of $z$ as $\alpha R_\theta u_0$, these have
$$
                   \pi/6+\epsilon\le |\theta|\le \pi/2-\epsilon
$$
for some $\epsilon>0$, with opposite signs of $\theta$. Throughout each wing the projections on $r_+(t),r_-(t)$ are of **opposite** signs, uniformly bounded away from zero after division by $|z|$, for all $t$ in a small interval about $t_0$. The sign orders reverse between the wings.

For each $h=4,5$ there are genuine $h$ points $y_j\to0$ in these wings. Indeed choose genuine 6 roots $x_j\to u_0$ with simultaneous genuine leaf partners; the latter tend to zero by joint-pin uniqueness. The sign of
$$
                   |x_j|^2-1=2x_j\cdot y_j-|y_j|^2
$$
is $\alpha$, giving the $\alpha$ cone by the projection bound. The $y_j$'s cannot be zero since the roots are off the unit arc.

Each component through such $y_j$ has at least two distinct points of $Z_h$. For clarity this use of saturation is the same barrier argument as [the coincident case, §6](98047-circular-arc-shrinking-components.md) and needs **no** assumption that the component shrinks. Move $y_j$ slightly in its genuine ball within the same component to have genuine neighbors in all three core hues by joint-leaf minimization, retaining a genuine 6 unit neighbor by translation. If the component had at most one such cycle site, the [two-cycle contour argument](two-distinct-cycle-points.md) would yield a compact connected barrier in that very component intersected with one other support, enclosing the moved point. Every such barrier has diameter at most one. A unit circle through the enclosed point must hit it, since the bounded complementary region lies in the convex hull of the barrier and cannot contain a circle of diameter two. Genuine unit neighbors of each core and of 6 therefore exclude all these barrier hues by their own unit circles. For the other leaf the circle of the genuine 6 neighbor would instead hit $F_{45}$, impossible in the [actual guard shadow](98047-doubly-minimal-no-common-leaf-shadow.md).

Since the punctured disk has no such cycle sites, these components must reach outside it. Pass to a fixed wing for each leaf and apply arm extraction, choosing sector boundaries just outside the indicated angular bounds, within the uniform gaps. For every nonzero $z$ on the resulting arm of hue $h$, $z+u(t)$ is genuine 6. Hence
$$
   z+r_\pm(t)\in F_2\quad(h=4), \qquad
   z+r_\pm(t)\in F_1\quad(h=5)
$$
by the singleton roof rules with one endpoint genuine (approximate $z$ by genuine points). Sweeping gives a pure 2 half-collar at **each** reflected arc, in opposite sign order, and a pure 1 half-collar at each in opposite sign order as well. The two arms must be in different wings, since otherwise they supply incompatible genuine colors on the same side. Thus each reflected arc has both pure sides and their colors are reversed from one reflected arc to the other. In particular **equal nonzero radial signs give different genuine hues at the two arcs**.

## 3. The center supports no guard near zero

Suppose $F_6$ accumulates at zero. It can do so only on the $\beta$ cone. For any limiting direction $d$ from it, the projections of $d$ on $r_+(t),r_-(t)$ can never have the same strict sign on the interval of §2. Otherwise for sufficiently late $z\in F_6$ on the sequence, both $z+r_\pm(t)$ are genuine and have different hues 1 and 2. But $z+u(t)$ uses only $45$. Approximate $z$ by genuine 6 points, retaining these same open restrictions after translation. A true base $6,1$ requires the remaining leaf at the apex to be 5, while $6,2$ requires 4, impossible at the same point. Here a genuine base puts its apex in the closed union of its allowed hues by small common translations and density.

At $t_0$ neither projection can be zero: if one vanishes, the other is nonzero and a small change of $t$ makes the two signs agree. Consequently all such limiting directions have opposite signs, uniformly separated from zero by compactness. After shrinking the interval and radius, all $F_6$ points in the punctured disk are in two separated wings of the $\beta$ cone, with these fixed opposite projection signs on each wing and uniform margins. This uses exactly the same angular geometry as in §2 with $\beta$ replacing $\alpha$.

Choose genuine 6 approaching zero in a fixed such wing. Each corresponding component has at least two different through-6 cycle sites by [the two-cycle theorem](two-distinct-cycle-points.md) and guard saturation (one can move slightly inside the genuine ball to see all five other genuine hues). Again the components reach outside a fixed disk. Extract a sufficiently small arm in the wing. Now every nonzero $z$ on this arm has both $z+r_\pm(t)$ in the **same** fixed genuine hue, since the radial signs are opposite. The points $z+u(t)$ use only $45$. Approximating $z$ by genuine 6 as before forces $z+u(t)\in F_h$ for one fixed $h=5$ if the reflected hue is 1, $h=4$ if it is 2. Sweeping in the $\beta$ cone now gives a full genuine $h$ half-collar of the original arc on side $\beta$. This contradicts approach by both genuine leaves there. Thus $F_6$ is absent on a punctured neighborhood of zero, and also at zero by genuine approximation.

## 4. The opposite cone and a bilateral core

Neither leaf can accumulate at zero in the $\beta$ cone. Otherwise take genuine $h$ points $y_j\to0$ there. Since genuine $h$ approaches $u_0$ on side $\beta$, the [two-test confinement argument, §3](98047-coincident-pure-collar.md) makes their $F_h$ components shrink to zero without containing zero. Thus they have no $Z_h$ and miss $F_6$ entirely. But $y_j+u_0$ is genuine in the other leaf: this point uses only $45$ in its collar and cannot be in $F_h$. Moving $y_j$ slightly in the same genuine ball, retain this genuine partner by translation and arrange all three genuine core neighbors. The one-hue enclosing barrier from §2 is impossible: 6 is absent from the component, and each of the four remaining other hues is excluded by the circle of its genuine unit neighbor. This proves the claim.

Finally take two opposite narrow punctured sectors along $\pm u_0$ sufficiently near zero. On the $\alpha$ side they miss both leaves by §2, and on the $\beta$ side by the preceding paragraph. They miss 6 by §3. For every $z$ in either sector, $z+r_+(t_0),z+r_-(t_0)$ have the same strict radial sign relative to the unit circle, hence are genuine in different hues 1 and 2 by §2. These two witnesses exclude $z\in F_1\cup F_2$. Thus both opposite sectors are entirely genuine 3. Together with zero they form a connected subset of $F_3$. No $w\in F_3$ can be unit from zero: choose a direction inside one sector nonperpendicular to $w$ and small opposite displacements along it, giving a strict straddle. This contradicts the closed 3 witness required by leaf saturation at $0\in F_{45}$.

The proof is confined to the finally minimized representative. In particular, absence of an arc does not pass by enlarging supports. No implication from an arbitrary triple continuum to a regular $C^1$ arc is used or asserted here.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
