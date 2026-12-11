# Same-four primary hues cannot be completed by any third-stock labels on the central transverse family

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

In fine coordinates $(a,b)$ use physical position $(a+b e^{i\pi/3})/2$, so a unit displacement has $Q(a,b)=a^2+ab+b^2=4$. The closed native hexagon is $\max(|a|,|b|,|a+b|)\le1$. Take the three stocks of translates with center sets
$
 A:(2i,2j),\quad B:(1+\epsilon+2i,2j),\quad C:(\alpha+2i,1+2j).
$
A and B each have four distinct labels on the four index parities, and here their two palettes are **the same four labels**, with any matching. The C hue of each actual tile is arbitrary, subject only to the total universe of six. No selector periodicity is assumed.

**Theorem.** Put $\zeta=(\sqrt{13}-3)/2$. If
$
          0<\epsilon<1,\qquad \alpha-\epsilon>\zeta,\qquad 1-\alpha>\zeta,
$
there is no ordinary proper or weak measurable six-label selector. In particular when $\alpha=(1+\epsilon)/2$ this covers $0<\epsilon<4-\sqrt{13}$; together with the [central cap reduction](detuned-hex-transverse-central-large-exclusion.md) valid for $\epsilon>\sqrt5-2$, it excludes **every** $0<\epsilon<1$ on that central line for same-four primary palettes. The new obstruction uses genuine two-offer charts rather than additional singleton probes; it is conditional on the shared primary four-hue palette.

## 1. Singleton caps and an A/B matching veto

Write $d=\alpha-\epsilon$ and $d'=1-\alpha$. The open $A_{00}$-only parallelogram is
$
 P=\{\alpha-1<a<\epsilon,\quad \epsilon<a+b<\alpha\}.
$
Indeed it lies strictly in A and at height $0<b<1$ is the intersection of the B gap $(\epsilon-b,\epsilon)$ and C gap $(\alpha-1,\alpha-b)$. The reflection with inversion
$
 J(a,b)=(1+\epsilon-a,-b)
$
swaps A and B and sends the C phase to $\alpha'=1+\epsilon-\alpha$ modulo $2\mathbb Z^2$ with vertical phase 1. It exchanges $d,d'$. Thus the B-only parallelogram at $B_{00}$ is $P_B=(1+\epsilon,0)-P'$, where $P'$ is $P$ with $\alpha'$ replacing $\alpha$.

Use tile-index increments $e=(1,0)$, $f=(0,1)$; a fine displacement $2e$ or $2f$ is a unit vector. The singleton caps force A-to-B relative parity $f$ to be forbidden for shared hues. Compare $P$ and $P_B+(0,2)$. For the source and reflected target closure vertices $(\epsilon,d)$, $(\epsilon,d')$, the displacement is $(1-\epsilon,2-d-d')=(1-\epsilon,1+\epsilon)$ of $Q=3+\epsilon^2<4$. Using the $(\epsilon,0)$ vertex in each cap gives $(1-\epsilon,2)$ strictly far. The two signs can be realized inside the connected open product, giving an exact unit edge.

As in the central-cover geometry, the forced C-only triangles in $C_{00}$ are
$
 T_-=\{(x,1-y):0<y<x<\epsilon\},\qquad
 T_+=\{(1+u,1+v):u>0,\ v>0,\ u+v<\epsilon\}.
$
They are the open holes in the closed primary cover and lie strictly in $C_{00}$ because $\epsilon<\alpha<1$. In particular any point of either triangle and its nearest native lattice translates yield an actual C-only unit triangle. These triangles cannot be colored with only two labels.

## 2. Two genuine binary charts

The following triangles consist of strict two-offer points in $0<b<1$:
$
 G^+=\{\alpha-1<a,\ 0<b,\ a+b<\epsilon\},\qquad
 K^+=\{\epsilon<a,\ 0<b,\ a+b<\alpha\}.
$
The available tiles are $A_{00},B_{-1,0}$ on $G^+$, and $A_{00},B_{00}$ on $K^+$, with no C or other closed tile offer there. This follows from the same C gap $(\alpha-1,\alpha-b)$, the A section $(-1,1-b)$, and the two B sections on its respective sides of the gap $(\epsilon-b,\epsilon)$. Both shapes are connected, open, and translate by the common center lattice. Their lower-row analogues $G^-,K^-$ are obtained by applying $J$ to the upper shapes in the corresponding $\alpha'$ configuration. This description gives actual charts, not just limiting seam points.

Normalize the A hues by parity, so $A_v=v$ for $v\in\mathbb F_2^2$, and write $B_v=\pi(v)$ for a permutation $\pi$. The cap veto says $\pi(v)\ne v+f$. For $K^+$ the two hue offers at index parity $v$ are $v,\pi(v)$; for $G^+$ they are $v,\pi(v+e)$. The latter permutation will be denoted $\tau$. The allowed nonzero displacements of $\pi$ are $e,e+f$; those of $\tau$ are $e,f$. For either permutation, fixed points give a single hue, and every nontrivial cycle is a 2-cycle on one of the two directions or a 4-cycle on their parity square; there can be no triangle in that square.

Here is why a proper ordinary selector must make the **same role choice throughout a connected chart** on any nontrivial cycle. For a permutation cycle written $v\mapsto w$, an exact unit edge to a chart of index $w$ implies that choosing the B hue at $v$ forces the B hue at $w$, since the latter chart's A hue equals the former chart's B hue. In the reverse direction choosing the A hue forces A at the predecessor. For a 4-cycle, realize the four moves by unit translations along the two side directions and their negatives, around an actual lattice parallelogram, returning to the same physical point of the chart. The intermediate sites are all interior in their chart copies. Vary independently the directions of two nonparallel steps, keeping the other steps fixed. The endpoint variation has rank two, and all intermediate sites remain in their respective open charts. Thus the chosen hue persists on an open neighborhood of the starting point (forward for B, reverse for A). For a 2-cycle start instead with two consecutive out-and-back unit walks, using two slightly different, nonparallel outgoing directions to the other open chart. The independent return-angle variations again have rank two and the same implications. The two alternatives are therefore relatively open; connectedness forces one alternative throughout. All these are actual finite unit walks, with no assumption of selector periodicity or measurability.

## 3. Upper charts must use A; lower charts must use B

For each possible B alternative in an upper chart it suffices to block it at **one** point by a unit neighbor in an A-only cap of that alternative's hue. The following explicit witnesses do so. The notation $z$ is the test point in the indicated chart; $h>0$ is sufficiently small. In each line a designated near vertex and far vertex belong to the same shifted open-cap closure:
$
\begin{array}{c|c|c|c|c}
\text{chart}&\text{other A hue parity}& z &\text{A-only donor}&\text{near, far vertices of }P\\\hline
G^+&e&(\epsilon-h,h/2)&P+(2,0)&P_0,P_2\\
G^+&f&(\epsilon-h,3h/4)&P+(0,2)&P_2,P_1\\
K^+&e&(\epsilon+h,h/2)&P+(2,0)&P_2,P_1\\
K^+&e+f&(\epsilon+h,2h)&P+(-2,2)&P_2,P_1
\end{array}
$
Here $P_0=(\alpha-1,1-d),\ P_1=(\alpha-1,1),\ P_2=(\epsilon,0)$. The strict comparisons can be read off as follows:
* In the first line the near $Q$ limit is $Q(1+d,1-d)=3+d^2<4$. The far displacement is $(2+h,-h/2)$, of $Q=4+3h+3h^2/4>4$.
* In the second line the near displacement is $(h,2-3h/4)$, of $Q=4-h+13h^2/16<4$; the far witness has vertical displacement tending to 3.
* In the third line the near displacement is $(2-h,-h/2)$, of $Q=4-5h+7h^2/4<4$. The far limit is $Q(1+d,1)=3+3d+d^2>4$ by $d>\zeta$.
* In the last line the near displacement is $(-2-h,2-2h)$, of $Q=4-2h+7h^2<4$; the far witness again has vertical displacement tending to 3.

All probes obey their strict chart bounds for small $h$. Perturb the two donor vertices to strict near and far cap points and interpolate inside the open cap. The resulting unit neighbor has the other hue. Thus each upper chart is forced to its A hue; a fixed-point chart already offers that hue only. Apply the same argument in the reflected configuration (where $d'$ takes the role of $d$) to force B throughout each lower chart.

## 4. The new forced gains exclude every old name from C

Compare forced A regions with actual C-only triangles. The following three A→C parity gains are now all present:
* **Parity zero:** compare $G^+$ to $T_+$, using $T_+$'s vertex $(1,1)$. As the $G^+$ point tends to $(\epsilon,0)$ the displacement has $Q=3-3\epsilon+\epsilon^2<4$; as it tends to $(\alpha-1,0)$ the displacement has $Q=3+3d'+(d')^2>4$.
* **Parity $e$:** compare $K^+$ to $T_-+(-2,0)$. A near pair is approached at the $K^+$ vertex $(\epsilon,0)$ and $T_-$ vertex $(\epsilon,1)$, giving displacement $(-2,1)$. A far pair is approached at $(\alpha,0)$ and the $T_-$ vertex $(0,1)$, giving $(-2-\alpha,1)$ and $Q>4$.
* **Parity $e+f$:** compare $P$ to $T_-+(-2,2)$. Use $T_-$ vertex $(0,1)$. With $P_1$ the displacement is $(-1-\alpha,2)$ giving $Q=3+\alpha^2<4$; with $P_0$ it is $(-1-\alpha,2-\epsilon+\alpha)$ giving $Q=3+3d+d^2+\epsilon d+\epsilon^2>4$.

In each test the product of strict open host shapes is connected and the limiting signs are strict, so there is an exact interior unit edge. Under $J$ the gains for B are these three parity changes plus $f$, namely $f,e+f,e$, because C is reindexed vertically by a parity flip whereas the primary row is not. Hence a common primary hue at A parity $v$ could occur in C only at $v+f$, while its B parity $w$ would have to be the same as its C parity. This would require $w=v+f$, contrary to the cap veto. Thus C has only the two non-primary hues, contradicting the C-only unit triangle.

The proof ignores every native seam, with all disallowed closed offers excluded at its test sites. In each binary chart the relative-open implication argument only asserts the existence of finite even or directed unit paths between the needed sites; it does not impose topological regularity on a hypothetical selector. Ordinary compactness over the hue variables of sites and of actual C tiles gives a finite inconsistent subsystem of these strict tests. Its finite strict memberships survive a common tiny rigid motion; a.e. such motion makes a weak measurable selector legal at all sites and edges by pose reanchoring. Hence the weak conclusion follows as well.
