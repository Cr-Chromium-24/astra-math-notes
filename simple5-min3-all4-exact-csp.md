# Independent exact six-switch CSP: a simple exact-five three-run source needs a five-plus neighbor

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This is a finite exact cross-check of the independently developed analytic minimum-three simple5 rim theorem, not a separate discovery or a whole-plane result. It also records a per-saturated-run endpoint lemma useful without the all-high rim conclusion.

## 1. Scope and minimum-three geometry

Use the jointly prepared locally finite Jordan semialgebraic map with proper actual open hue regions, finite incident-region neighborhoods, balanced-only unit arcs, low3 cusp pass-through compression, exact4 simple degree4, and full simple degree6. Let p be simple exact-five (five single local sector occurrences, possible zero openings), with missing hue M. Suppose S(p,1) has exactly three compressed balanced runs. Each run has angular length≤60° by connected hue-closure diameter, and total balanced angular length≥π (at least three B palettes in each generic six-orbit, since the singleton missing hue M cannot occupy adjacent positions).

Thus all three balanced runs have length exactly60° and B angular length exactly180°. Every generic orbit then has exactly three B and three M, with the M positions an independent alternating triple (finite actual rim-state partition, so no positive phase interval of four B). Consequently there cannot be two consecutive B runs touching without an M gap: an open B interval of length>60° would violate the B/M alternation under shift by60°. The three M gaps have total180°, none longer than60° for the same reason; all three have length60°. The six boundaries of the alternating B/M arcs are exactly a regular hexagon q_0,...,q_5, reindexing so the B arcs are q_0→q_1, q_2→q_3, q_4→q_5 counterclockwise. At each transition there is a true vertex: a generic balanced boundary with both labels supported p cannot end into an actual M arc at a two-sided point (no M support in the two adjoining regions). Also a repeated low3 cusp is a same-pair balanced pass-through by the checked compression theorem, not a B/M switch. Hence any low transition is cubic exact3.

We suppose p has NO five-plus unit neighbor. We first show all six switches must then be exact4, independently of the stronger analytic all-switch-high result.

## 2. Saturated B edge endpoint lemma

Let x,y be endpoints of one of the length60° balanced arcs B centered p. They are at exact unit distance and both support its two labels A,B plus M (actual M arc on their opposite sides at each transition). If both are low, they are trichromatic cubic with the identical palette {A,B,M}. Near one, S(other,1) then has no allowed actual hue at all, forcing a unit-circle boundary arc centered at a low point, forbidden by balanced-only/high-center preparation. Thus not both low.

If x low3 and y exact4, L(x)={A,B,M} is contained in L(y), so a sufficiently short entire S(y,1) near x is again boundary, now with center y high. Along the p-rim B half-arc issuing from x toward y, the actual A,B side point distances to y can be made strictly <1 by using short chord subarcs nearer y and approximation from their open side regions. The fixed incident sign rule for common supported hues at unit-separated sites implies both A,B are NEAR relative to y at x. M is then FAR, since it is the only other allowed actual hue near x and the far-side disk-complement neighborhoods are nonempty. With three distinct local sector occurrences at x, the A,B NEAR sectors comprise the inside local angular interval of S(y) and M the outside. Each of the two y-centered half-arcs at x therefore separates M from one of the two distinct near hues A,B (two signs, sector order, fixed labels). They are balanced because y supports all three.

But at an exact4 SIMPLE source y the two adjacent cyclic single-sector hues can never form a positive-length balanced arc pair: for adjacent sector openings w_1,w_2, their center-ray separation is (w_1+w_2)/2, so the center-ray separation of the NEAR interval of one and FAR interval of the other is π−(w_1+w_2)/2; this equals the sum of the two available halfwidths (π−w_1)/2+(π−w_2)/2 (using w_1+w_2≤2π and minor separation). Hence those intervals have disjoint interiors. The same for the reversed orientation. This is the usual limiting angular half-plane restriction; it includes zero-opening singles. Only opposite pairs in its cyclic four can form balanced arcs. M cannot be opposite both distinct A and B at y. Contradiction. The symmetric low/high4 case is the same. Therefore each saturated B endpoint pair either contains some five-plus support vertex or consists of two exact4 vertices. With no five-plus rim neighbor all six q_i are exact-four simple.

In particular the six switch counts of a minimum-three source satisfy the elementary inequality 2 n_(5+)+n_4≥6 even without the next finite program. It is a per-edge endpoint condition, not a packing count over all rim vertices.

## 3. Exact choices of palettes and signs in the all-six-exact4 case

The following finite CSP excludes this case. Relabel p's five source hues 0,...,4, missing hue M=5. Each of the three B arcs has ordered side pair (inside,outside) of distinct source labels. Relabel to fix the first B arc's pair (0,1); the other two pairs have 20 choices each. All 400 ordered B triples are tested, without restrictions on p's unknown order or widths beyond local single sector occurrences. No need to assert that each B triple individually realizes a metric map.

Each q_i on the hexagon is exact4 with palette consisting of M, the two labels of its unique B half-arc, and one extra source hue X_i among the other three. Enumerate all such lists.

For each unit rim edge q_i q_(i+1) choose the set of common hues whose synchronized sign at its two endpoints is NEAR (all other common hues FAR). Impose only these necessary fixed signs:
* B edge: its A,B pair NEAR at both endpoints (use actual side points in the short rim half-arcs toward one another, whose chord distances are strictly less than one); M FAR (the two exterior half-arcs before and after the B run have distance strictly greater than one, approach from actual M interiors). Any common extra hue sign free.
* M edge: M NEAR (actual M subarc between endpoints). Any hue common to the B pairs on its two EXTERIOR half-arcs is FAR by their strictly larger angular chord distances. All other common hues free.

Strict angle signs are transferred to actual points by arbitrarily close approximation from their fixed incident open hue regions; connected-region sign uniqueness and synchronization then impose the above for all incident regions. No statement of signs at unshared hues is made. In particular we do NOT enforce any additional near-split condition for identical endpoint palettes.

At a p unit edge q_i−p the two B labels have fixed NEAR/FAR signs relative p, and hence relative q_i at p by synchronization. The extra source hue X_i may choose either sign (one bit). M absent from p, no imposed sign for M on that edge.

## 4. Local cyclic-sample necessity at all rim q_i

Rotate coordinates about p so a given q_i=(1,0), with previous neighbor (1/2,−sqrt(3)/2), next neighbor (1/2,sqrt(3)/2). At a sufficiently small centered radius about q_i the three unit centers p,prev,next have six strict directional sign cells represented by local directions 0,60,120,180,240,300 degrees (each fixed ray strictly determines its signs for sufficiently small radius). Their bit vectors (NEAR=1) in order relative to (p,prev,next) are
                     000,001,101,111,110,010.
Every strict sign cell contains actual interior points; each supported hue must appear in at least one compatible cell (a nonempty open incident sector cannot be confined to three unit circles). Use the palette and all current required signs of Section3 to form allowed hue sets for each of these six cells; unshared constraints remain unspecified. This is a necessary coverage test.

Moreover add FOUR actual side-label samples adjacent to the two intersections of a small circle around q_i with S(p). These intersections approach the local tangent rays 90° (after half-arc) and270° (before half-arc). Immediately on the outside and inside sides at the after intersection the actual labels are after-out, after-in; these samples lie in sign cells 1 and2 respectively (previous FAR, next NEAR; p FAR or NEAR accordingly). Immediately at the before intersection the samples in angular order are before-in, before-out in cells4 and5 (previous NEAR,next FAR). On a B half-arc these are its ordered pair; on an M half-arc both are M, since the point is an actual interior M arc. The intersections can be taken in those short actual half-arc neighborhoods for all small radii, without another vertex there; the actual side samples on the small circle can be made arbitrarily close to the exact intersection within their strict side, preserving the other two signs by transversality. The six cell-ray samples can be chosen actual within their respective cells near their fixed directions, ordered away from the added tangent samples.

Thus an exact-four SIMPLE q_i must admit a cyclic sequence of ten actual sampled hue labels, ordered
  [cell0, cell1, after-out, after-in, cell2, cell3,
             cell4, before-in, before-out, cell5].
Each hue in this sequence occurs in at most ONE cyclic contiguous run, because there is just one local sector occurrence of it at a simple vertex. We impose exactly this necessary condition, allowing unsampled sectors and imposing no angular width or quantitative radial geometry constraints on these samples. If one of the prescribed four tangent samples is incompatible with the cell candidate set, or there is no choice of the six cell samples with this cyclic property, reject that local sign-bit option. This may be a strict relaxation of full local realizability; zero survivors suffices.

For each choice of palette lists at the endpoints of a rim edge and its synchronized common-hue near set, make an edge state. Two consecutive edge states are compatible at their shared q_i exactly insofar as their palette lists coincide and at least one extra p-edge sign bit passes the local test just described. Retain ALL such bits; no arbitrary selection. Enumerate cyclic lists of six edge states with the six extra bits, including compatibility at the seam q_0.

## 5. Central p cyclic-sample necessity

For any such signed rim cycle, p sees six unit switches q_j at angles j*60° (rotate p so q_0 at 0). At a sufficiently small centered circle, the twelve crossing directions of those six unit disks are distinct, in alternating thin and broad cells. The strict NEAR-center sets in cyclic order are
       01, 012, 12, 123, 23, 234, 34, 345, 45, 450, 50, 501.
This is the exact regular-hex sign ordering proved previously in the full-rim compiler: disk centered q_j has inward angular cap centered j*60° with halfwidth arccos(r/2)<90°, tending to90°, with adjacent antipodal tangent crossings separated by their strictly positive thin interval. The listed two-element cells are the thin ones; the three-element cells broad. No geometric approximation is used in the enumeration.

For each cell, a source hue h∈{0,...,4} is a candidate exactly when its signs relative every q_i that supports h are consistent with the cell's membership of i in the NEAR set. The p-edge signs are precisely the B inside/outside roles and the already retained extra bit at each q_i. All other signs free. Every strict cell needs at least one candidate and every supported source hue must appear in some compatible cell, by density and actual open incident sectors.

Since p is SIMPLE exact-five, the twelve actual hue samples taken in these strict cells in cyclic order must each label occur in at most one contiguous cyclic run. Indeed at a sufficiently small centered circle around p the finitely many actual boundary germs cross it once and every local hue has a single sector interval. Each strict sign cell is a nonempty angular open interval, from which one may choose an actual hue interior point away its finite map crossings. Choose one per cell; repeated separated hue runs in the sampled word would imply repeated actual sector occurrences. As at the q_i, we allow unsampled sectors and do not use sector opening widths here. This is a necessary discrete condition, not a replacement of the continuous map by a finite-grid approximation.

## 6. Exact replay and result

The companion standalone JavaScript 'verify-simple5-min3-all4-csp.js' implements Sections3–5 with small integer signs and exact finite enumeration only. It visits:
- 400 ordered B-pair triples after the first ordered pair is relabeled (0,1);
- 1536 complete cycles of necessary signed rim edge states and p-extra bits that pass all six local q_i coverage/cyclic-sample checks;
- ZERO cycles pass the central p coverage/single-occurrence cyclic-sample check.

The script explicitly enumerates every retained extra sign bit, including the final q_0 seam bit, and asserts zero central survivors. No p angular width constraint, no central actual normalized sector-order prescription, no auxiliary equal-palette edge split constraint, and no numerical optimization is used. The infeasibility is already present in this relaxed support/sign/cyclic condition. Thus no actual regular map can realize the assumed source with all six exact-four switches.

Combining with Section2, every simple exact-five source with exactly three compressed balanced runs MUST have at least one five-plus true unit rim neighbor. Equivalently every simple exact-five site with no five-plus unit neighbor emits at least four compressed balanced runs. This independently corroborates the parallel analytic result; not claimed as a separate novel theorem. The proof is limited to the saturated minimum-three case and gives no conclusion about the number of five-plus neighbors when a source emits four or more runs, nor a global contradiction.


**Status of this intermediate result.** These arguments form the analytic and finite progression culminating in [exclusion of every simple exact-five three-run source](all-exact5-four-compressed-runs.md). The more limited conclusion is retained for reproducibility and as a record of the conditional geometric mechanism, not as separate priority for the stronger theorem.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. These conclusions are scoped to the stated jointly prepared regular-map model.
