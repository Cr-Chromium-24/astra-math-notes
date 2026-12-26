# Exact angular phase certificates for selected rooted paths

December 2026. Companion to the two radius-bin exclusions i124 and i234. These finite certificates have passed two independent internal mathematical reviews; they have not been peer reviewed.

## Phase coordinates, partitions, and exact comparisons

Write sorted radii as (r_0,ldots,r_4). For every existing unit chord of unsigned angle (2\pi\theta_{ij}), define
\[
  f(r,s)=\sin^2(\pi\theta_{ij})=\frac{1-(r-s)^2}{4rs}.
\]
A self phase is (	heta_{ii}=\arcsin(1/(2r_i))/\pi); all phases belong to ([0,1/2]). The proof nodes carry closed rational phase intervals and closed radius intervals in integer units of (10^{-12}). A radius split is at its integer midpoint; an angular split is at an exact rational interior point of the current phase interval. Both children retain the cut endpoint. In the endpoint branch the geometrically absent extreme pair is omitted. In the span-at-most-one branch every geometric chord is defined, since all radii are at least (1/2).

A node is first tightened by the sorted order, the two necessary gaps (r_3-r_0\le1, r_4-r_1\le1), and the relevant extreme-span inequality. Self angular bounds give outward-rounded radius bounds via (r=1/(2\sin(\pi\theta))).

For sorted (r\le s) put (q_c(r,s)=r^2+s^2-2crs). A lower angular bound (a) gives (q_{C_a}(r,s)\le1), using a rational upper bound (C_a\ge\cos(2\pi a)). An upper angular bound (b) gives (q_{C_b}(r,s)\ge1), using a rational lower bound (C_b\le\cos(2\pi b)). For fixed (s), the extremal possible values of (q_c) on the current smaller-radius interval are obtained at its endpoints or the clamped stationary point (r=cs). The allowed smaller-radius interval is truncated at (s). Both extrema are nondecreasing in (s): the endpoint derivative is (2(s-cr)\ge0), the interior minimum is (s^2(1-c^2)), and the moving endpoint (r=s) gives (2s^2(1-c)). Thus sign tests and integer bisection give conservative closed clips of the larger-radius interval. For the reverse clips, (q_{C_b}(r,h_s)\ge1) is necessary; it is a convex quadratic in (r). Likewise (q_{C_a}(r,\max(l_s,r))\le1) is necessary, with a convex piecewise quadratic (the derivative jump at (r=l_s) is nonnegative). Opposite endpoint signs allow conservative removal of an infeasible endpoint segment. Only necessary conditions are imposed.

For a direct chord bound, (f) has no interior stationary point: the two derivative equations would require both (r^2-s^2=1) and (s^2-r^2=1). Its minimum is at a rectangle corner (clamp a negative lower estimate to zero), and its maximum is at a corner or an edge-stationary point (s^2=r^2-1). The stationary maximum on that edge is ((1-\sqrt{1-1/r^2})/2). These values give exact rational enclosures, using directed integer square-root bounds. All actual chords have (0\le f\le1).

To test (	heta\in[l,h]), compare the exact (f)-interval with outward enclosures of (sin^2(\pi l)) and (sin^2(\pi h)), using monotonicity on ([0,1/2]); carried symbolic phase bounds may also certify an endpoint directly. The checkers enclose π by Machin's identity and alternating arctangent series. The large proof uses fixed-point sine enclosures at scale (10^{36}): floor and ceil each signed Taylor term in the direction needed for a lower alternating sum through term 15 and an upper sum through term 16, then square and round outward. Exact values at (1/6,1/4,1/3) are recognized. Cosine bounds follow from (1-2\sin^2(\pi\theta)). No floating-point inverse trigonometry is used in acceptance.

## Positive leaf colorings

Use phase circle (mathbb R/mathbb Z), integer winding (n), and three half-open thirds. A self phase in ([k+1/3,k+2/3]) after winding avoids its own hue at both signs, including endpoints. A cross phase may be in this same band (offset zero) or in ([k-1/6,k+1/6]) (relative offset (1/2)). On a path leaf offsets are independent; on a triangle the number of half-offset edges must be even. For an endpoint triple containing the absent extreme chord, the two remaining edges form a path and no triangle parity is required.

A forced-leaf refinement also permits a leaf whose winding self norm (a) is below (1/3), when the norm (d) of the doubled winding cross phase is large:
\[
 1/3\le d\le1/2,\qquad 2/3-d\le a\le1/3.
\]
Gauge its two middle neighbors to phases (t,t+d). Let (b=2/3-d). The unique remaining leaf hue on (0\le t<1/3) is 2 on ([0,b)) and 1 on ([b,1/3)); extend by cyclic hue translation under addition (1/3). The two intervals of hue 2 are ([0,b)) and ([1/3+b,2/3)); their lengths are at most (b), and circular differences between them are strictly greater than (1/3). The other hues are translates. Thus the leaf avoids every self step of norm (a\in[b,1/3]), including endpoints. The two leaves may be treated independently.

The exact certificate uses rational (eta\in[1/6,1/3]) with (a\in[\beta,1/3]) and (d\ge2/3-\beta). The signed winding self phase lies in ([l+\beta,l+1/3]) or ([l-1/3,l-\beta]); the doubled cross phase lies in ([k+2/3-\beta,k+1/3+\beta]), for integers (l,k). Dividing by (n) or (2n) yields the exact physical-angle intervals checked.

## Finite proof interpretation

The two complete trees in each endpoint orientation and the all-orientation span-at-most-one proof are binary covers of their required domains. The checker applies its conservative clips, verifies every positive leaf's actual selector incidence and interval comparisons, and verifies each empty leaf by inconsistency of necessary bounds. In a multi-mask leaf, the union of the exact valid selected-path incidences must cover every still-required orientation; a genuine full triangle coloring works for any selected triple it contains. Both closed subintervals at every split are traversed. A complete replay requires zero unverified frontier markers. Approximate search, candidate selection, and subdivision heuristics are not premises of the proof.

The new contribution is a complete exact certificate for each of the two particular radius-bin configurations, using the prior full-square selector reduction. None of these results asserts a whole-plane six-coloring or excludes every rank-eight residual.
