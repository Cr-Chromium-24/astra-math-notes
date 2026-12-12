# Two oppositely placed crescents: three separate component connections

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

**Theorem.** Let $O_1,\ldots,O_6$ be disjoint open subsets of the plane with dense union, each avoiding distance one. Write $F_i=\overline{O_i}$. Suppose $A,B$ lie in the **same connected component of each of three distinct** $F_i$. Then
$$
                              |A-B|\le\sqrt3-1.
$$
The three components need not coincide, and their intersection need not be connected. This improves the [one-crescent estimate](three-hue-crescent-diameter.md) and does not require a single shared continuum. The conclusion applies to dense-open representatives; it does not impose such a bound on arbitrary enlarged supports.

We use only constant integer charges for moving edges in two simply connected regions, not a common annular layer. All terminating decimals below denote exact rationals.

## 1. The two regions and their edge charges

Suppose otherwise. Write $A=(-b,0)$, $B=(b,0)$, $d=2b$. By the one-crescent estimate,
$$
                    .366<(\sqrt3-1)/2<b<.4.
$$
Let
$$
       U=\{(x,y): (|x|-b)^2+y^2<1<(|x|+b)^2+y^2\}.
$$
On $U$ the three indicated hues are impossible at genuine points: the distances to a connected subset of the respective closed support containing $A,B$ strictly straddle one. Thus $U$ has a dense-open proper three-coloring and also an ordinary one by finite common translations and compactness.

Write $R$ for its right component and $L=\sigma R$, where $\sigma(x,y)=(-x,y)$. In polar coordinates about $A$, $R$ is
$$
  1<r<1+d,\qquad |\theta|<\psi(r)
   =\arccos\frac{r^2+d^2-1}{2rd}.
$$
In particular both components are simply connected. Every point of $R$ has a unit neighbor there: its norm exceeds $1-b>b$, so at least one of $(0,\pm\sqrt{1-b^2})$ is strictly farther than one. Both points are in the closure of $R$. Apply connectedness; likewise for $L$. The [moving-edge period test](moving-edge-periods.md) therefore gives odd antisymmetric integer charges, constant along continuous motions of directed unit segments in $U$, and on every closed walk
$$
                              3|\textstyle\sum q|\le\ell                \tag{1}
$$
where $\ell$ is the number of edges. Indeed the active region is all of $U$, so every spatial period vanishes.

All unit segments in $R$ directed by **increasing angle about $A$** have a single charge $a$. To see this, for radii $r,s$ the required positive angle
$$
           \delta=\arccos\frac{r^2+s^2-1}{2rs}
$$
is nondegenerate since $|r-s|<d<1$ and $r+s>1$. The possible initial angles form an open interval, nonempty just when $\delta<\psi(r)+\psi(s)$. Both half-widths are below $90^\circ$, so this inequality says precisely that the two extremal points, at angles $-\psi(r),\psi(s)$, are more than one apart. These points lie on the unit circle about $B$, at angles $-\gamma(r),\gamma(s)$ about $B$, where
$$
            \gamma(r)=\arccos\frac{r^2-d^2-1}{2d}\in(0,120^\circ).
$$
Thus the condition is $\gamma(r)+\gamma(s)>60^\circ$, since the sum is below $240^\circ$. This is preserved on decreasing either radius toward one. The domain of admissible radius pairs is path connected (move any two pairs to their componentwise minima), and the open angle intervals have continuously varying midpoints. This proves the assertion.

Equivalently these are the edges in $R$ going **upwards**. Along a continuous motion of an edge in $R$ the sign of the vertical displacement cannot change: on a horizontal line the allowed positive $x$ form an interval with endpoints $|\sqrt{1-y^2}-b|$, $\sqrt{1-y^2}+b$, of length at most $2b<1$. The upward right side of the unit square centered at zero has positive angular increment, and reversal handles the opposite family. Define $a'$ for upward edges of $L$ by reflection of this geometric description; there is no assumed symmetry of the colors.

Let $c_+,c_-$ be the charges of the two horizontal edges of the square, directed right-to-left, respectively at heights $+.5,-.5$. Indeed the square vertices lie in $U$ by $b>(\sqrt3-1)/2$.

## 2. A ten-step reflection rules out equal upward charges

Take the following five-step walk from $P$ to $P'=\sigma P$:
$$
       P=(.07,-.94),\quad Q=(1.03,-.66),\quad H=(1.31,.30),
       \quad S=H+(-12/13,5/13),\quad T,\quad P'.
$$
To define $T=(u,-v)$, put $(X,Y)=S-P'$ and let
$$
              T=\frac{S+P'}2+
            \sqrt{\frac1{X^2+Y^2}-\frac14}\,(Y,-X).
$$
This gives $.675<u<.676,\ .272<v<.273$ by substitution and squaring. Both final edges are unit, as are the preceding steps with increments $(.96,.28),(.28,.96),(-12/13,5/13)$. The first five sites lie in $R$, and $P'$ in $L$, by direct substitution in §1. For example the tight upper comparisons at $P,H$ are bounded by $.33^2+.94^2<1$, $.944^2+.30^2<1$; at $S$ one uses $.386<x_S<.387,\ .684<y_S<.685$.

We check that the last edge has charge $c_-$, and its reflected reverse has the same charge. Move from a horizontal edge at height $-.65$ to $T\to P'$. For $0\le z\le1$ put
$$
 f=\tfrac12\sqrt{1-(.94-v)^2z^2},\qquad g=(u-.07)z/2.
$$
Use the two endpoints
$$
     (f+g,-.65+(.65-v)z),\qquad (-f+g,-.65-.29z).
$$
They are unit apart. The positive abscissa magnitudes $f+g,f-g$ are concave, hence at least $.5+.175z,\ .5-.43z$ respectively by the endpoints, and at most $.803,.5$. The two inner squared distances are therefore at most $.437^2+.65^2$ and $.33^2+.94^2$, respectively, both below one. For the outer squared distances the lower bounds are
$$
         (.866+.175z)^2+(.65-.378z)^2>1,\qquad
         (.866-.43z)^2+(.65+.29z)^2>1
$$
by minimizing the quadratics. Thus the motion stays in $U$. The horizontal edge at height $-.65$ translates up to the square's bottom edge, with both endpoints staying in $U$. Reflecting and reversing the whole motion gives the second assertion.

Append the reflected walk in the same parameter order to close up. The three upward and one downward steps in each half, and cancellation of $c_-$ against $-c_-$, give
$$
                        3|2a+2a'|\le10 .
$$
Since $a+a'$ is even, necessarily $a'=-a$.

## 3. The square and a seven-step walk

Counterclockwise traversal of the square gives $3|a-a'+c_+-c_-|\le4$. The expression inside the absolute value is even, so
$$
                              c_+-c_-=-2a.
$$
Finally take the counterclockwise walk with the following seven vertices, closing at the first:
$$
 (.25,.9),\quad (-.75,.9),\quad(-.75-\sqrt{.19},0),\quad
 (-.75,-.9),\quad (.25,-.9),\quad
 (.25+\sqrt{.84},-.5),\quad (.25+\sqrt{.84},.5).
$$
Every step has length one. All sites are in $U$, using $.435<\sqrt{.19}<.436$ and $.916<\sqrt{.84}<.917$. Its two horizontal edges have charges $c_+$ and $-c_-$: translate their midpoints horizontally to the vertical axis, then move vertically to the corresponding square edge. On the horizontal moves the endpoint abscissa magnitudes range in $[.25,.75]$ at absolute height .9, and on the vertical moves they equal .5 at absolute heights from .5 to .9, so the defining strict inequalities hold throughout. The charge sum is
$$
                      3a-2a'+c_+-c_-=3a .
$$
But (1) would imply $9|a|\le7$ for an odd integer $a$. This contradiction proves the theorem.

The walks detect inconsistency for the **open family** of edges. Their isolated vertices and chords alone are not claimed to form a graph requiring four colors.
