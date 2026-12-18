# Excluding a doubly unequal five-primary with a double-cut strict parent

Frozen candidate with dependency-free certificate. In the same fixed ordinary/binary/witnessed-triple terminal six-hue sample and high component without four–five edges, let A,B be strict unit-adjacent five-sites of different lists. A strict site has the exact robust pentagon and active three-edge path plus isolate, with the known true fan. Let W be a common unit neighbor of exact order five, whose list differs from both A's and B's. **If at least one strict parent has two shared true cuts on Γ_W, this chart cannot occur.** The cuts are the actual arcs defined by the signs of the corresponding true components. The case of two single-cut parents is not covered. Neither a full primary nor a primary repeating either parent is covered. No component or six-coloring of the plane is asserted impossible from this result alone.

## 1. Previously forced shape and the three-row sieve

In this chart the [double-cut spanning theorem](three-list-five-primary-double-cut-spans-v1.md) gives W a spanning active path in the same retained D. The robust Hamilton theorem applies since W has an unequal five-neighbor and no four-neighbor. Thus W's active graph is exactly a four-edge path or a five-cycle. The [four-row exterior-high exclusion](double-cut-primary-outer-high-v1.md) gives both exterior tips across WA and WB high; this latter result is used below for the fan step, not for the three-row sieve.

The verifier here uses the A,B,W portion of that four-row proof, with the L row and all L constraints **removed**. To make the reduction explicit: at A/B enumerate the robust pentagon and marked active isolate, choosing a normalization of A by relabeling; at W enumerate complements of robust pentagons with zero or one active edge deleted. The shared-role assignments on AB are two-way; those of A-W and B-W only give full sides **at W** together with strict source-component comparisons. They give each set of true cuts; its circular branches are assigned by the projecting role with respect to the third vertex. The true-cut/no-masking proofs give the exact pair on each actual short cut branch. A noncut branch of AB must send by the two-strict full-side argument; no third-W full side is applied there. The full sides at W require all four open joint quadrants to admit a hue. Disjointness of the two cuts in a comparison is from the double-cut spanning proof.

Set A=0, B=e₀, W=e₆₀, use slots center+e_(60j+t) in degrees, for j modulo six. At generic small t, the neighbor slot pairs for A,B,W respectively are (B:0,W:1), (A:3,W:2), (A:4,B:5). Positive tangents point toward the third vertex for A→B, B→W, W→A, and away in the reverses; negative t reverses these. Each slot's list has at most three hues; no singleton of its own center is allowed, and each nonsender at the spanning W is an exact active pair by the spanning central-triple theorem. Lists of adjacent slots and lists in equal-index columns are disjoint by transverse chords. Opposite slots use at most three central hues (bracketing excludes their union from the two perpendicular sectors; each potential sole remaining hue has a nonparallel triangle witness because all three missing hues differ). Near neighbor slots the other labels are absent by closedness. For the strict parent slots nearing W, use its full sides from the opposite strict parent and the tangent exclusion for the cut colors from the actual arm through the approached-circle center: relative to Γ_X at W, the inside hue can approach only in the tangent direction into the genuine arm through X, the outside hue only in the opposite tangent. The elementary endpoint comparison and exact coding of these necessary constraints are those of the four-row proof §1. No true fan at W for an assumed path and no low exterior table is used in this sieve.

The independent phase solvers use the same fixed lists, graphs and role menu. They only remove unsupported domain values and exhaustively branch. No exact four-edge W path survives both signs. There are 4,4,8 C5 menus for cut counts 1/2, 2/1, 2/2 respectively. These are necessary-model counts, not realizations.

## 2. Four forced directions from the published five-cycle fan

For any remaining W, its active graph is exactly C5. In the fixed ordinary terminal sample each activated hue has at least two robust neighbors; with two active neighbors and only four other labels this makes the robust graph precisely the complementary pentagon. Hence [the published different-list five-cycle fan](neither-five-3-contact-fan.md) §§1–2 applies. Its component hypotheses are met: W is a five-site in this high component with no four–five edge, has retained different-list neighbors A and B (each has the other strict parent as a high primary), and the existing joint terminal assumptions include the ordinary/binary requirements. Section 1 supplies five different true contact rays, one chosen for each robust pentagon edge. Section 2 says a high neighbor on Γ_W requires at least one of its two tangents among these five, and an **antipodal high pair** requires both tangents on its axis among them. The additional high-primary premise of that paper's **§3** is not used. In particular the two high exterior neighbors in the next paragraph need no assumed active graph, order-five list, or nonretaining status in applying §2.

Coordinates centered at W still use the earlier angular orientation. The strict parents A,B are its unit-circle slots 4,5 (bearings 240°,300°). The high exteriors across WA,WB are its slots 3,0, antipodal. Consequently the **same five chosen** true contact rays must include all four distinct directions

`
90°, 270°, one of {150°,330°}, one of {30°,210°}.
`

The first two are forced by the antipodal high pair, the third by A, the fourth by B. Each chosen ray is a true direction in both labels of its robust edge; the four rays must thus be assigned injectively to four robust pentagon edges. No cyclic order, fifth ray, or angular uniqueness beyond the published five chosen directions is needed.

Every assigned direction is tested against the two radial roles at W. For an assigned hue retained by A, its true-component direction at W belongs to its full direction set there. The strict A-source role confines the full nearby support of that hue at W to the given closed side of Γ_A, so its projection on W→A (bearing 240°) must be weakly positive for inside and weakly negative for outside. The analogous test for B uses bearing 300°. This is a first-order consequence of the closed inequalities on squared distances. If the projection is zero it is allowed, and a hue not retained by that parent has no test for that parent. Angles are coded in units of 30°; signs are exact from the circular difference by comparison with 3 units. Thus the check weakens all angular requirements other than the four mandatory bearings and their already established full sides. It finds no assignment for any of the C5 menus.

## 3. Replay and interpretation

Run `node double-cut-five-primary-exclusion-v1.js`. The three entries for each key count local menus before phase testing, menus admitting both signs, and menus admitting both signs **and** the necessary four-contact assignment (the third stage is reached only for C5):

`
12C [8384,4,0]       12P [20096,0,0]
21C [8384,4,0]       21P [20096,0,0]
22C [1952,8,0]       22P [ 3904,0,0]
`

Here P means exact four-edge spanning path and C means exact active cycle. Every allowed graph either fails the three-row sieve or the necessary fan assignment. The conclusion remains the exact third-list five-primary exclusion with a double cut at a strict parent. The second stage deliberately does not assert that its sixteen menus are actual colorings.

AI-assisted research note, independently checked and not peer reviewed. A local structural result for [the planar unit-distance six-color problem](https://www.erdosproblems.com/508).
