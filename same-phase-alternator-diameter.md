# The full diameter gap for same-phase alternators

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the hypotheses of [the same-phase gap](same-phase-alternator-gap.md): $F=\overline O$ for an open set avoiding distance one; on a common dense open set of **absolute bearings**, invariant under shift by $\kappa=\pi/3$, a locally constant bit $h$ flips under this shift, and bit one places the two centers' rim points in $F$. Bit zero need not mean absence.

**Theorem.** Distinct same-phase centers are at distance **at least two**.

In particular, if a hue alternates at all three sites of a two-step unit path with distinct sites, that path is straight and its midpoint belongs to $F$. Consequently, at a center alternating but lacking the hue, at most one unit neighbor can alternate that same hue. These conclusions concern one hue, independently of any palette or minimization hypotheses.

## 1. Two bit-reversing angular maps

By the [previous theorem](same-phase-alternator-gap.md) it suffices to exclude $\sqrt3<d<2$. Put the centers at $0,d$ in complex coordinates and write $e_t=\exp(it)$, $\gamma=\arccos(d/2)$, $J=[-\gamma,\gamma]$. Thus $0<\gamma<\kappa/2$. Use the same unit-vector transfers
$$
   s(t)=\arg(d-e_t)+\arccos(|d-e_t|/2),\qquad
   u(t)=\arg(d-e_t)-\arccos(|d-e_t|/2),
$$
so $e_t+e_{s(t)}+e_{u(t)}=d$. Both maps preserve the bit on generic pairs, by §1 of the previous proof: conflicting bits would give two unit-separated $F$-arc points, with a transverse incidence to at least one arc.

Set
$$
                     A(t)=s(t)-\kappa,\qquad B(t)=u(t)+\kappa .
$$
These are decreasing real-analytic diffeomorphisms of $J$ onto itself, interchanging the endpoints. Indeed $0<|d-e_t|\le1$, with equality to 1 only at the endpoints, and $d-e_{\pm\gamma}=e_{\mp\gamma}$. In particular,
$$
 A(t)>B(t)\qquad(-\gamma<t<\gamma).
$$
Differentiating the three-vector identity gives
$$
              s'=-\frac{\sin(t-u)}{\sin(s-u)},\qquad
              u'=\frac{\sin(t-s)}{\sin(s-u)}.
$$
Here $2\kappa\le s-u<\pi$. Neither numerator vanishes: opposite summands would force $d=1$, and equal summands involving $e_t$ would require $\cos t=(d^2+3)/(4d)<d/2$, impossible on $J$. Both derivatives are negative at zero, hence throughout, including the endpoints. The formulas and inverse function theorem give analyticity up to and across both endpoints.

Each of $A,B$ **interchanges** the two pure bit sets in the open interval $J^\circ$. As before, these are interiors of the closures of the generic bit sets, taken relatively. Indeed, on the dense open set where source and target are generic, the bit flips because of the additional shift by $\kappa$. A homeomorphism carries the closures onto the opposite closures by density in each generic open bit set, and hence also their interiors. Both pure sets are nonempty since their union is dense and they are interchanged.

## 2. A contraction and an ordered map

Define two increasing diffeomorphisms of $J$:
$$
                      H=A\circ B^{-1},\qquad K=A^2 .
$$
They preserve the pure sets individually. The strict order $A>B$ gives $H(t)>t$ throughout $J^\circ$, so every interior point tends to $\gamma$ under forward $H$-iteration. In particular no pure interval can extend all the way to $\gamma$: that bit would then be pure everywhere by inverse invariance, a contradiction.

At the right endpoint the derivative of $K$ is
$$
 \rho=K'(\gamma)=A'(\gamma)A'(-\gamma)
   =\frac{\sin(\kappa+2\gamma)\sin(\kappa-2\gamma)}{\sin^2(2\kappa)}
   =1-\frac{\sin^2(2\gamma)}{\sin^2\kappa}\in(0,1).
$$
Thus $K$ attracts a right-end neighborhood, but it also has an interior fixed point, namely the fixed point of the decreasing map $A$.

## 3. The commutator cannot move the shrinking pure intervals

Let $L=H^{-1}K^{-1}HK$, with composition read from right to left. It preserves each pure set and is analytic on the closed interval in the sense above. All factors fix $\gamma$, and their derivatives cancel there, so
$$
                 L(y)-y=O((\gamma-y)^2)\quad(y\uparrow\gamma).
$$
Choose $0<a<\rho<b<1$ with $b^2<a$, and a sufficiently small interval $[\gamma-\epsilon,\gamma]$ on which $a\le K'\le b$. It maps into itself; every point other than $\gamma$ moves strictly right.

Choose a nondegenerate closed segment $D$ in a single pure component $I$ inside that neighborhood, meaning $D\subset I\cap(\gamma-\epsilon,\gamma)$. Such a segment exists by density. Its right component endpoint $x=\sup I$ lies strictly below $\gamma$ by §2. The interval $K^n(D)$ has length at least $a^n|D|$ and is within $b^n\epsilon$ of $\gamma$. On this interval the displacement by $L$ is $O(b^{2n})$, less than half its length for all sufficiently large $n$. Hence $L(K^n(D))$ meets $K^n(D)$, by considering its midpoint.

Since $K^n(I)$ and $L(K^n(I))$ are maximal components of the same pure set, they must agree. Thus $L$ fixes their right endpoint $K^n(x)$ for every sufficiently large $n$. These are distinct and converge to $\gamma$. Analyticity across $\gamma$ forces $L$ to be the identity, hence $H,K$ commute. This is impossible: the $H$-orbit of the interior fixed point of $K$ would consist of fixed points of $K$ tending to $\gamma$, although $K$ moves every point sufficiently close to that endpoint strictly right. This proves the diameter gap.

## 4. The two-step consequence

If the same hue alternates at $q,p,r$, with $q,r$ distinct unit neighbors of $p$, the generic absolute-bearing flags at $q,r$ agree: each is opposite that at $p$, by transverse noncontact and the antipodal flip. The theorem and the triangle inequality give $|q-r|=2$, so $p$ is the midpoint. At any common generic bearing sufficiently close to $q\to p$, either the $q$-rim point in that bearing or the $r$-rim point in the antipodal bearing is in $F$, since those flags are complementary. Taking a limit puts $p$ in $F$.
