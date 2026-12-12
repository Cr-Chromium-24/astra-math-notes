# Conditional indefinite core succession in 98047

Work in the **finally minimized** 98047 representative. Use the [guard saturation](98047-minimal-closed-guard-saturation-and-rolling-arcs.md) of its unchanged first minimum, [no circular 456 arc](98047-no-circular-triple-arc.md), [local finiteness of through-core cycles](98047-core-cycles-locally-finite.md), and [strict seam length](98047-strict-seam-length.md). In particular every point of $F_6$ has unit witnesses in all five other closed hues. The list is all ten non-6 triples and $126,136,236,246,156$. Labels can be interchanged by the simultaneous permutation $\pi=(12)(45)$; all the **properties used** are symmetric, regardless of the choice of a single final leaf minimum.

Fix $a=1$ or $2$. A site is eligible for this hue if its robust graph has a simple cycle through $a$ and the $F_a$ component there is nontrivial. A slot in a locally constant six-slot angular chart is active if its exact list is $aj$ with $j$ non-6 and both labels supported at the center. A node consists of an eligible center, the pair $aj$, and the full common component of an active slot; it is a circular seam of length strictly between zero and $\pi/3$. A vertex is a center having at least one node. An arrow goes from a vertex to a seam endpoint which is also a vertex, keeping **the same** hue $a$. Every endpoint is eligible, because it bears a robust cycle using $aj$ and the seam itself belongs to its $F_a$ component. Therefore an endpoint not retained as a vertex has no active slot.

**Two-slot hypothesis (H).** For **both** $a=1,2$, every chart at every eligible site has at most two active slots for that hue. This is an extra hypothesis; excluding three-slot charts merely at centers at which *all* charts are three-slot does not establish it.

**Theorem under (H).**

1. At a vertex having an incoming arrow, **every** node has an active successor. More generally this holds at any vertex supporting both 1 and 2, on nontrivial components of both, even without an incoming arrow.
2. Some $a=1$ or $2$ has a nonempty forward-closed family of vertices each with an incoming arrow in the full graph, and every full seam at every such vertex has an active successor. In particular there is an infinite directed walk, allowing repetitions.

The proof uses one bridge pair, not any multiplicity of bridges. There is no noncoalescence claim, and no exclusion of the whole profile here.

## 1. Finite local states

Take $a=1$. Use the [standalone replay](verify-98047-conditional-arrival.js). A state consists of its support $S$ and connected robust graph $g$ on $S$, with edges in $K_5+\{46,56\}$ and a simple cycle through 1. The [strict-length proof, §§1–2](98047-strict-seam-length.md) supplies the following tests for two consecutive locally constant slot lists $X,Y$ on a unit circle, spaced by $\kappa=\pi/3$.

* Each list is either a singleton outside the center support or a possible pair edge. There are no triple slots by the circular exclusion and common-star test. The two lists are disjoint, and $15,24,45$ cannot face a list containing 6 by transverse approximation and the guard rule.
* For each $ij\in g$ some $x\in X,y\in Y$ give legal rainbow faces $ixy,jxy$, by true wheels on shrinking witnesses.
* Put $D(X,Y)=\{i:\exists y\in Y\ \forall x\in X,\ ixy\ \text{legal}\}$. Require $S\cap D(Y,\{x\})\ne\varnothing$ for **each** $x\in X$, and symmetrically. Indeed make the $X$-point genuine in $x$, sufficiently close that exact unit contact can be re-solved on the transverse $Y$-arc. Perturb the pair keeping the first point genuine in $x$ and the second on that arc so the equilateral apex near the center becomes genuine in some hue $i\in S$. This is possible even if the original apex map was degenerate: parametrize the first point by the second point plus a freely varying unit vector. The two angular derivatives of the apex are independent except at parallelism, avoided by varying the vector angle in its open margin. The image then contains an open set. Translate to realize every label of $Y$ separately, keeping the other two genuine hues. This proves the requirement.

Generate every cyclic word $w$ of length six using these rows, retaining every rotation. For $m=0,1,2$ the [bilateral tangent test](98047-simultaneous-arc-centers.md) requires
$$
  T_m=S\cap\bigcap_{r=m,m+3}
       \bigl(D(w_r,w_{r-1})\cap D(w_r,w_{r+1})\bigr)
$$
to be nonempty. A singleton forces a through-line of that hue, forbidding any unit witness in it. Reject a singleton in the word, equal to 1 (at a seam center or end there is a unit witness in 1), or any non-6 singleton when $6\in S$. In paired tests also reject singletons in the other center's support.

At fixed $S$ merge identical row sets by graph union, and then identical word families by graph union. This only relaxes subsequent fitting tests and preserves every actual cycle. Only after these mergers restrict each family to words of at most two active slots, by (H). The index of this merged state is kept fixed through further restrictions, in particular when a vertex appears first as an arriving terminal and then as a new source.

## 2. Pairing a source with both ends

For $I=1j$ require a source $p$ with both labels supported and an exact $I$ slot. At each end $t,u$ require a cycle using the literal edge $I$. Run two tests: unrestricted within (H), and with both endpoints inactive, in the latter case removing all their words with any active slot. The second test detects possible seams with no active successor.

For each end separately, prune the two word families as in [the earlier paired-word method, §2](81919-branching.md), now with the present row and guard rules. Here are all details. For a family $W$ write
$$
                    B(W)=\bigcap_{w\in W}\bigcap_m(w_m\cup w_{m+1})
$$
for its guaranteed alternators. By [the one-hue gap](one-alternating-hue-unit-gap.md), the two ends cannot share any alternator: their distance is below one. Thus an end with no possible disjoint partner may be skipped already using the preliminary masks after filtering the end's tangent singletons against $S_p$.

Use words $w,v$ at $p,t$ indexed from the bearings toward each other with equal angular offset. At general offsets require $w_m,v_{m+3}$ disjoint and subject to the $15,24,45$-versus-6 veto: these slots are unit translates, generically transverse. Every actual word has a simultaneous partner. Any common guaranteed alternator agrees on support at the centers by the [reciprocal switch](reciprocal-switch-single-hue.md).

For small nonzero offsets require in addition:

* $w_0,v_0$ fit the opposite state, i.e. all their labels and all their pair edges occur there, by closedness of supported and robust loci. The two lists agree on every common guaranteed alternator.
* For some fixed $h\in I$, on the **inside** $w_0=I$ and $h\notin v_0$; on the **outside** the other hue of $I$ is absent from $v_0$. Indeed, orient so $p=0$, $t=e(0)$, the seam begins toward positive angles, and $e(\alpha)=(\cos\alpha,\sin\alpha)$. The reciprocal site near zero is $t-R_\delta t$; its projection onto any fixed exact interior direction is negative for small $\delta>0$, positive for small $\delta<0$. The opposite center cones give the omissions. The same $h$ works at the other end by reflecting the picture. All generic inside lists are $I$ by exact-piece density; some outside list is not $I$, or the seam extends. Require both possibilities. For a common alternator supported at the centers require both membership values over the local possibilities.
* At slot 1 or 5 of either word a hue forced in **all** local possibilities is forbidden in the opposite support, by a transverse unit contact with a through-arc. At slot 0 of either word such a hue is forbidden in **every** word of the opposite center: a through-arc there precludes any open interval of same-hue unit witnesses.

Repeat the word deletions and local tests until stable or impossible. Requiring general partners and pruning by forced slot-zero labels preserve rotation and reversal invariance of the retained word sets, since they filter whole words by their hue unions or by a partner on the full six-slot grid. Thus the same surviving source words can be required for the two end tests even though their pictures may be reflected.

Take every ordered pair of retained end states for the same $p,I,h$, allowing repetitions. Require disjoint guaranteed alternators at the ends, and at least one common retained source word with $I$ in slot 0. Also if the end's reciprocal slot 0 forces a hue throughout the local possibilities, the *other* endpoint does not support it: the through-arc at $p$ about one end is transverse to the unit contact from the other end, since the directions are distinct and not antipodal. In the inactive test only, repeat the two reductions with the intersection of the retained source families and require disjoint end alternators again.

The table counts source and end states before the pair tests, individual source–end tests (both choices of $h$ combined), surviving source states, and possible active arrival states. An arrival index is retained whenever some eligible end has any active word left in its individual reduction in a surviving pair. Thus this is an overestimate of actual arrivals.

| pair | ends required inactive | sources | ends | individual tests | viable sources | possible arrivals |
|---|---|---:|---:|---:|---:|---:|
|12|no|25|62|3080|4|11|
|12|yes|25|61|700|0|0|
|13|no|13|83|2134|8|15|
|13|yes|13|78|728|4|0|
|14|no|22|75|3286|9|15|
|14|yes|22|72|836|4|0|
|15|no|14|87|2426|8|14|
|15|yes|14|83|0|0|0|

## 3. The eight possible failures, and arrivals

The failed-successor test leaves the following eight rows. Edges are the **union graph**, so only an absence is necessarily inherited. The marks are already forced by the capped source word family, before any pair pruning. The arrival column refers to the union of possible arrival indices over all unrestricted tests.

| support | pair | marks | union edges | possible arrival |
|---|---|---|---|---|
|1235|13|34|12,15,25,35|yes|
|1345|13|23|14,15,35,45|no|
|13456|13|23|14,15,35,45,46,56|no|
|13456|13|23|14,15,34,45,46,56|no|
|1245|14|34|12,15,25,45|yes|
|1345|14|24|13,15,35,45|no|
|12456|14|34|12,15,25,45,46,56|yes|
|13456|14|24|13,15,35,45,46,56|no|

Consider the three rows supporting 2. A cycle through 1 requires both its only possible neighbors 2 and 5, and then 2 must also have neighbor 5 since 1 and 5 are its only possible neighbors. Thus $12,15,25$ are all **actual** edges, with a cycle through 2. If the vertex is an arrival, the [literal endpoint charge lemma](98047-literal-endpoint-charge.md) gives a nontrivial component of $F_2$ through it, since 1 has degree two. If nontriviality was already known no charge argument is needed.

Now every capped word with the slot $I=1j$ in these three rows also has a slot $2j$, as checked by the replay. The site is therefore an eligible vertex for hue 2 with this slot, so exchange labels by $\pi$. The mirrored state must occur as a viable **unrestricted source** with pair $\pi(2j)$ and support $\pi(S)$. But every viable source of that support and pair lacks edge 24 even in the union graph, whereas the actual edge $25$ becomes $14$, and the actual edge $15$ becomes **24**. This is impossible. The five remaining rows have no incoming arrow and lack label 2. This proves assertion 1.

The existence assertion (2) is proved using [the ordinary-representative linkage](98047-ordinary-bridge-linkage.md), §§2–4. The proof above establishes successor existence without assuming an initial arrival.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
