# A missing balanced split forbids a fully supported side with all its possible contacts

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Let a measurable weak proper coloring of the plane by six labels have disjoint genuine fine opens $O_i$ with **dense** union, and write $F_i=\overline{O_i}$, $S(p)=\{i:p\in F_i\}$. Suppose a balanced split $P\mid Q$, each side of size three, is missing: almost no unit-equilateral pose has palette $P$ or $Q$. Let $H$ be any upper graph on the six labels for continuum contacts: whenever $F_i\cap F_j$ contains a nondegenerate compact continuum, $ij$ belongs to $H$. Let $G(p)$ be the robust graph on $S(p)$: an edge requires such a continuum in **every** neighborhood of $p$, not necessarily containing $p$.

**Side obstruction.** At no point $p$ can both conditions hold:
$
              P\subseteq S(p),\qquad E(H[P])\subseteq E(G(p)).
$
The same holds for $Q$. In particular a robust triangle on either side is impossible, even when the common three-root link is not contained in a star. A robust cycle containing all three labels of a side and all the upper graph's edges on that side is likewise impossible. Extra support vertices or robust edges do not affect this test.

## 1. A connected distance-image argument

There is no unit contact between a genuine $i$-point and $F_i$. Indeed approximate the closed endpoint by a genuine $i$-point and translate the open endpoint by the same small amount, contradicting weak propriety with open pose margins.

Let $I$ be any nonempty set of labels and $C\subseteq\bigcap_{i\in I}F_i$ a connected set with more than one point. Then for every $p\in C$,
$
                     S(p,1)\subseteq\bigcup_{j\notin I}F_j ,
$
where $S(p,1)$ denotes the unit circle. To see this, take a distinct $q\in C$. Every open window meeting $S(p,1)$ contains a point $y$ on it with $|y-q|\ne1$, since the two circles have at most two common points. Perturb $y$ radially about $p$ inside the window, to the side of radius one opposite the distance to $q$, preserving the latter strict inequality. Thus on a whole smaller open ball the distances to $p,q$ strictly straddle one. For every site of this ball, the distance image of $C$ is connected, so that site has a unit neighbor in $C$. The ball contains no genuine hue of $I$. By density it meets some $O_j$ with $j\notin I$. Since every window meets the finite closed union on the right, this proves the inclusion without a parametrization or a tangency assumption.

The same inclusion holds at a limit of points lying on such continua for the same $I$: approximate the center and use the same radius vector, then closedness. In particular for a robust pair $ij$ at $p$ it holds with $I=\{i,j\}$. For a single $i\in S(p)$ it holds as well, even without a continuum: a site outside all other closed supports has an open neighborhood in $F_i$; approximating $p$ by genuine $i$ and translating that site within the neighborhood contradicts genuine-to-closed unit noncontact.

## 2. Proof of the side obstruction

The measured split is a binary NAE coloring since a proper monochromatic triangle in the coarsening would have one of the two missing palettes. Apply [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) and the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) to this measurable partition. Each $O_i$ is contained in its own maximal genuine binary phase, hence $F_i$ in the corresponding binary closure. The genuine fine opens need not be conull.

First, $\bigcap_{i\in P}F_i$ contains no nondegenerate continuum. Otherwise §1 puts a full unit circle in $\bigcup_{j\in Q}F_j$, a subset of a single closed binary sign. This contradicts the binary theorem.

Suppose now the two forbidden conditions hold at $p$. There is a nonempty open arc of $S(p,1)$ missing the closed binary sign for $Q$. On this arc every support list is a nonempty subset of $P$. None can be a singleton by §1. Thus the arc is covered by the three relatively closed pair intersections for $P$. Some pair $ij$ covers an open subarc by finite closed Baire, so $ij\in H[P]$. By hypothesis $ij$ is robust at $p$, and §1 requires a literal outside $\{i,j\}$ at each site of that subarc. Hence the whole subarc lies in the threefold support of $P$, which we have just ruled out. This proves the obstruction.

## 3. Alternate proof for the fourteen-face example 243708

The [prior two-wheel exclusion](two-incomplete-wheel-exclusions.md) already treats this mask. Here the side obstruction gives a shorter alternate proof. Use lexicographic triples with bit zero at $123$. The allowed mask $243708$ consists of
$
125,\ 126,\ 134,\ 135,\ 136,\ 145,\ 146,\ 156,\ 234,\ 236,\ 245,\ 256,\ 345,\ 346.
$
An ordinary proper coloring of the real or real-algebraic plane using only these faces would give a measurable weak representative with this same allowed list and dense genuine fine opens by [ordinary transfer](universal-six-palette-transfer.md) and [profile-preserving dense opening](universal-profile-preserving-dense-open.md). The latter's [certificate table](verify_universal_profile_preserving_dense_open.py) contains the explicit row for $243708$. The argument also applies starting directly with a weak sample, after dense opening.

The split $123\mid456$ is missing. An upper contact graph is
$
               H=\{13,14,23,24,35,46,56\}.
$
Here is a short check using the rooted links $L_i$. The [bipartite-pruning theorem](guard-global-cone-six-contacts.md) removes $ij$ if $L_i\setminus\{j\}$ is bipartite. For the ordered choices $(i,j)=(2,1),(5,1),(6,1),(2,5),(2,6),(3,4)$ the respective pruned links are
$
 \{34,36,45,56\},\quad \{24,26,34\},\quad \{23,25,34\},
 \quad \{16,34,36\},\quad \{15,34,45\},\quad \{15,16,26\}.
$
The first is a four-cycle, the others paths. Finally $L_3\cap L_6=\{14,15\}$ and $L_4\cap L_5=\{13,16\}$ are stars, removing $36,45$ by the [common-star veto](common-star-no-genuine-support-continuum.md). No claim that every remaining edge is attained is needed.

The [robust-cycle theorem](robust-contact-cycles-closed-cover.md) applies: the $F_i$ cover, and their components have diameter at most one by unit noncontact and the connected distance image from a genuine point close to one end. Thus some $G(p)\subseteq H$ has a simple cycle. But $H$ consists of three internally disjoint paths from $3$ to $4$:
$
                       3\,1\,4,\qquad 3\,2\,4,\qquad 3\,5\,6\,4.
$
Every simple cycle uses two of them. The first two together contain all of $123$ and both edges $13,23$ of $H[123]$. Every other cycle contains all of $456$ and both edges $46,56$ of $H[456]$. Both possibilities contradict §2. This excludes the entire allowed list 243708 and its sublists; it does not exclude every fourteen-face family.

For comparison, the same side criterion applies to masks $90110$ and $98174$. The respective upper graphs by the same two pruning rules are $12,13,25,36,45,46,56$ and $12,14,23,36,45,46,56$. In each graph the triangle $456$ covers one side of the same missing split, and each longer cycle contains all of $123$ and the two edges of that induced path. These are alternate deductions only: the relabelings $134256$ and $125346$ send the masks to $210927\subseteq243695$ and $114667\subseteq245739$ respectively, already under the [old 243695](five-pair-243695-local-opening.md) and [245739](five-pair-245739-supporting-disks.md) exclusions.
