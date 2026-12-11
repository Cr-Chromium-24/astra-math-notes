# No full Euclidean circle in a genuine binary NAE boundary

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $X,Y$ be disjoint regular-open subsets of the plane with conull union, and suppose neither contains all vertices of a unit equilateral triangle. Then their common boundary $\Gamma$ contains **no complete circle of any positive radius**. The large-radius case follows from the [boundary rotation-seed veto](binary-boundary-unit-pair-rotation-veto.md); the small-radius case uses an angular period forced by the two exact roots on a known boundary circle, with no surrounding-annulus hypothesis.

For radius $s>1/2$, take two boundary points on the circle at unit distance. Their radial directions are not collinear with its center, and the full circle supplies both simultaneously rotating arcs. This is a forbidden rotation seed. Below assume $0<s\le1/2$ and the circle is centered at $0$.

Fix $1-s<R<1+s$. The test point $q=(R,0)$ has two distinct unit roots on the circle, $p_\pm=(a,\pm b)$, where
$
        a=(R^2+s^2-1)/(2R),\qquad b=\sqrt{s^2-a^2}>0 .
$
Their spokes to $q$ are both transverse to their boundary-circle tangents: the corresponding signed cross products with the root radial vectors have magnitude $Rb>0$. Turn the spoke about $p_+$ counterclockwise by $60^\circ$, and about $p_-$ clockwise by $60^\circ$. The two targets are mirror points $z_+,z_-$ with
$
                  z_+=\big((R+a)/2+h b,\ b/2+h(R-a)\big),
                            \qquad h=\sqrt3/2 .
$
They have a common radius $R'$, with polar angles $+\alpha(R),-\alpha(R)$. Their coordinates in $z_+$ are positive on this radial interval. The turned spokes also are transverse to their root-circle tangents except at isolated radii: the associated cross product is real analytic in $R$, and at the upper endpoint has limit $s h\ne0$ for the plus sign. The minus sign is its reflection.

As in the [straight-boundary rotation test](straight-boundary-segment-forces-flat-zebra.md#1-a-transverse-rotation-test-and-segment-growth), a transverse rotated target of a genuine source is genuinely in the opposite macro. Vary the root along its smooth boundary circle to fit every sufficiently near target by strict near/far straddling, keeping the source in its genuine open; the target neighborhood then avoids that macro and lies in its opposite regular open. Reversing a transverse rotation gives the converse, including exact boundary-to-boundary transfer. Rotating the entire geometric argument about $0$, from any test point of radius $R$ and angle $\theta$, its two target positions of radius $R'$ and angles $\theta\pm\alpha(R)$ have opposite genuine status to the source, or both boundary if the source is boundary. Comparing the two routes to the same target proves that the status trace at radius $R$ is invariant under rotation by $2\alpha(R)$.

The analytic function $\alpha(R)$ is nonconstant: at $R\downarrow1-s$ its limit is the argument of $(1/2-s,h)$, and at $R\uparrow1+s$ it is the argument of $(1/2+s,h)$. Thus outside countably many radii $\alpha(R)/\pi$ is irrational. There the trace has one status: a boundary point has dense rotated orbit in the closed boundary, while a genuine open arc and its dense rotations cover the whole circle. Conullness of the genuine opens gives by polar Fubini a positive-length family of such radii whose full circles are genuine of one macro or the other. All these radii are $>1/2$. This contradicts the [binary NAE pure-radius obstruction](triangle-nae-null-pure-radii.md), applied to the measurable macro partition after arbitrary labels on its null boundary.

This excludes whole boundary circles; it does not exclude all individual circular arcs or establish corresponding assertions for arbitrary simple closed rough curves.

For the global polygonal-boundary hypothesis, compare [Jelínek et al., *Monochromatic triangles in two-colored plane*](https://arxiv.org/abs/math/0701940). The boundary here need not be polygonal.
