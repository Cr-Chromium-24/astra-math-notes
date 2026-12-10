# Exact three-colorability of unions of horizontal bands

A band is \(\mathbb R\times(l_i,u_i)\) with \(0<w_i=u_i-l_i<\infty\). Let the family of open height intervals be pairwise disjoint. Their endpoints may touch; those horizontal endpoint lines are omitted. Ordinary colorings and exact unit edges are meant, with no measurability assumed.

For one band the sharp width threshold is classical; see [Bauslaugh, *Tearing a strip off the plane*](https://doi.org/10.1002/(SICI)1097-0118%28199809%2929%3A1%3C17%3A%3AAID-JGT3%3E3.0.CO%3B2-H) and [Kruskal, Theorem 4.9](https://www.cs.umd.edu/~kruskal/papers/color.pdf). The union problem also has pairwise constraints and a separate parity condition. The results below do not assume regularity of an input coloring.

## The criterion

Make a graph on the height intervals, joining distinct \(i,j\) exactly when the distance \(g_{ij}\) between the intervals is strictly less than 1. For pairwise disjoint intervals this is the gap from the upper endpoint of the lower one to the lower endpoint of the higher one, so touching intervals have gap 0 and are joined. For a joined pair set
\[
D_{ij}=\min(1,g_{ij}+w_i+w_j),\qquad
a_{ij}=\sqrt{1-D_{ij}^2},\qquad b_{ij}=\sqrt{1-g_{ij}^2}.
\]
The realizable magnitudes of horizontal unit displacements between these bands have closure \([a_{ij},b_{ij}]\): the vertical separations are in \((g_{ij},g_{ij}+w_i+w_j)\) and must be at most 1. In particular \(a_{ij}=0\) if a vertical unit edge is possible or is a limiting pose. At gap 1 the bands are open, so every actual cross separation exceeds 1 and there is no cross-unit edge.

**Theorem.** The whole band union is ordinarily three-colorable if and only if all \(w_i\le\sqrt3/2\) and, on each connected component of the band graph separately, there exist a real \(p>0\) and an integer \(m\ge0\) such that
\[
 1+3m\le p\le 2+3m,\qquad
 p\sqrt{1-w_i^2}\ge 1+3m\quad\text{for all bands }i\text{ in the component},
\tag{1}
\]
and for each joined pair \(i,j\) within that component there is an integer \(k_{ij}\) such that
\[
          2p[a_{ij},b_{ij}]\subset[3k_{ij}-1,\,3k_{ij}+1].
\tag{2}
\]
The binary edge labels \(1-k_{ij}\pmod2\) must also sum to zero on every band-graph triangle. No common \(p\) is required between distinct connected components. A realizing coloring on a component can be taken as
\(\lfloor px+\beta_i\rfloor\bmod3\) on band \(i\), with each \(\beta_i\in\{0,3/2\}\). Their differences are
\[
                \beta_j-\beta_i\equiv \tfrac32(1-k_{ij})\pmod3
\tag{3}
\]
for joined \(i,j\). Vertical boundaries of the horizontal columns are assigned by the floor convention. For a finite band list this gives an effective bounded interval check for each component: a single band of positive width gives \(p\le1/(1-\sqrt{1-w_i^2})\), and hence only finitely many \(m,k_{ij}\) to test.

## Necessity: the horizontal character

Fix an arbitrary three-coloring of the union. On a directed edge lift the phase difference to \(\delta\in\{1,2\}\), with reversal \(3-\delta\); the increment around every closed walk of length four is 6. For a finite closed unit walk in the band union, choose a sufficiently small positive \(d\) so all its vertices, shifted vertically by \(d\), lie inside their original open bands. Two successive unit shifts \((\sqrt{1-d^2},d)\) and \((\sqrt{1-d^2},-d)\) each prism the walk, and the four-edge sums and rung cancellations preserve the winding. They effect the horizontal shift \(2\sqrt{1-d^2}\). All sufficiently small \(d>0\) are available, giving an interval of such shifts; their differences imply invariance under every horizontal shift. Similarly the two-step shifts starting on one horizontal line generate all its horizontal positions in one graph component. Any two distinct heights in one band at separation less than 1 are joined by a unit edge, so by chaining each band is connected in the unit graph. The connected components of the unit graph thus coincide with those of the band graph.

Fix a basepoint on each component. Mean the lift increments over a common horizontal translation, using a positive normalized translation-invariant mean on the additive reals (viewed as discrete). The averaged sum along a finite path modulo 3 is independent of the path by winding invariance. It gives a phase \(\Phi\) with allowable edge differences \([1,2]\pmod3\), and its horizontal response \(\Phi(x+h,y)-\Phi(x,y)=\xi(h)\) is an additive character \(\mathbb R\to\mathbb R/(3\mathbb Z)\) independent of the line in this component. This follows by translating the path and joining its translated basepoint back to the original; see [the identical mean construction in the preceding striped-domain proof](height-only-palette-split-and-alternating-strips.md#1-horizontal-phase-from-an-arbitrary-three-coloring).

For two linked heights compare the endpoints of unit displacements \(+r\) and \(-r\) from the same root height. It gives \(\xi(2r)\in[-1,1]\pmod3\). Already within one band, \(r\) attains a nonempty interval, so \(\xi\) is continuous. To see this, intersect the closures of the images of all neighborhoods of zero; the intersection is a closed circle subgroup. If it were the full circle, every interval would have dense image, contrary to the permitted arc. Otherwise it is finite, say order \(n\), and compactness gives \(n\xi(h)\to0\) as \(h\to0\); now \(\xi(h)=n\xi(h/n)\) gives continuity at zero. Thus \(\xi(h)=ph\pmod3\), reversing the three hues if needed to make \(p>0\). It cannot vanish because a horizontal unit edge requires \(\xi(1)\in[1,2]\pmod3\).

If a band contains a subband of width \(w<1\), the range \(r\in(\sqrt{1-w^2},1)\) belongs to this band. The connected real interval \(2pr\), with \(2p\in[2+6m,4+6m]\) at its upper endpoint, stays inside this one allowable lift of \([-1,1]\pmod3\). Thus \(p\sqrt{1-w^2}\ge1+3m\), and \(p\le2+3m\) implies \(\sqrt{1-w^2}\ge(1+3m)/(2+3m)\ge1/2\). This proves \(w_i\le\sqrt3/2\) (otherwise choose such an interior subband of width above \(\sqrt3/2\)) and gives (1) for the full widths by continuity. For each linked pair, apply the same comparison over the connected range of displacements and use its closure to obtain (2).

## Consistency of the half-period offsets

For a band-graph triangle, the binary condition is
\[
 (1-k_{12})+(1-k_{23})+(1-k_{13})\equiv0\pmod2.
\tag{4}
\]
It is genuinely additional at a fixed candidate frequency. For example take width \(1/1000\) bands centered at heights 0, \(.495\), and \(.99\). At \(p=2\), (1) holds, and (2) holds with \(k=1\) for each adjacent-center pair (their \(r\) ranges lie within \((.86,.88)\)), and \(k=0\) for the extreme pair (its \(r\) range is below \(.15\)). The triangle condition then fails. This just disproves automatic parity at a given scalar candidate, not three-colorability at some other frequency.

For necessity, use the frequency and phase supplied by the coloring. For a band-graph triangle choose one height per interval so all three vertical distances lie strictly between 0 and 1. This is possible by choosing the extreme heights close to their facing endpoints, since the gap between the extreme intervals is below 1, and any interior height between them in the middle band. The feasible height triples contain an open product. Let \(r_{ij}\) be the corresponding horizontal lengths and choose a generic height triple where none of the three \(pr_{ij}\) equals \(3k_{ij}/2\); each such equality excludes a proper hypersurface.

Write \(\alpha_{ij}\) for the difference of the phases \(\Phi(0,y_j)-\Phi(0,y_i)\) at the chosen heights. Both \(\alpha_{ij}\pm p r_{ij}\) must belong to \([1,2]\pmod3\). Since \(p r_{ij}=3k_{ij}/2+t_{ij}\) with \(|t_{ij}|\le1/2\), the two allowed arcs for \(\alpha_{ij}\) overlap in a single arc centered at \(3(1-k_{ij})/2\pmod3\), of radius \(1/2-|t_{ij}|\). Thus this is the center stated in (3), and the deviation at the chosen generic triple is strictly less than \(1/2\). The three actual oriented offsets sum to zero modulo 3 (use the negative of \(\alpha_{13}\) for the last leg; the negative of either center is the same mod 3). If (4) failed, the three centers would sum to \(3/2\pmod3\), and the sum of the three deviations could not cancel it in magnitude. This proves necessity.

The band graph is chordal: in any finite cycle of length at least four, choose its lowest interval; its two neighbors in the cycle both lie above, and the gap between those neighbors is no larger than that from the lowest to the higher one. So there is a chord joining the neighbors. Consequently (4) on triangles implies the binary labels \(1-k_{ij}\pmod2\) sum to zero around every finite cycle. They integrate along finite paths to yield band constants \(\beta_i\in\{0,3/2\}\) satisfying (3), also in infinite components.

## Sufficiency

Use the constants in (3). For within-band unit edges, the magnitude \(r\) of the horizontal displacement satisfies \(p r\in[1+3m,2+3m]\) by (1); negating also lies in \([1,2]\pmod3\). For across-band unit edges, \(\pm p r+\beta_j-\beta_i\in[1,2]\pmod3\) by (2) and (3), including a possible \(r=0\). A floor color based on a real phase modulo 3 is proper whenever its phase difference belongs to that closed arc: after adding a multiple of 3 the difference is in \([1,2]\), and the floor difference is then also 1 or 2 (integer endpoint cases included). This verifies exact unit avoidance in all columns.

## Exact special case: two bands whose total span reaches one

For two bands of max width \(w\le s=\sqrt3/2\), intervening gap \(g\ge0\), and total vertical span \(g+w_1+w_2\ge1\), the pair is three-colorable iff
\[
                             g\ge\frac12\sqrt{3+w^2}.
\tag{5}
\]
For \(g\ge1\), no cross-unit edge exists. Otherwise (2) starts at \(r=0\), forcing \(k=0\) and \(p\sqrt{1-g^2}\le1/2\). But (1) requires \(p\ge1/\sqrt{1-w^2}\), proving (5). Conversely take \(p=1/\sqrt{1-w^2}\le2\), with relative phase \(3/2\), giving exact cross-edge differences \(3/2\pm p r\in[1,2]\). The two-band graph has no triangle, so there is no additional consistency condition. This proves sharpness including equality and open-band endpoint cases. If \(g+w_1+w_2<1\), (1)–(2) themselves give the exact criterion for the pair without (5).

For a stack with changing three-label palettes, the test gives necessary constraints on the recurrence of every fixed triple: take the union of all bands of that triple and run the criterion on its graph. It imposes no sufficient condition on unit contacts between bands whose triples are different but overlap.

*AI-assisted research; not peer-reviewed.*
