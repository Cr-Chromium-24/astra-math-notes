# No six-label selection on a genuinely non-co-row hex-stock family

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use fine coordinates $(a,b)$, with physical point $(a+b e^{i\pi/3})/2$ and $Q(a,b)=a^2+ab+b^2$. Unit displacement means $Q=4$. The closed stock shape is $H=\{\max(|a|,|b|,|a+b|)\le1\}$; open native tiles use strict inequalities. The three center sets are
$
 A_{ij}=(2i,2j),\qquad B_{ij}=(1+\epsilon+2i,2j),\qquad
 C_{ij}=(\alpha+2i,1+2j),\qquad \alpha=(1+\epsilon)/2.
$
The A and B layers each use four distinct hues assigned by their own residue pair $(i\bmod2,j\bmod2)$, in any matching. Each actual C tile has one arbitrary hue, with no periodicity, properness or extra bound on the number of C hues other than the shared six-hue universe.

**Theorem.** For **$7/10\le\epsilon<1$** this complete closed cover has no ordinary proper or weak measurable selector, even allowing all closed-tile offers at seams. The same holds on an open neighborhood of every such phase point in the full four-dimensional space of relative B and C translations, including both transverse directions. A more general step holds for $\sqrt5-2<\epsilon<1$: arbitrary C tile assignments reduce to 24 explicit parity rows up to hue renaming, of which six representatives suffice under lattice translations and hue renaming. The actual full contradiction below uses $7/10\le\epsilon<1$. In contrast to the earlier co-row exclusion, C's vertical phase here is halfway between the primary vertical rows and cannot be absorbed by reindexing.

## 1. Strict singleton sets from the actual covering geometry

The open complement of the closed A/B stocks consists of the $2\mathbb Z^2$ translates of
$
 T_-=\{(x,1-y):0<y<x<\epsilon\},\qquad
 T_+=\{(1+u,1+v):u,v>0,\ u+v<\epsilon\}.
$
In a primary row's own ordinate $w\in(-1,1)$, each A or B horizontal section has width $2-|w|$. Its successive center gaps are $1+\epsilon,1-\epsilon$; only the larger gap can open. Below the upper seam it is $(1-w,\epsilon)$ for $1-\epsilon<w<1$; just above that seam the gap is $(1,1+\epsilon-v)$ at $b=1+v$. Closed A rows already cover each horizontal seam by adjacent intervals. This is the claimed hole formula. Both open triangles are wholly in the open $C_{00}$ tile by the three strict hex inequalities, since $\epsilon<\alpha<1$. Their vertices listed in §2 make the coordinate comparisons immediate. Thus the triple really is a closed cover, and both open triangles are strictly C-only.

There is also the convenient open A-only parallelogram for $A_{00}$:
$
             P=\{\alpha-1<a<\epsilon,\quad \epsilon<a+b<\alpha\}.
$
Its inequalities imply $0<b<1$ and put it in strict $A_{00}$. At that height the B gap between $B_{-1,0}$ and $B_{00}$ is $(\epsilon-b,\epsilon)$, and the C gap between $C_{-1,0}$ and $C_{00}$ is $(\alpha-1,\alpha-b)$. The displayed region is exactly their intersection, hence excludes both other closed stocks. Central inversion $I(a,b)=(1+\epsilon-a,2-b)$ exchanges A and B and preserves C. Therefore $P_B=(1+\epsilon,0)-P$ is strictly B-only for $B_{00}$.

All unit tests below use these open convex singleton sets, or the three strict two-offer probes in §3. When closure vertices on a singleton set strictly straddle $Q=4$, nearby interior points of the same open set still straddle. Interpolating inside that set, or inside a product of two such sets, supplies the exact unit edge.

## 2. Three gain constraints force C parity

For each prototype below index its vertices from 0 in the displayed order:
$
\begin{array}{c|rrrr}
P&(\alpha-1,\alpha)&(\alpha-1,1)&(\epsilon,0)&(\epsilon,\alpha-\epsilon)\\
P_B&(1+\epsilon,0)-P_0&(1+\epsilon,0)-P_1&(1+\epsilon,0)-P_2&(1+\epsilon,0)-P_3\\
T_-&(0,1)&(\epsilon,1)&(\epsilon,1-\epsilon)&\\
T_+&(1,1)&(1+\epsilon,1)&(1,1+\epsilon)&
\end{array}
$
Hues at the entire $T_-$ and $T_+$ agree, being the same C tile. For an A singleton against the indicated target stock use these strict contacts, where shift is in *fine coordinates*, and each vertex pair means (source index, target index):
$
\begin{array}{c|c|c|c|c|c}
\text{source, target}&\text{shift}&\text{near indices}&Q-4&\text{far indices}&Q-4\\\hline
P,T_-&(0,-2)&(0,0)&3(\epsilon-1)(\epsilon+3)/4&(1,2)&3(\epsilon^2+4\epsilon-1)/4\\
P,T_-&(-2,0)&(0,0)&3(\epsilon-1)(\epsilon+3)/4&(3,0)&3(\epsilon^2+4\epsilon-1)/4\\
P,T_-&(-2,2)&(1,0)&(\epsilon-1)(\epsilon+3)/4&(0,0)&3(1-\epsilon)^2/4\\
P,P_B&(0,2)&(3,3)&\epsilon^2-1&(0,0)&(1-\epsilon)(3-\epsilon)
\end{array}
$
These are strict for $\sqrt5-2<\epsilon<1$. The first three give A→C all three nonzero parity gains, $f,e,e+f$, where index increments $e,f$ are horizontal and vertical steps and thus fine-coordinate vectors $(2,0),(0,2)$. Under $I$, an A→C index gain $(i,j)$ becomes a B→C gain $(-i,-j-1)$; hence B→C excludes every matching parity except $f$. The last edge forbids A–B hue sharing at relative parity $f$.

Write $A_v,B_v$ for the primary labels at each $v\in\mathbb F_2^2$. Thus at C parity $v$, an A hue could only be $A_v$, and a B hue could only be $B_{v+f}$. If a hue is shared by A and B, it cannot be both $A_v$ and $B_{v+f}$ by the last contact. Therefore each eligible C hue is either the exclusive $A_v$, the exclusive $B_{v+f}$, or unused in both primary stocks.

If the primary palettes share $k\ge3$ names, the entire C list union has at most $(k-2)+2(4-k)=6-k\le3$ names. This is impossible directly from the same strict contacts. A C-only point and its $2\mathbb Z^2$ translates give nearest triangular-lattice edges. At most three C labels forces exactly three, cyclically along each horizontal tile row by opposite elementary triangles on shared edges. Translate any of the strict A–C edges by $(0,0),(4,0),(8,0)$: the A parity is unchanged and the three distinct C tiles of that row, although they share the same index parity, sample all three hues, so this A hue is forbidden in C. Repeat after $(2,0),(0,2),(2,2)$. Four A hues and three C hues must then be disjoint. This finite argument only needs horizontal index columns 0 to 4 in two consecutive C rows to force the required three labels.

Hence the primaries share exactly two names. Normalize $A=(0,1,2,3)$ in parity order $2(i\bmod2)+(j\bmod2)$, and call the two B-exclusive names $4,5$. Let $S_A,S_B$ be the two shared parity indices in A and B. With no unused name, the C list can be nonempty at all parities only when
$
                    S_B+f=\mathbb F_2^2\setminus S_A.
$
It is then singleton at each parity. The six choices of $S_A$, the two orders of its shared labels in the prescribed B slots, and the two orders of $4,5$ describe 24 cases. None of these shared matching possibilities has parity gain $f$, since $S_B+f$ is the complement. A common lattice translation and a re-normalization of hues put $S_A=\{0,g\}$, $g\ne0$; a swap of the names $4,5$ then gives the six rows shown in §3. C is forced tile by tile, with no assumption of a periodic selector or on the original C labels.

## 3. The six residual rows all fail

Use the rational probes
$
                    p=(5/16,1/16),\quad q=p+(0,2),\quad r=p+(2,0).
$
For $7/10\le\epsilon<1$, $p$ strictly sees precisely $A_{00},B_{-1,0}$, and no C tile. Indeed at $b=1/16$ its $a$ lies strictly in the two specified primary sections and lies in the open C gap $(\alpha-1,\alpha-b)$. Thus $q$ has the raw offers $A_{0,1},B_{-1,1}$, and $r$ has $A_{1,0},B_{00}$. There are no other offers including closed boundaries. In particular $pq$ is an exact unit edge.

The following table lists six singleton donors. The **target** is the probe the donor can touch at unit distance. The shifted donor belongs to the indicated tile. The near and far expressions are $32^2(Q-4)$ at the stated donor vertices, with no numerical approximation:
$
\begin{array}{c|c|c|c|c|c|c}
&\text{target}&\text{donor}&\text{tile}&\text{near vertex}&32^2(Q-4)_{\rm near}&32^2(Q-4)_{\rm far}\\\hline
D_1&q&T_++(0,2)&C_{0,1}&0&-2052&F\\
D_2&q&T_-+(-2,4)&C_{-1,2}&2&N&3260\\
D_3&r&T_++(2,0)&C_{1,0}&0&-2052&F\\
D_4&r&T_-+(0,2)&C_{0,1}&2&N&3260\\
D_5&q&P+(-2,2)&A_{-1,1}&2&M&G\\
D_6&p&T_-+(-2,2)&C_{-1,1}&2&N&3260
\end{array}
$
The far vertex is 1 for $D_1,D_3$ and 0 for the other donors. The polynomials are
$
\begin{split}
 F&=1024\epsilon^2+2368\epsilon-2052,\qquad
 N=1024\epsilon^2-5376\epsilon+3260,\\
 M&=1024\epsilon^2-4800\epsilon+1532,\qquad
 G=768\epsilon^2-3648\epsilon+2940 .
\end{split}
$
Here $F$ increases and at $7/10$ equals $2684/25>0$. Both $N,M$ decrease and at $7/10$ are respectively $-36/25$ and $-33156/25$. Finally $G$ decreases, with $G(1)=60>0$. Thus every straddle is strict throughout the full stated interval. Each donor independently gives a genuine forbidden hue at its target.

With A fixed as above, here are the two remaining stock words and the resulting contradictions:
$
\begin{array}{c|c|l}
 B&C&\text{contradiction}\\\hline
0425,\ 2405&4153&q\text{ offers }1,5;\ D_1,D_2\text{ forbid them respectively}\\
4501,\ 4510&5423&r\text{ offers }2,4;\ D_3,D_4\text{ forbid them respectively}\\
0453&4125&q\text{ offers }1,3;\ D_1,D_5\text{ forbid them respectively}\\
3450&4125&p\text{ offers }0,5;\ D_6\text{ forces }0;\quad q\text{ offers }1,0;\ D_1\text{ forces }0
\end{array}
$
The final row has forced the two endpoints of $pq$ to the same hue. The table includes both possible orders of the shared labels for each normalized parity difference $g$. No exhaustive chart search or SAT step is required for the certificate.

## 4. Phase stability and weak scope

All geometry used in this proof consists of finitely many strict site types: each cap-gain witness can be chosen strictly inside its two singleton sets, the nearest C edges are translates of a strict C-only point, each terminal probe has precisely its two strict offers with all other tiles absent, and each unit-shadow witness can be chosen at an actual strict donor point by interpolation. These properties are open under arbitrary sufficiently small shifts of B and C from any given parameter in the stated interval. The exact physical unit edges and their endpoints need not move, and all native period translates retain the same geometric types. The finite two-row triangular propagation and the table therefore remain valid for nearby translated stocks. Equivalently, for each of the finitely many primary labelings one may retain just the finite translations used in its contradiction. The size of the phase neighborhood need not be uniform as $\epsilon\uparrow 1$.

For a weak selector take a small common rigid motion of the resulting finite witness; an open set of such motions keeps every strict offer and exclusion. A.e. such motion is legal at all the finitely many sites and tests, by translation at each site and reanchoring each oriented unit edge as a rigid pose. So the same exact finite contradiction rules out weak selectors too, without any seam convention.

[Exact arithmetic replay](verify_detuned_hex_transverse_central.py): run `python3 verify_detuned_hex_transverse_central.py`. For comparison, see the [co-row result with unrestricted third-layer labels](detuned-hex-corow-arbitrary-c.md); the geometry treated here is non-co-row.
