# No three-active angular chart in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the purified dense-open $81919$ sample. An active center supports a [node](81919-recursive-successor.md), and an active slot is a locally constant exact list $1j$ at which both labels are supported at the center. Use **ordinary end** as in [no saturated center, §1](81919-no-saturated.md): at an endpoint $q$ of an outgoing $I=1j$ seam about $p$, no point other than $p$ itself on the reciprocal circle $S(q,1)$ sufficiently close to $p$ lies in $F_1\cup F_j$.

**Theorem.** No active center has even **one** chart with three active slots. Consequently [three-way or crossed](81919-three-way-or-cross.md) gives the crossed-sector conclusion at every active center.

## 1. The middle seam has two ordinary ends

Suppose some chart about $p=0$ has three active slots. By the [nonsaturation theorem](81919-no-saturated.md), exactly four non-6 labels are supported at $p$, there is just one active companion $j$, and **some other chart has fewer than three active slots**. The three selected unit vectors $u_i$ are spaced $120^\circ$ apart by adjacent disjointness.

Use the signs $\sigma_i$ from the [center cone theorem](double-arc-center-isolation.md) at the selected pieces. The three signed vectors $\sigma_i u_i$ lie in an open semicircle, since all have strictly negative scalar product with any fixed limiting secant direction of $F_1$ at zero. Also, **every** limiting secant direction of $F_1$, and the **negative** of every limiting secant direction of $F_j$, has strictly negative scalar product with all three. Their pairwise separations are at least $60^\circ$. In semicircular order let $\sigma_i u_i$ be the middle vector.

The entire full seam of that slot is shorter than $60^\circ$ by [strict seam length](81919-strict-seam-length.md). Thus for either endpoint $q$ the signed vector $\sigma_i q$ is strictly between the two extreme signed vectors. In particular it is a positive linear combination of them. No limiting secant of $F_1$ or $F_j$ at zero is perpendicular to $q$. A sequence violating ordinariness would supply just such a secant along $S(q,1)$. Both ends are ordinary.

## 2. Angular test at an ordinary end

We claim that each ordinary end in this situation has two alternating hues among the three non-6 labels outside $I=1j$. Use the [standalone replay](verify-81919-no-three-active.js), based on the ordinary-end test of [no saturated center, §2](81919-no-saturated.md), **without** restricting every center word to three active slots.

The preliminary words, graphs, tangent singletons, and mergers are the same. At the terminal $q$ require a robust cycle using $I$, but allow it to be inactive. When its support is $1456$, reject exact slots $45$: these would force the square with edges $14,15,46,56$, since $45$ is then absent and a cycle uses 1. The [two-leaf argument, §4](81919-two-generation-descent.md) and [square-exit exclusion](81919-square-exit-impossible.md) apply using $p$ as the unit witness of hue 1.

At the center, guess the exact finite mask
$$
 M=\bigcup_{\text{actual charts }W}\ \bigcup_{m=0}^5 W_m .
$$
This is the union of **chart labels**, not necessarily of all isolated rim supports. It includes $I$. Keep only words all of whose labels lie in $M$ and whose singleton tangent hues avoid $M$, since each such hue would forbid every unit witness in that hue. Both before and after the pair pruning require the union of the retained words' labels to equal $M$, and require at least one word with three active slots and at least one with fewer. Merging identical remaining word families for fixed support by graph union preserves $M$, which is recovered from the words.

For clarity, the paired deletions are listed here:

1. Reject singleton tangent hues in the other site's support. Index $W$ from $p\to q$, $V$ from $q\to p$, at equal angular offsets. Each word must have a compatible partner at general simultaneous offsets: $W_m,V_{m+3}$ are disjoint, and neither is $14$ or $15$ when the other contains 6. The latter is the [guard test](81919-double-arc-terminals.md) on arcs related by a unit translation: choose a nonparallel generic bearing within the chart, approximate the 6 point genuinely and re-solve on the transverse robust arc.
2. Compute guaranteed alternators as intersections of all adjacent unions over each word family. Common alternators agree on support at the centers by the [reciprocal switch](reciprocal-switch-single-hue.md).
3. Near the reciprocal bearings require in addition that $W_0,V_0$ fit the opposite supports and graphs, by closedness, and agree on common alternators. Require $V_0\cap I=\varnothing$ by ordinariness. Both $W_0=I$ and $W_0\ne I$ must occur in the possibilities: the former on generic interior charts near the end, the latter on some exterior charts or the common seam would extend. There is **no** requirement that exterior $W_0$ omit both labels. A common alternator supported at both centers must admit both values locally.
4. A hue forced in every such local pair in slot $1$ or $5$ of either word gives a through-arc transverse to its unit contact with the opposite center, so cannot be supported at that center. A hue forced in slot 0 gives a through-arc at the opposite center, so cannot occur in **any** word there. Iterate the pair pruning to stability.

The replay gives the following numbers up to the exchanges $2\leftrightarrow3$ and $4\leftrightarrow5$; terminal candidates are counted after filtering their singleton tangent hues against $S_p$.

| $I$ | $S_p$ | center candidates | terminal candidates | surviving pairs | fewer than two required marks |
|---|---|---:|---:|---:|---:|
|12|1234|6|94|10|0|
|12|1245|4|93|4|0|
|12|12346|5|92|8|0|
|12|12456|6|93|10|0|
|14|1234|6|110|16|0|
|14|1245|9|164|32|0|
|14|12346|2|102|8|0|
|14|12456|11|160|55|1|

## 3. The last state pair

The replay verifies that in the last exception
$$
 I=14,\qquad S_p=12456,\qquad S_q=13456,\qquad M=123456.
$$
It verifies two further properties:

* Every remaining $V$ either alternates hue 1 or has an exact $34$ slot.
* Every compatible pair with the local fits and $V_0\cap I=\varnothing$ satisfies $V_0=\{2\}$ or $W_0=46$.

Some actual $V$ must have an exact $34$ slot. Otherwise 1 alternates at $q$, and since ordinariness makes $V_0$ omit 1 in a punctured neighborhood, $V_1$ would carry 1 on a through-arc transverse to its unit contact with $p\in F_1$, impossible.

Now $q$ supports both 3 and 4. Apply [center isolation, part 2](double-arc-center-isolation.md) with core hue 3 to this $34$ arc about $q$. All limiting $F_4$ secants at $q$ lie in a strict open half-plane. The incoming $14$ arc already supplies one such secant from its interior. The exterior side of the same circle therefore cannot have $F_4$ points arbitrarily close to $q$, as they would furnish the opposite secant. In particular $W_0=46$ is impossible on sufficiently close generic charts: it is excluded on the interior by exact-piece density and on the exterior by this half-plane constraint.

Thus every sufficiently close simultaneous generic chart has $V_0=\{2\}$. By closedness this gives an $F_2$ through-arc at $p$, contrary to $2\in M$: choose a transverse unit witness on the corresponding open rim piece about $p$. This excludes the last state and proves the two-mark claim.

## 4. Conclusion

The two ordinary ends in §1 alternate a common hue, since each has two of the same three possible marks. Their distance is strictly below one by the strict length bound. This contradicts the [one-hue unit gap](one-alternating-hue-unit-gap.md), proving the theorem.

Together with the earlier three-way or crossed theorem, this forces the four non-6 labels at each active center into the two missing diagonal pairs with the stated alternating sector gaps. This is a local restriction in the prepared sample, not by itself a contradiction to the whole profile.
