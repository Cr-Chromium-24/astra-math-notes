# Exact transition laminations for a unit-period binary macro

AI-assisted research note, independently checked; not peer reviewed.

Let $X,Y$ be disjoint nonempty open subsets of the plane with dense union and a shared unit period $e$. Suppose neither contains all vertices of a unit equilateral triangle. Replace the opens by their regular-open enlargements, which preserve these properties by finite generic translation. Write $\Gamma=\mathbb R^2\setminus(X\cup Y)$; every point of $\Gamma$ then lies in both closures. Choose coordinates $e=(1,0)$, $h=\sqrt3/2$, $u=(1/2,h)$, $H=2h$, and $\kappa=\pi/3$.

**Theorem.** The entire $\Gamma$ is a union of a closed family of pairwise noncrossing global Lipschitz graphs $y=f(x)$ of slope bound $L=1/\sqrt3$. The family can be chosen invariant under translations by $e,u$ (and hence $(0,H)$). Any two members are globally pointwise ordered, although they may touch or coincide on some intervals. There is a common drift $\rho\in[-L,L]$ such that every one of these members satisfies

$
                 |f(x+m)-f(x)-m\rho|\le H
                       \qquad(x\in\mathbb R,\ m\in\mathbb Z).
$

In particular if $\rho=0$, $\Gamma$ contains a 1-periodic global Lipschitz graph and hence the whole stack of its $u$-translates. No a.e. coverage, boundary nullity, regular arc, or differentiability of a macro interface is assumed. The union conclusion is not itself the assertion that there are no extra graphs or pinches between such translates.

## 1. Exact discrete transition continuation

We use [the unit-period small-diamond rule](unit-period-macro-diamond-cones.md): translation by $u$ swaps the two regular opens, and for $a=e^{it}-1\ne0$ in complex coordinates, a genuine same-color pair $x,x+a$ forces both small equilateral apices $x+R_{\pm\kappa}a$ to that same color. Thus in any coset of the triangular lattice $a\Lambda$, $\Lambda=\mathbb Z+\mathbb Z e^{i\kappa}$, all genuinely colored sites obey a two-sided local rule. There exists a common translate of the lattice on which all sites are genuine, since $X\cup Y$ is dense open and there are countably many sites. No lattice-point value on the complement is used.

Use $d=|a|$, unit column direction $\hat a=a/d$, and horizontal direction $n=-J\hat a$, where $J=R_{\pi/2}$. The lattice has whole columns with consecutive site vertical spacing $d$, adjacent columns at horizontal distance $hd$ and vertical grids shifted by $d/2$. A consecutive vertical pair of opposite colors $A,B$ in this order is a signed transition, marked at its midpoint. Look in the neighboring column at the three sites at relative vertical heights $-d/2,d/2,3d/2$ if the old pair is at heights $0,d$. The middle site is either $A$ or $B$. If it is $A$, the top site must be $B$: otherwise the small diamond with those two adjacent sites as base would force the old upper site $A$. This creates the $A$-below-$B$ transition with center shifted upward by $d/2$. If the middle site is $B$, the bottom site must be $A$ by the same rule, creating the transition shifted downward by $d/2$.

This exact continuation is reversible: for the upper-shift successor, the old upper site is the middle bracketing site of its old column and is $B$, so reversal selects the lower-shift transition back; for the lower-shift successor the old middle bracketing site is $A$, giving the upper-shift reverse. This works to both the left and the right. Thus signed transitions continue in both directions forever, and their midpoint interpolants form whole polygonal graphs of slope exactly $\pm L$ step by step in the tilted axes. Different paths stay ordered. Their centers on a column have distinct heights separated by at least $d$; each changes by only $d/2$ at the next column, and equality of successor centers is ruled out by reversibility. Interpolating preserves this order. Each center lies within $d/2$ of $\Gamma$ since its old opposite-color endpoints straddle the complement, and every intervening path segment stays within $3d/2$ of $\Gamma$ (its step has length $d$).

## 2. All rough boundary points are reached, with invariant noncrossing graphs

Use a specific mesh sequence $t_k\downarrow0$ with

$
        \cot(t_k/2)=\sqrt3(2k+1),\qquad
        \frac{1}{a_k}=-\frac12-i h(2k+1)
                    = k-(2k+1)e^{i\kappa}.
$

Thus $e,u$ are lattice vectors in $a_k\Lambda$. Choose any generic genuine translate for each lattice. Its whole unsigned transition-path family is invariant by $e,u$: translation by $e$ preserves all bits and translation by $u$ flips every bit, preserving paths as unsigned geometric objects. The tilted axes tend to the actual horizontal and vertical axes, so for all large $k$ the interpolants are graphs in the actual axes, with slope bounds tending to $L$.

Each point $p\in\Gamma$ is approached by transition midpoints of these meshes, along all sufficiently fine meshes up to arbitrarily small error. To verify this, fix a small neighborhood of $p$ and select two genuine opposite-color points in a much smaller disk about $p$. The fine lattice, independently of its translate, has a site in each of their genuine open neighborhoods, in an inner rectangular box centered at $p$ in the tilted coordinates. If no vertical transition existed in the slightly larger rectangular box, then each of its columns would be constant across its vertical run of sites there. For all sufficiently fine meshes, any pair of consecutive columns of the larger box has a midpoint test strictly within the common range of heights away from the top/bottom edges. If the column constants differed, two consecutive sites in one column would force the opposite site at their midpoint in the next column to equal them. Thus the constants are the same across all columns, contrary to the two inner samples. This gives a transition as close to $p$ as desired, eventually uniformly in the translate for each fixed error and pair of neighborhoods.

Take a countable dense set of points of $\Gamma$, and select a transition path for each of them along this same sequence, with approach errors tending to zero. By diagonal subsequence, each selected path converges on compact abscissa intervals to a global $L$-Lipschitz graph: its height at the target abscissa is bounded, so compactness applies and real-axis reparametrization has the asserted slope bound. Each limiting graph belongs to $\Gamma$ by the $3d/2$ distance estimate. Include all translates of these limits by the lattice generated by $e,u$, and take their closure in the topology of local uniform convergence of finite graphs. Every two members are ordered: for the initial countable selection and their translates this passes from the **same** mesh subsequence, since a strict crossing at two abscissae would persist in the approximants; the order constraint is closed when taking the larger family's closure. This family is invariant as desired. Finally it covers every boundary point: approximate any $p$ by points in the original dense sample, and take a locally uniform subsequential limit of their associated graphs, whose heights are again bounded near $p$. The limit goes through $p$. Closedness of $\Gamma$ gives the converse inclusion.

## 3. A common drift and the zero-drift implication

For one graph $f$, each shift $f(x+m)$ and $f(x)+nH$ is in the ordered family. Consequently, for each positive integer $m$, the oscillation over $x$ of $f(x+m)-f(x)$ is at most $H$. Otherwise a multiple of $H$ lies strictly between some two values and the corresponding graphs cross. Put

$
 a_m=\inf_x(f(x+m)-f(x)),\qquad b_m=\sup_x(f(x+m)-f(x)).
$

The first sequence is superadditive and the second subadditive by decomposing any long increment. They are finite, bounded in absolute value by $Lm$, with $b_m-a_m\le H$. The elementary super/subadditive limit theorem yields a common limit $\rho_f=\sup_m a_m/m=\inf_m b_m/m$; each $m\rho_f\in[a_m,b_m]$, giving the asserted bounded drift for positive $m$, and reversal gives it for negative $m$. The drift is shared by all graphs: comparing two different drifts along integer translates at $+\infty$ and $-\infty$ would force a strict crossing.

If $\rho=0$, the sequence $f(x+n)$ is monotone in $n$ for every $x$, with one sign for all $x$, by ordering $f(x+1)$ with $f(x)$. It is bounded within $H$ of $f(x)$, so converges to a finite 1-periodic function, and the common Lipschitz bound makes the convergence local uniform. This function belongs to the closed boundary family. Its successive $u$-translates are everywhere ordered as an exact stack since their vertical gaps are at least $h-L/2>0$. This final assertion concerns the presence of a stack, not that its intervening bands contain only one genuine macro or that all boundary graphs equal its components.

**Remaining scope.** The proof yields a global noncrossing graph lamination for a unit-period macro, including at singular supports and pinches. It does not show the drift is zero, that every lamination gap is positive across all abscissae, or that the exact translated stack exhausts $\Gamma$. No ordinary fine three-label contradictions outside the earlier exact-lens stack are inferred here.
