# The marked attachments in 98047

Use the [charged arrival table](98047-arrival-states.md) and [arrow and packing results](98047-arrival-contacts.md), including their hypotheses in the finally minimized sample. Work with all arrivals for hue 1; the exchanged result holds for hue 2. Arrows counted below are **between arrivals**, with each directed neighbor counted once. The forward closure and nonempty start come from [succession](98047-conditional-arrival.md) and [the two-slot theorem](98047-no-three-active.md). In particular every full outgoing seam of an arrival has at least one active end, itself an arrival. Inactive ends are not counted as neighbors.

Call an arrival branching if some word there has two active slots, and sparse otherwise. A plain arrival is branching, since failing the missing-label alternation requires two active slots. At a branching arrival the two active slots lie in distinct full seams by strict length. All outgoing seams of an arrival use the same pair $I$, so they are disjoint, and it has at least two distinct successors.

**Theorem.** There are plain arrivals. All marked arrivals have missing label 2. Every edge with one marked and one plain end is reciprocal, matching a marked site $A$ of index 73 or 288 with a plain site $C$ of index 69 or 284. Each $A$ has exactly one such $C$; each $C$ has at most one such $A$. There are just two possibilities for a marked attachment to the plain graph:
$$
                   C\longleftrightarrow A,
       \qquad C\longleftrightarrow A\longleftrightarrow B,
$$
where $B$ is marked with index 66 or 281. No additional edges at $A,B$ occur among arrivals. In the first case $A$ is sparse; in the second it is branching and $B$ is sparse.

Consequently in the graph on **plain** arrivals every unmatched site has outdegree at least two and indegree at most two; a matched $C$ has outdegree at least one and indegree at most one. Every sparse arrival in the full graph has indegree and outdegree one. No claim is made here about ruling out an all-regular patch.

## 1. The sparse-to-sparse test

Use the [standalone replay](verify-98047-marked-attachments.js). At the source and active target use the seventeen charged rows and their word deletions: disallow singleton tangent labels required by leaf and guard witnesses, and disallow a 1 slot antipodal to the complementary pair $J$. For a sparse site, retain only words with at most one active slot, still requiring an active word. For an inactive end use **any** state with a robust cycle through the incoming pair and words of count zero in the full succession table, not only the seventeen. Impose the singleton witness test but not the charged complementary-pair deletion there.

Test a sparse source and one of its outgoing seams with a sparse active end and with the other end either sparse active or inactive. For each fixed inside omission $h\in I$, run the [one-end reduction](98047-conditional-arrival.md) on both endpoints and require the active end to retain an active word. At the two ends require disjoint guaranteed alternators; the through-arc labels forced at the reciprocal slot zero at one end must be absent from the other end's support, by nonstraddling at unit witnesses transverse to that through-arc. Require a common retained source word with slot zero $I$. The replay has 2,832 individual endpoint tests, 131 passing, 78 compatible ordered endpoint choices and 78 still passing the common-word test.

Every other end in these choices is **inactive**. For the sparse active end the only index pairs are
$$
\begin{array}{rcl}
32 &\to&29,36,\\
51,272 &\to&48,55,269,\\
73,288 &\to&66,69,281,284 .
\end{array}
$$
In particular two consecutive such sparse-only steps are impossible. These tests do not exclude a sparse-to-sparse arrow whose other endpoint is branching.

## 2. All remaining plain–marked contacts are reciprocal

On marked-to-marked arrows the missing color is constant. A marked center missing $b$ has at most one unit neighbor also alternating $b$, by the [same-phase diameter gap, §4](same-phase-alternator-diameter.md). For $b=3,4,5$, the arrival contact table allows no outgoing arrow of such a marked center to a plain site. Thus all its descendants are marked with the same missing label. Each must have exactly one successor and is sparse. This would give two consecutive sparse-only steps, impossible by §1.

The only remaining mixed arrows have one site $A$ and one $C$ as in the theorem. Here $I_A=13,\ I_C=14$. To see reciprocity, use either direction $p\to q$. Keep the marked word family at $A$ and require a word failing the 2 alternation at $C$, as in the arrow table. In the local pairs after the one-end reduction write $W,V$ from the two reciprocal bearings with equal offset. Recall the two cases
$$
 W_0=I_p,\ h\notin V_0\quad\text{(inside)},\qquad
 W_0\ne I_p,\ I_p\setminus\{h\}\ \text{absent from }V_0
       \quad\text{(outside)}.
$$
The exterior inequality holds on sufficiently short generic offsets since there are finitely many disjoint outgoing seams of this pair. The replay checks 16 index, index, omission choices and 2,024 inside and 2,388 outside fitting word pairs. If $h=1$, every exterior pair has $V_0=I_q$ and every interior one omits 1 there. For $h\ne1$ every interior pair has $V_0=I_q$ and every exterior one omits 1 there.

Thus, by dense charts and closure, a reverse full seam of $q$ has $p$ as an endpoint: the arc is present on one side and cannot continue on the other. This proves reciprocity.

At any active site, incoming arrows with the same pair must coincide. Both full seams are then the component of that pair's common support through the target. A nondegenerate circular arc fixes its unit-circle center. Moreover an incoming pair must be a robust edge incident with 1, of which there are just two in the arrival table. Thus each site has indegree at most two, and at most one incoming arrow for each pair. In particular each $A$ has at most one $C$, and each $C$ at most one $A$.

## 3. Classification of the marked sites

A marked arrival other than $A$ has index in $66,69,281,284$. It cannot send to a plain site, so it has just one successor, marked and missing 2, and is sparse. This successor must be branching. Otherwise the outgoing seam with that successor would have its other end inactive by uniqueness of the active neighbor, and §1 disallows all four of these source indices. Thus this successor is of type $A$, the only possible branching marked type.

At $A$, every marked successor must be of one of the other four indices: edge 13 is not in the graph of a target of type $A$. Such a successor must send back to $A$ by the one-neighbor rule for the common missing mark. If $A$ had no plain successor it would have just this one marked successor and would be sparse. But that successor must send to a branching site, a contradiction. So $A$ has exactly one reciprocal $C$. An incoming marked arrow to $A$ must now use $15$, not $14$, by uniqueness for $14$ and the reciprocal $C$. This excludes the marked indices 69 and 284 entirely, since they have a successor of type $A$. The remaining marked indices 66 and 281 are the possible $B$.

Finally, if $B\to A$ then $A$ is branching, hence has at least two successors. Only one can be plain. Its other successor must be $B$ by the common missing mark. Conversely any $A$ sending to $B$ receives that return, hence is branching. This proves the two possibilities and leaves a plain site in every case, since arrivals exist. Deleting these reciprocal marked attachments subtracts one incoming and one outgoing neighbor exactly at the matched plain sites. The degree claims follow.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
