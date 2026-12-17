# A repeated single-private row cannot face a spanning active path

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one jointly terminal sample as in [witnessed-triple preparation](witnessed-triple-preparation.md), with the [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) rules. In a component of the unit graph on high sites with no four–five edge, take a different-five-list edge YX with neither private passage, as in [the primary table](neither-five-1-primaries.md). The two common unit neighbors are called primaries.

**Theorem.** Suppose both primaries have the same low list, with the private letter of X but not that of Y. Then the active graph at **Y** cannot contain a path on all five of its vertices. This also covers an active five-cycle. It places no spanning-path assumption on X.

Here the support list is formed from the closures of the six open hues, an active pair at a point means an exact two-label list on an open arc of its unit circle, and high means order at least four.

## 1. Coordinates and directions

Suppose Y has active path 12,23,34,45; write k for its missing letter. The only possible further active edge is 15 by the active degree bound. Put Y=0, X=e₀, U=e₆₀, V=e₃₀₀ in degree notation. For small simultaneous generic offsets t write
                   
                  uᵣ=e_(60r+t),   yᵣ=S(uᵣ),   xᵣ=S(X+uᵣ).

Adjacent slots in each row have disjoint lists, as do corresponding slots of the two rows. The union of central labels (those of Y) at opposite y slots has size at most three. Use [the repeated-row matching](five-fork-4-repeated.md), with a,b the two labels beside k at both U,V and c,d the other shared letters of X,Y. We have:

* The pair ab is active at Y and occurs cofinally at each of y₁,y₅. At these samples the neighboring nonsender y₀ is cd, also active at Y.
* Both x₂ and x₄ carry k and at least one of a,b. Thus y₂,y₄ are nonsenders too.

By [the path projection result](five-path-1-projection.md) the closed arcs Iᵢ spanning the full limiting directions at Y have lengths below 180°, and the two labels on each specified active edge have strictly opposite full projection signs toward every interior radius of the activation. Moreover each 12 activation radius has a perpendicular in the **interior** of I₄, since [active-pair deletion](active-pair-deletion.md) supplies a genuine sector of 4 there. Likewise each 45 radius gives such a sector of 2. For the cycle the identical fact holds after cyclic relabeling. By [the central-triple exclusion](five-path-2-triples.md) each generic nonsender is an exact active pair.

## 2. An internal edge of the exact path

Suppose the graph is the exact path and ab=23 after reversal if needed. The only disjoint edge is 45. On samples with y₁=23 we therefore have y₂=45; likewise y₅=23 gives y₄=45.

Project I₂ onto the circle of directions modulo 180°. At either primary axis a perpendicular line is an endpoint of this projected interval: a perpendicular belongs to the interior for the approaching 45 radii on the opposite lift, while it is strictly outside for the 23 radii by the projection sign. These two distinct endpoints are the lines of bearings 30°,150°. And the line of bearing 90° belongs to the interval by y₀=45 cofinally. Thus the interval is [30°,150°] modulo 180°, and the genuine 2 directions approaching its two ends use the same lift of this whole interval. They give true directions projecting strictly oppositely toward X. This contradicts [nonstraddling](equal-four-1-contacts.md) since X retains 2.

## 3. The end edge and the cycle

Now take ab=12, reversing the path or rotating the cycle if necessary. The disjoint edge cd is 34 or 45. On occurrences of y₁=12 the slot y₂ has 34 or 45; likewise for y₅=12 and y₄. Use the same endpoint argument with I₄: its projected endpoints are again 30°,150°, but this time 90° cannot be interior because of the cofinal activations of cd containing 4 at y₀. Thus I₄ is a lift of the **short** interval of length 60° between the two lines.

The occurrences of 12 approaching the two primaries must consequently be on opposite signs of offset t, rotating their respective perpendicular lines into that short interval. Hence y₀=cd occurs cofinally on both sides.

For a cycle, each activation of cd gives a genuine sector of one fixed letter from 12 on a perpendicular: it is 1 for cd=34 and 2 for cd=45. The choice of lift of these perpendiculars is consistent near the axis of X since the direction arc of that letter is shorter than 180°. Offsets of both signs therefore give true directions of the letter with strictly opposite projections on X, impossible.

It remains to treat the exact path. When y₁=12, the opposite slot y₄ is a nonsender meeting 12 by the opposite union bound; it cannot be 12 since x₄ carries a member of 12. Hence y₄=23, forcing 1 at x₄. Likewise y₅=12 forces 1 at x₂.

Take one fixed genuine ray of 1 at Y projecting nontrivially toward both U,V, available by [the path projection result, §3](five-path-1-projection.md). Let the signs toward U,V be σ and τ. On the samples y₁=12, the 1 points X+u₄ approach V inside the disk of Y for negative t and outside for positive t. Hence τ equals minus the sign of t on these samples, by the radial comparison. On the samples y₅=12 the 1 points X+u₂ approach U inside for positive t and outside for negative t. Thus σ equals the sign of t on those samples, giving σ=τ.

Consequently I₁ has one common weak projection sign toward both U and V, by the cofinal activations of 12 and the fixed ray. It must lie in [150°,210°] or [330°,390°]. These are precisely the two opposite lifts of the short interval just found for I₄. But I₁ meets I₄ by robustness of 14, so I₁ must be contained in I₄. This contradicts its meeting I₃ by robustness of 13, since I₃ misses I₄. This finishes the theorem.

**Component consequence.** In the setting of [the robust pentagon classification](five-cut-hamiltonian.md), a repeated row as here makes Y matched and excludes a spanning active path there. Thus when combined with an exclusion of the exact three-edge fork in that very sample, it leaves at Y just two disjoint edges with an isolate, or a three-edge path with an isolate. This is conditional on the repeated low primaries, not a claim that they have to occur.
