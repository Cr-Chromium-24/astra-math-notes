# An exact cubic-graph boundary for the radius-peeling proof

This is an obstruction to a PROOF METHOD, not an obstruction to six colors or a unit-distance construction. It supplies the first size in the independent odd-class setting where the direct peeling/two-ring radius test can fail for every selector even with arbitrarily many genuine cut toggles. The obstruction is explicit and admits a full bipartiteness criterion.

Let H be any nonempty finite simple cubic graph with a specified perfect matching J, write n=|V(H)|, and let P=E(H)\J, a disjoint union of cycles. Use an abstract radius for every edge of H. Introduce n singleton classes: for each edge p in P put the self type pp in its own class. Introduce n more classes: for each vertex v of H with incident edges a,b,c put the three cross types ab,bc,ca in its class. Since H is simple no cross type occurs twice. Give all 2n classes independent binary signatures. The number of cross types per nonsingleton class is odd and its radius incidence graph is a triangle. All standard parity and cross-incidence conditions hold, and the minimum representation of the full column sum has length 2n. Even an abstract cycle-labeled site graph can realize this signature system: use disjoint formal site triangles, one triangle with all sites at label p for each singleton, and one triangle with three differently labeled sites for each vertex of H. This last is a statement about labels, not Euclidean radial distances or unit lengths.

A feasible residual includes all n loops, and one or three cross types from each triangle. The standard direct radius test colors a rootless component by testing ordinary radius three-colorability, or, with at least one loop root, peels nonroots of cross degree at most one until at most two radii remain. This test succeeds for SOME feasible residual if and only if H is bipartite.

**Necessity.** Take any one selected pair of incident edges at each vertex of H; such a choice is contained in every feasible residual. Call a vertex direct when that pair consists of its two P-edges. Otherwise it links its J-edge to one of its P-edges.

(i) If both endpoints of some matching edge are nondirect, its unrooted radius connects two different rooted P-radii. They are distinct by simplicity of H. The two roots and the degree-two intermediate radius survive pruning; supersets can only preserve this obstruction.

(ii) If both endpoints of some P-edge are direct, their two chosen connections join three distinct rooted P-radii in a path. The endpoint and middle roots all survive pruning, again in any superset.

Therefore a direct-test success requires the direct vertices D to meet every matching edge and to have no adjacent pair on any P-cycle. Covering the matching yields |D|≥n/2. On disjoint cycles the independence bound gives |D|≤Σ floor(length/2)≤n/2. Equality forces: each P-cycle is even and D alternates on that cycle; each matching edge has exactly one endpoint in D. Since P and J contain all edges this is a bipartition of H. This applies even when some entire three-edge classes were selected.

**Sufficiency.** In a bipartition take one side as D. Select the two P-edges' connection at each direct vertex. At every other vertex connect its J-edge to any one of its incident P-edges. Each J-radius is then an unrooted leaf which can be removed, and the remaining rooted P-radii form disjoint pairs, one pair for each direct vertex. All components pass. These choices take exactly one type from every class, so the residual is feasible.

**All genuine cut toggles.** A cut at a radius changes an even number of types in every triangle class and no loop classes. Thus any number of actual cut toggles keeps the selection feasible, and the necessity proof still applies. Conversely the bipartite construction needs no toggle. For a nonbipartite example, even adding arbitrary extra selected zero-signature cross types cannot erase the three-radius surviving subgraphs (i) or (ii). This statement concerns only the named peeling/two-ring test; there may be other direct geometric coloring arguments for the three-radius remainder, or arbitrary site-wise three-colorings. In particular the formal triangle graph given above is already trivially three-colorable.

**First example.** Take H=K4 and any matching. Equivalently place four independent singleton roots on labels 0,1,2,3 and four independent cross classes on the triangles 014,025,135,234. Each triple of radius names here denotes its three edges. The 81 shortest transversals, and all 256 feasible parity selections, fail the direct test. This has h=d=8. The independently verified earlier independent-class elimination at support sizes through seven shows that eight is the first number of independent selected odd Eulerian/fixed-loop classes for such an obstruction (independent signatures with syndrome equal to their sum and permitted representative choices). The proof above is self-contained for the negative example; the optional checker tests all 256 choices. If an improvement is sought, one shortest K4 transversal consists of 01,02,15,24 plus the four roots: after leaf pruning its only nontrivial core is the three rooted rings 1–0–2. Excluding or coloring this ring path by a new argument would bypass this specific obstruction; the necessity proof does not rule out that possibility.

No non-six-colorable graph and no general rank-eight theorem follows.

Run the [exact Node.js companion](verify_radial_cubic_peeling_barrier.js).

---

AI-assisted research note, independently rechecked by separate AI agents; not peer reviewed. See the [project index](README.md).
