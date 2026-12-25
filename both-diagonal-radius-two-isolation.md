# Both-diagonal active-four centers cannot be isolated in closed radius two

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This gives a finite exact obstruction to the remaining isolated active4 case. Together with the independently checked one-diagonal isolation theorem it would exclude isolated high-four centers (conditional on the prepared map). It does NOT assert that all such vertices or their clusters are impossible, or solve arbitrary six-colorability.

## 0. Setting, input lemmas and statement

Use the jointly prepared locally finite semialgebraic Jordan six-hue proper dense-open map. Every actual hue union U_h is open, the six are disjoint and dense in union, no unit same-hue actual pair. Closed support F_h=cl U_h and support list L(q). Every nontrivial unit-circle boundary arc is balanced and has a high center (support≥4). True vertices have ≥3 hues. Exact4 vertices have precisely four distinct singly occurring sectors of limiting widths≤π. Low3 vertices are cubic three single sectors or repeated antipodal cusps; a low cusp on a balanced rim is a same-ordered-pair pass-through, not a real label switch (paired endpoint theorem).

At an exact4 p with cyclic labels A,B,C,D, every centered balanced arc has opposite label pair, either A/C or B/D. This is the verified adjacent-sector dual-angle restriction. Let E,F be the two missing hues. Use the previously checked complementary cubic-endpoint transfer: if cubic endpoints x,y of balanced arcs centered p have complementary three-element support lists and 0<|x−y|<2, then the second common unit-circle center p'=x+y−p is high, with an actual centered arc incident at at least one endpoint.

**Theorem.** Suppose both opposite pairs A/C and B/D occur on positive-length centered balanced arcs at p. Then some OTHER high site lies in the CLOSED disk B̄(p,2). In fact this proof excludes p as sole high in OPEN B(p,2), since every newly forced second common center below is at strict distance<2 and all direct rim vertices at distance1. The closed-disk form is sufficient for combination with one-diagonal isolation.

The proof has an analytic reduction to two macro word cases. One is contradicted analytically; the other is ruled out by a complete finite availability/phase automaton. The standalone exact replay is verify-both-diagonal-isolation.js. It uses only integer angles for its finite representatives and midpoint comparisons. All hypotheses and conservative relaxations of the automaton are specified below.

Dependencies: exact4 no-repeat, dual-angle opposite-pair lemma, paired low-cusp incidence, complementary cubic endpoint transfer (complementary-cubic-endpoint-high-transfer.md), fixed common-hue signs and closure-to-open unit exclusion. Sokolov–Voronov arXiv:2502.01958 DOI 10.1016/j.disc.2026.115321 is the source for the underlying binary/transverse switch circle method; the present two-diagonal isolation and its phase computation are the new derived constraint.

## 1. Isolated rim gives a four-symbol proper word

Assume p is the only high site in the open B(p,2). Then every true vertex on S(p,1) is low. A generic point of its rim is either actual missing hue E or F, or lies on an ordinary centered balanced arc with pair A/C or B/D. Denote the latter two macro symbols X and Y, respectively. The generic angular word is piecewise constant with finitely many exceptional points and switches by local finiteness and semialgebraicity. Merge consecutive same-symbol arcs across isolated nonswitch boundary contacts.

Two generic word-interior points at angular difference60° must have DIFFERENT macro labels. For E and F this is actual same-hue unit exclusion. For X (respectively Y) two generic points of centered balanced arcs with that pair support the same two labels; choose one actual common hue on its appropriate side near each point. For nonzero sufficiently small side radial displacements of the prescribed signs, adjust the angle of the second point slightly to make the distance exactly one. The squared-distance chord equation has nonzero derivative in that angle at 60°, so IFT applies, and the points stay on their chosen actual sides of the ordinary centered circular edges. This yields a forbidden actual same-hue unit pair. Isolated nongeneric points in word interiors do not affect the abstract property, by tiny common angular perturbation within the same two open word arcs.

A direct X/Y switch is impossible under isolation: its endpoint supports both opposite pairs, all four hues of p, hence is another high rim vertex. Any switch of a balanced label and a missing hue has exactly the three labels of that pair and the missing singleton (not high); it is a true cubic vertex, because the repeated low cusp only yields a same-pair pass-through on a centered balanced rim. Thus X/E switch palettes are precisely A,C,E; X/F palettes A,C,F; Y/E palettes B,D,E; Y/F palettes B,D,F.

No two switches of the SAME unordered macro label pair can be unit apart. For a balanced/missing pair their support lists are identical low triples; if unit-separated the local unit circle centered at one in the other's neighborhood has all actual available hues supported by the center, forcing a forbidden low-centered unit boundary arc. For the E/F pair, at unit-separated E/F switches x,y on the p rim, S(y,1) near x cannot have actual E or F (both supported y), and has no unit boundary arc centered y since y low. The circles S(y),S(p) intersect transversely at x (equilateral geometry). Therefore their punctured short half-arcs on S(y) inside and outside B(p,1) give actual source hues different from E,F. Both support at x and cannot be equal because such a common source hue shared with p has a unique strict sign on all its incident actual x regions. Hence x would support ≥4, contrary to isolation. This proof applies whether the original E/F switch is ordinary or a true low vertex.

These are necessary word properties without assigning actual boundary colors: generic label inequality at shift60, no X/Y direct switch, and no same unordered switch pair at adjacent shift positions.

## 2. Complementary endpoint pairing reduces to two cases

For each balanced/missing switch type X/E etc denote its finite set of actual endpoint sites by that notation. Every X or Y run has both endpoints of one of these types, since X/Y direct transitions forbidden.

For any x∈X/E and y∈Y/F their cubic palettes are complementary; likewise a pair X/F,Y/E is complementary. If they were not antipodal on S(p,1), their distance would be strictly between zero and two, and the complementary endpoint transfer theorem forces another high center p' distinct from p with |p'−p|<2. This contradicts isolation. Thus in each of the two complementary combinations, if both sets nonempty, EVERY pair across the two sets must be antipodal. The antipode of a point is unique, so both sets must then be singletons.

Because both macro symbols X,Y occur, their switch counts satisfy n_XE+n_XF≥2 and even, n_YE+n_YF≥2 and even. The preceding singleton condition implies exactly one of these forms:
1. All X and Y switch endpoints use the SAME one missing hue (say E by swapping names). If X had only E endpoints, n_XE≥2 excludes any Y/F; then Y also only E. The symmetric case follows.
2. Each of X and Y has endpoints with BOTH missing hues. Indeed if X had both but Y only E, n_YE≥2 contradicts nonempty X/F by singleton rule (and similarly Y only F). Thus all four counts positive, forcing each count exactly one. There is consequently exactly one X run and one Y run, each flanked by E,F of opposite labels, with cross-paired complementary endpoints antipodal.

Case1 includes the possibility the other missing hue F never appears in the generic word. We will not assume it appears in the finite phase replay. All switch types in case1 are E/X, E/Y, E/F, with no other direct transitions. Case2 is handled first by an elementary argument.

## 3. The unique antipodal-pair case is impossible

In case2 rotate/reflect so the X/E endpoint is at angle0 and the X/F endpoint at angle ℓ, 0<ℓ≤60° (the upper bound from generic same-label chord exclusion). Thus X occupies (0,ℓ), with E preceding and F following. The antipodal matching forces Y/F at180° and Y/E at180°+ℓ, so Y occupies (180°,180°+ℓ) with F preceding and E following. The Y run must be this short interval, not the long complementary arc of length≥300°. There are no other balanced runs, so the missing gap (ℓ,180°) uses only E,F and is actual F at both ends' short inner half-arcs. The gap (180°+ℓ,360°) starts and ends in actual E.

For any generic phase t∈(0,ℓ), the six-orbit labels at t+60°i for i=0,…,5 have the form
                         (X, u, not u, Y, v, not v)
where u,v∈{E,F}, and not denotes the other missing hue. This follows because slots1,2 lie in the first missing gap, slots4,5 in the second, and adjacent equal E/F forbidden. Neither u nor v can change as t varies within this interval: if one did, BOTH adjacent slots of its respective pair of positions would switch E/F at the same phase to maintain opposite labels. Their switch points would be unit separated with identical unordered E/F pair, contrary to Section1.

First let ℓ<60°. For t∈(ℓ,60°), the whole six-orbit lies in missing gaps, so alternates E,F. Its phase cannot change inside that interval (would make all six same-pair switches simultaneously, in particular adjacent ones). Immediately after t=ℓ, slot0 is F by the endpoint of X, hence the vector throughout this interval is (F,E,F,E,F,E). Immediately before t=0 the vector is its cyclic backward shift, (E,F,E,F,E,F), consistent with the two B entries. As t crosses zero into the X/Y phase, each of the two adjacent missing-slot pairs 1,2 and 4,5 must retain its phase. If one flipped, both its slots would switch E/F at unit separation, forbidden. Thus inside t∈(0,ℓ), u=F and v=E. But at t=ℓ the phase after is (F,E,F,E,F,E), so both slots1,2 would switch from F,E to E,F as the X/Y runs end, impossible. None of this requires all other switches occurring at different phase; simultaneous switches within adjacent binary pairs are exactly what is forbidden.

If ℓ=60°, there is no all-missing phase interval. The same vector form holds for t∈(0,60°) and u,v remain constant. The first missing gap (60°,180°) begins and ends in F. Its actual labels near 60° from the right are slot1 at t→0+, so u=F; near180° from the left they are slot2 as t→60−, so not u=F. Contradiction. This includes the exact length60 boundary case without using an absent open phase interval.

Thus only case1 could survive.

## 4. Dual-angular availability for case1 (no overrestriction)

Now assume E is the common missing hue at all balanced run endpoints. Then every direct macro switch has one label E and one of F,X,Y. Adjacent X/Y switches are forbidden as above; X/F,Y/F absent by hypothesis. We make no assumption on missing F runs or phase order, beyond the unit-label/switch restrictions of Section1.

Both opposite pairs occur on positive-length centered arcs, so all four singly occurring limiting sector widths at p are STRICTLY between zero and180°. For upper strictness, every hue participates in a nontrivial balanced arc; its allowed NEAR or FAR normal interval (width 180° minus its sector width) must have positive length. For lower strictness, consider a generic normal of a balanced arc of pair A/C. The two antipodal tangent directions at p are not limiting sector boundaries (exclude finitely many angles). They lie in distinct positive-width sectors, since each width<180°. Each of those two sectors straddles the normal's sign halves, hence its hue cannot be shared with the arc point (the dual limiting-ray sign would fail). The two shared balanced labels are A,C, so the straddling sector hues must be precisely B,D, both positive-width. Similarly the existence of a B/D arc forces positive widths of A,C. This proves strict positivity of all four.

For an arbitrary generic normal n at p, its two antipodal perpendicular directions lie strictly inside two distinct limiting sectors. These two hues are disallowed as supported labels at a unit target in that direction, because they straddle the two sign half-planes. If the generic point is balanced, its ONLY possible two side labels are the remaining two. They must be opposite sectors at p. Therefore:
- tangent sectors A,C ⇒ the only possible balanced macro is Y (B/D);
- tangent sectors B,D ⇒ the only possible balanced macro is X (A/C);
- tangent sectors adjacent ⇒ no balanced macro is possible.
We do not REQUIRE a balanced arc where its macro is allowed, and do NOT use the finer inside/outside orientation. Actual singleton E,F remain permitted by this relaxation at every generic direction. We use no condition on angular directions exactly at limiting boundaries; those finitely many phase points can be switch times, and both actual one-sided intervals are treated with their generic availability. Thus this is a necessary-only finite reduction, not an assumption that the angular rules themselves suffice for an actual map.

## 5. Exact remainder-order reduction to a 24-point grid

Measure angles in degrees. Rotate so the beginning limiting boundary of sector A is at angle b_0=0. The subsequent cyclic boundaries are
        0<b_1<b_2<b_3<360=b_4,
with each consecutive gap strictly <180°, as proved. For normal-angle parameter, use its tangent angle shifted by +90°, reducing the phase variable t modulo60. The six orbit tangent endpoints then have angles t+60i, and the opposite tangent of slot i is slot i+3 mod6. This means availability in Section4 is determined by which of sectors A,B,C,D contain the six tangent endpoints.

Write b_j=60k_j+r_j for j=1,2,3, k_j∈{0,…,5}, 0≤r_j<60. On every open phase interval of t∈[0,60] between the distinct remainders r_j and the endpoints 0,60, the six sector identities are fixed. All such identities and their successive availability vectors depend ONLY on:
 (i) the integer bins k_j;
 (ii) the weak order of the three remainders, INCLUDING ties and equality to zero.
Thus replace the distinct positive remainders in increasing order by 15,30,45 as needed, preserving zero and all ties, leaving each k_j unchanged. This does not change validity of the strict inequalities on the sector boundaries and their gaps: for each difference 60Δk+(r_i−r_j), comparisons to 0 and 180 are determined by the integer bin difference and the sign/order of remainder difference (the latter always between −60 and 60). The last boundary 360 has zero remainder and fixed integer bin6, as does the initial 0 bin0. It also does not change the sequence of sector identities on the open phase intervals, since comparing t+60i to any b_j uses exactly those bins and which phase interval between remainders contains t. In particular tied events remain simultaneous. Replacing positive values by the equally spaced representative values is NOT a discretization of actual angular widths or a restriction to maps with such widths; it exhausts the combinatorial data of all allowed phase sequences.

We can therefore enumerate b_1,b_2,b_3 as increasing triples of strict internal points of the grid of 24 positions 0,15,…,345 (with 360 added as final boundary), retaining gaps strictly less than180. This yields 891 valid representative tuples. For each compute the phase availability sequence by taking an exact midpoint of each open phase interval and evaluating its six tangent sector identities. There are 208 distinct sequences; only 18 distinct individual availability vectors occur in these sequences. The standalone replay evaluates angles doubled at midpoints (integers) to avoid floating arithmetic.

## 6. Finite state path necessary condition

Encode E=0,F=1,X=2,Y=3. A state v is the six generic labels at t+60i in the above angular parameter (the actual rim normals shifted by -90). Its cyclic consecutive labels differ, including last/first, by same-label unit exclusion. There are exactly 732 such states (also enumerated directly). For each open phase interval with fixed availability vector pat_i∈{0,2,3}, where zero means neither balanced macro allowed, retain only states whose every slot is E or F or its indicated permitted B macro (X/Y). The direction rule allows singleton E,F in all slots, so this is a relaxation.

At a switch phase, several orbit slots may change SIMULTANEOUSLY. Define a symmetric allowed transition from v to w by these two necessary conditions:
* every changed slot switches between E and one of F,X,Y (all real switches have E as one endpoint label in case1);
* no two cyclic-adjacent slots change with the same unordered pair (for E/non-E switches this means the same other label). Such slots would be actual same-pair switch endpoints at angular difference60°, forbidden by Section1.
Unchanged slots allowed; the transition may change any number of slots at once. This does not assume actual switches occur one at a time or forbid tied angular events. At a phase boundary, the before-state belongs to the preceding interval's availability and the after-state to the following availability; the same transition conditions apply, whether or not the geometric sector boundary event itself is also an actual rim switch. An exact isolated angle is ignored; its actual arc half-labels determine the switch as usual.

Within each fixed open availability interval, an actual finite circular word, lifted to the six-slot phase parameter, traverses a finite walk in the corresponding allowed state graph. Because the transition condition is symmetric, each such walk remains in a single connected component of that finite graph. We may RELAX its possible behavior by allowing any path within the connected component, with unrestricted finite number/placement of switches. The component's accumulated macro-use bits record whether ANY of its states uses X and whether ANY uses Y; if the actual word uses either during that interval, the corresponding component bit is set. This is an overapproximation for necessity, not an assertion that every such state path can be realized by a map.

Between consecutive availability intervals, allow an edge of the component graph whenever at least one state in the earlier component and one in the later satisfy the transition rule. Track the OR of the accumulated X/Y bits along paths. Since both diagonal arc types exist somewhere in the actual rim word and positive-length arcs meet an open phase interval, any actual path must eventually have both bits.

The wrap condition at t=60 is important: the slot i just after t=60 equals slot i+1 just after t=0, modulo6. Thus the final component must admit a state with valid transition to the ONE-SLOT cyclic shift of a state in the initial component. The exact starting state is not prescribed. Testing all initial components and all such shifted states is a relaxation containing every actual wrap. Simultaneous boundary events at phase zero are covered by this same last-to-shifted-first transition. No artificial requirement of equal unshifted vectors is imposed.

Algorithm: enumerate all possible representative availability sequences from Section5, deduplicated. For each, enumerate the allowed components at its successive intervals, compute component-to-component links from valid state transitions, and propagate possible component/bit-mask pairs from each starting component. Check the final wrap transition with both bits. This is a finite exact necessity for any actual isolated both-diagonal word in case1.

## 7. Standalone replay and result

Use verify-both-diagonal-isolation.js, standalone JavaScript with no dependencies except standard language objects. It explicitly generates the 732 states, all symmetric transitions, the exact boundary representatives and doubled midpoint sector identities, component reachability, OR flags and wrap shifts. It prints the following replay summary:

    states: 732
    representatives: 891
    distinctSequences: 208
    distinctPatterns: 18
    survivors: 0
    examples: []

The assertion at its end checks the key state/sequence/pattern/survivor counts. All allowed labels and transition tests are finite discrete operations; angles are integral representative values and doubled integer midpoints. It does not sample arbitrary angles or solve an approximate optimization. The weak-remainder proof and component relaxation show that any actual word in case1 would give a survivor of this exact finite test, irrespective of how many actual switches occur in each open phase interval. Zero survivors therefore excludes case1.

Case2 was excluded analytically in Section3; thus the isolated both-diagonal center cannot exist. This proves the theorem (even under absence of any other high site in OPEN radius two). Together with the separately independently checked one-diagonal theorem requiring sole high in CLOSED radius two, every active4 high site has another high site within closed radius two. Passive4 sites already force high rim switches within unit distance. Thus every exact-four high site has some other high neighbor within distance≤2 in the jointly prepared map. No assertion for full/five support isolation is needed for this corollary, and no further conclusion about size, density above previous bounds, or shapes of connected high-site clusters follows merely from it.

## 8. Scope

The theorem rules out a local sole-high neighborhood, not an active4 vertex within a cluster containing other high sites. The finite compiler uses macro symbols only as a necessary constraint on the physical rim; it is not a four-coloring of the entire plane. It does not assume all switch sites outside the tested rim are low, except as needed for the exact complementary endpoint contradiction under sole-high radius two. No transfer to arbitrary nonregular six-colorings is claimed.
