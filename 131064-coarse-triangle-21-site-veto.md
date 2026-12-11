# A 21-site exact veto of a hue-6 coarse triangle in profile 131064

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

This note proves a finite marked theorem and a shorter full-profile argument. There is no claim here to an **explicit unmarked** unsatisfiable finite graph, or to an unrestricted non-six-colourable graph.

Let $G=\{1,2\}$, $B=\{3,4,5\}$, and allow precisely upper palette $M=131064$. The needed local conditions are just these: there is no unit triangle of type $6BB$, and any triangle containing both guards is $126$. Put
$
 \lambda=e^{i\pi/3},\quad \omega=\lambda^2,\quad a_i=\omega^i,\quad
 z=(5+i\sqrt{11})/6,\quad h=1-z .
$
Then $|z|=1$ and $|h|=1/\sqrt3$.

**Finite theorem.** The three designated pivots $a_0,a_1,a_2$, at mutual distance $\sqrt3$, cannot all be literal 6 on the explicit 21-site graph below. Every asserted constraint is a true unit edge or a true unit equilateral palette constraint; no non-unit edge or period is assumed.

## 1. Geometry and palette logic

The three central sites $P_i=ha_i$ form a genuine unit triangle, each unit from its associated pivot $a_i$. Suppose all three pivots were literal 6. Then no central site can be 6, and their triangle contains at most one guard. Choose $i$ such that both central sites $P_{i+1},P_{i+2}$ are in $B$. Cyclic rotation reduces the proof to $i=0$.

Write $j=1,k=2$, and use the two outer wings and their opposite roof
$
 W_j=ha_j-z,\qquad W_k=ha_k-z,\qquad p=1-2z .
$
For $l=j,k$, $(a_l,P_l,W_l)$ is a unit triangle: $W_l-P_l=-z$ and $W_l-a_l=-z(a_l+1)$, both unit. Each wing is thus a guard because its pivot is 6 and its central spoke is $B$. The wings are unit neighbors (their difference is $h(a_j-a_k)$), so they take hues 1 and 2. The roof $p$ is also unit from each wing, since $p-W_l=h(1-a_l)$. Thus $p=6$.

The sites $1,p$ are a diameter-2 pair of 6s, with midpoint $m=P_0=h$. Add only two flanks from the earlier diameter bridge,
$
 U=m+z\lambda,\qquad V=m+z\omega.
$
The triples $(m,1,U)$, $(m,p,V)$, and $(m,U,V)$ are all genuine unit triangles. If $m$ were in $B$, the first two would put both $U,V$ in $G$, contrary to their triangle with $m$. The unit neighbor $m$ of 6 is not 6, hence $m$ is a guard. Neither $U,V$ can be 6 (each touches a diameter endpoint), and neither can be a guard: it cannot use $m$'s guard hue, and using the opposite guard would require the other flank to be 6 in the triangle $(m,U,V)$. Thus both flanks are $B$.

One last point closes the obstruction:
$
 R=a_1+\bar\lambda(V-a_1)
   =\omega-i\sqrt3\,h .
$
Since $V-a_1=h(1-\omega)$ is unit, $(a_1,V,R)$ is a genuine unit triangle. Its pivot 6 and $B$ flank force $R$ to be a guard. But $\omega^2+i\sqrt3=\omega$, so
$
 R-P_2=z\omega,\qquad W_k-P_2=-z.
$
These unit vectors differ in direction by $60^\circ$ and hence $(P_2,R,W_k)$ is a genuine unit triangle. It has a $B$ and two guards, impossible. This finishes the marked contradiction for side 0, and cyclically for every choice of side.

## 2. Exact point list and check

Use the union of the three $a_i$, the three $P_i$, and the following points for each $i$ (subscripts modulo 3):
$
\begin{gathered}
 W_{i,j}=h a_j-z a_i\quad (j=i+1,i+2),\qquad p_i=(1-2z)a_i,\\
 U_i=(h+z\lambda)a_i,\qquad V_i=(h+z\omega)a_i,\qquad
 R_i=a_{i+2}+z(a_{i+1}-a_{i+2}).
\end{gathered}
$
The $U_i$'s already occur among the wings: $U_i=W_{i+2,i}$. Thus the nominal sum of 24 role positions has exactly 21 distinct sites. An exact all-pairs replay ([JavaScript replay](verify_131064_coarse_triangle_veto.js), run with `node verify_131064_coarse_triangle_veto.js`) checks 57 true unit edges and 25 true equilateral triangles, including every required edge and triangle above. It uses integer squared-norm arithmetic in $\mathbb Q(\sqrt{33})$, no search.

## 3. Simpler profile exclusion; remaining finite extraction gap

Any actual $12$ unit edge gives two literal 6 roofs. At a literal-6 unit rim each $B$ pair of consecutive spokes is forbidden. If the rim contains three consecutive guards, the two consecutive $12$ braces give two further literal 6 roofs, and together with the center these are precisely a coarse equilateral triangle of side $\sqrt3$. The 21-site veto forbids this. Thus any active rim must read $GG B GG B$ up to shift: no consecutive $B$'s, no three consecutive $G$'s, and at least one $GG$ leaves exactly that cyclic shape. Its opposite brace is another $12$, giving an indefinitely straight rail.

This implication works at almost every pose of any weak measurable $M$ sample, by applying the fixed finite 21-site geometry at the finitely many possible rooted bends. The existence of positive $12$-pose mass follows by merging 1 and 2 if that mass were zero, contradicting the known no-weak-five theorem. The standard straight twin-rail angular-overlap contradiction (see [the straight two-rail argument](131064-straight-two-rail-mono-guard.md)) now applies directly, with **no dense-open preparation or pose-isolation argument**: at a typical roof center, a positive angular set of starting $12$ braces would force straight rails of all lengths, and two angles separated by the exact unit chord on their length-$n\sqrt3$ terminal circle give a literal $66$ unit pair. One may choose odd $n$ throughout. The ordinary colour case follows from palette-preserving ordinary-to-weak transfer. This is a shorter proof of the [previously proved complete profile exclusion](131064-full-rail-profile-exclusion.md), not a different profile.

For a finite formulation, any explicit two-rail host with its two incoming braces prescribed $12$ can now have the 21-site veto appended at each possible bend, making the host unsatisfiable under just those brace pins and $M$, without any external forbidden-mark rules. It does not force those two braces to be $12$ in an arbitrary colouring of the finite host. Indeed the canonical odd-angle templates still fit inside the previously described dyadic four-colourable field, and the complete four-label subpalette of $M$ prevents an unmarked contradiction there. The remaining explicit finite problem is to force the triggering marks with genuinely new geometry or an appropriate external host, not to improve the 21-site veto's conditional soundness.
