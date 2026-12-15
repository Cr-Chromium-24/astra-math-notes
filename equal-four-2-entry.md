# 2. Entry and a closed binary wall

Part of [Equal four-label edges](equal-four-edges.md). We use [the contact tools](equal-four-1-contacts.md). Call a site high when at least four closed hues occur there, and low otherwise. The high graph joins high sites at unit distance. Our hypotheses beyond the dense-open model are:

* On every high edge both lists are identical and have exactly four labels.
* At a high-edge endpoint, no robust-graph leaf has two nonparallel witnesses of its hue.

Only the second bullet's use in §1 requires any preparation. In particular these assumptions do not impose high separation. A central pair at x is exactly active if an open interval on Γₓ has that exact list, both labels in S(x).

## 1. Alternatives at a high edge

Let X,Y be adjacent high sites with list S. In any open portion of Γ_X using only S there is a dense open subset of exact central pairs. To see this, locally constant lists occur on a dense open set by closedness. A singleton fails against X, and a four-label interval excludes all four near X in a transverse sector. A constant triple interval gives robust triples there. For every such point w, complementary coverage forces the fourth central label through X on Γ_w, since near X neither exterior label is available. But Y is a fixed witness of that fourth label and transverse for w off the edge diameter. This proves the assertion; it applies in particular near Y.

Every exactly active pair is nonrobust at X by the two-label ball test. Each endpoint in the pair must be robustly adjacent to both remaining labels, by connectedness and the second bullet: its exact interval supplies nonparallel witnesses. Thus different active pairs are disjoint.

If there is a unique active pair P at X it extends through Y by density. Each hue of P at Y then has only collinear witnesses. So Y's only active pair is the complementary one Q in S. By symmetry the Q interval extends through X. The pair P is robust at Y and Q at X by the resulting common arcs. The only missing robust edge at each is its own active pair.

In the two-pair case both centers have two active pairs. Each has a robust square with the active pairs as its only missing edges. Their matchings are different and each center is a clean switch on the other's circle, as follows.

At one such center take an interior radius a of a first active interval, and b similarly for the other, nonparallel, translating the center to zero. The open sectors around ±Ja near zero exclude the first pair by transversality. Each sector is monochromatic in the second pair by local absence of its robust edge and connectedness of the local robust graph. Their colors differ, by nonstraddling against b. Exchanging pairs gives opposite genuine sectors in the first pair around ±Jb.

In particular the limiting secants of the full supports of the two first-pair hues at zero have strictly opposite projection signs on a. Indeed their sectors give strict opposite comparisons toward an entire small arc around a. These comparisons force the inner and outer radial sides there to be occupied by the respective single labels in a small collar, since the original interval is exact. A sequence in the inner label tending to zero with strictly negative limiting projection would translate by a into the **inner** collar, genuine in the very same inner label, impossible at unit distance. The corresponding outer-label test is reversed. Varying a within the interval also excludes zero projection. Thus in a punctured neighborhood of the center the two members of either of its active pairs cannot coexist. Lists there have size at most two.

On either punctured side near Y on Γ_X the exact pair is therefore constant. The pairs must differ, since each label at Y has nonparallel witnesses, barring a through-hue. The same holds in reverse. The two pairs at X become robust at Y and conversely, proving the matching assertion.

In both alternatives the missing robust edges at the ends of a high edge are disjoint. We now rule out the first alternative. The wall argument is given also to fix details used later on long open intervals.

## 2. Three states and the shift chamber

Suppose X=0 has the single exactly active pair ij, write S={i,j,c,d}, and let k,m be the exterior labels. On Γ₀ take states P, K, M: the closure of the exact ij locus, and the closures of the k and m traces respectively from outside P. These cover the circle by §1. Every P point carries robust ij because exact ij points have a relative interval in that pair (no central singleton). Every high point is on an interior P interval lacking exterior labels by §1 and closedness. Thus all switches (membership in two states) are low and there is no threefold membership.

Here and later, two low rim points 60 apart cannot both carry the two exterior labels. If they did, say s,t, and either km were absent from the robust graph at s or present at t, a central label would have to occur throughout Γ_t near s. In the first case a list there inside km could only be a singleton by local absence of the edge; in the second use the two-label obstruction. At most one central label is available near s; its through-arc is impossible against 0. Thus km would be present at s and absent at t, contradicted by reversal. Also, a low double exterior point cannot have a 60-neighbor in an open low portion of the rim covered by k,m: a neighbor with only one of them gives a transverse through-arc. In any such open portion, on subintervals compared with their shifts by 60 also within the portion, the two exterior choices are unique, constant and opposite. In particular no such gap exceeds 120, and a gap longer than 60 with single exterior colors at its two ends has opposite end colors.

Nor can two positions 60 apart belong to the same P,K intersection, or the same P,M intersection. For example two sites of type ijk would give, by local graph connectedness at one of them, a robust edge from k to a primary. On its unit circle near the other site the remaining primary is then compulsory by the robust-edge test, impossible against 0.

Use cyclic grids of 6N points spaced 60/N degrees with generic starting angle, so all memberships are locally constant at each grid point. This is a finite intersection of dense open requirements. Select any available state per point. Code the three cyclically modulo three, and lift the word along the infinite periodic grid to integers bⱼ by successive increments in {−1,0,1}. The differences b(j+N)−b(j) (here and below the shift is N mesh steps) never equal a multiple of three since the selected states at spacing 60 differ by transversality. At each single step these differences change by at most two. Crossing a multiple of three would require swapping the very same two states at the two shifted positions in one mesh step. For all sufficiently fine grids this is impossible: a sequence of swaps limits to two positions 60 apart in the same two-state intersection. Consequently all shift differences lie in a single chamber {3L+1,3L+2}. Reverse the lift sign if necessary to make them positive. This argument also works on a closed subinterval with noncyclic word when the same tests hold there, or on terminal trims converging to ends where the three states have the same no-swap property.

We also record the **ordered comparison**. On an interval where some ordering of these states admits only consecutive intersections, the sign of the rank comparison between generic points 60 apart is constant. Indeed a reversal would force at some comparison parameter both closed lists to contain the same adjacent pair, by continuity in the closed-list sense: limits from the two signs give opposite strict orderings in the limiting lists. This is excluded by the preceding tests. Density gives the assertion on the connected interval of comparison parameters. In particular the angular span of occurrences of either extreme on intervals of constancy is at most 60: for an increasing comparison the minimum is confined to the first 60 and the maximum to the last 60, and vice versa. We use the same reasoning when the three states are defined by opposed primary arcs and exterior traces.

## 3. The planar shadow

For two nonparallel unit vectors s,t whose combined memberships include all three states, let Y=s+t. Then
                           
                             Y∈F_c∪F_d.

Furthermore, any other hue at Y occurs at a switch source s or t. For this last assertion, any single-state source carries all that state's hues on a through-arc, barring them at Y by transverse incidence.

First suppose s∈P∩K and t∈M, up to exchanges. Every w∈Γ_s off the diameter through 0 carries c,d or m. Otherwise S(w)⊆{i,j,k}; a singleton is impossible, and ij alone contradicts robustness at s. Thus by connectedness there is a robust edge from k to a primary at w. On Γ_w near s the remaining primary must then be present throughout, impossible against 0. This proves the assertion. If c,d are absent at Y, the m through-arc forced near Y on Γ_s contradicts the witness t.

Otherwise s carries both exteriors and t is in P. Were c,d absent at Y, approximate t by interiors t′ of common ij intervals on Γ₀. At s+t′ both i,j are excluded by transverse incidence, so only k,m can occur, both compulsory against s. Their robust edge at s+t′ forces some central hue throughout its circle near s. At most one is available, impossible against 0 as above. This proves the shadow test. Its proof needs only robust ij at P points, their approximation by common interval interiors, and the low switch conditions, not exact ij intervals.

## 4. A closed wall

Interpolate the lift linearly in angle. On the cylinder s modulo 360, 0≤u≤120, take the level
                           
                             b(s+u)−b(s)=3/2.

The bottom has difference zero, the top at least two by the two shifted comparisons. In the triangulation by grid lines of s and s+u and cell diagonals, all vertex differences are integral; the difference is periodic in s. Thus the level consists of disjoint polygonal loops in the interior. A generic vertical segment crosses an odd number of times, so some loop has nonzero winding around the cylinder.

Map one such loop per grid to e_s+e_{s+u}, of radius 2cos(u/2) and bearing s+u/2. It still winds nontrivially. Take a Hausdorff limit B, compact connected. Every limiting source pair has all three memberships jointly: otherwise the two interpolations would use only a common closed unit edge modulo three, impossible for a difference 3/2. This follows by taking a subsequence with fixed interpolation-vertex states and using closedness. Thus 0<u≤120 since no point has all three states. By compactness and §3,
                            
                      B⊆F_c∪F_d,         1≤|Y|≤R<2 on B.

From any ray to its opposite, on **each** side of their line B has a compact connected crossing contained in the corresponding closed half-plane: take portions of the approximating loops between last and first crossings in a lifted angle and pass to a limit.

## 5. Protection and the final transverse test

Call a point of B double if it has both c,d. Fix Y∈B. The two crossings of §4 from its own ray have one end strictly closer than one to Y by the radial width, the other strictly farther. No point of B on the bounding line is at unit distance from Y.

The edge cd cannot be robust at Y. Otherwise take a common continuum sufficiently near Y to preserve both strict comparisons at the ends of both crossings. From any point of B the distances to the continuum are all ≤1 or all ≥1 by nonstraddling. On each crossing the two closed conditions agree somewhere, off the bounding line. The continuum lies on two distinct unit circles, impossible.

Every double Y also has two distinct double neighbors at unit distance in B. For each crossing, if no such double were present, a thin closed distance band around one would have none by compactness. In that band is a compact connected subset reaching both boundary distances. Otherwise equality of compact components and quasicomponents, as in Part 1 §1, gives a clopen partition of the compact band part separating its boundary levels. Adjoin the parts below and above on the respective sides to disconnect the crossing. The resulting connected band crossing without doubles is monochromatic, impossible against Y. The two neighbors are off the line on opposite sides.

There is a double since otherwise B is monochromatic with diameter greater than one, contradicting nonstraddling against one of its own points. Some double must be low: a high double and a high double neighbor would share a missing edge cd, contrary to §1. The low double Y cannot have just c,d by graph connectedness, so has exactly c,d,h for a third hue h. By the shadow test a switch source s of Y supports h and is not double (it is low with at least two labels outside c,d). Near Y on the unit circle of any double neighbor Z, h is compulsory: cd is locally nonrobust and neither can be a singleton against Z. This through-arc forces s,Y,Z collinear. Since s≠Z, necessarily Z=2Y−s, contradicting the two different neighbors.

Thus every high-edge endpoint has the **two-pair** alternative of §1.
