# The skew three-hex construction admits no two-tone C repair, even with a full six-hue primary union

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

In the fixed relative A/B geometry and the certified C phase neighborhood, we exclude **all** injective four-hue A/B parity rows when C's global palette has at most two hues. Each C tile can choose either hue independently, without any periodicity or standalone propriety requirement. The final selector may vary pointwise among all native offers, including within tile overlaps. Our new case here is A/B palettes whose union already uses all six hues. Prior notes treat primary unions of four and five. This is a scoped construction exclusion, not a result about the unrestricted Euclidean unit-distance graph.

Use $Q(a,b)=a^2+ab+b^2$, with $(a+b e^{i\pi/3})/2$ representing the actual plane, and unit threshold $Q=4$. The shared shape is the strict hexagon $\max(|a|,|b|,|a+b|)<1$. A/B/C centers are $(2i,2j),(1+2i,2j),(c+2i,1+d+2j)$, with
$
 \max(|c-1/2|,|d|,|c+d-1/2|)<1/4000 .
$
Normalize A's row to $0123$, and write $\pi(i,j)=2(i\bmod2)+(j\bmod2)$. The reduction to A/B parity rows includes intrinsically proper four-hue stocks by the rigidity theorem in the [C-free backbone note](skew-c-free-backbone-and-directed-cut.md). C is assumed to have **one fixed label per actual tile**, not two independent offers on that tile; its global palette has at most two labels.

## 1. Normalize the new case and exclude fourteen of its fifteen representative rows

When the A/B union uses all six hues, precisely two are shared. For a shared hue define its mode as the XOR of its A parity and B parity. Mode 1 is impossible by the previous direct geometric unary unit contact. A monochrome C is also impossible, by the [shared-match forced-unit theorem](skew-monochrome-c-exclusion.md). If the C palette has two hues and includes a shared hue $h$, the same match theorem yields a unit edge whose two endpoints are forced to C and have $h$ ruled out by strict primary unary shadows. They would both have to take C's other hue, impossible. Thus only a pair of exclusive-primary hues need be considered.

Normalize the B position of one of the shared hues to parity 0 by a translation, placing the smaller of the two modes first. Renormalize A's hues by the induced parity permutation. Let $\delta,\epsilon\in\{0,2,3\}$ be the ordered modes, and let $t\in\{1,2,3\}$ be the second shared B parity. The two matched A hues are $\delta$ and $\epsilon\oplus t$, so they must be distinct. Name the two B-exclusive hues 4 and 5 in the order of the remaining slots. This gives precisely 15 representative rows: nine for equal modes, six for distinct modes. These reductions change the matching and reference geometry, not the user's freedom to choose arbitrary C tile labels.

The companion [`verify-skew-union-six-regular-rows.js`](verify-skew-union-six-regular-rows.js) gives a strict finite certificate for fourteen of these fifteen rows, and all six pairs of exclusive-primary hues for each of the fourteen. It uses just two kinds of justified constraints on actual C tiles:
* **Unary prohibition.** At a strict point in a given C tile, all raw AB offers and one specified C hue are ruled out by geometric unary shadows. Hence the tile as a whole cannot be labelled with that hue.
* **Inequality.** A specified strict source point and an entire strict target segment are both forced to C, because every raw A/B offer at them has been ruled out. The two segment endpoints strictly straddle unit distance from the source. Thus the two actual C tiles must have different labels.

The geometric unary sources are the same $999/1000$-inward shrunken A-only and B-only parallelograms from the earlier notes. They are strictly unary for the above whole phase neighborhood, independent of C hue choices. The code checks every claimed stock membership, including its robust phase margin: inside a segment the same admission or same signed exclusion test is preserved for each stock. For a uniform shadow, each target endpoint is strictly near the given unary polygon and one of that polygon's vertices is uniformly strictly far from the entire target segment. The distance bounds are exact with integer arithmetic and clipped quadratic projections. Near coverage follows by convexity and far coverage by the exact segment minimum.

Each primitive constraint transports by $(4m,4n)$ in fine coordinates, because the A/B rows repeat and the C tile assignments are arbitrary. Use these constraints in the **actual** $5\times5$ C-tile patch of indices $[-2,2]^2$; no two distinct tiles are identified. On each connected component of the inequality graph there are only the two potential alternating assignments; an odd cycle allows neither. Check those two assignments against the verified unary prohibitions for each palette pair. For every listed row and palette at least one component has no assignment. The finite graph check is a test of necessary, exact geometric constraints, not an approximation of the continuum coloring problem. The only row not in this finite table is $3415$. We exclude it below by a direct open-component argument, not another search.

## 2. Terminal row 3415: exact contacts in two open wedges

Let
$
 D(t)=\left(2-\frac{2(t+2)}{1+t+t^2},-\frac{2t(t+2)}{1+t+t^2}\right),\qquad Q(D(t))=4.
$
Define anchor points
$
 p=(.073,1.002),\quad p'=p+(2,0),\quad r=(2.215,.859)
$
and four targets
$
 a=p+(0,2),\qquad b=p'+D(-84/125),\qquad
 c_0=p+D(-63/50),\qquad d_0=r+D(-557/1000).
$
The following exact lists and unary exclusions hold throughout the allowed phase neighborhood:
  
| site | only primary tile, hue | C tile | primary hue excluded by |
|---|---|---|---|
| $p$ | $A_{0,1}$, 1 | $C_{0,0}$ | unary $B_{-1,0}$, hue 1 |
| $p'$ | $A_{1,1}$, 3 | $C_{1,0}$ | unary $B_{0,0}$, hue 3 |
| $r$ | $B_{1,0}$, 1 | $C_{1,0}$ | unary $A_{0,1}$, hue 1 |
| $a,b$ | $A_{0,2}$, 0 | $C_{0,1}$ | not asserted |
| $c_0,d_0$ | $B_{0,1}$, 4 | $C_{0,1}$ | not asserted |

Here "only primary" refers to A or B, not C. The companion [`verify-skew-union-six-terminal.js`](verify-skew-union-six-terminal.js) checks the actual tile indices, exact edges $pp',pa,p'b,pc_0,rd_0$, and strict unary shade signs. The three anchors must choose C; their exact edge $pp'$ forces the two tile labels of $C_{0,0}$ and $C_{1,0}$ to be opposite within the two-tone palette. Thus $p'$ and $r$ have the same hue, opposite $p$.

The two targets $a,b$ belong to the same A-only **lower-right wedge**, relative to $A_{0,2}=(0,4)$: in relative coordinates $\alpha,\beta$ this is
$
                    \alpha>0,\quad \alpha+\beta<0,\quad \beta>-1 .
$
At every point of this wedge, B fails: the B center to the left fails its abscissa test, and the B center to the right fails its sum test. Similarly $c_0,d_0$ lie in the same B-only **upper-left wedge** relative to $B_{0,1}=(1,2)$, described by
$
                    \alpha<0,\quad\alpha+\beta>0,\quad\beta<1 .
$
The neighboring A center to the right fails abscissa and the one to the left fails sum. These are open convex sets, and the statements concern AB availability only; a C offer from its chosen two-tone palette is harmless when identifying a two-hue substrate.

**Even-return fact.** In an open domain whose available hues belong to the same pair, any point with a true unit neighbor in an open part of that domain has an open neighborhood in its even-walk class. Choose two nonparallel displacements $u,v$ to its open arc of neighbors and use the walk $u,-u,v,-v$. Vary the angles of the second and fourth steps, fixing the other two. The endpoint derivative has the two independent circle tangents, and intermediate memberships remain open. Consequently the inverse function theorem supplies a neighborhood of endpoints of length-four walks. Along any connected subset all of whose points have such partners, the even-walk class is constant, as its classes are relatively open and disjoint. This is a statement about actual finite geometric walks, not assumptions of label regularity.

## 3. Exhaust the six exclusive-primary palette pairs of row 3415

The four exclusive-primary hues are $0,2,4,5$.

* **Palette $\{0,2\}$.** The A-only lower-right wedge above and its translate by $(2,0)$ have only these hues available, irrespective of C assignments. Each wedge point has an actual unit partner in that translate. The wedge is connected, so $a,b$ are in the same even-walk class. They must be the same hue, whereas their unit neighbors $p,p'$ force them to be different. Contradiction.
* **Palette $\{4,5\}$.** Apply the same argument to the B-only upper-left wedge and its horizontal neighbor (B4 and B5). Now $c_0,d_0$ must agree whereas $p,r$ have opposite hues. Contradiction.
* **Palette $\{0,5\}$.** Work in the A0-only lower-right wedge containing the segment $[a,b]$, and the B5-only upper-left wedge at $B_{1,1}=(3,2)$. Both are within the two-hue substrate even though the A wedge's horizontal translate is no longer admissible. Instead every point of $[a,b]$ has a unit neighbor in that B5 wedge. Its closure corners $(2,3),(3,3)$ are respectively strictly near and strictly far from every segment point. For near, the exact endpoint comparisons are $Q<4$, extending by convexity. For far, the segment lies in $0<x<.7,\ 3<y<3.3$, so
$
     Q(3-x,3-y) \ \ge\ (3-x)^2-.3(3-x) \ >\ 2.3^2-.3\cdot2.3>4.
$
Approximate both corners inside the open B5 wedge and interpolate there. Thus the even-return fact applies along the whole connected segment. Again $a,b$ must agree but their anchor hues are opposite.
* **Palette $\{0,4\}$.** If $p$ selects hue 0, $a$'s only primary hue is 0, so the unit edge $pa$ forbids label 0 on $C_{0,1}$; meanwhile $r$ selects hue 4 and $d_0$'s only primary hue is 4, so $rd_0$ forbids label 4 on that same C tile. If $p$ selects hue 4, use $pc_0$ to bar 4 at $C_{0,1}$, and $p'b$ to bar 0. Both possible assignments are impossible.
* **Palettes $\{2,4\},\{2,5\}$.** Translate by $(2,0)$ and apply the common A/B hue permutation $(0\,2)(1\,3)(4\,5)$. These are respectively the images of $\{0,5\},\{0,4\}$. The geometry and phase are unchanged, and this is an isometric transport of the contradiction, not a symmetry requirement on C choices.

All cases of $3415$ are therefore impossible.

## 4. Strictness, weak interpretation and combined scope

The geometric even-component argument obtains a **finite even walk** between the particular endpoints. Intermediate sites could have additional C seam ties; this does not matter because all their A/B raw choices are already restricted to the stated palette in strict open primary wedges, and any further C offer is also from that palette. Translate the entire finite framework, including the anchored endpoints, the exact unit edges and the unary witnesses, by a common arbitrarily small generic vector to avoid every stock seam, preserving their open memberships. Thus no completeness assumption on seam labeling or list convexity is needed.

The same finite witness transfer excludes weak measurable selectors: local $L^1$ continuity of each fixed-direction hue overlap makes the same-hue event null at every fixed unit direction when it vanishes for a.e. direction. Finitely many translated framework edges and list exceptions then remain null within a positive-area translation disk. The other exclusions likewise use only finite strict unit frameworks.

Combine with [full common-four plus disjoint two](skew-four-two-full-exclusion.md) and the [no shared-hue borrowing consequence](skew-monochrome-c-exclusion.md) for a primary union of four, and [the full union-five theorem](skew-union-five-two-c-exclusion.md) for a primary union of five. This excludes the whole skew family with A/B four-hue parity rows and at most two global C tile hues, in the stated small C phase neighborhood at **fixed** relative A/B centers. It does not exclude arbitrary A/B tile labelings without intrinsic four-hue propriety, three or more C hues, two independent C offers per tile, or a genuine change in the A/B placement.
