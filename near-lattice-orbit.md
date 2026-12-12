# A near lattice period makes a connected monochromatic orbit too sparse

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

**Theorem.** Let $\Lambda$ be a full-rank lattice in the Euclidean plane of covolume $\delta$, and let $X$ be a nonempty connected set. Suppose $X+\Lambda$ contains no two points at distance one. If $\Lambda$ has a nonzero vector of length less than one, then
$$
                        |\overline X| < \delta/6 .
$$
Here bars over $X$ mean closure, and the outside bars denote area. In particular the upper area density of this orbit, even counting closures, is strictly below $1/6$. We do not assume convexity, regularity of the boundary, disjointness of translates, or even measurability of $X$.

**Consequence for tilings.** Consider a locally finite face-to-face tiling of the plane by compact Jordan disks with finite simple boundaries of edges and junctions, valences at least three and single-face intersections. Suppose its tile interiors are monochromatic in a unit-distance coloring with at most six hues. Suppose each nonempty hue consists, at the level of tile interiors, of a **single orbit under a common lattice** $\Lambda$. Then this is impossible.

Indeed for any $u\in\Lambda$, all distances between $X$ and $X+u$ lie on the same side of one as $|u|$, by connectedness of $X\times X$. No lattice vector can have length one. If the shortest nonzero lattice vector is longer than one, each tile has diameter at most one and distinct tiles of the same hue have distance at least one, on taking closures. This is ruled out by [the separated tiling theorem](pentavalent-stitches-independent.md) and its prerequisites. If it is shorter than one, the theorem above gives $\sum_i|\overline{X_i}| < \delta$ for the at most six representatives. Yet the lattice translates of the closures cover the plane, so integrating their indicators on a fundamental parallelogram gives $\sum_i|\overline{X_i}|\ge\delta$. No assumption of zero area boundary is needed. The same short-period argument by itself rules out a cover by at most six orbit closures with a short period for each orbit, even for different lattices and without a tiling.

We prove the area bound without using any tiling theorem.

## 1. Coordinates and slices

Write $r\in(0,1)$ for the shortest nonzero lattice length. Choose coordinates and a lattice basis
$$
                    (r,0),\quad (d,b),\qquad |d|\le r/2,\quad b>0.
$$
The shortest vector is primitive, so it extends to a basis, whose second vector can be adjusted by the first. Thus $\delta=rb$ and $b\ge\sqrt3\,r/2$.

The connected difference set $X-X$ contains zero. For $u\in\Lambda$ and $z\in X-X$, the quantity $|u+z|$ is therefore always below one for $|u|<1$, and always above one for $|u|>1$. Call these two kinds of shifts near and far. For $K=\overline X$ the same statements hold weakly with $z\in K-K$. In particular $K$ is compact of diameter at most one.

Let $Y$ be the height of $K$, and translate vertically so its projection is $[-Y/2,Y/2]$. This is a full interval by connectedness. Let $w(y)$ be the length between the extreme horizontal coordinates of $K$ on the line at height $y$. Put
$$
                 W(h)=\tfrac12(w(h/2)+w(-h/2)),\qquad 0\le h\le Y.
$$
These widths are measurable by compactness, and
$$
                   |K|\le\int_0^Y W(h)\,dh.
$$
The horizontal differences of the two slices have span $2W(h)$, even for disconnected slices. The same is true interchanging the slices.

Let $m\ge0$ be the largest row index $j$ such that the lattice row at height $jb$ contains a near shift. Row $m+1$ is entirely far. For any vertical difference in $[-Y,Y]$ choose points realizing it, and then a shift in row $m+1$ making the horizontal difference at most $r/2$ in absolute value. The distance must be at least one, hence, with $c=\sqrt{1-r^2/4}$,
$$
                         Y\le (m+1)b-c.                    \tag{1}
$$
Indeed that whole interval, shifted by $(m+1)b$, must avoid $(-c,c)$ and has positive midpoint.

## 2. A nonzero row contains a near shift

Suppose $m\ge1$, and write $l=mb\in(0,1)$ and $R(s)=\sqrt{1-s^2}$ for $-1\le s\le1$. The near shifts in row $m$ have horizontal coordinates
$$
                        a,\ a+r,\ldots,a+(N-1)r
$$
for some $N\ge1$. The two immediately beyond this string are far. The presence of a near shift gives $Y\le1-l$.

Compare the slices at vertical difference $+h$ against both extreme near shifts. The same interval of horizontal differences, in the sense of its extreme points, must fit after either shift into $[-R(l+h),R(l+h)]$. Thus
$$
                       2W(h)\le 2R(l+h)-(N-1)r.
$$
At vertical difference $-h$ use instead the two adjacent far shifts. The left one stays to the left of the open forbidden interval $(-R(l-h),R(l-h))$, and the right one to the right. To justify the signs, on $X-X$ the shifted vertical coordinate always lies strictly between $-1$ and $1$ by comparison with a near shift in that same row. Each far shift therefore has nonzero horizontal coordinate throughout this connected difference set, with its sign at zero. Pass to closures. Consequently
$$
                       2W(h)\le (N+1)r-2R(l-h).
$$
Averaging and using concavity of $R$ gives
$$
 W(h)\le \frac r2-\frac{R(l-h)-R(l+h)}2
       \le\frac r2-\frac{lh}{R(l)} .
$$
For the last inequality use $R(l-h)-R(l+h)=4lh/(R(l-h)+R(l+h))$.

Put $t=Y/b,\ \alpha=bl/(rR(l))$. Integrating,
$$
             \frac{|K|}{rb}\le\frac12(t-\alpha t^2).       \tag{2}
$$
We show $t-\alpha t^2<1/3$. This is immediate for $t\le1/3$. From (1) and $r/b\le2/\sqrt3$ we have
$$
  b^{-2}\le(m+1-t)^2+1/3,\qquad
  \alpha\ge \frac{\sqrt3\,m}{2\sqrt{(m+1-t)^2+1/3-m^2}} .
$$
If $t\ge1$, then $\alpha\ge3m/2$, already impossible in (2). For $1/3\le t\le1$, use $(m+1-t)/m\le2-t$ to obtain
$$
                     \alpha\ge\frac{\sqrt3}{2\sqrt{(2-t)^2-2/3}} .
$$
It suffices, after squaring nonnegative quantities, to show
$$
 P(t)=81t^4-4(3t-1)^2(3t^2-12t+10)>0.
$$
With $z=11t-6\in[-7/3,5]$ we have exactly
$$
       11^4 P(t)=1880+432z+z^2(14100+4896z-27z^2).
$$
The linear part is at least $872$. The quadratic inside parentheses is concave and positive at both endpoints. This proves the strict bound in (2).

## 3. All near shifts lie on the horizontal row

Now $m=0$, so (1) gives $b\ge Y+c$. Put $n=\lfloor1/r\rfloor\ge1$, with $nr<1<(n+1)r$. The shifts $\pm(nr,0)$ are near; the next two are far. As in §2 the near shifts give $Y<1$, and the far shifts retain their signs. Thus
$$
 W(h)\le\min\{(n+1)r-R(h),\,R(h)-nr\}.
$$
We will use the stronger bound
$$
                   W(h)\le\min\{(n+1)r-1,\,1-nr-h^2/2\}.      \tag{3}
$$
Indeed the first quantity bounds the width of **each slice separately**, by applying the far shifts at height difference zero. The second follows from the near shifts and $R(h)\le1-h^2/2$.

Define
$$
              D=n+1-1/r-1/6,\qquad E=1/r-n-1/6.
$$
Then $D+E=2/3$. We seek $|K|/r-Y/6<c/6$, which implies the result since $b\ge Y+c$. If either $D$ or $E$ is nonpositive, (3) suffices. Otherwise write $u_+=\max(0,u)$. Integration gives
$$
 \frac{|K|}r-\frac Y6
 \le\int_0^\infty \bigl(\min\{D,E-h^2/(2r)\}\bigr)_+\,dh
 =\frac{2\sqrt{2r}}3\, g(E),
 \qquad
 g(E)=E^{3/2}-(2E-2/3)_+^{3/2}.
$$
We check $4\sqrt{2r}\,g(E)<c$.

* If $r\le21/32$, the maximum of $g$ on $[0,2/3]$ occurs at $8/21$, by differentiation. Thus
$$
       (4\sqrt{2r}\,g(E))^2\le(256/189)r\le8/9
            <1-(21/64)^2\le c^2 .
$$
* If $21/32\le r\le2/3$, then $E\le5/14$, so
$$
 g(E)\le g(5/14)=(5/14)^{3/2}-(1/21)^{3/2}
   <\frac{257}{1260}<\frac1{\sqrt{24}} .
$$
Here one can bound $\sqrt{5/14}<3/5$ and $\sqrt{1/21}>13/60$. Hence $(4\sqrt{2r}\,g(E))^2<8/9\le c^2$.
* If $r\ge2/3$, then $0<E\le1/3$ and $r<6/7$. The quantity $4\sqrt{2r}\,E^{3/2}$ is at most $4\sqrt2(1-7r/6)^{3/2}/r$, decreasing on this range, with value $8/9$ at $2/3$. But $c>\sqrt{40}/7>8/9$.

This completes the second case and the theorem.
