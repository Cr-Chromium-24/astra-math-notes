# A two-window degree obstruction for the unit-distance problem

This is a local statement for an arbitrary proper dense-open six-hue sample. It gives a forced degree bound in a graph of contacts, not a plane-coloring lower bound. No tiling, smoothness, local finiteness, cyclic ordering, separation, or preparation assumption is imposed.

Let the six disjoint open sets \(O_i,O_j,O_h,O_g,O_c,O_d\) have dense union in the plane, and assume no \(O_\ell\) contains a pair at unit distance. Put \(F_\ell=\overline{O_\ell}\), \(S(p)=\{\ell:p\in F_\ell\}\), and \(\Gamma_p=p+S^1\). Lists in the statement are these closed supports, not point colors. A letter on an arc means it belongs to the list of every point of the arc.

The **contact graph at p** has vertices \(S(p)\). A pair is an edge if every neighborhood of p contains a nondegenerate compact connected subset of both closed supports. Such a subset need not contain p. A true direction for a letter at p is a limiting secant direction of its connected component through p in that closed support. Use \(e_s=(\cos s,\sin s)\) in degrees.

## Theorem

Take \(x=e_0,\ f=e_{300}\), and \(0<t<b<60\). Set
\[
 m=x+e_{240+b},\quad R=x+e_{300+b},\qquad
 G=f+e_{240+b},\quad H=f+e_{300+b}.
\]
Suppose:

1. At x there are contact edges ig and hg and true directions \(i:90,\ j:30,90,\ g:210-\eta\), where \(0<\eta<30\).
2. At f the list is exactly cdg with all three contact edges, and there are true directions \(c:210,330;\ d:150,30+t;\ g:30+t\).
3. The list at m contains i,h,c and is contained in i,h,c,d. On \(x+e_{240+s}\) for all s just above b, both i,h occur.
4. For some \(0<\theta<60\), the lists at \(m+e_{b+v}\) for all v just below \(\theta\) are contained in i,h,c.

Then **c has at most one contact neighbor at m**. More precisely, there is an open two-label ci or ch subarc just below \(v=\theta\). If d occurs at m, throughout the short arm \(m+e_{b+v}\) just above \(v=0\), c is present and there are open two-label cd subarcs arbitrarily close to \(v=0\). Consequently c cannot be adjacent to d, nor can c be adjacent to both i and h.

In particular the configuration is impossible wherever the following local degree condition holds: a supported hue participating in an exact two-label open arc of its center's unit circle has at least two contact neighbors there.

## Elementary facts

* An open point of one hue cannot be unit from a closed point of that hue. Also a singleton list occurs on an open neighborhood, and that neighborhood contains no other closed hue; it is safe to enlarge each \(O_\ell\) to \(\operatorname{int} F_\ell\) since any unit pair of interior points yields a unit pair in the original opens by simultaneous small translation.
* Distances from a closed point of a hue to a connected subset of that hue cannot strictly straddle one: approximate the point by open points. In particular, a true direction at p toward a unit neighbor q confines that hue near q to the closed disk about p; an away direction confines it to the closed exterior. Opposing strict signs exclude that hue at q. A hue on an open arc of \(\Gamma_p\) excludes that hue at any transverse unit neighbor of an interior arc point: the arc strictly straddles one.
* An open arc of exact list uv on \(\Gamma_p\) makes uv a nonedge at p. Indeed take a two-label ball about an interior arc point and a connected common continuum K sufficiently close to p. The unit circles of two distinct points of K both pass through this ball, and there is a point of the ball strictly inside one and outside the other. To see this, take a point on the first circle in the ball not on the second, and perturb to the required side. This gives a forbidden straddle of both hues. Also, if a hue occurs along a whole open arc, then all sufficiently short punctured rays from p perpendicular to an interior radius of that arc exclude that hue, by the same strict straddle.
* Every point of \(\Gamma_f\) has at least one of i,j,h. Otherwise on a small subarc only c,d,g could occur. Missing any one on an open part would force the other two there (no singleton), contradicting the three edges at f. All three throughout is impossible by the preceding perpendicular-ray test at f.

## Proof

The upper arc gives the edge ih at m and true directions \(i,h:330+b\). In the window just below \(\theta\) in hypothesis 4, c is compulsory: any open gap forces an exact ih arc against that edge. Moreover for every fixed interior radius \(u=e_{b+v}\) in this window, every limiting secant of the **whole** closed c support at m projects strictly negatively on u. Indeed the two true directions of i and h project strictly positively there because \(0<v<60\). Thus i,h near \(m+u\) are confined inside or on \(\Gamma_m\). For open c points \(m+y\) approaching m, the unit neighbor \(m+y+u\) has only i,h available, so \(|y+u|\le 1\). This gives the weak negative projection, also for closed secants by approximation. Equality for a limiting direction would yield a positive projection at a nearby interior radius, which is impossible.

If d is absent at m, all three labels i,h,c cannot be through on this first window by the perpendicular-ray test. Thus an open part carries exactly ci or ch, as singleton lists are impossible, which proves the theorem in this case.

Suppose then that d occurs at m. On the second window, \(m+e_{b+v}\) for small \(v>0\), the endpoint is R. The tangent \(90+b\) enters the disk about x. At R, j is absent by the opposed j directions at x, and the i,g directions there point strictly away from R. Thus this window allows only h,c,d. No open part can carry both h,d throughout. Otherwise a perpendicular ray at m toward \(90+b+v\) excludes h,d; it also enters the disk about x, excluding i by x's away direction toward m. Thus c is forced on the ray. But that direction projects positively onto the first window, contradicting the negative projection already proved (choose the second window so short that all its parameters v are smaller than those in the first). Hence c is compulsory in the second window as well.

Suppose h is through on a whole short second window. Take v interior to this second window. The same perpendicular ray toward \(90+b+v\) now excludes c,h and enters the disk about x, removing i. Thus d is true on that ray and points strictly away from R. In particular d is absent on the lower arm \(x+e_{300+s}\), s just below b, since this arm enters the disk about m.

Nor can c be through on that lower arm. Indeed on the second window h,c are through and d cannot occur on an open part by the perpendicular-ray contradiction. Choose a point of exact list hc there. The argument of the first window gives strictly negative projection for c secants at m on this radius as well, using just the true h direction. Hence all sufficiently close open c points near m have distance strictly greater than one from this point. They therefore have distance strictly greater than one from R too, since the whole intervening arc carries c. But lower c at R would have direction \(210+b\) toward m of bearing \(180+b\), contradicting this strict inequality.

Consequently c-free open intervals occur arbitrarily close below R. Only i,h,g remain there since j,d are absent. Both i,h are compulsory by the ig,hg edges at x. This gives ih as an edge at R.

Now \(H-R=e_{240}\). On \(\Gamma_R\) at H toward 330 the arc enters the exterior of \(\Gamma_f\), barring g by f's true \(g:30+t\) toward H. Neither c nor d occurs at H by the respective opposed directions at f. Thus j is compulsory, since any open gap would give an exact ih arc against the edge at R. This true \(j:330\) at H points strictly away from G of bearing \(180+b\). But on the upper arm \(f+e_{240+s}\), s just above b, the i,h arc in hypothesis 3 excludes i,h transversely, so j is through by the cover of \(\Gamma_f\). This gives true \(j:330+b\) at G strictly toward H, a contradiction.

Thus h is not through on any short second window. Since c is compulsory there, exact cd subarcs approach R. They put d at R and make cd a nonedge at m. If the first window were entirely triple ihc, both perpendicular rays at m to an interior first-window radius would force d, giving opposite strict signs toward R, impossible. So an exact ci or ch subarc also occurs, proving the degree conclusion.

---

**Publication note.** AI-assisted hand proof, not peer reviewed. Related boundary geometry appears in [Kooshi, FS124](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS124-derivation.md); [Sokolov–Voronov](https://doi.org/10.1016/j.disc.2026.115321) treat a different map-type setting.
