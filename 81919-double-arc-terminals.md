# A double 1-arc at a literal seam terminal in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the single-bridge conditions supplied in [the ordinary exclusion proof, §3](81919-ordinary-exclusion.md). Fix a connected open component $V$ of genuine hue 6. Define $I_V$ (respectively $E_V$) by strict distance below (respectively above) one to every point of $V$. For $k=2,3$ let $t_k\in I_V$ and $u_k\in E_V$ be literal $1k$-cycle points. Each such pair lies in a common $F_k$ component, and all four locations lie in a single $F_1$ component $C$. Locations on the same side may coincide.

**Theorem.** At least one of these four designated terminals $p$ has all the following properties:

* Its closed support $S_p$ has at least four hues.
* For some $j\in\{2,3,4,5\}$ **both $1,j$ are supported at $p$**, and a nonempty open arc on $S(p,1)$ has exact constant support $1j$.
* The pair $1j$ is not a robust edge at $p$. In particular $j\ne k$ for a terminal of the $1k$ seam.

Only the four designated points and their stated component connections are used. No guard or leaf admission minima are assumed.

## Chart rules

The [common-star and true-wheel arguments](common-star-no-genuine-support-continuum.md) give the local rules used here. On a dense open set of simultaneous directions, each of the six angular lists is exact and constant on an interval. The literal robust graph at a center is connected on its support by the [planar detour lemma](robust-contact-cycles-closed-cover.md). It has edges only in $H=K_5+\{46,56\}$: edges $16,26,36$ have common peripheral graphs respectively a single edge $23$, a star centered at 1, and a star centered at 1. On a nondegenerate continuum a triple containing 6 can escape the star test only if the other three available hues form a triangle in the link of 6. The only such triangle is $123$, giving support $456$. A triple not containing 6 would need a common peripheral triangle containing 6. Its other two labels would both need to have at least three neighbors in that link, whereas only 1 does. Thus there are no other triple continua and no larger angular lists.

The angular lists are singletons, pairs in $H$, or $456$. Adjacent lists are disjoint by transverse unit contact, a singleton avoids the support at the center, and shrinking witnesses to each robust edge give a joint peripheral completion for that edge in each adjacent row by the true-wheel argument. For the guard rules, perturb a true guard while retaining its open margin, or use transverse approximation when the opposite slot is in the closure of hue 6. In either case pairs $14,15$ cannot face a slot containing 6: they have no common neighbor in the link of 6.

## 1. Finite screen for terminal states

Suppose no designated high terminal carries such a double arc. Use the same chart facts as in [the chart rules below](#chart-rules): the robust graph $g$ is connected on $S=S_p$, with edges in $H=K_5+\{46,56\}$. A terminal mark $k\in\{2,3\}$ is available if some simple cycle uses $1k$, equivalently that edge belongs to the graph and its endpoints remain connected after deleting it. Retain only graphs with at least one mark.

On dense open angular charts all six slots spaced by $60^\circ$ have locally constant upper lists. A list is a singleton, an edge of $H$ or $456$. Adjacent lists $X,Y$ are disjoint by transverse unit contact, and a singleton misses $S$. For each $ij\in g$ some $a\in X,b\in Y$ complete both $iab,jab$ as allowed rainbow faces, by the common genuine-wheel test on a shrinking witnessing continuum. We impose two additional restrictions.

1. At $|S|\ge4$ omit a list $1j$ if $j\in S$, under our contradictory assumption. Indeed such a list already precludes $1j\in g$: no common peripheral choice for that edge can use it.
2. A list $14$ or $15$ cannot be adjacent to a list containing 6. The first arc consists of robust $14$ or $15$ points, none of which belongs to $U=O_6+S^1$, by the empty common link of the endpoints at a true guard. The second slot lies in $F_6$; approximate it genuinely in hue 6. The unit edge to the first slot is transverse to that arc, so strict brackets retain an exact unit contact on it, impossible.

For a fixed $S$ merge all graphs with the same set of ordered adjacent rows, using their union graph. This retains every possible mark and the identical rows: the edge test is conjunctive. It only relaxes the later fitting tests. All asserted absent edges of a merged graph are absent in every original one.

## 2. Simultaneous six-slot restriction

Enumerate cyclic words $w=(X_0,\ldots,X_5)$ using the surviving rows. For an ordered row put
$$
 D(X,Y)=\{i:\ \text{for every }a\in X\text{ some }b\in Y
                             \text{ gives an allowed }iab\}.
$$
For $j=0,1,2$ require
$$
 T_j=S\cap\bigcap_{m=j,j+3}\bigl(D(X_m,X_{m-1})\cap D(X_m,X_{m+1})\bigr)
$$
to be nonempty, and not a singleton whose label occurs anywhere in the word. Indices are modulo 6.

Indeed on a narrow punctured bilateral sector about the tangent axis at slot $j$, translated through the center $p$, any sufficiently near genuine point $p+z$ has a unit neighbor on the arc of slot $m=j$ and another on that of $m=j+3$. For each arc the equation $z\cdot v=|z|^2/2$ for a direction $v$ in the arc has strict brackets at two chosen interior endpoints. The two equilateral apices for the resulting edge lie near the adjacent slots and keep their upper-list margins. Translate the configuration to realize each hue of $X_m$ separately at the neighbor, keeping $p+z$'s genuine hue and making the apex genuine by a further small translation. This gives the two $D$ tests. Thus only labels in $T_j$ occur genuinely in those sectors. Density excludes the empty set. A singleton would give a full short through-line in that one closed hue, transverse to a unit witness from the word by choosing the line generically inside the sectors. Nonstraddling forbids this. Here and below nonstraddling means a point of a closed genuine hue cannot have distances strictly below and above one to a connected set of the same closed hue, by genuine approximation and connectedness.

## 3. Two incompatible families

Discard rows absent from every remaining word. For a row family put
$$
                 B=\{2,3,4,5\}\cap\bigcap_{(X,Y)}(X\cup Y).
$$
Each hue of $B$ alternates in support under the $60^\circ$ shift. The [standalone checker](verify-81919-double-arc-terminals.js) finds eight merged families with fewer than two such hues. In those families, after interchanging 2 with 3 and/or 4 with 5, the following properties are verified:

* $S=1245$ or $12456$, and **24 is not robust**.
* Each word containing 6 alternates the exact list $13$ with lists containing $56$.
* Each word without 6 has the list $24$ at all three slots of one parity.

**These two kinds of word cannot occur about the same point**, even at different angles. A word of the first kind gives six small punctured radial sectors around $p$ in directions $60^\circ$ apart, by the three bilateral tangent axes of §2. The genuine hues in each belong to $24$: a slot excludes all its own hues on the corresponding sectors, and opposite slots together contain $1356$. Each sector is monochromatic in the closed supports. In detail, shrink them inside a neighborhood where edge $24$ is nowhere robust. No other closed support meets the open sectors by genuine density and the local exclusion of every other hue. The connected robust graph at every point then allows only a single supported label there, constant by connectedness. Thus each radial segment in such a sector all the way to $p$ lies in $F_2$ or $F_4$.

A word of the second kind gives three common unit witnesses for both these hues in directions spaced by $120^\circ$. Rotate the six rays slightly together inside their sectors to avoid perpendicularity to the three witness vectors. For each hue, all rays of that hue have the same signs of dot products with all three vectors: two contrary signs would give strict opposite distance comparisons to that witness on a connected union of two segments through $p$. But the three perpendicular lines divide directions into six sectors of width $60^\circ$, with distinct sign patterns. The six rays have six distinct patterns, impossible with two hues.

We may therefore split each of the eight exceptional states according to presence or absence of 6 in its actual angular words. Every row of a first-kind word uses 6 and no row of the second kind does. After splitting each surviving state has $|B|\ge2$.

## 4. The designated endpoints

Use the following pair test. Distinct selected locations $a,t$ with $B_a\cap B_t\ne\varnothing$ are at unit separation by the [unit gap](one-alternating-hue-unit-gap.md) and $\operatorname{diam} C\le1$. The same alternating hue occurs at most twice, since at unit separation the bits on simultaneous generic absolute bearings are opposite. For a set $J$ of hues with both locations in the same component of each, take the approaching first lists at equal offsets from reciprocal bearings. Each must fit the opposite state's support and graph, meaning inclusion of the list and of all pair edges it contains. Neither can lie entirely in $J$: points near the target strictly outside the source unit disk cannot support any hue of $J$ by nonstraddling against the two endpoints, so closure gives a label outside $J$ on the arc. The common alternating flags agree at reciprocal bearings, and both flag values must occur for each common alternating hue supported at either center, by the [reciprocal switch](reciprocal-switch-single-hue.md). The checker tests these necessary possibilities; without a common alternator there is no pair restriction. Always use at least $J=\{1\}$.

There are two to four distinct designated locations. If four, all their $B$'s have size two, every one of the four hues occurs exactly twice, and the checker verifies that two states with the same two-element $B$ cannot pass the basic pair test. The four $B$'s thus form a simple 2-regular graph on four vertices, necessarily a four-cycle. Consecutive locations in this order are unit apart. The two opposite ones at distance $0<d\le1$ would force the others to be separated by $\sqrt{4-d^2}>1$, impossible.

For two or three locations take the singleton side $t$, marked by both 2 and 3. The opposite side must cover both marks, with one or two locations. Use all basic pairs and reject a common alternator at three locations. In the two-location case both points also lie in the same component of each of $F_2,F_3$, so require the stronger pair test with $J=123$.

For three locations use the following extra test in all orders $a,t,b$, regardless of which side is singleton. If $a,t$ and $b,t$ each share an alternator, both pairs are at unit distance. Intersect all first lists about $a$ fitting $t$. Any hue in this intersection occurs on a through-arc centered at $a$ through $t$, by chart density and closedness. It must be absent from the support of $b$, since $b-t$ is transverse to the arc at $t$: the two unit neighbors $a,b$ are distinct and cannot be antipodal in a diameter-one component. This test alone after the basic restrictions removes the three-location case.

The exact integer replay gives:

```
raw terminal states with rows                           881
merged / retained after the word test                    98 / 98
families split                                            8
final states / with |B|=2 / with both terminal marks     106 / 69 / 26
two / three locations before final tests                  24 / 128
two / three locations after final tests                    0 / 0
```

The singleton side is distinguished; a two-point opposite side uses unordered state indices with repeats allowed. This contradiction proves the theorem.
