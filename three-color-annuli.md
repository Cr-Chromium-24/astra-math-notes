# Every three-colorable open annulus admits an equal-sector coloring

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Here is a full-unit-edge counterpart to the [guard-shadow criterion](guard-graph-three-criterion.md). It distinguishes an obstruction of a projected guard link from one of a complete unit graph, as arises when three distinct colors have already been excluded on a region. Compare the radial colorings studied by Alm and Manske, [*On Radial Colorings of Annuli*](https://arxiv.org/abs/1305.5229), and the interval-distance setting of Chybowska-Sokół, Junosza-Szaniawski and Węsek, [*Coloring distance graphs on the plane*, §4](https://arxiv.org/pdf/2201.04499). Alm and Manske already determined ordinary three-colorability in their family of annuli centered at radius $1/2$ (see §2 of their paper); we do not claim that case as new. There is no radial, measurable or topological restriction on the input here.

## 1. Angular criterion

Let $0\le a<b<\infty$, $b>1/2$, and let $A$ be the annulus $a<|x|<b$. Either positive-radius bounding circle may optionally be included. Define
$$
 \mathcal T=\left\{\arccos{r^2+s^2-1\over2rs}:
       a<r,s<b,\quad |r-s|<1<r+s\right\}\subset(0,\pi).
$$
All angles here are in radians. Then the following are equivalent:

* The full unit-distance graph in $A$ has an ordinary proper three-coloring.
* There are integers $n\ge1,\ m\ge0$ such that throughout $\mathcal T$,
$$
                  m+\frac13\ \le\ \frac{n\theta}{2\pi}\
                                     \le\ m+\frac23 .                 \tag{1}
$$
* The $3n$ equal half-open angular sectors for some $n\ge1$, colored cyclically $0,1,2$, give a proper coloring.

The first condition may even be limited to the induced restriction to real-algebraic sites, for this annulus centered at zero. The interval $\mathcal T$ has positive length, so only finitely many $n$ can pass: $n(\sup\mathcal T-\inf\mathcal T)\le2\pi/3$.

Indeed the strict parameter domain is open, convex and nonempty. As a function of $s$ with $r$ fixed the cosine of the angle is not constant on any interval. Thus $\mathcal T$ is a nondegenerate interval. All unit edges of $A$, even radial or antipodal ones and those on the optional boundaries, have short bearing difference in its closure: interpolate the pair of radii towards an interior strict pair. Given (1), assign the floor of $3n\arg(x)/(2\pi)$ modulo three. The two floor values, orienting by the short positive bearing difference and lifting across the angular cut if necessary, differ by $3m+1$ or $3m+2$. This proves sufficiency, including the equality cases.

## 2. Necessity by a moving-edge lift

Discard optional boundaries. Apply [localized dense opening, §1](guard-graph-three-criterion.md) with the open unit-edge gate that both endpoints lie in the annulus. Restrict attention to the active radii
$$
                         J=(\max(a,1-b),b).
$$
These are precisely the radii in the open annulus having a noncollinear unit neighbor there, by the strict triangle inequalities. Around every active site a nonempty open interval of unit directions leads to active sites. On the open annulus of active radii use the three closed supports of the dense genuine opens, relative to this annulus.

The [three-label charts](guard-disk-02627.md) and [integer transport](guard-shadow-integer-lift.md) apply to **all** open-annulus unit edges. For clarity, each chart in the active annulus has a connected robust graph on its support by the planar detour construction. A continuum in two supports forces the remaining label at a linked neighboring slot: the sum of a small nontrivial continuum and a short unit arc has interior by the strict secant bracket, and genuine endpoints can be used while retaining both sites in the open annulus. A triple continuum is impossible by the same argument. This rules out a triangle of robust edges at a point because it would force triple support along an entire neighbor arc. The singleton and disjoint-edge tests for adjacent trees use only this open edge gate. In the two-path case, each tree would force an arc in two supports through the opposite site. If one arc has the form $x+u$, move its neighbor back by $-R_\delta u$ for small nonzero $\delta$. This forces the third label at genuine sites of a bilateral open tangent cone at $x$, contradicting the other arc there. Thus transport along small chart paths gives an integer height $K$ of genuine sites on the angular cover, with one-turn gain $3n$. The floor of the difference of the two lifted endpoint heights divided by three is invariant under continuous motions of directed unit edges with the indicated lifts. As in the cited transport proof, perturb at finitely many cuts to genuine pairs by common translations, retaining the open margins. No common apex or saturated hue is needed.

The positive noncollinear edge space, oriented by the short positive bearing difference, is connected: it is parametrized by the strict pair of radii and the initial bearing. Choose the two lifts with difference of bearing in $(0,\pi)$. Therefore for one integer $m$ all such genuine edges satisfy
$$
                         K(y)-K(x)\in\{3m+1,3m+2\}.
$$
If $\theta/(2\pi)=p/q$ is rational in the angular range, take the walk of $2q$ positive steps of this angle, alternating the two witness radii. It closes with winding $2p$. Translate it slightly as one finite configuration to make all vertices genuine, retaining the open margins and the winding of the short bearing increments. The height gain $6np$ lies between $2q(3m+1)$ and $2q(3m+2)$. Dividing and then using density of rational angles gives (1). In particular $n\ne0$, and reversing the sign of all heights if needed gives $n>0$ and $m\ge0$, replacing $m$ by $-1-m$ on reversal. This proves necessity.

## 3. The critical annulus around a unit rim

For $0<R<1$, the full unit graph on $1-R<|x|<1+R$ is three-colorable exactly for
$$
                    R\le R_0=1-\frac1{2\sin40^\circ}
                               \simeq0.2221380866.
$$
In fact at equality all unit bearing differences are between $40^\circ$ and $80^\circ$. For the upper bound, a difference at least $80^\circ$ gives squared distance
$$
               (r-s)^2+4rs\sin^2(\theta/2)\ge
               4(1-R_0)^2\sin^240^\circ=1,
$$
strict for a larger angle. For the lower bound at $\theta\le40^\circ$, maximize $r^2+s^2-2rs\cos40^\circ$ at the four corners of the radius square by separate convexity; all values are below one using $0.777<1-R_0<0.779,\ 1+R_0<1.223,\ \cos40^\circ>0.766$. Thus nine sectors work.

For $R>R_0$, $\mathcal T$ contains an angle strictly below $60^\circ$ and one strictly above $80^\circ$, just using equal radii. Then (1) implies $n>6m+2$ and $n<(9m+6)/2$, impossible for integers $m\ge0$. In particular up to $R=0.29$ above the threshold the answer is **four**, even though there is no unit equilateral triangle on the annulus, by the [twelve-sector and angle checks](guard-disk-graph-sharp.md). The threshold is smaller than $0.2701486\ldots$ for the marked links alone; restoring all unit edges matters.

In any hypothetical six-coloring of the plane this requires at least four colors in every such annulus above the threshold. For instance no region on which three fixed colors are all excluded can contain one of these annuli, even without any regularity assumption. No seven-color lower bound follows.
