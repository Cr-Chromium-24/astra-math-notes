# Two compatible certificates from five-pin rings, and multiplicity of high cores

Use the setting of the separate no-mandatory-triple theorem: two distinct low centers with five unit pins each, neither center occurring on a shore, and a compatible physical union of a nonunit pair from each shore. We strengthen the geometric conclusion:

**Either a compatible union consists of just two physical sites, or there are two compatible unions whose physical intersection has size at most two.**

The sole additional finite geometric claim is that the nonempty family of compatible unions cannot consist entirely of four-site sets contained in a fixed pool of at most five physical sites. The separate replay script is `[verify_five_rings_no_five_site_pool.js](verify_five_rings_no_five_site_pool.js)`. It uses exactly the same geometric relaxation, canonically ordered 55 cross patterns, 206 labeled internal path forests and exact angular/linear rejection as the no-mandatory-triple replay. Only the abstract candidate screen changes, as follows.

## Exact candidate screen for the five-site pool

Collect all labeled A and B pins that appear at least once in a compatible choice; let p be the size of this labeled pool. Each shore has distinct sites, and their physical intersection has at most two sites, so allowing physical identities can reduce the pool size by at most two. For each prospective identity A_i=B_j require the same necessary internal/cross-neighborhood consistency as in the earlier script. To reduce the used pool it must satisfy two further tests:
1. Both copies occur somewhere in the labeled pool; merging a used copy with an unused one would not reduce the pool size.
2. No compatible choice simultaneously uses both copies, since then its physical union would have only three or fewer sites, forbidden under this case's premise that all physical unions have size four.

Thus keep an abstract case only if p≤5, or p=6 and at least one such identity exists, or p=7 and two such identities use disjoint labels on each shore. This overincludes all physically realizable five-pool cases. Actual identities are NOT imposed in the later geometric rejection, just as in the no-mandatory replay. The screen never assumes that an eligible tentative identity is geometrically realizable.

The exact replay gives these seven remaining abstract cross shapes, with columns candidate count, rotation/duplicate/nonedge conflicts, and exact sum-system conflicts:

    2,2,8       36      144     0
    2,3,7       12       48     0
    2,4,6       12       48     0
    2,5,5        1        2     2
    3,4,5       60        0   288
    5,8       1728     8112     0
    6,7         60      240     0

Thus 1,909 candidates give 8,884 orientations, rejected by 8,594 exact angular conflicts and 290 exact sum conflicts. Nothing survives, proving the additional claim.

## From the two geometric screens to two high cores

Suppose no two-site union is available and no two compatible physical unions overlap in at most two. The family is nonempty by the (5,5) selection theorem. If a member has size three, that member must be a common triple of the entire family, contradicting the no-mandatory-triple theorem. Otherwise all unions have size four and pairwise overlap at least three. Such a family has either a common triple or is contained in a five-site pool: take two distinct members R∪{p} and R∪{q} with |R|=3. If a member omits any element of R, it must contain the other two R sites and both p,q. It then forbids any member of form R∪{r} with r outside R∪{p,q}. Hence all members lie in that five-site set. A single-member family has a common triple directly. Both possibilities have now been geometrically excluded. This proves the stated disjunction without invoking any high-core hypothesis within the geometry.

In the exactly-two-low-component seven-critical setting, suppose H has a unique induced six-critical vertex set Q. The prior singleton/leafless exclusion forces both low components to have leaves, whose five-pin rings meet all hypotheses above even when some geometric unit edges are unmarked. A two-site compatible union I would be a type-A palette certificate: χ(H−I)=6, so Q misses I; and every essential high vertex (here every vertex of Q) lies in the open H-neighborhood of I. This puts Q on two unit rings, which admit a proper four-coloring by disjoint two-hue palettes, contradiction. Otherwise the two compatible unions are two type-A certificates overlapping in at most two sites, which is impossible for a unique core by the audited local certificate intersection theorem (the geometric bound at most 40 vertices contradicts the cited de Grey–Parts v₆≥42). Thus H necessarily has at least two distinct induced six-critical vertex sets.

This companion avoids needing the separate common-triple theorem for families of palette certificates. The only graph-level dependencies are the prior singleton/leafless and palette-overlap results, and the earlier χ(H)=6 theorem. The two exact geometric scripts use no floating arithmetic for any rejection, no partial scan or timeout. No conclusion about six-coloring the full plane is claimed.

AI-assisted working manuscript, independently checked, not peer reviewed.

Full proof chain: [mandatory-triple exclusion](five-rings-no-mandatory-triple.md) ([replay](verify_five_rings_no_mandatory_triple.js)), [singleton and leafless exclusions](high-core-leafless-excluded.md), and [the local-palette overlap theorem](high-core-local-triples.md). The companion [five-site-pool replay](verify_five_rings_no_five_site_pool.js) checks the additional finite case.
