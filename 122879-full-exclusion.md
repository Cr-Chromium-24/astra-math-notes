# Exclusion of the sixteen-palette list 122879

**Theorem.** Every proper unit-distance coloring of the real or real-algebraic plane by labels $1,\dots,6$ realizes at least one of
$$
                  245,\quad346,\quad356,\quad456
$$
on a unit equilateral triangle. Relabeling is arbitrary. This excludes containment in the sixteen-triple list $122879$ (lexicographic order from bit zero).

## 1. Both legs of a cycle

Assume the four palettes are absent. By [ordinary transfer and dense opening](closed-list-palette-dense-open.md) work with genuine opens $O_i$ of dense union in a real-plane representative with the same allowed list. Write $F_i=\overline{O_i}$. A point of $O_i$ cannot be unit from any point of $F_i$, by common translation. Thus distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one, by genuine approximation. Components of $F_i$ have diameter at most one; transverse unit contacts to the interior of a same-hue arc are impossible.

At $p$ let $G_p$ have the supported hues as vertices, joining $i,j$ when every neighborhood contains a nondegenerate compact continuum in $F_i\cap F_j$. Edge loci are closed. The graph is contained in
$$
                      H=\{12,13,24,25,34,35,36,45,46,56\}.
$$
Indeed the links of $4,5,6$ with $1$ removed have edge sets $23,26,35$; $23,26,34$; and $23,24,25$, respectively. They are bipartite, excluding $14,15,16$ by the [bipartite outsider bound](guard-global-cone-six-contacts.md). The common links of $23$ and $26$ have edge sets $14,15,16$ and $13,14,15$, respectively, both stars; use the [common-star obstruction](common-star-no-genuine-support-continuum.md).

Around $p$, take the exact support lists on the unit circle at the six shifts of a bearing by multiples of $\pi/3$. Work on the dense open set of bearings where all six lists are locally constant, obtained by deleting the corresponding finitely many relative boundaries of closed supports and their shifts. For consecutive lists $X,Y$:

* They are disjoint by transversality. Each list is a clique of $H$ because the list holds on an arc. A singleton cannot be a label supported at $p$.
* For each $ij\in G_p$ some $x\in X,y\in Y$ must make both triangles $ixy,jxy$ legal. This follows by [true wheels on shrinking witnessing continua, §1](common-star-no-genuine-support-continuum.md): closedness keeps the lists as upper bounds and translation realizes either root hue with the same genuine rim hues.

Suppose $G_p$ has a simple cycle through $1$. It necessarily uses $12,13$. Neither pair can itself be a slot, as this fails the test for that edge; no larger clique contains $1$. Hence all slots avoid $1$. For the remaining legs of the cycle at $2,3$, the pairs $xy$ passing the edge test and avoiding $1$ are exactly

| Edge at $p$ | Possible unordered $xy$ |
|---|---|
| $24$ | $35$ |
| $25$ | $34$ |
| $34,35$ | $26$ |
| $36$ | $24,25$ |

Every row $X:Y$ therefore contains both $2$ and $3$. They are in distinct lists since $23\notin H$, and neither list is a singleton. The $2$-list must be $24$ or $25$: the only larger remaining clique through $2$ is $245$, whose common link $13,16$ is a star. Having used one of $4,5$, the $3$-list must also be a pair: the remaining triple possibilities $346,356$ have star common links $12,15$ and $12,14$, respectively.

So each row is, up to exchange,
$$
             2a:3b,\qquad a\in\{4,5\},\quad b\in\{4,5,6\},\quad a\ne b .
$$
The **same** $a,b$ work for all rows at $p$. In fact the table's leg at $2$ determines $a$, since $35$ or $34$ must be split across the lists. If the chosen cycle uses $34$ or $35$, then its $26$ test forces $b=6$; if it uses $36$, then $b$ is the other one of $4,5$. Both lists alternate under the $60^\circ$ shift, and neither displayed pair can be an edge of $G_p$, by its own edge test.

## 2. Four distinct companions from three labels

By the [two-cycle-point theorem](two-distinct-cycle-points.md) there are two distinct centers $p,q$ of this kind in a single component of $F_1$. As usual a finite non-five-colorable unit graph translated generically into the genuine opens supplies the required genuine $1$ site seeing all other hues. Since hue $2$ alternates at both centers, the [one-alternator gap](one-alternating-hue-unit-gap.md) and the diameter bound give $|p-q|=1$.

Both lists at $p$ occur arbitrarily close to the bearing towards $q$. Otherwise the other list occurs on the $60^\circ$-shifted generic bearings throughout a neighborhood, hence on an arc through the equilateral apex by density and closedness. It contains $2$ or $3$, supported at $q$, contradicting transversality. Thus the two pairs displayed at $p$ belong to $G_q$, by closedness of edge loci; likewise with $p,q$ exchanged.

Write $2a':3b'$ for the pattern at $q$. The preceding paragraph gives $a\ne a'$ and $b\ne b'$, since a center excludes its own pairs. At a common generic absolute bearing not parallel to $pq$, the two displayed lists must be disjoint: the rim points are unit translates in transverse contact. In particular $2a$ must face $3b'$, so $a\ne b'$; shifting by $60^\circ$ gives $b\ne a'$. Together with the within-center inequalities, this requires $a,b,a',b'$ all distinct in $\{4,5,6\}$, a contradiction.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
