# Exclusion of the sixteen-palette list 229359

**Theorem.** Every proper unit-distance coloring of the real or real-algebraic plane by labels $1,\dots,6$ realizes at least one of
$$
                       134,\quad256,\quad356,\quad456
$$
on a unit equilateral triangle. Relabeling is arbitrary. Equivalently, containment in the sixteen-triple list $229359$ (lexicographic order from bit zero) is impossible.

## 1. Two marks on the cycle locus

Suppose the four palettes absent. By [ordinary transfer and dense opening](closed-list-palette-dense-open.md) work with genuine opens $O_i$ of dense union in a real representative with the same allowed list, and write $F_i=\overline{O_i}$. A genuine point cannot be unit from its own closed hue by common translation. Hence distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one, by genuine approximation. In particular components of $F_i$ have diameter at most one and transverse unit contacts to the interior of a same-hue arc are impossible.

Let $S_p$ be the supported labels at $p$. The [connected robust graph](robust-contact-cycles-closed-cover.md) $G_p$ on $S_p$ joins two hues if every neighborhood contains a nondegenerate compact continuum of their common support. Write $Z_{ij}$ for the closed locus where a simple robust cycle uses edge $ij$, and $Z_1=\bigcup_{j\ne1}Z_{1j}$.

The upper graph is
$$
                        H=\{12,13,14,25,26,34,35,36,45,46,56\}.
$$
Indeed the common links of $15,16$ both have just $23,24$, a star; for $23,24$ the links of $3,4$ with $2$ deleted are respectively $15,16,45,46$ and $15,16,35,36$, bipartite. Apply [common-star](common-star-no-genuine-support-continuum.md) and [bipartite pruning](guard-global-cone-six-contacts.md). The only possible triple continuum is $256$: the other triangles of $H$, namely $134,345,346,356,456$, have common links $25,26$; $12,16$; $12,15$; $12,24$; $12,23$, respectively. Each is star-contained.

On $S(p,1)$ work on the dense open charts where the exact support lists are locally constant at all six shifts by multiples of $\kappa=\pi/3$, by deleting finitely many relative boundaries and their shifts. For consecutive lists $X,Y$ in either order:

* Each list is a singleton outside $S_p$, an edge of $H$, or $256$, by the arc contacts. Consecutive lists are disjoint by transversality.
* For each $ij\in G_p$, some pair $xy$, $x\in X,y\in Y$, must make both $ixy,jxy$ legal. Use [true wheels on shrinking witnessing continua, §1](common-star-no-genuine-support-continuum.md), keeping absent labels absent by closedness, and translate to each root hue while retaining the genuine rim hues. In particular an edge in $G_p$ cannot itself be an exact pair list at $p$.

These are the relevant pairs $xy$:

| Edge at $p$ | Pairs passing the test |
|---|---|
| $25$ | $13,14,16,34$ |
| $26$ | $13,14,15,34$ |
| $34$ | $12,15,16,25,26$ |
| $35$ | $12,16,24$ |
| $36$ | $12,15,24$ |
| $45$ | $12,16,23$ |
| $46$ | $12,15,23$ |

Every simple cycle through $1$ uses $13$ or $14$. Its other edge at $3$ or $4$ is in the last five rows, so **each pair of consecutive lists contains $1$ or $2$** in its union. If $G_p$ also contains $25$ or $26$, then every such union contains $1$: otherwise it contains $2$ and must split $34$ across its lists, whereas neither $3$ nor $4$ can be in a list with $2$.

Consequently:

1. At every $Z_{12}$ point, hue $1$ alternates in chart-list membership under $\kappa$, since a cycle using $12$ uses $25$ or $26$.
2. Whenever $p\in Z_1$ has both $13,14\in G_p$, hue $2$ alternates. Indeed every list containing $1$ must be $12$, since $13,14$ cannot be exact lists there.
3. These alternatives cover $Z_1$. By the [one-alternator gap](one-alternating-hue-unit-gap.md), $Z_1$ is locally finite. On any component of $F_1$ there are at most two points alternating $2$, and by the [own-hue theorem](own-alternator-component.md) at most one alternating $1$.

## 2. Two charged sites on the same three components

Some genuine $1$ point sees all other hues at unit distance: translate a finite non-five-colorable unit graph generically into the genuine opens and otherwise recolor its 1-vertices. Take its $F_1$ component $C$.

Apply the [signed paired-contact construction, §4](two-paired-robust-contacts.md), possible by local finiteness. We spell out the simultaneous use of its charges. Work in a fixed large square containing $C$ with clearance greater than two and with boundary missing $Z_1$. On a sequence of shrinking meshes, some fixed fan center $p\in C\cap Z_1$ has a nonzero coefficient on an edge incident with 1. Pass to a subsequence fixing the nonzero incidence patterns on all finitely many fans. Each pattern comes from a circulation, so any nonzero coefficient is on an edge used by a simple cycle.

For **every** fan in $C$ and every nonzero $1j$ coefficient on it, another fan with nonzero $1j$ coefficient is joined to it by a continuum in $F_1\cap F_j$. Indeed group the closed triangles carrying $1j$ steps as in the cited proof. All such triangles of one fan meet at their common vertex; a component meeting this fan cannot keep reaching the square boundary, by a Hausdorff limit in $F_1$ and the diameter bound. Internal cancellation then requires another nonzero fan in the same group; off-fan triangles have zero coefficient. Take a fixed second fan and a limit continuum in $F_1\cap F_j$. Only finitely many patterns and connections are involved. In particular all second fans so obtained also lie in $C$.

Thus **no $12$ coefficient** at a fan in $C$ is nonzero: two such sites would both alternate $1$, impossible by §1. At every fan in $C$ carrying an incident nonzero coefficient the coefficients of $13,14$ must therefore both be nonzero, by conservation at $1$ and the graph $H$. Each such site alternates $2$. There are at least two, hence exactly two by §1. Call them $p,q$; they are unit apart. The continua for $13$ and $14$ must each join this same pair. In particular $p,q$ belong to a common component of each of $F_1,F_3,F_4$.

## 3. The exterior and the equilateral apex

Near $p$, the strict exterior of the closed unit disk about $q$ misses **each** of $F_1,F_3,F_4$: for any such hue this would strictly straddle the component containing $p,q$. Thus $S_p$ contains a label outside $134$. Also, every sufficiently close chart slot about $q$ near the bearing of $p$ must contain a label outside $134$, by approaching its points from that strict exterior. The same assertions hold with $p,q$ exchanged.

At most one of $p,q$ alternates $1$; choose $p$ not alternating $1$. Thus some consecutive lists there avoid $1$ altogether. By §1, neither $25$ nor $26$ is in $G_p$.

The absent split $134\mid256$ gives a binary coloring with no monochrome unit equilateral triangle on the genuine opens. Since $p$ is mixed, **some chart slot around $p$ is contained in $134$**, by the [no-closed-sign-circle rule as applied in §1](five-fifteen-clique-exclusions.md). Indeed otherwise density and closedness would put the entire circle in $F_2\cup F_5\cup F_6$. This is the only binary rule needed. The positive slot can only be $34$, since $134\subseteq S_p$ and $13,14\in G_p$. Hence $34\notin G_p$. The cycles using $13,14$ now force some $35$ or $36$, and some $45$ or $46$, in $G_p$.

Take consecutive lists $X,Y$ about $p$ with $2\notin X$. Then $2\in Y$. If also $1\notin Y$, both lists avoid $1$, since the only possible $1$-list is $12$. The last four rows of the table force $24$ and $23$ split across $X,Y$, thus $X=34$. We have proved
$$
                     2\notin X\quad\Longrightarrow\quad X=34\ \text{or}\ Y=12 .
$$

There are slots $X$ lacking $2$ arbitrarily close to the bearing from $p$ to $q$. Otherwise an $F_2$ arc about $p$ passes through $q$ in its interior. All unit witnesses of $2$ from $q$ would then have to be normal to this arc, whereas $q$ alternates $2$ and has an open interval of such witness bearings. For slots close enough the exterior rule excludes $X=34$. Thus a $12$ slot occurs and $12\notin G_p$. As $25,26$ were excluded too, connectedness gives $2\notin S_p$.

Finally, on simultaneous generic small offsets from the reciprocal bearings at $p,q$, the two $2$-bits agree: in equal absolute directions the bits are opposite by unit translation, transversality and shifting by $\kappa$, and the extra $\pi$ reverses one bit. Around $q$ the slots close to $p$ omit $2$, so around $p$ **all** these slots near $q$ omit $2$. The displayed implication and the exterior rule force $Y=12$ throughout the $60^\circ$-shifted generic neighborhood. By closedness this gives an $F_1$ arc through the equilateral apex on $pq$, with transverse unit witness $q\in F_1$, impossible.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
