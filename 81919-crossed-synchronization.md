# Local synchronization of crossed seam centers

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

In a purified 81919 sample, let an active center be a location supporting a [node](81919-recursive-successor.md). Write $p\to q$ if $q$ is an active endpoint of a full outgoing seam at $p$. This local proof is used when both centers satisfy the crossed-sector alternative.

## 1. Crossed states and a paired-word screen

Fix an active arrow between two crossed centers. The simultaneous-chart implications below use neither finiteness nor regularity of the successor graph.

By [three-way branching or crossed sectors](81919-three-way-or-cross.md) each of the two centers has exactly four non-6 labels. At $p$ write their partition as $I_p=1j_p$ and $J_p$, neither pair robust, and use the analogous notation at $q$. A cycle through 1 then uses the two edges from 1 to $J_p$, since 16 is impossible. Thus $j_p$ is the only possible active companion. Write $g_p$ for the one **absent** label in $12345$.

Take simultaneous six-slot angular charts on the unit circles of an arrow $p\to q$, indexed by the **same absolute bearings** $t+m\kappa$, $m\in\mathbb Z/6,\ \kappa=\pi/3$. The lists at each common index are disjoint by transverse unit incidence except at finitely many parallel offsets. Let $A_p(t)$ be the set of active indices at $p$, those with exact list $I_p$. The following implications hold on all such generic charts:

1. If $g_p=g_q$, that label alternates membership at both sites on the chart.
2. If $g_p\ne g_q$ and $A_q(t)\ne\varnothing$, then:
   * $A_p(t),A_q(t)$ are disjoint two-element sets. Neither absent label alternates on its own word.
   * The indices containing $g_q$ at $q$ are **exactly** $A_p(t)$.
   * If $A_p(t)$ is antipodal, so is $A_q(t)$. If neither is antipodal, then $A_q(t)=A_p(t)+3$.

Here alternation on a word means membership exactly once in every adjacent pair.

The [standalone replay](verify-81919-crossed-synchronization.js) makes these small tests. It uses unmerged connected robust graphs on the stated supports in $K_5+\{46,56\}$, omits edges $I_p,J_p$, and requires a cycle through the two available neighbors of 1. Keep all words under the [branching proof's §1](81919-branching.md) adjacency, common-peripheral and bilateral tangent tests with at most two active slots. Apply also the crossed-sector conclusions: if a word has an $I_p$ slot it has a slot containing $J_p$; its tangent sets are exactly $J_p$ on $I_p$ slots and exactly $I_p$ on slots containing $J_p$. Retain graphs with at least one active word. For $p\to q$ require a cycle at $q$ using $I_p$; the only word-pair test before the assertions is equal-index disjointness. The second word in the code starts three slots later and is shifted back for comparison.

There are 28 states and 392 ordered graph pairs. The 152 same-absence pairs give 330,272 disjoint word pairs, all satisfying 1. For the other 240 pairs and a nonempty target active set, the antipodal types (source, target) are $(1,1),(0,1),(0,0)$ in 4,176, 1,608, 1,056 cases respectively. Every case satisfies 2.
