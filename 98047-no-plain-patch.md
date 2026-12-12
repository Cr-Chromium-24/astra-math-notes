# The plain arrival graph in 98047 cannot contain a balanced patch

Work in the finally minimized representative, using [charged arrivals](98047-arrival-states.md), [arrival contacts](98047-arrival-contacts.md) and [marked attachments](98047-marked-attachments.md). Choose the carrying hue as 1, after the permitted exchange if needed. Delete all marked sites and retain **all** arrows between the plain arrivals. Write $i,o$ for indegree and outdegree in this graph. A plain site is matched if it has a marked neighbor in the original graph, and unmatched otherwise.

**Theorem.** No unoriented graph ball of radius eight consists entirely of sites with $i=o$. But the degree and packing results force such a ball. Thus the prepared 98047 representative of the cited results is impossible.

The proof uses only one fixed hue throughout the graph. No assumption on growth of distinct walks, on a positive lower bound for seam lengths, or on regularity of the original coloring is made here.

## 1. Degrees on a balanced ball

The graph is nonempty. At every unmatched site $i\le2\le o$; at every matched site $i\le1\le o$. The latter has index 69 or 284, active pair $14$, and exactly one marked neighbor in the original graph, reciprocally joined by arrows, with incoming pair $13$. These statements follow from marked attachments. Incoming pairs at a site $q$ are distinct and are among $1k,1l$ where $J_q=kl$. Indeed an incoming pair is a robust edge at $q$, and the full common component through $q$ determines the origin of a given incoming pair.

Suppose an unoriented ball of radius eight about $z$ is balanced. Every site of this ball has exactly two incoming and two outgoing neighbors **before** removing its marked neighbors; in particular at an unmatched site both parents are plain, and at a matched site the one plain parent has outgoing pair $15$, since $J_q=35$. Every site in the ball has exactly two full outgoing seams, each giving just one active end. Indeed there are at least two by the plain chart, every seam has an active end by [succession](98047-conditional-arrival.md) and the [two-slot bound](98047-no-three-active.md), and the seams use just one pair and are disjoint.

## 2. Three chart types and their transfer

Put $\kappa=\pi/3$, $e(t)=(\cos t,\sin t)$, and let $R$ be positive quarter-turn. On any common generic chart write $e_m=e(t+m\kappa)$, using **absolute** bearings at all sites. Let $A_p$ be the indices carrying the active pair $I_p$, and $B_p$ the indices containing the missing non-6 label $b_p$. Classify each word by:
* $0$: it alternates $b_p$;
* $N$: it does not alternate $b_p$, and its two active indices are nonantipodal;
* $A$: it does not alternate $b_p$, and its two active indices are antipodal.

The two-index assertion in the last two cases is from the charged arrival table. Every plain site has at least one chart of type $N$ or $A$. Whenever we select such a chart at a site, any finitely many other sites may be included simultaneously by intersecting their dense open angular domains with its nonempty open interval.

For a plain arrow $p\to q$ the following are necessary on simultaneous charts.
1. When neither word has type 0, $A_p=B_q$, disjoint from $A_q$. If $q$ is of type $N$, so is $p$ and $A_p=A_q+3$ modulo six.
2. If $p$ is of type $A$, then $q$ is of type $A$.
3. A target of type $N$ can have a source of type 0 only at the index pairs $51\to73,\ 272\to73,\ 73\to36$.

Here is the [standalone replay](verify-98047-no-plain-patch.js). Keep the sixteen charged rows admitting a plain chart. Require different missing labels and a target cycle through the source pair, by arrival contacts. Enumerate every pair of words passing the same-absolute-bearing compatibility tests (including the guard veto). For $9\leftrightarrow73$ exclude the mismatch of missing-label alternation proved impossible by the two equilateral apices in [arrival contacts, §1](98047-arrival-contacts.md). The second word in the code starts at the reciprocal bearing, so **its masks are shifted by three** before comparing indices.

| source, target | $00$ | $AA$ | $NA$ | $NN$ | $0N$ | $N0$ |
|---|---:|---:|---:|---:|---:|---:|
| compatible word pairs | 2254 | 1260 | 414 | 396 | 72 | 48 |

The $0N$ counts in the stated order are $6,6,60$; all $N0$ pairs are $73\to16$. In particular **we do not assume two-sided activity propagation**. All pairs with neither word of type 0 obey condition 1.

## 3. Signs and the excluded tangent gap

Let $C_p$ be the connected $F_1$ component through $p$. Each outgoing seam to $q$ has a single sign $\sigma\in\{+1,-1\}$ with
$$
                   \sigma(|x-y|-1)\ge0\qquad (x\in C_p,\ y\in C_q).
$$
For an interior exact direction $u$ on this seam and every limiting unit secant $d$ of $F_1$ at $p$ one has $\sigma u\cdot d<0$.

For completeness, the [opposite center cones](98047-double-arc-center-isolation.md) give the strict projection assertion with a fixed sign on an exact open piece. For each point $w$ on the piece there are strict comparisons of that sign with points of the nontrivial $C_p$ close to $p$. Nonstraddling extends the weak sign to every point of $C_p$. Each $x\in C_p\setminus\{p\}$ has some strict comparison on the piece, since only its circle center sees an entire open arc at distance one. Apply nonstraddling now across $C_q$, which contains the seam, and then take $x\to p$. This proves the displayed sign, with a strict comparison somewhere, so all exact pieces give the same sign.

At any chart of type $A$ or $N$ the two displayed seams have opposite signs. For antipodes this follows directly. Otherwise their indices are two apart; after rotation let them be 0 and 2. There is an exact slot $J_p=kl$ on the third axis, since [charged arrivals, §2](98047-arrival-states.md) prohibits $J_p$ opposite either active slot. The two limiting secants $d_k,d_l$ from the charged continua $F_1\cap F_k,F_1\cap F_l$ through $p$ project with opposite strict signs onto this axis. Since $e_0+e_2=e_1$, equal signs on the two active slots would be impossible.

Now let $q$ have two plain parents, and let $d_i$ be the unit tangent at $q$ from the end of each incoming seam into its interior. On a chart at $q$ of either type $A$ or $N$, when the parent displacements are nonparallel these tangents **cannot both lie inside the same open gap of the grid of rays $R e_m$**.

Indeed each parent gives a closed projection half-plane for all limiting secants of $C_q$ by the distance sign. Its boundary is the line of its own tangent, and the other tangent lies strictly on the required side. Thus all these secants are in the closed convex cone generated by the two tangents. If the two are in a common open grid gap, this cone misses all grid rays. But the chart has an exact $J_q$ slot, and the two charged secants in $C_q$ have strictly opposite projections onto that slot's direction. They cannot both lie in that cone.

## 4. Eliminating nonantipodal charts

First suppose an unmatched $q$ at distance at most seven from $z$, of index other than 73 or 36, has a type $N$ chart. Both parents have type $N$ by §2 and both parent index sets are $A_q+3$. Their two displayed active slots are on their two distinct full seams, so one displayed slot from each parent belongs to the seam ending at $q$. Thus for $i=1,2$
$$
 q-p_i=-e(t+m_i\kappa+\delta_i),\qquad
 d_i=\operatorname{sgn}(\delta_i)R e(t+m_i\kappa+\delta_i),\qquad
 m_i\in A_q,\quad 0<|\delta_i|<\kappa .
$$
Here $\delta_i$ is the angular displacement of the endpoint from the parent's slot. It is nonzero on an open interior slot and the upper bound follows from [strict seam length](98047-strict-seam-length.md).

Now $e_{m_i}\cdot d_i=-|\sin\delta_i|<0$, so both $m_i$ are the same index $m$, the positive-sign slot at $q$. Let $n$ be the other index, with negative sign. Then
$$
               e_n\cdot d_i=\operatorname{sgn}(\delta_i)
                         \sin((n-m)\kappa-\delta_i)>0 .
$$
Since $n-m=\pm2\bmod 6$, the sine has one strict sign throughout the allowed offset range. Therefore the two offsets have the same sign, and are distinct because the parents are distinct. The tangents are nonparallel in the same open grid gap, a contradiction.

It remains to check index 73, index 36 and matched sites at distance at most six. Each of these has a **plain parent of outgoing pair $15$**: their $J$ pairs are $45,35,35$, respectively, and at a matched site the marked parent uses 13. On a type $N$ target chart that particular parent cannot be any exceptional source in §2, so it has type $N$. But an outgoing pair $15$ occurs at neither exceptional target index nor any matched site. This is an unmatched nonexceptional parent within distance seven, already excluded. Thus all sites within distance six have **only type $A$** among their charts failing to alternate the missing label.

## 5. A positive arrow cannot go to an unmatched site

Choose any unmatched $p$ at distance at most four. Take a type $A$ chart there and its positive-sign seam, whose unique active end $q$ is plain. Suppose $q$ is unmatched. Include $q$ and its two parents $p_1,p_2$ simultaneously on this chart. The target has type $A$ by §2. A type $A$ target does not admit a type 0 parent by the table, and a type $N$ parent within distance six is impossible by §4. Thus all three are of type $A$.

The parent active index pairs are the same pair $B_q=\{m,m+3\}$, disjoint from $A_q$. Each parent's incoming seam at $q$ is one of the displayed two. Write
$$
 q-p_i=\eta_i e(t+m\kappa+\delta_i),\qquad
 d_i=-\eta_i\operatorname{sgn}(\delta_i)R e(t+m\kappa+\delta_i),\quad
 \eta_i=\pm1,\quad 0<|\delta_i|<\kappa .
$$
On any index $n$ of $A_q$, the projections of the tangents must have the same strict sign. Here $n-m$ is not a multiple of three, so $\sin((n-m)\kappa-\delta_i)$ has a fixed strict sign. Hence $\eta_i\operatorname{sgn}(\delta_i)$ are equal. Equal $\eta_i$ would give two distinct offsets of the same sign, placing distinct nonparallel tangents in the same forbidden grid gap. Therefore the $\eta_i$'s are opposite, as are the signs of the offsets.

Reorder by increasing offset and if necessary replace $m$ by $m+3$. Set $a=t+m\kappa+\delta_1$, $b=t+m\kappa+\delta_2$. Then
$$
 0<b-a<2\kappa,\qquad
 p_1=q-e(a),\quad p_2=q+e(b),\quad
 d_1=R e(a),\quad d_2=R e(b).
$$
The derivative of squared distance to $p_2$ along the first seam from $q$ is $-2\sin(b-a)<0$, and likewise to $p_1$ along the second. By §3 **both** incoming arrows have negative sign. This contradicts the chosen positive arrow.

Thus the positive end from every such unmatched $p$ is matched. Its unique plain parent has outgoing pair $15$, so **every unmatched site within distance four has outgoing pair $15$**. If $z$ is unmatched take $p=z$; if matched take its unique plain parent $p$, necessarily unmatched with pair $15$. This $p$ has two distinct plain parents within distance two. Neither can have outgoing pair $15$, since that edge is not robust at $p$. Thus both must be matched, both with outgoing pair $14$. Two incoming arrows with the same pair are impossible. This proves the local theorem.

## 6. Packing supplies a balanced ball

On the nonempty plain graph $o-i\ge0$ everywhere. If finite, summation forces equality everywhere. Otherwise let $N(r)$ count its sites in the closed radius-$r$ disk about a fixed origin. By [two-step packing](98047-arrival-contacts.md), $N(r)=O((r+1)^2)$, and the same bound uniformly over centers gives a fixed degree bound. Along some sequence of integers $r\to\infty$,
$$
                           N(r+10)-N(r-10)=o(N(r)).
$$
Otherwise the counts would grow geometrically on a progression of step 20, by monotonicity. Summing $o-i$ on the radius-$r$ disk leaves only boundary-crossing arrows, of which there are $o(N(r))$ by the degree bound and unit step length. Hence at most $o(N(r))$ sites there are unbalanced. Their unoriented radius-eight graph balls together contain $o(N(r))$ sites. Yet the radius-$(r-8)$ disk contains $(1-o(1))N(r)$ sites; one has a balanced radius-eight ball. This contradicts the local theorem.

This proof excludes the prepared representative. To infer exclusion for an ordinary coloring restricted to this list one must use the earlier existence and minimization results for the representative; the argument here does not purport to transfer local graph or component data back to the original coloring.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
