# Literal endpoint charge on large components without global cycle finiteness

Use a finite dense-open sample with robust graphs, genuine closures $F_i$, and the hypotheses and notation of [large-component charge transfer](large-component-charge-transfer.md). We assume only that the points of $Z_i$ on $F_i$ components of diameter at least $\delta$ are locally finite for every $\delta>0$, summed across those components. For the windmill list $241663$, take $i=1$ by [component lifts, §1](241663-component-lifts.md).

Let $p\in F_i\cap F_j$ have a nontrivial component of $F_i$ there and an open arc of exact support $ij$ on its unit circle. Let $L$ denote the full common component containing that arc. Assume exact $ij$ pieces are dense in $L$, automatic when no triple continuum contains $i,j$.

**Claim.** At either endpoint $q$ of $L$ there is a circulation on $G_q$ with $ij$ coefficient **equal to $+1$ or $-1$**. Every nonzero coefficient on an edge $ik$ incident to $i$ gives a nondegenerate compact common continuum of this pair through $q$ reaching a different site of $Z_{ik}$. The additional local transfer to other hues applies as in [the cited transfer, §3](large-component-charge-transfer.md), with the same hypotheses there. One can make the choices simultaneously at both ends of $L$. No local finiteness of all $Z_i$ or $Z_j$ is assumed.

## 1. A cut separating the two large components

Let $K_i,K_j$ be the respective components **containing $L$**, not necessarily the components through $p$. We use [the one-component literal-pair proof](one-component-literal-pair.md). These two components are confined to opposite closed radial sides of the unit circle about $p$; their intersection lies on that circle, and $L$ is a nondegenerate closed arc and a component of $K_i\cap K_j$. Its endpoints are in $Z_{ij}$. The set $P=K_i\cap Z_i$ is finite by the diameter hypothesis.

Take disjoint small closed neighborhoods around all sites of $P$, with each site in the interior and all nearby graphs contained in the site's graph. For each endpoint $q$ use a small **polar rectangle** $D_q$ about $q$, instead of a disk. Its first radial side $\gamma$ crosses an exact interior piece of $L$ at $x$, and its opposite radial side is on a ray just beyond the endpoint missing $K_i\cap K_j$. Such rays occur arbitrarily near the endpoint or the arc would extend. The two circular caps are at radii strictly below and above one. Thus the other three sides $\beta$ miss $K_i\cap K_j$, even if there are other common components nearby.

Make $\gamma$ sufficiently short so only $i,j$ can occur in a neighborhood of it. By the one-component proof it can be oriented from a genuine $j$ point in $K_j$ on the pure side to a genuine $i$ point on the other side and satisfies
$$
                      \gamma\cap K_j\cap F_i=\{x\}.            \tag{1}
$$
For clarity, the $F_i$ component through $p$ is nontrivial, so a point just off $x$ on one side straddles one on that component, giving a genuine $j$ ray interval; $K_j$ is excluded on the other side by its radial bound. Genuine $i$ points arbitrarily close on that other side are supplied by unit circles of genuine $j$ points approaching $p$. We do not require an entire open pure $i$ collar.

## 2. Clopen cuts and the endpoint coefficient

Work in a fixed large compact disk containing both components with a positive margin, e.g. radius four about $q$. Choose $\eta>0$ much smaller than the separation of the site neighborhoods and than every distance from a designated site to the boundary of its own neighborhood. Inside each site neighborhood take a smaller closed disk about that site of radius less than $\eta$, in which the designated site is the only possible $Z_i$ point on **any** component of diameter at least $\eta$. This uses the large-component hypothesis. Shrink $\eta$ and the small disks further as necessary for any simultaneous local transfers, as in §3 below.

Choose a relatively clopen part $B_i$ of the disk's $F_i$, containing $K_i$, so close to that component that all $Z_i\cap B_i$ lie in the interiors of the small disks, $B_i$ stays away from the outer boundary, and $\beta\cap B_i\cap K_j=\varnothing$ for each endpoint rectangle. This is possible by compactness and equality of components and quasicomponents. Next choose $B_j$ similarly around $K_j$, so that for both rectangles
$$
                 \beta\cap B_i\cap B_j=\varnothing,\qquad
                 \gamma\cap F_i\cap B_j\subset B_i .          \tag{2}
$$
The first follows from the choice of $B_i$, and the second from (1) since $x\in B_i$ and $F_i\setminus B_i$ is relatively closed. These choices are fixed before refining the meshes.

Use arbitrarily fine robust triangulations as in [the literal endpoint proof](two-sided-literal-endpoints.md), including all site neighborhoods as subcomplexes. Chart radii and mesh tend to zero; vertex labels are supported at the vertices, oriented edge words use simple paths in the union of graphs along that edge, reversed on reversal; every triangle is within a chart whose center graph contains the graphs on it. Along $\gamma$ only $i,j$ occur. For a triangle carrying an $ij$ step, its chart center lies in $F_i\cap F_j$; flag separately its membership in $B_i,B_j$. On sufficiently fine meshes these flags are consistent throughout every connected group of such closed triangles by the positive separations of the clopen parts.

Sum the signed $ij$ coefficients in the rectangle over triangles with both flags. Internal steps cancel, and (2) prevents any surviving step on $\beta$. On $\gamma$, every step with flag $B_j$ also has flag $B_i$, by (2) and compactness as mesh shrinks. These steps sum to $+1$ or $-1$ according to orientation: the indicator that a vertex label is $j$ **and the vertex is in $B_j$** starts at one and ends at zero. It cannot change between consecutive $j$'s by clopen separation, and at an actual crossing the flag agrees with the $j$-vertex membership.

This same coefficient is obtained with the $B_i$ flag alone. Otherwise some connected group of $ij$-carrying triangles in the rectangle, flagged $B_i$ but not $B_j$, has nonzero subtotal for arbitrarily fine meshes. It reaches the boundary by internal cancellation. One of its triangles has nonzero $ij$ coefficient and therefore a chart center in $Z_{ij}$, lying in the small disk about $q$. A subsequential Hausdorff limit of the group is a common continuum, reaching from the small disk to the rectangle boundary, of diameter at least $\eta$. The limiting cycle site has to be $q$ by the small-disk choice. The continuum is therefore in $K_j$, contradicting the lack of the $B_j$ flag. This proves the exact signed count in the $B_i$-only sum.

## 3. The remaining incident edges and continuation

At each site sum the whole triangle walks with chart centers in $B_i$ in its neighborhood. This is a circulation on the site's graph. Any nonzero $ik$ coefficient gives a connected group of $ik$-carrying triangles with nonzero subtotal there. In the full mesh its flag $B_i$ is consistent throughout and it misses the outer boundary. Its total therefore vanishes, forcing a nonzero subtotal at another site: all nonzero $ik$ triangle coefficients have their centers in the indicated small disks. By the same diameter argument, a subsequential Hausdorff limit gives an actual common continuum joining these two sites in $Z_{ik}$. One can pass to a subsequence with the same nonzero incident edges and other sites, and then use one of the resulting mesh circulations. The exact $ij$ count was established for all sufficiently fine meshes.

For simultaneous local transfer at either endpoint, carry out [the large-component transfer, §3](large-component-charge-transfer.md) there with the following identification: the present rectangle serves as the larger neighborhood, the small disk as its inner site disk; the local diameter threshold can be any sufficiently small lower bound for the distance between their boundaries. Choose the rectangle small enough that the component of each additional locally admissible hue there has no other cycle site of that hue in the rectangle, using its local hypothesis or singleton status. Then choose the small disks using all those local large-component hypotheses as well. The additional clopen parts for the transfer are independent of the auxiliary $B_j$ in (2), which served only to compute the $B_i$-only count. Literal groups with nonzero subtotals for an additional hue reach the rectangle boundary and limit through $q$, so the matching of incident subtotals and the induced connectivity restriction are unchanged.

**Windmill consequence.** For a full $1b$ seam issued by a signed hub-active site as in [the signed cone tests](241663-hub-activation.md), both ends therefore meet the same signed hypotheses, after relabeling $b$ as 2. In the bare-square case the local transfer with $J=\{1,2,5\}$ again applies, as in [the component lifts](241663-component-lifts.md). Their common continuum is the seam itself, strictly shorter than 60 degrees.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
