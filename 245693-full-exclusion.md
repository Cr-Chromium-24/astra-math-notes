# A forced cycle through label 6 rules out the fifteen-face profile 245693

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** No ordinary proper six-label coloring of the real or real-algebraic plane avoids all five unit-equilateral palettes
$
                         124,\quad136,\quad246,\quad356,\quad456 .
$
Nor can a measurable weak sample use just the complementary allowed list. In lexicographic triple order from bit zero this allowed mask is $245693$.

The key extra input is [every hue occurs on some local robust cycle](every-hue-robust-cycle.md). It lets us choose the root where the required local cycle uses label $6$, not merely a root supporting $6$. This reduces 65 cyclic states to 16. The [standalone verifier](verify_245693_full_exclusion.js) checks the finite steps.

## 1. States and switches

Use the setup of [three fifteen-face exclusions, §§1–2](three-fifteen-face-exclusions.md). Its inputs apply to this mask as follows.

* [Ordinary-to-weak transfer](universal-six-palette-transfer.md) and [same-profile dense opening](universal-profile-preserving-dense-open.md) give a weak sample with genuine fine opens $O_i$ of dense union and $F_i=\overline{O_i}$. The [dense-opening verifier](verify_universal_profile_preserving_dense_open.py) has an explicit row for $245693$. For a weak input use only the second step. Each $O_i$ avoids unit distances, so by the every-hue theorem there is $w$ where the graph $G(w)$ on $S(w)=\{i:w\in F_i\}$ has a cycle through $6$. Here a robust edge means a nondegenerate compact common continuum exists in every neighborhood, not necessarily through the point. The auxiliary hole filling in the every-hue theorem is used only to prove necessity of the cycle, never to change the palette list in the present sample.
* The common residual link for each triple of roots is contained in a star. For pairs the [common-star](common-star-no-genuine-support-continuum.md) and [bipartite-link](guard-global-cone-six-contacts.md) tests give the continuum upper graph
$
                    H=\{12,13,14,24,25,35,36,45,46\}.
$
  Thus dense open angular charts at any given center have lists consisting of singletons or edges of $H$. In particular the only possible robust neighbors of $6$ are $3,4$. A cycle through $6$ exists exactly when $36,46$ are present and $3$ is connected to $4$ after deleting vertex $6$.
* Use states $t=(S_t,G_t)$ with at least two supported labels and connected spanning graph $G_t\subseteq H[S_t]$, and ordered rows $R_t$ as in that proof. At two directions separated by $\pi/3$, either orientation, the chart lists $x,y$ are disjoint and any singleton avoids the center's support. Each root admits a choice of two rim hues giving an allowed face; for every robust edge one such choice must work at both endpoints of the edge. Witnesses for different edges may differ.
* The sole missing split $124\mid356$ gives a binary NAE probe and hence both nonzero signs among the lists in $R_t$ by [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) and [no closed sign circle](binary-nae-no-closed-sign-circle.md). Here use also the adjacent sign test from [one-split reciprocal exclusions, §1](one-split-reciprocal-exclusions.md). Assign the two pure sides different nonzero signs and any mixed list sign zero. When $S_t$ is mixed, $x,y$ must have different signs: equal nonzero signs contradict NAE by translation to that sign at the center; two zeros violate [the boundary rotation veto](binary-boundary-unit-pair-rotation-veto.md).

Put $M_t=\bigcap_{(x,y)\in R_t}(x\cup y)$. Every label in $M_t$ alternates between present and absent on dense open angular charts under shift by $\pi/3$. At each of the 16 possible root states the sets $x\cap M_t$ take exactly two nonempty complementary values. Pick a common limit of these two angular parts and take the six corresponding hexad sites $q_j$ on the unit circle about $w$. As in the cited switch argument, each of the six is approached by both parts, so supports all of $M_t$.

A slot fits a state when it lies in its support and, if double, is a robust edge there. Every approaching chart eventually fits the limiting site's state, by closedness and the neighborhood gap for nonrobust pairs. A candidate state $u$ of a hexad vertex therefore contains $M_t$, allows both root parts on fitting first slots of $R_t$, and has a row of $R_u$ whose first slot fits $t$.

## 2. One directed reciprocal test

Take any consecutive hexad vertices $q,r$ in either order, with states $u,v$. At each center $q,w,r$, use a row in the same two absolute directions $R_\delta(w-q)$, $R_\delta(r-q)$, with $R_\delta$ a rotation by a small offset. Write the row at $q$ as $(x,y)$. Require:

1. $x$ fits $t$, and $y$ fits $v$.
2. Some rows at $w,r$ give pairwise disjoint lists in each of the two columns.

There is a dense open set of offsets with simultaneous charts. The second test follows because each column consists of a translated unit triangle; all three contacts are transverse to the circular arcs except at isolated offsets where the variable radius is parallel to a fixed side. Thus a common hue on a column edge would contradict genuine-to-closed unit noncontact.

The retained rows at $q$ must be nonempty and
$
                     (S_t\cup M_t)\ \cap\ \bigcap y=\varnothing .
$
Otherwise the common hue would give a short closed-support arc through $r$ on the circle about $q$, by density on both sides. At $r$ the unit witness $w$ for a hue in $S_t$, or the other hexad neighbor of $r$ for a hue in $M_t$, is transverse to the arc. This is impossible. Test both directions of each adjacency separately.

## 3. Exact outcome

There are 227 states, 65 cyclic, 16 cyclic through $6$. They give 61,719 ordered candidate pairs in total. Only the seed
$
               S_t=1346,\qquad G_t=\{13,14,36,46\},\qquad M_t=25
$
has any surviving pair. Its eight ordered pairs are the following four edges in both orders. We list each endpoint by its robust edges; its vertex set is exactly their union.

| First graph | Second graph | First $M$ | Second $M$ |
|---|---|---|---|
| 12, 24, 25, 45 | 13, 14, 24, 25 | 134 | 3 |
| 12, 25, 45 | 13, 14, 24, 25 | 34 | 3 |
| 12, 24, 45 | 13, 14, 24, 25 | 3 | 3 |
| 12, 24, 25 | 25, 35, 45 | 34 | empty |

Consequently every edge has an endpoint with $3\in M$, and this membership agrees at the two ends of every two-edge walk. Around the entire hexad one parity therefore consists of three centers with hue 3 alternating on their full dense angular charts. These form an equilateral triangle of side $\sqrt3$, contrary to [the three-circle alternating-hue theorem](three-circles-one-alternating-hue.md).

The verifier independently checks the canonical orbit size 720 and noncontainment in the same 21 named downsets as [the fourteen-face census](fourteen-palette-frontier.md). No universal sixteen-face bound is asserted.
