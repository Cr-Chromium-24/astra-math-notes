# Simultaneous bridge-hue and double-center arcs in 98047

In the prepared sample, work with the single charged pair of global hue-1 and hue-2 components from the [ordinary-representative linkage](98047-ordinary-bridge-linkage.md), §§2–4. The argument below finds a center on one of the two components with at least four supported hues, a robust cycle through the carrying hue, and an open unit arc of exactly two center hues including that carrying hue. The two arc hues do not form a robust edge at the center. Section 1 is a local angular test and does not presuppose the charged pair.

## 1. Common-apex tangent sectors

We strengthen the bilateral sector test of [the 81919 terminal proof](81919-double-arc-terminals.md). Around a center $p$ of support $S$, take a simultaneous angular chart with constant upper lists $X_m$, $m\bmod6$, at successive rotations by $\pi/3$. Here each slot list records every supported hue on its arc, and near a point interior to that arc there are no labels outside the list. For adjacent slots define
$$
       D(X,Y)=\{i:\ \exists b\in Y\quad
                    \forall a\in X,\quad iab\text{ is legal}\}.
$$
The order of the quantifiers matters: **one reflected apex hue works simultaneously for the entire first slot**. Put
$$
       T_j=S\cap\bigcap_{m=j,j+3}
             \bigl(D(X_m,X_{m-1})\cap D(X_m,X_{m+1})\bigr),
       \qquad j=0,1,2 .
$$

Indeed on a sufficiently narrow bilateral punctured sector at $p$ about the tangent direction of slot $j$, sufficiently near genuine points $y$ can use only labels in $T_j$. For each $m=j,j+3$, the equation $|x-y|=1$ for $x=p+u(t)$ on a short interior part of the slot arc has a solution: $(y-p)\cdot u(t)=|y-p|^2/2$ has strict brackets there, uniformly after restricting the directions and radius of the sector. Either equilateral apex is close to its prescribed adjacent slot, so only labels of that slot are possible there.

Fix such a pair with $y$ genuinely $i$ and choose either sign for the apex. We can perturb it to make this apex genuine while keeping $x$ on its slot arc and $y$ genuine in $i$. In fact write $y=x+v$, $|v|=1$, and the apex as $x+R_{\pm\pi/3}v$. Vary the angle of $u(t)$ and the angle of $v$ independently with the given open margins. The resulting apex map has rank two, since $v$ is close to $-u(t)$ and $u(t),R_{\pm\pi/3}v$ are not parallel. Its image contains an open set, which meets the dense genuine union. With this choice the apex has a single fixed genuine hue $b$. Now approximate $x$ separately by genuine points of **each** $a\in X_m$, translating the whole triangle by the same small displacement each time. The other two hues remain $i,b$, proving the common-apex condition.

Thus $T_j\ne\varnothing$. A singleton $T_j=\{h\}$ forces the two short opposite sectors to lie in $F_h$ by density and closedness. This is impossible if $h$ occurs anywhere in the word: one can take a line segment through $p$ in the sectors transverse to the corresponding unit witness, contradicting nonstraddling. For the same reason $T_j=\{3\}$ is impossible whenever $6\in S$, since the [core gap](98047-core-gap-no-36.md) guarantees a unit witness of 3 at every such center, even if not in this word.

## 2. Screening the two kinds of sites

Use the [standalone replay](verify-98047-simultaneous-arc-centers.js) and the notation of the [own-hue proof](98047-high-arc-centers.md) and [two-center-hue proof](98047-double-center-hue-arc.md). The support, connected robust graph, common-peripheral row tests and graph mergers are unchanged. Replace the slot exclusions at supports of size at least four as follows.

* In screen A, reject a slot containing 1 **and another non-6 hue of the center**.
* In screen W, do the same for either 1 or 2.

Such a slot is necessarily an exact two-label list. It supplies the desired common arc, and the pair cannot be robust at the center by the common-peripheral test for that edge. The omissions are used only under the corresponding no-arc hypotheses for cycle sites below.

After merging, keep states with neighbor graph $K\ne\varnothing$ through 1. Retain only ordered adjacent rows appearing in some six-slot word satisfying §1, keeping all possible rotations by testing a cyclic minimum first and recording every row of a passing word. Do not shrink the robust graph when removing rows. Take alternating marks $B$ among all six labels by intersecting the two-slot unions of the remaining rows. Every A-state has at least one mark.

For a pair of locations with a shared mark, use the unit-distance reciprocal tests of the two-center-hue proof including its one-way test. Add the following restriction, in both orders. Consider all rows $(X,Y)$ at $t$ for which $X$ fits the support and merged robust graph at $u$. Then
$$
                      S_u\cap\bigcap_{\text{such rows}}Y=\varnothing .
$$
Otherwise a supported hue at $u$ would occur on every adjacent slot shifted by $+\pi/3$ from the slots approaching $u$ about $t$. All sufficiently near approaching lists fit by closedness of the supports and robust edges. Chart density and closedness give a through-arc of that hue around $t$ passing through an equilateral apex over $tu$, strictly straddling unit distance from $u$.

## 3. Replay results and the forced crossing

The exact counts are as follows.

| Screen | Nonempty raw | Merged | Through 1 after word test |
|---|---:|---:|---:|
| A | 1756 | 146 | 102 |
| W | 308 | 74 | 44 |

There are 20 W-terminals, meaning states admitting a cycle through edge 12, and 16 ordered terminal pairs passing the pair test with common components in both 1 and 2. **Their conclusions are identical to §2 of the two-center-hue proof**: the non-6 triples are distinct among $123,124,125$; only $124,125$ may additionally carry 6, as a single pendant leaf. Each terminal has just the one neighbor change given by removing 1 from its non-6 triple and has both complementary non-6 marks, also forced by the unrestricted triangle test.

On a chosen limiting seam $K_0\subset C_1\cap C_2$, take a qualifying point directly if possible. Otherwise every limiting nonzero $12$-charge site on it passes screen W, since its cycle uses both hues. Comparing charge limits on opposite sides gives the above terminal conclusions. The unrestricted marks again isolate the limits from other nearby cycle-through-12 sites, also with the possible leaf. By the ordinary-representative linkage, two charged sites on opposite sides are fixed on a common subsequence, with nonzero total charge.

If $p$ has non-6 type $125$, and $q$ type $12k$, let $\{j,k\}=\{3,4\}$. If $C_1$ lacks a qualifying high through-1 center, all its through-1 sites pass A. There are at most twelve since each has a mark and no three can share one. Against the two fixed W-terminals use all A-states as possible further sites, requiring the pair tests with common component of 1, and no common mark on any three distinct sites. The replay gives these counts, with 6 independently optional where parenthesized:

| $p$ | $q$ | other states | candidates $r$ | ordered pairs $r,u$ |
|---|---|---:|---:|---:|
| $125(6)$ | $123$ | 13 | 5 | 15 |
| $125(6)$ | $124(6)$ | 11 | 4 | 8 |

There is no other change $25$. Every other site $r$ allowing a change involving 5 has only $5j$, and shares a mark with $p$. For each such $r$, every further site $u$ in a surviving pair has only $34$; both $r,u$ have mark 2 and neither supports 2. These are precisely the hypotheses of the four-change crossing argument in §3 of the two-center-hue proof. Namely the signed contour with nonzero $25$ excess forces the cycle of marks $2,5,j,k,2$, with changes at or tending to $p,r,u,q$; the disjoint mark-2 and mark-$j$ subarcs connect opposite crossing diameter pairs $qp,ru$, with the fixed opposite endpoint clearances provided by the missing labels. This contradiction proves the required through-1 assertion for $C_1$. Exchanging $1,2$ and $4,5$ proves the through-2 version for a $124$ endpoint.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
