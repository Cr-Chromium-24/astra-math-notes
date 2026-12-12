# Supplemental angular and optional-leaf tests in 98047

The [simultaneous screen](98047-simultaneous-arc-centers.md) uses the following geometric ingredients. Its own replay, not a separate screen, supplies the candidate lists.

## 1. A one-way test

Use the [reciprocal pair test](98047-high-arc-centers.md), including the first-list fits at reciprocal offsets, the shared-component exclusions, agreement of shared marks and their required switching at supported ends. Add this rule whenever the shared marks force unit distance:

> For **any** mark $h\in B_t$ supported at $u$, some passing first list about $t$ approaching $u$ must contain $h$, even if $h\notin B_u$. Impose the reverse condition too.

Indeed if $h$ were absent on all such simultaneous dense charts in a neighborhood of the bearing $u-t$, then by alternation and closedness a through-arc of $F_h$ around $t$ would cover a neighborhood of the equilateral apex $z=t+R_{\pi/3}(u-t)$ on that circle. The arc strictly straddles unit distance from $u$, since the two unit circles intersect transversely there. This contradicts $u\in F_h$. Thus such a first list occurs arbitrarily near the bearing; the list tests hold sufficiently near it. This argument does not require alternation at $u$ in this hue.

## 2. Use in the paired terminal screen

The terminal types are the distinct non-6 triples $123,124,125$. At $124$ or $125$, $6$ can occur only as a pendant leaf. The simultaneous screen verifies these possibilities and the complementary alternating marks. The proof below uses that data only.

## 3. The same four-chord obstruction

Suppose the non-6 type at $p$ is $125$, and the one at $q$ is $12k$, with $\{j,k\}=\{3,4\}$. Here assume the restrictions reported in §3 of the [simultaneous screen](98047-simultaneous-arc-centers.md), including the pair tests and no-triple-mark rule within the component of hue 1. There is no second neighbor change $25$. For each candidate $r$ among the others admitting a neighbor change involving 5, the only change there is $5j$ and $p,r$ share a mark. For any further distinct site $u$, also test against $r$ and impose the two additional no-triple-mark constraints. In every surviving case the only change at $u$ is $34$, and $r,u$ both have mark 2 and lack support 2.

At $p$ the only robust neighbors of 1 are 2 and 5; a possible leaf 6 cannot affect the signed count of changes. Thus nonzero total charge gives a simple closed contour with nonzero signed excess of $25$ changes at $p$ for each sufficiently fine selected mesh. More precisely one first selects a contour with that excess, then its connected limit in the bounded component $C_1$ excludes the outer boundary for all late meshes. All limiting changes belong to the finite set just tested. Other $25$ changes can only approach $p$, and then must occur at $p$ itself: a change between 2 and 5 supplies a cycle through edge 12, so the terminal isolation in [the ordinary linkage](98047-ordinary-bridge-linkage.md), §4, applies even to a center whose total charge cancels.

Conservation therefore forces the four-cycle of marks $2,5,j,k,2$ with changes respectively at or tending to $p,r,u,q$, by the signed contour construction in [the crossing proof](98047-high-chord-crossing.md), §3. There is only one $r$ and one $u$ by the same tests and the mark-2 bound. The three lengths $qp,pr,ru$ are one by their shared marks. The two disjoint contour subarcs marked 2 and $j$ connect neighborhoods of $q,p$ and $r,u$, respectively. The first stays away from $r,u$ by their computed missing label 2, and the second away from $p,q$ since $j$ is absent even with the optional leaf. These contradict [the crossing proof](98047-high-chord-crossing.md), §4: $qp$ and $ru$ are crossing diameters in the convex hull of $C_1$, so the subarcs could be extended to disjoint connections of alternating boundary pairs in a vanishing enlargement of this hull. This proves the assertion on $C_1$. Exchanging $1,2$ and $4,5$ proves the one on $C_2$ when one endpoint has non-6 type $124$.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
