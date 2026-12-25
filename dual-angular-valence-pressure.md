# Dual angular capacities and improved valence of five-plus and four-support sites

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Conditional on the degree-normalized sector property in curvilinear-wedge-degree-preparation.md AND the checked joint witnessed/low-hub/balanced preparation. This is a stronger regular-map count, not a full non-six-colorability result.

## 0. Precise hypotheses and result

Use the regular locally finite open-region map of the previous manuscripts. At each true vertex assume the degree-normalized sector property: every repeated hue has exactly two sectors, both of zero limiting opening with antipodal limiting directions; each positive-opening sector occurs once among its hue and has limiting width at most π. Thus if t is support size, k repeated hue count and s=t−k singly occurring hue count, degree d=t+k=2t−s. At least two positive-opening sectors exist. Every true vertex has t≥3 and degree≤2t−2. This property is established by the curvilinear wedge preparation (audit pending at time of freeze), performed before the checked later low/high disk edits and fixed-vertex marked deformation. We also assume the checked final-map joint hypotheses: high sites witnessed, all nontrivial unit-circle arcs balanced, and every low true vertex has at most four five-plus unit neighbors. Under these hypotheses, every full or exact-five site has a true ≤4-supported rim vertex (previous results).

The new sharper degree bounds in this prepared class are
                  t=3 : d≤4,
                  t=4 : d≤5,
                  t=5 : d≤6,
                  t=6 : d≤7.
Each support≥4 vertex has at most ONE repeated cusp pair, not merely t−2. In addition every full center emits at least SEVEN genuine balanced unit edges along its rim, not merely six.

The improved balanced count is as follows. Let V3,V4,F,H counts of true supports3,4,5,6; split V4=A4+P4 for active/passive exact-four centers (active means some balanced arc centered there, passive no such arc). In the previous prepared map all balanced centers have t≥4. For observation disk R, write subscript R for counts there and R+1 for its buffer. Then
              E_b(R) ≥ A4_R + 3F_R + 7H_R,                 (0.1)
              2 A4_R + 6F_R + 14H_R
                  ≤ 4 V3_(R+1) + 5 V4_(R+1)
                       + 6 F_(R+1) + 7 H_(R+1).            (0.2)
At periodic finite-density limit this becomes
              7 h ≤ 4 v3 + 5 p4 + 3 a4.                   (0.3)
The earlier low/high incidence f+h≤4(v3+v4), h≤2(v3+v4) and weighted full-rim inequalities apply simultaneously. No contradiction from these inequalities alone is asserted.

## 1. Exact dual angular restriction from any shared rim support

At vertex p let i∈L(p). For a unit neighbor q∈F_i, all incident actual hue-i regions at p have the SINGLE sign relative S(q,1), by fixed-region sign exclusion (prior full-star argument). Furthermore if q is a generic point of a unit rim arc carrying i on its inside side (or outside side) relative p, synchronization of common hue signs makes the sign of i at p relative q respectively NEAR (or FAR). Indeed the incident i region at q on the given side of S(p,1) gives that sign relative p; connected product distance and closure yield matching sign at p. No assumption of same connected component at the two sites is needed.

Write q−p=n unit. For actual p-near hue-i point p+r e, its strict near/far sign is determined by comparing n·e to r/2. Passing to any limiting direction e of an incident hue-i sector at p yields
       NEAR: n·e≥0 for every such e,
       FAR:  n·e≤0 for every such e.                        (1.1)
This holds for every shared unit support q, not only for actual generic points of rim arcs. All directions in the limiting angular sector of positive width are limiting directions of actual points (choose an interior ray, then limits also include the endpoints). A zero-width cusp yields its tangent direction as an actual limit. This follows from the earlier radial semialgebraic half-edge decomposition and open sectors; endpoints are taken as directional limits only.

If hue i repeats, the degree-normalized hypothesis gives exactly two antipodal zero-opening directions e,−e. Either inequality of (1.1) requires n·e=0. Thus a repeated hue can support only the two antipodal rim points perpendicular to its direction axis, and cannot occur as a label on any nontrivial rim arc. This conclusion is also valid when the neighbor q is an isolated contact rather than an arc point.

If hue i occurs once, let ω_i∈[0,π] be its limiting sector width and let θ_i be the center direction of that angular interval (for a zero-width sector take its sole tangent). The NEAR directions n that meet (1.1) form precisely the closed interval of directions centered θ_i of width π−ω_i; call it I_i. The FAR directions are the antipodal interval J_i=I_i+π of the same width. For ω_i=π these are single directions with zero angular measure; for ω_i=0 they are semicircles. This follows by intersecting the appropriate closed semicircles over the sector interval endpoints. The fixed sign (1.1) is necessary, not sufficient; we only use it as an upper bound on actual angular occupancy.

Summing over the s singly occurring hues, their limiting widths sum to 2π, since the repeated pairs contribute zero. Hence the total length of ALL available inside intervals is
                 Σ_i |I_i| = sπ−2π=(s−2)π,
and the same for outside intervals. In particular total supported rim occurrence capacity (inside plus outside, with multiplicity per hue) is
                               2(s−2)π.                  (1.2)
This is a genuine length inequality, not a cardinality count. In the prepared map any balanced unit arc has actual distinct supported inside/outside labels; for full p all rim arcs have this form; for exact-five and active4 only the balanced portions use two supported labels. Stationary isolated support contacts do not contribute angular measure.

We will use the following diameter cap for an actual contiguous run (same hue on same side across any consecutive rim arcs): its entire closed circular interval belongs to F_i, by actual one-sided witnesses and closure. Any connected subset K⊂F_i has diameter≤1, since for x,z∈K approximate x by actual interior hue i point y, and continuity of distance on K and absence of F_i-vs-U_i unit contacts gives |z−y|<1 then |z−x|≤1. Thus a run on a unit circle has length≤π/3. This holds even if it spans multiple connected open regions of that hue at distinct true vertices.

## 2. Full sites: s≥5 and degree≤7

At a full center p all generic rim points are two-sided boundary points with both adjacent hues supported at p. The connected open region labels are finitely piecewise constant along that circle, since its true vertices and locally finite semialgebraic pieces are finite. Inside labels cover the full circumference with length 2π, as do outside labels. By (1.2), s≥4.

If s=4, equality occurs in the capacity sum. In particular inside intervals I_i have total length 2π, cover the whole angle circle up to at most finitely many exceptional points, and each actual inside occurrence belongs to its corresponding I_i. Therefore the I_i do not overlap in positive angular measure and have no positive-length gaps. For each positive-length closed I_i, almost every angle in its relative interior must carry exactly that hue on the inside (the other intervals cover no positive subinterval there, and finitely many actual edge arcs partition the rim). Thus its one-sided hue run covers the entire interior up to finitely many boundary points, which does not split a run into different labels. Each hue has just one circular interval I_i, so there are at most FOUR inside runs total, even for zero-length intervals or if an interval wraps through the reference cut angle. Isolated points cannot create a positive-length run. But each run length≤π/3, so a complete circle needs at least six. Contradiction.

Hence s≥5, k=6−s≤1, and d=12−s≤7.

Furthermore the number ν(p) of true rim vertices cannot equal six. By the checked full-rim switch-pressure theorem, each inside/outside run count I,O is at least six and each switch occurs at a true vertex. If ν=6 then both I=O=6, so all six true vertices are simultaneous inside/outside switches, and the outside runs all length60°. The weighted rim theorem's saturated outside case says each of those simultaneous outside switches supports a third exterior hue (two consecutive saturated outside arcs), as well as two distinct interior hues, disjoint from the exterior ones by sign exclusion. Thus ALL SIX true rim vertices are five-plus. This contradicts the checked witnessed full true-low-rim theorem. The elementary ν≥6 already holds, so ν≥7. Along the full p-centered circumference every rim edge is a genuine balanced unit arc, unique center p, and there is one actual edge between consecutive true vertices (artificial joints ignored). Hence it contributes at least seven balanced edges to (0.1).

## 3. Exact-five sites: s≥4 and degree≤6

Let p have exactly five support hues, with missing hue M. In the balanced-only map, generic circle points are either a singleton actual missing hue M (off all boundary), or a balanced unit arc with a pair of supported labels; the other angular locations are finite by semialgebraicity and local finiteness. The earlier validated balance-length lemma (binary-rim balanced-arc incidence Section6) gives total angular length B≥π for balanced arcs: along the six 60-degree angular orbit, adjacent generic palettes are disjoint. In particular singleton M can occupy at most three slots on each orbit; integrate to get missing-hue angular length≤π. We recall that the pair disjointness is valid even between actual arc-side labels, by choosing nearby actual points at the designated radial sides and slightly perturbing the angle difference to solve the exact unit chord; no boundary point assignments needed.

The total angular length of supported INSIDE occurrences on balanced arcs equals B, and likewise OUTSIDE occurrences. Thus (1.2) gives 2B≤2(s−2)π, so s≥3.

If s=3, equality in both bounds is necessary: B=π, each side uses the full allowed union of intervals of total length π with no measure overlap. As in Section 2 this means every relative interior of each nonzero I_i carries its actual inside label on balanced arcs except finitely many exceptional angles, so its whole closed arc lies in F_i and its length≤π/3. Since there are exactly three intervals of totalπ, each has lengthπ/3, so all three singly occurring sectors at p have width ω_i=2π/3. Their positive-width limiting direction intervals tile the angle circle in their cyclic order: they are genuine sectors, with only zero-width repeated cusps between some endpoints and no positive-width gaps. Their center directions therefore differ successively by2π/3 exactly. The three I_i (each widthπ/3) occupy three alternating 60-degree intervals on the angle circle. The three J_i=I_i+π occupy the other three alternating intervals. Their unions have disjoint interiors, with only possible common endpoints. A positive-length balanced arc needs both an inside and an outside supported hue at its generic angle, hence its angle lies in both unions. This is impossible because B=π>0. Therefore s≥4, k≤1, and d=10−s≤6.

We used only angular length and actual connected closure arc caps, not any claim that the full inner disk is partitioned according to p's tangent sectors.

## 4. Exact-four sites: s≥3 and degree≤5, including passive sites

For an active exact-four center p, some positive-length balanced unit arc supplies positive supported angular length on BOTH sides. If s=2, the capacity (1.2) is zero, impossible. Hence s≥3 and d≤5.

For a passive exact-four center, suppose s=2. The degree-normalized profile then has precisely two singly occurring positive-opening sectors (since there must be at least two), both of width π (their sum2π and each≤π); their two center directions are antipodal and their boundary directions lie on a common perpendicular axis. The remaining two hues repeat only in zero-opening pairs. All their limiting directions must lie on that common boundary axis, since the two positive sectors already cover the full limiting angle circle except those two boundary directions. Thus the NEAR/FAR dual restrictions (1.1) for ALL FOUR supported hues allow a shared rim support only at the SAME two antipodal points on S(p,1) normal to that axis: for a width-π positive sector the allowed pair is its center direction and opposite; for a repeated cusp pair the same follows from perpendicularity.

But passivity in the jointly balanced-only map means no unit-circle boundary subarc centered at p. The checked binary-rim switch theorem applies: the actual two missing hues on the generic rim alternate under 60-degree shift, giving six distinct true switch points on the unit rim; at EVERY such switch at least two distinct source hues in L(p) also have actual incident regions (an inner and an outer both-side wedge argument). In particular each of these six distinct points supports some hue of p. This contradicts the two possible support-sharing rim points just proved. Hence s≥3 also for passive exact-four, and d≤5. No general positive-opening assertion about passive vertices was used.

Finally t=3 has d≤2t−2=4 from the degree prep, and no true vertex has t≤2. This proves all advertised valence bounds.

## 5. Buffered and stationary incidence

Every balanced unit arc extends to one genuine edge ending at true vertices by the earlier checked balanced-edge lemma (both adjacent hues supported at center forbid terminating the unit circle into an actual adjacent interior at a nonvertex). It has one unique center and angular length≤π/3. All balanced centers are high by the checked low-source removal or the normalized-sector observation (two separate actual positive repeated C intervals would violate degree-normalized profile for any t≤3).

The previous balance counts give at least one edge per active4 center, at least three per exact5 center (B≥π), and Section 2 at least seven per full center. Thus (0.1). Distinct edges contribute two genuine endpoint incidences, and the endpoints lie in the unit buffer of their counted centers. With the new respective degree upper bounds, summing endpoint degrees over all true vertices within that buffer yields (0.2).

For periodic maps of finite vertex intensity, dividing by disk area and taking radius to infinity makes the fixed unit buffer negligible (periodic bounded counts per fundamental cell). Let v3,a4,p4,f,h be per-area densities. Then (0.2) gives
             2a4+6f+14h ≤ 4v3+5a4+5p4+6f+7h,
i.e. (0.3). No analogous uncontrolled density limit is taken for arbitrary nonperiodic maps; their finite-window (0.2) remains exact.

The independent checked witnessed low-hub counts in the same prepared map give f+h≤4(v3+a4+p4), h≤2(v3+a4+p4) in the same periodic intensity scope. The full-rim weighted inequality
    2(v3+2(a4+p4)+3f) ≥ 13h −3 d_H +5 s_outer6
is another simultaneous necessary condition, where d_H is sum of full-neighbor degrees per area and s_outer6 the subset of full sites with saturated six outside runs. These combined linear inequalities do not themselves give a contradiction (they allow sufficiently many low vertices and do not force f,h positive). Their utility is sharper genuine degree/support pressure for any future Euler/count argument. The next step must constrain the low types or obtain a new geometric lower bound, not simply assert all regular maps excluded.

## 6. Scope

The angular dual capacity is exact and uses closed support/contact sign uniqueness, including zero-angle repeated cusps. The degree-normalized profile is a separate geometric preparation hypothesis, to be used only with the checked version of that theorem. No transfer to arbitrary nonregular proper colorings or any complete plane result is claimed.

**Related work.** The basic map-contact and complementary-rim methods originate in Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The claims here have the narrower stated hypotheses and should not be read as a solution for unrestricted colorings.
