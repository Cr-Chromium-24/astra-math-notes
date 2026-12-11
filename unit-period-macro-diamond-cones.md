# A unit period forces small diamonds and vertical-interval cones

AI-assisted research note, independently checked; not peer reviewed.

Let $X,Y$ be disjoint open sets in the plane with dense union, each invariant under translation by the same unit vector $e$. Suppose no unit equilateral triangle lies wholly in either open set. Replacing each by its regular-open enlargement, $\mathop{\rm int}\overline X,\mathop{\rm int}\overline Y$, preserves every stated condition. Use these enlarged true opens below. Choose $e=(1,0)$, $h=\sqrt3/2$, and $\kappa=\pi/3$. Then:

1. Translation by either of the two unit equilateral apices $R_{\pm\kappa}e$ swaps the two opens exactly. In particular the labels also have the vertical period $2h$.
2. For $a=R_te-e$, $t\ne0\bmod 2\pi$, if $x,x+a$ belong to one macro, both small equilateral apices $x+R_{\pm\kappa}a$ belong to that same macro. This is an exact assertion on open sites, not a limiting parity assertion.
3. A vertical interval of either macro, $\{x_0\}\times(A,B)$, forces its entire open diamond

$
 \{(x,y):A+|x-x_0|/\sqrt3<y<B-|x-x_0|/\sqrt3\}
$

into that macro. Thus the radius of the largest pure vertical interval centered at $(x,y)$, taken zero off that macro, is globally $1/\sqrt3$-Lipschitz in $x$, and 1-Lipschitz in $y$. No shape, connectedness, or interface differentiability is assumed.

**Proof.** For disjoint dense-union opens the regular-open enlargements remain disjoint: otherwise in an open overlap both old opens would be dense, impossible. Each old open is dense in its enlargement, so any hypothetical monochromatic equilateral triangle in the enlargement would, by a common arbitrarily small translation, place all three sites in the old open (intersect finitely many open dense inverse-translation sets). The opens still have the common period. After enlargement, any open set disjoint from $X$ lies in $Y$: every point of that set is in $\overline Y$ by dense union, and the set is open.

Write $u_\pm=R_{\pm\kappa}e$. The unit triangle $(x,x+e,x+u_\pm)$ and $X+e=X$ imply $X+u_\pm$ is an open set disjoint from $X$, hence contained in $Y$; similarly $Y+u_\pm\subset X$. The inverse shifts also swap by the same argument, using $-e$. These inclusions are therefore equalities, and $2u_+-e=(0,2h)$ is a period. Next, for a same-macro pair $x,x+a$, the points $x,x+e+a$ share that macro since $e$ is a period, and have unit distance. The apex $x+R_{\pm\kappa}(e+a)=(x+R_{\pm\kappa}a)+u_\pm$ is forbidden in that macro. To obtain genuine membership of $x+R_{\pm\kappa}a$, first hold $a$ fixed and perturb $x$ in an open neighborhood preserving the two base marks; the whole neighborhood of the original unit apex lies outside the macro, so it is in the other regular open. Translate it back by $u_\pm$.

For the cone, fix a strict test site $z=(x,y)$ in the displayed diamond and write $d=|a|$, $\hat a=a/d$, $n=-J\hat a$ with $J=R_{\pi/2}$ and $t\downarrow0$ positive. Then $\hat a\to(0,1)$, $n\to(1,0)$; the two possible small apices of a pair with midpoint $p$ and base displacement $a$ are $p\pm hd\,n$. If $x=x_0$ there is nothing to show. Otherwise take $\omega=\operatorname{sgn}(x-x_0)$ and let $k$ be a nearest nonnegative integer to $|x-x_0|/(hd)$. Starting from the target $z$, undo $k$ layers of the chosen exact apex move: it suffices that the $k+1$ points

$
              z-\omega k h d\,n+(j-k/2)a,\qquad j=0,\ldots,k,
$

share the desired macro. Adjacent pairs in this initial row force all the midpoints shifted by $\omega hd\,n$ in the next row, and so on until the target. As $t\downarrow0$ the base row approaches the compact vertical segment at abscissa $x_0$ centered at height $y$ with half-length $|x-x_0|/(2h)$; strictness places it compactly in the original pure interval. Thus the base row is entirely in the true open for small $t$, and the target is forced exactly. Applying the cone to intervals centered at the same height on two different abscissae gives the horizontal Lipschitz assertion by taking suprema and both directions. Vertical Lipschitz continuity is the one-dimensional distance to the closed complement on each vertical line. The radius is finite for nontrivial $X,Y$: an unbounded interval centered at one site would force the entire plane by the cone.

There is also a tangent-ball consequence. If an actual open ball in one macro touches its complement at a point $p$, its outward unit radial direction $n_p=(n_x,n_y)$ satisfies $|n_x|\le |n_y|/\sqrt3$. Otherwise choose the two small-diamond base sites backward from $p$ on the inward horizontal side. Their first-order displacements, after dividing by $d$, are $-\operatorname{sgn}(n_x) h(1,0)\pm(0,1/2)$; both have strictly negative dot product with $n_p$. For small $t$ both base sites lie strictly in the ball, by the exact squared-distance inequality, forcing the touching $p$ into the macro.

**Scope.** A period of one macro alone suffices after regularization if the other is its complementary regular open. An almost-everywhere prohibition suffices once the true interiors and asserted period are available. The proof does not derive a unit period for arbitrary macro splits, does not rule out pinch or dust among the non-open points, and does not supply the global translated-graph stack needed by the [continuous stack lens theorem](periodic-continuous-stack-nae-forces-lens.md). The diamond rule and quantitative cone are valid prior to any such classification.
