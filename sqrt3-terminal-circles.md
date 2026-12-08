# The two terminal circles at distance sqrt(3)

For \(p,q\) at distance \(\sqrt3\), the full induced unit graph on \(C_p\cup C_q\) has ordinary chromatic number exactly three. In particular, any genuine six-colour inequality gadget at this distance needs a four-chromatic subgraph entirely off both unit circles. This is a statement about actual point sets, with no periodicity, fields or regularity assumptions. For \(d=2\) the stronger criterion in [the tangent note](tangent-terminal-circles.md) is available.

## Colouring the circles

Put \(p=0,q=\sqrt3\) and use angles \(a(\theta)=e^{i\theta}\), \(b(t)=\sqrt3-e^{-it}\) on the two circles, with angles taken modulo \(2\pi\). Mark angles \(\pi/6+j\pi/3\) on both circles. Their marked points include the two intersection points \(a(\pm\pi/6)=b(\pm\pi/6)\). On any unit circle, the same-circle edges join angles at a difference of \(\pm\pi/3\), so these do not join marked and unmarked points.

There are no marked-to-unmarked cross edges either. A marked \(a(\pm\pi/6)\) belongs to the other circle also and hence its other-circle neighbours are marked by the same-circle rule. At \(\theta=\pm\pi/2\), \(|a(\theta)-q|=2\), so the unique point unit from both this point and \(q\) is their midpoint \(a(\pm\pi/6)\). At \(\theta=\pm5\pi/6\) the separation from \(q\) exceeds 2, so no cross edge is possible. Reflect these statements about the vertical line through the midpoint for the right-circle marked points. It follows that the marked induced graph is two six-cycles sharing precisely the marked unit edge between the two common points, and no other edges. It is bipartite.

For unmarked points, give the open angular sectors
\[
(-\pi/6,\pi/6)+2j\pi/3
\]
a common label on both circles. Give all remaining unmarked angles a private left label on the left circle, and a different private right label on the right circle. On a single circle these are the alternating \(\pi/3\) sectors, so the colouring respects every same-circle edge.

A cross edge from a point \(a(\theta)\) requires \(|a(\theta)-q|\le2\), i.e. \(\cos\theta\ge0\), and similarly \(\cos t\ge0\). Thus the only way for both cross endpoints to carry the common label is for both angles to belong to the central open interval \((-\pi/6,\pi/6)\). Both such arcs lie in the intersection of the two closed unit disks, since, for example, \(|a(\theta)-q|^2=4-2\sqrt3\cos\theta<1\). With \(m=(p+q)/2\), this lens lies in the disk of radius \(1/2\) about \(m\): for any \(z\) in both unit disks,
\[
 |z-m|^2=\tfrac12(|z-p|^2+|z-q|^2)-|p-q|^2/4\le 1/4.
\]
The central open arcs are strictly inside that smaller disk because their distances from the opposite centres are strictly below one. No two points of the open radius-\(1/2\) disk are unit apart. This proves the three-colouring. The isolated marked graph can reuse any two of these labels.

To see that three are required, take \(z\) on the right circle with \(|z|=\sqrt3\); it exists since circles about \(q\) and \(p\) of respective radii 1 and \(\sqrt3\) intersect (centre separation \(\sqrt3\)). Write \(z=\sqrt3 e^{i\gamma}\). The left-circle points \(e^{i(\gamma+\pi/6)}\) and \(e^{i(\gamma-\pi/6)}\) are unit from each other and from \(z\), by the chord formula and \(1+3-2\sqrt3\cos(\pi/6)=1\). All three are distinct, forming a triangle.

## Ordinary gadget consequence

In a true planar graph at either terminal separation \(2\) or \(\sqrt3\), if the subgraph \(O\) of all nonterminal vertices outside both unit circles is three-colourable, use three labels on the circle union, three separate labels on \(O\), and give both terminals any one label of the latter palette. This is a proper six-colouring with equal terminals. In particular a hypothetical six-colour inequality gadget at distance \(\sqrt3\) needs \(\chi(O)\ge4\). More generally the same argument gives \(\chi(O)\ge k-2\) for an inequality gadget with \(k\ge4\) colours. For distance 2 use the midpoint or rung removal to get an actual five-chromatic subgraph in a much more specified region.

At a terminal separation greater than 3, the two unit-circle graphs have no cross edge, hence their union is bipartite. At separation exactly 3, the only cross edge is the unique collinear pair of facing points, by equality in the triangle inequality; bipartitions of the two circles can be chosen to make that edge proper. Thus for any \(d\ge3\), a true six-colour inequality gadget needs \(\chi(O)\ge5\); a four-colouring of \(O\) would combine with two colours for the circles. This applies, for instance, to the [algebraic distance \(d\ge5.82\) family](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/forbidden_distances.md) for which a positive inequality gadget would suffice to prove a seven-colour lower bound. No such gadget is established here.


AI-assisted research and independent cross-checks with GPT‑6.2 Astra; not peer reviewed. These are necessary conditions only; no non-six-colourable graph is claimed.
