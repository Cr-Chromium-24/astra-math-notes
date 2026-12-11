# The last aligned checkerboard cannot complete the central transverse backbone

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

This closes the remaining case of the [frozen-backbone analysis](detuned-hex-backbone-half-fill-and-corner-handoff.md). Fine coordinates have unit norm $Q(a,b)=a^2+ab+b^2=4$, with central phases $A=(0,0),B=(1+\epsilon,0),C=(\alpha,1)$, $\alpha=(1+\epsilon)/2$. Write $t=1-\alpha$.

**Theorem.** On the whole interval $0<\epsilon\le\sqrt5-2$, the fixed stock words $A=0123,B=0453,C=1452$ in index-parity order $2(i\bmod2)+(j\bmod2)$ have no proper ordinary or weak six-selector. In this theorem **the selector is completely unrestricted**: in particular neither the C-free backbone nor either C half is frozen. Combined with the prior matching classification, no selector with any primary parity matching and arbitrary C tile labels can keep the universal U/V choice on the C-free backbone over this interval. This last implication only concerns that specific backbone choice; the general low-shift arbitrary-C/primary-union-five-or-six case remains open.

The exact mechanism is a binary corner transport over an actual unit diagonal, a second forced transfer into a neighboring mixed chart, and an exact common-hue unit edge. There is no computation-driven discovery grid in the proof.

## 1. The binary corner ears are forced

A C tile of parity 1 or 2 is **B-aligned**, meaning $C_{ij}$ has the hue of $B_{ij}$. Use the local coordinates $(x,h)$ relative to its center $(\alpha+2i,1+2j)$. Consider the open upper-left corner
$
           (x,h)=(-1+u,h),\qquad u>0,\ h>0,\ u+h<t.
$
It is inside the upper C half. It sees only the C hue $B_{ij}$ and the other B hue $B_{i-1,j+1}$. Indeed in that upper half the current primary row is $j+1$: $A_i$ would require $x>-\alpha-h$, whereas $u+h<t=1-\alpha$ forces the opposite. The previous A is farther left and the next farther right. The only B interval reaching this corner is from $B_{i-1,j+1}$, with section $\alpha-2-h<x<-t$; the corner lies strictly in it. The two B labels differ because the offset has parity $e+f$.

The exact **unit translation** $(2,-2)$ sends this corner onto the same corner of the B-aligned $C_{i+1,j-1}$. The two available names are the same and swap their two roles: $B_{i+1,j-1}=B_{i-1,j+1}$ by primary parity, while the second chart's other B offer is $B_{ij}$. The union of the two open charts has just those two labels. At each point choose two nearby nonparallel unit directions into its translated chart. The two out-and-back walks with independently varying return angles have rank-two endpoint variation, and all memberships are strict. Thus every point of the first chart has a neighborhood with the same hue by even-walk parity. Connectedness makes the first corner monochromatic.

At $u=h$ with $0<h<t/2$, its C hue is forbidden. Reflect the geometry by $(a,b)\mapsto(1+\epsilon-a,-b)$ and translate to the corresponding A-only cap above; in C-centered horizontal coordinates the near and far cap closure vertices are $(-t,2)$ and $(-1,3)$, and the reflected test point is $(1-h,1-h)$. The respective displacements can be taken as $(1-h+t,-1-h)$ of $Q<4$ (opposite signs, both magnitudes less than 2), and $(2-h,-2-h)$ of $Q=4+3h^2>4$. Use strict interior cap points then a segment to obtain a true unit neighbor. Thus the whole corner must choose the *other* B offer.

Equivalently every B-aligned C tile, using its own center as origin, has this **forced ear** in its own label:
$
                      E_B=\{(1+u,-2+h):u,h>0,\ u+h<t\}.
$
It is the corner just proved of the next B-aligned tile with index shift $(1,-1)$. The isometry
$
                  J_1(a,b)=(2\alpha+2-a,\ 2-b)
$
rotates the geometry, exchanges A/B, and preserves the label rules under $0\leftrightarrow3,\ 1\leftrightarrow5,\ 2\leftrightarrow4$. It exchanges the two C alignment types. Consequently every A-aligned C tile has the reflected forced ear
$
                      E_A=\{(-1-u,2-h):u,h>0,\ u+h<t\}
$
in its own hue.

## 2. A second corner transfer forces B-exclusive points

Take $C_{0,0}$ of hue 1 (A-aligned), with $C_{0,1}$ of hue 4 (B-aligned) above. In coordinates relative to $C_{0,1}$ consider
$
                         S_B=(1-r,-2+s),\qquad 0<s<r<\delta<t,
$
where $\delta$ will be sufficiently small. Relative to $C_{0,0}$ this is $(1-r,s)$. The only offers are $C_{0,0}$ of hue 1 and $B_{0,1}$ of hue 4. For the geometry, the point lies inside the upper C hex since $s<r$; in the current primary row its A candidates both fail (the abscissa is between their sections because $r,s<t$), and it is strictly in $B_{0,1}$.

The A ear $E_A$ at $C_{0,0}$, already forced hue 1, has closure vertices $(-1,2)$, $(-1-t,2)$. Relative to the test point the first gives displacement $(2-r,-2+s)$, strictly near. The second converges as $r,s\to0$ to $(2+t,-2)$, with $Q=4+2t+t^2>4$. Therefore choose $\delta>0$ so that the second is strictly far throughout the displayed open wedge; interior approximation and interpolation give an actual unit neighbor of hue 1. Every point of this connected wedge $S_B$ is consequently forced hue 4.

Still relative to $C_{0,1}$, every strict point sufficiently close to $(1,0)$ has a unit neighbor in $S_B$. At the limiting target $(1,0)$, take the same small $r\in(0,\delta)$ and use $s=r/4$ and $s=3r/4$. The signed squared distances are $r+13r^2/16>0$ and $-r+13r^2/16<0$, respectively, since the displacement is $(r,2-s)$. By continuity both signs hold near the limiting target. The segment within $S_B$ gives the unit edge, so hue 4 is banned there.

## 3. The common hue is forced on a reflected unit pair

For sufficiently small $\eta>0$, put $u=1+\eta$ and
$
                    \rho=\frac{u+\sqrt{4-3u^2}}2.
$
Then $0<\rho<1$, $\rho\to1$, and $u^2-u\rho+\rho^2=1$. Relative to $C_{0,1}$ take $z=(1-\eta,\rho-1)$, a strict interior point in its lower-right corner. The only offers are $C_{0,1}$ of hue 4 and $A_{1,1}$ of hue 3. Indeed in absolute coordinates $z=(\alpha+1-\eta,2+\rho)$. It is above the end of the current B section $a=2\alpha+1-\rho$ and below the left edge of the next B section, for small $\eta$; it lies strictly in the A section with index $i=j=1$. The previous transfer bans 4, so $z$ has hue 3.

The reflection about $(\alpha+2,2)$,
$
                  I(a,b)=(2\alpha+4-a,4-b),
$
is another symmetry of these exact stock words up to the permutation $(14)(25)$, fixing 0 and 3. This is checked from the index parities: it exchanges A and B without flipping their index parities and flips the vertical C parity only. It therefore transfers the finite forcing argument at $z$ to $I(z)$, which is also forced hue 3, without assuming symmetry of the unknown selector. Relative to this reflection center, $z=(-u,\rho)$, $I(z)=(u,-\rho)$, so their displacement has $Q=4(u^2-u\rho+\rho^2)=4$. This is the contradiction.

All witnesses are strict and the open-chart rigidity gives finite walks, so the forcing proof unfolds into a finite strict contradiction. A generic sufficiently small common motion meets every weak rule of such a witness. The same finite proof also survives a small perturbation of each of the two stock translations at any fixed parameter in the interval. It makes no statement about $\epsilon=0$, where the C-only lobes vanish and the preceding backbone-classification step need not apply.
