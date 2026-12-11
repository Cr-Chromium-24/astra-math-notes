# Matching common links force synchronized cross contacts

Keep the notation of [the common-star continuum theorem](common-star-no-genuine-support-continuum.md): a weak proper sample has dense genuine pure opens $O_i$, supports $F_i=\overline{O_i}$, and a common residual rooted link $J_S$ for a given set of root hues $S$.

**Theorem.** Suppose $J_S$ consists of two disjoint edges $ab$ and $cd$, with any other residual hues isolated. If $F_S=\bigcap_{i\in S}F_i$ contains a nondegenerate compact continuum, then the cross pairs in at least one of the two matchings
$$
              ac,\ bd \qquad\text{or}\qquad ad,\ bc
$$
both have nondegenerate common-support continua. More precisely there is a nondegenerate compact continuum of six-wheel poses centered in the original $F_S$ continuum, on which the three alternate rim sites lie in one fixed cross-support pair and the other three lie in the complementary cross-support pair. At least two of each triple of coordinate images are nondegenerate continua. This does not assert those sites are genuine or their various possible literal choices are independent.

In particular, if known continuum-incompatibilities block at least one pair in each of the two cross matchings, $F_S$ contains no nondegenerate continuum. This is an additional necessary support rule, and may be iterated on finite support-pair interaction data.

## Proof

Let $C\subseteq F_S$ be a nondegenerate compact continuum. As in the common-star proof, wholly genuine rim poses are open dense in $C\times S^1$, and all their rim edges belong to $J_S$. Each whole word must use only one matching edge, because consecutive sites are adjacent in that graph. Both blocks occur at some true angles at a **common center** $x_0\in C$. Indeed the projection of each true block to $C$ is relatively open. It is dense: any nonempty relatively open part of $C$ contains a small nondegenerate compact subcontinuum, and if a block never occurred on that subcontinuum then all its true wheels would alternate the literal ends of the other single edge. The proof of the common-star theorem applies whenever all true words on that subcontinuum use the same star; it needs no assertion that the other face is globally forbidden. Thus the two open dense projections intersect.

Write $P_A,P_B$ for the open true-pose classes using $ab,cd$. Choose angle lifts $t_0<t_1<t_0+2\pi$ of one genuine angle for each block at $x_0$. A nontrivial small compact subcontinuum $C_0\subset C$ near $x_0$ has its full bottom slice at $t_0$ in $P_A$ and top slice at $t_1$ in $P_B$, by the original open margins. We show that their common relative pose boundary
$$
            Z=\overline{P_A}\cap\overline{P_B}
$$
contains a nontrivial compact continuum with centers in $C_0$.

Use any metric on ambient $\mathbb R^2\times S^1$ inducing its product topology. The difference of the two distances to the two closed class closures is continuous, with strictly opposite signs on the compact end slices. On $C\times S^1$ one of its two distances vanishes everywhere, because the true poses are dense. Thus its zero set there is exactly $Z$. Select two distinct centers $p,q\in C_0$. For every $\varepsilon>0$ a finite $\varepsilon$-chain in $C_0$ joins them, by compact connectedness. Its polygonal interpolant $\gamma_\varepsilon:[0,1]\to\mathbb R^2$ stays within $\varepsilon$ of $C_0$. Pull the continuous signed distance back through $(s,t)\mapsto(\gamma_\varepsilon(s),t)$ on the rectangle $[0,1]\times[t_0,t_1]$. For small $\varepsilon$ its bottom and top signs remain strict and opposite, uniformly by compactness. Its zero set separates those sides. By the standard [planar rectangle separator](five-pair-245691-full-exclusion.md#4-two-ambiguous-slots-cannot-separate-invariant-classes), a compact connected part of the zero set joins the two other sides. Its continuous image in the enlarged pose space meets both center fibers $p,q$, lies within $\varepsilon$ of $C_0\times[t_0,t_1]$ and is in the ambient zero set. A subsequential Hausdorff limit is a nondegenerate compact continuum $Z_0\subset Z$ meeting both center fibers. This does not suppose that $C$ is path connected; the polygonal paths only approximate it and need not lie in $C_0$.

At each point of $Z_0$ at least one limiting $ab$ word and at least one limiting $cd$ word occur, simply by passing to subsequences of the corresponding open true classes. Each block word has just two possible starting parities. Thus $Z_0$ is covered by four closed support conditions, one for each combination of the two word parities: in each condition the even slots belong to a fixed $F_p\cap F_q$ with $p\in\{a,b\}$ and $q\in\{c,d\}$, and the odd slots to the complementary cross-support pair. Baire gives one condition on a relatively open part of $Z_0$, and boundary bumping supplies a nondegenerate compact subcontinuum $Z_1$ there.

Any two different rim coordinate maps together determine the entire pose, since their difference is $R_t(u_j-u_k)$ and then either coordinate determines the center. Therefore on $Z_1$ at most one rim map is constant. Every nonconstant rim map has a nondegenerate compact continuum image in its designated cross-support intersection. At least two even and two odd maps are nonconstant, as claimed.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background and five-color lower bound](https://github.com/openai/math/blob/main/lean/docs/158.md).
