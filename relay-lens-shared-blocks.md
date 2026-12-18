# A unit-lens bound on four-or-more different-block shared hues

Work in one proper dense-open six-hue sample having no genuine relay, and use its [closed unit-gap blocks](short-relay-unit-blocks.md). No terminality, high-graph hypotheses, or passage to a new sample is used in this lemma.

Let \(O,X\) be unit neighbors whose closed lists together contain all six colors. For each shared hue its two copies at \(O,X\) lie either in the same block or in different blocks. Let \(E\) be the set of shared hues in *different* blocks. Then:

1. If the two lists are unequal, \(|E|\le3\).
2. In general \(|E|\le4\). Equality requires both endpoint lists to be full. If equality holds, the remaining two labels are in the same respective blocks at both endpoints; their actual closed intersection contains a compact connected set joining the two prescribed unit endpoints. In particular each is on one real common continuum, not merely in a common larger unit-gap block.

For example two unequal order-five lists on a unit edge (overlap four) must share a hue whose blocks agree at both ends. A five–full edge must have at least two such shared hues, and a four–full edge at least one. This does not exclude overlap four or force a named chart.

## 1. The open lens can use only the other hues

Normalize \(O=(0,0),\,X=(1,0)\), and put \(L=\overline B(O,1)\cap\overline B(X,1)\). The two tips of \(L\) are \(Y=e_{60}\) and \(Z=e_{300}\). Every point of its open interior is strictly within one of both endpoints, so a supported hue there which occurs at either endpoint lies in that endpoint's block. A label of \(E\) would have to lie in two different blocks, impossible. Every remaining hue, whether private or shared in one block, thus contributes just one fixed closed block to coverage of the open lens. Because these finitely many blocks are closed, they cover all of \(L\), the closure of its interior. There cannot be just one block since \(|Y-Z|=\sqrt3>1\).

Suppose there are two blocks. If just one of their labels occurs at an endpoint, its block must cover all of the open lens sufficiently near that endpoint. Such a block contains **neither** tip: for either tip there are open-lens points arbitrarily near the endpoint at distance strictly greater than one from that tip, incompatible with block diameter. Here is an explicit sign check at \(O\): the displacements into the lens near \(O\) may have bearings \(80^\circ\) or \(280^\circ\). Their positive projections on \(X-O\) put them strictly within the open disk of \(X\). The first points strictly away from \(Z=e_{300}\) and the second strictly away from \(Y=e_{60}\) respectively (the smaller bearing differences are \(140^\circ\)). Reflect in the perpendicular bisector for the calculation at \(X\). The other block would have to contain both tips, again impossible. Therefore both surviving labels occur at both endpoints. In particular no hue can be private (every private hue was among the surviving labels), and since the union is all six, both endpoint lists are full. This proves the bounds.

## 2. A two-block lens has an actual connecting continuum

With just two blocks, designate them \(A,B\) so \(Y\in A,\ Z\in B\). Necessarily all of the upper open boundary path from \(O\) through \(Y\) to \(X\) carries \(A\), and all of the lower open boundary path from \(O\) through \(Z\) to \(X\) carries \(B\). In fact every point of the upper path other than its two endpoints is strictly farther than one from \(Z\): on \(\Gamma_O\) it has bearing in \((0,60]\), differing from the bearing of \(Z\) by \((60,120]\); on \(\Gamma_X\) its bearing about \(X\) is in \([120,180)\), differing from that of \(Z-X=e_{240}\) by \((60,120]\) up to sign. The distance between the respective unit radius endpoints is therefore strictly greater than one. This bars \(B\) by its diameter. Reflection gives the other path.

Cut off open Euclidean disks of a small radius \(\epsilon\) about \(O,X\) in \(L\). For sufficiently small \(\epsilon>0\) the remainder is a curvilinear quadrilateral: its long opposite sides are portions of the two boundary paths, and its short sides the single arcs made by the two cut circles. Each of the two long sides lies entirely in its respective closed block. By the elementary closed two-cover rectangle crossing lemma there is a compact connected subset of \(A\cap B\) joining the two short sides. Take \(\epsilon\downarrow0\) and a convergent subsequence in the compact hyperspace of \(L\). The Hausdorff limit is connected, contained in the closed intersection, and contains \(O,X\). As each block lies in its original closed hue, this is a genuine common-support continuum in the topological sense claimed. No local path-connectedness or connectedness of the blocks themselves has been assumed.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
