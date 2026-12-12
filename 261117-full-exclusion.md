# Exclusion of the sixteen-palette list 261117

**Theorem.** Every proper unit-distance coloring of the real plane or of the plane of real-algebraic coordinates by labels $1,\dots,6$ realizes at least one of
$$
                       124,\quad234,\quad356,\quad456
$$
on a unit-equilateral triangle, with arbitrary simultaneous relabeling. Here $ijk$ denotes an unordered triple. Equivalently, containment in the list $261117$ (lexicographic triples, starting at bit zero) is impossible.

Assume the four palettes absent. Use [ordinary transfer and dense opening](closed-list-palette-dense-open.md) with all spatial admissions unrestricted to obtain a real-plane representative with dense genuine opens $O_i$ and closed supports $F_i=\overline{O_i}$. Genuine edges and triangles satisfy the required laws. A genuine 4 disk exists: a common translation places all vertices of a finite non-five-colorable unit-distance graph inside the dense open union, and one must have hue 4. Such a graph exists by the [plane non-five theorem](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/main.tex) and graph compactness.

## 1. Every cycle using 12 alternates 2

An edge of the robust graph $G_p$ requires a nondegenerate compact continuum of the pair's common support in every neighborhood of $p$. Write $L_i$ for the rooted link at $i$ and $J_{ij}=L_i\cap L_j$ on the remaining labels. These robust graphs are subgraphs of
$$
                H=\{12,15,16,23,24,35,36,45,46,56\},
$$
the complete bipartite graph with parts $134$ and $256$, plus $56$. Indeed for the absent edges $13,14,34$, respectively, the links of $3$ with $1$ deleted, $4$ with $1$ deleted, and $4$ with $3$ deleted are four-cycles. Apply the [bipartite outsider veto](guard-global-cone-six-contacts.md). The other absent edges $25,26$ have common links $13,16$ and $13,15$ respectively, both stars, so use the [common-star veto](common-star-no-genuine-support-continuum.md).

Take a simple cycle of $G_p$ using $12$. It must also use an edge $1a$, $a\in\{5,6\}$, and an edge $bc$ with $b\in\{3,4\},\,c\in\{5,6\}$: the rest of the cycle connects $a$ to a neighbor of 2 in $34$ without 1 or 2.

Consider consecutive unit-circle slots about $p$ on the dense open angular charts where the exact support lists are locally constant at all six shifts by multiples of $\pi/3$. Denote the two lists by $X,Y$. They are disjoint by transverse unit noncontact of same-hue arcs; any pair within one list belongs to $H$, since it occurs on an open arc. For each $ij\in G_p$, the lists must split some edge of $J_{ij}$ between them. Indeed take [genuine wheels](common-star-no-genuine-support-continuum.md) on shrinking witnessing continua, preserving the two upper lists by closedness, and translate to realize each root label separately while the two rim labels stay genuine.

Suppose both lists omit 2. The links
$$
 J_{15}=\{23,26,34\},\qquad J_{16}=\{23,25,34\}
$$
force $34$ split between them. Hence neither contains 1, since neither $13$ nor $14$ belongs to $H$. But every edge of $J_{bc}$ contains 1 or 2: the only candidate without 1 or 2 consists of the other label of $34$ and the other label of $56$, and adding $c$ gives $356$ or $456$. Equivalently, the four links for $35,36,45,46$ are respectively
$$
       \{12,14,16,26\},\quad\{12,14,15,25\},\quad
       \{13,16,26\},\quad\{13,15,25\}.
$$
This is impossible. Exactly one of the two consecutive lists therefore contains 2. At every point of the cycle-through-$12$ locus, hue 2 alternates.

## 2. Projecting at guard 4

The link
$$
                    L_4=\{13,15,16,25,26,35,36\}
$$
has a proper projection to $A=1,\ B=23,\ C=56$. Across the projected edge $AB$ the only possible literal robust edge is $12$, since $13\notin H$. Apply the [projected guard obstruction](projected-guard-paired-transition.md) to a genuine 4 disk with $E=\{12\}$. Its own-mark hypothesis holds by §1. More explicitly, the guard winding forces two distinct cycle-through-$12$ sites in a single $F_2$ component, while both alternate 2, contradicting the [own-alternator theorem](own-alternator-component.md).

No enumeration, admission minimization, or transfer of contact data back to the original coloring is used.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
