# The skew four-plus-two construction: seven of nine backbone matchings excluded, the last two force a period-four secondary row rule

AI-assisted research note, independently checked; not peer reviewed.

This theorem allows selectors varying at every point and arbitrary, nonperiodic assignments to the C tiles, but concerns a specific stock family: A and B use the same four-hue palette and C's tiles are assigned one of the other two hues. At nominal phase, and throughout the stated phase neighborhood, admissible relative A/B matchings reduce to one remaining geometric class up to symmetry, with a uniquely prescribed C labelling up to swapping its two hues. We do not establish that this final constrained selector exists.

## 1. Setup and exact symmetry classes

Use the same fine coordinates, unit threshold $Q=4$, and strict hexagons as the [C-free backbone theorem](skew-c-free-backbone-and-directed-cut.md). A and B centers are $(2i,2j)$, $(1+2i,2j)$, and C centers $(c+2i,1+d+2j)$. Permit any phase with

$
\max\{|c-1/2|,|d|,|c+d-1/2|\}<1/4000 .
$

Normalize A's row to $0123$. B is a permutation of those four hues. C's tile labels, each 4 or 5, are separately assignable with no periodicity or intrinsic propriety required. Any choice of selector at a strictly open native chart must take one of its offered hues.

The C-free necessary condition still holds throughout this small phase range: if A parity $p$ and B parity $p\mathbin{\mathrm{xor}}1$ share a hue, their geometric singleton regions have a true unit edge. The witnesses can be taken in the closed inward $999/1000$-copies of $U,-U$ from the earlier phase margin proof; the near/far values 3 and 7 at nominal vertices persist under that shrink. These copies are strictly geometrically unary for every allowed phase. Thus the admissible B rows are the nine words from the derangement condition $B[p]\ne p\oplus1$.

The isometries below preserve the geometric phase neighborhood and the four-plus-two hypothesis. A global hue renaming of the four shared hues restores the canonical A row after each operation:
* Translation by even axial coordinate vectors conjugates the permutation $f=B$ by a parity translation $p\mapsto p\oplus t$.
* $J(a,b)=(3,2)-(a,b)$ exchanges A/B, sends C's phase to $(1-c,-d)$, and gives $f'(p)=f^{-1}(p\oplus3)\oplus3$.
* $S(a,b)=(1+a+b,-b)$ also exchanges A/B. A index $(i,j)$ goes to B index $(i+j,-j)$, B index $(i,j)$ to A index $(1+i+j,-j)$, and C index $(i,j)$ to C index $(1+i+j,-1-j)$ at new phase $(c+d,-d)$. Define $L(p)=p\oplus(2(p\bmod2))$ on parities. The normalizing formula is $f'(p)=L(f^{-1}(L(p)))\oplus2$.

The resulting orbits of the nine words are

$
\{0123,2301\};\quad\{0213,2310,3120,3201\};\quad
\{0321,2103\};\quad\{3210\}.
$

These maps transport certificates and necessary relations for **every** C tile assignment; no presumed selector symmetry is used.

## 2. Actual forced-C tile adjacencies

Call a point *forced to C* if every A/B offer has an actual unit neighbor in a geometric unary region of that hue. At such a point the only possible color is that point's C tile label. A unit pair between two forced points in different C tiles therefore gives a forced inequality on the tile labels. Three tile adjacencies give a genuine obstruction to using two hues, even if the three certified edges use different actual points within each tile.

For row $0123$, use $p=(1.880,-.920)$; for $2301$, $p=(1.071,-.929)$; for $3210$, $p=(.501,1.102)$. In each case $p, p+(2,0),p+(0,2)$ are all forced to C by strict geometric unary shadows; they form an actual unit equilateral triangle and use three distinct C tiles. Each assertion is exact-replayed.

For $0213$ a single translated-point triangle is not needed. Use the three C tiles $(0,0),(1,0),(0,1)$. The following forced x sites and forced target segments give all three tile adjacencies. Coordinates are in thousandths. A displayed segment is verified uniformly forced on its entire domain, not merely at its two ends.
  
| source tile to target tile | $x$ | target site or segment |
|---|---|---|
| $(0,0)$ to $(1,0)$ | $(-99,1402)$ | $(2101,902)$ to $(2201,902)$ |
| $(0,0)$ to $(0,1)$ | $(-399,1102)$ | $(601,2402)$ to $(701,2402)$ |
| $(1,0)$ to $(0,1)$ | $(2201,802)$ | $(201,2802)$ |

The first two segments' signed squared-distance numerators from their source are $(-10000,390000)$ and $(-10000,330000)$ after subtracting $4\cdot10^6$, giving exact unit points by interpolation. The last pair has squared-distance numerator exactly $4\cdot10^6$. This rules out $0213$ and its three equivalent B rows, for every use of just two C hues.

## 3. The remaining 0321 type has a forced C label at every tile

For $0321$, a different forced adjacency geometry applies. Coordinates are again in thousandths:
  
| source tile to target tile | $x$ | target site or segment |
|---|---|---|
| $(0,0)$ to $(1,0)$ | $(1001,1002)$ | $(3001,1002)$ |
| $(0,1)$ to $(1,1)$ | $(-399,3002)$ | $(1601,3002)$ |
| $(0,0)$ to $(0,1)$ | $(1101,902)$ | $(-299,3102)$ to $(-299,3202)$ |
| $(0,0)$ to $(1,-1)$ | $(1001,1102)$ | $(1801,-1098)$ to $(1901,-1198)$ |

The horizontal pairs are unit; both other segments give signed numerators $(-280000,30000)$, so have a unit partner. Translate horizontally by $(2i,0)$ and vertically by $(0,4j)$ to obtain all horizontal edges and the even-ordinate C tiles' upward and down-right edges. The horizontal translation acts by the same shared-color permutation on the two A/B rows (indeed $0321$ commutes with parity shift 2), while vertical translation by 4 preserves their rows. The C labels are still arbitrary, so each geometric motif transports a necessary inequality.

Write the C labels as signs. Horizontal inequality forces $\ell_{i,j}=(-1)^i s_j$. The upward edges from even $j$ give $s_{j+1}=-s_j$, and their down-right edges give $s_{j-1}=s_j$. Consequently

$
(s_0,s_1,s_2,s_3)=(+,-,-,+)
$

up to global sign, and the sequence is four-periodic for all integers $j$. Thus the only possible C assignment has actual geometric period 8 in the fine ordinate coordinate, not 4. The row $2103$ is the transformed case. The outstanding question is whether, with this determined two-color C rule, a proper C-chosen subset can hit all of the directed A-to-B conflict paths of the backbone theorem.

## 4. Exact uniform verification and weak scope

Run `node verify_skew_four_two_forced_c_edges.js`. It checks each forced point or segment against the entire relevant A/B/C geometry, with phase margins. An admitted stock must satisfy the three strict inequalities at both endpoints; an absent stock must fail the **same signed axial or sum inequality** at both endpoints, so no stock transition can occur inside the segment. For each actually offered A/B hue, the checker finds one shrunken geometric unary parallelogram of that hue that straddles unit distance from **every** point of the target segment: the distances of both endpoints to the parallelogram are strictly below unit and one of its vertices is uniformly strictly farther than unit from the entire segment. Convexity bounds the nearer distance along the segment. The signed vertex-to-segment bound is exact by clipped quadratic minimization. Native index chart and unit conditions are all checked using integers.

Every forced hue and inequality invoked in a contradiction is witnessed by a finite exact unit framework in strict open list regions. Small common translations preserve the offers and fixed unit directions. Thus the exclusions also hold for weak measurable selectors, because local $L^1$ shift continuity makes every fixed-direction same-hue event null. The necessary C rule of §3 also holds in that case: each of its tile inequality tests would otherwise yield a finite strict contradiction in that specific pair of tiles. These arguments do not use or prescribe stock seams.
