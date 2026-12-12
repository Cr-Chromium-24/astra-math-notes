# Repeated colors in a short lifted cycle, and a full-disk barrier

Work in the proper dense-open setting of [component-lifted circulation](component-lifted-circulation.md). The first lemma does not require local finiteness. A component always means a connected component of a *closed* support $F_i$. We use nonstraddling: distances from any fixed $x\in F_i$ to a connected subset of $F_i$ cannot take values both strictly below and strictly above one, by approximation of $x$ by genuine points and genuine-to-closed noncontact. In particular each component has diameter at most one.

## 1. Near or far is a property of a whole component pair

**Lemma.** For components $C,C'$ of the same hue either all cross distances are at most one, or all are at least one.

Suppose both strict signs occur. In $C$ the two sets of points having respectively a strictly nearer and a strictly farther witness in $C'$ are disjoint by nonstraddling, relatively open, and nonempty. Thus some $x_0\in C$ is unit from every point of $C'$. Likewise some $y_0\in C'$ is unit from every point of $C$. Put $y_0=0,x_0=(1,0)$ and $e(t)=(\cos t,\sin t)$. Write
$$
      x=e(s)\in C,\qquad y=e(0)-e(t)\in C'.
$$
The diameter bounds give $|s|,|t|\le\pi/3$. Now
$$
 |x-y|^2-1=8\sin(s/2)\sin(t/2)\cos((s-t)/2).
$$
The final factor is positive. Fixing a nonzero available $s$ shows that all available $t$ have one weak sign, and the reverse gives the same conclusion separately for $s$. Both strict distance signs cannot occur.

In particular, **all same-hue components with a nondegenerate common-contact continuum each with a fixed component $D$** have union of diameter at most one. For two such components choose points on their two contact continua in $D$. Some cross distance is strictly below one, since it is always at most one and two nondegenerate continua cannot be mutually at exact distance one (intersect two distinct unit circles).

## 2. Seven and eight vertices

Use the disk theorem at radius one, assuming its local finiteness hypothesis. Take the auxiliary $s>1$ with the same finite lifted sum, and a directed simple cycle of nonzero angular sum as in that proof. For every edge choose a contact direction on $S(h,s)$. On each component connect its incoming and outgoing contact directions by the short arc. Its length is at most
$\alpha=2\arcsin(1/(2s))<\pi/3$.
This walk has the same winding as the midpoint walk: the two midpoint directions on any edge and the common contact direction are all within a single arc of length at most $\alpha$, and each component's two contacts and midpoint lie in its own such arc.

**Claim.** If this cycle has seven or eight vertices, equal hues are separated by at least three steps in both cyclic senses. There are at least four distinct hues, not necessarily seven.

Neighboring labels are different by definition. If there were a run $C,D,C'$ with the outer labels equal, the union $C\cup C'$ would have diameter at most one by §1 and the support-edge continuum assertion of the disk theorem. Its directions on the auxiliary circle therefore lie in one arc of length at most $\alpha$. In the contact walk replace the three successive arcs for $C,D,C'$ by the single short arc from the entering contact of $C$ to the exiting contact of $C'$. The two contacts of $D$ also lie on the union's short arc, so the replaced walk has exactly the same angular increment. This leaves at most six arcs of length strictly below $\pi/3$, impossible. Each hue therefore occurs at most twice on a seven- or eight-vertex cycle. For seven vertices the oriented increments all have the same strict sign, since any six of them have absolute sum less than $2\pi$ in total.

## 3. A proper six-coloring of a full, slightly larger disk with exactly seven rim components

Here and below angles are in degrees. This model is **local**. It meets the short-cycle restriction with repeats even on a disk containing the entire unit disk in its interior. It does not meet the extra *exterior* conclusion of the global theorem.

Use the disk of radius $1.0002$ centered at the origin. Color the core of radius $0.01$ by 6. In the two remaining rings give consecutive open sectors the following colors; at every boundary one can choose any incident color. For the closed-support convention take the closures of the color regions, with genuine interiors.

| radial range | consecutive angular breakpoints | colors in order |
|---|---|---|
| $0.01$ to $0.656$ | $0,32,130.5,229.5,328,360$ | $6,3,4,5,6$ |
| $0.656$ to $1.0002$ | $0,59.9,100,159.9,200.1,260,300.1,360$ | $1,3,2,4,1,5,2$ |

**Distance checks.** Within fixed angular ranges, maximize the squared distance $r^2+t^2-2rt\cos\theta$ at the largest angular difference up to $180^\circ$, and at endpoints of each radial interval by separate convexity.

* Each individual outer sector has width at most $59.9^\circ$. Its outer chord is below one since $\sin29.95^\circ<0.4993$; the other endpoint comparisons are below one as well. The two sectors of hue 1 have angular separation at least $100^\circ$, as do those of hue 2. Cross distances are at least $2(0.656)\sin50^\circ>1$.
* Each middle sector, joining the wraparound pieces of 6, has width at most $99^\circ$; its outer chord is at most $2(0.656)\sin49.5^\circ<1$. All distances from the 6 core to the middle 6 sector are at most $0.666$.
* For each of 3, 4, 5 the greatest angular difference between its middle and outer sectors is at most $70.6^\circ$, with cosine greater than $0.33$. At outer radius $1.0002$ the two endpoint comparisons are bounded above in squared distance by
$$
 (1.0002)^2+t^2-0.66(1.0002)t<1,\qquad t=0.01,\ 0.656.
$$
At outer sector's lower radius $0.656$ the comparisons are smaller.

The displayed bounds, including $\sin50^\circ>0.765$ and $\sin49.5^\circ<0.761$, follow for example by the half-angle identities with $\sin10^\circ,\sin9^\circ$, the mean value theorem at $30^\circ$, and $x-x^3/6\le\sin x\le x$ for the indicated small positive angles in radians. Thus even the closed regions give strict avoidance.

The genuine center has color 6. The unit circle sees the seven distinct labeled components in the outer row. The only interior cyclic sites are triple junctions at bearings $0,32,130.5,229.5,328$ on radius $0.656$ and $130.5,229.5$ on radius $0.01$. Every other interior chart has at most two labels. The finite signed sum around these seven junctions is exactly the simple seven-component rim cycle by ordinary edge cancellation. Each of its seven seams runs inward to a junction, bending along radius $0.656$ when needed. Repetition is not a mere bookkeeping artifact.

## 4. Extension fails already at one nearby point

Take $x=1.005\,e(160^\circ)$. The table gives, for every hue, a strictly near and a strictly far point in one connected genuine region. Pairs are (radius, bearing).

| hue | distance below one | distance above one |
|---|---|---|
|1| $(0.9,201)$ | $(0.9,250)$ |
|2| $(1,159)$ | $(1,100.05)$ |
|3| $(0.5,130)$ | $(0.5,40)$ |
|4| $(0.5,160)$ | $(0.011,229)$ |
|5| $(0.3,230)$ | $(0.3,310)$ |
|6| $(0.008,160)$ | the origin |

These follow by the same squared-distance formula. In particular $\cos59.95^\circ<0.501<1.005/2$ for the far hue-2 point, and $\cos69^\circ<0.4$ for the far hue-4 point. Every label is therefore excluded at $x$, with strict margins persisting on a neighborhood. The local coloring cannot be extended, even if all sector boundaries are reassigned.

This example separates three issues: component count is not color count, the short-cycle constraint survives a full disk filling, and requiring extension beyond the rim can supply genuinely stronger information. No universal extension obstruction for all short cycles is proved here.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
