# Low central transverse selectors cannot have two aligned shared primary labels

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

A new forced-C shadow rules out every low central transverse matching with at least two same-parity shared hues, even with arbitrary C labels and a completely unrestricted choice of stock at each point. This is independent of the previously eliminated frozen U/V backbone.

Use fine coordinates with unit displacement $Q(a,b)=a^2+ab+b^2=4$. The common native hexagon is $\max(|a|,|b|,|a+b|)\le1$. Put $\alpha=(1+\epsilon)/2$, $t=1-\alpha$, and
$
 A_{ij}=(2i,2j),\qquad B_{ij}=(2\alpha+2i,2j),\qquad
 C_{ij}=(\alpha+2i,1+2j).
$
Both primary rows have four distinct hues on the four index parities; all stocks use a fixed six-hue alphabet. The hue of each actual C tile is otherwise arbitrary, even nonperiodic. A selector may choose **any** offered hue in the union of closed tiles including seams. Normalize $A=0123$, in index parity order $2(i\bmod2)+(j\bmod2)$. An aligned shared hue means $B_v=A_v$ at the same parity, not merely a hue appearing in both stocks.

**Theorem.** For every $0<\epsilon\le\sqrt5-2$, the geometry above has no proper ordinary or weak six-selector when at least two shared primary hues are aligned. Separately, the primary word 3214 also fails throughout the same interval, by the existing G/K chart cycles (§5). The primary union can have four, five, or six labels. The four-label union was already ruled out without any alignment assumption; the new content is for unions five or six. Equality at $\sqrt5-2$ is included; no claim is made at $\epsilon=0$. All witnesses use actual strict open chart sites; the C-tile parity conclusions below are deduced, not assumed.

## 1. Baseline caps and notation

Let $e=(1,0),f=(0,1),g=e+f$ in the index parity group, corresponding to fine displacements $2e,2f,2g$ as physical translations. Subscripts in hue calculations are taken in this parity group; actual witness tiles retain their actual integer indices. The A-only cap $P$ at $A_{00}$ is
$
 P=\{-t<a<\epsilon,\quad \epsilon<a+b<\alpha\};
 \quad P_0=(-t,1-t),\ P_1=(-t,1),\ P_2=(1-2t,0),\ P_3=(1-2t,t).
$
The B-only cap at $B_{00}$ is $P_B=(2\alpha,0)-P$ and its vertex numbers correspond under this inversion. The two open primary holes, each strictly in $C_{00}$, are
$
 T_-=\{(x,1-y):0<y<x<\epsilon\},\qquad
 T_+=\{(1+u,1+v):u,v>0,\ u+v<\epsilon\}.
$
These descriptions follow from the horizontal sections of the native hex: on an upper half-row of height $b\in(0,1)$ the B gap is $(\epsilon-b,\epsilon)$ and C gap is $(-t,\alpha-b)$, giving $P$. The two consecutive A/B center steps are $1+\epsilon,1-\epsilon$, so only the larger gap opens at heights within $\epsilon$ of a common horizontal seam $b=1+2j$, giving the two listed triangles. The C containment is vertexwise with $\epsilon<\alpha<1$.

The caps $P,P_B+(0,2)$ have strict near/far vertex comparison: taking $P_3$ in both prototypes yields displacement $(1-\epsilon,1+\epsilon)$ with $Q=3+\epsilon^2<4$; taking $P_2$ in both yields $(1-\epsilon,2)$ with $Q>4$. Thus $B_v\ne A_{v+f}$ necessarily. Similarly $P$ and $T_-+(-2,2)$, at hole vertex $(0,1)$ before translation, have $Q-4=(\epsilon-1)(\epsilon+3)/4<0$ at $P_1$ and $3(1-\epsilon)^2/4>0$ at $P_0$. Reflection by $J(a,b)=(2\alpha-a,-b)$ exchanges A and B, and changes C parity by $f$ after inverting actual indices. These tests forbid C at parity $v$ from using $A_{v+g}$ or $B_{v+e}$. Throughout, strict signed distances at caps' closure vertices imply the same signs at actual open cap points, and interpolation inside the open convex cap or cap product supplies an exact unit edge.

## 2. A forced-C corner independent of backbone decisions

Use the one point
$
                       p=(-7t/8,1+t/8).
$
It is strictly in $C_{00}$ and $B_{-1,1}$, with no offer from A. In fact let $h=t/8$, so its coordinates relative to $C_{00}$ are $(-1+h,h)$. At this height the relevant primary row is $j=1$ and the previous A section ends at $a=-1$, the next A section starts at $-h$, and $-1<-t+h<-h$. The B section is $(-2t-h,1-2t)$, which strictly contains $-t+h$. Both C inequalities $h>0$ and $2h<t$ give the standard upper left corner, with absolute local coordinates strictly within its hex.

Here are five actual cap-shadow tests. Each row is a near and a far vertex of the corresponding cap, with the asserted values $64(Q-4)$ of the displacement from $p$. Vertex labels are as in §1, before the B inversion and/or the displayed fine translation by the indexed tile's $(2i,2j)$.
$
\begin{array}{c|cc|l|l}
\text{cap tile}&\mathrm{near}&\mathrm{far}&\mathrm{near}&\mathrm{far}\\\hline
 A_{1,0}&0&2&-176t+91t^2&192-368t+91t^2\\
 A_{-1,1}&0&1&-128t+91t^2&3t^2\\
 B_{-1,0}&0&1&-208t+43t^2&48t+3t^2\\
 B_{0,0}&0&1&-128t+43t^2&3t^2\\
 B_{0,1}&3&0&-64-48t+67t^2&80t+43t^2
\end{array}
$
All indicated signs are strict on $0<t\le1/2$ just by the displayed coefficients, so in particular at the low-range endpoints for $t$. Thus whenever $B_g=A_g$, the single B offer at this point is forbidden by the pure $A_{-1,1}$ cap. It follows that C itself must supply the color at the point. The five cap colors consequently forbid the entire B palette and $A_e$ from that C tile's hue: the first, third, fourth and fifth rows supply $A_e,B_e,B_0,B_f$, and the remaining row has $A_g=B_g$.

Apply every actual native lattice translation. If the aligned match occurs at parity $w$, every C tile at parity $w+g$ therefore excludes
$
                      \{B_0,B_1,B_2,B_3\}\ \cup\ \{A_{w+f}\}.
$
Reflect using $J$, keeping the roles and hue tables correctly exchanged; then every C tile at parity $w+e$ excludes
$
                      \{A_0,A_1,A_2,A_3\}\ \cup\ \{B_{w+f}\}.
$
There is no assumption about the colors chosen elsewhere except on the actual singleton caps. In particular, neither the U/V roles nor the selected C half are fixed. If C has the same label as the forbidden B offer at a target, there is simply no lawful offer there, so the exclusion also covers that coincidence.

## 3. Complete list of aligned cases

With primary union five or six, consider all injective words $B$ on $\{0,\ldots,5\}$ satisfying $B_v\ne v+f$. To normalize up to common lattice parity translation $s$, then restore A=0123, place $B_{v+s}$ at $v$ while replacing every old hue $h<4$ by $h+s$, using addition of parities. One may also exchange names 4 and 5. The lexicographically first word in each such orbit gives the following complete list:
$
\begin{array}{ll}
\text{at least two aligned:}&0124,\ 0145,\ 0243,\ 0324,\ 0425,\ 0453;\\
\text{zero or one aligned:}&0214,\ 0241,\ 0245,\ 0314,\ 0341,\ 0345,\ 0415,\ 0451,\\
 &2304,\ 2314,\ 2345,\ 2405,\ 2410,\ 2415,\ 2450,\ 2451,\\
 &3214,\ 3245,\ 3415,\ 3450.
\end{array}
$
For a literal replay use four ordered distinct values $b_0,b_1,b_2,b_3$ from 0 through 5, discard a word if all its values are below 4 or some $b_v=v\mathbin{\mathrm{xor}}1$, then keep it if it is no greater lexicographically than each of its eight translates/name-swaps described above. This enumeration does not quotient by exchanging the geometric roles A and B. It does not claim all 20 latter words are viable.

Apply §2 with every aligned $w$ and §1 with every C parity. The remaining domains are:
$
\begin{array}{c|cccc}
 B&C_0&C_1&C_2&C_3\\\hline
0124&5&5&5&5\\
0145&0125&0134&\varnothing&\varnothing\\
0243&15&5&45&5\\
0324&5&15&45&5\\
0425&4&1&5&3\\
0453&1&4&5&2
\end{array}
$
Each nonempty entry denotes a set of permitted individual names, not an asserted selection. Any two distinct parity classes contain an actual nearest pair: take representatives with index difference $e,f,e-f$ for differences $e,f,g$ respectively. The corresponding fine displacement has $Q=4$, and transporting the same strict $T_-$ point between these two tiles gives a unit edge. Thus a repeated singleton name on two parity classes is impossible. This dispatches 0124, 0243 and 0324; 0145 has empty lists. In the last row, the forced word is precisely $C=1452$, independently of tile choices. The previously proved [checkerboard corner cycle](detuned-hex-checkerboard-corner-cycle.md) excludes this row with no frozen role/backbone hypothesis.

## 4. A two-lobe lens excludes the remaining row 0425

Here the actual forced word is $C=4153$, with $A=0123,\ B=0425$. Let $r=(\sqrt{13}-1)/2$, so $r^2+r+1=4$, and choose $h>0$ sufficiently small (it may depend on $\epsilon$). The point
$
                         z=(r+h,2-h)
$
lies strictly in $A_{1,1}$ and $B_{0,1}$, with no closed C offer. Indeed at this height A's section is $(1+h,3)$, B's is $(\epsilon+h,2+\epsilon)$, and the C gap is $(\alpha+h,\alpha+1)$. As $h\downarrow0$ all these interval memberships have strictly positive horizontal slack because $1<r<3/2<\alpha+1$. Thus the only names are $A_{1,1}=3,\ B_{0,1}=4$.

The holes $T_-$ and $T_++(-2,2)$ have respective left anchor vertices $(0,1)$ and $(-1,3)$, and respective increasing-$a$ vertices at those points plus $(\epsilon,0)$. From the left vertices the squared norm excesses are respectively $(r-1)h+h^2$ and $(r+2)h+h^2$, strictly positive. At the increasing-$a$ vertices, their limits as $h\downarrow0$ are both $-\epsilon(2r+1)+\epsilon^2<0$. Accordingly each actual open hole supplies a unit neighbor of $z$. Their hues are $C_{00}=4$ and $C_{-1,1}=3$. Both offers at $z$ are forbidden, as required. More generally the same lens universally forbids the conjunction that the labels on these two actual C tiles (in either order) cover the pair of available primary hues at its tip. No high-shift cap contact or fixed head-height choice is used.

## 5. One further already-accessible matching, and scope

For completeness the earlier binary G/K cycle property also rules out 3214 without any frozen charts. The strict upper charts are
$
G=\{-t<a,\ 0<b,\ a+b<\epsilon\},\qquad
K=\{\epsilon<a,\ 0<b,\ a+b<\alpha\}.
$
They offer respectively $A_v,B_{v+e}$ and $A_v,B_v$ at index parity $v$, with no C. Draw the partial injection from $v$ to the A parity of the offered B hue if that hue is shared. On each directed cycle the chart is forced to its A offer: the binary choice propagates forward for B and backward for A along a unit parallelogram for a 4-cycle or two out-and-back steps for a 2-cycle. Vary two nonparallel return angles to make the alternative sets open and hence constant on the connected chart. The explicit pure A-cap blockers and the A-chart-to-$T_\pm$ gains are in [the earlier proof, §§2–4](detuned-hex-transverse-same-four-all-shifts.md); this use on a cycle does not require the rest of the partial injection to be defined. The gain from $G$ to C is 0 and from $K$ to C is $e$. Reflected charts, swapping A/B before taking the partial injection, give gains $f$ and $g$ respectively.

For $B=3214$ the four cycle sets (upper G,K, reflected G,K) are $\{2,3\},\{1,2\},\{0,1\},\{1,2\}$. Using their singleton gains and the baseline §1 caps gives C domains $045,\ 05,\ 045,\ 45$. Thus C uses at most three hues. Its strict $T_-$ copies already contain the ordinary triangular nearest-neighbor graph: any three-coloring gives three distinct consecutive colors along a horizontal row, since elementary triangles sharing an edge force equality of their two third vertices, then periodic repetition with period three. Translating the §1 A-to-C edge by fine displacements $(0,0),(4,0),(8,0)$ holds an A hue fixed and sees all three C hues along one actual C row, prohibiting that A hue on C. Four further parity choices imply disjoint palettes, impossible with six hues. This standard finite portion needs only a bounded two-row patch.

Everything used has a finite strict witness, including the earlier binary local transports by compactness over their point and tile variables. Common sufficiently small rigid motions preserve all strict geometric offers, and for weak properness and offer conditions almost every such motion is legal on the finitely many sites and unit edges by pose reanchoring. Hence no boundary convention can avoid the contradictions. The theorem is pointwise in $\epsilon$, with perturbation neighborhoods not required uniform near $\epsilon=0$; the strict finite witness also survives a small perturbation of both stock translations at each fixed $\epsilon>0$ in its stated range.

Beyond the separately established same-four and strict high threshold cases, the remaining low cases within the present normalization are the 19 zero-or-one-alignment words of §3 other than 3214. There is no claim that those cases admit selectors, that a C-free backbone of selected primary roles exists as a true extendible choice, or that this fixed three-stock geometry exhausts geometric possibilities on the plane.
