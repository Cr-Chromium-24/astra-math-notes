# A seven-color obstruction for lattice copies of one tile

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

This rules out a natural route to placing the same seam cell periodically. It needs no smoothness, curvature information, arc hypothesis, or periodicity of the **colors**. In fact the argument is independent of the map reductions.

**Theorem.** Let $L$ be a rank-two lattice in the Euclidean plane, and let $K$ be a nonempty compact set of diameter at most one whose translates $K+v,\ v\in L$, cover the plane. Color the lattice sites, requiring that
$
      u\ne v,\quad c(u)=c(v)\quad\Longrightarrow\quad
                 \operatorname{dist}(K+u,K+v)\ge1 .
$
Then at least seven colors are needed. The translates need not be convex or polygonal, or even have disjoint interiors.

**Ordinary unit-distance corollary.** Suppose $T$ is a nonempty bounded connected open tile of diameter exactly one, its lattice translates are monochromatic open cells, and their closures cover the plane. Any assignment avoiding same-hue unit pairs on the open cells uses at least seven colors, irrespective of how ties are to be assigned. Indeed, set $K=\overline T$. For two distinct same-color copies the connected open product forces their distances all below one or all above one. The former is impossible. If $a,b\in K$ realize the diameter and $d$ is the nonzero displacement between the copies, the two cross distances satisfy
$
             \tfrac12\bigl(|d+a-b|^2+|d-a+b|^2\bigr)
                       =1+|d|^2>1.
$
The upper alternative gives precisely the separation hypothesis on closures.

The distinction matters: for a single tile with diameter below one, disconnected copies of the same hue might be *near* rather than separated. The theorem applies at those diameters when separation holds; it does not silently turn arbitrary near copies into separated ones.

## 1. Strict contacts leave only a grid

Call $d\in L$ a contact if $K\cap(K+d)\ne\varnothing$, including $0$; let $D$ be this symmetric finite set. All contacts have length at most one. Write $D_0$ for those of length strictly less than one.

Two distinct sites whose difference lies in $D+D_0$ cannot have the same color. Indeed, if the difference is $d+e$, then the translates at displacement $d$ touch and adding $e$ exhibits a pair with distance $|e|<1$. In particular every two distinct members of $D_0$ conflict, as does every member of $D$ with every distinct member of $D_0$.

The strict contacts generate $L$. To see this first note that any two copies separated by a **unit** displacement $d$ have at most one common point. Otherwise for two distinct such points with difference $w$, the original tile contains pairs of points with differences $d+w$ and $d-w$; the average of their squared norms is $1+|w|^2>1$. Thus all unit-displacement contacts occur on a locally finite set of exceptional points, by compactness and lattice discreteness.

The set $K$ has nonempty interior: a compact disk is covered by finitely many translates, so if all had empty interior this would be impossible. Join a point in the interior of $K$ to one in the interior of $K+v$, for any $v\in L$, choosing the endpoints and path to avoid the exceptional points. Such a polygonal path exists by local finiteness. The finitely many translated closed sets meeting the path give a closed cover of its parameter interval with connected intersection graph; otherwise two disjoint nonempty closed unions would disconnect the interval. Following a chain from $0$ to $v$ shows that $v$ is a sum of strict contacts.

Suppose six colors suffice. Then $|D_0|\le6$; by symmetry it is odd, and by generation it is at least five. Thus
$
                        D_0=\{0,\pm a,\pm b\}
$
for a lattice basis $a,b$. Moreover no triple of distinct copies with a common point can have **two** unit displacement sides. Otherwise place the common endpoint of those sides at site $0$; the other two site vectors $d,e$ are unit contacts, and $d-e\in D$. They therefore conflict with each other and each conflicts with all five members of $D_0$, giving seven.

## 2. The contact polygons must cover the coefficient plane

Call a finite set of sites $A$ concurrent if $\bigcap_{v\in A}(K+v)\ne\varnothing$. We claim that the convex hulls of concurrent sets cover the plane. This is a statement about **site coordinates**, not a convexity assumption on $K$.

Choose $\varepsilon>0$ small enough that every finite family with intersecting open $\varepsilon$-neighborhoods is concurrent. Such a uniform choice exists: for radii below one, after translating one index to $0$, every other index is within three of $0$, leaving finitely many families to consider. For any one family admitting such intersections at arbitrarily small radii, compactness gives a true common point.

Use the continuous locally finite weights
$
      w_v(x)=\max\{0,\varepsilon-\operatorname{dist}(x,K+v)\},
      \qquad
      F(x)=\frac{\sum_{v\in L}w_v(x)v}{\sum_{v\in L}w_v(x)} .
$
The denominator is positive by coverage. Thus $F(x)$ lies in the convex hull of a concurrent set. Also $|F(x)-x|\le R$ for $R=\max_{z\in K}|z|+\varepsilon$. For any desired $y$, the continuous map $x\mapsto y+x-F(x)$ maps the closed disk of radius $R$ about $y$ into itself. By the Brouwer fixed-point theorem $F(x)=y$ somewhere, proving the claim.

## 3. Both diagonals are forced

Use the coordinates of the basis $a,b$. In a concurrent set the unit displacement edges form a matching by §1. Every other edge is a unit **grid step**, one of $\pm a,\pm b$.

Any concurrent set of at least four sites must therefore be the four corners of an elementary grid square. Indeed, among sites of either checkerboard parity every edge would have to be a unit displacement, so there are at most two of each parity. For four sites there are two of each, and all four opposite-parity edges are grid steps, a simple four-cycle in the square grid. A concurrent noncollinear triple must have two grid-step edges forming a right angle **in coefficient coordinates**, so is half of an elementary grid square. Every concurrent pair with an arbitrary unit displacement contributes only a segment to its hull.

Apply §2 to generic points in the interior of the square with corners $0,a,b,a+b$. They can be chosen off all segments between lattice sites, a countable union of lines with empty interior. Only a concurrent square or triangles of **this** elementary square can cover such points. If the square is not already concurrent, some concurrent triangle exists. Rename the corners by a lattice translation and a possible sign change of one basis vector, so that this triangle uses the diagonal $0,a+b$. This is a unit displacement contact, since it is not a grid step.

If the other diagonal is a contact too, we are done with this step. Otherwise the only available diagonal is $0,a+b$, and a generic point strictly on the other side of this diagonal requires the complementary triangle. But both triangles share the same **unit** diagonal. Its two copies have a unique contact point by §1, so all four copies are concurrent at that point. This forces the other diagonal as well. We conclude in every case that
$
                        \{0,\pm a,\pm b,\pm(a+b),\pm(a-b)\}
                              \subset D .
$

## 4. Nine sites require seven colors

Consider the nine sites $ia+jb$ with $i,j\in\{-1,0,1\}$. Every nonzero difference between these sites is a sum of a contact and a strict contact except possibly those with **both** coefficient magnitudes equal to two. Indeed the contact square above covers coefficients of magnitudes at most one; one extra grid step handles a single coefficient of magnitude two. The only possible repeated-color pairs are therefore the two opposite-corner pairs of the $3$-by-$3$ block. Even if both repetitions occur, seven colors are necessary. This contradiction proves the theorem.

The argument neither requires that a tile be a disk nor determines the unrestricted plane chromatic number. It excludes all full-diameter congruent lattice-cell attempts of the stated kind, even with arbitrarily many curved seams and an arbitrary nonperiodic choice of the cell labels.
