# A single two-shadow probe rules out low primary words B2415 and B2450

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In fine coordinates use $Q(a,b)=a^2+ab+b^2$ so a physical unit displacement has $Q=4$. Every closed native hexagon is a translate of $\max(|a|,|b|,|a+b|)\le1$. Use the central transverse stock phases
$
 A:(0,0),\qquad B:(1+\epsilon,0),\qquad C:(\alpha,1),\qquad
 \alpha=(1+\epsilon)/2,\quad t=1-\alpha.
$
Native translations are $(2i,2j)$ and primary words list hues by $2(i\bmod2)+(j\bmod2)$. All hues come from the same six. No restrictions are placed on an individual C tile's hue or the pointwise selector beyond the available offers and properness.

**Theorem.** If $0<\epsilon\le\sqrt5-2$, neither primary word $B=2415$ nor $B=2450$ can accompany $A=0123$ in a proper ordinary or weak selector. The two cases are equivalent under a fixed isometry and renaming. This is a pair of further exact no-go cases for this stock geometry, bringing the tally of normalized union-five/six primary words excluded throughout the low interval to 21 of 26.

## 1. A strict two-offer point and its two exact blockers

For $B=2415$, the [arbitrary-C cap-shadow rule table](detuned-hex-low-non-aligned-primary-shadows.md) gives C domains $045,03,4,1235$. In particular **the actual $C_{1,0}$ tile is hue 4**. No other C labels are needed. Its strict C-only hole is the actual open $T_++(2,0)$ with closure vertices $(3,1),(3+\epsilon,1),(3,1+\epsilon)$, where $T_+$ is the upper primary hole from the central transverse geometry.

Let
$
 a_*=\frac{13-2\sqrt{22}}5,\qquad z=\left(a_*+\frac{\epsilon}{2},\frac95\right).
$
The elementary bounds $469/100<\sqrt{22}<47/10$ yield $.72<a_*<.724$. At this height the primary row is $j=1$ with local ordinate $-1/5$. For $A_{0,1}$, the local abscissa is $a_*+\epsilon/2\in(.72,.849)$; for $B_{0,1}$ it is $a_*-1-\epsilon/2\in(-.405,-.276)$. Both local vectors are strictly inside their hexes, and other closed A/B offers are excluded. The neighboring C centers have ordinate 1, with local ordinate $4/5$, and the C gap is the open interval $(\alpha+1/5,\alpha+1)$ in $a$. Our probe is strictly in this gap because $a_* > .7$. Thus the only offers are $A_{0,1}=1$ and $B_{0,1}=4$.

For the hue-4 blocker, put $d=3-a_*=(2+2\sqrt{22})/5$. Directly $Q(d,-4/5)=4$. The first two closure vertices of the indicated $T_++(2,0)$ have displacements from $z$
$
                (d-\epsilon/2,-4/5),\quad(d+\epsilon/2,-4/5).
$
The squared norm strictly increases in the horizontal variable on this positive range, since its derivative there is $2x-4/5>0$. These values are strictly near and far, respectively, for every $\epsilon>0$ in the low range. Approximate both vertices by strict interior points and interpolate in the open C-only triangle. This yields an actual unit neighbor of hue 4.

For the hue-1 blocker, use the B-only cap $P_B+(-2,4)$ of $B_{-1,2}=1$, where $P_B=(2\alpha,0)-P$ and $P=\{-t<a<\epsilon,\ \epsilon<a+b<\alpha\}$. Two of its closure vertices are $(-1,4)$ and $(-t,3)$. The squared norm from $z$ to $(-1,4)$ is greater than
$
                       Q(1.72,-2.2)=4.0144>4 ;
$
its positive first-coordinate magnitude is $1+a_*+\epsilon/2>1.72$ and the squared norm strictly increases there. The displacement $z-(-t,3)=(a_*+.5,-1.2)$ has opposite signs and both magnitudes less than 2, so its squared norm is strictly less than 4. The same interior interpolation in this B-only convex cap gives an actual unit neighbor of hue 1. Thus both offers at $z$ are forbidden. The geometry above is strict for the whole asserted interval, even at $\sqrt5-2$; the shrinking C-only hole and its straddle are not asserted at $\epsilon=0$.

## 2. Reflection and scope

The half-turn $J(a,b)=(2\alpha-a,-b)$ exchanges A/B with old primary indices negated, and maps the C tiling to itself. After exchanging $A=0123,B=2415$, the old-to-new normalization $2\mapsto0,\ 4\mapsto1,\ 1\mapsto2,\ 5\mapsto3,\ 0\mapsto4,\ 3\mapsto5$ gives new $A=0123,B=4205$. A common index translation by $e=(1,0)$, re-normalizing A by parity-xor-$e$, and exchanging names 4 and 5 gives $B=2450$. This transformation does not restrict actual C-tile assignments. Hence the proof also excludes B2450.

Both unit neighbors in §1 are strictly within the actual singleton shapes. The earlier inference fixing $C_{1,0}$ also uses finite strict witnesses, so all needed choices fit a finite strict contradiction. A generic sufficiently small common rigid motion of this witness meets every weak offer and unit-edge condition by reanchoring. The obstruction is likewise stable locally in both stock translations at each fixed positive phase by those finite strict memberships. No conclusion about selectors in the five remaining word classes or unrestricted plane coloring follows.
