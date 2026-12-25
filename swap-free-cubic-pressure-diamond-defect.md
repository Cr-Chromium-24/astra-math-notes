# Swap-free one-diagonal networks: forced higher-degree defects and finite edge pressure

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. The manuscript assumes the swap-free pressure-three theorem in swap-free-one-diagonal-pressure-three.md and all its antecedent pinned/mixed endpoint transfers. The exact three-mark replay is verify-swap-free-three-pressure-marks.js. This is a conditional regular-map result, not an exclusion of arbitrary large finite branching networks.

## 0. Setting and claims

Use exactly the all-active-one-diagonal exact4 high proximity component of the preceding manuscripts and assume NO palette-swap unit edge anywhere in that proximity component. Define G by mutual actual high unit rim switches. At each p mark just its outgoing BAD balanced/missing switches (high endpoint emits a pair wholly inside the indicated three-hue switch triple) and its mutual BINARY (missing/missing) switches. The preceding theorem proves π(p)≥3 for the count of these pressure marks, all actual distinct G neighbors, and hence d_G(p)≥3. It also proved exact phase-word adjacency restrictions used below. All degrees refer to the full G on that proximity component, not a cropped induced subgraph.

Call a G vertex of degree3 CUBIC for this manuscript only (it has four support hues, so this is not a low trichromatic map cubic!). Since π≤d_G, at every such G-cubic exactly three pressure marks occur and EVERY incident G edge is marked at that site.

**Theorem.**
1. Every G-cubic site is either type A: all three marks binary, their directions three consecutive 60-degree slots; or type B: two outgoing bad marks and exactly one binary mark.
2. Every type A G-cubic has at least one G neighbor of degree≥4.
3. For any finite connected component of G, let n,m count its vertices and edges; then it contains degree≥4 and
                          m ≥ 20n/13.
   In particular no finite connected G component is 3-regular.

There is NO claim that every infinite component contains a higher-degree site: a locally finite component consisting only of type B could have directed branching with unbounded local density, so the finite counting argument cannot simply be carried over. Nor do these inequalities rule out larger finite components with higher-degree vertices.

Prior local arc/reciprocity context: Sokolov–Voronov arXiv:2502.01958 and kooshi/hadwiger-nelson, plans/FS116-derivation.md (including RING-TRANSFER-QC and its retained gaps in the full RING-TRANSFER-Q problem). The present exact pressure-type classification and diamond proof are conditional on the new no-swap one-diagonal pinned-triple results, and do not assert any conclusion about their wider fragment class.

## 1. Necessary three-mark compiler

At a G-cubic, write rim macros X for the sole emitted pair, E/F for missing singletons. The unmarked X/M-type endpoints (low or mixed high) have same-type angular minors strictly <60 by the preceding swap-free transfer. Every equal X/M switch pair at unit is forbidden even marked; each equal E/F pair at unit requires a marked binary endpoint. Moreover the preceding manuscript Section5 proved:
- a marked X/M (bad) cannot be unit-related to any other X/M switch (marked or not);
- any E/F switch unit-related to a bad must be a mutual binary mark;
- an unmarked E/F switch cannot be the middle of three consecutive E/F switch sites at spacing60, since the two EF-support centers would force two EF boundary germs at an unmarked apex sharing only EF on one radial side (ordinary case excluded by the opposed-sign cone).
These are exact geometric necessities on the original word, even if some unmarked X/M are high mixed. We import no assumption they are low.

The 66 generic states are six-slot cyclic label vectors in E=0,F=1,X=2 with adjacent labels different. Switch pair codes are EF=1,XE=2,XF=5. At each transition record changed slots and their pairs. Allow any simultaneous event; choose its marks as a subset of the changed slots. Reject transitions violating the listed adjacent-unit rules or the unmarked EF middle-of-three rule. Each unmarked X/E and X/F pair type can occur in at most one slot of an event, and their chronological occurrences in a 60-degree phase interval are tracked by the same 13 categories as before: none; first slot only; moved once to its predecessor, thereafter fixed. The previous proof from strict minor separation<60 establishes these as necessary even at the closing wrap event. There is no tangent-sector availability test, numerical angle discretization or other extra geometric assumption in this compiler.

Designate one of the three marks to occur at slot0 of the closing phase t=60, with exact after-vector the cyclic left shift of the fixed initial vector. The other two marks may be at any number of distinct interior events, simultaneous with each other, or simultaneous with the designated mark at closing. At an interior event choose any subset of up to two real changing slots as marks, provided the total number of interior marks used is at most two. Besides the two low-type tracks and generic labels, the state stores n=number of interior marks used (0..2) and b=count of those that are bad (0..n). The actual slots used by interior marks may be forgotten after the simultaneous adjacency tests and exclusion from the two low tracks: no remaining test depends on their positions. At closing choose any subset of changing slots of size 3−n including slot0; every mark must change. Count its bad marks and add b. Require X occurrence (there is at least one X/M endpoint, marked or unmarked, since X occurs on a positive arc and the rim cannot be constant). Thus the exact number of marks is three, each either bad X/M or binary EF. All arbitrary finite event sequences with these necessary constraints are included by BFS closure over the finite state set, separately for every initial state, with exact wrap shift identity. No symmetry quotient or timeout.

Standalone exact replay:
                     generic states: 66
                     starts: 66
                     reachable expanded states totaled across starts: 144858
                     terminal rows: 402
                     bad mark count 0: 30 rows
                     bad mark count 2: 372 rows
                     bad count 1 or3: zero
It additionally asserts for ALL 30 rows with zero bad that n=0 (no interior marks), and the three marks occur simultaneously at closing in exactly one of the consecutive cyclic sets {0,1,2}, {0,1,5}, {0,4,5}; all three are E/F changes. Therefore their directions really are three consecutive 60-degree slots. This is a finite necessary-word classification, not sufficiency of any surviving row. It proves statement1 at a G-cubic, since every incident edge there is a pressure mark.

## 2. Unit-contact lemma and the geometry of an A center's middle neighbor

We use the following useful converse to high switch reciprocity: if two one-diagonal exact4 sites v,w are unit-related with exactly TWO shared hues and their strict signs mixed, then they are mutually high rim switches. Indeed if either punctured unit circle around one through the other has a genuine centered halfarc, both halfarcs cannot be such arcs (same emitted pair, two adjacencies at a simple target impossible), so one is centered and one actual, a balanced/missing change. Otherwise both are actual of the two available missing singleton labels, necessarily different by the mixed-sign single-sector argument. This proves mutuality in either case. For overlap-THREE mixed signs, the already audited reciprocal lemma gives one centered arc at each and hence mutual balanced/missing, with each endpoint high MIXED relative to the other's switch triple (extra shared source hue and its emitted pair uses that extra). In a swap-free component such an edge is UNMARKED at both ends, since neither is a bad or binary switch. In particular no G-cubic can have a mutual edge of mixed overlap-three, as it would have a nonmarked incident edge.

Let p be G-cubic type A, and q0,q1,q2 its three consecutive binary neighbors in that angular order, q1 the middle. Suppose q1 is also G-cubic (we do NOT yet assume degrees of q0,q2). All of q0,q1,q2 support the same two missing labels E,F of p, since each is an E/F switch on S(p). The point q1 has two other supported labels J,K, from p's source palette. The remaining two source labels of p are denoted J',K'. The signs of J,K at q1 relative p MUST be opposite. Otherwise choose their opposite strict sign side of S(p) near q1, where only E,F actual can occur. Both S(q0) and S(q2) pass through q1 unit and cross S(p) transversely there (the corresponding equilateral triangles). Their punctured arcs on that side, with centers supporting E,F, must both be genuine E/F balanced edges. The tangent lines are distinct, so they give two E/F adjacency germs at simple exact4 q1, impossible. Hence shared J,K signs are mixed, synchronized also at p relative q1.

At a small sector circle around q1 the two actual intersections with S(p) have different E,F hues (q1 is an E/F switch of p), and the near/far intervals contain opposite-sign J,K sectors. Hence cyclic order alternates the pairs E,F and J,K. These two are precisely the opposite pairs at q1, so q1 emits either EF or JK.

Each q_i with i=0,2 is unit from q1 and shares E,F with it. Along S(p) at q1, the actual E/F halfarcs have strictly opposite signs relative q_i, because their angular difference to the relevant point crosses60, and signs synchronize. Thus E,F have mixed signs at q1 relative q_i. Equal palettes are impossible (one-diagonal sites at unit), and overlap-three would force a mutual UNMARKED edge at q1 by the lemma above, impossible because q1 is G-cubic with all edges marked. Therefore the overlap is exactly TWO, namely E,F. The outer sites necessarily have identical support palettes
                      L(q0)=L(q2)={E,F,J',K'}.
Indeed their other two labels are among p's four source hues and cannot be J,K, already in q1's support. The mixed-overlap-two unit-contact lemma now proves BOTH q1-q0 and q1-q2 are mutual G edges. Since q1 had degree3, its neighbors are exactly p,q0,q2. The same is true of p by its original degree3. These four sites form the diamond of two equilateral triangles sharing p-q1, with no q0-q2 edge since their distance is √3. This conclusion required only p type A and its middle neighbor q1 G-cubic, regardless of the degrees of the outer sites.

## 3. Outer A impossible when the middle is cubic

In the diamond just obtained, suppose an outer site, say q0, is G-cubic TYPE A. Its neighbors already include p,q1, plus a third t. The two directions from q0 to p,q1 have minor separation60. In its type A triple of three consecutive directions, the middle neighbor must therefore be ONE OF p,q1 (among three consecutive 60-degree slots the only pair at separation60 includes the middle). Call this middle m. It is G-cubic. Applying the Section2 diamond conclusion now to A center q0 with its middle m, regardless of the degree of t, forces m to be mutually adjacent to BOTH of its outer neighbors including t. But m's three neighbors are exhausted in the original diamond: q0, the other of p,q1, and q2. By distinctness t would have to equal q2. This is impossible since |q0-q2|=√3, not a G edge. Hence any G-cubic outer vertex of this diamond must be type B, not A. In particular this argument does NOT assume its outside neighbor t G-cubic.

## 4. Every A has a degree≥4 neighbor

Assume p is G-cubic type A with ALL THREE neighbors also G-cubic, to reach contradiction. Section2 yields the diamond, and Section3 gives both outer q0,q2 of type B. At q1 we know the opposite pairs are EF and JK and its three neighbors are p,q0,q2. We examine its emitted pair carefully; p is not assumed binary on q1's rim merely because q1 is binary on p's rim.

If q1 emits JK, it cannot center any arc at q0 or q2 (they do not support J,K). Since these are actual mutual G switches, both are binary on q1's rim. That gives q1 at least two binary marks, ruling out type B (which has exactly one) and making it type A, with p also binary there.

If q1 emits EF, it cannot center an arc at p (p lacks E,F). Since p is its mutual switch, p is therefore binary on q1's rim. In this case q1 could initially be A or B. If it were B, its other two (outer) neighbors would both be bad OUTGOING balanced/missing marks. Then each of q0,q2 has emitted pair a cross of the emitted and missing pairs of q1, hence one E/F and one J'/K' hue by the bad palette rule. It sees q1 as a binary switch (the reciprocal end of the bad overlap-two edge). It cannot see p as a balanced/missing switch: such a switch would have to support its own emitted pair including one E/F, and p lacks E,F. Since p is a mutual edge it would see p as binary as well. Thus q0 would have two binary marks, impossible type B (and already excluded as A by Section3). Therefore q1 cannot be B.

In all cases q1 is A, hence its three mutual neighbors are binary switches of q1. In particular q0 also sees q1 as binary: if q0 centered a circular arc at q1 its emitted pair would have to be in their overlap EF, but EF are opposite sectors at q1 and cannot be adjacency labels there. No such arc is possible. They already are mutual, so from q0 the switch is missing/missing. Now q0 is B with exactly one binary mark, namely q1. Its edge to p must therefore be a BAD outgoing balanced/missing mark (every G edge of q0 is marked). This entails P_q0⊂L(p)∩L(q0)={J',K'}, so P_q0={J',K'}; the centered q0 arc at p makes these two labels adjacent at p.

But p and q1 are now binary on BOTH rims. Their common J,K signs were mixed (Section2). In a small actual sector circle around p, the two actual intersections with S(q1) have the two different Missing singleton labels of q1 within L(p), which are J',K'. The mixed near/far intervals contain the J,K sectors oppositely. Thus the cyclic order at p alternates the pairs J,K and J',K'; in particular J',K' are OPPOSITE at p, not adjacent. This contradicts the q0-centered adjacency germ. We have obtained contradiction without assuming a positive limiting angle for every sector (the actual small-circle order suffices).

This establishes that p A has at least one degree≥4 neighbor. The conclusion applies in an infinite G as well, by the finite diamond neighborhood only.

## 5. Improved finite edge count

Let a finite connected G component have a type A G-cubic vertices, b type B G-cubic vertices, and h vertices of degree≥4 (set H). All vertices have degree≥3. Write D=Σ_{v∈H}d_G(v), and let E_AH,E_BH denote the ordinary undirected edge counts between the indicated disjoint types. All degrees are the full graph degrees, and no edge leaves this connected component. Every A has at least one H neighbor by Section4, so E_AH≥a. Also E_AH+E_BH≤D (internal H-H edges count twice in D, which only helps).

Count the directed BAD outgoing marks from all B vertices: exactly 2b. Each destination counts that same edge as a BINARY mark (the overlap-two bad reciprocity rule). At a B target at most ONE such incoming bad edge is possible, because it has exactly one binary mark; hence B targets receive at most b of these directed edges. At A targets the incoming bad from B occupy edges B-A; their total at most E_AB≤3a−E_AH (the A degree sum, with A-A edges counted twice and omitted). At H targets at most E_BH. There is no duplication from directions: a bad outgoing edge has a binary reciprocal end, so cannot simultaneously be a bad outgoing mark in the other direction, and each B uses two distinct neighbors. Thus
          2b ≤ b + (3a−E_AH) + E_BH
              ≤ b+3a + D−2 E_AH
              ≤ b+a+D,
so b≤a+D. Since a≤E_AH≤D, the total n=a+b+h obeys n≤3D+h. For each H degree d≥4 we have d≤4(d−3) and 1≤d−3. Consequently
                 n≤13 Σ_{v∈H}(d_G(v)−3).
In particular any nonempty finite G component has an H site. Degree sum gives
         2m=3n+Σ_{v∈H}(d_G(v)−3) ≥ (3+1/13)n,
         m≥20n/13.
This excludes all finite 3-regular swap-free G components, not only small prisms, and improves the earlier m≥3n/2. No planar embedding/Euler bound was imposed on these unit-switch edges, which are not the map boundary graph. This is an actual finite G count, not a proof that a finite high proximity cluster cannot contain branching G components.

One cannot discard the finiteness hypothesis by bounding Euclidean area alone: no uniform packing bound for active exact4 sites was established. In an infinite H-free component, only type B could exist, and its directed bad-out graph would have outdegree two and indegree at most one, requiring graph growth; local finiteness by itself does not prevent exponential spatial growth with increasingly crowded sites. That remains a genuine next gap.