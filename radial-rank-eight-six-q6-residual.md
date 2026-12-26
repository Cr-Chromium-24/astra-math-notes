# Rank-eight shortest-six: completing q=6 by one-hole moment lookahead

*AI-assisted working manuscript; independently verified by multiple reviewers, not externally peer reviewed.*

Frozen 26 December 2026. All 23 q=6 residual linear orbits in exact structural enumeration radial-rank-eight-six-q5-q6-residual-profiles.json (zero-based entries R[44..66]) are excluded by exhaustive exact necessary tests on radial representative assignments. The companion verify-rank-eight-six-q6-residual.js asserts each traversal array. Version 2 uses the same new one-hole lookahead algorithm for ALL 23 profiles. The first nine were additionally completed independently with the older joint projected-moment algorithm in v1. Every terminal count zero. Incomplete exploratory attempts on profile53 are NOT used. This is a restricted finite marked-graph theorem.

## Statement/dependencies

For a non-six-colorable finite marked planar unit-distance graph with radial cycle parity rank h=8 and shortest syndrome support d=6, normalized active count q cannot be six. Established prerequisites: all three nonzero quotient groups occupied, each variation ≤3, 12≤N≤16 distinct nonzero signatures; previous pair-core exclusions and exact structural classification produce exactly 23 residual q6 whole-linear orbits. The structural JSON is a certificate input from the separate exact normalized profile census; its completeness is independent of the panel algorithm. The companion embeds those representatives in order and regenerates the radial geometry screens and flag sieve. The q5 branch is treated separately. With q≤4,q5 excluded, the entire h8,d6 branch is impossible; other shortest support cases and arbitrary plane six-colorability remain open.

## 1. Exact geometric necessary conditions and representative setup

Normalize shortest basis of six signature columns, q=6, coupled dimension q+2=8. Let c_i denote distinct nonzero signature classes, s sum of inside basis columns. A representative of class i is one actual radial type e=(x,y), x,y radius labels, x=y a self type (loop). Different signatures cannot share a type. Actual Euclidean geometry remains the original graph's; the enumeration describes only equality/inequality of radii.

Every subset of classes whose XOR is s gives a legitimate selector upon choosing any actual type per selected class. If its radial graph passes previously proved sufficient three-color geometry (rootless radius graph, unrooted leaf extension, two rings, rooted-leaf loopless-middle three-ring path, direct or one-radius cut), original graph six-colorable. Hence every tested selector of a true obstruction fails. Exact length-six screened using earlier exact failure shapes and cross-only flag conversion, no unaffected types at q6. Use all tested subsets length q..q+2 with XOR s; omitting longer selectors only relaxes necessity. Every substitution of actual types obeys the same constraints. Relative to named radius labels, one actual additional type is old/old, old/fresh, fresh loop, or distinct fresh/fresh; expand enumerates each. Geometry distinguishes both fresh endpoints before projection. Exact basic shape counts [1,2,5,14,38,107,318], eight size-six failures, and flag sieve rounds regenerate.

Choose inside representatives from every R6 seed and all partitions into coordinate categories determined by the four membership bits (a,b,c,z). Within-category permutations preserve full normalized menus and syndrome, so one internal order suffices. Subsequent variables may be assigned in any order. Actual radial labels can be named consecutively.

## 2. Cross-preferred representatives

In each coupled signature class having any actual cross type, choose a cross representative. Otherwise choose a loop. This is classwise simultaneous WLOG, because all choices of actual representatives obey geometric constraints. Thus a represented LOOP implies that entire actual class is loop-only. In candidate additional type generation for such class exclude crosses. A cross-represented class may contain both loops and crosses; allow both. For yet-unassigned classes allow either. Every true obstruction has a representative frame respecting this preference, so restricting moment candidate sets in represented loop classes is valid. Abstract availability of a cross candidate does NOT imply an actual cross type exists. No other representative priority is imposed.

## 3. One-hole lookahead and projected tensor condition

The prior exact identity over F₂ for all actual types:
    
    Σ_e c_e⊗m(e) = s⊗u,
    m(xy)=(b_x+b_y,1), u=(0,...,0,1).
    
Every cycle has even radius incidence and parity equal to its row sum. Loops have zero radial incidence; zero signature types contribute zero. Let A be an arbitrary currently assigned subset of signature-class indices, representatives e_i fixed. T is the finite family of tested selectors from Section 1. A completed selector is T⊂A; a one-hole selector for unassigned i is a tested T with T minus A exactly {i}.

For each assigned class i, any actual additional type is distinct from all current chosen reps and passes every completed selector containing i after replacing e_i. In a loop-represented class apply Section 2. For each unassigned i with at least one one-hole selector, EVERY actual type of that class passes all such selectors after substituting into the unique hole. It is distinct from all existing representatives of other classes. Define relaxed candidate menus by those tests. If any constrained unassigned menu is empty, the frame cannot extend a true obstruction. No compatibility required with multiple-hole selectors or between independent candidates. All geometry tested before collapsing unknown radius names.

Call unassigned classes without one-hole selectors FREE. Previous partial tensor test annihilated every unassigned signature; now annihilate only FREE unassigned columns, retaining information from constrained future classes. Choose projection P of signature space from a basis of the exact dual annihilator:

    L = {α : α(c_i)=0 for every free unassigned i},
    P(v) = (α_j(v))_j, {α_j} basis of L.

Every free signature has P(c_i)=0, so disappears exactly; its actual moment is not assumed zero. Preserve all currently named radii and collapse all genuinely unnamed radius labels to one fresh coordinate, another linear projection. Write m'(e) for projected moment. Every actual type's projected moment is represented in the menu, since one type has at most two endpoints and fresh identities were distinguished before projection.

For assigned i subtract mandatory P(c_i)⊗m'(e_i); remaining actual types lie among relaxed additional candidates. For constrained unassigned i subtract NO compulsory rep: all its actual types lie among one-hole candidate menu. Therefore necessary condition:

    P(s)⊗u − Σ_{i∈A} P(c_i)⊗m'(e_i)
      ∈ span_F₂ { P(c_i)⊗m'(e) :
                   i assigned or constrained unassigned,
                   e in corresponding relaxed candidate menu }.

Independent span choices only enlarge actual possibilities, including choices inconsistent in ownership or joint geometry. Failure of span membership is conclusive; passing not sufficient. Test basis-row contractions then jointly projected tensor by exact BigInt XOR elimination. Empty one-hole menu remains impossible even if projection is zero. Arbitrary variable order changes neither coverage nor identity.

## 4. Dynamic traversal and exact dedup

Compute assigned mask's completed/one-hole selectors directly. Enumerate each constrained unassigned menu; immediately reject if empty, then apply exact projected necessary span condition. For free unassigned classes all unused old/fresh candidates permitted. If not full, choose unassigned class with fewest candidates, tie by fixed signature discovery order. Append each candidate and recurse, naming fresh radii consecutively. This dynamic order is only computational: every actual full cross-preferred frame extending state supplies a candidate of whichever class chosen. Each tested full selector is checked once completed. No multiple-hole test is used prematurely. Additional-type menus are used for necessary span; representative expansion separately enumerates actual frame choices.

At q6 no fixed unaffected reps, and every selected type has unique position/signature edge color. Exact radius-label isomorphism key is sorted MULTISET of vertex incident edge-color SETS. Proof: each color uniquely labels one edge, appears in one vertex set for loop, two for cross; a bijection matching vertex sets maps its incident endpoints accordingly. Conversely any typed radius graph isomorphism preserves sets. The union of sets also records assigned class indices, so no collision on different assigned masks. No unused radius labels enter conditions; any iso of named radii extends by renaming freshly discovered radii. Every constraint depends only on the current typed assignment (not history, no discovery-based preference). Thus exact dedup at each assignment cardinality remains sound for dynamic variable order. Each full state undergoes full tensor screen (there are no free future classes); count terminal survivors. The frame/example array cap (10,000) affects stored illustrations only, never counts or recursion. No cutoff in actual traversal. Bitmask widths ≤16; all named radius labels including extra candidates <64.

## 5. Unified exact panels (v2)

All 23 profiles R[44..66] were completed by threeCaseLookahead (extra=2, crossPref=true), using the new one-hole projection and dynamic exact traversal. Total **1,666,425 recursion entries**, 180,327 exact dedups, **1,486,098 unique states**, 41,811 projected row/span rejects, 1,375,939 empty-one-hole rejects, zero terminal states. The remaining unique states expand descendants. Every individual level, dedup, row-prune, hole-prune and terminal array is asserted in the v2 checker. Largest N=15 three disjoint 2-coordinate tipped menus profile R[55]: levels [720,10158,3236,6012,142800,0,0,0,0,0], row rejects [0,1518,1476,1088,0,0,0,0,0,0], hole rejects [0,5216,730,0,128308,0,0,0,0,0], dedup [198,1848,224,608,14492,0,0,0,0,0]. The companion exact replay records and asserts all these per-depth arrays.

The first nine profiles also passed the older joint projection/dedup algorithm (248,055 visits, zero complete frames surviving all partial tests), reported in v1; no reliance on them necessary with unified v2. The v2 panel checker includes unchanged earlier q4 definitions, new function, all 23 structural reps, exact expected arrays. All individual underlying panel calls completed. The combined standalone assembly passed several complete independent replays. Two further independently implemented radial traversals also returned zero terminals for every profile. The independent structural checker regenerates the 23 orbits and checks their coverage; the independent radial solver supplies a distinct full replay (1,169,749 DFS entries and zero surviving terminals). No cutoff, partial sample, UNKNOWN or unproved heuristic used. A saved example array cap affects storage only. The two prior exploratory interrupted runs of profile53 contribute no proof evidence.

All residual q6 panels empty. Hence no h8,d6,q6 obstruction. Combining q5 and prior q≤4 closes h8,d6, not d7/d8 or ordinary plane.


## Reproducibility and combined conclusion

- [The q4 theorem](radial-rank-eight-six-four-coupled-coordinates.md) and [checker](verify-rank-eight-six-four-coupled-coordinates.js) exclude q=4.
- [The q5 theorem](radial-rank-eight-six-five-coupled-coordinates.md) and [checker](verify-rank-eight-six-five-coupled-coordinates.js) exclude q=5.
- Both q6 zero pair-core screens (3,3,0,6) and (3,3,2,6) are replayed by the previously published [upper-signature-bound checker](verify-rank-eight-six-upper-signature-bound.js).
- [q5/q6 residual profile certificate](radial-rank-eight-six-q5-q6-residual-profiles.json); [standalone independent q6 structural census](verify-rank-eight-six-q6-structural-census.js), and [unified q6 radial replay](verify-rank-eight-six-q6-residual.js). A distinct [independent q6 radial solver](verify-rank-eight-six-q6-independent-radial.js) runs all 23 panels with `node verify-rank-eight-six-q6-independent-radial.js all`.

Together with the preceding q≤3, N≤11, two-group, large-variation and upper-signature-count exclusions, this completes the h=8,d=6 branch: every finite marked planar unit-distance graph with radial parity rank eight and shortest syndrome support six at a center is six-colorable. This is neither a proof for all rank-eight graphs nor a decision of the planar Hadwiger–Nelson problem.
