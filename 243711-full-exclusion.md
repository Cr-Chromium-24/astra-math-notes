# Exclusion of the sixteen-palette list 243711

**Theorem.** In every proper unit-distance coloring of the real or real-algebraic plane by labels $1,\ldots,6$, some unit equilateral triangle has unordered palette
$$
                         235,\quad246,\quad356,\quad\text{or}\quad456 .
$$
The labels can be permuted arbitrarily. Equivalently, even containment in the sixteen-triple list obtained by deleting these four palettes is impossible. This list has mask $243711$ when triples are ordered lexicographically from bit zero.

## 1. The three possible patterns about a cycle through 1

Suppose the four palettes are absent. Use [ordinary transfer and dense opening](closed-list-palette-dense-open.md) with the same allowed list and no spatial restrictions. In the resulting real-plane sample let $O_i$ be the genuine opens of dense union and $F_i=\overline{O_i}$. A genuine point cannot be unit from its own closed hue, by common translation. Hence distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one: the bracket persists under genuine approximation. In particular a component of $F_i$ has diameter at most one, and a unit contact transverse to the interior of a same-hue arc is impossible.

At $p$, let $G_p$ have vertices the supported labels, and an edge $ij$ if every neighborhood of $p$ contains a nondegenerate compact continuum in $F_i\cap F_j$. The continuum need not contain $p$. Each edge locus is closed. Write $L_i$ for the graph of pairs $ab$ making an allowed palette $iab$.

The graph $G_p$ is a subgraph of
$$
                    H=\{13,14,23,24,25,26,35,46,56\}.
$$
Indeed $L_2,L_5,L_6$ with label 1 deleted are respectively $34,36,45,56$, $24,26,34$, and $23,25,34$, all bipartite. Thus $12,15,16$ cannot occur by the [bipartite outsider bound](guard-global-cone-six-contacts.md). For the other omitted edges $34,36,45$, the common links on the remaining labels are $12,15,16$, $12,14,15$, $12,13,16$, respectively, all stars. Apply the [common-star obstruction](common-star-no-genuine-support-continuum.md).

On the circle of radius one about $p$, use open angular charts where the exact support lists are locally constant simultaneously at all six shifts by $\kappa=\pi/3$. These charts are dense, by removing the finitely many relative boundaries of closed supports and their shifts. A list is a singleton, an edge of $H$ or $256$. Indeed every pair on an open arc must be a robust edge at its interior points. Of the triangles $235,246,256$ of $H$, the first two have star-contained common links on the other labels, and $H$ has no four-clique.

Assume now that $G_p$ has a simple cycle through 1. Its two neighbors there must be 3 and 4. In particular $G_p-1$ contains a path from 3 to 4. For consecutive slot lists $X,Y$ the following are necessary:

* They are disjoint by transversality, and neither can be a singleton from $134$.
* For each $ij\in G_p$, some $x\in X,\ y\in Y$ make both $ixy$ and $jxy$ legal. Indeed use [true wheels on shrinking witnessing continua, §1](common-star-no-genuine-support-continuum.md), keeping the two upper lists by the closedness of absent labels. Translation realizes either root label separately with the same genuine rim labels.

Here is the entire row calculation. For a pair $ij$, let $B_{ij}$ be the unordered pairs $xy$ making both triangles legal. A row passes $ij$ exactly when it splits some pair from $B_{ij}$ across its two slots. In particular
$$
 B_{13}=\{24,26,45,46\},\qquad B_{14}=\{23,25,35,36\}.
$$
Neither $13$ nor $14$ can itself be a slot, since that prevents a completion of its own edge. A $256$ slot would leave only these two pairs or singletons from $134$, so is also impossible. Splitting both displayed sets among the remaining disjoint lists gives the eight rows below, up to slot exchange. The second column keeps each edge of $H-1$ that passes the same test separately. No exclusion based on any further singleton is needed.

| $X:Y$ | Possible edges in $G_p-1$ | Can connect 3 to 4? |
|---|---|---|
| $2:56$ | $35,46$ | no |
| $23:6$ | $24,35$ | no |
| $23:46$ | $24,25,26,35,56$ | yes |
| $23:56$ | $24,35,46$ | no |
| $24:5$ | $23,46$ | no |
| $24:35$ | $23,25,26,46,56$ | yes |
| $24:56$ | $23,35,46$ | no |
| $35:46$ | $23,24,25,26,56$ | yes |

No two surviving rows can occur at one center, since the intersection of their possible edge sets has no path from 3 to 4. Thus there is one fixed pattern
$$
                   35:46,\qquad 23:46,\qquad\text{or}\qquad24:35
$$
at $p$. Its two lists alternate under the $60^\circ$ shift on all generic charts. In particular **both 3 and 4 alternate**, and neither displayed pair is robust at $p$ itself.

## 2. Two centers are impossible

By the [two-cycle-point theorem](two-distinct-cycle-points.md), some connected component of $F_1$ contains two distinct centers $p,q$ with simple robust cycles through 1. Here one uses the plane non-five theorem in the real representative: a generic translation of a finite non-five-colorable unit graph into the genuine opens supplies a genuine 1 site seeing all other hues. The [one-alternator gap](one-alternating-hue-unit-gap.md) for hue 3 and the component diameter bound give $|p-q|=1$.

Both lists of the pattern at $p$ must occur arbitrarily close to the bearing toward $q$. Otherwise only one of the lists occurs on nearby generic charts. Its shift by $60^\circ$ gives a through-arc of the other list at the equilateral apex on $pq$, by density and closedness. That list contains 3 or 4, supported also at $q$, contradicting the transverse unit contact from $q$. Consequently **both displayed pairs at $p$ are robust edges at $q$**, by taking arbitrarily close open pieces. The same holds with $p,q$ exchanged.

Since a pattern excludes its own displayed pairs, the two patterns cannot share a pair. The only possibility is therefore $23:46$ at one center and $24:35$ at the other. Choose a generic absolute bearing displaying $23$ at the first center, generic also at the second and not parallel to $pq$. The second list is either $24$ or $35$, each intersecting $23$. The two rim points in that bearing are unit translates and lie in open arcs of a common hue, with the contact transverse. This is impossible, completing the proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
