# A both-diagonal exact-four center with low unit rim forces two distinct nearby high centers

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This strengthens the previously proved both-diagonal isolation theorem into a local multiplicity statement, with no high vertex on the source's unit rim as explicit hypothesis. It does not exclude finite clusters of arbitrary type or solve plane six-colorability.

## 0. Setting and result

Use the prepared locally finite semialgebraic Jordan proper dense-open map, all balanced unit centers high (support≥4), exact4 four distinct singly occurring sectors, low3 either cubic or repeated cusp (the cusp is same-pair balanced pass-through). Fix an exact-four center p with cyclic source hues A,B,C,D and missing E,F. Suppose BOTH opposite pairs A/C and B/D actually occur on balanced arcs centered p. Assume no high site on S(p,1) (other high sites may occur elsewhere inside or outside radius two). This ensures every actual balanced/missing switch on the rim is low cubic.

**Theorem.** There are at least TWO distinct OTHER high sites at distances strictly less than two from p, neither at unit distance by hypothesis. More precisely the rim contains at least two distinct unordered complementary cubic-endpoint pairs NOT antipodal on S(p,1), each pair generating its second high center via the previously checked complementary transfer theorem.

Proof ingredients are both-diagonal-radius-two-isolation.md and its 208-sequence exact availability replay, the earlier no-same-pair low switch property, the complementary cubic endpoint transfer, and the new exact expanded finite phase replay verify-both-diagonal-two-neighbor.js. We specify the additional reductions and all tracking conditions. The result requires low supports ON the unit rim, not a sole-high radius-two disk. It does not assume both cuts occur at the generated high centers, nor require them to be exact4.

## 1. Reduction to the established macro word

By local finiteness and semialgebraicity the generic rim word has labels E,F (actual missing singletons), X=balanced A/C, Y=balanced B/D. Both X,Y present. All generic same-symbol unit chords forbidden (for X or Y use the actual side radial/angle IFT argument proved in the previous manuscript). A direct X/Y switch has support all four source hues at its endpoint and would be high, so none. Each balanced/missing switch has its exact three-element palette (X/E→A,C,E; X/F→A,C,F; Y/E→B,D,E; Y/F→B,D,F) and is cubic because a repeated low cusp cannot be a balanced/missing switch. Equal-unordered-pair switches cannot be unit separated: X/E etc via identical low lists and low-centered boundary contradiction; E/F via the second low-centered circle transversely crossing the p-rim, yielding two distinct source hues from inside/outside actual points in addition to E,F at the other switch. The proof only needs low support on the unit rim, so remains valid with other high sites nearby.

Write
                a=n_XE, b=n_YF, c=n_XF, d=n_YE
for actual counts of the four balanced/missing switch types. The total numbers of endpoints of X runs and of Y runs are respectively a+c and b+d, positive even integers because each run has two endpoints and no X/Y switch. Complementary endpoint pairs are exactly XE with YF, and XF with YE. Each endpoint has at most one antipodal partner on S(p,1). Let k be the number of ANTIPODAL pairs between the a XE and b YF sites, and l between the c XF and d YE sites. Then
          0≤k≤min(a,b), 0≤l≤min(c,d),
and the total number of nonantipodal complementary pairs is
                           T=ab−k+cd−l.
All pairs counted are distinct unordered endpoint pairs; types disjoint ensure no repetition across the two products. If T=0, the preceding both-diagonal isolated-word obstruction already eliminates such a rim: it used solely no complementary endpoint pair nonantipodal (then either all B endpoints same missing or the unique antipodally matched two-run case), the low-rim word constraints and sector availability. It did not use any other aspect of sole-high isolation after the endpoint assumption. Thus we need only exclude T=1.

## 2. Exhaustive count classification when T=1

Both summands of T are nonnegative integers. Exchange a/c and b/d by relabeling the two missing hues if necessary so
                            ab−k=1, cd−l=0.
If a or b is zero the first equality fails. If both ≥2 then ab−min(a,b)≥2. If one is1 and the other≥3 then ab−min≥2. Therefore the only possibilities are
                  (a,b,k)=(1,1,0),(1,2,1),(2,1,1).
For the other combo cd−l=0, either c=0 or d=0 (then l=0), or c=d=l=1, since every endpoint has at most one antipodal partner.

For (a,b,k)=(1,1,0), the positive even endpoint counts a+c,b+d imply c,d odd and nonzero; thus c=d=l=1. There is one X run and one Y run, each with different missing labels at its two endpoints. Their XF/YE endpoints are antipodal, their XE/YF endpoints NOT antipodal.

For (a,b,k)=(1,2,1), parity implies c odd positive and d even. Zero cd−l forces d=0. Thus there is exactly one XE endpoint, exactly two YF endpoints (one Y run), NO YE endpoint, exactly one antipodal complementary pairing between XE and YF, and an arbitrary positive odd number of XF endpoints. The case (2,1,1) is equivalent by simultaneously exchanging macro labels X↔Y and missing names E↔F, which interchanges a↔b and c↔d. Swapping X,Y amounts to rotating the cyclic source label names by one position (and thus is covered by the exhaustive sector availability enumeration). Therefore the single-Y-run case may be treated in the stated normalization without losing any actual map.

## 3. The two mixed runs case impossible by a missing-only gap

First note any generic rim interval of length strictly greater than120° with only actual missing singleton labels E,F is impossible under low-rim assumption. For an open representative interval (u,v) of length >120, the subinterval (u,v−60°) has length>60°, so contains a genuine E/F switch (otherwise it is a constant label on an arc exceeding60°, violating generic same-label unit chord exclusion). Its +60° translated point is still inside the missing-only interval, and its local actual one-sided labels must be the opposite of the first switch's labels (by the 60° chord rule for the two actual singleton hues). Thus it too switches E/F, contradiction at the two unit-separated same-pair low sites. Finite boundary contacts can be avoided in each adjacent open word portion. This argument needs the interval length strict >120°, not ≥120°.

In the first count case normalize the sole X run from XE endpoint angle0 to XF endpoint angle α with 0<α≤60°, preceding label E and following F, choosing orientation accordingly. The YE endpoint is antipodal to XF, at α+180°. Let β∈(0,60°] be the Y run length. If Y starts at its YE endpoint (orientation E→Y→F), the missing-only gap between end of X at α and start of Y at α+180° has length180°, impossible. If Y ends at its YE endpoint (orientation F→Y→E), it starts at α+180°−β. The two missing-only gaps have lengths 180°−β and 180°−α. They are both ≥120°. If both equal120°, then α=β=60°, and the YF endpoint is at180°, antipodal to XE, contrary to k=0. Therefore at least one gap is strictly longer than120°, again impossible. These two angular orders exhaust the possibilities since the antipodal YE endpoint's angle is between180° and240° and the positive short Y run has length≤60°, disjoint from the X run near zero. This handles exact length60 without relying on the strict-gap argument at equality.

It remains to exclude the second normalized count case by finite replay.

## 4. Exact angular availability data carried over

All source sector widths at p are strictly between zero and180°, because each hue appears on a positive-length balanced arc (dual NEAR/FAR interval then positive) and each opposite pair is realized (the other pair's tangent straddling sectors must have positive openings at generic normals). At a generic normal q−p on S(p,1), the two antipodal tangent directions lie in distinct limiting sectors. Both those hues straddle the near/far halfplane relative q, hence cannot be shared with q. If a balanced arc is possible, its pair is therefore exactly the two remaining hue labels. If tangent sectors are A,C then only Y=B/D permitted; if B,D then only X=A/C; if tangent sectors adjacent then no balanced macro available. E,F are always permitted in this relaxed availability. Inside/outside orientation is not imposed, weakening the necessary conditions.

Use the exact boundary-remainder reduction in Section5 of both-diagonal-radius-two-isolation.md: rotate first sector boundary to0, others b_j=60 k_j+r_j, r_j∈[0,60). Replacing distinct positive remainders in weak order by 15,30,45, preserving zero, every equality/tie and integer bins, preserves strict boundary order and all comparisons of consecutive gaps to180°. The six tangent slot sector identities on successive open phase intervals depend only on these bins and weak order. Thus the same 24-position grid gives all possible availability sequences, not just discretely chosen angular widths. There are 891 legal representatives, 208 distinct phase availability sequences and 18 distinct individual patterns. This includes every weak ordering and simultaneous sector-boundary event. At exact event angles no generic availability asserted; only preceding/following open intervals are used.

## 5. Expanded phase automaton for single Y run and sole XE endpoint

The phase has six slots at t+60°i (t is a tangent angle plus fixed rotation). A state is a cyclic vector of labels E,F,X,Y with adjacent distinct, including last/first. There are 732 such basic vectors. At a fixed availability interval, restrict to states with singleton E/F anywhere and X/Y only where that macro allowed. In the remaining count case every actual direct switch is one of
                         E/F, E/X, F/X, F/Y
(NO X/Y and NO Y/E). For any simultaneous state transition v→w require that every changed slot uses one of those four pairs, and that no two adjacent slots switch the same unordered pair. These conditions are necessary no matter how many slots change simultaneously. (The proof does not require different event times for actual switches.)

Record three cumulative nonnegative integers for each path of transitions:
  nXE = number of XE switches so far,
  nYF = number of YF switches so far,
  nP  = number of ANTIPODAL XE+YF switch pairs so far.

At a transition count new XE and YF slots exactly. For each XE switch at slot i, if opposite slot i+3 (mod6) at THAT SAME transition has YF switch, add one to nP. Antipodal switch points occur at the same phase t modulo60 and slots separated by3, including when multiple switches coincide with a boundary event. Scanning only XE avoids double count. Conversely any antipodal XE/YF pair is detected exactly once in this way. The final wrap transition counts too.

The target case requires final (nXE,nYF,nP)=(1,2,1). Counts monotone; discard states exceeding any of these budgets. All other switch counts, in particular XF (whose actual number is positive odd) and E/F, are left unrestricted: this is a relaxation and cannot wrongly eliminate an actual word. No inside/outside arc orientation is imposed. The target counts themselves force use of both balanced macro symbols.

Within each fixed availability phase interval, compute finite reachability on expanded states (v,nXE,nYF,nP) under the allowed transitions with valid destination macro availability and counts within budget. The closure computation explores all such states reachable by ANY finite sequence, including zero transitions and arbitrarily many zero-cost switches, safely collapsing repeated expanded states. An actual word has a finite sequence, so must be contained in this reachability closure. Across an availability boundary allow one simultaneous transition to a state allowed in the next open interval, updating counts in the same way. If there is no actual switch at the event, the identity transition possible. This includes simultaneous switches at tied geometric phase events. Distinct actual transition times within each interval are not forced by the computation; arbitrary finite walks are a necessary relaxation.

For each choice of initial allowed state s0 immediately after phase0, start all counts zero; take closure in each phase interval in turn and all allowed boundary transitions. Finally allow a transition from a reachable state at end of last interval to the one-slot cyclic shift of s0, counted as the phase-zero wrap, since slot i at t=60+ is slot i+1 at t=0+. Test whether all three target counts then hold. Thus each actual rim switch in one full circle is counted once (by its phase event and slot, wrap includes exactly those at phase0), and every antipodal pairing once. The positive count budgets do not assume simultaneous events absent; they only omit transitions that already exceed the final prescribed monotone counts. No pruning based on an unknown sign or actual labels was added.

The standalone exact replay verify-both-diagonal-two-neighbor.js implements this finite BFS. On the current run (light host JS, about 17 seconds) it gives:

       states: 732
       representatives: 891
       distinctSequences: 208
       distinctPatterns: 18
       survivors: 0
       examples: []

It explicitly enumerates all basic states and every allowed simultaneous transition (with the three increment counts), uses doubled integer midpoints for availability, expands visited states with bounded count encodings, handles both interior closure/event link and wrap. It does not use a SAT timeout or sampling. A surviving abstract sequence would only have been a necessary candidate; zero survivors excludes every actual normalized second case because all actual phase histories are admitted by the above relaxed reachability. Thus T=1 impossible.

Together with T=0 excluded by the previous proof, we conclude T≥2.

## 6. Distinct high centers and scope

For each nonantipodal complementary cubic endpoint pair {x,y} counted in T, the independently checked local cut-transfer theorem gives another high center p'=x+y−p with 0<|p'−p|<2. Two DIFFERENT such unordered endpoint pairs cannot give the same p': because p and p' are distinct and their distance strictly between zero and two, their two unit circumferences have exactly two intersection points, which are precisely the endpoints of any pair yielding that p'. Thus each pair gives a distinct high center. By the low-rim premise none of these centers is at unit distance from p.

Consequently a both-diagonal exact4 center with no high unit neighbor has at least TWO distinct other high sites strictly within distance two. In particular a two-site high cluster whose centers are not unit separated cannot contain such a both-diagonal vertex if it has no other high within that radius. The theorem does not infer unbounded cluster size or uniform minimum density of these second centers beyond the local multiplicity statement. It says nothing analogous for a one-diagonal center with a high neighbor. All results are restricted to the jointly prepared regular map, not a full six-color exclusion.


**Related work.** The map-contact and unit-rim techniques originate in Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present claims have their stated prepared regular-map scope.
