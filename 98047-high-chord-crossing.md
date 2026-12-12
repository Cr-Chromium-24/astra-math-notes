# Augmented mesh groups, signed contours and crossing diameters

These are the geometric ingredients for the [ordinary 98047 exclusion](98047-ordinary-bridge-linkage.md), in its common finally minimized representative. The actual paired sites, magnitudes, and missing endpoint labels are supplied there by the simultaneous screen.

## 2. Signed charges belonging to the literal seams

Use the fine meshes of [the ordinary linkage](98047-ordinary-bridge-linkage.md), §3, in the radius-4 disk about a generic $h\in V$, with a common graph path on each physical edge and an actual chart center for each triangle. Use the projection $4,5\mapsto3$. Retain triangles containing a literal $12$ step in their boundary walk. In grouping them by connectedness make this minor strengthening: include with each retained triangle the straight segment from its barycenter to its chart center. This segment has uniformly vanishing length and the center is in the robust-edge locus $B_{12}$. Thus a Hausdorff limit of a group is still a connected subset of the robust-edge locus. Choose one group with nonzero net rim flux, as proved in the ordinary linkage.

The strengthening ensures that **every** triangle anywhere in the mesh having a $12$ step and the same chart center as one in a chosen group belongs to that group. Define the signed charge at a chart center to be the sum, over all triangles centered there, of the signed $1\to2$ net counts in their positively oriented boundary walks. Triangles without such a step add zero. Nonzero contributions require robust cycles containing the edge $12$ by decomposition into simple cycles and backtracks. Such sites avoid the true guard shadow $U$ by the projected chart rules proved in the ordinary linkage; their closed locus misses the compact unit rim, hence has positive clearance from it. Consequently all charged triangle contributions at one center belong to the same side for fine meshes. Literal-edge cancellation gives a nonzero total of charges on each side for the chosen group, with opposite signs on the two sides.

## 3. Signed walks on a simple contour

Use the binary flag contour of [the component lemma](every-hue-robust-cycle.md) for a fixed carrying hue on this same mesh (named 2 here, or renamed 1 in the application). Subdivide the edges by their chosen graph paths. Flag the subdivided boundary vertices by 1 for hue 2 and 0 otherwise. Flag the barycenter 1 if any boundary vertex has hue 2, and 0 otherwise. Cone each boundary to its barycenter and interpolate linearly on these little triangles. The $1/2$-contours form disjoint simple loops and boundary-to-boundary arcs. One may work in the piecewise linear parameter domain of the mesh and then use its homeomorphism to the physical disk.

Each nonconstant contour arc in an original triangle corresponds to a maximal run of consecutive non-2 labels between two 2's in the cyclic boundary walk. Orient the contour with positive flag to its left. If the run is read $2,a,\ldots,b,2$ in positive boundary orientation, its contour enters with mark $a$ and leaves with mark $b$, writing one mark even for a run of one non-2 label. Marks match across shared mesh edges. A change $a\ne b$ forces a simple cycle through 2 in this triangle's chart, because the intervening graph walk avoids 2. The run contributes
$$
                            [b=1]-[a=1]
$$
to the net $1\to2$ count. Constant-boundary triangles contribute zero.

## 4. The geometric crossing

Suppose the signed walk supplies four distinct sites $q,p,r,u$ in the carrying component $C$, with $|q-p|=|r-u|=1$, and two disjoint simple subarcs tending to connect the pairs $qp,ru$. Suppose each avoids fixed neighborhoods of the opposite pair and each stays uniformly within a distance tending to zero of $C$. Let $H=\operatorname{conv}(C)$. It has diameter at most one. The endpoints of each unit chord in $H$ are exposed points: the line perpendicular to the chord through an endpoint supports $H$ only there, since any other point at least that far in the chord direction would be farther than one from the other endpoint. Thus the four points $q,p,r,u$ are in strictly convex position. The chords $qp$ and $ru$ must cross properly. Otherwise they are opposite sides of the quadrilateral, and the sum of the two diagonal lengths strictly exceeds the sum of those two side lengths by the strict triangle inequalities at the diagonal intersection. This would exceed two.

The two selected contour subarcs are within a distance tending uniformly to zero of $H$,. Enlarge $H$ by a closed disk of radius $\delta_m\to0$ large enough to put the arcs strictly inside the enlarged convex body. Extend their endpoints by short straight connectors to the boundary points
$$
 q+\delta_m(q-p),\qquad p+\delta_m(p-q),\qquad
 r+\delta_m(r-u),\qquad u+\delta_m(u-r)
$$
respectively. These are boundary points by the supporting lines just noted. The connectors stay in the four disjoint endpoint neighborhoods and avoid the opposite path. They may be simplified with their own path, or restricted at its last intersection, to obtain simple crosscuts. The boundary endpoints remain alternating by strict convex position and proper crossing of the limiting chords. Two disjoint such connections in a disk are impossible by Jordan separation. This contradicts the existence of the two subarcs under the stated hypotheses.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
