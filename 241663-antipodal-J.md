# Opposite J slots are impossible on an unmarked windmill chart

Use the [thin-node theorem](241663-thin-nodes.md) and its notation. In a word write $I=1j$, $J$ for a slot containing both $a,c$, and $B$ for a slot containing the missing non-6 label $b$, allowing additional labels as before. Here $J$ may include 6. These letters are disjoint classes: $a,c,b$ cannot lie in a single generic slot. The exceptional word $(1b,j6)^3$ is treated separately.

**Proposition.** At a plain site each word failing to mark $b$ has the shape
$$
                         J\,I\,J\,B\,I\,B                           \tag{C}
$$
up to rotation or reflection. In particular the two active slots on such a word are antipodal. No local finiteness of all outgoing ends is assumed.

## 1. The three forms and the forced ends

A failing word uses each letter twice, with equal letters nonadjacent. If all three pairs are antipodal this is
$$
                         I\,J\,B\,I\,J\,B.                          \tag{B}
$$
Otherwise some two equal letters are two positions apart. The letter between them cannot be used again immediately outside either end, so it is repeated opposite, leaving the remaining two positions for the third letter. If the repeated antipodal letter is $B$, both $J$'s are opposite $I$'s, impossible since one $J$ is exact and an exact $J$ cannot be opposite a slot carrying 1 by [the cone comparison](241663-hub-activation.md). The remaining possibilities are (C) and
$$
                         I\,J\,I\,B\,J\,B.                          \tag{A}
$$

Assume (A) or (B) at a plain site $p$; fix an open chart of that form. Both $a,c$ occur in antipodal positions. No unit neighbor can mark either: on simultaneous charts at the same **absolute** bearings the two slots at any index are disjoint, by transverse nonstraddling off the parallel bearings. A mark occupies one position of each antipodal pair.

Take any end $q$ of any outgoing hub seam from $p$. It cannot be heavy relative to $1j$, since two leaves among $a,c,b$ would include $a$ or $c$. Nor can it be a bare square. Indeed the square has two complementarily alternating repaired hues among $a,c,b$, by [the square strip](241663-square-strip.md), with at most one defective slot on any given chart, flanked by two slots carrying 1. If the repaired hues are $a,c$, both $J$'s require a defect. Otherwise they are $b$ and one of $a,c$. In (B) each of these hues occurs at antipodes, requiring two different defects. In (A) index from 0 as displayed. The repaired $b$ must occupy the even positions, since it cannot be defective at both 3 and 5. Hence index 1 must be defective for the other hue, impossible since the $I$ slots at 0 and 2 exclude 1 at $q$.

Thus $q$ is thin and its missing label $b'\ne b$ by the thin-node theorem. In fact $b'\in\{a,c\}$, since $q$ supports $1,j$. Therefore it too is plain; on the simultaneous chart its word must fail to mark $b'$, since $b'$ is present at both antipodal $J$ slots of $p$.

Write $I'=1k$ and $J'=jd$ for the two pairs at $q$; $\{k,d\}=\{b,\ell\}$ with $\ell$ the member of $\{a,c\}$ other than $b'$. At the two $I$ positions $q$ must use its $B'$ slots, as $I$ meets both $I',J'$. At both $J$ positions it therefore uses the pair **containing $b$**: the other pair meets $J$ in $\ell$. The last two positions use the other pair. In particular (B) at $p$ gives (B) at every $q$.

There is a further consequence even for limit points of ends. At both $J$ positions every end has $b$ on the entire fixed open chart by closedness, after comparing on its own dense generic subset. The same holds for every limit of ends. Thus **no two points of the closure of the ends are a unit apart**: their same-bearing open $b$ arcs would conflict by transverse nonstraddling.

## 2. Every end gives a return

Fix $q$ and put $p=0,q=e(0)$ with $e(t)=(\cos t,\sin t)$; angles are in degrees unless differentiating. Reflect so that the incoming seam occupies the positive side from 0. For small positive and negative offsets $t$, let $W_i$ be the slots at $p$ in direction $e(t+60i)$, and $V_i$ those at $q$ in direction $-e(t+60i)$. Thus $W_i,V_{i+3}$ are disjoint on simultaneous generic charts, subscripts modulo six. By the strict half-planes at $q$, $W_0$ misses **both** $1,j$ on all sufficiently small exterior offsets, since both occur on the interior side. By the strict half-plane at $p$ for $b'$, some one side of $q-e(t)$ misses $b'$ for all sufficiently small offsets.

On each side a fixed one of $1,j$ is absent at $q-e(t)$ for all sufficiently small offsets. Indeed its limiting direction at $p$ is one of the opposite tangents $\pm e(90)$, with strict projection on an exact interior radius of this seam, while the $1,j$ secants project strictly oppositely by the center cones. Use the side missing $b'$. There $V_0$ generically contains $I'$ or $J'$, except possibly if the word is exceptional and $V_0=k6$.

Suppose that exception occurs arbitrarily close. Then $k$ is supported at $p$, so $k=\ell$. All odd $V$'s are $1b'$, all even $V$'s are $k6$. Since $W_0$ misses 1 these offsets are on the exterior, so $W_0$ misses $j$ as well. In particular $W$ is not exceptional. Each even $W$ avoids $1,b'$, hence is $B$; each odd $W$ avoids $k$ and cannot be $B$, hence is $I$. This yields $I$ slots approaching $60^\circ$ from the exterior. There must be an end or a limit of ends at $e(60)$: every such slot belongs to a full seam, and on the opposite side arbitrarily near $60^\circ$ no such seam can occur by adjacent disjointness against the open incoming seam at 0. Equivalently take the endpoint of each of these seams towards $60^\circ$; it cannot pass that angle since interior exact pieces are dense. This contradicts the end-closure conclusion of §1, using $q=e(0)$.

Thus throughout one short one-sided open arc $q-e(t)$ a fixed hue $1$ or $j$ occurs, by closedness and the fixed omission. Call this a return. If the returned hue is 1, the corresponding generic $V_0$ slots are $I'$; by the strict half-plane for 1 at $p$, this is a reverse seam ending at $p$.

## 3. The antipodal-seam calculation and the contradiction

Apply the [return calculation, §3](98047-arrival-contacts.md). To recall it, let $e_i$ denote the unit vectors to the ends, $a_i=\pm1$ the inward angular senses, and $-\beta_i R e_i$ the return tangents at zero, with $R$ positive quarter-turn. Within each returned hue there are at most two ends: nonstraddling gives a sign $\sigma_i$ for distances minus one to that hue's component at zero, and $\sigma_i\beta_i$ are pairwise opposite by differentiating the cross distances for nonparallel ends. For antipodes the signs are both positive by the circle formula, and the $\beta_i$'s opposite by the strict half-plane. There are at least four ends, so exactly two returns of each hue and two full seams. Correct the tangents by reversing the $j$ ones, writing the corrected vectors as $-\eta_i R e_i$. They project with the same strict sign on any fixed interior exact direction of a seam. For nonparallel ends $i,l$, comparison near $e_l$ gives $\eta_l a_l\eta_i\det(e_i,e_l)>0$. By exchange $a_i=-a_l$. The two left ends are antipodal, as are the two right ends; since the seams are shorter than $60^\circ$, they are antipodal copies.

This already excludes (A), whose two $I$ slots are $120^\circ$ apart. In (B) each end $q$ has (B) as well by §1, hence has the same two-antipodal-seams conclusion. Take an end returning in 1. At its reverse seam $I'=1k$ we have $k\in\{a,c\}$, since $p$ supports $k$ and $k\ne j$. Its return cannot be on the interior side, since then $W_3=I$ on dense generic offsets, conflicting with $V_0=I'$. For sufficiently small exterior offsets no $W$ slot can be $I$: there are just the two antipodal seams of length strictly below $60^\circ$. Therefore $W$ alternates $B$ with slots containing $J$, or is exceptional. But $V_0=V_3=I'$ on dense return offsets. In the first case one of $W_0,W_3$ carries $k$, in the second case one carries 1. Both contradict disjointness. This excludes (B), proving the proposition.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
