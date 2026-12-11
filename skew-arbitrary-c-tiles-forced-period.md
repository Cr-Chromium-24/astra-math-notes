# The skew gates force period-four C labels, even when every C tile may choose its own hue

AI-assisted research note, independently checked; not peer reviewed.

The fixed-row skew-stock result can be strengthened to **arbitrary, potentially nonperiodic assignments of one hue per tile of layer C**. Fix layers A/B and their hue rows. Allow each C tile to have an independent one of the same six hues. Allow a selector to vary arbitrarily pointwise among the hues the tiles offer. On the explicit open phase neighborhood below no such proper selector exists, either ordinary or weak measurable. This is a scoped stock-cover theorem; it does not assert a general plane obstruction.

We work with physical points represented by $(a+b e^{i\pi/3})/2$, $Q(a,b)=a^2+ab+b^2$, and unit threshold $Q=4$. The open shape is $\max(|a|,|b|,|a+b|)<1$. A's centers and hue row are $(2i,2j),0123$; B's are $(1+2i,2j),2345$. Index parities are $(0,0),(0,1),(1,0),(1,1)$. Layer C centers are $(c+2i,1+d+2j)$, with

$
\max(|c-1/2|,\ |d|,\ |c+d-1/2|)<1/4000 .
$

There is no C hue row prescribed. Write $H_{ij}$ for the arbitrary hue assigned to its $(i,j)$ tile. Repeated hues and native C's own improper unit pairs are allowed. The argument forces $H$ to have the specific parity row $1045$, which is already impossible by [the phase-rhombus theorem](skew-hex-phase-rhombus-no-selector.md). No parity-word enumeration or finite-period assumption is used.

## 1. Two rational paths and a crossed-rail condition

The geometric unary regions used below consist of A's nominal

$
U=\{-1/2<a<0,\quad 0<a+b<1/2\}
$

relative to each A center, shrunk about $(-1/4,1/2)$ by factor $999/1000$; for B use its negative relative to each B center. Each closed shrunken region is strictly inside a geometric singleton region for all allowed C phases. Indeed its distances to the two bounding $a$ and $a+b$ lines are at least $1/4000$ in their corresponding coordinates, and $1/2000\le b\le1-1/2000$. C's upper-right candidate still fails the sum test, the upper-left still fails the abscissa test, and other rows fail the ordinate test. B's statement is the half-turn of the geometric A statement at the inverted phase. The named A or B hue itself is always the sole offer, independent of the assignment $H$.

Using the exact rational unit parametrization

$
D(t)=\left(2-\frac{2(t+2)}{1+t+t^2},\,-\frac{2t(t+2)}{1+t+t^2}\right),
$

take $q=(15,-13)/14$, $f=q+D(-1933/10000)$, $g=q+D(161/500)$, and $k=g+D(-227/1000)$. The table gives all actual native tile IDs (a dash means none), not merely types up to period. Each displayed shadow hue is forbidden by both a strictly near and a strictly far point of the corresponding shrunken unary region, hence by an actual unit neighbor in that region. These bounds and the exact units $qf,qg,gk$ are replayed with integers:
  
| site | A tile and hue | B tile and hue | C tile | shadow hues needed |
|---|---|---|---|---|
| $q$ | – | $(0,0):2$ | $(0,-1)$ | $2,5$ |
| $f$ | $(-1,0):2$ | $(-1,0):4$ | – | $2$ |
| $g$ | $(0,-1):1$ | $(-1,-1):5$ | – | none |
| $k$ | $(-1,-1):3$ | – | $(-1,-1)$ | $3,4$ |

The strict test at $q$ and its actual unit edge to $f$ force

$
H_{0,-1}\in\{0,1,3\}.
$

Indeed shade hue 2 out of its B/C list, shade 5 out, and $f=4$ from its own shade. This implication is a finite test and holds for any assignment $H$.

The crossed rails similarly forbid $H_{1,j}=h_{j+1}$ where $h_j=2+(j\bmod2)$. Here $j$ ranges over all integers. At $j=0$ use $x=(1.750,.870)$, whose only offers are $h_0=2$ and C's actual tile $(1,0)$. The segment $a=1.501,\ 2.900\le b\le2.990$ is strictly A3-only: its C candidate at $(2+c,3+d)$ fails the sum test throughout. The segment $a=1.499,\ -.998\le b\le-.950$ is strictly B2-only: C at $(c,-1+d)$ fails its sum test throughout. Both segments are strict in the allowed phase neighborhood. At the two ends of the upper segment, squared $Q$-distances from $x$ give numerators $3677431,4028521$ in units $10^{-6}$; at the ends of the lower segment, $4021293,3832221$. Both straddle 4. Therefore $x$ cannot offer just $\{h_0,h_1\}$. Translating the same sites vertically by $(0,2j)$ produces the analogous actual tiles and hues $h_j,h_{j+1}$, and proves the crossed-rail claim. This operation does not require C hues to transform predictably.

## 2. Propagation through the actual tile indices

The geometry and hue rules of A,B permit transporting any condition by $(4m,4n)$, and by $(0,2)$ together with the fixed global hue permutation $\pi=(01)(23)(45)$. The half-turn $J(a,b)=(3,2)-(a,b)$ exchanges A and B with global hue permutation $\sigma=(05)(14)(23)$; it sends C index $(i,j)$ to $(1-i,-j)$ at new phase $(1-c,-d)$, still within the same quantified neighborhood. We transport **necessary statements valid for every assignment $H$**, not any presumed invariance of $H$ itself.

The condition from $q,f$ at C index $(0,-1)$, transported under these maps, gives the index-dependent allowed sets:

$
\begin{array}{c|cc}
& j\ \text{even} & j\ \text{odd}\\\hline
i\ \text{even}&\{0,1,2\}&\{0,1,3\}\\
i\ \text{odd}&\{3,4,5\}&\{2,4,5\}.
\end{array}
$

The crossed-rail condition, translated by $(4m,0)$, removes 3 at all odd-even and 2 at all odd-odd indices. The reflected condition removes 2 at all even-even and 3 at all even-odd indices. Thus every even-column C tile uses only 0 or 1, and every odd-column C tile uses only 4 or 5.

Now site $k$ sees the actual odd-odd tile $(-1,-1)$, and it must use its hue 5: 3 and 4 are both forbidden, and the C label is restricted to $\{4,5\}$. Hence $H_{-1,-1}=5$. Because $gk$ is an exact unit edge and $g$'s raw list is $\{1,5\}$, $g=1$. The edge $qg$ then forbids 1 at $q$, whose C assignment is restricted to $\{0,1\}$ and whose only non-C hue 2 is already forbidden. Hence $H_{0,-1}=0$. Translations by all $(4m,4n)$ impose these same respective choices in the two entire odd-ordinate parity classes, and translation by $(0,2)$ with $\pi$ forces the two even-ordinate classes to 1 and 4. This is precisely the original $1045$ word, now proved obligatory for arbitrary $H$.

The original-row phase-rhombus result applies because this neighborhood lies inside $0<c<1,\ 0<c+d<1$. This completes the ordinary contradiction.

## 3. Exact finite and weak scope

The companion [exact replay](verify_skew_arbitrary_C_tiles.js) checks the fixed unit norms, all **actual** tile indices, required shadow signs on the shrunken polygons, the phase margin of every displayed site, and the crossed-rail signed squared distances. The analytic reflection and translation steps are the only propagation needed.

Even though the necessity statement is given for all tiles, every particular forced tile label follows from finitely many strict local unit motifs. The original $1045$ contradiction has a finite strict point certificate; select those finitely many C tiles appearing in that certificate and use their forcing motifs to ensure their labels. This gives a finite strict certificate for arbitrary $H$. Equivalently each raw list recurs under a small common translation of that finite framework, so weak measurable selection also cannot escape: every fixed unit-direction same-hue event is null by local $L^1$ translation continuity, and a finite union of such exceptions cannot cover the positive-area translation disk. Seam choices do not affect this proof.
