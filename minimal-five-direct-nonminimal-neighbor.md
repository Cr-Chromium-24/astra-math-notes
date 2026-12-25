# A minimal simple-five center has a nonminimal five-plus UNIT neighbor

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This STRENGTHENS the graph-distance-two conclusion of minimal-five-ladder-two-step-exclusion.md to a single unit step, by applying the same apex palette contradiction at the original site rather than at a neighbor. The previous manuscript's local phase-degree rule is retained exactly; its infinite two-row ladder analysis explains the conditional graph geometry but is not needed for this stronger local proof.

Use the precise prepared-map hypotheses, the definition of MINIMAL simple exact5 center, graph G_5 on all five-plus true vertices with unit-distance edges, witnessed degree cap 5 at exact5 and 6 at full, and the independently checked reciprocal/phase/inside-gap theorem simple-five-minimal-reciprocal-phase.md. In particular at a MINIMAL center the six rim switches form a regular hexagon; all switch sites have ≥4 support; at least one five-plus switch occurs. Any two unit-adjacent MINIMAL centers are reciprocal switches with distinct missing hues. A common equilateral apex when at least one of the two minor arcs is B is five-plus; if B/B and apex exact5, the two balanced pairs share exactly their common inside hue. All-B triangle of three MINIMAL sites impossible. At an exact4 switch its inside balanced label is absent from the other endpoint across the adjoining M gap. These are the exact previously checked inputs.

**Theorem.** Every MINIMAL site p has a NONMINIMAL five-plus unit neighbor. Here NONMINIMAL means any five-plus site not simple exact5 with precisely three balanced same-pair runs of total length π. No assumption on the status of sites at distance >1 from p is required.

Proof. Assume all five-plus unit neighbors of p are MINIMAL. There is at least one such neighbor, and every unit-neighbor direction belongs to p's regular six switches, by reciprocal theorem. Orient lattice directions e_j=(cos(jπ/3),sin(jπ/3)), j mod6, based on these switches. The phase bit of each such adjacent MINIMAL site is defined relative these same directions: the switch hexagon aligns because the direction back to p is a switch direction. Balanced (B) sectors alternate in direction pairs around each center, actual missing (M) sectors occupying the other three pair intervals. Adjacent vertices on any elementary equilateral triangle assign the B phase to the same parity of absolute direction-pair index. At p, each included direction of a five-plus neighbor forces its B-mate: same-phase edges force the B/B apex (opposite phase, else all-B triangle), opposite-phase edges force both apices B/M. These apices are at distance exactly one from p, therefore MINIMAL by the local assumption. Every included B pair contains at least one opposite-phase neighbor (no all-B triangle). Hence p's high-neighbor degree is positive even, at most5, and cannot two because the opposite-phase neighbor also forces its adjacent M-side apex outside a lone B pair. Thus exactly four included directions, two complete B pairs. Outer directions of the four consecutive included ones abut absent ones across M gaps, so cannot be opposite phase; the two inner directions must each be opposite phase to ensure neither B pair all same. This is exactly the local degree rule in the previous manuscript, and uses only neighbors of p, not their further high neighbors.

Normalize p=(0,0) with its B pairs (0,1),(2,3),(4,5), included dirs0,1,2,3, absent dirs4,5. Denote q_j=p+e_j for j=0,1,2,3. The same-phase neighbors are q_0,q_3; the opposite-phase neighbors are q_1,q_2. The latter are unit-adjacent to each other and their equilateral triangle with p has M arc at p (between dirs1,2) and B arcs centered at BOTH q_1 and q_2 (opposite phases). All three are MINIMAL. Let a=M_(q_1), b=M_(q_2), distinct by reciprocal theorem. At apex p, which is exact5, the two B pairs share the same inside hue h and have distinct outside hues u (centered q_1) and v (centered q_2). All three hues are supported at p,q_1,q_2. The two distinct missing hues a,b are also supported at p (switch on both rims), different from h,u,v. Therefore
                              L(p)={h,u,v,a,b}.

At p, the directions toward q_1,q_2 are60° and120°. The hue h has NEAR sign to both. Their both-NEAR limiting cone is the closed interval [30°,150°] of width120°. The B arc centered q_1 arriving p from q_2 has the limiting tangent ray150° at p and inside label h; the B arc centered q_2 arriving p from q_1 has tangent ray30° and inside label h. Actual side points approximating these arc germs give BOTH limiting rays for h. Since p is simple and h single-occurrence, its limiting interval is contained in this chamber and contains both ends, so it is exactly [30°,150°], width120°. Its allowed NEAR normal interval is then exactly [60°,120°], the M gap of p between its two inner neighbors. Thus h is not the inside label on any positive-length B run centered p.

The inside label of p's inner B run (dirs0,1) ending at q_1 must be supported q_1 and have NEAR sign at p relative q_1. Among the five hues:
- h NEAR (inside q_1 arc);
- u FAR (outside q_1 arc);
- v NEAR, from actual v of the q_2-centered short arc from q_1 to p lying strictly inside B(q_1,1) near p;
- a absent q_1;
- b FAR, because the q_2-centered M gap immediately after p, away from q_1, is actually b and has minor angular separation strictly greater than60° from q_1 near p. This gives FAR relative q_1 since q_1 supports b (a≠b).
Thus its inside is v (h excluded from B-run inside). Reflecting, the other inner B run (dirs2,3) ending at q_2 has inside u. The three inside B labels are distinct. Hence the third outer B run (dirs4,5) has inside w equal to a or b, as h cannot be inside and u,v used.

Both endpoints of this outer run are genuine exact4 switch vertices: all switches ≥4, and dirs4,5 have no five-plus neighbors by the degree-four pattern. Their respective adjacent M gaps lead to the opposite endpoints q_3 (dir3) and q_0 (dir0, across the 360° cut). Apply the exact4 inside-label absence across a missing gap at BOTH outer endpoints, with inside label w. It follows that w is absent at both q_3 and q_0. Since those are MINIMAL exact5s, w is precisely BOTH of their missing hues.

If w=a, then q_0 and q_1 have the same missing hue. But they are unit-adjacent MINIMAL centers (e_0,e_1 directions from p), violating distinct missing. If w=b, the analogous contradiction is between q_2 and q_3 (directions2,3). These exhaust w. This contradiction disproves the assumption all p's five-plus unit neighbors MINIMAL. The claimed NONMINIMAL unit neighbor exists.

All sites used in the proof are p, its six switch vertices, and actual short arcs of their centered rim relations; there is no assumption on all five-plus vertices within a two-step ball. In particular this proof is stronger than the prior conditional two-row statement.

**Improved finite-window bound.** Choose for each MINIMAL site p in a closed R-disk any NONMINIMAL five-plus unit neighbor x. It lies in R+1 buffer. Each nonminimal exact5 x has at most five five-plus unit neighbors by the witnessed cap; each full x has at most six. Thus, writing m_R for MINIMAL count, u_R for nonminimal simple5, r_R for repeated5, h_R for full,
                     m_R ≤5(u+r)_(R+1)+6h_(R+1).
In particular the earlier radius-two count may be replaced by this stronger exact inequality.

Together with the compressed arc incidence periodic inequality
       m+3u+2r+6h+2j ≤3v_c+2a+4p_4,
the new m≤5(u+r)+6h implies
             (7/6)(m+u+r+h)+2j ≤3v_c+2a+4p_4.
Indeed subtracting (7/6)(m+u+r+h) from the first left side excluding 2j yields −m/6+11u/6+5r/6+29h/6, nonnegative since m≤5u+5r+6h. This is a population bound in the periodic finite-intensity scope (the finite-window charge itself needs no density assumptions). It does not establish a contradiction, and does not assert that any five-plus site must exist.


**Status of this intermediate result.** These arguments form the analytic and finite progression culminating in [exclusion of every simple exact-five three-run source](all-exact5-four-compressed-runs.md). The more limited conclusion is retained for reproducibility and as a record of the conditional geometric mechanism, not as separate priority for the stronger theorem.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. These conclusions are scoped to the stated jointly prepared regular-map model.
