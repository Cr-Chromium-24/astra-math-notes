# High-support centers force unit cycle sites without a finiteness assumption

Let $O_1,\ldots,O_6$ be disjoint genuine open sets of dense union in the plane, proper at unit distance, and $F_i=\overline{O_i}$. Write $S(h)=\{i:h\in F_i\}$. Use the connected [local robust graph](robust-contact-cycles-closed-cover.md) $G_p$ at a point $p$: an edge $ij$ means that every neighborhood contains a nondegenerate continuum in $F_i\cap F_j$. Write $Z=\{p:G_p\text{ has a simple cycle}\}$, a closed set. **There is no assumption that $Z$ is locally finite.**

**Theorem.** On the unit circle about $h$, consider the closed set of directions meeting $Z$.

* If $|S(h)|=4$, there are at least **three distinct directions**, and no open gap is longer than $120^\circ$.
* If $|S(h)|\ge5$, there are at least **six distinct directions**, and no open gap is longer than $60^\circ$.

If the set of directions is infinite, the gap statement still applies to every open arc missing it. The stronger [charged-neighbor theorem](high-support-unit-neighbors.md) under local finiteness gives strictness in the first bound and information on the equality case in the second. Here the sites are just robust cycle sites, not necessarily isolated or charged.

We prove the result on annuli. Two details are important: a family of very small components need not have uniform comparison signs after clustering, and a cycle site near an annulus need not give a well-defined individual charge.

For context, [Sokolov and Voronov](https://doi.org/10.1016/j.disc.2026.115321) obtain lower bounds for map-type colorings with additional interface hypotheses. Here the claim is a necessary local constraint in a dense-open representative, even without local finiteness of the cycle set.

## 1. Uniform comparison for the large members of a cluster

Fix the center and work in the closed disk $K$ of radius four about it. A cluster of hue $i$ is a connected component $U$ of the relatively open set
$$
                   V_i^\epsilon=\{x\in K:\operatorname{dist}(x,F_i)<\epsilon\}.
$$
The cluster diameters are uniformly at most $1+o(1)$ as $\epsilon\downarrow0$: a subsequential Hausdorff limit of connected compact closures is connected, contained in $F_i$, and therefore of diameter at most one by nonstraddling. Only finitely many clusters of a given hue meet the radius-two disk for fixed small $\epsilon$. Each contains an $\epsilon$-ball about a true closed-support point nearby, by the definition and a straight segment to such a point.

Fix $\delta>0$. For each cluster let $P_U$ be the union of all **actual** $F_i$-components of diameter at least $\delta$, meeting the radius-two disk and contained in $U$. Any such component meeting $U$ lies wholly in $U$: its diameter is at most one, so it lies in $K$. The union $P_U$ is compact. Indeed a limit of such components along a Hausdorff subsequence is connected in $F_i$, still meets the radius-two disk, has diameter at least $\delta$, and belongs to $U$, since $\overline U\cap V_i^\epsilon=U$. The actual component containing the limit is again eligible.

For all sufficiently small $\epsilon$, the following hold, uniformly over clusters of the same hue with nonempty $P_U,P_W$.

1. All distances on $P_U\times P_W$ are at most one, or all are at least one. This includes $U=W$, in which case $P_U$ has diameter at most one.
2. In the former case the diameter of $U\cup W$ is at most $1+o_\delta(1)$ as $\epsilon\downarrow0$.

For the first claim, if both strict signs were present for $\epsilon$ tending to zero, select actual component pairs witnessing them. Pass to Hausdorff limits of the two cluster closures and of the four selected components. Each cluster limit is contained in one actual component, so the limiting cluster pair has a uniform weak sign by [the component sign lemma](short-lifted-cycle-barrier.md). But the selected components of the opposite type had the opposite weak sign on their **whole product** by the same lemma. Their limits, each of diameter at least $\delta$, would therefore be mutually at exact distance one, impossible by intersection of two unit circles. For the second claim select one actual large member on each side. Their limits have all distances at most one, with at least one strict comparison by the same two-circle argument. Thus the whole limiting cluster pair is near by the sign lemma, proving the uniform assertion. In particular the second claim includes the possible **small** members of these clusters without asserting exact sign uniformity for them.

## 2. A coarse-cluster circulation on a band

Take $0<\delta<1/10$ and the closed annulus
$$
                      1-\delta\le |x-h|\le 1+\delta.
$$
Fix $\epsilon$ sufficiently small as in §1. On arbitrarily fine meshes of the band, keep the middle circle $\Gamma=S(h,1)$ as a chain of edges. Use closed curvilinear triangles in small balls with centers in the band whose graphs contain all graphs on their respective triangles, possible by closedness of the finitely many vertex and edge loci. Take the chart radii below $\epsilon$ and tending uniformly to zero. Label mesh vertices by supported hues. On each edge join its endpoint labels by a word in the union of the graphs on the edge, reversed for reversed orientation. This union is connected by the finite closed cover and pointwise connectedness.

As in [the disk lifting argument, §2](component-lifted-circulation.md), lift each label in a triangle to its cluster. The entire triangle lies in that label's $V_i^\epsilon$ because its chart center supports the label. This gives one cluster per label on the triangle and consistent steps across edges. The chart center itself is in that cluster, by a straight segment in the chart ball. Count the signed steps along $\Gamma$ in positive orientation, obtaining a finite integral circulation on the cluster graph. No assumption on the underlying triangles' charges is made.

Assign every cluster met on the walk the midpoint of the shortest arc of its trace directions on $\Gamma$, using the closure of the trace. This arc has length less than $90^\circ$ for small $\epsilon$, by the diameter bound. In general points of radii at least $1-\delta$ and pairwise distances at most $1+\eta$ have pairwise bearing differences at most
$$
                   \beta=2\arcsin\frac{1+\eta}{2(1-\delta)}
                     <90^\circ
$$
for sufficiently small $\eta$; this follows from the squared-distance identity in [the charged-neighbor proof, §2](high-support-unit-neighbors.md). Such directions lie together on an arc of length at most $\beta$, for instance by unwrapping at one of them and using $2\beta<180^\circ$.

Every assigned midpoint along a mesh edge has positive scalar product with the radial direction of **every** point on that edge, by the whole-edge lifting. Interpolating with short arcs therefore gives total angular winding one, as in [the disk proof, §4](component-lifted-circulation.md). Reverse steps cancel. Thus there is a simple cycle in the signed support with nonzero angular winding.

## 3. Marked or spanning edges

For fixed $\delta,\epsilon$, on all sufficiently fine meshes, each nonzero edge between clusters $U,W$ of hues $i,j$ has at least one of the following two representatives:

* A **mark**: a point $z\in U\cap W$ in the band with $ij$ on a cycle of $G_z$.
* A **span**: a compact connected subset of $F_i\cap F_j\cap U\cap W$ in the band meeting both boundary circles, and hence meeting $\Gamma$. It has diameter at least $2\delta$, so it lies in $P_U\cap P_W$. Neither hue belongs to $S(h)$, by nonstraddling against the two different radial sides.

Indeed if no mark is available, any triangle carrying the cluster step has zero signed coefficient there. Otherwise its chart center would furnish the mark, since a bridge carries zero on a circulation. Group all closed carrying triangles by connected components of their union, allowing vertex contacts. Some group has nonzero signed count on $\Gamma$, because the two triangles of a step there are in the same group. Summing coefficients separately on the inner and outer parts of the group, internal steps cancel in pairs, so the group meets both boundary circles.

If there were no span for arbitrarily fine such meshes, pass to a fixed cluster pair by finiteness. A Hausdorff limit of these groups is compact connected and meets both boundary circles. Every carrying triangle lies arbitrarily close to a point supporting the literal edge, by its shrinking chart. The limit therefore lies in $F_i\cap F_j$ and in the closures of $U,W$, hence in the clusters themselves as in §1. This is the required span.

## 4. Keeping only marks

On the cycle of §2, take a mark when available and otherwise a point of a span on $\Gamma$. The angular walk through those representatives, connected by short arcs, still has nonzero winding. To see this, insert each representative between the two corresponding cluster midpoints. Each inserted step has length at most $\beta$, since the points of the cluster in the band lie together in such an arc and this arc contains its trace midpoint. The two-step detour has length below $180^\circ$, so it has the same angular increment as the original short step. Then remove the intervening midpoints by the same argument.

If $|S(h)|\ge5$, distinct outside hues cannot be chosen for a span, so all representatives are marks and the step bound is $\beta$.

If $|S(h)|=4$, each run of spans uses just the two outside hues. Apply the induction in [the two-hue collapse, §1](high-support-unit-neighbors.md) with the compact sets $P_U$ replacing the single components. That proof needs only their diameter bound, the uniform sign comparison, and a nondegenerate contact on each edge, all supplied by §§1 and 3. Thus the span representatives of a run have joint diameter at most one, and the $P_U$'s of any one hue on the run also have joint diameter at most one. The cycle cannot consist entirely of spans since then it would have zero winding.

Each flanking mark belongs to one of the clusters of the run, possibly not to its $P_U$. By §1(2), it is still within $1+o_\delta(1)$ of **every** representative of the run, since each of the latter belongs to both an outside-label cluster and a cluster of the other outside label. Increase $\eta$ in $\beta$ to include this uniform error. Collapse the entire run to one of its representatives: the short interpolations have the same total angular increment because the run together with either flank lies in an arc of length at most $\beta$. Next replace the two steps via the retained representative by the short step joining the two flanking marks, preserving the increment since $2\beta<180^\circ$.

The resulting walk visits marks only, possibly with repetitions, has nonzero winding and steps of length at most $2\beta$ in the four-support case and $\beta$ in the higher-support case. It must cover the angular circle. As in [the charged-neighbor proof, §3](high-support-unit-neighbors.md), a gap between consecutive distinct visited marks can only be covered by traversing that entire gap, so the same upper bounds apply to gaps.

Finally let $\delta\downarrow0$, at each stage taking $\epsilon$ small enough that $\eta\to0$. Then $\beta\to60^\circ$. If a longer-than-claimed open angular gap existed on the unit circle, choose a closed subarc still longer than the bound. By compactness and closedness of $Z$, this subarc's radial band misses $Z$ for all sufficiently small $\delta$, contrary to the preceding coverage. The asserted counts of distinct positions follow.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
