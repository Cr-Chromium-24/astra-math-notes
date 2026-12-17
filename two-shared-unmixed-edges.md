# Across two-shared high edges the mixed and unmixed ends cannot alternate without entry

Working mathematical manuscript. Hand proof, not peer reviewed.

Work in the prepared six-hue sample and notation of [the high triangle test](two-shared-triangle-entry.md). Assume (T), all high edges sharing exactly two labels, and (R), no high edge on whose first circle exact shared-pair open arcs approach its second endpoint. The high graph has no triangle by that test. The exterior labels cover each center's circle near each high neighbor.

**Claim.** For each individual high edge one of the following holds.

* **Mixed at both ends.** At each end every active pair consists of one shared letter and one private letter. At each common unit neighbor the list is a triple obtained by taking the union of two such active pairs using the same shared letter. If one end has just one active pair, the two triples are identical.
* **Unmixed at both ends.** All active pairs are shared or private. At least one end activates the shared pair, and at least one activates its private pair. Each common unit neighbor carries one of the two private pairs, with at most one additional letter from the opposite private pair, and this retained pair activates at its own end.

This does not assert a uniform choice across a component: the same activation at a vertex may be mixed for one incident edge and unmixed for another.

## 1. Common neighbors

Put \(S(C)=ijcd,\ S(X)=ijhg\) on the edge. Its two common unit neighbors Y,Z are low. We use the four-site matching and exterior-free interval tests of [dual entry, §1](two-shared-dual-entry.md), and [activity at both ends](two-shared-active-entry.md). Suppose X is mixed. Then **neither Y nor Z has both h,g**. If Y has just hg, it activates hg at X. If it has hg and one of i,j, complementary coverage of \(\Gamma_Y\) near X forces the other shared letter through against C. If it has hg and one of c,d, that third letter is compulsory on \(\Gamma_X\) near Y (otherwise hg activates at X), impossible against C. The same holds at Z.

Consequently each common neighbor retains some active pair of C: if exactly one of h,g is present, arbitrarily close exterior-free gaps on \(\Gamma_C\) are required by the transverse witness X. If neither is present, use the exterior-free test directly.

## 2. Unmixed at C, mixed at X

If C has just the private pair cd active, use the mixed activation at X, say ih, to obtain exact ij continua near X by [mixed pinning, §1](mixed-activation-pinning.md). Both Y,Z carry cd by §1. On \(\Gamma_Y\) near C an ij-cover is compulsory: otherwise cd would occur on an open gap against Y, impossible for an exact pair or triple Y by the pair or complement test. Similarly for Z. The two projections pin each sufficiently close exact ij continuum to \(\Gamma_C\), since its two projected centers near C must agree and C is the unique nearby intersection of \(\Gamma_Y,\Gamma_Z\). This is entry.

If C has both pure pairs active, take an interior radius n of an exact cd arc not parallel to CX. The tangent sectors at C in the directions \(\pm Jn\) are pure i and j in some order by dual entry §1. Their strict comparisons toward X are opposite. Hence i,j near X are confined to opposite closed radial sides of \(\Gamma_C\), by nonstraddling. Again the exact ij continua supplied at X are on \(\Gamma_C\), giving entry.

If C activates just ij, each common site retains ij by §1 and must have one exterior as its third hue: an exterior-free neighborhood would give a through-pair against X. Thus each has ij and one of h,g. Take the naming so ih is active at X. A site ijg would force h through at X on its circle, impossible against the nonparallel witnesses supplied by activation. Thus Y and Z both have ijh. Now g is through at X on both \(\Gamma_Y\) and \(\Gamma_Z\). Any witness of g at X would have to be on both distinct axes, whereas every high label has a witness. This excludes the last case.

## 3. Two mixed or two unmixed ends

If both are mixed, §1 in both directions gives an active pair of each center at each common site. They must use the same shared letter since the site is low. If one end activates just one mixed pair, then at both sites the same union triple is forced by the matching at the other end.

If both are unmixed and neither activates ij, both activate only their private pair. This contradicts [private-pair translation](two-shared-private-pairs.md).

Each common site Y must carry cd or hg. Otherwise at most one exterior of each center is available. As in §1 this forces cofinal active pairs at Y from both circles; only ij is possible. Since neither circle can have a through i against the opposite vertex, both an h or g and a c or d must then occur at Y, contradicting its low order. If Y has cd, its possible extra letter cannot be i or j, since the other would be forced through on \(\Gamma_Y\) at C against X by complementary coverage. Thus at most one of h,g occurs, again giving cofinal activations on \(\Gamma_C\) at Y, necessarily cd. The case of hg is the same.

In particular if neither endpoint is dual and the edge is unmixed, one center activates only the shared pair, the other only its private pair. Both common unit neighbors retain that same private pair.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
