# The exterior-unit-disk hull and strict routing along its added arcs

For a compact set $X$ in the Euclidean plane define
$$
  H(X)=\mathbb R^2\setminus\!\!\bigcup_{\operatorname{dist}(c,X)\ge1} B(c,1),
$$
where $B(c,1)$ is an open disk. This is the usual radius-one convex hull (defined by empty open disks), **not** the intersection of unit disks containing $X$.

**Lemma.** Let $X$ be the compact closure of a nonempty connected open set, with diameter at most one. Then $H(X)$ is a closed Jordan disk contained in $\operatorname{conv}X$. Every component of $\partial H(X)\setminus X$ is an open circular arc of radius one and angular width at most $60^\circ$, with both endpoints in $X$.

If $Y$ is another such set with disjoint interior, and an excursion through $\operatorname{int}H(X)$ in $\operatorname{int}Y$ has distinct endpoints $u,v\in\partial H(X)\cap\operatorname{int}Y$, then these endpoints are in the same added arc and the **whole closed subarc** between them is in $\operatorname{int}H(Y)$. Thus the excursion can be rerouted just outside $H(X)$ with positive clearance relative to the complement of $H(Y)$.

For separated families all hulls can be used simultaneously as metric envelopes: they preserve the diameter bounds and the lower distance bound one between different labels of a given hue. Different hues' hulls can overlap. The excursion assertion is for one other label at a time; it does not on its own give a simultaneous partition.

## 1. Metric facts and a unit arc

We have $X\subset H(X)\subset\operatorname{conv}X$. For the second inclusion take a point strictly beyond a separating line and a unit disk containing that point and strictly on the same side of the line. The hull is compact and monotone in its argument. Its complement is connected when $X$ has diameter at most one: each excluded open disk meets the exterior of the convex hull, which is connected. If $\operatorname{dist}(Y,X)\ge1$, then $\operatorname{dist}(Y,H(X))\ge1$ directly from the definition; interchange roles to get $\operatorname{dist}(H(Y),H(X))\ge1$.

Here is the geometric observation. Let $Z$ be compact connected of diameter at most one, outside $B(c,1)$, with two different points $a,b$ on its circumference. Let $J$ be the shorter closed arc from $a$ to $b$. It has angular width at most $60^\circ$. Then
$$
                  J\subset H(Z).
$$
Moreover if $z$ is internal to $J$ and a center $d\ne c$ satisfies
$\operatorname{dist}(d,Z)\ge1$ and $|d-z|\le1$, necessarily $z\in Z$ and $|d-z|=1$.

To see this put $c=0$ and write $d=\lambda e$ with $|e|=1$, $\lambda>0$. The inequalities give
$$
              e\cdot a,\ e\cdot b\ \le\ \lambda/2\ \le\ e\cdot z.
$$
Thus $e$ is internal to the angular interval $J$: the scalar product on that interval has a positive maximum in its interior, since an interior value is positive and at least both endpoint values. In particular
$\sqrt3\le\lambda\le2$, using the nearer endpoint. The radial projection of $Z$ contains $e$. Indeed all its directions are within $60^\circ$ of $a$, by diameter and radii at least one, and the projection is connected and contains both endpoints. Thus $\rho e\in Z$ for some $1\le\rho\le2$. Now $1\le|\rho-\lambda|$ forces $\rho=1,\lambda=2$ and $z=e$, as claimed. The center $c$ itself excludes no point of its own circumference.

## 2. The boundary of the hull

At any $p\in\partial H(X)$ there is a center $c$ at distance one from $p$ whose open unit disk misses $X$: take limits of centers excluding exterior points tending to $p$. Call such a center supporting. The distance from $c$ to $X$ is one; otherwise move $c$ slightly toward $p$ to exclude $p$.

When $p\notin X$, the direction $p-c$ lies strictly between two directions to contact points $a,b\in X\cap\partial B(c,1)$ on their shorter arc. Indeed the compact set of contact directions fits in an arc of width at most $60^\circ$. If $p-c$ is outside their positive cone, there is a vector $w$ with positive scalar product against $p-c$ and strictly negative scalar products against all contact directions. This follows by separating from the closed cone and, if necessary, perturbing toward the negative of the middle direction. Moving $c$ a small distance along $w$ increases all distances to the contacts and a neighborhood of them, while elsewhere compactness gives slack. This excludes $p$, impossible. An extreme ray would give $p\in X$.

By §1 the intervening arc lies on the hull boundary, and $c$ is the only supporting center at $p$. On taking the nearest contacts on either side, its open subarc through $p$ has no point of $X$. The following local boundary description justifies that this is a whole component of the missing boundary.

**Local circular sections.** Translate $p$ to zero. Let $D$ be the compact set of supporting center directions, necessarily unit vectors. If $p\in X$, a limiting direction of points of $\operatorname{int}X$ approaching zero has nonpositive scalar product with every member of $D$. Thus $D$ is in a closed semicircle. It cannot consist of just two antipodes $v,-v$: their two open disks exclude the line along $v$ at every distance in $(0,1]$. The connected interior of $X$, lying within distance one of zero, must then be on one side of this line. By closure the outward perpendicular unit vector is another supporting center. For $p\notin X$ we already know $D$ is a singleton.

For all sufficiently small $r>0$, the directions on the circle of radius $r$ excluded by the empty disks form one open interval modulo a turn. In fact a center of norm $d\in[1,1+r]$ cuts out an interval about its direction of half-width
$$
                   \arccos\frac{d^2+r^2-1}{2dr}.
$$
The intervals of the supporting centers tend to open semicircles. They overlap into one interval for small positive $r$: either the angular span of $D$ is strictly below a half-turn, or its two extremes are antipodal with another member strictly between them. Every center relevant for small $r$ has direction uniformly close to $D$ by compactness, so its interval meets this union if nonempty. One may use real lifts in a fixed angular neighborhood of the semicircle containing $D$. The ends of the union in these lifts depend continuously on $r>0$: maximize or minimize the center angle plus or minus the displayed half-width over the fixed compact family of admissible centers with $1\le d\le1+r_0$, setting the half-width to zero for $d\ge1+r$. For small $r_0$ the added zero-width directions are strictly inside the union of the supporting intervals and have no effect.

The union has length strictly less than one turn. If $p\in X$, the connected open interior approaches $p$ and reaches every sufficiently small circle in an open subarc. If $p\notin X$, use the singleton $D$ and uniform directional closeness. Hence the remaining directions form a nondegenerate closed arc. Its relative interior lies in $\operatorname{int}H(X)$, since any admissible disk touching there would either exclude neighboring directions or contribute a zero-width direction already in the excluded union. The two endpoints lie on the boundary. Their continuous parametrizations by $r$, joined at $p$, give a local simple boundary arc.

This proves that the compact boundary is a one-manifold, a finite union of disjoint Jordan curves. For detail, compactness gives a finite subcover by connected coordinate patches, hence finitely many components, and each compact connected one-manifold without boundary is a circle. The local description proves the assertion about missing boundary components in the first paragraph of this section. In particular every boundary point is connected in the hull to $X$. Every component of the open interior has closure meeting the boundary, so the whole hull is connected. Its complement is connected by §1; the Jordan curve theorem now leaves just one boundary curve with its closed bounded disk. This proves the first part.

## 3. Strict projection of an excursion

An excursion means an arc in $\operatorname{int}Y$ joining $u,v$ and otherwise in $\operatorname{int}H(X)$. A path with these properties can equally be used by taking a simple arc. It misses $X$, since the connected open interiors are disjoint and $X$ is the closure of its interior. It is a crosscut of the Jordan disk $H(X)$. If each of the two boundary routes from $u$ to $v$ met $X$, this crosscut would disconnect $X$. Thus one route is in a single added arc of $\partial H(X)\setminus X$; write $J'$ for this closed route, on the unit circle about $c$.

Use the compact excursion itself as $Z$ in §1. It is outside $B(c,1)$ and has diameter at most one. This gives $J'\subset H(Z)\subset H(Y)$. For an interior point $z$ of $J'$, suppose a unit disk avoiding $Y$ supported $H(Y)$ there. Its center cannot equal $c$, since $u\in\operatorname{int}Y$ is on that circle. Any other center would force $z\in Z$ by §1, impossible since the excursion except its ends lies in the open disk-shaped domain $\operatorname{int}H(X)$. The endpoints already lie in $\operatorname{int}Y$. This proves $J'\subset\operatorname{int}H(Y)$. Compactness gives a uniform positive collar there, so one may also follow a sufficiently close parallel path just outside $H(X)$.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
