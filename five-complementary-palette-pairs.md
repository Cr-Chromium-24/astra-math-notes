# Five complementary triangle-palette pairs are necessary for a plane six-coloring

AI-assisted working manuscript; not peer reviewed. We study the [six-versus-seven problem for the Euclidean plane](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex). In a proper coloring with six labels, a *palette* is the set of labels on an equilateral unit triangle, and a *complementary pair* consists of two palettes that partition all six labels. Both palettes of a realized pair must occur. For weak measurable colorings, each of the two palettes must occur on a set of poses of positive measure.

**Theorem.** Every hypothetical proper six-coloring of the plane realizes at least **five** distinct complementary pairs of palettes. This also holds for weak measurable proper six-colorings. In addition, the criterion below excludes two specific five-pair profile orbits and one six-pair profile orbit. It does not exclude every six-coloring.

## 1. A finite sufficient criterion to open a guard phase

Let $F$ be an allowed list of three-element palettes. Write $L_a$ for the link graph at label $a$ and $N(ab)$ for the permitted apex labels of an $ab$ edge. For a fixed priority order, make the [profile-preserving normalization](profile-preserving-monotone-priority.md). At almost every site its actual label is the earliest exact single-site candidate. An exact candidate may replace the label of that site without violating its rooted triangle tests at almost every angle.

For distinct $u,z$, the [common-link candidate test](fractional-common-links.md) permits their coexistence as candidates only when $L_u\cap L_z$ is nonbipartite. Indeed, a positive-area set of such coexistences has a positive-area subpiece of diameter below one on which the two candidates can be interleaved; a unit triangle contains at most one site in the chosen subpiece. The mixed weak limit has both labels in its support there and hence the common-link constraint applies. This is a necessary constraint on exact candidates, not an assertion that every permitted pair is realized.

For a guard $g$ and a rooted edge $ab\in L_g$, define
$$
J_a(g,b)=N(gb)\cap\big(\{a\}\cup\{z:z\succ a,\ L_a\cap L_z\text{ is nonbipartite}\}\big).
$$
Define $J_b(g,a)$ symmetrically. These are **upper bounds** on the candidates at the two peripheral sites on almost every occurrence of the original $gab$ triangle. To see the codegree condition, reanchor at the peripheral site: almost every occurrence is an occurrence of positive rooted angular score of that pair at that site. A candidate outside its permitted apex list would fail on that positive set. The priority and overlap conditions follow from normalization and the preceding paragraph.

For a proposed competing center label $r\ne g$, let $K_r\subseteq L_g$ consist of the edges $ab$ for which some $a'\in J_a(g,b)$, $b'\in J_b(g,a)$ gives an allowed $ra'b'$ triangle. Suppose for each $r\ne g$ that either:

1. $K_r$ is bipartite; or
2. $K_r\subseteq L_h$ for some $h\prec g$.

Then phase $g$ has an open representative modulo null sets. For the first case, a.e. actual $g$ root has positive angular score on some edge of $L_g\setminus K_r$, or the [marked odd-link theorem](density-root-odd-triangle-links.md) would be violated on the positive-area subset where all such scores vanish. For the second case, $h$ is not a candidate at an actual $g$ root after normalization; thus some edge outside $L_h$, and hence outside $K_r$, has positive angular score there.

At a typical $g$ root fix one such positive-angle family. The [exact-shell admissibility bridge](profile-priority-exact-shell-bridge.md) bounds each limiting angular trace by the exact candidate set of its sampled site. In particular, the indicator for being outside the prescribed $J_a$ at the first slot tends to zero in integral on that family along every sequence of approaching typical centers. The same holds for the second slot, using the fixed angular shift. Both labels are in their respective lists on a positive subset at all sufficiently nearby typical centers; this follows by the union bound on the exceptional angles and needs no independence of the two slots. A sequence of $r$ centers is impossible, since $ab\notin K_r$. As there are only five competitors, a.e. $g$ root admits an a.e. pure open neighborhood. A countable subcover gives a single open representative $O_g$. It is nonempty by the known weak no-five result.

## 2. A guard-dependent angular cut

Let $C_{ab}=L_a\cap L_b$. On the labels other than $g$, draw the edge $ab$ only if $C_{ab}$ is not a star and has an edge incident with $g$. Here a star means that all its edges have a common endpoint, including the empty case. Denote the resulting component classes by $D_1,\ldots,D_s$. If **every** induced link $L_g[D_i]$ is bipartite, an open phase $O_g$ is impossible.

For the proof use the [direct transition loci and angular slice](guarded-transition-cuts.md) and the [common-star rule](three-complementary-palette-pairs.md). For a cross-component pair $ab$, the star case has a locally finite transition locus. If $g$ is isolated in its common link, the transition locus misses $O_g+S^1$: a hypothetical common avoiding trace at such a root would contain a whole angular subarc on which the marginal is the singleton $g$, because a fixed open $g$-ball persists along all nearby shell samples on a smaller subarc. The identical two-sided marginal and any adjacent supported color would then give an edge incident with $g$ in the common link, a contradiction. This argument does not assume the transition center is typical.

Consequently the distributional angular derivative of each indicator $\mathbf 1_{D_i}$ vanishes on guard-rooted shells away from the locally finite cross loci. Indeed on a compact subdomain its spatial image lies in $O_g+S^1$ and avoids those loci, and the direct-transition estimate is $o(|h|)$ uniformly for a spatial shift of norm at most the angular increment $|h|$. The change of anchor $y=w+e^{it}$ gives the angular estimate as in the [one-guard slice](guarded-transition-cuts.md#1-direct-transitions-and-exact-single-guard-slices). The centers whose circles meet the countable exceptional spatial set form a null set. Hence almost every $g$-rooted shell is entirely in one $D_i$ a.e. The positive-area guard region must have a positive-area subset with the same component type; its rooted triangle test then lives in the bipartite link $L_g[D_i]$, contrary to the marked odd-link theorem.

## 3. Finite checks and the five-pair bound

The [exact table and Python replay](verify_open_guard_profiles.py) verify both criteria above for the following lists, with relabeling when convenient. The replay constructs $J_a,K_r,D_i$ from the listed palettes, checks the relevant bipartite and priority conditions, and checks orbit size and membership in the four-pair catalog. The three higher-pair rows are given explicitly in the replay. No numerical search or geometric approximation is involved in checking the certificates.

| Class | Doubled pairs | Labeled orbit size | Guard | Priority order | Cut classes |
|---|---:|---:|---:|---|---|
| P1 | 4 | 720 | 6 | 123456 | 13 / 245 |
| P2 | 4 | 720 | 3 | 124536 | 125 / 46 |
| P3 | 4 | 360 | 6 | 123456 | 12 / 345 |
| P4 | 4 | 360 | 5 | 213456 | 12 / 346 |
| P5 | 4 | 180 | 6 | 123456 | 1 / 2345 |
| Q5a | 5 | 180 | 3 | 124356 | 124 / 56 |
| Q5b | 5 | 720 | 6 | 123456 | 12 / 345 |
| Q6 | 6 | 90 | 5 | 123465 | 12 / 346 |

Earlier [guarded transition cuts](guarded-transition-cuts.md) proved that at least four complementary pairs occur. If exactly four occur, add one member of each wholly missing complementary pair to the allowed list. This does not add a doubled pair. The resulting completed list passes the necessary tests and thus belongs, up to relabeling, to one of [P1–P7](four-pair-profile-catalog.md). This note excludes P1–P5. The [single-open-phase exclusion](p6-open-guard-exclusion.md) excludes P6, and [mixed continuation rigidity](p7-mixed-roof-mode-rigidity.md) excludes P7. Thus exactly four is impossible as well. The [palette-preserving transfer](universal-six-palette-transfer.md) takes any arbitrary proper six-coloring to a weak measurable one without introducing a palette outside its realized list, so the same lower bound holds without a measurability assumption.
