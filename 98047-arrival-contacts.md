# Marked and plain arrows, and two-step packing in 98047

Work in the [charged arrival states](98047-arrival-states.md) of the finally minimized representative. Use the notation there, with $U$ for plain and $M$ for marked. The index is the zero-based index of the merged state in that note; the arrow $p\to q$ here always has **both** ends arrivals. Each active endpoint of a seam from an arrival is itself an arrival.

**Theorem.**

* On $M\to M$ the missing non-6 hues agree, and on $U\to U$ they differ. The only possible $M\to U$ index pairs are
$$
                    \{73,288\}\to\{69,284\}.
$$
The only possible $U\to M$ pairs are the reversals of these or $73\to16$.
* Each arrival of type 69 or 284 has at most one unit neighbor alternating 2.
* Every arrival is marked or has a marked endpoint within at most two outgoing seam steps, where the last endpoint need not be active. In particular the number of arrivals in any disk of radius $R$ is at most $126(2R+5)^2$.

The last assertion is a packing bound. It does not assume that the graph is finite or that walks go to infinity.

## 1. Paired sorting and the two equilateral apices

Use the [standalone replay](verify-98047-arrival-contacts.js). For each ordered pair of the seventeen rows require a robust cycle at $q$ through $I_p=1j$, using the union graph as an upper bound. In an $M$ role retain only words alternating that site's missing label. For each choice $h\in I_p$ do the one-end pruning in [succession, §2](98047-conditional-arrival.md), including its two inside/outside omissions, with the charged word families. Require an active target word still possible. In a $U$ role require a word failing to alternate the missing label. Keep the two choices of $h$ separate.

| type | surviving state, state, $h$ triples | removed by apices |
|---|---:|---:|
| $UU$ | 168 | 0 |
| $UM$ | 10 | 1 |
| $MU$ | 9 | 1 |
| $MM$ | 104 | 0 |

The two extra mixed-status cases are $9\leftrightarrow73$. In fact, on any such arrow (even with both sites plain) the two actual simultaneous words must agree on **whether** they alternate their respective missing labels. Indeed, at any simultaneous pair failing this agreement, the replay checks that some pair of slots at the same absolute bearing has lists $23,45$ in either order. Take the two equilateral apices $r_\pm$ on $pq$. For either apex, a simultaneous chart at the same bearing has a list disjoint from both $23,45$, by unit translation. A list containing 6 is ruled out as well by the translated guard veto against $45$. These conditions are applied on open pieces, avoiding the finitely many nontransverse bearings. The apex slot is therefore genuinely 1. Consequently **neither** apex supports 1, since it has a genuine unit neighbor in 1.

Yet at sufficiently small exterior offsets from this seam end, use the convention $w_0,v_0$ from $p\to q,q\to p$, respectively. The local lists fit the two opposite states and $w_0\ne I_p$ (the disjoint full seams of this fixed pair are finite, by [core-cycle local finiteness](98047-core-cycles-locally-finite.md)). In every compatible fitted exterior pair satisfying the outside omission, one of $w_1,w_5,v_1,v_5$ contains 1. Taking a limit puts at least one of the two fixed apices in $F_1$, impossible. This proves agreement. Mixed status would give a failure of agreement on a simultaneous open chart by the definition of $U$. Removing these cases gives exactly the index alternatives of the theorem as necessary conditions.

For the assertion about types 69 and 284, every word has at least one slot carrying 2, even if not alternating 2. Every unit neighbor alternating 2 must have its absolute-bearing 2 bit absent at that index, by unit translation. Hence any two such neighbors agree in phase on simultaneous generic charts: that one index determines the whole parity. They are at least two apart by the [same-phase diameter gap](same-phase-alternator-diameter.md). Equality makes the midpoint a point of $F_2$ by the same lemma, but the midpoint would be the arrival itself, missing 2. This is impossible.

## 2. Plain-to-plain arcs return in one hue

Take $p\to q$ with both plain. At least one whole sufficiently short side of the reciprocal circle about $q$ starting at $p$ omits $b_q$. Indeed $b_p\ne b_q$, hence $p$ supports $b_q$, and its secants in that hue are confined to a strict half-plane. Approach on both sides would give opposite limiting secants. For the same reason at $q$, every sufficiently near exterior point on the circle about $p$ omits both labels of $I_p$, since they are present on the incoming seam.

In the retained families use all compatible fitting pairs subject to:
$$
\begin{array}{ll}
 w_0=I_p,\ h\notin v_0 &\text{inside},\\
 w_0\cap I_p=\varnothing,\quad I_p\setminus\{h\}\text{ absent from }v_0 &\text{outside},
\end{array}
\qquad b_q\notin v_0 .
$$
The chosen side supplies such pairs on dense charts, with one fixed $h$ from the center cones. The replay checks, at each retained state triple, that the intersection of **all** such $v_0$ with $I_p$ contains some common label when the list of possibilities is nonempty. Moreover if $1\in v_0$, then $v_0=I_q$.

Consequently there is a one-sided arc on the unit circle about $q$ starting at $p$, in a fixed hue $1$ or $j$, by closedness. Call it a return. If the hue is 1, the arc is in a reverse seam by the exact slot assertion, and $p$ is an endpoint by its strict half-plane property.

## 3. If every end is plain

Suppose $p$ is plain and **all** of its outgoing ends are plain. They are active by the inactive-end result. The two active slots on a plain chart lie on distinct full seams. Since all seams use $I_p$, distinct seams are disjoint components. Thus there are at least four different ends.

For each end choose one return as in §2. We recall the relevant geometry from [the earlier packing argument, §§4–5](81919-one-step-alternator-packing.md). Translate $p$ to zero; write the ends as unit vectors $e_i$. A return from $e_i$ has the form $e_i-R_{\beta_i s}e_i$, $\beta_i=\pm1$, for small $s\ge0$, with $R$ rotation. Its unit tangent at zero is $d_i=-\beta_i J_0e_i$, with $J_0$ positive quarter-turn.

There are at most two returns in each fixed hue $c$. Each belongs to the connected $F_c$ component through zero. Distances to this component from each end returning in $c$ have a weak sign $\sigma_i$ relative to one, by nonstraddling. For nonparallel $e_i,e_l$, differentiation along the first return gives $\sigma_l\beta_i\det(e_i,e_l)>0$. Thus $\sigma_l\beta_l=-\sigma_i\beta_i$ by exchange. For antipodes both signs are positive since the squared distance from either end to the other return is $5-4\cos s>1$ for small positive $s$; the $\beta_i$'s are opposite by the prohibition of opposite secants. So these products are pairwise opposite. This proves the bound. Hence there are exactly two returns of each hue, four ends, and two full seams.

Let $a_i=\pm1$ denote the inward angular sense from $e_i$ into its outgoing seam. Correct $d_i$ to $D_i=d_i$ for a return in 1, $D_i=-d_i$ for one in $j$, and write $D_i=-\eta_iJ_0e_i$. All corrected vectors have projections with the same strict sign against any interior exact direction of either seam, by the opposite center cones. Near $e_l$ on the seam the sign of the projection of $D_l$ is $-\eta_l a_l$. For nonparallel $e_i,e_l$, taking limits along exact pieces gives
$$
                        \eta_l a_l\,\eta_i\det(e_i,e_l)>0 .
$$
Exchange the indices to obtain $a_i=-a_l$. Thus both left ends are antipodal and both right ends are antipodal. The two seams, each shorter than $60^\circ$, are antipodal copies.

## 4. The sole escape and packing

Take one of the two ends returning in 1. In the local pairs of §2 on that returning side one has $v_0=I_q$. On the inside one would have $w_0=w_3=I_p$, inconsistent with the 1 in $v_0$ by translation. On the exterior, no slot of $w$ can be $I_p$ at sufficiently near offsets: the only two full seams are antipodal copies strictly shorter than $60^\circ$, so the near-exterior bearing and every multiple of $60^\circ$ added to it miss both. The replay checks that the only index pair permitting either of these returning alternatives is
$$
                                  12\longrightarrow36 .
$$
Thus if $p$ is plain with every end plain, it has index 12 and a plain child of index 36. That child cannot in turn have every end plain, by the same result. This gives the two-step assertion.

For a fixed marked site and a fixed incoming pair $1j$, the full common component containing it is unique; if it is a nondegenerate circular seam, its center is unique as well. Thus at most four origins are possible, one per non-6 companion. Every arrival in the radius-$R$ disk is accounted for by a marked site within the radius-$(R+2)$ disk and at most two reversed steps, giving at most $1+4+16$ preimages per marked site. For each of six hues its alternating sites are 1-separated by the [one-hue gap](one-alternating-hue-unit-gap.md). Packing open half-unit disks separately for each hue gives the asserted estimate.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
