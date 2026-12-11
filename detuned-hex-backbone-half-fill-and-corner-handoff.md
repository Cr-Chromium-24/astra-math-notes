# A proper 5/8-area partial selector and a corner-handoff problem at small transverse shifts

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In fine coordinates $Q(a,b)=a^2+ab+b^2$, the central transverse stocks have centers
$
 A_{ij}=(2i,2j),\quad B_{ij}=(1+\epsilon+2i,2j),\quad
 C_{ij}=(\alpha+2i,1+2j),\quad \alpha=(1+\epsilon)/2.
$
Write $t=1-\alpha=(1-\epsilon)/2$. All native hexes are strict translates of $\max(|a|,|b|,|a+b|)<1$. The primaries each have four distinct labels on the index parities; all hues come from six.

**Constructive point.** For every $0<\epsilon\le\sqrt5-2$ there is an exact proper partial selector covering the entire open region without C, every strict C-only point, and one full open half of every C native hex. The covered area fraction is $5/8+\epsilon^2/8$. One working choice in parity order $2(i\bmod2)+(j\bmod2)$ is
$
                        A=0123,\qquad B=0453,\qquad C=1452.
$
More generally, after freezing the universal C-free backbone used here, the only primary/C matching that could extend to a whole selector (up to the symmetries stated below) is this one. The above partial choice of **full** native halves does not extend even for that matching; a local unit edge forces it to trim and exchange a corner. A whole-plane selector is not claimed.

## 1. The universal backbone and the exact partial fill

At $0<b<1$ the C gap next to $A_{00}$ is the triangle
$
                  U=\{\alpha-1<a,\quad b>0,\quad a+b<\alpha\}.
$
Indeed the horizontal C gap is $(\alpha-1,\alpha-b)$, and every point of that gap lies in the open A tile. Select A on all its translates. In the lower half-row select B on the reflected triangle $V=(1+\epsilon,0)-U$ and its translates. These are the entire open C-free region: C's closed adjacent sections already cover the intervening horizontal seam lines. No seam assignment inside the stocks is required.

A-to-B displacements between $U$ and $V$ form the triangle $0<a+b<a<2$, with $-2<b<0$, since $V-U=(1+\epsilon,0)-2U$. Translate by $(2i,2j)$. A unit displacement can occur only for relative parity $f=(0,1)$ in native tile indices. Here is an elementary check. The central lift is near. Lifts with $i\ge2$, $i\le-3$, $j\ge3$, or $j\le-2$ are far by one axial coordinate. For the remaining lifts, $(i,j)=(-1,0),(-1,1)$ are strictly near (respectively negative coordinates with sum greater than $-2$, and opposite signs with magnitudes less than 2). The lifts $(1,0)$ and $(-1,2)$ are far: respectively both $a,a+b$, and both $b,a+b$, exceed 2. The lifts with $i=1$ and $j=-1$, or $i=-2,j=2$, have opposite coordinates of magnitudes greater than 2, hence $Q>4$. Lifts $(-2,-1),(-2,0),(-1,-1)$ or $(0,2),(1,1),(1,2)$ are far by a same-sign coordinate exceeding 2 in absolute value. The only lifts not so excluded are $(-2,1),(0,-1),(0,1)$, all of parity $f$. The actual A-only/B-only cap edge forbids sharing a hue at that parity in any proper selector (see the [small-shift cap argument](detuned-hex-transverse-same-four-all-shifts.md)). Thus this backbone is proper for every primary word satisfying that necessary condition.

Suppose the primary palettes together use all six hues. Call a hue *exclusive* if it is in just one primary stock. An A-exclusive hue on C is **A-aligned** when it agrees with $A_{i,j+1}$ at $C_{ij}$; a B-exclusive hue is **B-aligned** when it agrees with $B_{ij}$. Suppose every C tile is assigned an aligned exclusive hue and the four C parity hues are distinct. These are the roles in the displayed example: C's A-aligned parities are 0 and 3, while its B-aligned parities are 1 and 2.

For an A-aligned C tile, fill its entire upper half above its own center by its C hue, and also fill its lower primary-hole lobe $T_-$. For B-aligned tiles reflect the rule (fill the lower half and the upper lobe $T_+$). Distinct same-hue C centers are at least two apart, so all C–C pairs are automatically safe on the strict hexes. As the hues involved are exclusive in the primaries, only interaction with the matching primary role remains.

For the A-aligned case, subtract $(\alpha,0)$ in $C_{00}$. The upper half C polygon has closure vertices $(-1,1),(1,1),(0,2),(-1,2)$, and its aligned A triangle $U+(0,2)$ has closure vertices $(-1,2),(0,2),(-1,3)$. All vertex-pair $Q$'s are at most 4 (directly: first-coordinate magnitudes at most 2, second at most 2, with opposite signs except for the near differences whose squared norm is at most 3). Strict interior points give $Q<4$. For all other same-hue A triangles translate this A triangle by $(4k,4l)$. If $k\le-1$, the first-coordinate distance exceeds 3; $k\ge2$ is also far. For $k=1,l=0$ both differences are negative with first magnitude greater than 2; if $k=1,l\le-1$, the first and second differences have opposite signs and magnitudes greater than 2. All $l\ge1$ or $l\le-2$ are far by vertical gap. Finally at $k=0,l=-1$, both the vertical difference and the coordinate-sum difference from A to C exceed 2, hence $Q>4$. This checks the entire upper half against every relevant same-hue A support.

For the added lobe $T_-$, the only possible A comparisons have horizontal-even/vertical-odd relative index, since matching $A_{i,j+1}$ has just that offset. If the horizontal shift is nonzero, the first-coordinate gap exceeds $4/\sqrt3$; vertical odd shifts outside $j=\pm1$ are also far. For $T_- -U+(0,2)$ the coordinate sum exceeds $3-\alpha>4/\sqrt3$, so it is far. At the other shift $T_- -U+(0,-2)$, check closure vertices. For the two U vertices at $b=0$, $|\Delta a|\le\alpha<5/8$ and $|\Delta b|\le1+\epsilon<5/4$, giving $Q<4$. At the third U vertex $(\alpha-1,1)$ and first two $T_-$ vertices, $\Delta b=-2$ and $0<\Delta a<1$, hence $Q<4$. The last vertex pair gives
$
                       Q-4=\tfrac34(\epsilon^2+4\epsilon-1)\le0.
$
Convexity gives $Q<4$ at strict product points even at equality. By reflection the B-aligned fill is proper too. This finishes verification of all same-color pairs. Per fundamental cell of fine area 4, the backbone contributes area 1, the chosen C half 1.5, and the other primary-hole lobe $\epsilon^2/2$, with the three pieces disjoint up to boundaries. This proves the stated area fraction.

## 2. Two exact constraints on a completion of the frozen backbone

There is a **vertical aligned-domino veto** independent of any frozen choices and valid for all $0<\epsilon<1$. Two vertically consecutive C tiles cannot both have their aligned B hues $B_{ij}$, $B_{i,j+1}$. In C-centered coordinates $x=a-\alpha-2i,\ h=b-1-2j$, use the open upper wedge
$
                        W=\{t<x<1-h,\quad h>0\}.
$
This wedge contains a nonempty C-only $T_+$ lobe, and its only possible other offer is $B_{i,j+1}$. This follows from the primary row's sections: A stops at $x=t$ on the left and begins beyond $1-h$ on the right; the only B that can reach the wedge is $B_{i,j+1}$. Accordingly the two wedges for the assumed labels have the same pair of possible hues; the second wedge is the exact unit translate $(0,2)$ of the first. Two nonparallel out-and-back returns force local constancy throughout the first connected wedge: vary independently the two return angles while keeping the two outgoing directions fixed; the endpoint derivative has rank two, and every finite even path in these two-label hosts preserves hue. The C-only lobe fixes that constant to $B_{ij}$.

But at $x=1/2,h=1/4$ in the wedge there is an actual unit neighbor in the B-only cap of hue $B_{ij}$. In the reflected A picture, let the corresponding point have horizontal offset $-1/2$ from its C center and ordinate $3/4$ in the A-centered native row. The relevant A-only cap above it has vertices $(-t,2)$ and $(-1,3)$ in those coordinates. The first is strictly near (opposite norm-coordinate magnitudes at most $5/4$); the second gives $Q(1/2,-9/4)=67/16>4$. Approximate by strict cap points and interpolate. This contradicts the constant wedge. Reflect the argument to forbid two vertically successive C tiles both with their aligned A hues as well.

For the second constraint, assume the whole U/V backbone really is frozen to its described roles and $0<\epsilon\le\sqrt5-2$. Then **every C hue must be an aligned exclusive hue**. The A-selected region contains the upper $G,K,P$ shapes from the [same-four transverse proof](detuned-hex-transverse-same-four-all-shifts.md), since those are in the no-C geometry. Its forced singleton and two-chart gain arguments apply here without needing to force any choice by palette cyclicity: we already froze all those choices. Consequently the A→C gains $0,e,e+f$ are forbidden for equality, and the B→C gains $f,e,e+f$ are forbidden. The bounds $t>\zeta=(\sqrt{13}-3)/2$ hold on the present parameter interval. A shared primary hue would therefore have to occur at A parity $v$ and B parity $v+f$, prohibited by their singleton cap contact. This proves alignment and exclusivity. If the primaries share at least three hues, at most three non-shared names remain, already ruled out by the C-only triangular-lattice/translated-primary-edge argument. With exactly two shared hues, write $E_A,E_B$ for the two exclusive parity sets. Nonempty C lists at every parity require that $E_A+f$ and $E_B$ partition the four parities. In that event each C hue is forced to the unique aligned exclusive option.

## 3. Narrowing to one actual repair problem

The two parities of $E_B$ must be diagonal in the $2$-by-$2$ parity square. If they are in one column, two vertically consecutive C tiles are B-aligned, forbidden by the domino veto. If they are in one row, $E_A=E_B$ by the partition condition. In the other native row parity both A and B supply only the common pair. Every C tile just above such a row center is A-aligned with the next row. All its C offers in the fixed-width upper substrip $0<b<3-4/\sqrt3$, relative to the common primary row center, are blocked by A-only caps of the same C hue: subtract its C center's horizontal phase, and write the point as $(x,b)$ with $-b<x<1$. For the A-only cap above, $(-t,2)$ is always near throughout the closed lower-half C shape (check the four vertices using convexity and $0<t<1/2$); the far vertex $(-1,3)$ has vertical gap $>4/\sqrt3$. Hence the whole positive-width substrip can use only its common pair. An open horizontal strip of any positive width is not 2-colorable: the nonparallel even returns show local constancy, and connectedness contradicts its horizontal unit edges. Removing the locally finite native seams does not rescue 2-coloring, since finite obstructions can be translated generically off the seams inside the strip. Thus the one-row case also fails.

With diagonal $E_B$, $E_A=E_B$. Joint lattice translation, A normalization, and exchanging the two private B names if necessary give $E_B=\{1,2\}$, $C=1452$, and $B=0453$ or $3450$. The latter pattern fails the following exact unary star. At
$
                      z=(3/4+\epsilon,\ 8/25+2\epsilon/5)
$
the only offers are $B_{00}=3$ and $C_{00}=1$: $z$ lies in the primary A gap and in the strict B/C interiors for $0<\epsilon\le\sqrt5-2$. Its hue 1 is blocked by A-only cap $P+(0,2)$, and hue 3 by $P+(2,-2)$. The near/far signed polynomials $10000(Q-4)$, with cap vertices $P_0=(\alpha-1,\alpha), P_1=(\alpha-1,1), P_2=(\epsilon,0)$, are:
$
\begin{array}{c|c|c|r|r}
\text{cap shift}&\text{near vertex}&\text{far vertex}
  &10000(Q-4)_{\rm near}&10000(Q-4)_{\rm far}\\\hline
(0,2)&P_0&P_1&2100\epsilon^2+4710\epsilon-4101&
6100\epsilon^2-17340\epsilon+13949\\
(2,-2)&P_0&P_2&2100\epsilon^2-1290\epsilon-14901&
1600\epsilon^2+13560\epsilon+449
\end{array}
$
The required strict signs hold on $[0,1/4]$ by the endpoints and monotonicity/convexity. The two actual cap edges exhaust the list. The only remaining frozen-backbone matching is therefore $A=0123,B=0453,C=1452$.

Finally, freezing the full chosen halves of that partial assignment is itself too restrictive, even for this remaining matching. In a B-aligned C tile apply the following local handoff with C-centered coordinates $(x,h)$. Choose $h=t/4,\ x=-1+h$ in its omitted upper half. The site sees just the C hue $b_j=B_{ij}$ and the other B tile $B_{i-1,j+1}$ with exclusive hue $b'$; there is no common A hue because $2h<t$. Its C hue is blocked by its matching B-only cap. Indeed under reflection the far cap vertex gives displacement $(2-h,-2-h)$, of $Q=4+3h^2$; the near displacement to the cap's other vertex is $(1-h+t,-1-h)$, of $Q<4$. Thus the point is forced $b'$.

The neighboring tile $C_{i-1,j+1}$ is B-aligned with this very $b'$. Its chosen lower half has the closure corners $(-3,2)$ and $(-1,1)$ in the original local coordinates. They are respectively far ($Q=4+3h^2$) and near from the point just forced $b'$. Thus assigning that entire half its C hue fails. More precisely, on its lower left edge the points $(-3+s,2-s)$, $0\le s\le h$, have squared distance $(2-s)^2+3h^2$, straddling 4. The corresponding nearby strict interior unit sites see just C's $b'$ and the exclusive A hue of the current primary row, so are forced to that alternative A hue. This is a local required handoff, not just a failure of a fixed priority rule.

All impossibility statements use strict caps and open charts. The binary return argument gives finite walks between the necessary points; compactness and a generic small common motion give the same contradictions for weak selectors. The area construction in §1 is only a partial proper map, and the handoff does not show either possibility or impossibility of a complete selector that actually repairs its matched halves.
