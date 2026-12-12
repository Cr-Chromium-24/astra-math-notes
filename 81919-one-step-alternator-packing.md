# Every through-1 cycle is within one seam step of an alternator in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Work in a purified dense-open $81919$ representative, without minima. Write $Z_1$ for the sites of a simple robust cycle through 1. Call a site **marked** if some hue alternates about it on dense open angular charts, and **plain** otherwise. A directed incidence $p\to q$ goes from the center of a [node](81919-recursive-successor.md) to either endpoint of its full common seam, not only to endpoints already known to be active.

**Theorem.** Every plain site in $Z_1$ has at least two distinct outgoing full seams. At least **one of its outgoing endpoints is marked**. In particular, for every closed radius-$R$ disk, uniformly over the samples,
$$
                          \#(Z_1\cap D)\le 30(2R+3)^2.
$$
There is no size condition on the components, not even nontriviality. The proof does not assume prior local finiteness. A walk may still cycle; the theorem does not exclude the palette profile.

## 1. An angular screen with mandatory witnesses

The [standalone replay](verify-81919-one-step-alternator-packing.js) uses all **unmerged** connected robust graphs $g$ on their actual supported sets $S$, with edges in $K_5+\{46,56\}$ and a simple cycle through 1. Fix a plain site in $Z_1$. It has a unit witness in $F_1$, for otherwise the [two-slot mark rule, §1](large-component-cycle-packing.md) would give an alternator.

Use the six-slot words of [the strict seam proof, §2](81919-strict-seam-length.md), with successive directions $60^\circ$ apart on the unit circle of the site. The exact lists on dense open simultaneous charts are singletons outside $S$, allowed robust pairs, or $456$. Each adjacent pair $X,Y$ is disjoint. For each $ij\in g$ some $x\in X,y\in Y$ must complete both $ixy,jxy$ legally. All non-6 rainbow faces are legal; a triple using 6 must have remaining pair in $12,13,23,14,15$. Neither $14$ nor $15$ may be adjacent to a list containing 6 by the [guard rule](81919-double-arc-terminals.md).

Write
$$
 D(X,Y)=\{c:\exists y\in Y\ \forall x\in X,\ cxy\text{ legal}\},
 \qquad
 T_m=S\cap\bigcap_{r=m,m+3}
   \bigl[D(w_r,w_{r-1})\cap D(w_r,w_{r+1})\bigr].
$$
All genuine hues on a sufficiently narrow bilateral tangent sector at axis $m$ belong to $T_m$. Require $T_m\ne\varnothing$. If it is a singleton, that hue has **no unit witness anywhere on this circle**, since the sectors give short through-lines and one can be chosen transverse to such a witness. Initially reject singletons in the word or equal to 1. Here and below this singleton test refers to $T_m$.

For a word $w$ put $H(w)=\bigcup_m w_m$ and $B(w)=\bigcap_m(w_m\cup w_{m+1})$. Our family $\mathcal W$ of remaining words must have empty intersection of the $B(w)$, by nonalternation and adjacent disjointness. Also reject exact $45$ slots at $S=1456$: the missing edge $45$ forced by that slot and the cycle through 1 give precisely the square ruled out in [the square-exit argument](81919-square-exit-impossible.md). This application needs only the unit witness in $F_1$, not a particular preceding seam: [the two-leaf proof, §4](81919-two-generation-descent.md) uses the square and the slot for its two genuine leaf sectors, with the 1-witness excluding $456$; the subsequent square-exit proof uses just these conclusions and that witness.

The additional test is
$$
 M=\{1\}\ \cup\!
       \bigcup_{h=1}^6\ \bigcap_{\substack{w\in\mathcal W\\h\notin B(w)}} H(w).
$$
Every hue in $M$ has a unit witness. Indeed, for each $h$ an actual chart must have a neighboring pair omitting $h$; otherwise $h$ alternates. Delete all words with singleton $T_m$ in $M$, again test nonalternation, and iterate to stability.

| test | graphs left |
|---|---:|
| initial supports and graphs | 2,353 |
| words with initial tests | 2,030 |
| no forced alternator | 33 |
| also exclude the square exit and recheck alternation | 32 |
| mandatory-witness fixed point | 28 |

At every surviving graph $M=12345$, and exactly four non-6 hues are supported; call the missing one $b$. There is a unique possible active pair $I=1j$ (an exact $1j$ slot with $j\in S$); write $J$ for the other two supported non-6 hues. Both $I,J$ are absent as robust edges at the center. The replay also checks the following for **every** word with $b\notin B(w)$, hence for at least one actual chart:

* It has exactly two slots $I$.
* Each adjacent pair omitting $b$ consists of $I$ and a list containing $J$, in either order. At the corresponding two tangent axes the allowed sets $T_m$ are exactly $J$ and $I$, respectively.

## 2. Four one-sided colors

For the chart just obtained, both opposite tangent sectors at $I$ are genuinely monochromatic, one in each hue of $J$. In detail, the tangent test and genuine density leave only $J$ throughout these open sectors. Shrink so that the edge $J$ is nowhere robust. The connected local robust graph at every point then permits only one hue there, constant on each connected sector. The two labels are different, since a through-line would contradict a unit witness in the slot containing $J$. Likewise the opposite sectors for that other slot are genuine in the two hues of $I$. In particular all four center components are nontrivial.

The slot containing $J$ in this adjacent pair is **exactly $J$**. The only issue is $J=45$ with a $456$ slot next to $I=1a,\ a\in\{2,3\}$. Translate the center to zero, and take the corresponding interior adjacent unit vectors $x,y$ in slots $I,456$, respectively. Choose genuine 6 points $y'\to y$ not on the unit circle. For each take a unit $x'\to x$ at unit distance from $y'$, possible by transversality, so $x'$ is still on the $I$ arc. Complete their equilateral triangle by $z'\to0$, using the branch whose third vertex at $x,y$ is zero. Then $z'\ne0$ and $x'\cdot z'=|z'|^2/2$, so $z'$ lies in one of the two genuine $4,5$ sectors perpendicular to $x$ for sufficiently late points. Translate the triangle slightly to realize genuine $a$ at $x'$ while retaining the other two genuine hues. This gives the illegal face $a46$ or $a56$, a contradiction.

Thus **for each of the four non-6 hues at this site, all its limiting secants lie in a strict open half-plane**, and in particular no two can be opposite. For clarity this does not require a core hue in $J$. For either exact double arc just obtained, take an interior vector $u$. For each of its two hues $h$, the limiting secants $v$ of $F_h$ at zero obey $u\cdot v\ne0$; otherwise points realizing that direction would strictly straddle the arc, impossible by genuine approximation and connectedness. Choose a short ray through zero of each hue from its sectors. The two signs of projection on $u$ must differ. Indeed if both are positive, fixed short points of both rays are strictly closer than one to $u$; points just radially outside would then straddle both center components against zero, impossible since only the two hues occur nearby. Reverse sides for negative signs. The same argument gives pure opposite radial collars on a shortened arc, with the positive-ray hue genuine inside and the negative-ray hue genuine outside, by keeping the two strict comparisons uniformly. A limiting secant of either hue with sign contrary to that of its ray is impossible: approximate it by genuine points $z$ retaining that limiting direction, and $u+z$ would be inside the genuine collar of the **same** hue. This proves the half-plane assertion.

Each $I$ slot gives a node at this center, and by [literal endpoints](double-arc-literal-endpoints.md) the full seams are closed circular arcs of length at most $60^\circ$, both endpoints having a cycle using the literal edge $I$. The two slots in §1 are nonadjacent, so give distinct seams. All outgoing seams here use the same $I$, so different seams cannot share an endpoint: their full common components would coincide. Hence there are at least four distinct targets in $Z_1$.

## 3. At a plain target one of the two hues reverses

Suppose $p\to q$ and both are plain. Use subscripts for their data. Write $I_p=1j$. The key assertion is that on the unit circle about $q$, starting at $p$, there is a nondegenerate one-sided closed arc in either $F_1$ or $F_j$. In the $F_1$ case it can be taken from a genuine reverse directed incidence $q\to p$.

Here is the second part of the replay. At $p$ index $w$ from the bearing toward $q$, and at $q$ index $v$ from the reciprocal bearing, using the same angular offset. For simultaneous charts the lists
$$
                              w_m,\quad v_{m+3}
$$
are compatible at every index: disjoint, with neither $14$ nor $15$ facing a list containing 6. Indeed these are arcs related by a unit translation. At generic bearings the unit contact is transverse; the first test is same-hue noncontact and the second follows by approximating the 6 point genuinely while re-solving on the robust $14$ or $15$ arc, just as in the guard rule. Parallel bearings are avoidable on any open chart.

Of 392 ordered state pairs in which $q$ has a cycle using $I_p$, 240 allow compatible words with $b_p\notin B(w)$, necessary by simultaneous chart density. **None has $b_p=b_q$.**

For sufficiently small nonzero angular offsets, $w_0$ must fit $q$, and $v_0$ must fit $p$: their labels and all contained pair edges occur at the other center by closedness of supports and robust loci. On the side inside the outgoing seam $w_0=I_p$ by density of exact pieces. On the other side $w_0\cap I_p=\varnothing$: any approaching sequence of a hue in $I_p$ from that side would give at $q$ a limiting secant opposite the one from the incoming seam, contrary to §2.

Now consider only pairs where $v_0$ excludes $b_q$. Among compatible, fitting word pairs at those 240 states, count potential exceptions to
$$
                        v_0=I_q\quad\text{or}\quad J_q\subseteq v_0 .
$$
There are four before the test $w_0=I_p$ or $w_0\cap I_p=\varnothing$, and **zero** after it.

Since $b_q\ne b_p$, the site $p$ supports $b_q$. Its half-plane property in §2 shows that on at least one whole sufficiently short side of the reciprocal bearing at $q$ the rim points omit $b_q$: occurrence arbitrarily close on both sides would give opposite limiting secants at $p$. On that side the displayed alternatives apply on dense simultaneous charts. Exactly one of the two pairs $I_q,J_q$ avoids $b_p$, and only this pair can fit $p$. Thus the **same** pair is present along an entire one-sided arc by closedness. It contains exactly one of $1,j$, because edge $1j$ is robust at $q$ and both diagonal pairs are missing there.

If it contains 1, the pair is $I_q$, giving an exact piece on this side, so its full common seam contains $p$. The point $p$ must be an endpoint, as an interior point would have opposite limiting secants in hue 1. Hence $q\to p$. In the other case only the one-sided $F_j$ arc is needed, not an exact list or node for $J_q$.

## 4. At most two returns in each hue

Fix a plain $p$ and one of its four supported non-6 hues $h$. There are at most two distinct unit neighbors $q\in F_h$ for which a one-sided nondegenerate arc on $S(q,1)$ starting at $p$ lies in $F_h$.

Indeed translate $p$ to zero and write these neighbors as $e_i$, with $|e_i|=1$. The arcs have the form $e_i-R_{\beta_i s}e_i$ for small $s\ge0$, where $R_t$ rotates by $t$, $\beta_i=\pm1$. The limiting secants are $-\beta_i\mathcal J e_i$, with $\mathcal J$ positive quarter-turn. All the arcs lie in the connected $F_h$ component through zero. From each $e_l$ the distances to this component have a weak sign relative to one, say $\sigma_l$, by nonstraddling. For two nonparallel neighbors, differentiating the signed squared-distance excess along the first arc gives
$$
                     \sigma_l\beta_i\det(e_i,e_l)>0.
$$
The derivative has to be nonnegative and is nonzero. Interchanging the indices gives $\sigma_i\beta_i=-\sigma_l\beta_l$. For antipodal neighbors both $\sigma$'s are positive by the squared distance $5-4\cos s>1$ from the other neighbor to each arc interior. Then $\beta_i=-\beta_l$ since opposite limiting secants at zero are impossible. Thus the signs $\sigma_i\beta_i$ are pairwise opposite, as required. In particular every plain site receives at most two directed incidences from distinct centers, by using $h=1$.

## 5. Two antipodal seams would be necessary

Suppose every outgoing target of a plain site $p$ were plain. Write $I_p=1j$. There are at least four distinct targets. By §§3–4 at most two can return in hue 1 and at most two in hue $j$. Hence there are precisely four, two of each kind, with no overlap, and exactly two full outgoing seams.

Translate $p$ to zero. Write the four target vectors as $e_i$. The outgoing seam starts at $e_i$ into its interior as $R_{a_i s}e_i$, with $a_i=\pm1$ and $s\ge0$ small. The reverse arc of §3 starts at zero as $e_i-R_{\beta_i r}e_i$, $r\ge0$ small, in a hue $h_i\in\{1,j\}$. Its limiting secant is $d_i=-\beta_i\mathcal J e_i$.

For any exact open $I_p$-piece of either seam the signs of projections of limiting secants at zero on its interior directions are strict, constant for each hue, and opposite between 1 and $j$. This is the [center-cone rule](double-arc-center-isolation.md), or use the last cone argument of §2 on that piece. For every $i$ put $D_i=d_i$ if $h_i=1$ and $D_i=-d_i$ if $h_i=j$. Thus **all four corrected directions have the same strict sign** against any such interior direction. Write $D_i=-\eta_i\mathcal J e_i$.

On exact pieces approaching $e_l$ along its seam, the sign of $D_l\cdot R_{a_l s}e_l$ is $-\eta_l a_l$. For a nonparallel $e_i$, taking $s\downarrow0$ shows
$$
                 \eta_l a_l\,\eta_i\det(e_i,e_l)>0 .
$$
The exact pieces are dense by literal circularity. Interchanging $i,l$ proves $a_i=-a_l$. In particular the two positive-orientation endpoints are antipodal, and so are the two negative-orientation endpoints. As each outgoing arc has length at most $60^\circ$, the two arcs must be exact antipodal copies.

## 6. The reverse 1 arc cannot fit

Take an endpoint $q$ with a reverse incidence in hue 1, so in the notation of §3 there are simultaneous charts arbitrarily close to offset zero with $v_0=I_q$. If they are on the inside of the outgoing seam, then $w_3=I_p$ because of the antipodal copy. This is impossible since $v_0,w_3$ cannot both contain 1.

On the outside, for sufficiently small offsets we have $w_0\cap I_p=\varnothing$ by §3 and **no slot of $w$ is $I_p$**. Indeed all such slots come from the two antipodal seams, whose angular lengths are **strictly less** than $60^\circ$ by [the strict seam theorem](81919-strict-seam-length.md). Shifting the near-outside bearing by any multiple of $60^\circ$ therefore still misses both arcs.

The last test of the replay, over the same 240 paired states, counts 1,228 compatible fitting word pairs with $v_0=I_q$. Zero have $w_0=w_3=I_p$, and **zero** have $w_0\cap I_p=\varnothing$ and $I_p$ absent from the whole word. Neither side is possible. This proves that some outgoing endpoint is marked.

By the [one-hue unit gap](one-alternating-hue-unit-gap.md), there are at most $6(2R+3)^2$ marked sites in a radius-$(R+1)$ disk, by packing open half-unit disks separately for each hue. Each marked target in $Z_1$ has at most four distinct predecessors: for each incoming companion the full common component containing the target is unique, and its nondegenerate circular arc determines its center. Counting each marked site and its possible predecessors gives the claimed bound $30(2R+3)^2$.

The bound is for the prepared sample; it does not constrain newly created cycle sites on enlarging the supports to original ordinary admissions. The marked endpoint may itself be inactive, and existence of a marked target is not inevitability along every choice of walk.
