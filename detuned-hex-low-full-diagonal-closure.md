# Complete low central transverse exclusion for the three hex stocks

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use fine coordinates $(a,b)$ for the physical point $(a+b e^{i\pi/3})/2$, so physical unit separation is $Q(a,b)=a^2+ab+b^2=4$. Stocks use all closed hexagons $\max(|a|,|b|,|a+b|)\le1$ at the respective phase centers
$
 A:(0,0),\qquad B:(1+\epsilon,0),\qquad C:(\alpha,1),\qquad
 \alpha=(1+\epsilon)/2,\quad t=1-\alpha,
$
plus the common translations $(2i,2j)$. A and B each assign four distinct hues by index parity $2(i\bmod2)+(j\bmod2)$. There is one common alphabet of six. Each actual C tile has its own initially arbitrary hue; no bound on the number of its distinct hues and no periodicity of C or of the pointwise selector is imposed. The selector may use any offer from closed tiles even at their seams.

**Theorem.** There is no ordinary or weak measurable proper selector for this fixed central transverse family at any $0<\epsilon\le\sqrt5-2$, for any of the stated A/B hue matchings and arbitrary C labels. With the separately established strict-high-shift exclusion, this covers the whole central line $0<\epsilon<1$. This is not an exclusion for arbitrary three-stock phases or for arbitrary plane colorings. In particular no all-matching claim is made at $\epsilon=0$ or $1$.

The proof below gives two exact parameter-moving gates and a four-motif finale, and records all needed dependencies for the full matching census. Index parity is the group $\mathbb F_2^2$ with $e=(1,0)$, $f=(0,1)$, $g=e+f$ (numerically 2, 1, 3). Addition of subscripts refers to parity; actual native translations still retain their integer indices.

## 1. Two universal gates whenever a primary match has diagonal offset

The closed A/B complement has two strict C-only holes per native cell
$
 T_-=\{(x,1-y):0<y<x<\epsilon\},\qquad
 T_+=\{(1+u,1+v):u,v>0,\ u+v<\epsilon\}.
$
Each lies entirely in $C_{00}$'s open hex. The strict $A_{00}$-only cap is $P=\{-t<a<\epsilon,\ \epsilon<a+b<\alpha\}$, and the strict $B_{00}$-only cap is $P_B=(2\alpha,0)-P$. These shapes, established from horizontal native sections in the [central cap reduction](detuned-hex-transverse-central-large-exclusion.md) or the [same-four low-shift proof](detuned-hex-transverse-same-four-all-shifts.md), are used only through actual strict points inside them. Comparing closure vertices with strict inequalities $Q<4<Q'$ produces actual exact unit neighbors by perturbing inside the relevant convex open donor and interpolating there.

**Left gate.** Put
$
 a_L=(13-2\sqrt{22})/5,\qquad z_L=(a_L+\epsilon/2,9/5).
$
One has $.72<a_L<.724$ because $4.69<\sqrt{22}<4.70$. At $z_L$ the two primary local vectors are $(a_L+\epsilon/2,-1/5)$ in $A_{0,1}$, $(a_L-1-\epsilon/2,-1/5)$ in $B_{0,1}$; both are strict. The C gap in $a$ is $(\alpha+1/5,\alpha+1)$, and the probe is strictly within it. The only raw offers are $A_f,B_f$. The B-only cap $P_B+(-2,4)$ of $B_{-1,2}$ has near closure vertex $(-t,3)$ and far vertex $(-1,4)$: the first vector from the vertex to $z_L$ is $(a_L+.5,-1.2)$, of opposite signs and magnitudes below 2; the second has squared norm $>Q(1.72,-2.2)=4.0144>4$ by horizontal monotonicity. Thus an actual unit neighbor's hue is $B_e$. There is also an actual unit neighbor in $T_++(2,0)$ (a C-only hole of $C_{1,0}$): its closure vertices $(3,1),(3+\epsilon,1)$ give vectors $(d-\epsilon/2,-.8),(d+\epsilon/2,-.8)$, where $d=(2+2\sqrt{22})/5$ and $Q(d,-.8)=4$. On this horizontal interval $Q$ strictly increases, so the signs are strict for $\epsilon>0$.

**Right gate.** Put
$
 a_R=(17-2\sqrt{22})/5,\qquad z_R=(a_R+99\epsilon/100,11/5).
$
Here $1.52<a_R<1.524$. The primary local vectors are $(a_R+.99\epsilon-2,1/5)$ in $A_{1,1}$, $(a_R-1-.01\epsilon,1/5)$ in $B_{0,1}$; both are strict because $0<\epsilon<1/4$. The C gap in $a$ is $(\alpha+1,\alpha+2-1/5)$, containing the probe strictly. The only offers are $A_g,B_f$. The A-only cap $P+(2,0)$ of $A_{1,0}$ has far vertex $(2+\epsilon,0)$ with vector $(x,-2.2)$ from the probe, $x=2-a_R+.01\epsilon<.483$ and $x>0$. On this range $Q(x,-2.2)$ strictly decreases in $x$, giving $Q(x,-2.2)>Q(.483,-2.2)=4.010689>4$. Its near vertex $(2-t,1)$ has vector $(1.5-a_R-.49\epsilon,-1.2)$, of squared norm less than $Q(.15,1.2)<4$ by the absolute-coordinate bounds. This gives an actual unit neighbor of hue $A_e$. The vertices $(3,3),(3+\epsilon,3)$ of $T_++(2,2)$, in $C_{1,1}$, give vectors $(d-.99\epsilon,.8),(d+.01\epsilon,.8)$ with $d=(2\sqrt{22}-2)/5$ and $Q(d,.8)=4$. Again strict monotonicity gives a true unit neighbor in the actual open hole.

Now assume a shared primary match $B_v=A_{v+g}$. Translate the left gate to each actual index shift of parity $v+e$. Its pure B neighbor then deletes its A offer, so its actual C neighbor at parity $v$ cannot have the other offer $B_{v+g}$. Translate the right gate by parity $v+f$: its pure A neighbor deletes its B offer, so the actual C neighbor at parity $v+e$ cannot have $A_{v+e}$. Apply both statements after the isometry
$
                           J(a,b)=(2\alpha-a,-b).
$
It interchanges A/B and leaves primary parities unchanged (indices are negated), but flips the vertical C parity $f$ (C index becomes $(-i,-j-1)$). The diagonal match under swapped roles has primary parity $v+g$. The reflected left and right gates therefore forbid $A_v$ at C parity $v+e$, and $B_{v+f}$ at C parity $v$, respectively. Altogether:
$
\boxed{\quad B_v=A_{v+g}\quad\Longrightarrow\quad
   C_v\text{ excludes }B_{v+g},B_{v+f},\qquad
   C_{v+e}\text{ excludes }A_v,A_{v+e}.\quad}
$
Each implication is per actual C tile, by a corresponding actual translated test, not just a restriction on periodic assignments.

These two gates already also expose two previously unresolved pairs from the [earlier domain table](detuned-hex-low-non-aligned-primary-shadows.md): for $B=2415$, that table fixes $C_{1,0}=4$ and $B_e=A_f=1$, so the left gate forbids the two raw offers 1 and 4. For $B=0245$, the table fixes $C_{1,1}=3$ and $B_f=A_e=2$, so the right gate forbids 2 and 3. Their J-equivalent cases are $2450$ and $0415$: after J, normalize the new A $= B$ word to 0123. The new B words are respectively 4205 and 0415; 4205 becomes 2450 after common index translation by $e$, restoring A by parity xor $e$, and exchanging names 4 and 5. These transformations preserve arbitrary C assignments and selectors.

## 2. Closing the last three words by the diagonal gains

All pre-gate domains in this table come from [the earlier exact cap-shadow and binary chart theorem](detuned-hex-low-non-aligned-primary-shadows.md). The entries mean allowed hue sets per actual tile.
$
\begin{array}{c|c|c|c}
 B&\text{prior C domains, order }0,1,2,3&\{v:B_v=A_{v+g}\}
       &\text{after the new gates}\\\hline
 3415&0245,\ 0134,\ 0245,\ 1235&\{0,2\}&C_2=\varnothing\\
 3245&05,\ 14,\ 05,\ 14&\{0,1\}&C=0154\\
 3450&24,\ 15,\ 24,\ 15&\{0,3\}&C=2541
\end{array}
$
For 3415, $v=0$ deletes $A_0=0,A_2=2$ at C parity 2 and $v=2$ deletes $B_1=4,B_3=5$ there, giving the empty set. The other two computations leave singleton domains for every actual C tile, not merely consistent periodic choices.

For 3245/0154 use one more existing strict two-hole lens, in the [aligned-case note, §4](detuned-hex-low-aligned-primary-elimination.md). Its geometry independent of hues is: $r=(\sqrt{13}-1)/2$, $p=(r+h,2-h)$ with $h>0$ sufficiently small at the given phase. There are only offers $A_{1,1},B_{0,1}$, and $p$ has actual unit neighbors in both $T_-$ at C index $(0,0)$ and $T_++(-2,2)$ at C index $(-1,1)$. Indeed $1<r<3/2$ gives the strict C gap and both strict primary sections. The norms from the left closure vertices $(0,1),(-1,3)$ are strictly far, with excesses $(r-1)h+h^2$ and $(r+2)h+h^2$ respectively; moving those vertices right by $\epsilon$ makes both near for small $h$, since their limit excesses are $-\epsilon(2r+1)+\epsilon^2<0$. Translate this lens by the actual displacement $(2,0)$. Its raw offers become $A_f=1,B_g=5$, and its C-only holes have C parities $e$ and $f$, with respective hues 5 and 1. Both offers are forbidden. No claim about row bits or periodic selected colors is used.

## 3. Four static unit paths for B3450/C2541

For the first path only, one needs a forced binary chart fact. On the strict upper $K=\{\epsilon<a,\ 0<b,\ a+b<\alpha\}$ at any index parity $0$ or $g$, the raw choices in this word are $A_v,B_v$ in $\{0,3\}$ and swap after the exact unit translation $(-2,2)$ between the two parities. Two nonparallel out-and-back returns, varying the angles of the two return steps as usual, give local even-path constancy within each open chart. The hue is constant on each connected K. An A-only anchor excludes the other hue: at $(\epsilon+h,2h)\in K$, the cap $P+(-2,2)$ at A parity $g$ has near vertex vector $(-2-h,2-2h)$, with squared norm $4-2h+7h^2<4$; its far vertex approaches vertical gap 3, hence has squared norm $>4$ for small $h>0$. So K is forced to its A role at parity 0 and also at parity $g$ by the unit edge. After swapping A/B in the same geometric calculation and applying $J$, the reflected K charts at those parities are forced to their actual B roles (the same shared 2-cycle). This is a forced finite-walk statement, not an assumed selection rule elsewhere.

A site $(i,j)$ in the table below is the actual fine point $((10i+1)/70,(10j+3)/70)$. These are not native tile indices. The left-to-right arrows are true unit edges, and each subsequent point loses the hue forced at its predecessor. All listed raw hue lists are strict geometric offers. A parenthesized singleton marks a proven K restriction rather than a geometric singleton.

| Parameter regime | Path with raw lists |
|:---|:---|
| $0\le\epsilon<1/70$ | $(118,-57):03\ (3)\to(102,-47):34\to(86,-41):14\to(70,-35):12\to(60,-19):12\to(46,-5):12\to(30,5):23\to(14,15):03\ (3)$ |
| $1/70\le\epsilon<11/70$ | $(91,-30):3\to(75,-20):34\to(59,-14):14\to(43,-8):01\to(27,2):0$ |
| $\epsilon=11/70$ | $(35,21):5\to(19,27):25\to(3,33):23\to(13,17):3$ |
| $11/70<\epsilon\le1/4$ | $(63,-2):3\to(47,8):34\to(31,14):14\to(15,20):1$ |

The left endpoint of the first path, after $J$ and subtraction of the actual native center $(-16,8)$ of parity 0, has K coordinates $(9/70+\epsilon,7/70)$; its forced original hue is $B_0=3$. The right endpoint relative to the actual center $(2,2)$ has K coordinates $(1/70,13/70)$ and hue $A_g=3$ throughout the first interval (strictly excluding $1/70$ here). The successive forced predecessor hues along the four paths are $3,4,1,2,1,2,3$; $3,4,1,0$; $5,2,3$; and $3,4,1$, each contradicting the indicated last list. In the first row the $\epsilon=0$ endpoint refers only to these fixed stock words, not to the arbitrary-C forcing from the other sections.

Exact replay [verify_detuned_hex_low_3450.py](verify_detuned_hex_low_3450.py) checks all 13 rational representatives with strict list membership. The listed-site $a$ and $a+b$ residues are $(1+10r)/70,(4+10r)/70$ for $0\le r\le6$. Thus potential moving B/C side changes $a,a+b\in\mathbb Z+\epsilon$ or $\mathbb Z+\alpha$ occur in $[0,1/4]$ only at the cuts $0,1/70,4/70,11/70,12/70,14/70,1/4$, where the extreme endpoints are included unconditionally. All ordinate sides and A sides are fixed, and each of the seven cuts is checked directly, not identified with its neighboring interval. The replay tests closed-tile exclusions against the only possible nearest axial center per stock without ties; every indicated unit edge has $(\Delta i)^2+\Delta i\Delta j+(\Delta j)^2=196$. A separate V8 integer-only replay passed all 13 exact inputs and all path deductions.

## 4. Full low matching census and limits

One never needs to enumerate all arbitrary C assignments. The A/B singleton-cap contact with gain $f$ first forces $B_v\ne A_{v+f}$ for every parity, as in [the baseline cap argument](detuned-hex-transverse-same-four-all-shifts.md). Normalize $A=0123$. If the primary union has four labels, [the established same-four theorem](detuned-hex-transverse-same-four-all-shifts.md) already excludes it on this interval. The remaining injective B words use a fixed alphabet of six and at least one name outside 0123. For each common index translation by parity $s$, after re-normalizing A, the transformed B word at $v$ has old value $B_{v+s}$ with old names below 4 xor'ed by $s$; names 4 and 5 may also be swapped. Taking the lexicographically least of these eight possibilities gives exactly the following partition into 26 representatives. This enumeration can be replayed by the [aligned census checker](verify_detuned_hex_low_aligned.py); it does not need to quotient by J in advance.

| Cases | Exact exclusion |
|:---|:---|
| 0124, 0145, 0243, 0324, 0425, 0453 | [Aligned-match corner and completion gates](detuned-hex-low-aligned-primary-elimination.md) |
| 0214, 0341, 0345, 0451, 2304, 2314, 2410, 2451, 3214 | [Horizontal and diagonal match shadows, with binary-chart cycles](detuned-hex-low-non-aligned-primary-shadows.md) |
| 2345 | [Phase-tracking binary ribbon gate](detuned-hex-low-2345-ribbon-gate.md) |
| 2405 | [Four finite unit motifs](detuned-hex-low-2405-four-motifs.md) |
| 0241, 0314 | [Three finite motifs avoiding all still-variable C tiles](detuned-hex-low-0241-0314-witnesses.md) |
| 0245, 0415, 2415, 2450 | The two universal gates, §1 |
| 3245, 3415, 3450 | The universal gains, two-hole lens, and final paths, §§2–3 |

For $\sqrt5-2<\epsilon<1$ the [strict high-shift cap classification](detuned-hex-transverse-central-large-exclusion.md), the [exact intermediate unit-peeling atlas](detuned-hex-transverse-unit-peeling-atlas.md), and the [affine star extension](detuned-hex-transverse-affine-extension.md) supply the distinct high-shift argument. No high-shift singleton-gain comparison is used to cover the boundary $\epsilon=\sqrt5-2$ here.

Every exclusion at a fixed $\epsilon>0$ gives a finite strict witness: cap contacts are actual interior edges; a K constancy assertion at a needed site expands into ordinary finite paths to a strict anchor; and the necessary C-domain inference is made on only finitely many actual tiles for each contradiction. Even where actual C labels are unknown, the relevant finite domain exclusions compile to finitely many clauses on those names. Generic sufficiently small common rigid motions preserve strict geometry and satisfy simultaneously all offer/weak properness constraints at the finitely many sites and edges by pose reanchoring. This gives the weak result and local stability under small changes of the two stock translations at fixed positive phase. It does not address unrestricted six-colorings of the plane.
