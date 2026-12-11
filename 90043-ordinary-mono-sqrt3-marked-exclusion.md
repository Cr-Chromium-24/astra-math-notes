# Profile 90043 forces a distinguished monochromatic square-root-three pair in ordinary colorings

Private proof, combining the audited synchronized roof straddle with a marker-compatible **actual** use of the already certified normalization row. This is a genuine finite marked obstruction, not an exclusion of the unmarked profile and not a finite 7-chromatic unit graph.

Let
$$
M=\{123,124,126,134,135,145,146,156,234,235,236,246,345\},
$$
the canonical mask $90043$. In any ordinary proper six-label coloring of the real or real-algebraic plane allowing only $M$ on unit equilateral triangles, there are two points at distance $\sqrt3$ both labeled $5$, or two both labeled $6$. In particular there exists a finite set of algebraic planar points on which the exact unit properness, the actual unit-triangle palette rules, and the prohibition on same-hue $5$ or $6$ at distance $\sqrt3$ are inconsistent. No numerical size or explicit coordinate extraction of the finite inconsistent subsystem is asserted.

## 1. Transfer preserves this particular mark

Suppose the ordinary algebraic-plane input also forbids the two specified same-hue labels on every exact distance-$\sqrt3$ pair. Build the invariant probability on the closed configuration space as in the [universal six-palette transfer](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/universal-six-palette-transfer.md). Include these additional closed two-site prohibitions in the configuration space. They are invariant under algebraic translations and algebraic rotations. The finite conditional law therefore obeys them at every exact such pair $(x,y)$. The smaller continuous factor has product marginals at every pair of distinct algebraic sites, not just unit pairs. Accordingly its positive supports at such a pair cannot both contain $i$ for $i=5$ or $6$, because $(T_xp_i)(T_yp_i)=0$ almost surely. Thus the usual profile-dependent priority-max selector, which picks only positive marginal labels and preserves the desired unit-triangle palette list, also preserves these pair prohibitions. Extend the **selected indicators** by continuous $L^2$ translations and their products by $L^1$ convergence, just as in the unit-pair transfer. Any exact real distance-$\sqrt3$ pose is approached using the same relative algebraic displacement $\sqrt3$ on the positive real axis and algebraic origins/rotations. Joint measurable representatives and Fubini give a weak real-plane sample with the same marked law. This step does not use independence of a three- or four-site law.

## 2. Mark-preserving dense-opening for this exact palette row

The [universal dense-opening proof and exact normalization replay](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/universal-profile-preserving-dense-open.md) give the following literal row in canonical labels:
$$
\begin{array}{ll}
\text{directed support nulls}&21,\ 31,\ 32,\ 41,\ 42,\ 43,\ 51,\ 53,\ 54,\ 61,\ 62,\ 64,\ 65,\\
\text{direct absorptions with no exterior sweep}&52:-,\qquad 63:- .
\end{array}
$$
Here $ba$ in the first row means $|A_b\cap H_a|=0$, where $A_b$ is the current measured phase and $H_a$ the **essential** closed support. The certificates proving those nulls may use a comparison recoloring that does not preserve the marked law; the nulls themselves are conclusions for every sample obeying $M$ and its weak unit law, including our marked sample. No such comparison recoloring is performed on the actual input. For a compact exact arithmetic explanation of the row, the link test for a pair $b,a$ is given in the cited normalization theorem and all serial orders in these 13 certificates are $1<2<3<4<5<6$.

In a constant essential-support-list chamber no support list may contain the two labels of any declared null pair, since both would have positive area in each smaller chamber ball. Thus any such list is a singleton or one of the **two** lists $\{2,5\},\{3,6\}$. The two no-exterior-sweep recipes turn a chamber ball of those types pure by the respective replacements $5\to2$, $6\to3$, testing the current weak unit and triangular laws as in the cited theorem. A countable ball-basis construction with summable areas and protection of already pure opens now produces a dense genuine-open union, exactly as in that theorem. The only changes ever made in the actual sequence are $5\to2$ and $6\to3$; the two marked phases $A_5,A_6$ **only shrink**, so their same-hue distance-$\sqrt3$ prohibitions persist at every stage and in the a.e. pointwise limit. This is a special monotonicity of this exact row, not a claim that universal normalization preserves arbitrary higher marks.

## 3. Compulsory genuine mono diamond and contradiction

In a dense-open sample the robust support graph on the six hues joins a pair if the two **genuine** closed supports $F_i=\overline{O_i}$ share a nontrivial compact continuum. By the audited 2-connectivity theorem this actual graph is 2-vertex-connected. The exact support filters from individual bipartite pruned links and the common-star obstruction give the following candidate graph for $M$:
$$
12,13,24,25,34,36,56.
$$
For replay, pairs excluded by some bipartite individually pruned link are $14,15,16,26,35,45,46$; pair $23$ is additionally excluded because its common rooted link is the single edge $14$. Every candidate edge touches a degree-two vertex, so all seven edges must actually be present. In particular $F_5\cap F_6$ contains a nontrivial compact continuum. Its common rooted link is exactly the matching $\{14,23\}$.

The [common-matching synchronized continuum theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/common-matching-synchronized-cross-contacts.md) supplies the branch-switch pose continuum. The independently checked midpoint straddle theorem in [synchronized-roof-straddle-midpoint.md](synchronized-roof-straddle-midpoint.md) yields an actual generic flexible center in this $56$ continuum whose radius-$\sqrt3$ circle meets an open patch excluding all other four genuine closed supports. Choose a genuine roof in this patch with hue $i\in\{5,6\}$; genericity and angular openness permit the two exact base sites of its unit diamond to be made genuine simultaneously, keeping its hue. Since the center lies in $F_i$, a tiny common translation takes the center into $O_i$ while preserving the three genuinely open peripheral labels. This gives a **fully genuine** mono-$\sqrt3$ pair of hue $i$, inside a true diamond. An open neighborhood of this rigid placement then has the same marked pair, contradicting the weak a.e. no-mono law. Root flexibility is needed before that final tiny translation; it is not asserted at the translated pure center.

Hence no ordinary input with the combined restrictions exists, over either plane. Apply finite-coordinate compactness to the countable system on the algebraic plane, including all exact unit edges, actual triangular palette constraints, and both distance-$\sqrt3$ label bans. Some finite subsystem is inconsistent. Its underlying finite vertices are true planar algebraic sites. This does not prove any new lower bound for the unmarked plane: the added constraints forbid two names from coinciding at a **non-unit** distance.

Optional independent arithmetic replayer: [verify_90043_normalization_and_support.js](verify_90043_normalization_and_support.js). It reconstructs all 13 directed-null rows, both no-exterior absorption rows, the exact candidate robust graph and the common matching; it does not claim to extract the finite inconsistent subsystem.

For comparison, [De Neve et al. on two forbidden distances](https://doi.org/10.1080/00029890.2025.2559554) study uniform forbidden distances across all hues. The result here uses a prescribed triangle list and strengthens the constraints for only two named hues. It is neither a lower bound for the unmarked unit-distance problem nor an explicit extracted finite witness.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
