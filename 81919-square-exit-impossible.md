# The square exit is impossible: indefinite common-1 seam succession in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Work in a purified dense-open $81919$ sample, without minima.

**Theorem.** The square exit of [the recursive successor theorem](81919-recursive-successor.md) cannot occur. Hence every node has a successor node. Starting at any selected terminal one obtains a sequence
$$
 (p_n,j_n,L_n),\qquad n\ge0,
$$
with the following properties:

* $j_n\in\{2,3,4,5\}$, $j_{n+1}\ne j_n$. The center $p_n$ supports both $1,j_n$ and has a simple robust cycle through 1. For $n>0$ the cycle can be taken to use edge $1j_{n-1}$.
* $L_n\subseteq F_1\cap F_{j_n}$ is a closed arc about $p_n$ of radius one and positive length strictly less than $\pi/3$. It is the full common component of an open piece of exact support $1j_n$.
* $p_{n+1}$ is an endpoint of $L_n$. Both endpoints bear simple robust cycles using $1j_n$, and the two do not share any alternator.

The sequence is not asserted to be injective. The proof below concerns exclusion of a **local exit**, not exclusion of cycles or of the profile.

## 1. Setup and a pair of genuine tangent sectors

Suppose there is a square exit at $t$. Translate it to zero. Its support is $1456$, with graph precisely $14,15,46,56$. There is a unit witness in $F_1$ at the preceding node's center. We use the facts of [the square argument, §4](81919-two-generation-descent.md): an exact open $45$ arc centered at zero extends to a full common closed arc $L$ of positive angular length at most $\pi/3$; exact pieces are dense in it; and both endpoints bear a simple robust cycle using edge $45$. The components $K_4,K_5$ containing $L$ are on opposite closed radial sides of the unit circle, each containing a point on its strict side by the genuine collars on shortened exact pieces. No $456$ angular slot is possible at $t$.

Write $e_\theta=(\cos\theta,\sin\theta)$, $\kappa=\pi/3$, and $J$ for positive rotation by $\pi/2$. Take a locally constant six-slot chart in the interior of $L$, starting with $X=45$ at $w=e_\theta$. Each adjacent slot $Y$ is $12$ or $13$, by the common-peripheral test for the square. In detail, edge $46$ requires choosing 5 from $X$ and 1 from $Y$; edge $14$ requires 5 and a label 2 or 3. Put $y=e_{\theta+\kappa}$ for the location of the positive adjacent slot.

On narrow punctured sectors around both rays $\pm Jw$, sufficiently near the center, only hues 1 and 6 occur. Indeed a point there has a unit contact on the open $45$ arc, by strict bracketing, excluding genuine 4 and 5. Genuine density then excludes their closures in the open sectors. As $16$ is not robust at zero, each sector is monochromatic in closed support after shrinking: every local robust graph is connected and the absent edge stays absent nearby. In particular the sectors are genuine.

For all sufficiently small $z\in O_6$ one has
$$
                              y+z\in F_1.
$$
In fact $w+z$ has only labels $4,5$ nearby and $y+z$ only labels from $Y$. Perturb $z$ arbitrarily slightly within $O_6$ to make both translated sites genuine, using simultaneous open density. The unit triangle with one genuine 6 and a leaf requires the third label to be 1. Pass to the limit.

The opposite sectors have **different colors**. Two 1 sectors would give a through-line of $F_1$ at zero transverse to the unit witness $y$. Two 6 sectors, using the translation just proved, would give a through-line of $F_1$ at $y$ transverse to the witness zero. In either case strict straddling contradicts noncontact. In particular the chart's slot opposite $45$ cannot contain 1: that arc also gives unit neighbors on both tangent sectors.

## 2. A uniform assignment along the arc

Whether $+Jw$ gives hue 1 or hue 6 is independent of the interior chart chosen. Otherwise the $F_1$ component through zero would include a short segment along $+Je_\theta$ and another along $-Je_\phi$ for interior angles $\theta,\phi$ of $L$. Their projections onto the witness $y=e_{\theta+\kappa}$ have strictly opposite signs, since $|\theta-\phi|<\kappa$ and $0<\theta+\kappa-\phi<2\kappa$. This strictly straddles from $y$.

Reflect and rotate if needed so the first endpoint is $v=e_0$, the interior is at positive angles, and the sector at $-Jw$ is genuine 1, that at $+Jw$ genuine 6. Fix a chart $0<\theta<\kappa$. For the fixed $y=e_{\theta+\kappa}$, we have
$$
                         y\cdot Je_0>0,\qquad y\cdot Jw>0.
$$
No sequence of points of $F_6$ can approach zero in direction $-Je_0$. Otherwise approximate it by genuine $z\in O_6$ retaining this limiting direction. Then $y+z\in F_1$ is strictly closer than one to zero, but farther than one from a fixed sufficiently small $-rJw$ joined to zero in $F_1$. Conversely no sequence of $F_1$ can approach zero in direction $+Je_0$: it would strictly straddle the segment $y+[0,r]Jw\subset F_1$, obtained from the genuine 6 sector by translation.

For the other two hues exchange 4 and 5 if necessary so $K_4$ lies on the inside, $K_5$ on the outside. A close point of $F_4$ has distance at most one to $w$, by comparison on $K_4$ with its fixed strict interior point. A close point of $F_5$ has distance at least one to $w$ by the analogous comparison on $K_5$. Since $w\cdot Je_0>0$, directions $-Je_0$ for $F_4$ and $+Je_0$ for $F_5$ are impossible as well.

In short, at the reciprocal site $x_\delta=v-R_\delta v$ on the unit circle at $v$, the limiting directions for positive and negative offsets are $-Je_0$ and $+Je_0$. Thus for all sufficiently small nonzero offsets
$$
        S(x_\delta)\subseteq
        \begin{cases}15&\delta>0,\\46&\delta<0.\end{cases}             \tag{1}
$$
Both conclusions apply to the full closed supports, not just genuine labels.

## 3. Incompatible views of the endpoint

Use the [standalone replay](verify-81919-square-exit-impossible.js). At either center use ordered adjacent lists as in [the recursive proof, §2](81919-recursive-successor.md): singleton outside the center support, pair in $H=K_5+\{46,56\}$, or $456$; adjacent lists disjoint; each robust edge has a common legal peripheral choice. At $t$ also exclude $456$. The replay does not need the additional guard adjacency rule. On a full cyclic word apply the same bilateral tangent test $T_i\ne\varnothing$, rejecting a singleton label present anywhere in the word.

At common generic offset $\delta$ put $W_m$ and $X_m$ for the lists at $e_{m\kappa+\delta}$ and $v+e_{m\kappa+\delta}$, respectively. Lists with the same index are disjoint by transverse contact, since the two sites are unit apart and vary along translated arcs. Here $X_3$ is the list in (1).

* **Inside**, $\delta>0$: $W_0=45$, since the site lies in the interior of $L$ and the exact pieces are dense. As proved in §1, $W_3$ omits 1. The possible full $W$-words after the tangent test are $45,12,3,2,3,12$ and $45,13,2,3,2,13$. Require a full $X$-word passing the tangent test and disjointness at each index, with $X_3\subseteq15$.
* **Outside**, $\delta<0$: one can find simultaneous charts arbitrarily close to zero where $W_0\ne45$. Otherwise closedness would extend $L$ through its endpoint. The list $W_0$ must fit $v$: its labels and all pair edges occur in the support and robust graph there, by closedness. Every possible such list contains 2 or 3 (singletons in $1456$ are impossible and the four square edges are excluded as angular pairs by their own common-peripheral tests). Thus $S_v$ contains 4 and 5 and at least one of 2 or 3. For this view keep just indices 0 through 3 of the two words, with the adjacency and disjointness requirements and $X_3\subseteq46$. No tangent test is needed on this side.

Enumerate **unmerged** connected robust graphs on the indicated supports at $v$, requiring a cycle using edge $45$. The counts are:

| candidate graphs | with rows | inside possible | outside possible | both |
|---:|---:|---:|---:|---:|
| 1,566 | 1,467 | 24 | 248 | 0 |

The same graph must permit both views, an impossibility. This excludes the square exit.
