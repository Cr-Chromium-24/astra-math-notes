# An open dense set of 90111 guards sees an outsider unit edge

Research note. Work in a [same-profile dense-open 90111 sample](five-pair-90111-countable-four-hue-contact.md) with the ten wildcard-1 triples and residual triples \(234,235,236,246,345\). Use \(O_i\) for genuine pure opens, \(F_i=\overline{O_i}\), \(M=F_2\cap F_3\), and
\[
 W=\mathbb R^2\setminus(F_1\cup F_2\cup F_3),\qquad
 V_{\rm mix}=\{x\in O_1:\ S(x,1)\cap O_2\ne\varnothing,\
                                 S(x,1)\cap O_3\ne\varnothing\}.
\]
The region \(W\) is open and only has genuinely open hues \(4,5,6\); this is not an assertion about all old measurable labels in \(W\). The root set \(V_{\rm mix}\) is open by the genuine margins.

**Theorem.** Densely in \(V_{\rm mix}\) there are pure hue-1 roots \(x\) of unit equilateral triangles whose two other vertices both lie in \(W\). One can take both vertices to be genuinely open in distinct hues from \(\{4,5,6\}\), keeping actual open hue-2 and hue-3 unit neighbors of the same root. In particular this simultaneous motif occurs if the full 90111 profile is feasible.

This is a local density statement in an actual mixed root set, not a claim that a given originally fixed root has the motif or that its outsider windows are connected to each other in \(W\).

## 1. A generic genuine guard circle misses the common pure-open support

Write \(U_1=O_1+S^1\). The [no-bi-orientation theorem](five-pair-90111-unique-pins-signed-components.md) gives, at each \(y\in M\cap U_1\), a local Lipschitz graph for \(M\) over the radial axis \(e=x-y\) for every chosen \(x\in O_1\) unit from \(y\). More precisely the local projection onto \(e\) is injective with Lipschitz inverse. The [earlier cross-secant theorem](five-pair-90111-short-arc-alternation-veto.md) gives, off a countable union of pin sites, the stronger local inequality
\[
                     |(p-q)\cdot e|\ge c|p-q|
                     \qquad(p\in F_2,\ q\in F_3)
                                                                    \tag{1}
\]
when both endpoints are in a sufficiently small ball about \(y\). Both results concern true pure-open closures. The excluded union for (1) is countable since each guard component meeting \(O_1\) contains a distinct rational ball and has finitely many pins.

The projection parameter set of any small compact graph piece of \(M\cap U_1\) is nowhere dense. If it contained a nontrivial interval, the Lipschitz graph over that interval would be a compact arc contained in \(M\cap U_1\). Choose an interior arc point away from the countably many pins and use (1) on a smaller subarc about it, with its radial axis (which need not be the original chart axis). The projection along this axis is continuous and injective on that subarc, and maps the interior point to the interior of an interval. Every sufficiently close \(F_2\) or \(F_3\) point projects into that interval. Comparing with the point of the common-support subarc having the same projection in (1) forces equality. Thus an open neighborhood of the arc point would contain no actual open hue-2 or hue-3 points, since the subarc is a Lipschitz graph with empty plane interior. This contradicts membership in \(M\).

Now fix one incidence pair \(x_0\in O_1,\ y_0\in M,\ |x_0-y_0|=1\). Choose coordinates with \(y_0=(0,0)\) and \(x_0=(1,0)\), and a compact local graph piece \(M\cap\bar B(y_0,\rho)=\{(t,f(t)):t\in K\}\), where \(K\) is compact nowhere dense and \(f\) is Lipschitz. In a small neighborhood of \(x_0\), a center \((u,v)\) has a unit intersection with that piece only if
\[
                        u=t+\sqrt{1-(v-f(t))^2}
                        \quad\text{for some }t\in K.
\]
This is the positive branch, since \(u\) is near 1 whereas \(t\) is near 0. Shrink both neighborhoods so that \(|v-f(t)|\) is small enough uniformly that the square-root term has Lipschitz constant \(<1/2\) as a function of \(t\) on \(K\). This is possible by the fixed Lipschitz bound for \(f\) and the derivative of the square root tending to zero near zero input. For fixed \(v\) the map is then injective and bi-Lipschitz, so its image of \(K\) is compact and has no interval. The unit shadow of this compact graph piece is closed and has empty interior in the chosen center neighborhood (each horizontal fiber has no interval), hence is locally nowhere dense.

Use countably many such product neighborhoods covering the incidence set, by second countability, with the smaller open ball at \(y_0\) contained in the compact piece used for the bound. The set \(\{x\in O_1:S(x,1)\cap M\ne\varnothing\}\) is therefore meager in \(O_1\). It is relatively closed: \(M+S^1\) is closed since \(M\) is closed and \(S^1\) compact. Its complement in \(O_1\) is open dense. This gives no measure-zero conclusion; a nowhere dense projection parameter set can have positive length.

## 2. A putative absence of outsider edges makes a connected family of exception locks

Suppose, to get a contradiction, that an open ball \(V\subset V_{\rm mix}\) has no unit equilateral triangle with root in \(V\) and both other vertices in \(W\). Choose two genuine hue-2, hue-3 unit neighbors of one root and keep their directions \(\theta_2,\theta_3\) fixed. They remain genuine exceptions on the unit circles of all sufficiently nearby roots, by openness. Rechoose the root \(x\) in this smaller open guard neighborhood so that \(S(x,1)\) misses \(M\) (by §1), and also so that \(x\) lies off the countable union of [straight-lock origin lines](equal-radius-lock-axes-and-dust.md) for \(F_2\) and \(F_3\). A countable union of lines cannot fill the remaining open set.

The whole unit circle about \(x\) also misses \(F_1\) by exact open-to-closure noncontact. Compactness and closedness give a full closed annular band \(r\in[1-\epsilon,1+\epsilon]\), of positive thickness, disjoint from \(M\cup F_1\). Take \(\epsilon>0\) small enough that the two fixed angles still hit \(O_2,O_3\), respectively, at every radius in the band, and that \(r>1/2\). Everywhere in this band the points split into the two disjoint relatively closed sets \(F_2,F_3\) and the open remainder \(W\).

For \(r\) in the band put \(\delta_r=2\arcsin(1/(2r))\). Two points at angles \(\theta,\theta+\delta_r\) on this radius-\(r\) circle are at unit distance. Their nearer equilateral apex to \(x\) is at distance
\[
                        \left|\sqrt{r^2-\tfrac14}-\tfrac{\sqrt3}{2}\right|
\]
from \(x\), using the radial line of the chord midpoint. It is therefore in \(V\) for the entire band after shrinking \(\epsilon\). Under the supposed absence of the target triangles, the two positions cannot both be in \(W\).

Use the closed \((r,\theta)\) rectangle from the two fixed angular sides \(\theta_2,\theta_3\), with the latter unwrapped in one positive circuit from the former, and from the two radii of the band. Define the **lock set** in this rectangle by requiring that the two circle positions at \(\theta,\theta+\delta_r\) lie in \(F_i\) for the same \(i\in\{2,3\}\). This is a compact set and is the disjoint union of its two compact hue parts. It meets every continuous path between the angular sides. Indeed the unshifted position along such a path starts in \(F_2\) and ends in \(F_3\). Take its first encounter with \(F_3\) and last encounter with \(F_2\) before that; between these encounters it lies in \(W\). Its shifted position must then avoid \(W\), hence by connectedness stays in one of the two disjoint closed exception supports. At the endpoint encounter with that same support, closure gives two same-hue endpoints at distance 1, a lock.

The compact planar rectangle crossing lemma now gives a nontrivial connected compact lock set crossing between the **radial** sides: a closed set meeting every path between opposite angular sides has a continuum connecting the other two sides. One can use the finite grid crossing alternative (a marked corner-connected crossing or an unmarked side-connected opposite crossing) and compact Hausdorff limits. The continuum of locks is in one hue part by connectedness. Map it to the unordered pairs of plane positions; the map is continuous, and it gives a nondegenerate compact connected family since the radii at the two radial sides are different. The two radii within each pair are equal about \(x\), and all exceed \(1/2\); the common radius is allowed to vary across this family. The straight-lock origin theorem for that closed pure-open support forbids the family at the chosen \(x\). This is the contradiction.

Thus every such root neighborhood yields the claimed rooted unit triangle with other two vertices in \(W\). Its positions have open \(W\) margins, so a common tiny translation into the dense true opens makes them genuinely open in distinct hues in \(T\), while keeping the guard and its two original unit-neighbor witnesses open. Finally \(V_{\rm mix}\) is nonempty: translate any finite non-five-colorable unit graph into the dense pure opens. In its proper coloring some hue-1 vertex must see every other hue on a neighbor, or the independent hue-1 class could be individually reassigned missing neighbor hues and five colors would suffice. In particular it sees 2 and 3. This completes the simultaneous motif assertion without deciding the profile.

## 3. The outsider-edge roots are dense in the whole pure guard phase

The preceding argument also excludes a guard patch with no such outsider triangle even if it was not assumed to see both exceptions. Thus the set of roots of \(1\)-\(W\)-\(W\) unit triangles is open dense in all \(O_1\). Openness follows by moving all three vertices within their open margins.

Suppose instead that such triangles were absent throughout some nonempty open pure-1 ball \(V\). By §2 there is no true mixed guard anywhere in \(V\). For every \(x\in V\) and \(y_2\in F_2\cap S(x,1),y_3\in F_3\cap S(x,1)\), the two points must therefore be either equal or antipodal about \(x\). Indeed, if they are distinct and nonantipodal their two unit circles meet transversely at \(x\). Approximate them separately in \(O_2,O_3\); the common unit center on the branch near \(x\) remains in \(V\) and is genuinely mixed, a contradiction. If both supports met \(S(x,1)\), fixing one point from each would then put their entire union on that circle in at most two antipodal positions. As \(F_1\) misses the whole circle, all other shell points would belong to \(W\), giving a \(1\)-\(W\)-\(W\) triangle with root \(x\). Hence at least one exception support misses the shell of each \(x\in V\). Both cannot miss, for the same reason. In particular there is exactly one present exception on each shell. The choice is constant on connected \(V\), since the sets of centers meeting the two closed supports are relatively closed and disjoint and cover \(V\).

Choose \(x\in V\) outside the countable lock-origin lines of the one present exception \(F_i\). There is a closed band of positive radial thickness about \(S(x,1)\) missing \(F_1\) and the other exception; throughout it the positions partition into \(W\) and \(F_i\). Shrink its width so that every \(W\)-\(W\) unit chord at a radius in the band would have its near equilateral apex in \(V\), as in §2, and is thus impossible.

There is an open \(W\) interval on \(S(x,1)\): otherwise the connected circle would lie entirely in \(F_i\), whose connected subsets have diameter at most 1. Choose an angle \(\theta_0\) within this interval; it gives a persistent \(W\) anchor at each nearby radius by openness. The angle \(\theta_1=\theta_0+\delta_1\) gives a persistent \(F_i\) anchor after reducing the radial band again: at radius \(r\), the site of angle \(\theta_1-\delta_r\) still lies in the \(W\) window, so its shifted site of angle \(\theta_1\) must be in \(F_i\). On the rectangle between these two fixed angles and the two radii, any path from the \(W\) side to the \(F_i\) side has a first encounter with \(F_i\). Before that encounter its shifted position lies in \(F_i\), so by closedness it gives a same-hue unit lock on encounter. The compact rectangle separator gives a connected lock family crossing the radial band, again contrary to the chosen origin. This proves the full density statement.

After a common tiny translation, each such \(W\) triangle has genuinely open, distinct outsider leaves. Unlike the simultaneous mixed-guard assertion of §2, the full-density statement need not come with actual hue-2 and hue-3 neighbors in an arbitrary chosen patch.

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
