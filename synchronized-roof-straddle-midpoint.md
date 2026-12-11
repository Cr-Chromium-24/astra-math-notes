# Synchronized matching switches yield open roof patches without any tangent assumption

Private proof, distinct from the purely one-center ordinary radial shell model. The proof requires the synchronized **pose continuum** from the common-matching framework and needs no differentiability or conull genuine opens.

Let $C$ be a nontrivial compact support continuum in $\bigcap_{i\in S}F_i$ for a dense genuine-open weak proper sample, with $S$ exactly two distinguished labels (other supports at individual points are not excluded). Suppose the four other labels form two disjoint matching edges $ab,cd$ in the common rooted link for $S$, with no other common edge. Assume a nondegenerate compact continuum $Z\subset C\times S^1$ of limiting poses on which two fixed opposite branch words $w,w'$ are in the adjacent closures: $w$ alternates $a,b$, and $w'$ alternates $c,d$. Every exact rim slot $p_j(z)$ then belongs to $F_{w_j}\cap F_{w'_j}$, for every $z\in Z$. This is the output of the usual synchronized Baire/chain-and-rectangle argument when both branches are genuinely seen at the same center (partition by the two branches, then stabilize the two closed word types on a subcontinuum). Nothing here presumes independent rim switches.

**Conclusion.** Some genuinely open point on the radius-$\sqrt3$ circle of an actual generic flex center $x\in C$ has one of the two distinguished labels in $S$. More strongly that circle intersects a strict open planar region disjoint from all four residual closed supports. The construction can be carried out with arbitrarily short secants of $Z$, though no universal roof angular mass is claimed.

## 1. The midpoint of any sufficiently short nonzero pose secant

Take two distinct $z_+,z_-\in Z$ as close as desired and unwrap their angles in one local interval. Write
$$
z_\pm=z_0\pm\rho(v,\omega),\qquad |v|^2+\omega^2=1,\quad\rho>0 .
$$
The midpoint pose $z_0=(x_0,\theta_0)$ is **not** required to lie in $C\times S^1$. Set $\kappa=\pi/3$, $u_j=e^{i(\theta_0+j\kappa)}$, and take the nominal outer roof $q_j=x_0+u_j+u_{j+1}$. The exact rim maps are $p_j(x,\theta)=x+e^{i(\theta+j\kappa)}$. At the midpoint $q_j$ is unit from $p_j,p_{j+1}$. Uniform Taylor expansion in the scalar angle gives
$$
\begin{aligned}
|q_j-p_j(z_\pm)|^2-1
&=\mp2\rho\big(v\cdot u_{j+1}+\tfrac{\sqrt3}2\,\omega\big)+O(\rho^2),\\
|q_j-p_{j+1}(z_\pm)|^2-1
&=\mp2\rho\big(v\cdot u_j-\tfrac{\sqrt3}2\,\omega\big)+O(\rho^2).
\end{aligned}
$$
The error constants are uniform in the normalized secant and the angle, since the circular maps have bounded second derivatives. These formulas express a **strict two-base-slot straddle**, whenever the two linear coefficients are bounded away from zero.

We can in addition make this roof transverse to the **center** motion itself when $v\ne0$: require also
$$
(u_j+u_{j+1})\cdot\widehat v\ne0,\qquad \widehat v=v/|v|.
$$
Here is the exact combinatorial selection. For fixed $v\ne0$ write $T=\{j:v\cdot u_j=(\sqrt3/2)\omega\}$; $|T|\le2$. The bad indices for the two base coefficients are precisely $T\cup(T+2)$ modulo 6, since $u_{j+3}=-u_j$. If $|T|\le1$, at least four indices survive the base conditions and at most two fail the center test. If $|T|=2$, up to cyclic reference and reversal the index separations are 1, 2, or 3:
- For separation 1, $v$ is parallel to the sum of the two corresponding unit vectors. No roof vector is perpendicular to $v$, since the roof vectors' six bearings are all separated by $60^\circ$ and include the bearing of that sum. Two adjacent good indices remain.
- For separation 2, take $T=\{0,2\}$ after cyclic shift. The good indices are $1,3,5$. At most one of these has roof vector orthogonal to $v$ (the zero bearings of a nonzero planar linear form, if both realized, are opposite, and the three good indices have no opposite pair).
- For separation 3, take $T=\{0,3\}$. Then $\omega=0,\ v\perp u_0$, and good indices $1,4$ have roof vectors parallel to $v$.

In all cases at least two indices meet all three conditions. For uniformity write $v=\lambda\widehat v$ with $\lambda\ge0$, $\lambda^2+\omega^2=1$, and allow any unit $\widehat v$ also at $\lambda=0$. At $\lambda=0$ both base coefficients are nonzero constants in $j$, and at most two center dot tests vanish. The function taking the **second largest** over the six indices of the minimum of the absolute three coefficients is continuous and positive on this compact parameter set, hence has a fixed positive minimum. For $\rho$ sufficiently small we therefore have both strict base slot straddles. There is also a center straddle when $v\ne0$, since the exact formula is
$$
|q_j-x_\pm|^2-3=\mp2\rho (u_j+u_{j+1})\cdot v+\rho^2|v|^2 ,
$$
and the first term dominates uniformly using the normalized center dot coefficient. If $v=0$, the shared center already has $q_j$ at radius $\sqrt3$.

## 2. Turn the strict inequalities into a genuinely observed roof hue

For either selected index $j$, the actual connected images $p_j(Z)$ and $p_{j+1}(Z)$ respectively have a point strictly below and strictly above unit distance from $q_j$. Distance is continuous on either connected image, so every sufficiently nearby planar point has an actual exact unit neighbor in each image. The two images sit in the two pairs of closed supports
$$
F_{w_j}\cap F_{w'_j},\qquad F_{w_{j+1}}\cap F_{w'_{j+1}}.
$$
Their label union is precisely the four residual hues because both words alternate disjoint edges. Open-to-closed unit-freedom rules out every corresponding genuine open hue at every point in this roof patch. The patch is open, so it misses their **closed supports** as well. Only the distinguished pair $S$ remains there.

When $v\ne0$, the center projection of $Z$ is a connected subset of $C$, and its two exact points $x_\pm$ straddle the distance $\sqrt3$ from $q_j$. Thus some $x\in C$ has $|q_j-x|=\sqrt3$. This is immediate for $v=0$. Since the roof patch is open, all sufficiently nearby centers still have some points of their radius-$\sqrt3$ circle in it (translate the exact initial radius vector). By density we may choose one such center generic in $C$ for the genuine-mark Baire theorem. The radius-$\sqrt3$ circle through the open patch then has a nonempty open interval of genuine hue from $S$. In particular this roof observation can be made in a genuinely marked diamond pose.

## 3. Exact m90043 application and limitation

Under the earlier 2-connected robust support theorem and the audited incompatibility filters, mask $90043$ has compulsory common-support pair $56$: all seven edges of its candidate graph meet a degree-two vertex. On its $56$ continuum the matching branches are $\{1,4\}$ and $\{2,3\}$; the two respective internal pairs $14,23$ admit no common-support continuum by the prior filters. The common-matching synchronization argument therefore supplies a center with true words in both branches, and the branch-separated pose-class argument produces the $Z$ above.

Consequently some genuine roof on an actual generic flexible $56$ root uses $5$ or $6$. This condition is **not** encoded by the exact ordinary four-circle model in [90043-four-circle-complete-flexible-barrier.md](90043-four-circle-complete-flexible-barrier.md), whose every roof avoids both $5,6$. The new theorem identifies a genuine analytic constraint beyond those exact finite or radial palette constraints. It does not force both distinguished labels on one circle, a unit pair between them, an exact pair of the selected roof patches at distance one, or a contradiction to mask $90043$.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
