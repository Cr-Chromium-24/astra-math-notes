# Passive-four missing-pair separation gives uniform planar packing

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This supplement uses only the same-missing-pair separation theorem of exact4-no-repeat-small-passive-separation.md, Section 5, and extends it to the endpoint d=1.

In the locally finite semialgebraic prepared map, passive4 p has two missing hues M_p. Outside finitely many boundary points its entire unit circumference is actual missing-pair hue. If distinct passive4 p,p' with M_p=M_p' are at distance one, p lies on that unit circumference of p'. There are actual points of the missing pair arbitrarily near p along that circumference (finite exceptional set), so by passing to a subsequence a hue of M_p' belongs to F_h at p. But both are missing at p. This contradicts its exact-four support list.

Together with the orientation-preserving cross-circle theorem for 0<d<1, every pair of distinct passive4 centers having the same missing pair is at distance strictly greater than one.

Consequently each of the fifteen missing-pair classes has at most five points in any open Euclidean disk B(o,1). If one such point is o itself, the distance requirement excludes every other point in the open disk. Otherwise consider the radial directions from o of six hypothetical points. Some two have angular minor separation at most 60° by the six cyclic gap pigeonhole. For their radii r,s∈(0,1), the squared separation is r²+s²−2rs cosθ≤r²+s²−rs≤1. The last inequality holds on [0,1]² by convexity in each variable separately, so the maximum occurs at a corner and is 1. This contradicts the strict >1 separation. The same proof handles repeated radial directions; no general-position assumption. Thus every open unit disk contains at most 15·5=75 passive4 sites of all types.

This yields a uniform quadratic growth bound on their spatial count (cover any square of side 2R by O((R+1)²) unit-side squares, each in an open unit disk about its center), without requiring periodicity or an a priori uniform separation between DIFFERENT missing pairs. It asserts no comparable bound for all active4 sites, and does not rule out the high/active branch of the six-color map problem.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present conclusions have only their stated regular-map scope.
