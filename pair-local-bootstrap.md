# A pair-local bootstrap from cycles to active centers

Use the dense-open proper setting of [the two-circle bypass](two-circle-bypass.md) and its notation. Fix \(i\ne j\). Assume that \(Z_{ij}\), the sites with a simple robust cycle using this edge, is locally finite. Let \(Z^*_{ij}\) consist of its points with **nonzero** canonical signed \(ij\) coefficient.

**Theorem.**

1. If \(p\in F_i\cap F_j,\ |x-p|=1\) and \(S(x)=\{i,j\}\), the two closed components through \(x\), one in each of \(F_i,F_j\), meet in at least two distinct points of \(Z^*_{ij}\).
2. Call \(p\in F_i\cap F_j\) active for \(ij\) if an open arc of its unit circle has exact support \(ij\). Every active center is the center of a unit circle through **two distinct** sites of \(Z^*_{ij}\). In particular the set of these centers is locally finite. Moreover at the center all limiting \(F_i\) secants project with one strict sign on each interior radius of the arc, opposite that for all \(F_j\) secants; the signs are fixed along the arc.

No other cycle locus need be locally finite, and no restriction is placed on triple arcs elsewhere on the circle. We do not need to identify endpoints of the given arc.

## 1. The component selection in the bypass

Work in a large closed disk \(D\) of radius five about \(p\), using its open interior for all paths. Each component of either closed hue meeting the radius-two disk is contained in the interior of \(D\), since its diameter is at most one. A chosen such component can be separated from all sites of \(Z^*_{ij}\) outside the component in \(D\) by a relatively clopen block of its hue in \(D\). Indeed components and quasicomponents of a compact Hausdorff space agree; only finitely many sites must be excluded.

Split either or both closed hues into two labeled blocks by such a cut. On the interior of \(D\) the new robust graph at each point is the original one with labels renamed locally, since the blocks are disjoint and closed. The signed path and loop counts of the bypass lemma apply literally to any chosen pair of blocks, leaving the other labels unchanged. A site charged for the split edge necessarily lies in the two prescribed blocks and has nonzero original charge: on a small neighborhood where the labels in question occur they coincide with their chosen blocks. If there is no such site, every closed curve in the open disk has zero net count on that split edge, by cutting around the finitely many punctures as before.

In part 1 choose blocks containing the two components through \(x\). A sufficiently small ball at \(x\) can use only those two blocks. Take genuine \(p_i,p_j\) near \(p\) and
\[
                       x_i=x+p_i-p,\qquad x_j=x+p_j-p
\]
in that ball. The segment \(x_i x_j\) has count \(-1\) for the chosen split edge; return via the two circles \(S(p_j,1),S(p_i,1)\) as in the bypass, with count zero. Thus some nonzero-charge site belongs to both components by the choice of the blocks. The opposite partner from [the bypass pairing, §1](two-circle-bypass.md) lies on a continuum of the common closed hues with that site, giving a second site in both components.

We will also use a **one-sided** version. Fix a small two-label ball about \(x\) and any genuine \(p_i,p_j\) sufficiently close to \(p\) as above. The component of \(F_j\) through \(x_i\) has a site of \(Z^*_{ij}\), and likewise for the \(F_i\) component through \(x_j\). To see the first assertion cut only \(F_j\), now choosing the block of its component through \(x_i\). The original segment might use **both** \(j\) blocks. But every visit to the chosen block can only meet label \(i\) on entry or exit, since the two blocks cannot meet. Hence the signed count is still \(-1\), by the start and end labels. The circle return is unchanged. This proves the assertion and its symmetric version. No uniform separation between the blocks for different choices of the component is required.

## 2. Opposite signs and two points on the circle

Take \(p=0\), an exact arc \(A\), and a compact nondegenerate subarc \(A_0\) in its interior. For every sufficiently small genuine \(y\) of hue \(j\), the translate \(A_0+y\) lies entirely in \(F_i\): it is in a two-label neighborhood and the circle \(S(y,1)\) misses \(F_j\). This connected translate is in a component that contains an \(ij\)-charged site by the one-sided result at a fixed \(x\in A_0\). There are only finitely many such components in this window. Therefore every sufficiently small such translate lies in **the** component \(K_i\) containing \(A\): any component occurring along a sequence \(y\to0\) contains \(A_0\) by closedness. Likewise interchanging \(i,j\).

We recall the [opposite-sign argument](double-arc-center-isolation.md) for clarity. A limiting direction of either closed hue at 0 cannot be perpendicular to any interior radius \(u\in A\), since its dot products would change strict sign across nearby radii, violating nonstraddling against the arc for a sufficiently short approaching secant. Every limiting direction is obtainable by genuine points, by approximation to error little-oh of the secant length. If two limiting directions, one per hue, projected with the same sign at \(u\), fix a small \(y\) of hue \(j\) on such an approach, with \(u+y\in K_i\) and \(|u+y|-1\) having that sign. A still smaller point \(z\) of hue \(i\) on its approach would have distances to \(u+y,u\) on opposite strict sides of one. Both points are in \(K_i\), impossible. Thus all directions of the two hues have the asserted strict opposite signs.

Finally the two components \(K_i,K_j\) containing the arc are on opposite weak radial sides of \(S(0,1)\). For example, along a genuine \(i\) approach \(z\to0\), the strict sign of \(|u-z|-1\) is the same for every point of \(K_i\) in place of \(u\), by connectedness and genuine-to-closed noncontact. Pass to the limit, and use the opposite projection signs for the other component. Hence \(K_i\cap K_j\subset S(0,1)\). Part 1 supplies the two distinct charged sites on this circle. In any bounded window there are just finitely many possible pairs in its unit enlargement and at most two centers for each, proving local finiteness.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
