# A simple exact-five B/B witness necessarily emits at least five compressed balanced runs

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This closes the one-witness/four-run equality branch complementing the double-B/B six-run theorem. The final elimination is an actual outer-equilateral-apex geometric obstruction, not a numerical search or just another source-angle count. Still scoped to the jointly prepared regular semialgebraic map class; no claim about arbitrary six-colorings of the entire plane.

## 1. Setting and conclusion

Use the same checked locally finite Jordan semialgebraic six-hue open-region map, degree-normalized and jointly witnessed/balanced-only/double-FAR prepared, as in 'simple5-double-bb-six-runs.md'. Actual open hue regions are proper and have dense union; F_h denotes their closed hue support. At unit-related points sharing a hue, all actual incident regions of that hue have one strict distance sign (NEAR or FAR to the unit disk about the other), synchronized at the two points. Their limiting angular sectors lie in the corresponding closed hemisphere. Connected subsets of one F_h have diameter at most one. All exact-four true vertices are simple, and no nontrivial balanced unit-circle edge is centered at a support≤3 point in this preparation. At a simple exact-four source, only opposite pairs in the four-hue cyclic sector order can label positive-length balanced arcs.

A B/B normal witness q of a repeated exact-five p is a repeated-hue normal unit witness having actual balanced pairs on both punctured p-centered rim half-arcs. It supports all five p hues (possibly plus the sixth) and is simple five-plus. The earlier theorem guarantees at least one B/B witness for every strict extreme repeated-five source; some middle sources also have one. The repeated p has four strictly positive single sectors (two per hemisphere) and one H repeated in two antipodal zero cusps; H is FAR to its normal witnesses.

**Theorem.** If a simple exact-five q serves as a B/B normal witness of even ONE repeated exact-five p, then the unit rim of q has at least FIVE maximal ordered balanced-pair runs and therefore at least five compressed balanced runs. In conjunction with the double-witness theorem (independently checked), two selected B/B repeat witnesses force at least six. This one-witness theorem applies to middle and extreme repeated p with B/B status, without a positive-opening assumption at q before the classification.

Here a maximal ordered balanced run is a nontrivial consecutive angular interval with the same actual inside/outside balanced hue-pair on both sides of the q-circle, allowing isolated same-pair pass-through points. Its angular length is at most 60 degrees: the entire connected closed arc belongs to a single hue closure, and a longer arc contains points at distance greater than one. The same 60 cap holds for any consecutive run of one common side hue even when the other side changes. The earlier compressed-edge definition suppresses only paired low-cusp incidences; it cannot count fewer than these maximal ordered-pair runs.

## 2. The four-run equality pattern

We recall the elementary geometric part of the double-B/B proof, specialized to only one p. Since q has exactly five hues and supports all p hues, their palettes coincide. At p relative to normal q, the two positive single sectors in the toward-q hemisphere have NEAR signs, the other two positives and repeated H FAR. Synchronization transfers these five signs to the actual incident regions of q relative to the p-disk. Because q is simple and all five hues shared, exactly two single q-sectors A,A' occupy the entire strict NEAR interval on a sufficiently small centered circle about q. They are consecutive in its cyclic hue list and their limiting widths sum pi; the complementary three hues are FAR, including H. This argument uses the actual interval decomposition and permits even a zero-width single sector at q.

At p the two corresponding NEAR positive sectors border the opposite H cusps. Their boundary germs with H separate actual regions of opposite signs relative to q, so each germ lies exactly on the q-centered unit circle. Thus the two reciprocal ordered q-rim half-arcs at p have different inside labels A,A' and common outside H, as in the earlier checked reciprocal-germ theorem. The two positive runs are consecutive, and their closed union is a connected arc in F_H, total length at most 60 degrees.

On a positive-length balanced run centered q, the two labels cannot be adjacent at the source q: their shared limiting boundary ray e would have dot product both >=0 and <=0 with each relevant unit normal n, implying n perpendicular to the same fixed e, impossible for a positive-length arc. This remains true for a zero-width sector. It follows that H is adjacent to neither A nor A', hence is the middle hue of the complementary triple in the five-hue cyclic source list. At the p split direction the two tangent rays coincide with q's limiting boundaries between the NEAR pair and FAR triple, and are antipodal.

On all generic q-rim points the palette is a balanced source pair B or the singleton M missing at q. The six regular 60-degree-spaced generic palettes are cyclically consecutive-disjoint (actual side neighborhoods on the generic arcs would otherwise create a connected-product strict <1/>1 straddle for a common hue). Hence at least three B in every such orbit, and the total B angular length is at least 180 degrees.

Assume there are at most FOUR maximal ordered balanced runs. The two at p contribute combined length <=60 and any two other runs contribute each <=60, so there must be exactly four and the total B angular length is exactly 180. The generic B count is piecewise constant across finitely many phase events. Equality of its integral forces exactly three B generically in every orbit, hence B/M status alternates under 60-degree rotation and is invariant under 120-degree rotation. Ignoring isolated nonswitches, each B-status component is a consecutive open arc of angular length <=60 (otherwise it contains two B angles separated by 60). Their number is a positive multiple of three, at most four, and the lengths sum 180. Thus exactly three B components each length 60, separated by three M intervals each length 60. Only one B component splits into two ordered runs, precisely at p, with the same outside H and distinct inside A,A'; the other two are unsplit.

Consequently in one base 60-degree phase period there is a unique six-slot status-flip orbit of M/B switches, and exactly one other actual ordered-pair switch, the B/B split p. The latter must occur at a phase aligning a limiting source boundary ray, as shown above. There are no other changes to actual generic palettes. This is the complete four-run equality pattern to be excluded, regardless of any finite extra same-pair pass-through contacts.

## 3. Exact continuous-phase classification

We use the same categorical order-type encoding, generic orbit states, three-center local sign-cell coverage cut and physical index wrap as the double-B/B proof. The accompanying standalone script 'verify-simple5-single-bb-five-runs.js' implements the following precise change to that earlier replay (all details of the common compiler are in its Section4–6, summarized here for clarity).

Label the source sectors 0,...,4 in cyclic physical order, with M=5. Fix the first limiting boundary at angle 0 and lift the six-entry boundary list to endpoints 0,360 degrees with four ordered interior entries and consecutive gaps <=180. Divide angles by 12, keeping integer parts in blocks of 5 units (60 degrees), and replace all nonzero residues modulo 5 by integer ranks 1,...,k in increasing order, preserving zero and ties. There are at most four distinct nonzero residues. This preserves all comparisons of boundaries with each 60-degree tangent interval, including closed containment at alignment events, and also the gap <=15 test. Loop over all nondecreasing integer entries in [0,30] satisfying the gap cap and contiguous residue ranks. There are exactly 7,241 raw profiles. The open chart intervals between event residues are represented by their midpoints; alignments by the exact event residue. All comparisons are integer/half-integer categorical angle comparisons. This does not discretize actual metric angles.

At base phase alpha, the six physical q_i directions on the source rim are alpha+90+60 i. A source hue can appear inside a B pair only if its limiting sector is wholly in the respective NEAR semicircle; outside only if wholly in the antipodal FAR semicircle. At an ordinary phase both containments can be taken open, at an exact alignment closed. M can occur as a singleton. Enumerate all six-slot ordered palette states with exactly three B and consecutive-disjoint sets. Each state necessarily alternates status B/M.

Between any two actual limiting states of the equality pattern, admit only: (i) no change, (ii) the unique parity flip of all six slots, (iii) the single B/B split at one position. On a flip, the B component of length60 ending at a position i with LEFT B must begin at position i-1 with RIGHT B. In those three comparisons require the outside hue to agree; exactly ONE of the inside labels differs, the split component, and the other two ordered pairs agree. At the B/B split event, require common exterior H, distinct inside A,A', both from the closed NEAR list of that q_i, with all other source hues in its closed FAR list, A,A' consecutive and H adjacent to neither. Admit it only at a central boundary event, not ordinary open-chart phases. Use exhaustive finite (state, event budget) reachability in each chart and across events, with one permitted flip and one split, closing to the initial state across the actual 60-degree index wrap (LEFT physical slot i is previous stored slot i-1). This includes every possible actual sequence of finitely many allowed events. The script also explicitly recovers all nontrivial normalized closed traces, without dropping different allowed event sequences.

The necessary local geometry cut compares at any exact transition the union of LEFT/RIGHT palette labels (mandatory support at each q_i), and all potentially eligible source hues plus M. Inside/outside labels fix the sign to q. If a candidate hue is shared with a neighboring q_(i-1), then its actual half-arc occurrences toward or away from that neighbor force NEAR/FAR respectively (strict chord differences below or above 60 degrees). Use the same synchronized sign from the neighboring half-arcs. For q_(i+1) reverse the side roles. Unobserved signs of candidate hues are left unconstrained, and zero-width aligned sectors can retain both sign possibilities until restricted. Reject a conflicting mandatory label. The six strict local sign-cell vectors, in order (q,previous,next), are (F,F,F),(F,F,N),(N,F,N),(N,N,N),(N,N,F),(F,N,F); each must admit a possible hue. They are realized on small displacement directions 0,60,...,300 degrees at q_i when its outward direction is zero, since the inward directions to the three centers have angles 180,240,120 and all relevant dot products are nonzero. All are necessary by density. As in the double-B/B proof, no assertion of sufficiency or exact actual region realization is made by the relaxed sign masks.

Exact replay: the purely categorical angle/status/one-split test gives 325 raw surviving profiles of 7,241. Adding ONLY the local geometric cut just described leaves five raw profiles:
        [0,1,10,16,20,30]
        [0,1,11,15,21,30]
        [0,6,10,20,21,30]
        [0,6,15,16,26,30]
        [0,10,11,20,26,30].
They are the five cyclic choices of first sector of the SAME order type (the script asserts the cyclic rebasing with residue re-ranking). Thus after a cyclic relabeling and rotation we can use actual source boundary angles
                 0, epsilon, 120, 180+epsilon, 240, 360,
                 0 < epsilon < 60 degrees.                 (3.1)
This is an actual necessary angular relationship, not merely a representative metric fit: the only nonzero residue is epsilon, the integer-part entries 10 and20 fix exact multiples 120 and240, and entry16 fixes the same residue in block180. All five source sectors are then positive.

The complete normalized closed traces, four in total, are as follows (write M=5 and H=4). At phase 0 (the single status flip), the six points q_i form a regular hexagon; the three B components on arcs 0→1,2→3,4→5 have ordered labels
      (1,4) until phase epsilon within 0→1, then (2,4);
      (3,b) throughout 2→3;
      (0,c) throughout 4→5,
where b independently 0 or1 and c independently 2 or3. The B/B split p is at phase epsilon and slot i=0. Thus p has angular direction 90+epsilon. Precisely the LEFT/RIGHT words at the physical phase-zero switch orbit are
           L=[M,(2,4),M,(3,b),M,(0,c)],
           R=[(1,4),M,(3,b),M,(0,c),M].          (3.2)
The only other nontrivial transition is the single inside-label change (1,4)→(2,4) at event epsilon. The four traces are asserted explicitly. In particular all remaining patterns have the SAME necessary source profile and same split-component endpoints q_0,q_1. They are not actual realizability claims.

## 4. Exact synchronized support/sign enumeration at the six M/B endpoints

For (3.1) and the phase-zero orbit, the exact CLOSED eligible NEAR source lists at the six sites q_i are
           [0,1], [2,3], [2,3], [3,4], [0,4], [0,1].
FAR lists at position i are the respective list at i+3 mod6. They are disjoint from the NEAR lists (positive source widths), and M is unshared with q. Each q_i has mandatory support U_i=L_i union R_i from (3.2). No assumption on its support cardinality beyond those mandatory labels is needed for the following exact enumeration.

For every choice b,c, enumerate every support subset at q_i lying between U_i and its possible source labels plus M. Its signs to q for all shared hues are fixed by the exact hemisphere lists. For each adjacent unit edge q_i,q_(i+1), enumerate every common-hue NEAR/FAR sign assignment consistent with the actual half-arcs: for a shared hue occurring on the following half-arc at q_i or the preceding half-arc at q_(i+1), force NEAR; on the opposite halves force FAR; if both are forced discard, and otherwise leave unobserved signs free. This uses the same actual strict chord-distance and sign synchronization as Section 3. At q_i require each of its six strict sign vectors relative to q,previous,next to be compatible with a hue in its CHOSEN support. This time the common-hue signs across neighboring sites really agree by construction (a single edge sign vector). These are still only necessary conditions; no local cyclic sample word, degree bound for q_i or topology/shape condition at it is imposed by the verifier.

At the central source q there are twelve possible strict distance-sign cells relative to the six regular hexagon sites. Their NEAR index sets in cyclic order are
      01,012,12,123,23,234,34,345,45,450,50,501.
For sufficiently small radius r in (0,1), each q_i-disk NEAR condition on the r-circle is cos(theta-theta_i)>r/2, an angular interval of width strictly between 120 and180 degrees. Away from unit-circle crossings, exactly two or three consecutive q_i are NEAR. Each of the listed patterns is actually realized (rays at adjacent-direction bisectors give the two, rays toward q_i the three). There are no other strict patterns near q. Every such open cell needs a source hue consistent with the imposed common-hue signs from all six chosen supports; moreover EVERY one of q's five source hues must have some allowed strict cell, since its actual incident open regions accumulate at q and cannot be contained in finitely many circle boundaries. Use these necessary twelve-cell masks for incremental pruning as each endpoint support selection is added. Adding support/sign constraints only removes candidates. If a cell is empty or a source hue absent from all cells, the branch cannot extend.

The exact companion replay enumerates the edge-state cycles, keeping the same support option on both adjacent edges at a vertex. Apply the local six-cell condition at every vertex and the central mask condition just described. It gives EXACTLY ONE support/sign cycle for each of the four choices b,c. In bit masks (hue h represented by 1<<h), the support masks at q0,...,q5 are
             58,53,43,59,61,45,
the source-NEAR masks
              2, 4, 8,24,17, 1,
and the NEXT-neighbor-NEAR masks
             16,32,8+(1<<b),48,1+(1<<c),32.
The script asserts all arrays. In ordinary hue notation:
 vertex    support             NEAR relative q
 q0        {1,3,4,M}           {1}
 q1        {0,2,4,M}           {2}
 q2        {0,1,3,M}           {3}
 q3        {0,1,3,4,M}         {3,4}
 q4        {0,2,3,4,M}         {0,4}
 q5        {0,2,3,M}           {0}
In particular q0 and q1 are exact-four, hence simple by the earlier checked theorem. On q5–q0 the common hues {3,M} are M-NEAR,3-FAR. On q0–q1 the common hues {4,M} are 4-NEAR,M-FAR. On q1–q2 the common hues {0,M} are M-NEAR,0-FAR. These three edge signs and the q0,q1 supports do not depend on b,c. The remaining four-site data is included to make the exact compiler fully reproducible; the geometric contradiction below needs only the two split-component endpoints and their signs to the indicated shared centers.

## 5. Outer-equilateral-apex elimination of all four normalized traces

Normalize the central source q at the origin and use actual unit hexagon coordinates q_i=(cos(90+60i),sin(90+60i)). Let x=q0+q1, the OUTER intersection of their two unit circumferences (the other is q). Their distance from x is exactly one: x-q0=q1 and x-q1=q0. In coordinates centered at q0 or q1 with local outward direction from q as angle zero and counterclockwise orientation, the directions to q, previous and next hexagon sites are 180,240,120 degrees. The additional direction to x is 60 degrees at q0 and 300 degrees at q1. These are exact equilateral-triangle angle identities.

From the supports and signs in Section4, consider the allowable limiting sectors and the six strict local directions 0,60,...,300 around each of q0,q1. Write h=4 for repeated exterior H in the classification. At q0:
- hue1 is NEAR to q, unshared with both q5 and q1;
- hue3 is FAR to q and FAR to q5, unshared with q1;
- hue4 is FAR to q and NEAR to q1, unshared with q5;
- M is NEAR to q5 and FAR to q1, unshared with q.
Hence limiting angle arcs for 1,3,4,M lie respectively in [90,270],[-30,90],[30,90],[210,330] degrees (angles modulo360). Direct six-vector coverage from these exact support/sign conditions yields:
       direction    possible actual hue(s) at q0
            0       3 only
           60       3 or 4
          120       1 only
          180       1 only
          240       1 or M
          300       M only.
Each forced ray has a narrow open wedge of the same strict sign vector on all sufficiently small radii. Density means actual points in that wedge must have the forced hue. Thus there are actual points of hue3 approaching along angle0, actual 1 along 120 and180, and actual M along300. Hue4 need not have positive limiting opening here, but its limiting rays all lie in [30,90] and it is an actual supported hue accumulating at q0.

At q1 the roles are:
- hue2 NEAR to q, unshared with q0 and q2;
- hue0 FAR to q and FAR to q2, unshared with q0;
- hue4 FAR to q and NEAR to q0, unshared with q2;
- M FAR to q0 and NEAR to q2, unshared with q.
Their respective limiting cones are [90,270],[-90,30],[270,330],[30,150]. The corresponding forced ray table is
       direction    possible actual hue(s) at q1
            0       0 only
           60       M only
          120       2 or M
          180       2 only
          240       2 only
          300       0 or 4.
In particular actual 0 occurs arbitrarily close in the direction of angle0, actual M at60, actual 2 at180 and240. Hue4's limiting rays all lie in [270,330], even if a zero-opening sector.

For later use, the cyclic sector orders at these two simple exact-four vertices are now determined. At q0 take actual samples in small neighborhoods of directions 0 (3), some limiting 4 direction in [30,90], 120 (1) and 300 (M). They occur in that cyclic order in the local finite radial decomposition: the four listed angular ranges for these selected samples are separated by positive margins. Hue4 is supported and has actual points arbitrarily near it with limiting directions in its indicated closed cone, even if its limiting width zero. Since each of the four colors has only one actual local sector at q0, their cyclic order is exactly (3,4,1,M), up to cyclic rotation. The q1 analogue uses direction0 (0),60 (M),180 (2) and some limiting 4 direction in [270,330], giving (0,M,2,4). These orders require no assumption of positive opening for all four sectors.

### 5.1 Sightings around the apex, including zero-angle hues

If a hue has an actual point y arbitrarily close to a unit-separated center z with |y-x|<1, then for any X sufficiently close to x with |X-z|>1 the unit circle of X meets actual points of that hue in the same incident region at z. Indeed choose one fixed such actual y in the incident region sufficiently close to z, so |y-X|<1 persists in a neighborhood of x. That connected actual local region also has points approaching z, hence distances to X greater than one, because |X-z|>1. The continuous distance function on the connected region attains 1 by intermediate value. The converse with strict signs reversed is identical. We apply this with z=q0 or q1, each simple, so the used actual incident hue component has z in its closure. The argument only requires a strict sample and accumulation, not an entire straight actual radial segment.

For an actual point z+r e close to z and |x-z|=1, its distance to x is strictly below one when e dot (x-z)>0 with a fixed positive margin and r sufficiently small, and strictly above when the dot product is strictly negative. This is the exact formula |z+r e-x|^2=1-2r e dot (x-z)+r^2. The forced ray tables supply such actual samples; their direction neighborhoods can be taken sufficiently small to preserve the nonzero dot signs. At q0 the direction to x is 60 degrees. Thus 3 on ray0 and 1 on ray120 have strict distance <1 to x; 1 on ray180 and M on ray300 have strict distance >1. Hue4 has actual points with limiting directions in [30,90], uniformly strictly toward x (dot >=cos30), hence also actual samples at distance <1. Likewise at q1 the direction to x is 300 degrees. Hue0 on ray0, hue2 on ray240 and hue4 (its entire limiting cone [270,330]) provide <1 samples; hue2 on ray180 and M on ray60 provide >1 samples. These statements use only strict scalar products (the forced ray margins are 1/2, and the hue4 cone margin sqrt(3)/2), not numerical approximations.

In particular hue1 at q0 has actual incident points on BOTH strict sides of S(x,1), so x CANNOT support 1, by the fixed incident-sign rule if it did. Similarly x cannot support 2 from q1. Therefore L(x) is contained in {0,3,4,M}.

Because the unit circles centered q0,q1 cross transversely at x, all four sign quadrants relative to their two disks occur in nonempty open sets arbitrarily close to x. In each of the following three quadrants, the sighting argument gives the indicated actual hue witnesses on the unit circle of X for every sufficiently close X in that quadrant. (For finite many sightings choose one common sufficiently small neighborhood of x.)
 - X FAR from both q0,q1: from q0 sight {1,3,4}, from q1 {0,2,4}. Thus all five source hues are forbidden at X. Every actual point in this quadrant sufficiently close to x must have hue M.
 - X NEAR q0 and FAR q1: from q0 sight {1,M}, from q1 {0,2,4}. Every such actual X must have hue3.
 - X FAR q0 and NEAR q1: from q0 sight {1,3,4}, from q1 {2,M}. Every such actual X must have hue0.
Density of the actual union in each of these open quadrants implies x is in F_M,F_3,F_0. In combination with the two unavailable hues above, x is a true vertex with support size THREE or FOUR. No assumption about hue4's presence at x is made.

### 5.2 The incompatible two centered arcs

At q0 the hues M and3 are cyclically adjacent, as proved above, and both are supported at x. Relative to S(x,1), hue3 at q0 has NEAR sign (its strict <1 sample), while M FAR (its strict >1 sample). By fixed incident-sign uniqueness all points of their local incident regions have these respective signs. Thus every point of their shared nontrivial genuine boundary germ issuing from q0 belongs to S(x,1): the two actual incident regions approach it with opposite strict inequalities, whose limits force equality. This gives a nontrivial balanced unit-circle boundary arc centered x with pair {M,3}, since both are supported at x. Likewise at q1 the adjacent pair M,0, with respective FAR and NEAR signs relative to x, gives a nontrivial balanced arc centered x with pair {M,0}. Both arguments use actual neighboring sectors and exact distance signs, not a conjectural boundary assignment.

If |L(x)|=3, existence of either unit arc centered x contradicts the checked balanced-only low-hub exclusion (all such centers are high). If |L(x)|=4, x must be simple by the exact-four theorem. In a cycle of four distinct sectors a positive-length balanced arc can have side labels ONLY opposite (nonadjacent), by the fixed limiting-ray argument of Section 2. A given hue M has exactly one opposite partner in that four-cycle, so it cannot label two positive-length x-centered arcs with the distinct partners 3 and0. This is a contradiction in every case, irrespective of which hue occupies the fourth quadrant near x.

Thus all four remaining normalized traces are geometrically impossible, for every 0<epsilon<60 in (3.1) and all b,c. This eliminates the four-run equality pattern and proves the stated five-run theorem. The proof never assumes the remaining trace is realizable, and it explicitly permits zero-width single sectors at the exact-four endpoints where relevant. It relies only on local strict open sightings, the exact compiler and previously checked regular-map preparation, not on numerical sampling of the exterior.

## 6. Combined weighted arc charge

Choose one simple five-plus normal witness per repeated exact-five source, choosing B/B for each extreme source and possibly for some middle ones. At a simple exact-five q there are at most two selected B/B sources, because each contributes two distinct incoming balanced endpoint germs at q, centered at that repeated source, and degree q is five. Similarly full simple q can serve at most three such B/B sources. This capacity counts actual germs, not a speculative normal-axis cap.

Let S_B count simple exact-five sources serving at least one selected B/B repeat and S_2 those serving two. With the new theorem, each in S_B needs at least five outgoing compressed runs; the double-witness theorem upgrades S_2 to at least six, so together these add S_B+S_2 guaranteed outgoing runs over the checked generic exact-five baseline4. If both theorems are assumed, this extra is exactly the number of selected B/B repeated sources served by simple exact-five q, counted by their witness q. The safe earlier full source bound is 6F6+J (J counts full sources with at least seven maximal ordered-pair runs; under the full-seven theorem J=F6). Consequently for observation disk R,
     E_c(R) >= A4_R +4(S5+C5)_R +6F6_R+J_R+(S_B)_R+(S_2)_R.
All compressed balanced endpoints lie in the unit-expanded disk, whose ordinary true-vertex endpoint degree bound remains
     2 E_c(R) <= 3 V_c_(R+1)+4(A4+P4)_(R+1)
                        +5 S5_(R+1)+6 C5_(R+1)+6 F6_(R+1).
In the periodic finite-intensity case,
        6 f6+2j+3 s5+2 c5+2(s_B+s_2) <= 3 v_c+4 p4+2 a4.
Under the full-seven theorem replace the full-source term by 8 f6.

Every extreme repeated source in B_R selects its B/B witness in B_(R+1). At most 3F6_(R+1) of them can select full q. Those selecting simple exact-five q are counted in S_B+S_2, yielding
      (S_B+S_2)_(R+1) >= max(0, C_ext,R -3 F6_(R+1)).
In a periodic count the added nonnegative pressure term is therefore at least 2 max(0,c_ext-3 f6). In particular with no full sites the extreme repeat coefficient in the left-hand side rises from 2 to 4 (middle repeats remain baseline2, though selected B/B ones may add further). These are scope-accurate coupled endpoint/center inequalities, not a global contradiction.

## 7. Replay and conclusion

Run the standalone JavaScript verifier with Node.js. It uses only exact finite order-type arithmetic (small integers and half-integers), arrays, and bit masks, without an external solver. It asserts 7,241 raw profiles, 325 combinatorial/angle-only profiles, exactly five raw survivors all cyclic equivalent, exactly four complete normalized transition traces, and one support/sign cycle with the explicit masks of Section 4 for each trace. The final outer-apex elimination is given analytically in Section 5. It is genuine geometric strict-unit-distance reasoning and does not approximate any real positions. No claim is made for a non-B/B simple-five witness or an arbitrary regular map absent the joint normalization, and the remaining high-support branch is open.


**Related work.** The map-contact and unit-rim techniques originate in Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present claims have their stated prepared regular-map scope.
