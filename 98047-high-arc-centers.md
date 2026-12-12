# Chart-row mergers and reciprocal tests in 98047

Use the prepared supports of the [ordinary-representative proof](98047-ordinary-bridge-linkage.md). This note records the merger and reciprocal tests used by the [simultaneous screen](98047-simultaneous-arc-centers.md); the final row omissions and mark set are specified there.

## 1. Row mergers and reciprocal compatibility

In the simultaneous replay, a hue $i$ is encoded by $2^{i-1}$. The robust graph is connected, with edges in $H=K_5+\{46,56\}$ by the common-star and [core-gap](98047-core-gap-no-36.md) results. An angular slot list on a locally constant open chart is a singleton, an edge of $H$, or $456$. Here and below one may take $O_i=\operatorname{int}F_i$: even if a smaller open was originally given, finite configurations in these interiors obey the same rules by a small common translation into the original dense genuine union, since a different genuine hue cannot occur in the given interior.

For each support $S$ containing 1 and each connected graph $g$ on it using edges of $H$, retain all ordered adjacent chart pairs $X,Y$ passing the following tests.

1. They are disjoint by transverse unit contact. A singleton cannot be in $S$ by genuine-to-closed noncontact.
2. For every $ij\in g$, some $x\in X,y\in Y$ give legal faces $ixy,jxy$ by the common-continuum true-wheel test. The choices may depend on the edge.
3. Apply the A and W omissions stated in the simultaneous screen.

Discard empty row sets. For each common support and row set merge graphs by taking their union. This does not shrink the set of possible cycles, and the rows are unchanged by conjunctivity of test 2. Put an edge $ij$ on the neighbor graph $K$ of the state if some simple cycle of its merged graph uses $1i,1j$, equivalently if $i,j$ are both neighbors of 1 connected after deleting 1. Keep states with $K\ne\varnothing$. The simultaneous screen takes the alternating marks from its own retained rows and among all six labels.

For two distinct sites of states $t,u$ in one $F_1$ component, whenever $B_t\cap B_u\ne\varnothing$, the single-hue gap forces unit separation. No three such sites in the component can share a mark. Let $J=\{1\}$, or $J=\{1,2\}$ if they are known to share components of both hues. Here is the test called `pass` in the script. If there is no shared mark it imposes nothing. Otherwise consider first lists $X,X'$ of any of their rows.

* Require $X\subseteq S_u$ and every pair of $X$ an edge in the merged graph at $u$, and conversely for $X'$. Indeed sample at equal small angular offsets from the reciprocal bearings on simultaneous dense charts. Upper support inclusion holds by closedness. Every pair on a chart arc there gives a robust edge, and a nonrobust edge at the target is absent in a neighborhood.
* Neither list can be contained in $J$. Just outside the unit disk about $t$, sufficiently near $u$, no support from $J$ is possible by strict brackets on its shared component (farther than one from $t$, nearer than one to $u$). Approach the slot from that exterior, and reverse the roles for the other list.
* Shared marks must have identical membership in the two lists. For each shared mark supported at either junction there must be both a present and an absent possibility among the passing pairs. This is the [reciprocal switch rule](reciprocal-switch-single-hue.md). Briefly, bits at the same generic absolute bearing are opposite by unit translation and a simultaneous shift; the reciprocal offset adds a half-turn, making them equal. Constant presence near the bearing gives a through-arc of the alternating hue at its center, impossible by nonstraddling against the other unit witnesses. Constant absence gives two transverse through-arcs at an equilateral apex, excluding any unit witness there in this hue, in particular a supported endpoint.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
