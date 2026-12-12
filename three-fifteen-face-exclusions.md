# Three fifteen-face profiles ruled out by alternating single hues

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** For each row below, an ordinary proper six-label coloring of the real or real-algebraic plane must realize at least one of the five listed unit-equilateral palettes. The same exclusion of the complementary allowed list holds for measurable weak colorings. Labels may be permuted arbitrarily.

| Allowed mask | Five forbidden faces | Absent split | Continuum upper graph $H$ |
|---:|:---|:---|:---|
| 122875 | 125, 245, 346, 356, 456 | $125\mid346$ | 12, 13, 24, 25, 34, 36, 46, 56 |
| 229103 | 134, 146, 256, 356, 456 | $134\mid256$ | 12, 13, 14, 25, 34, 35, 46, 56 |
| 243709 | 124, 235, 246, 356, 456 | $124\mid356$ | 13, 14, 23, 24, 25, 35, 46, 56 |

Masks use lexicographically increasing triples of $123456$, starting at bit zero. Each has exactly fifteen faces, six doubled complementary blocks and nine occupied blocks. The proof uses the [alternating-hue obstruction for three circles](three-circles-one-alternating-hue.md) and a [standalone verifier](verify_three_fifteen_face_exclusions.js). It uses no lower bound of fifteen on the total number of palettes and does not rule out all lists of that size.

## 1. Single-center states

Suppose the allowed list of one row were possible. Use [same-list ordinary-to-weak transfer](universal-six-palette-transfer.md), followed by the [same-list dense-opening theorem](universal-profile-preserving-dense-open.md); the latter's [certificate table](verify_universal_profile_preserving_dense_open.py) includes explicit rows for all three masks. Only the latter step is needed for a weak input. Write $O_i$ for the genuine fine opens of the resulting sample, $F_i=\overline{O_i}$ and $S(p)=\{i:p\in F_i\}$. Their union of opens need only be dense. A genuine site in $O_i$ is not unit from $F_i$, by approximation and translation. In particular a short arc in $F_i$ cannot have a unit contact at its interior with another point of $F_i$ transverse at the arc: approximate that other site by a genuine one, solving the unit equation on the arc by strict near/far bracketing.

At $p$, let $G(p)$ have vertex set $S(p)$, with edge $ij$ if every neighborhood contains a nondegenerate compact continuum in $F_i\cap F_j$, not necessarily through $p$. Use the local connectedness argument for this graph in [paired circle separation](paired-rainbow-cofaces-circle-separation.md) and the [closed-cover robust-cycle theorem](robust-contact-cycles-closed-cover.md). The latter applies since the components of each $F_i$ have diameter at most one by the connected distance-image argument. There is thus a point $w$ with a cyclic robust graph.

For any triple of root labels, the common residual link of allowed peripheral pairs lies in a star, excluding a common continuum by the [common-star veto](common-star-no-genuine-support-continuum.md). For pairs use that same veto and [bipartite link pruning](guard-global-cone-six-contacts.md): retain only a non-star common link and a triangle in each individual link after deleting the other root. The verifier checks precisely the displayed upper graphs. At every fixed center, on an open dense set of angles the closed fine support list on the unit circle is locally constant and either a singleton or an edge of $H$: remove the relative boundaries of the closed sets, and triple-support loci, which contain no arc. Each list gives a spatial upper-list margin by the absence of the other closed supports.

Enumerate states $t=(S_t,G_t)$ with $|S_t|\ge2$ and $G_t$ a connected spanning subgraph of $H[S_t]$. A row $(x,y)$ describes the lists at two charted directions differing by $\kappa=\pi/3$, in either order. Use only these tests for $R_t$:

* The lists are disjoint by the transverse arc test on the unit chord. A singleton list avoids $S_t$: locally the whole neighborhood then lies in one $F_i$, so translating the endpoint slightly while approximating a same-hue root by genuine points would contradict genuine-to-closed noncontact.
* For each root $i\in S_t$, some choice $a\in x,b\in y$ gives an allowed face $iab$. For each $ij\in G_t$, some one choice works for both $i,j$. For individual roots use dense genuine translations retaining the upper margins. For edges use a small common witness continuum and [genuine wheels](common-star-no-genuine-support-continuum.md) in the angular window, then translate to each root hue retaining the genuine peripheral sites. Choices for different witnesses are independent.

In addition retain the state only if both pure sides of the absent split occur among lists in $R_t$. This is exactly the binary coverage necessity of [the fourteen-palette argument, §1](at-least-fourteen-triangle-palettes.md): the measurable sample gives a binary NAE coloring, [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) provides conull genuine binary opens, and [no closed sign circle](binary-nae-no-closed-sign-circle.md) gives a nonempty open subarc missing each opposite closed sign. Each fine closure is contained in the corresponding binary closure. Only the binary openings must be conull. No adjacent ternary-sign restriction is used.

## 2. A single flag set for both stages

For every surviving state set
$
                 M_t=\bigcap_{(x,y)\in R_t}(x\cup y).
$
Each $i\in M_t$ alternates: on the dense open set of six simultaneous shifted charts about that center, membership of $i$ in the list switches at every shift by $\kappa$, by disjointness. For each cyclic state $t$ the verifier additionally checks that $x\cap M_t$, over the ordered rows, takes just two nonempty, complementary values partitioning $M_t$.

Take $t$ to be the state of $w$. At a common limit of the two angular parts, put $q_j=w+u_{\theta+j\kappa}$, where $u_\gamma=(\cos\gamma,\sin\gamma)$, $j\bmod6$. Such a common limit exists by connectedness because the two nonempty open parts have closures covering the circle. Each of the six bearings is approached by both parts by alternation. In particular every $q_j$ supports all of $M_t$.

Say a list $x$ **fits** a state $u$ if $x\subseteq S_u$ and, when double, $x$ is an edge of $G_u$. Chart lists approaching a site must fit its state for all sufficiently small offsets. Absent supports have spatial gaps, and a nonrobust pair has a neighborhood without a common nondegenerate continuum, whereas each approaching pair list gives a short common arc.

Thus the candidate states $u$ for a hexad site must satisfy:

1. $M_t\subseteq S_u$, and both values of $x\cap M_t$ occur in rows of $R_t$ whose first slot $x$ fits $u$.
2. Some row of $R_u$ has its first slot fitting $t$, by charting near the direction back to $w$.

The first condition already implies at least two supported hues at each hexad site; no singleton state was needed.

## 3. A one-slot intersection test on each directed edge

For neighboring $q,r$ of the regular hexad with states $u,v$, keep the directed match $u\to v$ only when
$
 \mathcal A=\{(x,y)\in R_u:x\text{ fits }t,\; y\text{ fits }v\}
 \quad\text{is nonempty},\qquad
 (S_t\cup M_t)\cap\bigcap_{(x,y)\in\mathcal A} y=\varnothing.
$
Indeed the directions $w-q,r-q$ differ by $\kappa$ up to orientation. Rotate these together by a small offset. A dense open set of offsets gives such rows at $q$. A common hue in the indicated intersection would therefore yield a short arc in that closed fine support **through** $r$ on the circle centered at $q$, by closedness and density on both sides. For a hue in $S_t$ use the same-hue witness $w$; for one in $M_t$ use the other hexad neighbor of $r$, distinct from $q$. Each is unit from $r$ and transverse to the arc by the regular hexagon geometry. This contradicts the arc test. Require the reverse match too, without synchronizing any angles at different centers.

## 4. Exact output and contradiction

| Mask | States | Cyclic seeds | Ordered candidate pairs, summed over seeds | Seeds with any surviving pair | Surviving ordered pairs |
|---:|---:|---:|---:|---:|---:|
| 122875 | 102 | 12 | 7,419 | 11 | 60 |
| 229103 | 101 | 12 | 7,146 | 9 | 54 |
| 243709 | 76 | 10 | 3,248 | 3 | 16 |

For each fixed seed $t$ with any surviving ordered pairs, the verifier checks
$
      \bigcap_{(u,v)\ \text{surviving for }t}\bigl(M_u\mathbin\triangle M_v\bigr)\ne\varnothing ,
$
where $\triangle$ denotes symmetric difference. Choose one hue from this intersection, **fixed before following the six edges**. Membership in the state flag set then alternates around the hexad. Three same-parity centers have this hue as an alternator on their full dense angular charts and form an equilateral triangle of side $\sqrt3$. This contradicts the [three-circle theorem](three-circles-one-alternating-hue.md). No cyclic seed can therefore occur.

As a separate scope check, the verifier takes all 720 relabelings of each of the three masks. Each orbit has size 720 and the displayed representative is least. None of the 2,160 lists lies in the downset of the 21 older masks pinned in [the fourteen-face census, §2](fourteen-palette-frontier.md) and its verifier. This finite comparison is not a claim of priority beyond those named lists.
