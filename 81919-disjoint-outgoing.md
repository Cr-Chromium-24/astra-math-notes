# No touching outgoing seams, and at least nine seams at a saturated center (81919)

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Work in the purified dense-open sample. At an active center $p$ take **all** full [node seams](81919-recursive-successor.md), once each. An incidence goes from the center to **either** endpoint, including an inactive one. Call a center **saturated** if every dense-open six-slot chart has three active slots, meaning lists $1j$ with both labels supported at $p$.

**Theorem.**

* At a fixed center the distinct full seams are pairwise disjoint, even at their endpoints.
* A center supporting all five non-6 hues is saturated. Here and throughout, “center” requires at least one node.
* A saturated center has $3m$ full seams, for an odd integer $m\ge3$. It therefore has at least **18 distinct terminal sites** and at least **9 distinct active successors**.

No minimality, distinctness at later generations, or global exclusion of the mask is assumed or asserted.

## 1. Complementary-pair gap

The following elementary extension of the [same-phase gap](same-phase-alternator-gap.md) requires no palette restrictions. Suppose two fixed hues $a,b$ alternate at each of two centers and are **complementary** there: on generic charts exactly one is present at each position. The centers cannot be at separation $\sqrt3$.

Indeed put the centers at $0,d=\sqrt3$, write $e_t=\exp(it)$, and let $H_0(t),H_d(t)$ be the two membership bits for $a$. For generic angles with
$$
                    e_t+e_s+e_u=d
$$
we have $H_0(t)=H_d(s)$. Otherwise the two rim points $e_t,d-e_s$ share hue $a$ (bits 1,0) or $b$ (bits 0,1), using the antipodal flip at the second center. They are unit apart on open arcs. At least one incidence is transverse, since collinearity of all three summands would give length 1 or 3. This is impossible by genuine approximation and unit-distance brackets.

Permute the three summands. The six equalities connect all six bits at the two centers and three angles (the bipartite graph on two copies of three slots with the diagonal deleted is a cycle). In particular $H_0(t)=H_d(t)$. Such triples occur densely in $t\in(-\pi/2,\pi/2)$: the other angles are
$$
           \arg(d-e_t)\ \pm\arccos(|d-e_t|/2),
$$
continuous and nonconstant on every open subinterval, since a fixed summand would leave a fixed point at unit distance from an entire arc about zero and force $d=1$. Thus by local constancy and both bits flipping under the $60^\circ$ shift, equality holds at all common generic absolute bearings. The same-phase gap excludes distance $\sqrt3$.

## 2. Finite angular tests

Use the [standalone replay](verify-81919-disjoint-outgoing.js), with the ordinary chart rules, tangent test, and graph mergers of [branching, §1](81919-branching.md), without any no-branching cap. In particular a singleton tangent hue in one word cannot occur in **any** actual word there or at any known unit witness. The through-1 cycle sites considered here all have unit witnesses in hue 1, so the usual $456$ exclusion at $145$ and $1456$ applies. The replay includes supports of size three at terminals.

For a center supporting the five non-6 hues, 616 merged states admit a word with an active slot. Every such word has three active slots. For all 33,840 ordered word pairs there with first word active and second word not three-active, some singleton tangent hue in one occurs in the other. This proves saturation at these centers.

Suppose two seams touch at $x$ on the circle about $p$. They cannot have the same companion by full-component uniqueness, and their interiors cannot overlap by density of exact pieces. Thus we have a switch from $1j$ to $1k$, $j\ne k$, with both labels supported at $p$. Neither $1j$ nor $1k$ is a robust edge at $p$. Two further non-6 neighbors of 1 are needed for its robust cycle, so $p$ supports all five non-6 labels and is saturated. At $x$ both $1j,1k$ are on robust cycles by [literal endpoints](double-arc-literal-endpoints.md). There is an $F_1$ through-arc at $x$, so **no** word about $x$ may contain 1: a witness can be chosen transverse to the through-arc.

Write $W$ for the word about $p$ indexed from the bearing toward $x$ and $V$ for the word about $x$ indexed from its reciprocal bearing, with equal angular offset. Keep only three-active $W$ and 1-free $V$. Reject singletons contradicted by the other center's support. Proceed as in the joint pruning of [branching, §2](81919-branching.md), with the following complete list of further tests:

1. Every word needs a partner at arbitrary generic offsets with $W_m\cap V_{m+3}=\varnothing$ for all $m$ by transverse contact. Intersect the adjacent slot unions over each word family to get guaranteed alternators. Any common alternator must agree on support at the two centers by the [reciprocal switch](reciprocal-switch-single-hue.md).
2. For local pairs near the bearing, require the same disjointness, $W_0$ fitting the support and robust graph of $x$, $V_0$ similarly fitting $p$, and agreement of $W_0,V_0$ on common alternators. Require $W_0$ equal to $1j$ or $1k$, each choice occurring among the candidates. A common alternator supported at both centers must have both bearing values possible.
3. If a hue is forced in $W_1$ or $W_5$ on those local pairs, it gives a through-arc transverse to its unit contact with $x$, so it cannot be supported at $x$. A hue forced in $W_0$ makes a through-arc at $x$, so it is absent from every word about $x$. Do the reciprocal tests as well. Iterate to stability.

These deletions are necessary by dense simultaneous charts and closedness. Every surviving state pair has **both** of these properties: each remaining $W$ uses the same companion at its three active slots, and the remaining two non-6 hues outside $1jk$ alternate complementarily at $x$. Here the companion can depend on $W$.

| $jk$ up to symmetry | center candidates | terminal candidates | surviving state pairs |
|---|---:|---:|---:|
| 23 | 59 | 15 | 20 |
| 24 | 82 | 26 | 54 |
| 45 | 39 | 37 | 48 |

Rotate the proposed switch about $p$ by $120^\circ$. At the rotated point, the same switch from $1j$ to $1k$ occurs by the first property, density, and closedness. More explicitly the two rotated open half-arcs have the prescribed common labels and dense exact pieces, and neither common component can continue through the point onto the other half-arc. They therefore supply another switch of two full seams. Applying the second property there gives the same complementary pair of hues as at $x$. The switches are at distance $\sqrt3$, contrary to §1. This proves disjointness.

## 3. Incidences and the saturated count


At a saturated center the hue-1 bit alternates on generic charts. Its pure one intervals are exactly the interiors of the full outgoing seams: every generic 1 slot supplies a node, exact pieces are dense on each full seam, and these are pairwise disjoint closed arcs. The family is finite, since the distinct endpoints are through-1 cycle sites in a compact disk and [locally finite by the through-1 packing bound](81919-one-step-alternator-packing.md). There are both one and zero intervals. In a generic interval of length $\kappa=\pi/3$ with generic endpoints the number $m$ of bit changes is odd. Translation by $\kappa$ exchanges the bits and preserves the set of changes, giving $6m$ endpoints and $3m$ seams. If $m=1$ the endpoints would be evenly spaced by $\kappa$, contrary to [strict length](81919-strict-seam-length.md). Each seam has an active endpoint by [indefinite succession](81919-square-exit-impossible.md).
