# In 245758, a cycle site supports at most four hues

Use the dense-open representative of [the local reduction](245758-local.md), with forbidden unit equilateral palettes $123,246,356,456$. Keep its edge order, hue bits and notation. By [the six-support exclusion](245758-no-six.md), a site supporting at least five hues now supports exactly five. We show that such a site cannot have a robust cycle. This is a restriction on cycle sites, **not** on arbitrary tree sites, nor by itself an exclusion of the list. The [standalone verifier](verify-245758-no-five-cycle.js) includes the local replay.

Write $S_p,G_p,A_p,M_p,R_p$ for the supports, robust graph, guaranteed alternating labels (marks), labels occurring somewhere in **each** retained angular word, and forced witnesses in the local test. In the code the corresponding fields are $S,g,A,\mathrm{must},R$, and $Q$ on a state is its set of edges lying on simple cycles. A slot **fits** a site if its labels are supported there and, for a pair, the edge is in the robust graph there. All angles are modulo $2\pi$, indices modulo six, $\kappa=\pi/3$, $u_t=(\cos t,\sin t)$.

## 1. A one-sided spoke obstruction

Let $F$ be one closed hue; distances from a point of $F$ to a connected subset of $F$ cannot strictly straddle one by genuine approximation. Suppose $p=0\in F$, and both $q=u_0,r=u_{2\kappa}$ alternate this hue on their unit circles. Each has a locally constant bit on dense open angular charts, flipping under $\kappa$, with ones placing the corresponding point in $F$. Then **no one-sided open $F$-arc of the unit circle at $p$ can start or end at any $u_{i\kappa}$**.

Indeed if there is such an arc, the flags of $q,r$ in the directions toward $p$ plus offset $t$ must be equal and constant, say $b$, on simultaneous generic offsets sufficiently close to zero on that side. At the absolute bearing of the given arc the flags must both be zero, since equal-bearing arcs on unit-separated centers conflict transversely except at parallel bearings. Shifting back to the reciprocal bearings takes the same parity of shifts.

Reflection exchanging $q,r$ and reversing angle signs reduces to positive-side $b=1$ or negative-side $b=0$. Consider
$$
       x(t)=q-u_t,\quad t>0;\qquad y(s)=r-u_{\pi+s},\quad s<0 .
$$
For sufficiently small parameters, $x(0)=p,\ y(0)=u_\kappa,\ |y(s)|<1$, and
$$
    |x(t)-u_\kappa|^2-1=1-\cos t+\sqrt3\sin t>0 .
$$
A one at $q$ places $x(t)$ in $F$, and a zero at $r$ places $y(s)$ in $F$ by shifting $\kappa$.

In the first case a full one-sided $x$-arc belongs to $F$ by closure. Negative-side zeros at $r$ occur arbitrarily close to zero: otherwise $F$ has a through-arc at $p$ on the circle centered at $r$, contradictory to a nonparallel unit witness from the given arc by nonstraddling. Thus $y(s)\in F$ can be chosen arbitrarily near $u_\kappa$; its distances to $p$ and a fixed small positive point of the $x$-arc straddle one. In the second case the full one-sided $y$-arc belongs to $F$. There must be arbitrarily close positive-side ones at $q$; otherwise shifting the through-interval of zeros gives a through-arc at an equilateral apex of $pq$, transverse to the unit circle at $p$, contrary to $p\in F$. Now $x(t)\in F$ for arbitrarily small $t>0$, and its distances to $u_\kappa$ and a fixed small negative point of the $y$-arc straddle one. This proves the obstruction.

## 2. The common switch tests

Among the 453 cyclic graphs in the local reduction, 213 have five supported hues. Write $a$ for the absent label. In 211 graphs it is a guaranteed mark. In these cases a generic slot is either an active pair (both labels supported at $p$) or contains $a$, so the two kinds alternate.

By [the two-sided literal endpoint theorem](two-sided-literal-endpoints.md) and local cycle finiteness, there are only finitely many full active seams on the circle at $p$, as in [the six-support proof, §1](245758-no-six.md). In particular on either small side of any breakpoint the active positions and their pairs are fixed at generic angles. **Inactive** slots need not be fixed. The $a$-bit must toggle somewhere as it flips under $\kappa$. It toggles at all six positions
$$
                      q_i=p+u_{\theta+i\kappa}.
$$
Choose a sequence of small negative offsets and one of positive offsets, generic simultaneously at $p$ and all six $q_i$, avoiding parallels in the equal-bearing comparisons. Pass to subsequences so all words on each side of the switch are fixed. Let $w,v$ be the words at $p$, respectively before and after. Choose the starting position so $w$ is active on even positions and $v$ on odd positions. Put
$$
         B=w_0\cup w_2\cup w_4\cup v_1\cup v_3\cup v_5 .
$$
Each hue in $B$ has a full one-sided arc at one of these spokes, not just subsequential occurrences.

For $q=q_i$ use the following tests.

1. The active pair $I$ among $w_i,v_i$ is a seam ending at $q$, hence an edge on a simple cycle of $G_q$; the other slot $J$ fits $q$ by closedness, including closedness of robust edges. In particular every $q_i$ supports $a$. Every $q_i$ has all six unit witnesses: $p$ supports the other five and a neighboring $q_{i+1}$ supports $a$. Start with all cyclic graphs of at most five supported hues. Delete words with a singleton tangent set, reapply the local family tests, and recompute marks and avoided edges. All robust edges at either of $p,q$ must be avoided by the other's angular family by [the local reduction, §3](245758-local.md).
2. A shared mark at two unit neighbors is supported at both or neither by [reciprocal switches](reciprocal-switch-single-hue.md). Thus $A_q$ cannot contain $a$, and every other mark shared with $p$ is supported at $q$.
3. At $q_i$, index a response word $Y_i$ starting in the direction to $p$ plus the common offset, with increasing indices counterclockwise. On the side with $w$, require
$$
              w_{i+k}\cap Y_{i,k+3}=\varnothing
             \quad\text{for all }k,\qquad Y_{i,0}\text{ fits }p .
$$
Use the analogous requirement with $v$. These follow by equal absolute bearings and closedness. The two responses $Y_i^-,Y_i^+$ must also satisfy
$$
                      Y^-_{i,0}\cap Y^+_{i,0}\cap B=\varnothing .
$$
Otherwise the same hue in $B$ has two opposite limiting secants at $p$ from $q_i-u_{\theta+i\kappa+t}$ on opposite sides of zero. Its active slot gives a strict sign on all limiting secants by [arc isolation, §2](98047-double-arc-center-isolation.md)).
4. On **each** side, consecutive responses $Y_i,Y_{i+1}$ satisfy
$$
 Y_{i,5}\text{ fits }q_{i+1},\quad Y_{i+1,1}\text{ fits }q_i,\quad
                 Y_{i,k}\cap Y_{i+1,k-1}=\varnothing\quad\text{for all }k .
$$
Indeed the two indicated bearings tend to the two directions of the mutual chord; the last comparison is again at equal absolute bearings.

Use also these comparisons of terminal marks.

* Three sites of one parity cannot share a mark by the [equilateral alternator gap](equilateral-alternator-gap.md), since their common side length is $\sqrt3$.
* Two sites of one parity cannot share a mark from $B\cup M_p$. For $B$ this is §1. For $h\in M_p$, at every simultaneous generic chart some position around $p$ contains $h$. At that absolute bearing the two sites' flags must both vanish by transverse unit contact with the arc at $p$. Their alternation then makes the two flags identical at every generic bearing, contradicting the [same-phase diameter gap](same-phase-alternator-diameter.md).
* At consecutive sites any common mark has the same support status, and if absent cannot belong to $R_p$, by the reciprocal-switch result at the common apex $p$. A common mark also cannot occur in $w,v$ or $M_p$: the two sites' absolute-bearing flags are opposite at simultaneous generic bearings by their unit separation. Thus no open arc of the hue can occur around $p$.

## 3. The finite reduction for marked missing labels

Every deletion below is necessary for a putative configuration. When removing a graph as a possible terminal, the reason is that it has already failed as a **source** of its own mandatory toggle, not that all its generic words must occur near a switch.

First test each word on just one side, rotated to put its active positions at $0,2,4$. At these three positions require possible terminal graphs and one-sided responses by tests 1–3 (omitting the as yet unknown $J$ and the opposite response), and the parity comparisons with just that side's active hues and $M_p$. Keep the two unmarked-missing exceptional graphs provisionally available as terminals. Remove a marked-missing graph if it has no possible side word, and repeat to stability. This leaves 123 such graphs. By the list symmetry exchanging $2,3$ and $4,5$ simultaneously, it now suffices to pair words at sources missing $1,2,4,6$.

Use a single rotational representative for the first side starting with an active position, and all distinct odd rotations of the second side normalized in the same manner. For each pair first apply tests 1–3, weakening the last intersection test to reject when a hue in $B$ is forced at the reciprocal slot in all responses on each side. Combine the surviving choices around the ring using all mark comparisons. For this coarse combination only the terminal supports and marks matter. Remove failed graphs from the terminal pool, including symmetry mates, and repeat the pair test once. The last test restores the full response lists, including test 4. At each site repeatedly remove responses with no compatible opposite-side response or no compatible response at either neighbor on the same side, requiring the corresponding neighbor's marks to be compatible too. Remove a graph option if either of its response lists empties, or the parity comparisons with that option admit no choice at the other two sites. These are relaxations of simultaneous realization; an actual ring survives every deletion.

The counts below refer to sources and ordered pairs of angular words, **not** choices of terminal graphs:
$$
\begin{array}{c|rr|rrrr|rr}
a &\text{graphs}&\text{side words}&
  \text{empty site}&\text{forced parity mark}&\text{other mark failure}&\text{pass}&
 \text{pass again}&\text{final}\\\hline
1&18&196&6044&554&1906&28&28&0\\
2&14&148&956&1680&1457&165&165&0\\
4&25&309&4257&2343&6950&145&52&0\\
6&27&164&894&1198&792&314&106&0
\end{array}
$$
Thus no graph with the absent label marked remains.

## 4. The two exceptional graphs

The edge masks $369,466$ are interchanged by the same symmetry. Take $466$, with supports $12356$, edges $13,23,26,35,36$, and mark $1$. The local replay gives two forms, up to rotation:

* exceptional: $(14,56)^3$;
* ordinary: $12$ or $15$ on one parity, $4,45,46$ or $56$ on the other, with at most one occurrence of $56$.

Here the $1$-bit is determined by the active pairs and their positions. In the exceptional form only $56$ is active; in the ordinary form the $12,15$ positions are active. Thus the bit is still piecewise fixed with finitely many switches and must toggle on a six-spoke ring.

If an exceptional form occurs on a side of that toggle, follow its three $56$-positions. At each the $56$-seam ends and all six witnesses are available since $p$ supplies five and the neighboring $14$-positions supply the missing $4$. Only the two exceptional masks and graphs of at most four labels can still be used as cycle terminals. With the witness and mutual graph tests of §2, no possible $56$-terminal has edge $14$, ruling out an exceptional form on both sides. If the other side is ordinary then a $12$- or $15$-seam ends at each of these three points as well, since the $1$-bit flips. Only terminal mask $2121$ can have both required cycle edges, and it has marks $3,4$, contradicting the parity triple test.

With both forms ordinary take the $12,15$ positions to be even before, odd after. At each site the incident pair of this type is a literal terminal edge. The other slot fits that site and if it is $56$ it too is a terminal edge. Every site has all six unit witnesses: the two neighboring positions on the side where those positions do not contain $1$ cannot both be $56$, hence at least one supplies $4$. Apply the full tests of §2 with $B$ formed just from the designated $12,15$ slots. Do not require the absent hue $4$ to be marked at $p$ or supported at each terminal. The replay checks 2,937 ordered switch pairs and leaves none. This proves the proposition.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
