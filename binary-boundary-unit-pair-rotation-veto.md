# A boundary-only rotation obstruction for unit-triangle-avoiding macros

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $X,Y$ be disjoint regular-open plane sets, with conull union, such that neither contains a unit equilateral triangle. Write $\Gamma=\mathbb R^2\setminus(X\cup Y)=\partial X=\partial Y$. The uniform pure-ball theorem [for binary NAE](binary-nae-uniform-macro-balls.md) says that every unit-radius disk contains a genuine macro ball of a fixed positive radius $\rho$ (in fact one of each color). This applies here: assign arbitrary macro labels on the null boundary, and the resulting measurable coloring has zero monochromatic unit-triangle pose measure.

**Theorem.** There is no $C^1$ family of boundary pairs
$
             p(t),\quad q(t)=p(t)+R_t e,\quad t\in I,             \tag{1}
$
on an open interval $I$, with $|e|=1$ and $p'(t_0)\cdot R_{t_0}e\ne0$ at some $t_0\in I$. In particular there cannot be two arcs in $\Gamma$ of circles about a common physical center $P$ containing an exact unit pair in their relative interiors such that $p,q,P$ are not collinear. The arcs need not exhaust the local boundary or bound genuine annuli. A second consequence is that any two regular $C^1$ arcs contained in $\Gamma$ must have parallel tangent lines at any pair of their interior points at unit distance.

## 1. Propagation from boundary arcs, no one-sided arc hypotheses

If $x,y\in\Gamma$ are unit apart and there is a differentiable arc in $\Gamma$ through $x$ whose tangent has nonzero dot product with $y-x$, both unit-equilateral apices on $xy$ belong to $\Gamma$. Indeed the arc strictly straddles the unit circle about $y$ at nearby parameters on either side of $x$. This persists for every sufficiently near target $y'$. If a nominated apex were in a true macro, shrink the arc brackets and target neighborhood so that the corresponding apex remains in it for every such $y'$ and matching arc root at unit distance. A unit triangle rooted in $\Gamma$ cannot have its other two vertices in that same true macro: translate all three slightly to put the root in it, using its closure and the other two open margins. Thus the entire neighborhood of $y$ avoids the nominated macro, putting $y$ in the opposite regular open, contradiction. This argument uses the actual boundary arc, but no tangent or true side at its target point $y$.

## 2. An interval of lattice continuation

In (1), work in a fixed frame in which the initial pair corresponds to $0,e$. Let $\Lambda$ be the triangular lattice they generate with $R_{\pi/3}e$, and put $F_t(v)=p(t)+R_t v$. Its instantaneous pivot in these fixed lattice coordinates is
$
                           P(t)=J R_{-t}p'(t)
$
where $J=R_{\pi/2}$. Indeed $F_t'(v)=R_t J(v-P(t))$. Along a grid edge with endpoints $v,w$, the dot product of either endpoint velocity with the edge vector $R_t(w-v)$ is nonzero exactly when the whole grid line of $vw$ misses $P(t)$. The two dot products agree, because $J(w-v)\cdot(w-v)=0$.

At $t_0$ the seed edge misses $P_0=P(t_0)$, by the assumed transverse velocity. All grid lines missing $P_0$ have a common positive lower bound on their distance to $P_0$ (three directions, discrete parallel translates in each). Since $P(t)$ is continuous, choose one entire open subinterval $I_0$ about $t_0$ on which none of those lines meets $P(t)$. Call their edges good. Whenever both trajectories $F_t(v),F_t(w)$ of a good edge belong to $\Gamma$ for every $t\in I_0$, their transverse moving arcs and §1 give both adjacent apex trajectories in $\Gamma$ on the same full interval. Iterating across good edges propagates an entire triangular sector from the seed. To be precise, if $P_0$ is on no grid line the propagated part is the whole lattice; if it is on exactly one, one of its half-planes propagates; and if it is on more than one, it is a lattice vertex and the lines cut out six $60^\circ$ sectors, one of which propagates. In the latter two cases the good seed edge sits in the appropriate region apart from possible endpoints on its boundary. The dual graph of elementary faces inside each region is connected across unblocked sides: join face interiors by a polygonal path inside the open convex region avoiding lattice vertices. Thus every lattice vertex strictly in the chosen region is reached. No topology or rectifiability of the rest of $\Gamma$ is used.

## 3. Far annular arcs contradict uniform purity

Choose a unit direction $n$ in the propagated region, equal to a perpendicular to a grid-row direction: take the inward normal in a half-plane, the wedge bisector in a $60^\circ$ sector (perpendicular to the third grid direction), or any such direction in the whole-plane case. For every large real $r$, a reached vertex $v$ satisfies
$
             \big||v|-r\big|=O(r^{-1/2}),\qquad
             \angle(v,n)=O(r^{-1/2}).                           \tag{2}
$
Indeed choose a grid row whose coordinate along $n$ lies in $[r-h,r]$, with $h=\sqrt3/2$; call that coordinate $y$. In the row the other coordinate is a translate of $\mathbb Z$. Choose it within $1/2$ of $\sqrt{r^2-y^2}=O(\sqrt r)$. The squared-radius error is $O(\sqrt r)$, and division by the sum of radii gives (2). The resulting vertices are strictly inside the chosen unbounded region for large $r$, regardless of the fixed pivot position relative to the frame origin.

For a point $z$ in the far unit disk about $p(t_0)+R_{t_0}(R n)$, use $r=|z-p(t_0)|=R+O(1)$ in (2). Rotate $v$ by angle $t=t_0+O(R^{-1/2})$ to align it with $z-p(t_0)$. This is in $I_0$ for large $R$, and its mapped boundary point $F_t(v)$ misses $z$ by only $O(R^{-1/2})$: the radial error is (2) and the added translation error $p(t)-p(t_0)$ is of that order as well. All estimates are uniform over the disk. Thus every point of the disk is arbitrarily close to $\Gamma$ as $R\to\infty$, contradicting its fixed-radius genuine macro ball. This proves (1) impossible.

For the fixed-center assertion, rotate the given unit pair by a common small angle while staying in the two arcs. The tangential velocity of the first site has nonzero radial dot product with the unit joining direction exactly by noncollinearity with $P$. A complete circle of radius $>1/2$ in the boundary is a particular prohibited seed, without any neighboring annulus assumption.

## 4. Parallel tangents at any two C¹ boundary arcs

Suppose two such arcs have an interior unit pair with nonparallel tangent lines. At least one tangent has nonzero dot product with the joining segment, so the unit-pair equation on their two local parameters has nonzero derivative, and the implicit function theorem gives a regular $C^1$ contact curve. The direction angle has nonzero derivative on this curve near the seed: zero derivative of the unit vector would make the two endpoint velocities equal, impossible for nonparallel tangents and a nonzero curve parameter velocity. Thus use the angle as parameter, with nonparallel tangents throughout a small interval.

If the radial endpoint velocity is ever nonzero, §3 contradicts the family. Otherwise both endpoint velocities are perpendicular to the joining segment throughout. Their underlying tangents are nonparallel, so at each parameter at least one velocity is zero. On some subinterval the other is nonzero (the unit vector has nonzero angular derivative), hence one endpoint is fixed throughout that subinterval, say $P$. The moving endpoint is now an arc of radius one about $P$. The original regular arc through the fixed endpoint $P$ supplies, on a shorter subinterval, a tangent transverse to the joining segment (nonparallelarity with the moving endpoint's tangent). Section 1 therefore forces the two unit-equilateral apices of these same pairs onto the boundary for every parameter there. These are radius-one arcs about $P$, rotated $\pm\pi/3$ from the moving endpoint's arc. The moving endpoint and either rotated arc endpoint are a unit pair noncollinear with $P$, contrary to the fixed-center assertion above. This proves parallelism.

**Scope.** The argument requires conull genuine macro opens, which are automatic for measurable binary NAE by the [symmetry-free regularization](arbitrary-measurable-binary-nae-genuine-opens.md). It imposes no unit period or global graph structure. It does not supply smooth arcs or a contact family inside a completely rough boundary, and does not by itself classify all such partitions.

For context, [Jelínek, Kynčl, Stolař and Valla](https://arxiv.org/abs/math/0701940) classify the polygonal-boundary partitions that avoid a monochromatic equilateral triple. The local obstruction here assumes smooth arcs at the contact but need not assume the whole boundary is polygonal or even piecewise smooth.
