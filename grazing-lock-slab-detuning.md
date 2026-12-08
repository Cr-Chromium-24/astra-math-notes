# Grazing locks: small normal transfers replace strict corner pinning

*AI-assisted research note, independently cross-checked; not peer reviewed.*

The modified tiles need only be closed sets for a cover, not Jordan tiles.

## Statement

Consider a regular quadrivalent Jordan tiling by translates of one bounded tile \(K\) with lattice \(\Lambda\). Its open seams are regular \(C^1\), with nonzero one-sided tangents at vertices; there are four distinct tiles at each junction and the usual one junction orbit with opposite-paired parallelogram scaffold. A lattice unit direction is *admissible* if a relative corner uniquely maximizes its projection on \(K\) and the opposite corner uniquely minimizes it. Assume at most two such projective directions.

For a hypothetical proper assignment of six colors to tile interiors, every closed disk of radius \(R>3\) must contain a junction incident to locks on both relative diagonals, whose two locked edges are contained in the disk. Here a lock is a geometric unit contact with both signs in the closed equal-label products. **No strict corner or contact-gradient assumption is imposed.**

In particular, if both diagonal pairs of tiles touching at a junction have interior pairs at distance \(>1\), no proper six-coloring exists. It suffices that \(4|a|,4|b|>1\) for the two relative corner pairs \(\pm a,\pm b\). This span condition forces four-color lock palettes; the geometric argument in Section 5 below excludes a mixed vertex with those palettes without any strictness. Unit-circle seam arcs are allowed.

## 1. Stress supports and isolation of far entries only

The open equal-label tile product of any fixed lattice shift has a connected distance image avoiding 1, hence sign \(-1\) (near, \(<1\)) or \(+1\) (far, \(>1\)). The closed product has the weak inequality. We use the local signed contact stress from [Voronov's planar normed closed-cover theorem](https://arxiv.org/html/2304.10163v3), Theorem 1.3, via the signed perturbation proof in [the signed-contact note](six-color-local-contact-stress.md).

In any matched direction \(v\), orient both contacts consistently and write \(v=t+q-p=t'+q'-p'\) for near and far relative endpoints. The [matched endpoint argument](monoresonant-quadrivalent-surgery.md), Section 1, shows \(p'=q,q'=p\), without strictness. Recall the four-point comparison by substituting \(p'\) for \(q\) and \(q'\) for \(p\) in the near product, and \(q\) for \(p'\) and \(p\) for \(q'\) in the far product. The four resulting unit vectors either have one zero side difference or force \(t'=-t\) and equal distance ranges, impossible. A single mismatch is impossible at a smooth endpoint by the common tangent with the alternate near direction; interchanging the alternate and original comparison rules out smoothness at the other mismatched point as well. The retained endpoint cannot be smooth either (it has the same extremal role in both directions). The two alternate near pairs are therefore corner pairs and must both use opposite extrema in the symmetric four-corner scaffold, eliminating the mismatch.

At a lock, if one physical endpoint were smooth then its far relative coordinate would equal the opposite near relative coordinate, so the other physical endpoint would be its lattice translate and also smooth. Both signs at two smooth points are impossible: the different endpoint tiles at each end share a common trace, whose all cross-distances would have to be 1. Thus locks are corner-to-corner.

At a matched lock \(t+t'=2v\). The near displacement set \(A=t+K-K\) lies in the closed unit disk centered at 0. The far displacement set is \(t'+K-K=2v-A\), inside the unit disk centered at \(2v\). Those disks meet only at \(v\), so the far shift has just this one unit displacement. Its relative endpoint pair is unique by near support-extremum uniqueness and reversal. Any fixed bounded clipping disk meets finitely many tile closures; no other tile product of the same sign can realize the same tuple at the lock (the relative corner fixes the tile at each endpoint). Thus every **far signed copy** of a lock is isolated in the compact contact set, even if its near copy is accumulated by grazing contacts.

Every positive contact stress is supported on locks. First swap-symmetrize, preserving all annihilation identities and the total mass on any swap-invariant set. At a regular point, local normal marginal balance continues support to the opposite unit neighbor with the same sign, as in [the signed-contact note](six-color-local-contact-stress.md); there is no double sign at a regular point. Any such straight chain is bounded in the clip and ends at junctions in both directions. Its endpoints determine it, so the support is finite. Opposite near neighbors at a regular point would trap the common trace in two externally tangent unit disks, impossible. Hence near support endpoints are corners, and the matching-direction reversal gives the same for far endpoints. The directions are admissible lattice directions (corners are one lattice coset). With at most two projective directions, any nonzero net sign coefficient must continue along its line independently of the other direction, which is impossible in finite support. Every positive-weight geometric edge therefore has both signs. This applies to **any** positive annihilator, not just a chosen stress.

## 2. Positive-cone separation with an upper bound at near locks

Fix \(B_R\), \(R>3\), and suppose no vertex is mixed among locks with both endpoints in this disk. Write \(C\) for its compact signed ordered contact set and \(D_-,D_+\) for its finite near/far lock copies, paired in the same order. The comparison space \(\mathcal L\) is the linear image of smooth compactly supported site fields \(U\) and smooth even circular functions \(h\), by
\[
\ell(x,y,\sigma)
=\sigma[v\cdot(U(y)-U(x))-h(v)],\qquad v=y-x.
\]
A contact stress is a normalized nonnegative annihilating measure on \(C\).

At each vertex of these locks designate the two tiles on its lock diagonal **losing**, the other two **receiving**. This is well-defined because there is no mixed vertex in the clipped lock list. Let \(E\) be the contact entries realized by any tile product with an endpoint at such a vertex in one of its receiving tiles. This is a finite union of compact restricted product images. It is disjoint from both lock signs: relative endpoint uniqueness in a matched direction fixes exactly the realizing tile pair for each sign, and at this vertex all locks use its designated diagonal.

Remove just the isolated far copies, setting \(C'=C\setminus D_+\), which is compact. Fix \(0<\eta<1/1000\) and choose a continuous \(g\ge\eta\) on \(C'\) with \(g=\eta\) on \(D_-\) and \(g\ge1\) on \(E\) (disjoint compact subsets). There exists a comparison with
\[
\ell>g\ \text{on }C',\qquad \ell<2\eta\ \text{on }D_- .
\tag{1}
\]
Indeed, otherwise the linear image \((\ell|_{C'},-\ell|_{D_-})\) in \(C(C')\times\mathbb R^{D_-}\) misses the translate of the open strictly positive cone based at \((g,-2\eta)\). Geometric Hahn–Banach separation gives a nonzero positive functional \((\mu,\beta)\) annihilating the image, with \(\mu\) a nonnegative measure, \(\beta_d\ge0\), and
\[
0\le \int g\,d\mu-2\eta\sum_{d\in D_-}\beta_d .
\tag{2}
\]
Positivity follows by scaling any strictly positive cone vector; (2) follows by taking that vector to zero, since the linear image contains zero. The annihilation identity is \(\int\ell\,d\mu-\sum \beta_d\ell(d)=0\). The opposite far copy evaluates to \(-\ell(d)\); putting positive masses \(\beta_d\) on those far copies therefore gives a nonzero nonnegative annihilator on \(C\). Its support consists of locks by Section 1, so \(\mu\) is supported on \(D_-\). The test \(U=0,h=1\) has evaluation \(+1\) at every near copy, yielding \(\mu(C')=\sum\beta_d>0\). The right-hand side of (2) is \(-\eta\mu(C')\), contradiction.

Detuning by (1) improves all near comparisons (including unisolated near locks) and nonlock far comparisons, and gives a fixed margin on \(E\). It loses only a small amount at far locks: their first derivatives are in \((-2\eta,-\eta)\).

## 3. Closed caps: a long tangential cut costs only its normal thickness

Implement (1) with \(F_t=\mathrm{Id}+tU\) and the positive-curvature norm \(\|\cdot\|_t\) of radial function \(1+th\), for small \(t>0\). In original coordinates set \(s=5\eta t\).

At a lock \(x,y=x+v\) the near product gives the following **global** inequalities on the two active tile closures at \(x\):
\[
 v\cdot(r-x)\ge |r-x|^2/2\quad\text{in the near realizing tile},\qquad
 -v\cdot(r-x)\ge |r-x|^2/2\quad\text{in the far realizing tile}.
\tag{3}
\]
Indeed vary the near relative endpoints \(p,q\) separately, getting \(|v-(r-p)|\le1\) and \(|v+(r-q)|\le1\). Matched reversal locates \(q\) at the far physical endpoint \(x\). The analogous inequalities hold with roles reversed at \(y\).

At every selected lock vertex remove from each of its losing tile closures the open cap \(\alpha(r)<s\), where \(\alpha\) is that tile's nonnegative inward projection in (3), for each direction of a lock incident there. The old remainder is closed. Project every point of the corresponding **closed** cap to the line \(v\cdot(p-x)=0\). By (3) the cap and its projections stay within \(\sqrt{2s}\) of \(x\), while projection distance is at most \(s\).

Every projected point belongs to at least one original receiving tile's closure. Away from \(x\) the line itself is in neither losing closure, by (3); at \(x\) both receiving closures contain it. In a fixed star neighborhood the four incident closures cover and no others occur. This works even for tangent seams and multiple locks of the same diagonal at the vertex. Add to each receiving tile the set of closed cap points whose projections belong to its original closure (possibly to both tiles). The added sets are compact. For any one added point there is an **old point of its actual recipient tile** within distance \(s\). Different contributing directions at one vertex have the same two losing and receiving tiles by assumption. Caps at distinct physical vertices have disjoint neighborhoods for small \(t\); a tile which loses at some vertices and receives at others is simply its old closure minus its designated open caps, union its assigned compact pieces. This preserves the cover, not necessarily any tile shape or seam. Any limit of points added to a given tile as \(t\downarrow0\) is a designated receiving corner of that same tile.

## 4. Strict comparisons on the modified closed cover

Clip the modified sets in a slightly smaller disk \(B_{R'}\), \(3<R'<R\). Their original approximants within distance \(s\) are in \(B_R\), so all relevant label products are among a fixed finite list. Write \(G_t^\sigma(p,q)=\sigma(\|F_t(q)-F_t(p)\|_t-1)\). Its derivative in \(t\) is continuous near unit comparisons; for small \(t\) the spatial change from replacing each of \(p,q\) by an old point within \(s\) costs at most \(8s\), using \(\operatorname{Lip}F_t\le2\), \(\|\cdot\|_t\le2|\cdot|\).

* **Retained original points outside far-lock neighborhoods.** Fixed small neighborhoods of the compact \(C'\) have strictly positive derivative for all small \(t>0\), by (1) and uniform continuity near unit. Away from these and the far-lock neighborhoods, original signed comparisons have a fixed positive gap by compactness. In particular all near comparisons, including near locks, become strict.
* **Retained original points in a far-lock product neighborhood.** At each isolated far lock the derivative exceeds \(-2\eta\). Choose a fixed-radius neighborhood in its actual realizing pair product, and then take \(t\) small, so the derivative is at least \(-3\eta\) throughout. The two retained original endpoints satisfy their far-increasing projections \(\alpha_x,\alpha_y\ge s\), by the designated cap cuts. Thus \(|q-p|-1\ge v\cdot(q-p)-1=\alpha_x+\alpha_y\ge2s\), which dominates \(3\eta t\). Choose these neighborhoods in the finite tile-product list; any other product does not realize the corresponding far lock.
* **At least one added argument.** Replace each added argument by its old projection in the same recipient tile, leaving retained arguments unchanged. Any contact limit of these original approximants as \(t\downarrow0\) belongs to \(E\): pass to a fixed product and receiving corner among finitely many, and use the shrinking cap radii. Thus either the old approximants lie in fixed neighborhoods of \(E\), where the comparison derivative is at least \(1/2\) for small \(t\) by (1), or their old gaps are bounded below by a positive constant. The latter bound is uniform for this family: a sequence with gaps tending to zero outside those neighborhoods would give an \(E\) contact limit there. Their perturbed signed gaps are therefore at least \(t/2\) for sufficiently small \(t\), while replacing by the actual added arguments costs at most \(8s=40\eta t<t/2\). This also covers old boundary pieces now included with a different recipient label.

Taking the transformed modified closed sets by original labels therefore gives a six-closed-set cover of the radius-three disk of \(\|\cdot\|_t\), by the fixed \(R'-3\) coverage margin, without a same-set unit pair. This contradicts Voronov's theorem, proving the mixed-vertex necessity with grazing.

The cap can have tangential width \(O(\sqrt{\eta t})\), but the comparison error is only its normal thickness \(s=5\eta t\), since each gain is compared to its own original projection in the same recipient. This replaces both strict corner pinning and the earlier \(t^2\ll\delta\ll t\) splitting hierarchy.

## 5. Mixed vertices are impossible for four-color locks

Suppose two locks of different diagonals share a junction \(x\), at \(x,y=x+v\) and \(x,z=x+w\). The two directions are not parallel because a fixed matched direction selects unique opposite corners. At \(x\) name the \(v\)-diagonal colors \(A,C\), and the \(w\)-diagonal colors \(B,D\). They are all distinct. At both locks the endpoint palettes have four colors: opposite inactive tiles cannot repeat a color, by the touching diagonal span \(4|a|,4|b|>1\) and connectedness of their open product. The palette restriction for a matched direction also shows that the shared colors are exactly the two on the swapped active diagonal. Consequently the palettes of \(y,z\) are
\[
P_y=\{A,C,E,F\},\qquad P_z=\{B,D,E,F\},
\]
with the shared \(A,C\) occurring only on the \(v\)-diagonal at \(y\), and \(B,D\) only on the \(w\)-diagonal at \(z\). Denote by \(S(c)\) the unit circle centered at \(c\).

Consider the fourth lattice junction \(X=x+v+w\). An interior tile point of \(S(z)\) close to \(X\) would have label \(A\) or \(C\), by the unit-circle complement rule, and the corresponding tile is incident to \(X\). Since \(X-y=w\), such a label shared with \(y\) must use the \(w\)-diagonal there, by matched relative endpoint uniqueness. But its label occurs at \(y\) on the **other** diagonal only. Thus there is no such interior point: the whole local subarc of \(S(z)\) at \(X\) lies in the seams. By exchanging \(y,z\), the whole local subarc of \(S(y)\) there also lies in the seams. These two arcs cross transversely and therefore exhaust the four local seam germs. Translating the geometry by \(x-X=-v-w\in\Lambda\) brings those seam germs to \(x\), where they are exactly the two crossing unit circles \(S(x-v),S(x-w)\). No color translate is assumed.

In the local coordinate \(p\) based at \(x\), the first of these seams has equation \(f_v(p)=|p+v|^2-1=0\). The near-sign tile at the \(v\)-lock endpoint \(x\) has its closure inside the disk centered at \(y=x+v\), since \(y\) lies in its equal-label near partner. Thus \(2v\cdot p\ge |p|^2\) there and \(f_v(p)>0\) for its nonzero local points. This near tile is one of the two sectors on the positive side of that first seam. Meanwhile on the true \(S(y)\) through \(x\), \(2v\cdot p=|p|^2\) and hence \(f_v(p)=2|p|^2>0\) when \(p\ne0\). The circle \(S(y)\) crosses \(S(x-w)\) transversely at \(x\) because \(v,w\) are not parallel. Its two local branches therefore enter **both** positive sectors of the first seam, one of them the near tile. This puts an interior point of a label present at \(y\) on \(S(y)\), contradiction. No matched lock vertex occurs. The mixed-vertex necessity from Sections 1–4 now proves the corollary, without strict pinning.

## Scope and prior work

[Sokolov and Voronov, *On the chromatic number of the plane for map-type colorings*, Theorems 1 and 2](https://arxiv.org/html/2502.01958v1) obstruct six colors for other classes, including polygonal maps. Their nonpolygonal result assumes, among other conditions, that seams do not contain unit-circle arcs. The present result permits those arcs and grazing contacts, requires the stated monohedral lattice geometry and at most two admissible directions, and neither treats arbitrary plane colorings nor guarantees a coloring when those hypotheses fail. The separation and slab transfer replace the single-diagonal assumption of [our earlier proof](monoresonant-quadrivalent-surgery.md) by a restriction on the number of admissible directions, under the diagonal-span condition for the corollary.
