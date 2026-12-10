# The degenerate phases of three horizontal Kagome stocks also exclude six

Research note developed with GPT-6.2 Astra Ultra; independently rechecked, not peer reviewed.

Together with the [strict-phase proof](three-horizontal-kagome-selectors.md), this note and its companion show that **no three horizontally translated copies of the maximal four-hue Kagome hex stock admit a proper ordinary selector with at most six total names**, even with arbitrary pointwise choices. Each of the three stocks is individually proper and monochromatic on each open hexagon before selection. This addendum treats exactly the case of a maximum phase gap $1/2$, with distinct or coincident phases. A larger phase gap leaves an open double/triple hole near every horizontal row seam, because the horizontal half-width tends to $1/4$. All arguments are on strict points and do not prescribe tile-boundary ownership.

Set $s=\sqrt3/2$. The row at height $js$ has relative ordinate $y\in(-s/2,s/2)$, horizontal row phase $j/2$, and hex half-width
$$
                        b(y)=1/2-|y|/\sqrt3 .
$$
Each stock's four names are a permutation of the $(i\bmod2,j\bmod2)$ classes of its centers, as proved in the strict-phase note. Three phases are modulo horizontal geometric period 1; integer shifts may permute hue parities and do not restrict their assignments.

## 1. Distinct half-gap phases: the actual forced geometry

Put the two half-period stocks at phases $A=0,B=1/2$, and the middle redundant stock at phase $C=\tau\in(0,1/2)$. One may translate or reflect horizontally to attain these conventions. The two main stocks already cover the strict rows. Their singleton sites that exclude $C$ are still nonempty near both row seams. For this pair the little singleton calculation of the essential-phase note applies unchanged: each of the two widths is positive because the opposite gap for each is $\tau$ or $1/2-\tau<1/2$. Their effective center difference is $3/4$ modulo 1. Same-row hue sharing permits only the nearer lift of magnitude $1/4$, so horizontal index parities must be opposite. Opposite-row sharing is forbidden since one of the other two gaps is $\le1/4<3/2-2/\sqrt3$. These are exactly the prior two-layer-pair near/far comparisons performed in their actual three-layer singleton wedges; no singleton of $C$ is used.

There are $r=2,3,$ or 4 common hue names between $A,B$, since their palette sizes are four and at most six total names are allowed. Suppress the common horizontal row shift $j/2$. In the open $C$-hole between centers $i-1+\tau,i+\tau$, the horizontal interval is
$$
                      (i-1+\tau+b,\ i+\tau-b),
$$
and it sees only $A_i$ and $B_{i-1}$, since their respective centers are the ones between the two consecutive $C$ centers. Any other center lies beyond one of those endpoints and cannot reach a point of the gap. If one of their two names is common to $A,B$, then both offers (where geometrically present) are exactly that same name by the same-row/nearest-lift constraint. Call this a **coalesced hole**. If the names differ, call it **unshared**; both names are then outside the other base stock, not just different on this particular slot. Common hue names in the two stocks never occur in opposite rows, so $r_j$, the number of coalesced hole parities in row $j$, is 0, 1, or 2, depends only on the row parity, and $r_{\rm even}+r_{\rm odd}=r$.

The $C$-hole center is at $i+\tau-1/2$, and as we approach either row seam its full horizontal relative interval tends to $(-1/4,1/4)$. In an unshared hole the sole $A$-offer region at any height with $2b<1/2+\tau$ has interval
$$
                       (i-1/2+b,\ i+\tau-b).
$$
This follows by taking the part of the hole strictly to the right of the $B_{i-1}$ hex. It is a connected wedge for each sign of $y$, extending from threshold $|y|=s(1/2-\tau)$ to the seam; at the threshold it tends to the single abscissa $1/4-\tau/2$ relative to the hole center. At the seam it tends to the right strip $(1/4-\tau,1/4)$. Similarly the sole $B$-offer region at $2b<1-\tau$ is
$$
                       (i-1+\tau+b,\ i-b).
$$
It is a connected wedge for each sign of $y$, from threshold $|y|=s\tau$ up to the seam, with limiting relative abscissa $-\tau/2$ at the threshold and left strip $(-1/4,1/4-\tau)$ at the seam. These single-offer sets really are strict and all their labels are forced, independent of how any two-list points are selected.

## 2. Local lock and blocked C hues when a row has coalescence

Consider the $C_i$ hex centered at $i+\tau$ in the same row. Use center-relative $x$ and define its left and right open limiting seam strips
$$
                       J_L=(-1/4,1/4-\tau),\qquad J_R=(1/4-\tau,1/4).
$$
A compact subinterval of $J_L$ has, near either seam from the interior, offers only from $C_i$ and $A_i$. A compact subinterval of $J_R$ there has only $C_i,B_i$. This is immediate at $b=1/4$ from the consecutive $A,B$ seam interval endpoints and persists strictly for $y$ sufficiently close to that seam. If hole $i$ at the left is coalesced, $J_L$ there is forced to the $C_i$ hue: a point with such $x$ has a unit neighbor of $A_i$'s hue in the **opposite** half-wedge of hole $i$, whose limiting horizontal extremes relative to $C_i$ are $-3/4,-1/4$. At the limiting seam pose their horizontal distances straddle $1/2$ strictly and the vertical gap is $s$, so the unit distance is straddled. Take strict points in that same connected wedge and use continuity. Analogously, if hole $i+1$ at the right is coalesced, $J_R$ is forced to the $C_i$ hue near each seam. Its opposite wedge extremes are $1/4,3/4$. All threshold comparisons are uniform on any chosen compact subinterval of the relevant open strip.

In every row with $r_j\ge1$, each $C_i$ thus has at least one forced strip near **both** of its seams. It cannot use a common $A,B$ hue of its own row: its coalesced hole parity is present on one side of $C_i$; the corresponding forced strip was obtained precisely by excluding that common hue. It also cannot use a common $A,B$ hue of the *opposite* row. To see this, the adjacent opposite-parity rows above and below have relative row phases $\pm1/2$, whereas the $C$-hole center carries shift $-1/2$ from a $C$ hex center. Thus for one of the two adjacent rows, a coalesced hole of the given hue is horizontally aligned with this $C_i$ center; the other row has a displacement of 1 modulo its horizontal period 2. Take the target $C_i$ point in its forced strip on the seam **away from** the aligned row. In the aligned hole's half-wedge facing the current row, distance to a point near the facing seam and at an aligned horizontal coordinate is $<1$ (vertical limit $s$, horizontal difference $<1/2$). The distance to a point near the same wedge's tip on its row-center line is $>1$ (vertical limit $3s/2>1$). Both can be chosen strict in that same connected wedge. This blocks the proposed common hue exactly where required.

If $r\ge3$, both row parities have at least one coalesced hole, so no $C$-palette name can be common to $A,B$. There are $8-2r$ names from $A,B$ not common to both, and at most $6-(8-r)=r-2$ genuinely new names. This supplies only $6-r<4$ eligible names for $C$, impossible.

## 3. Two common names: exact unshared-hue comparisons

When a row has exactly one coalesced hole parity, say $\pi$, a $C_i$ hex with $i\equiv\pi$ has its left strip $J_L$ forced near both seams; a $C_i$ hex of the other parity has its right strip $J_R$ forced. The following comparisons also apply when both strips are forced.

**Unshared hue of the same row.** An unshared $A$ name cannot be used in a right-forced $C_i$ if its left hole is unshared: the $A$-only portion of that left hole at the opposite seam has limiting center-relative interval $(-1/4-\tau,-1/4)$. For every $x\in J_R$, the horizontal distances from its endpoints land on opposite sides of $1/2$. Similarly an unshared $B$ name cannot be used in a left-forced $C_i$ if its right hole is unshared: its $B$-only interval at the opposite seam is $(1/4,3/4-\tau)$, again straddling $1/2$ in horizontal distance for $x\in J_L$. In each one-coalesced row, there is exactly one unshared $A$ name and one unshared $B$ name, so in that row $C$ can use its own-row $A$ unshared name only in the left-forced parity, and its own-row $B$ unshared name only in the right-forced parity. Use the strict opposite-half connected wedges of §1 to turn the limiting signs into unit edges.

**Unshared hue of the opposite row.** As with a coalesced hole, one of the two adjacent opposite rows has an aligned unshared hole of the given name. Work near the $C_i$ seam away from that row, and in the aligned hole's half-wedge facing this row. The near distance is $<1$ at that half-wedge's facing seam for any target in $J_L$ or $J_R$, since the limiting vertical gap is $s$ and both horizontal coordinates are strictly between $-1/4,1/4$ relative to the common center. For an opposite-row $A$-only name, the far distance is automatic for $\tau>2/\sqrt3-1$, because the threshold vertex of its actual singleton wedge has vertical gap $s(1+\tau)>1$. Likewise an opposite-row $B$-only name is automatically blocked when $\tau<3/2-2/\sqrt3$, using its threshold vertical gap $s(3/2-\tau)>1$.

There is also a blocked-side assertion with no restriction on $\tau$: opposite-row $A$-only is always blocked in $J_L$ where this strip is forced, by taking the target near the left limit $x=-1/4$. The threshold of the aligned forced $A$ wedge has relative $x=1/4-\tau/2$, hence at the limiting pose the squared far distance is
$$
      (1/2-\tau/2)^2+s^2(1+\tau)^2=1+\tau+\tau^2>1 .
$$
Choose the near site at the facing seam strictly inside the relevant interval before letting the target approach the endpoint, so horizontal difference remains $<1/2$. Both near and far witnesses are from the same connected $A$-only half-wedge. For $B$-only, opposite-row $B$ is always blocked in the right strip $J_R$, by the reflected calculation with $u=1/2-\tau>0$ in place of $\tau$: take target $x\to1/4$, threshold $x=-\tau/2$, and squared far distance $1+u+u^2>1$. These are strict inequalities after choosing actual nearby points.

Now let $r=2$; no fresh name is available.

* If one row has two coalesced parities and the other none, the first row has both forced $C$ strips. It cannot use either common same-row hue by §2, and all other names are opposite-row unshared names. Both kinds are forbidden by their respective blocked-side tests. This already leaves no $C$ hue in that row.
* If each row has one coalesced parity, no common hue is eligible for $C$ by §2. Thus $C$ uses exactly all four unshared names of $A,B$. If all are used on their original row parities, then those two parities have disjoint total triples, contrary to the ordinary alternating-width-$s$ strips theorem. If any name crosses rows, the number of crossings each way is equal because $C$ uses two names in each row. In the middle interval $2/\sqrt3-1<\tau<3/2-2/\sqrt3$ both kinds of cross reuse are automatically blocked. Below or at the lower endpoint only cross-$A$ could survive, and above or at the upper endpoint only cross-$B$ could survive. Consider the former: each $C$ row must use its own $B$-unshared hue and the other row's $A$-unshared hue. The same-row test requires the $B$ name to occupy the right-forced parity; the cross-$A$ side test also requires the right-forced parity. They cannot share a parity slot. The upper case is reflected, with both names requiring the left-forced parity. Endpoints are covered by allowing the potentially surviving candidate and using the same strict side test.

This completes the three-distinct-phase half-gap case.

## 4. Coincident geometric phases

Suppose two stocks have phase 0 (call them $A,C$) and the other has phase $1/2$ (call it $B$); these are the only covering coincident poses up to translation and phase reindexing. Then every strict open singleton wedge of $B$ outside the common geometry is forced to its $B$ hue. Its center is the relevant $B$ center, with horizontal half-width $|y|/\sqrt3$ at relative row ordinate $0<|y|<s/2$. Conversely, for the point exactly on the center line $x=i+j/2$ of a duplicated $A,C$ hex, every relative height $0<|y|<s/2$ is in a strict $B$ hole, and its options are those two coincident-chart labels only. This provides a two-offer test for each of the four duplicate parity slots.

Any $B$ hue from the **same row** is blocked at that center line near both seams by its own $B$-singleton wedge in the opposite half of the same row. The nearest same-hue $B$ center differs horizontally by $1/2$ (either sign); the two limiting horizontal extremes relative to the duplicate center are at distances $1/4,3/4$ with vertical gap $s$, hence straddle 1 in the total distance. Use actual witnesses in the same connected half-wedge.

Any $B$ hue of the **opposite row** has a neighboring row above or below with an aligned $B$ center of that hue: the relative half-shift plus the row shift make horizontal parity align in exactly one of those two rows. This name is blocked near the duplicate seam away from that aligned row. Use its facing singleton half-wedge: vertical gap at the near seam limit is $s$, and at the aligned row center line (limit from within the same wedge) it is $3s/2>1$; both horizontal offsets can be zero. It is also blocked in a uniform open interval of small nonzero relative heights $y$ near the duplicate *row center*, exactly by a unit vertical step to the far singleton half of the aligned row. Its relative height there tends to $1-s\in(0,s/2)$ (with the appropriate sign) as $y\to0$, so the center-line target is a strict singleton.

It follows that every duplicate parity slot must offer at least one genuinely **private** hue not in the four-name $B$ palette. If both its options are $B$ hues, two same-row options are both excluded near either seam, a mixed pair is both excluded near the opposite option's bad seam, and two opposite options are both excluded near row-center heights. Each case produces a strict point on the duplicate center line in the $B$ hole with no label. At most two private hues are available, and each occurs at most once in each of $A,C$'s four parity slots, by intrinsic stock rigidity. The four duplicate slots therefore have exactly one private option each, with the other option a $B$ hue.

Take any two nearest duplicate lattice centers. If their private hue agrees, choose the same relative nonzero row height $y$ on the two center lines: if their $B$ options are both same-row, choose $y$ close to either seam; if one is opposite-row choose near its bad seam; if both are opposite-row choose $y$ close to the row center. In each case the just-proved strict locks force the private hue at both line points in their $B$ holes. Their offset from their respective lattice centers is identical, so they are exactly unit apart. Thus the private hues would give a proper two-coloring of the nearest triangular lattice, which has a unit triangle. Contradiction.

All degenerate horizontal cases are now closed. This makes no claim about three nonparallel layers, different vertical phases, edited hex cores, or extra hues.
