# Two disjoint triples cannot color a triangular array of disks and its exterior

*Research note developed with GPT-6.2 Astra Ultra; independently checked within the project and not peer reviewed.*

No regularity, palette equivariance, periodicity, or per-disk constancy of the coloring is assumed. The theorem remains restricted to this circular $3+3$ decomposition, not the plane's unrestricted six-versus-seven question.

**Theorem.** For every spacing $a>0$ and radius $r>0$, consider the union $U_A$ of the open radius-$r$ disks centered at $a\mathbb Z[\omega]$, $\omega=e^{i\pi/3}$, and the open exterior $U_B$ of the union of the corresponding closed disks. No ordinary proper unit-distance coloring of $U_A\cup U_B$ uses one fixed triple on $U_A$ and a disjoint fixed triple on $U_B$. Choices are arbitrary at every individual point. In particular no assignment on remaining circle seams gives a six-coloring in this architecture. Every impossibility is on strict interiors.

## 1. Known inputs, normalization, and two easy cases

Use [Kruskal, *The chromatic number of the plane: the bounded case*, Lemmas 4.3–4.4](https://www.cs.umd.edu/~kruskal/papers/color.pdf): in an ordinary 3-coloring, each vertex of an exact unit equilateral triangle keeps its hue along any continuous motion with all three vertices in the region's interior. This is a local assertion, applied to small windows of the motion; the surrounding region need not be connected. Consequently an open annulus straddling radius $\rho=1/\sqrt3$ cannot have a proper ordinary three-coloring, by rotating its inscribed unit triangle $120^\circ$. See also the annulus application explicitly in [Alm–Manske, pp. 271–272](https://ajc.maths.uq.edu.au/pdf/60/ajc_v60_p270.pdf). The same rotation shows an open disk of radius $r>\rho$ cannot use three colors at all.

Normalize spacing to 1; the disk radius is $\delta=r/a$, the forbidden distance is $R=1/a$, and the equilateral circumradius is $R/\sqrt3$. When $\delta\le1/4$, the periodic strict exterior has duty at least $1-\pi/(8\sqrt3)>3/4$. This alone contradicts three colors, without any color measurability: take the finite planar unit-distance graph $F$ with $\alpha(F)<|F|/4$ from [Dúcz–Varga](https://arxiv.org/abs/2606.28157), scaled to forbidden length $R$. For every translate of $F$, at most $3\alpha(F)$ points could lie in the exterior; averaging only membership in the periodic open exterior over a fundamental cell contradicts duty $>3/4$. The hole area fraction here is $\pi\delta^2/(\sqrt3/2)$, since the disks are disjoint at this cutoff.

Henceforth $\delta>1/4$ and $r\le\rho$.

## 2. What any pure near-boundary collars would imply

Let $K=\mathbb Z[\omega]$. A nonzero vector $v\in K$ is a **center-conflict step** when
$$
                      \big||v|-R\big|<2\delta. \tag{1}
$$
If each disk has a one-hue concentric inner collar in the first triple, its collar hues give a proper ordinary 3-coloring of the center graph with every step (1). For any two relevant disks choose a common circle radius $b<\delta$ in their collars sufficiently near $\delta$ so $\big||v|-R\big|<2b$. Differences of two independent offsets on a circle of radius $b$ realize every vector of norm $\le2b$ (each is a possible directed chord of that circle), giving an exact $R$-pair in those collars. The same conclusion holds for completely monochromatic disks. Also, when $r>1/2$, a single such collar is already impossible: choose any physical circle radius between $1/2$ and $r$ sufficiently near $r$ and take an exact unit chord in it.

Here is the obstruction if a center-conflict 3-coloring is obtained. The ring reduction
$$
                 h:K\longrightarrow\mathbb F_3,\qquad \omega\mapsto-1
$$
has kernel $(1+\omega)K$ (multiplication by $1+\omega$ has determinant 3). A step $v$ in (1) brings all its six rotations. These induce, on each coset of $vK$, the standard nearest-neighbor triangular lattice graph. Each proper 3-coloring there is $\alpha+\epsilon h(z)$ in the sublattice coordinates $z$, with $\epsilon=\pm1$; seed one elementary triangle and force third colors across every shared edge in the connected dual graph. If (1) held for a zero-residue $v\ne0$ and a nonzero-residue $w$, compare 0 and $vw$ in $vK$ and $wK$. Their hues would differ in $vK$ and agree in $wK$, a contradiction. This calculation does not require either sublattice to use an agreed orientation or an agreed phase.

For $R\ge1/2$, a nonzero residue satisfying (1) always exists when $\delta>1/4$: take the positive integer norms not divisible by 3, and at every positive multiple $k$ of 3 insert the two nonzero-residue norms
$$
          \sqrt{k^2-k+1}=|k+\omega^2|,\qquad \sqrt{k^2+k+1}=|k+\omega|.
$$
They lie in $(k-1,k)$ and $(k,k+1)$, with mutual gap $2k/(\sqrt{k^2-k+1}+\sqrt{k^2+k+1})<1$ since the sum exceeds $2k$ by comparing horizontal projections. The resulting norm gaps are $\le1$, starting at 1.

The absence of any zero-residue step in (1) means that for every nonzero center $z\in K$,
$$
            \left||z|-\frac{R}{\sqrt3}\right|
             = \frac1{\sqrt3}\big||(1+\omega)z|-R\big|
             \ge \frac{2\delta}{\sqrt3}>\delta. \tag{2}
$$
If $r\le1/2$ then the center 0 is also farther than $\delta$ from the circle of radius $R/\sqrt3$. A strict whole annulus is thus in the exterior, contrary to §1. For $R<1/2$ and $r\le1/2$ the same annulus is clear even without (2), because the physical center spacing exceeds 2. Accordingly, producing a pure collar in every disk is enough in all cases, as is proving every disk monochromatic.

## 3. Local disk opening and the rotation-port mechanism

A first way to force full disk monochromaticity is to have ANY nonzero $v$ with $\kappa=\big||v|-R\big|<\delta$. At a center-relative offset $x$ with $|x|<\delta$, place one vertex of an exact $R$-triangle at $x$ and use two consecutive choices from the six rotations of $v$ as the center directions of the other vertices. Their offsets in the other two disks are $x\pm\kappa u$ and $x\pm\kappa\omega u$, using the same sign and $u$ a unit direction. Choose the pair so both corrections point within $60^\circ$ of $-x$. The offset lengths squared are at most $|x|^2-\kappa|x|+\kappa^2<\delta^2$, by convexity in $|x|$ and the two endpoint bounds at 0 and $\delta$ (if $\kappa=0$, use $|x|<\delta$ directly). Small translations of this strict tri-rod make the hue locally constant at $x$. The disk is connected so has one hue.

A more flexible way forces a **pure inner collar** rather than the whole disk. Fix one center-vector norm $L=|v|$, and after rotating the reference frame so $v$ is positive real, let
$$
             D=L-R e^{i\theta}.
$$
An exact $R$-triangle with this edge orientation fits into the three disks precisely for anchor offsets in
$$
              P_D=B(0,\delta)\cap B(D,\delta)\cap B(\omega D,\delta).
$$
All sites in this patch have one actual hue by translating the tri-rod within the convex patch. Whenever $|D|<\sqrt3\,\delta$ the patch is nonempty, as $(D+\omega D)/3$ is equidistant $|D|/\sqrt3$ from its three centers. Along any continuous connected branch of such $D$'s, the patches' anchor hues agree: move first within a patch to the equidistant point, move these points continuously along the branch (the whole tri-rod moves continuously), then move within the final patch.

Suppose this branch sweeps the argument of $D$ continuously by $\pm30^\circ$ from its axial direction (the axial direction is 0 for $L>R$, or $\pi$ for $L<R$), with $|D|<\sqrt3\delta$ throughout. Take an angular wedge of width $60^\circ$ centered around the bisector of $D,\omega D$ at the axial pose. For every direction $e$ in that closed wedge choose the branch pose whose bisector lies along $e$. The boundary point $\delta e$ has squared distances
$$
          \delta^2+|D|^2-\sqrt3\delta|D|<\delta^2
$$
to both other patch centers, assuming $L\ne R$ so $D\ne0$. Compactness of the branch yields a common inward collar width: all $be$ for $b<\delta$ sufficiently close to $\delta$ lie in their respective $P_D$. This whole closed angular wedge of the inner collar therefore has one hue. Rotate the geometry around the lattice center in steps of $60^\circ$; the six wedges cover the collar and consecutive wedges overlap on radial segments, so all have the same hue. This uses rotation symmetry of the prescribed **disk region**, not of the coloring. If $L=R$ use full opening directly.

For $0\le\phi\le\pi/6$, the shorter radial branch of the error circle along angle $\phi$ from its axial direction has modulus
$$
 p_L(\phi)=
 \begin{cases}
  -L\cos\phi+\sqrt{R^2-L^2\sin^2\phi},&L<R,\\
   L\cos\phi-\sqrt{R^2-L^2\sin^2\phi},&L>R,
 \end{cases} \tag{3}
$$
where the second branch requires $R>L\sin\phi$. Both are nondecreasing as $\phi$ increases: differentiation gives this from the strict comparison of the square root with $L\cos\phi$, with the sign reversed in the two cases. Reflection supplies the negative angles. In particular $p_L(\pi/6)<\sqrt3\delta$ suffices for a full pure collar, with $R>L/2$ when needed.

## 4. All $0<r<\rho$

If any norm is strictly within $\delta$ of $R$, §3 forces completely monochromatic disks and §2 rules them out. Otherwise, for $R\ge3$ there is a contradiction already to this hypothesis: for each integer $k\ge3$ the norms
$$
         k,\quad\sqrt{k^2+3},\quad\sqrt{k^2+k+1},\quad k+1
$$
have consecutive gaps $<1/2$. The middle vectors are $k+i\sqrt3$ and $k+\omega$. The first gap is $<1/2$ by squaring, the second is $(k-2)/(\sqrt{k^2+3}+\sqrt{k^2+k+1})<1/2$, and the last follows from $\sqrt{k^2+k+1}>k+1/2$. Since $\delta>1/4$, a norm is strictly within $\delta$.

For smaller $R$, use the available norms $1,\sqrt3,2,\sqrt7,3$. Gaps $(\sqrt3,2)$ and $(\sqrt7,3)$ have width $<1/2$. If $R<1$, no close norm implies $R\le1-\delta$; hence $1-R/\sqrt3>\delta$ and the center-radius-$R/\sqrt3$ circle is clear of all nonzero-center closed disks. Since $r<\rho$, the central disk is also at a strict margin. In the potential gap $2+\delta\le R\le\sqrt7-\delta$, $\delta\le(\sqrt7-2)/2<1/3$, so both $R-\sqrt3\ge 2-\sqrt3+\delta$ and $3-R\ge3-\sqrt7+\delta$ exceed $\sqrt3\delta$ (use $7>4\sqrt3$ for the first and $3-\sqrt7>1/3>(\sqrt3-1)\delta$ for the second). The consecutive positive zero-residue norms $\sqrt3,3$ have no one between them: after dividing by $1+\omega$ this would require squared norm 2, impossible mod 3. Thus the center-radius-$R/\sqrt3$ annulus is clear by the conversion in (2), here using the threshold $\sqrt3\delta$ and strict inequalities. In both clear-annulus cases §1 rules out the exterior.

It remains only the gap
$$
          1+\delta\le R\le\sqrt3-\delta .
$$
For $L=1$ formula (3) at $\pi/6$ is $P_1(R)=\sqrt{R^2-1/4}-\sqrt3/2$. For $L=\sqrt3$ it is $P_2(R)=3/2-\sqrt{R^2-3/4}$. At $R_*=\sqrt{31}/4$, $P_1(R_*)=\sqrt3/4$ and $P_2(R_*)=(6-\sqrt{19})/4<\sqrt3/4$. By monotonicity in $R$ (the first increasing, second decreasing), at least one endpoint modulus is $\le\sqrt3/4<\sqrt3\delta$ everywhere. The roots are valid since $R\ge1+\delta>\sqrt3/2$. The corresponding full rotation port forces a pure collar, and §2 rules out the coloring. In this remaining gap $r=a\delta<1/2$ automatically; the collar argument would also rule out larger $r$ directly.

## 5. The remaining equality $r=\rho$

If $R\ge1$ then $\delta=R/\sqrt3\ge1/\sqrt3$, and the norms from §4 guarantee a norm strictly within $\delta$. Thus assume $R<1$. Failure of the norm-1 opening means $R\le\sqrt3/(\sqrt3+1)<\sqrt3/2$.

* If $R<1/\sqrt3$ then $a>\sqrt3=3\rho$. In physical units the open concentric annulus $(\rho,a-\rho)$ is wholly in the exterior. An exact unit equilateral triangle with vertices $d+\rho e^{2\pi i k/3}$, $k=0,1,2$, where $d>\rho$ is sufficiently close to $\rho$, lies in this annulus: its largest vertex radius is $d+\rho<a-\rho$, and its other two radii are $\sqrt{d^2+\rho^2-d\rho}>\rho$. Rotate it a full turn about 0. Its outward vertex then traces a monochromatic circle of radius $d+\rho>1/2$, containing a unit chord. Contradiction.
* If $1/\sqrt3<R\le\sqrt3/(\sqrt3+1)$, use $L=1>R$. Then $p_1(\pi/6)=\sqrt3/2-\sqrt{R^2-1/4}<R=\sqrt3\delta$, since $R<\sqrt3/2$ and squaring the comparison $\sqrt{R^2-1/4}>\sqrt3/2-R$ is exactly $R>1/\sqrt3$. This supplies a pure collar of physical radius close to $\rho>1/2$, again impossible.
* At $R=1/\sqrt3$, $\delta=1/3$, take $L=1$. The full $30^\circ$ modulus test reaches equality, so use a shorter angular sweep. Let $0<\phi_0<\pi/6$ satisfy $\sin\phi_0=1/3$, $\cos\phi_0=2\sqrt2/3$. Formula (3) gives $p_1(\phi_0)=\sqrt2/3<\sqrt3\delta$. All branch angles through $\pm\phi_0$ are feasible. Along the wedge directions within $\phi_0$ of its axial bisector, align the bisector as in §3. For every remaining wedge direction through the endpoint $30^\circ$, use the branch pose at $\phi_0$ on that side: the angle from the target radial direction to either patch shift is at most $60^\circ-\phi_0$, and
$$
             p_1(\phi_0)=\frac{\sqrt2}{3}
             < 2\delta\cos(\pi/3-\phi_0)
             = \frac{2\sqrt2+\sqrt3}{9}.
$$
Thus the boundary-radius target is strictly within distance $\delta$ of both shifted patch centers; the same holds in a uniform inner radial collar. The negative-angle branch is reflected. Each entire $60^\circ$ wedge is consequently in one hue of that connected branch, as before, and rotating the reference geometry joins all six wedges. The resulting pure collar has a physical unit chord.

This covers every equality of the parameter partition. The two palette triples and the geometric disk interiors/exterior are the only architectural restrictions.

## Optional weak-measurable scope

A weak measurable selector for these two triples on the exact strict domains transfers to an ordinary selector on those domains by finite translation compactness. On any finite unit graph supported there, small common translations preserve all interior chart memberships. Every fixed exact unit direction has a null failure set by $L^1_{\rm loc}$ translation continuity of the monochromatic correlation, since the failure is product-a.e. null. Choose a common generic translate and then compactness. Hence the same impossibility holds in the weak case; exceptional seam ownership is irrelevant.
