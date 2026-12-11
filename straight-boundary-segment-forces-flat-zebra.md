# A long straight boundary segment forces flat zebra without an assumed period

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $X,Y$ be disjoint regular-open plane sets with dense, conull union, each avoiding all-open monochromatic unit equilateral triangles. Write $\Gamma=\mathbb R^2\setminus(X\cup Y)$. **If $\Gamma$ contains a straight segment of length at least 2, the two macros are the standard alternating parallel horizontal bands of width $h=\sqrt3/2$, up to a rigid motion.** In particular no proper three-plus-three fine refinement of these macros exists. The conclusion also applies to a measurable binary NAE partition if its [genuine open representatives](arbitrary-measurable-binary-nae-genuine-opens.md) have such a boundary segment. No actual macro period or other boundary regularity is assumed.

## 1. A transverse rotation test and segment growth

For a root $p$ interior to a straight boundary segment, start at $q=p+v$ unit from $p$ and rotate the spoke to $v'=R_{\pm\pi/3}v$. If $q$ is in true macro $X$ and $v'$ is not perpendicular to the segment, then the target $p+v'$ is in true macro $Y$. Indeed vary the target slightly and solve for a nearby unit root on the segment by strict near/far straddling in its longitudinal direction. The corresponding source remains in $X$; the entire neighborhood of targets therefore avoids $X$, by the boundary-root NAE test, and belongs to the opposite regular open. The analogous assertion holds with $X,Y$ reversed. Whenever both spoke directions are transverse, reversal makes this an exact exchange of the two genuine labels, with $\Gamma$ exchanged with itself. A boundary-to-boundary rotation only needs transversality of the original spoke: if the rotated target were open, apply the open-to-open implication in reverse.

Put the initial segment at height zero with abscissa interval $[A,B]$, $B-A\ge2$, and set $\kappa=\pi/3$. Horizontal unit pairs within this interval, with true boundary roots in its interior, give the intervals $[A+1/2,B-1/2]$ at heights $h$ and $-h$, by rotation and closure at the endpoints. In the upper row, use the unit contacts $p=(x,0)$, $q=(x+1/2,h)$ for $A\le x\le B-1$. Rotating about $p$ through $+\kappa$ gives $(x-1/2,h)\in\Gamma$, hence the interval $[A-1/2,B-3/2]$ there. Similarly the unit contacts $q=(x-1/2,h)$ for $A+1\le x\le B$ rotate to $(x+1/2,h)$, giving $[A+3/2,B+1/2]$. Interior contacts are transverse to the zero row, and endpoint values follow by closedness. When $B-A\ge2$, these three intervals overlap or meet, so the row $h$ contains the whole interval $[A-1/2,B+1/2]$. The same reasoning reflects to the lower row. Starting with the enlarged interval at row $h$ and growing its lower neighbor gives $[A-1,B+1]$ in row zero. Iteration makes the entire straight line $y=0$ a subset of $\Gamma$.

## 2. A full boundary line enforces horizontal purity

Suppose $L_0=\mathbb R\times\{0\}\subseteq\Gamma$. Fix a height $|y|<1$, set $y=\sin\theta$, $-\pi/2<\theta<\pi/2$, and $a=\cos\theta>0$. The point $(x,y)$ is reached from roots $(x-a,0)$ and $(x+a,0)$ in spoke directions $\theta$ and $\pi-\theta$, respectively. For $j\in\{+1,-1\}$ put
$
       y_j=\sin(\theta+j\kappa),\qquad
       D_j=\cos(\theta+j\kappa)-\cos\theta .
$
Turn through $j\kappa$ from the first root and through $-j\kappa$ from the second. The targets are $(x+D_j,y_j)$ and $(x-D_j,y_j)$. Exclude the finite angles with a nontransverse relevant spoke. Section 1 gives the exact three-status relation at these two targets: they have the opposite genuine label to that at $(x,y)$, or both are boundary if it is boundary. In particular the horizontal status trace at height $y$ has periods $2D_+$ and $2D_-$: compare the two routes from $x$ and $x+2D_j$ to their common $x+D_j$ target.

The ratio of the two periods is irrational except at countably many heights, since
$
                   \frac{D_+}{D_-}
          =\frac{-\tfrac12\cos\theta-h\sin\theta}
                 {-\tfrac12\cos\theta+h\sin\theta}
$
is a nonconstant fractional linear function of $\tan\theta$ (exclude also zero denominators/periods). At every such generic height each status is invariant under a dense subgroup of horizontal translations. If the row contains a boundary point, closedness gives a full boundary row. Otherwise an open interval of a genuine phase, translated by the dense subgroup, covers the whole row. Thus the row has one status.

For any genuine point of either macro at an arbitrary height $|y|<1$, take a small vertical interval $J\subset(-1,1)$ through that point inside the same open macro. The full horizontal rows at its generic heights are then in that macro, so $\mathbb R\times J$ is contained in its closure. Regular openness puts this full strip in the macro. Thus both macros are horizontally invariant throughout $|y|<1$.

Rotating the boundary horizontal spokes at $y=0$ into the two adjacent heights gives full boundary lines $y=\pm h$, by transversality. Apply the same argument relative to each new full line; this propagates all boundary lines $y=jh$, $j\in\mathbb Z$, and horizontal invariance throughout their distance-one strips. These strips cover the plane. In particular there is now a common actual horizontal unit period, so the [shared-unit-period classification](shared-unit-period-full-zebra-classification.md) applies. Its graph prototype must be flat by horizontal invariance, and the zero boundary fixes the stack to $y=jh$. The [exact zebra refinement obstruction](all-lipschitz-zebra-no-three-refinement.md) proves the fine-color consequence.

The proof does not derive a length-two straight segment in arbitrary rough boundaries. The length 2 is the overlap threshold of this segment-growth argument, not a claimed sharp threshold for the conclusion.

For the global polygonal-boundary hypothesis, compare [Jelínek et al., *Monochromatic triangles in two-colored plane*](https://arxiv.org/abs/math/0701940). The boundary here need not be polygonal.
