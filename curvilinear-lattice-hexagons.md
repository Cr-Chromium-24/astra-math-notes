# Six colors do not suffice for centrally symmetric curvilinear lattice honeycombs

*8 December 2026 · AI-assisted research note · Not peer reviewed.*

**Abstract.** If a centrally symmetric Jordan tile and its lattice translates form a trivalent honeycomb with regular $C^1$ open seams, a proper unit-distance coloring constant on tile interiors needs at least seven colors. Color assignments need not be periodic. Neither the tile nor its corner positions are assumed convex, and even seams containing unit-circle arcs are allowed. The proof derives a local signed equilibrium from Voronov's closed-cover obstruction in varying norms. A rigidity identity for centrally symmetric translates turns matched near and far directions into a half-lattice obstruction at exposed junctions.

## 1. The class of tilings

Let $\Lambda$ be a rank-two lattice, $K=-K$ the closure of a bounded Jordan domain, and $K+\lambda$, $\lambda\in\Lambda$, a tiling with disjoint interiors. The interfaces form a locally finite embedded graph; its open seams are regular $C^1$ arcs, and at each vertex three seams with one-sided nonzero tangents locally separate exactly three distinct tile interiors. These incidences refer to tiles, not assigned colors. No bound on the junction angles is imposed.

Under **standard honeycomb gluing**, the six distinct corners of $K$ are $a,b,c,-a,-b,-c$ in Jordan-boundary order, and the six boundary arcs pair with their opposite arcs by translations. We prove the theorem in this explicit model. Section 5 derives the standard gluing from the stated trivalent Jordan lattice hypotheses.

**Theorem.** No assignment of six colors to the tiles of a standard honeycomb of this kind is proper for Euclidean unit distance between interior points. In particular no choice of boundary colors can make it proper on the whole plane.

## 2. Signed contact stress

We include the proof of the [local stress lemma](six-color-local-contact-stress.md) so that the argument below is self-contained.

Suppose a proper assignment exists. For any two same-colored open tiles, possibly the same tile, the distance on the product lies either strictly below 1 (sign $s=-1$, near) or strictly above 1 ($s=+1$, far), by connectedness. The corresponding weak inequality holds on the product of their **full closures**. A signed contact $(x,y,s)$ is a unit pair from such a closure product, keeping its sign. It may a priori occur with both signs.

Fix a closed Euclidean ball $B_R$, $R>3$, centered at the origin, and restrict both endpoints to this ball. Local finiteness makes the clipped signed products and their unit contact set $C$ compact. There is a swap-symmetric probability measure $\mu$ on $C$ satisfying vector equilibrium and angular balance:

$$
\int s(y-x)(\delta_y-\delta_x)\,d\mu=0,\qquad
(\mathrm{dir})_*\mu_+=(\mathrm{dir})_*\mu_- .
\tag{1}
$$

Here $\mathrm{dir}(x,y,s)=[y-x]$ is the projective direction and $\mu_\pm$ are the sign restrictions; each has mass $1/2$.

To prove (1), take a smooth compactly supported field $U$ and an even smooth function $h$ on the Euclidean unit circle. For small $t>0$, $F_t=\mathrm{Id}+tU$ is a diffeomorphism and the radial curve $r=1+th$ bounds the unit ball of a norm: it is centrally symmetric with positive curvature numerator $r^2+2(r')^2-rr''$. At a contact with $v=y-x$, the derivative of the signed comparison between transformed length and the perturbed unit radial length is

$$
s\bigl(v\cdot(U(y)-U(x))-h(v)\bigr).
\tag{2}
$$

If (2) were positive on $C$, compactness and uniform continuity of the derivative away from zero separation would give strict signed gaps on a neighborhood of the contacts for small positive $t$. The remaining pairs are uniformly off unit length and stay so; equal endpoints are harmless. Taking the transformed clipped tile closures by color would then give six closed sets covering the new norm's radius-three disk without a same-set norm-unit pair. Indeed its preimage under $F_t$ has Euclidean radius at most $3(1+t\|h\|_\infty)+t\|U\|_\infty<R$. This contradicts [Voronov, *The chromatic number of the plane with an interval of forbidden distances is at least 7*, Theorem 1.3](https://arxiv.org/html/2304.10163v3). If $C$ were empty the same contradiction follows without perturbation. Thus the linear space of functions (2) is disjoint from the open cone of strictly positive continuous functions on $C$. Geometric Hahn–Banach separation and Riesz representation give a positive measure annihilating that linear space; normalize its mass to 1. Testing $U$ and $h$ separately gives (1); smooth tests determine both measures. Swapping endpoints preserves all the equations, so we may symmetrize.

## 3. A trivalent branch supported in all three of its tiles

No geometric edge carries both signs. If near and far used the same tile at one endpoint, fixing the other endpoint would put the whole open tile on a circle. The two different tiles at each endpoint of a potential double-sign edge share a nontrivial local trace, by trivalence or by the two-sided open seam structure. The two opposite closure inequalities would force **all** cross-distances between the two traces to be 1, impossible by intersecting the two circles centered at two distinct points of one trace.

A tile interior cannot contain a contact endpoint, since signed inequalities would fail for one of the two variations along the contact direction. At a smooth endpoint $z$ the signed force $-s(y-z)$ is normal to the local arc: differentiate the signed inequality in both tangent directions in the realizing closure. Near $z$, choose a continuous unit normal $n(z)$ on this one seam. The possible second endpoints at a first endpoint $z$ are then $z+\varepsilon n(z)$ with $\varepsilon=\pm1$.

Let $m_{\varepsilon,s}$ be the first-end marginal of $\mu$ restricted to each of those local graphs and sign. By symmetry and (1),
$\sum_{\varepsilon,s}\varepsilon s\,m_{\varepsilon,s}=0$ as signed measures, on projecting equilibrium onto the oriented normal. If $(z,z+n(z),s)$ is supported, then $z$ is in the support of $m_{+,s}$, since the location graphs are locally separated and the sign is discrete. Compactness and absence of double signs exclude $m_{+,-s}$ near $z$. Thus there $m_{-,s}=m_{+,s}+m_{-,-s}$, which puts $(z,z-n(z),s)$ in support by continuity of the lift. This works even at the rim of $B_R$: the measure is clipped but the original tile comparisons are global.

Iterate that exact continuation in both directions from any supported unit edge. The straight same-sign steps cannot reverse, so the run must end at an exceptional vertex in each direction, within total length $2R$. Its two endpoints determine every intervening unit edge. There are finitely many exceptional vertices in $B_R$, so $\mu$ has finite support even if the full contact set does not.

Identify the two orientations of a supported unit edge and add their masses. The finite signed equilibrium graph has no leaves. At a degree-two vertex the distinct unit neighbors have to be opposite and both signed coefficients have equal weight and equal sign. A component containing only degree-two vertices would be a closed straight path without reversal. Thus some vertex $x$ has at least three supported incident edges.

Such a branch uses all three of the local tiles: if all its signed incidences could be realized with just two tiles, take the common boundary tangent ray $d\ne0$. All incident forces $f$ satisfy $f\cdot d\ge0$ by differentiating the respective closure inequality. Equilibrium forces equality for each, so there could only be two opposite unit neighbors. For only one tile use one of its boundary tangent rays instead. At the resulting three-tile branch, each tile must therefore realize a supported contact. Since the support is finite, every one of its directions has a supported contact of the opposite sign by angular balance.

## 4. The contradiction for standard gluing

### Endpoint rigidity

Fix an oriented unit vector $v$ having a near contact. Write its relative endpoints in their copies of $K$ as $p,q\in K$, and $v=t+q-p$ with $t\in\Lambda$. Replacing $q$ by any $r\in K$ gives

$$
|v+(r-q)|\le1,\qquad v\cdot(r-q)\le-|r-q|^2/2 .
$$

So $q$ uniquely maximizes the $v$-projection on $K$. The analogous comparison for $p$ shows it uniquely minimizes it, hence $p=-q$ by central symmetry. In the near product we may substitute relative endpoints $-r,r$ and infer $|v+2(r-q)|\le1$. The squared norm midpoint identity yields

$$
|v+(r-q)|^2\le1-|r-q|^2 \quad(r\in K).
\tag{3}
$$

For any far contact in orientation $v$, write $v=t'+q'-p'$. Replacing $p'$ by $q$ gives the displacement $v+(p'-q)$, strictly shorter than 1 by (3) unless $p'=q$. Replacing $q'$ by $-q$ gives $v+(-q'-q)$, strictly shorter unless $q'=-q$, using $r=-q'\in K$. Thus, if both signs occur in the direction,

$$
v=t+2q=t'-2q,\qquad 2v\in\Lambda.
\tag{4}
$$

Every relative endpoint of either sign in this direction is one of the unique exposed points $\pm q$; the proof used neither convexity nor any relation between the colors realizing the two signs.

### Exposure forces a strictly convex corner order

Let $u=a+b$, $w=b+c$. Opposite gluing makes the adjacency translations across the three side representatives $u,w,w-u$, and their negatives on the opposite sides. They generate $\Lambda$: the tile-adjacency graph is connected since each adjacency component, completed with its open seams, defines an open-and-closed subset of the plane minus the locally finite vertex set. That complement is path connected. Hence $(u,w)$ is a lattice basis. Modulo $\Lambda$ the three corners $a,-b,c$ form one class, and their negatives another. These are exactly the three representatives at each orbit of genuine junctions.

At the three-tile branch of Section 3 each incident tile realizes a signed contact whose direction has both signs. By endpoint rigidity the three relative corners in its class are all uniquely exposed on $K$, and by symmetry so are their negatives. Each is therefore also uniquely exposed on $\operatorname{conv}K$.

The Jordan-boundary order of those corners equals their order on $\partial\operatorname{conv}K$, up to reversal. To see this even when the Jordan curve touches the hull elsewhere, choose $o$ in the interior of the hull and radially scale about $o$ by a positive continuous factor equal to 1 exactly on the six rays to the marked vertices and less than 1 elsewhere. This injective continuous map fixes the six corners and puts all other points of the Jordan curve in the interior of the convex disk. If a successive pair of marked points along the inset curve were nonconsecutive on the hull, each of the two hull arcs between them would contain another marked point. The rest of the inset curve would then have a successive marked pair on different hull arcs. The corresponding disjoint proper crosscuts of the convex disk would have alternating endpoints, contradicting the Jordan separation theorem. Thus the six corner positions form a strictly convex polygon in their tile order.

### A half-lattice vector cannot join the two classes

Orient the strictly convex corner order counterclockwise and write $2a=Xu+Yw$. In the basis $(u,w)$ the first three corner-polygon side vectors are

$$
(1-X,-Y),\qquad (X-2,1+Y),\qquad (1-X,-1-Y).
$$

The next side vector is the negative of the first. The determinants of successive pairs in these coordinates are $1-X-Y,\ 1+Y,\ X-1$. They sum to 1, and their products with $\det(u,w)$ are all positive by strict convexity. Thus $\det(u,w)>0$. The offset $\delta=2a\bmod\Lambda$ between the corner classes has the representative $(X-1,Y+1)$ in the open triangle $A>0,\ B>0,\ A+B<1$. Hence $2\delta\ne0\bmod\Lambda$: twice these coordinates cannot both be integers.

Finally choose any supported edge at the branch. It is matched in direction, and one of its relative endpoints $\pm q$ is one of the six corners. Therefore its displacement $v$ satisfies $v\equiv\pm\delta\pmod\Lambda$, whereas (4) gives $2v\in\Lambda$. This is a contradiction.

The argument is local in the tile labels. For every center $z$, consider only the finite family of tiles whose closures meet the closed ball $B_3(z)$. By local finiteness one can choose $R>3$ close enough to 3 that this is also the family meeting $B_R(z)$. The signed comparisons and all subsequent steps need labels only on this family, with propriety tested on the full tile interiors. Thus this finite family alone cannot be assigned six labels without a same-color unit pair. In particular, if $\operatorname{diam}K\le1$, every closed ball $B_4(z)$ contains a same-color unit pair of interior points for every assignment of six tile labels. This is an obstruction to coloring entire tiles uniformly, not a finite unit-distance graph obstruction to pointwise six-coloring.

### A finite tile-level consequence

For every center, consider the finite list of tiles whose closures meet the closed disk of radius 3. No assignment of six colors to just those tiles can avoid equal-color unit pairs between their interiors. In fact local finiteness permits enlarging this disk to some radius $R>3$ without changing the list: in a fixed larger bounded disk there are only finitely many other closed tiles, each a positive distance from the radius-three disk. The stress argument uses same-color comparisons only between tiles in this list, and the junction and endpoint arguments are unchanged. This is a restriction on colors that are constant on tile interiors, not a lower bound from a finite unit-distance graph of points.

## 5. Standard gluing follows from the trivalent Jordan lattice hypotheses

The projection to the torus $\mathbb R^2/\Lambda$ is injective on the interior of $K$, and that open Jordan disk is the complement of the projected seam graph, giving one face. The graph is finite by local finiteness and compactness. A closed seam without vertices cannot occur: the neighboring tile along that connected seam is locally constant, so the seam would be the entire boundary circle of both incident bounded Jordan tiles, which would have the same interiors. The quotient map preserves local junction degrees, since it is a covering map and the full graph is periodic. The image of $K$ is the whole torus; the natural map from the closed disk $K$ provides the characteristic map of the one face, with its boundary mapping onto the seam graph. Therefore the torus cell count is $V-E+1=0$, and trivalence gives $3V=2E$; hence $V=2,E=3$. Each torus vertex has exactly three relative representatives on $K$, one from each of the three distinct incident tile translates at any lift of that vertex. The six corners of $K$ are therefore all distinct.

Central inversion preserves orientation and permutes the corners in cyclic order. As an orientation-preserving involution of a circle it cannot fix a point unless it is the identity, which is impossible on this Jordan boundary. Thus the corner permutation is the shift by three, giving the order $a,b,c,-a,-b,-c$.

An open seam of $K$ has a constant neighboring tile along it. Subtract that tile's lattice displacement to find its paired full seam of $K$, with endpoints in reversed order because the interiors lie on opposite sides. These are pairs, since a bounded arc cannot equal a nonzero translate of itself. Adjacent seams cannot pair, since their reversed matching would fix their common endpoint. Index corners $c_0,\ldots,c_5$ and seams $e_i:c_i\to c_{i+1}$ modulo 6. A pair $e_i,e_j$ identifies $c_i$ with $c_{j+1}$ and $c_{i+1}$ with $c_j$. Pairing 0 with 2, 3, or 4 and inspecting the remaining indices gives the only nonadjacent matchings:

$$
(02,14,35),\quad (03,14,25),\quad (03,15,24),\quad (04,13,25).
$$

The endpoint rule gives class sizes $2+4,\ 3+3,\ 4+2,\ 2+4$, respectively. The endpoint rule accounts for all identifications since the three tiles at each lifted vertex are linked cyclically by their incident seams. Only the opposite pairing $(03,14,25)$ has the necessary $3+3$. This gives the standard honeycomb gluing.

## 6. The class permits genuine unit-circle seam arcs

Start with the usual regular hexagonal lattice honeycomb. Pick a point in an open seam, not fixed by torus inversion. Take small disjoint neighborhoods of that point and its negative in the torus, away from all corners and all other seams. In orthonormal coordinates $(t,n)$ near the chosen point the seam is $n=0$. Add the normal displacement $1-\sqrt{1-t^2}$ on a small neighborhood and cut it off smoothly on a larger one at scale $\eta$. The size of the displacement is $O(\eta^2)$ and the size of its derivative is $O(\eta)$. On the negative neighborhood put the negative inverted displacement, and extend lattice periodically. Adding this odd periodic displacement to the identity is a global diffeomorphism for small $\eta$ (the displacement has Lipschitz constant less than 1). It preserves central symmetry, period and local incidences. Its image of the original seam includes the exact local unit arc $(t,1-\sqrt{1-t^2})$.

Thus the result applies even outside Condition 5 of [Sokolov and Voronov, *On the chromatic number of the plane for map-type colorings*](https://arxiv.org/html/2502.01958v1), which excludes positive-length unit-circle seam arcs. Neither their no-unit-arc nor their polygonal theorem is used above. The conclusion does not address arbitrary six-colorings, non-centrally-symmetric translates, mixed tile shapes, or tilings requiring higher-valence junctions.
