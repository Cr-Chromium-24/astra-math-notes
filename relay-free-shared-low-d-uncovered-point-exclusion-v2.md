# The low-D shared-private branch has an uncovered open patch

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

Work in the same fixed dense-open proper six-hue sample without a genuine short relay as in [the shared-private, h-present third-return dichotomy](relay-free-shared-third-high-or-robust-return-v1.md). Retain its notation
```
Y=0, X=e_0, U=e_{60}, V=e_{300}, R=e_θ, P=X+R, q=V+R,
```
with (60<θ<120), and (D=X+e_{θ+60}), (E=X+e_{θ+120}). All angles are degrees; (e_s) is the unit vector of angle (s). Same-hue closed classes have diameter at most one and distinct classes of any one hue are separated by at least one. In particular, strict subunit proximity to a known site forces its class for that hue, and a strict superunit distance to a member of that class excludes the hue if it is otherwise anchored in that class.

Suppose the low-D alternative holds, so the exact robust list at D is hct. We use the following checked consequences, all in the same sample:
* (a_G=a_Y) for (G=e_{θ+60}), the first endpoint of the a_Y arc on the robust circle about (R) ([arcs-and-cutoff v2, first arc](relay-free-shared-low-d-arcs-angle-cutoff-v2.md)).
* (b_V=b_Y, c_U=c_Y, h_q=h_Y); and (r_E=r_X) by the entire E-to-X arc in the low-D third-return dichotomy.
* The whole circular arc on (Γ_P) from (D) to (q) is in (t_X) by [the shared order-four return and robust-primary theorem](relay-free-shared-return-four-and-robust-primary-v1.md), in the same h-present branch. In (P+e_s) coordinates, this arc is the interval (θ+120 ≤ s ≤ 240); it is nondegenerate since (θ<120). In particular, it leaves D with increasing angle.

No acute-angle bound, remote-a arc about D, or additional condition on hue exclusivity is used.

Put (Z_0=G+V). Since the shorter bearing separation between (G) and (V) is (240-θ), strictly between (120°) and (180°), their vector sum has bearing (θ/2+180) and length (2cos(120-θ/2)), strictly between zero and one. In particular (Z_0) is strictly inside the Y disk and has strictly negative horizontal coordinate, hence is strictly farther than one from X. We have
```
|Z_0-G|=|Z_0-V|=1;  Z_0-q=G-R=e_{θ+120}.
```
For each of C=G,V,q, the derivative at ε=0 of |(1+ε) Z_0−C|² is 2 Z_0·(Z_0−C). Thus all three unit distances become strictly superunit upon replacing (Z_0) by (Z=(1+ε) Z_0) with (ε>0). For G and V the dot products of (Z_0) with the respective outgoing vectors (Z_0-G=V) and (Z_0-V=G) are both (|Z_0|^2/2>0). For q, the dot product is positive because the bearing difference of (Z_0) and (Z_0-q) is (60-θ/2 ∈ (0,30)).

The remaining strict distance tests already hold at (Z_0) and therefore persist for sufficiently small (ε>0):
1. Since (V-U=-√3 e_{90}), we have
```
|Z_0-U|^2=4-2√3sin(θ+60)>1.
```
Here (θ+60) lies strictly between (120°) and (180°).
2. Since (G-e_{θ+120}=R) and (V-X=-U), we have
```
Z_0-E=R-U;  |Z_0-E|=2sin((θ-60)/2)<1.
```
3. There is a fixed point (T_*) on the interior of the actual (t_X) arc (D) to (q) with (|Z_0-T_*|<1). Indeed (Z_0-D=V-X=-U=e_{240}) is a unit vector. The arc's tangent in the increasing direction from (D) has bearing (θ+210). Its strict projection onto (Z_0-D) is positive, since the difference of these bearings is (θ-30 ∈ (30,90)). Differentiating squared distance along the arc gives a strictly negative derivative at (D), so a sufficiently near interior arc point has the claimed distance.

Consequently (Z) with sufficiently small positive (ε) lies strictly inside the Y disk and strictly outside the closed X disk, has strict superunit distances to (G,V,U,q), and is strictly subunit from (E,T_*). If any of (a,b,c,h) occurs at (Z), strict subunit distance to Y anchors it in the corresponding Y class. The four strict superunit distances to (G,V,U,q), respectively, then exclude these four hues. Likewise (r,t) would be in the X classes by strict subunit proximity to (E,T_*), respectively, and are excluded by the strict superunit distance to X. This excludes all six closed supports at (Z), contradicting that they cover the plane. In fact the same strict inequalities define an open patch around (Z).

Thus the low-D alternative is impossible in this shared-private h-present branch. The only remaining D alternative is the exact order-four list acht, giving a third distinct actual high neighbor of X, in addition to V and P. This does not exclude that remaining alternative or the distinct h-free-P or disjoint-private branches. It makes no global conclusion about the unrestricted planar six-color problem.
