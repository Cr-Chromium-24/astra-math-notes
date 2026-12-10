# A removable rooted leaf excludes triangle profile 229055

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

We use the [triangle-palette-preserving dense-open normal form](universal-profile-preserving-dense-open.md) with the intact allowed list below. A propriety-only normalization or normalization of a larger list would not suffice.

Let
$$
 M=\{123,124,125,126,134,135,145,156,234,235,236,245,246,345,346\},
$$
canonical mask $229055$. We show that any dense-genuine weak $M$-sample would give an ordinary proper six-coloring allowing only $M\setminus\{156\}$. Since $M$ has five doubled complementary splits and removing 156 breaks the split $156/234$, this contradicts the [five complementary pairs theorem](five-complementary-palette-pairs.md). Once the same-profile preparation is supplied, [ordinary-to-weak transfer](universal-six-palette-transfer.md) gives the ordinary full exclusion as well.

## 1. A human one-slot invariant; no exhaustive word calculation required

At guard hue 5,
$$
 L_5=\{12,13,14,16,23,24,34\}.
$$
This is the complete graph on $\{1,2,3,4\}$ plus **leaf 6**, whose only neighbor is 1. Thus any occurrence of 6 in a legal rooted rim has both neighbors 1. With those two adjacent neighbors genuine and fixed, the protected slot list is $N_{L_5}(1)=\{2,3,4,6\}$, on a whole small position ball by retaining the genuine guard and two neighbors over a full angular interval. In the [local-list support compatibility test](five-pair-243583-full-exclusion.md#1-general-compatibility-rule-for-a-protected-local-list), 6 is isolated in this restricted list. Indeed
$$
 L_6\setminus2=\{15,34\},\qquad
 L_6\setminus3=\{12,15,24\},\qquad
 L_6\setminus4=\{12,15,23\}
$$
are all bipartite. Thus 6 cannot be added or removed by a protected single-slot edit; both directions would change between distinct components of this restricted compatibility graph. No restriction on all other one-slot edits is needed.

The set of rim indices colored 6 is therefore invariant under protected single-slot changes. If nonempty, it cannot be invariant under the one-index shift: a nonempty subset fixed by that shift would include all six indices, yet adjacent 6's are impossible. Suppose there were a genuine wheel with such an occurrence. In its pure hue-5 ball, take the open pose set of completely genuine wheels with its specific nonempty indicator set, regularize by the interior of the closure, and apply the [two-ambiguity topology](five-pair-245691-full-exclusion.md#4-two-ambiguous-slots-cannot-separate-invariant-classes). A boundary with at most one non-genuine rim slot would change this indicator set at that slot illegally; a boundary with at least two is impossible by the Baire reanchoring argument with the dense genuine union. The regular open set fills the connected ball-times-angle chart. But its $60^\circ$ reindexing is also completely genuine and changes the index set. Contradiction. This rules out the presence of 6 in **any** completely genuine guard-5 wheel of the representative.

## 2. Genuine-face pruning and ordinary compactness

A fully genuine 156 unit triangle would fit into one wheel with its hue 5 as the center. The other four rim sites might not initially be genuine, but a tiny common translation can make them all genuine: each site has an open dense set of good translations, and the three given fine hue margins persist. That yields the forbidden guard-5 wheel. Thus all fully genuine triangles have allowed palettes in $M\setminus\{156\}$. This does **not** assert that every pose with positive measure was already all-genuine.

For any finite set of physical vertices, choose one common translation into the dense genuine union by the same finite-intersection argument. All genuinely open vertices obey exact unit edges and genuine triangle laws, by pose-open persistence of any violation. Pull back that finite labeling. Finite-coordinate compactness now gives an ordinary proper full-plane coloring respecting $M\setminus\{156\}$. No conull genuineness assumption or weak extension preserving the new list is needed. The loss of one complementary pair is exact, since 234 remains allowed and no new faces were added. The unconditional five-pair theorem contradicts the existence of that ordinary coloring.

## 3. Scope and optional check

The underlying removable-leaf rule is more general: in a dense genuine-open profile, if $j$ is a leaf of $L_g$ with unique neighbor $a$, and $j$ is isolated in the support-compatibility graph restricted to $N_{L_g}(a)$, then one may prune palette $gaj$ on all-genuine tests, and hence from some ordinary full-plane coloring by compactness. The palette-preserving normal form supplies the dense representative whenever an ordinary proper coloring with the specified allowed list exists.

This profile is not a relabeled subset of any of the exclusions pinned in the normal-form checker, nor of the later 261111 or 122847 exclusions. Its immediate canonical cofaces, 229119, 241663, and 245695, do not inherit the downward exclusion.
